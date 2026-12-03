import { createClient } from '@supabase/supabase-js';
import { config } from './config';
import { SaveQueue, WorkspaceRepository, type Workspace } from './workspace';

declare global {
  interface Window {
    FormaAccount: { garmin: (action: string, payload?: object) => Promise<any>; initialState: Workspace; save: (value: Workspace) => void };
  }
}

const client = createClient(config.url, config.publishableKey);
const main = document.querySelector<HTMLElement>('#main')!;
const profile = document.querySelector<HTMLButtonElement>('#profile')!;
const bar = document.createElement('section');
bar.className = 'account-bar';
bar.setAttribute('aria-label', 'Your account');
document.body.insertBefore(bar, document.querySelector('main'));
profile.hidden = true;
let activeUser: string | undefined;
let sessionChanged = false;
let queue: SaveQueue | undefined;

function button(label: string, action: () => void): HTMLButtonElement {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = label;
  element.addEventListener('click', action);
  return element;
}

function downloadUnsaved(): void {
  if (!queue?.snapshot) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(queue.snapshot, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'forma-unsaved-workspace.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function signOut(): Promise<void> {
  await queue?.flush();
  if (queue?.dirty) return; // Keep unsaved health data available; error banner offers export/retry.
  const { error } = await client.auth.signOut({ scope: 'local' });
  if (error) {
    bar.querySelector('[role=status]')!.textContent = 'Sign out failed. Please retry.';
    return;
  }
  location.reload();
}

async function loadScript(path: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = path;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Unable to load the application. Please reload.'));
    document.head.append(script);
  });
}

async function openWorkspace(userId: string, email: string): Promise<void> {
  activeUser = userId;
  const repository = new WorkspaceRepository(client, userId);
  const workspace = await repository.load();
  if (sessionChanged) return;
  const identity = document.createElement('span');
  identity.textContent = email;
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  status.textContent = 'Workspace loaded';
  queue = new SaveQueue(value => repository.save(value), message => { status.textContent = message; });
  bar.replaceChildren(identity, status,
    button('Retry save', () => { void queue?.flush(); }),
    button('Download unsaved changes', downloadUnsaved),
    button('Sign out', () => { void signOut(); }));
  // Temporary adapter to the existing vanilla application; persistence lives in this module.
  let ticket = '';
  async function garmin(action: string, payload?: object) {
    const { data: { session } } = await client.auth.getSession();
    if (!session || session.user.id !== userId || sessionChanged) throw Error('Sign in again to use Garmin.');
    const response = await fetch(config.url + '/functions/v1/forma-garmin', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + session.access_token, apikey: config.publishableKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload, ticket }),
    });
    const result = await response.json();
    if (sessionChanged || activeUser !== userId) throw Error('Your account has changed.');
    if (typeof result.ticket === 'string') ticket = result.ticket;
    if (!response.ok) throw Object.assign(Error(result.error || 'Garmin request failed.'), {status:response.status});
    return result;
  }
  window.FormaAccount = { garmin, initialState: workspace, save: value => queue!.enqueue(value) };
  await loadScript('app.js');
  profile.hidden = false;
}

function showLogin(): void {
  bar.textContent = 'Sign in to access your private health workspace.';
  main.innerHTML = `<section class="auth-card">
    <h1>Welcome to Forma</h1><p>Your blood results and action plan belong to your account.</p>
    <form id="login-form">
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
      <button type="submit">Sign in</button><button type="button" id="sign-up">Create account</button>
    </form>
    <p role="status" aria-live="polite"></p>
    <p>Existing data on this browser is kept untouched. It is not automatically assigned to a new account.</p>
  </section>`;
  const form = main.querySelector<HTMLFormElement>('form')!;
  const message = main.querySelector<HTMLElement>('[role=status]')!;
  async function submit(createAccount: boolean): Promise<void> {
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const credentials = { email: String(values.get('email')).trim(), password: String(values.get('password')) };
    if (createAccount && credentials.password.length < 12) {
      message.textContent = 'Choose a password with at least 12 characters.';
      return;
    }
    const buttons = [...form.querySelectorAll('button')];
    buttons.forEach(item => { item.disabled = true; });
    message.textContent = createAccount ? 'Creating account…' : 'Signing in…';
    try {
      const result = createAccount
        ? await client.auth.signUp(credentials)
        : await client.auth.signInWithPassword(credentials);
      if (result.error) throw result.error;
      if (result.data.session) location.reload();
      else message.textContent = 'Check your email to confirm your account, then return here to sign in.';
    } catch (error) {
      message.textContent = error instanceof Error ? error.message : 'Unable to sign in. Please retry.';
    } finally {
      buttons.forEach(item => { item.disabled = false; });
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); void submit(false); });
  main.querySelector('#sign-up')!.addEventListener('click', () => { void submit(true); });
}

client.auth.onAuthStateChange((_event, session) => {
  if (activeUser && session?.user.id !== activeUser) {
    sessionChanged = true;
    // Remove private UI immediately when another tab signs out or switches accounts.
    main.replaceChildren();
    document.querySelector('dialog')?.close();
    location.reload();
  }
});

window.addEventListener('beforeunload', event => {
  if (queue?.dirty) { event.preventDefault(); event.returnValue = ''; }
});

async function start(): Promise<void> {
  main.textContent = 'Loading your account…';
  try {
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) { showLogin(); return; }
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) throw new Error('Unable to verify your session. Please reload or sign out.');
    await openWorkspace(data.user.id, data.user.email ?? 'Signed in');
  } catch (error) {
    main.textContent = error instanceof Error ? error.message : 'Unable to open your workspace.';
    bar.replaceChildren(button('Reload', () => location.reload()), button('Sign out', () => { void signOut(); }));
  }
}

void start();
