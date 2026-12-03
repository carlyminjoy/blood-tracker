import test from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {handleGarmin} from './garmin.mjs';

const env = {GARMIN_SESSION_SECRET: randomBytes(32).toString('base64')};
function request(path, body, cookie = '', user = 'owner') {
  return new Request('https://forma.example/api/garmin/' + path, {
    method: body ? 'POST' : 'GET', headers: {'oai-authenticated-user-id':user,
      Origin:'https://forma.example','X-Forma-Request':'1','Content-Type':'application/json',Cookie:cookie},
    ...(body ? {body:JSON.stringify(body)} : {})
  });
}
const date = new Date().toISOString().slice(0,10);
async function mock(url, options) {
  if (url.includes('personal-api-key/token')) {
    assert.equal(options.redirect, 'manual');
    return new Response('access.test.token');
  }
  assert.equal(options.headers.Authorization, 'Bearer access.test.token');
  if (url.includes('dailysummaries')) return Response.json({data:[{calendarDate:date,movement:{steps:{value:0}},heartRate:{restingValue:48}}]});
  if (url.includes('sleep')) return Response.json([{calendarDate:date,sleepTimeSeconds:28800}]);
  return Response.json({hrvSummaries:[{calendarDate:date,lastNightAvg:70}]});
}
test('encrypted connection, identity isolation, sync and disconnect', async () => {
  const connected = await handleGarmin(request('connect',{key:'personal-test-key'}),env,mock);
  assert.equal(connected.status,200);
  const cookie = connected.headers.get('Set-Cookie');
  assert(cookie.includes('HttpOnly') && cookie.includes('Secure'));
  assert(!cookie.includes('access.test.token') && !cookie.includes('personal-test-key'));
  assert.deepEqual(await (await handleGarmin(request('status',null,cookie),env,mock)).json(),{connected:true});
  assert.deepEqual(await (await handleGarmin(request('status',null,cookie,'another-user'),env,mock)).json(),{connected:false});
  const synced = await handleGarmin(request('sync',{days:14,endDate:date},cookie),env,mock);
  assert.deepEqual((await synced.json()).records,[{date,steps:0,restingHR:48,sleepHours:8,hrv:70}]);
  const disconnected = await handleGarmin(request('disconnect',{},cookie),env,mock);
  assert(disconnected.headers.get('Set-Cookie').includes('Max-Age=0'));
});
test('missing identity, cross-origin, malformed data and provider rejection', async () => {
  assert.equal((await handleGarmin(request('status',null,'',''),env,mock)).status,401);
  const crossOrigin = request('connect',{key:'personal-test-key'});
  crossOrigin.headers.set('Origin','https://other.example');
  assert.equal((await handleGarmin(crossOrigin,env,mock)).status,403);
  assert.equal((await handleGarmin(request('connect',{key:'bad'}),env,mock)).status,400);
  const rejected = await handleGarmin(request('connect',{key:'personal-test-key'}),env,async()=>new Response('private details',{status:401}));
  assert.equal(rejected.status,401);
  assert(!(await rejected.text()).includes('private details'));
});
test('partial failures preserve successful readings', async () => {
  const connection = await handleGarmin(request('connect',{key:'personal-test-key'}),env,mock);
  const response = await handleGarmin(request('sync',{days:7,endDate:date},connection.headers.get('Set-Cookie')),env,
    (url, options)=>url.includes('/hrv/')?Promise.resolve(new Response('',{status:429})):mock(url,options));
  const body = await response.json();
  assert.equal(body.records[0].sleepHours,8);
  assert.equal(body.endpoints.hrv.status,'error');
});

test('Workers-compatible requests reject redirects without forwarding credentials', async () => {
  let calls = 0;
  const response = await handleGarmin(request('connect',{key:'personal-test-key'}),env,async (url, options) => {
    calls++;
    assert.equal(options.redirect,'manual');
    assert(url.startsWith('https://personal.connectapi.garmin.com/'));
    return new Response(null,{status:302,headers:{Location:'https://untrusted.example'}});
  });
  assert.equal(calls,1);
  assert.equal(response.status,502);
  assert((await response.json()).error.includes('unexpected redirect'));
});

test('token exchange sends an explicit empty POST body and reports safe upstream status', async () => {
  const result = await handleGarmin(request('connect',{key:'personal-test-key'}),env,async (_, options) => {
    assert.equal(options.method,'POST');
    assert.equal(options.body.byteLength,0);
    return new Response('sensitive provider details',{status:503});
  });
  assert.equal(result.status,502);
  const {error} = await result.json();
  assert.match(error,/HTTP 503 during key exchange/);
  assert.ok(!error.includes('sensitive'));
});
