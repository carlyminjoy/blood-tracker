import { handleGarmin } from '../../../server/sites/garmin.mjs';

const headers = {
  'Access-Control-Allow-Origin': 'https://carlyminjoy.github.io',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
};
function reply(body: unknown, status: number) {
  return Response.json(body, { status, headers });
}

Deno.serve(async request => {
  if (request.method === 'OPTIONS') return new Response(null, { headers });
  if (request.method !== 'POST') return reply({error:'POST required.'}, 405);
  const authorization = request.headers.get('Authorization') || '';
  if (!authorization.startsWith('Bearer ')) return reply({error:'Sign in to Forma.'}, 401);
  try {
    const auth = await fetch(Deno.env.get('SUPABASE_URL') + '/auth/v1/user', {
      headers: { Authorization: authorization, apikey: Deno.env.get('SUPABASE_ANON_KEY')! },
    });
    if (!auth.ok) return reply({error:'Sign in again to use Garmin.'}, 401);
    const { id } = await auth.json();
    if (!id) return reply({error:'Missing account.'}, 401);
    const raw = await request.text();
    if (raw.length > 16384) return reply({error:'Request too large.'}, 413);
    let input;
    try { input = JSON.parse(raw); } catch { return reply({error:'Invalid JSON.'}, 400); }
    if (!['connect','disconnect','sync','status'].includes(input?.action)) return reply({error:'Unknown action.'}, 400);
    const ticket = input.ticket || '';
    if (typeof ticket !== 'string' || !/^[a-zA-Z0-9%+.=/_-]{0,4000}$/.test(ticket)) return reply({error:'Invalid session.'}, 400);
    const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!secret) throw Error('Missing server configuration');
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('forma-garmin-session-v1:'+secret));
    const origin = 'https://forma.internal';
    const internal = new Request(origin+'/api/garmin/'+input.action, {
      method: input.action==='status'?'GET':'POST',
      headers: { Origin:origin, 'X-Forma-Request':'1', 'Content-Type':'application/json',
        'oai-authenticated-user-id':id, Cookie:'__Host-forma-garmin='+ticket },
      body: input.action==='status'?undefined:JSON.stringify(input.payload||{}),
    });
    const result = await handleGarmin(internal,{GARMIN_SESSION_SECRET:btoa(String.fromCharCode(...new Uint8Array(digest)))});
    const body = await result.json();
    const cookie = result.headers.get('Set-Cookie');
    if (cookie) body.ticket = cookie.split(';')[0].slice('__Host-forma-garmin='.length);
    return reply(body,result.status);
  } catch {
    return reply({error:'Garmin connection is temporarily unavailable.'}, 503);
  }
});
