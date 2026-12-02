const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildSync } = require('esbuild');
const Module = require('node:module');
const compiled = buildSync({ entryPoints: ['src/auth/workspace.ts'], bundle: true, platform: 'node', format: 'cjs', write: false });
const loaded = new Module('workspace-tests');
loaded._compile(compiled.outputFiles[0].text, 'workspace-tests.cjs');
const { SaveQueue, WorkspaceRepository, validateWorkspace, emptyWorkspace } = loaded.exports;

test('validates workspace without discarding unknown biomarkers', () => {
  const workspace = emptyWorkspace();
  workspace.real.blood.push({ marker: 'new-marker', value: 12 });
  assert.deepEqual(validateWorkspace(workspace), workspace);
  for (const invalid of [null, {}, { real: [] }, { ...workspace, mode: 'other' }]) {
    assert.throws(() => validateWorkspace(invalid));
  }
});

test('serialises saves and retains newest snapshot during an in-flight save', async () => {
  let release;
  const writes = [];
  const queue = new SaveQueue(async value => {
    writes.push(value.real.blood.length);
    if (writes.length === 1) await new Promise(resolve => { release = resolve; });
  }, () => {});
  const value = emptyWorkspace();
  queue.enqueue(value);
  value.real.blood.push({ marker: 'ferritin', value: 32 });
  queue.enqueue(value);
  release();
  await queue.flush();
  assert.deepEqual(writes, [0, 1]);
  assert.equal(queue.dirty, false);
});

test('failed save remains dirty, keeps snapshot and can be retried', async () => {
  let fail = true;
  let message;
  const queue = new SaveQueue(async () => { if (fail) throw new Error('offline'); }, value => { message = value; });
  queue.enqueue(emptyWorkspace());
  await queue.flush();
  assert.equal(queue.dirty, true);
  assert.equal(message, 'offline');
  assert.ok(queue.snapshot);
  fail = false;
  await queue.flush();
  assert.equal(queue.dirty, false);
});

function fakeClient(results) {
  const calls = [];
  const request = {};
  for (const name of ['from', 'select', 'eq', 'insert', 'update']) {
    request[name] = (...args) => { calls.push([name, ...args]); return request; };
  }
  request.maybeSingle = async () => results.shift();
  return { client: request, calls };
}

test('existing saves filter owner and revision; stale revision rejects overwrite', async () => {
  const fake = fakeClient([{ data: { data: emptyWorkspace(), revision: 3 } }, { data: null, error: null }]);
  const repository = new WorkspaceRepository(fake.client, 'user-a');
  await repository.load();
  await assert.rejects(repository.save(emptyWorkspace()), /Another tab/);
  assert.ok(fake.calls.some(call => call[0] === 'eq' && call[1] === 'user_id' && call[2] === 'user-a'));
  assert.ok(fake.calls.some(call => call[0] === 'eq' && call[1] === 'revision' && call[2] === 3));
});

test('new accounts start empty; load failure is not an empty workspace', async () => {
  const fake = fakeClient([{ data: null, error: null }, { error: { message: 'offline' } }]);
  const repository = new WorkspaceRepository(fake.client, 'user-a');
  assert.deepEqual(await repository.load(), emptyWorkspace());
  await assert.rejects(repository.load(), /Unable to load/);
});

test('simultaneous first writes do not overwrite the winner', async () => {
  const fake = fakeClient([{ error: { code: '23505' } }]);
  const repository = new WorkspaceRepository(fake.client, 'user-a');
  await assert.rejects(repository.save(emptyWorkspace()), /Another tab/);
  assert.equal(fake.calls.find(call => call[0] === 'insert')[1].user_id, 'user-a');
});
