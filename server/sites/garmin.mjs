const HOST = 'https://personal.connectapi.garmin.com';
const TOKEN_PATH = '/personalapitoken-service/personal-api/personal-api-key/token';
const COOKIE = '__Host-forma-garmin';
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const sessionSeconds = 8 * 3600;

class GarminError extends Error {
  constructor(message, status = 502) { super(message); this.status = status; }
}

function json(data, status = 200, cookie) {
  const headers = {'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'};
  if (cookie) headers['Set-Cookie'] = cookie;
  return new Response(JSON.stringify(data), {status, headers});
}

function base64(bytes) { return btoa(String.fromCharCode(...bytes)); }
function unbase64(text) { return Uint8Array.from(atob(text), c => c.charCodeAt(0)); }
async function encryptionKey(secret) {
  if (!secret) throw new GarminError('Garmin connection is not configured on this server.', 503);
  return crypto.subtle.importKey('raw', unbase64(secret), 'AES-GCM', false, ['encrypt', 'decrypt']);
}
async function encodeSession(session, secret) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, await encryptionKey(secret), encoder.encode(JSON.stringify(session)));
  const value = base64(iv) + '.' + base64(new Uint8Array(encrypted));
  if (value.length > 3800) throw new GarminError('Garmin returned a token too large for a session.');
  return `${COOKIE}=${encodeURIComponent(value)}; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=${sessionSeconds}`;
}
async function readSession(request, secret, user) {
  try {
    const entry = (request.headers.get('Cookie') || '').split(';').map(s => s.trim()).find(s => s.startsWith(COOKIE + '='));
    if (!entry) return null;
    const [iv, cipher] = decodeURIComponent(entry.slice(COOKIE.length + 1)).split('.');
    const bytes = await crypto.subtle.decrypt({name: 'AES-GCM', iv: unbase64(iv)}, await encryptionKey(secret), unbase64(cipher));
    const session = JSON.parse(decoder.decode(bytes));
    return session.user === user && session.expires > Date.now() ? session : null;
  } catch { return null; }
}

async function garminRequest(path, auth, exchange = false, fetcher = fetch) {
  let response;
  try {
    response = await fetcher(HOST + path, {method: exchange ? 'POST' : 'GET', redirect: 'manual',
      ...(exchange ? {body: new Uint8Array(0)} : {}),
      headers: {Authorization: auth, Accept: exchange ? '*/*' : 'application/json'}, signal: AbortSignal.timeout(30000)});
  } catch { throw new GarminError('Unable to reach Garmin. Please try again.'); }
  if (response.status >= 300 && response.status < 400) throw new GarminError('Garmin returned an unexpected redirect. Credentials were not forwarded.');
  if (response.status === 401 || response.status === 403) throw new GarminError('Garmin rejected the credential. Reconnect with a valid personal key.', 401);
  if (response.status === 429) throw new GarminError('Garmin rate limit reached. Please try again later.', 429);
  if (!response.ok) {
    const stage = exchange ? 'key exchange' : 'reading download';
    // Only record the operation and status. Provider bodies may contain credentials.
    console.warn('Garmin upstream failure', stage, response.status);
    const guidance = response.status >= 500 ? 'Try again in a few minutes.' :
      response.status === 400 && exchange ? 'Copy the personal key again from Garmin Connect.' :
      'Check your Garmin connection and try again.';
    throw new GarminError('Garmin returned HTTP ' + response.status + ' during ' + stage + '. ' + guidance);
  }
  if (response.status === 204) return null;
  const reader = response.body.getReader();
  const chunks = []; let size = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 8 * 1024 * 1024) { await reader.cancel(); throw new GarminError('Garmin response was too large.'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  const text = decoder.decode(bytes).trim();
  if (exchange) {
    if (!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(text)) throw new GarminError('Garmin returned an unexpected access token.');
    return text;
  }
  try { return JSON.parse(text); } catch { throw new GarminError('Garmin returned an unreadable response.'); }
}

function number(value, min, max) { return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max ? value : null; }
function observations(kind, data, start, end) {
  if (data == null) return [];
  const entries = kind === 'daily' ? data.data : kind === 'hrv' ? data.hrvSummaries : data;
  if (!Array.isArray(entries)) throw new GarminError('Garmin returned an unexpected summary format.');
  return entries.flatMap(raw => {
    const date = raw?.calendarDate;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < start || date > end) return [];
    const row = {date};
    if (kind === 'daily') {
      const steps = number(raw.movement?.steps?.value, 0, 500000);
      const restingHR = number(raw.heartRate?.restingValue, 1, 350);
      if (Number.isInteger(steps)) row.steps = steps;
      if (restingHR != null) row.restingHR = restingHR;
    } else if (kind === 'sleep') {
      const seconds = number(raw.sleepTimeSeconds, 1, 86400);
      if (seconds != null) row.sleepHours = seconds / 3600;
    } else {
      const hrv = number(raw.lastNightAvg, .01, 2000);
      if (hrv != null) row.hrv = hrv;
    }
    return Object.keys(row).length > 1 ? [row] : [];
  });
}

async function snapshot(token, start, end, fetcher) {
  const query = `?startDate=${start}&endDate=${end}`;
  const paths = {daily: '/usersummary-service/v2/dailysummaries' + query,
    sleep: '/sleep-service/sleep/dailySleepSummariesByDate' + query,
    hrv: `/hrv-service/hrv/daily/${start}/${end}`};
  const records = new Map(), endpoints = {};
  for (const [kind, path] of Object.entries(paths)) {
    try {
      const rows = observations(kind, await garminRequest(path, 'Bearer ' + token, false, fetcher), start, end);
      endpoints[kind] = {status: rows.length ? 'ok' : 'no readings', days: rows.length};
      for (const row of rows) records.set(row.date, {...records.get(row.date), ...row});
    } catch (error) {
      if (error.status === 401) throw error;
      endpoints[kind] = {status: 'error', message: error.message};
    }
  }
  if (!records.size) throw new GarminError('No fresh readings were available. Sync your watch with Garmin Connect and try again.');
  return {records: [...records.values()].sort((a,b) => a.date.localeCompare(b.date)), endpoints};
}

export async function handleGarmin(request, env, fetcher = fetch) {
  const url = new URL(request.url), user = request.headers.get('oai-authenticated-user-id');
  if (!user) return json({error: 'Sign in to Forma to connect Garmin.'}, 401);
  const session = await readSession(request, env.GARMIN_SESSION_SECRET, user);
  if (url.pathname === '/api/garmin/status' && request.method === 'GET') return json({connected: Boolean(session)});
  if (request.method !== 'POST') return json({error: 'Method not supported.'}, 405);
  if (request.headers.get('Origin') !== url.origin || request.headers.get('X-Forma-Request') !== '1') return json({error: 'Invalid request origin.'}, 403);
  if (!['/api/garmin/connect','/api/garmin/sync','/api/garmin/disconnect'].includes(url.pathname)) return json({error: 'Unknown endpoint.'}, 404);
  const clear = `${COOKIE}=; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`;
  if (url.pathname.endsWith('/disconnect')) return json({connected: false}, 200, clear);
  try {
    if (request.headers.get('Content-Type') !== 'application/json') return json({error: 'JSON required.'}, 400);
    const text = await request.text();
    if (text.length > 8192) return json({error: 'Request too large.'}, 413);
    let body;
    try { body = JSON.parse(text); } catch { return json({error: 'Invalid JSON.'}, 400); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return json({error: 'Invalid request.'}, 400);
    if (url.pathname.endsWith('/connect')) {
      if (typeof body.key !== 'string' || !/^[\x21-\x7e]{10,4096}$/.test(body.key)) return json({error: 'Enter a valid personal key.'}, 400);
      const token = await garminRequest(TOKEN_PATH, 'ApiKey ' + body.key, true, fetcher);
      const cookie = await encodeSession({token, user, expires: Date.now() + sessionSeconds * 1000}, env.GARMIN_SESSION_SECRET);
      return json({connected: true}, 200, cookie);
    }
    if (!session) return json({error: 'Reconnect your Garmin personal key.'}, 401, clear);
    const {days, endDate} = body;
    const end = Date.parse(endDate + 'T00:00:00Z');
    if (!Number.isInteger(days) || days < 1 || days > 28 || typeof endDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)
      || !Number.isFinite(end) || Math.abs(end - Date.now()) > 2 * 86400000) return json({error: 'Choose 1–28 days ending today.'}, 400);
    const start = new Date(end - (days - 1) * 86400000).toISOString().slice(0,10);
    return json(await snapshot(session.token, start, endDate, fetcher));
  } catch (error) {
    return json({error: error instanceof GarminError ? error.message : 'Unable to complete Garmin sync.'}, error.status || 500, error.status === 401 ? clear : undefined);
  }
}
