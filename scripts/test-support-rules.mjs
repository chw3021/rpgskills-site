// Run only against a local Realtime Database emulator. Uses a dedicated demo namespace.
import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { randomBytes } from 'node:crypto';

const base = 'http://127.0.0.1:' + Number(process.env.TEST_DB_PORT || 9127);
const owner = 'emulator-owner';
const admin = { uid: 'operator', token: { email_verified: true, firebase: { sign_in_provider: 'google.com' } } };
const outsider = { ...admin, uid: 'other' };
let passed = 0;
async function request(path, method, body, user, expected, options = {}) {
  const url = new URL('/' + path + '.json', base);
  url.searchParams.set('ns', 'demo-private-hub');
  const headers = { 'Content-Type': 'application/json' };
  if (user) {
    headers.Authorization = 'Bearer owner';
    if (user !== owner) url.searchParams.set('auth_variable_override', JSON.stringify(user));
  }
  for (const [key, value] of Object.entries(options)) url.searchParams.set(key, JSON.stringify(value));
  const res = await fetch(url, { method, headers, body: JSON.stringify(body) });
  const payload = await res.json();
  assert.equal(res.status, expected, [path, method, user?.uid, res.status, payload?.error].join(' '));
  passed++;
  return payload;
}
const rules = JSON.parse(await readFile(new URL('../database.rules.json', import.meta.url)));
await request('.settings/rules', 'PUT', rules, owner, 200);
await request('hubSupport', 'PUT', { admins: { operator: true } }, owner, 200);
const requestHub = (...args) => request('hubSupport/' + args[0], ...args.slice(1));
const at = { '.sv': 'timestamp' };
const ticket = () => randomBytes(24).toString('hex');
const receipt = ticket();
const thread = 'tickets/' + receipt;
const reply = { text: '확인했습니다.\nTest reply', at };
const make = (id, slot = '0', fields = {}) => ({
  ['tickets/' + id]: { slot, createdAt: at, language: 'ko', project: 'site', kind: 'bug', message: '한글\nexample', ...fields },
  ['mail/incoming/' + id]: at,
  ['limits/' + slot]: { at, receipt: id }
});
const create = (payload, status) => request('hubSupport', 'PATCH', payload, null, status);
const read = (path, user, status, options) => requestHub(path, 'GET', undefined, user, status, options);
const page = { orderBy: 'createdAt', limitToLast: 40 };
await read('admins', null, 401);
await read('admins/operator', outsider, 401);
assert.equal(await read('admins/operator', admin, 200), true);
await requestHub('admins/other', 'PUT', true, outsider, 401);
const address = { email: 'test+alerts@example.org', language: 'ko' };
const contact = 'mail/recipients/' + receipt;
const incoming = 'mail/incoming/' + receipt;
const outgoing = 'mail/replies/' + receipt;
const missingJob = make(receipt);
delete missingJob[incoming];
await create(missingJob, 401);
await create({ [incoming]: at }, 401);
await create({ [contact]: address }, 401);
for (const email of ['a@b', 'x@y.com,z@b.com', 'a@a.com\\nbcc:bad@example.org', 'x@y.com ', 'a'.repeat(255)+'@example.com']) {
  await create({ ...make(receipt), [contact]: { ...address, email } }, 401);
}
await create({ ...make(receipt), [contact]: { ...address, language: 'en' } }, 401);
await create({ ...make(receipt), [contact]: address }, 200);
await read(contact, null, 401);
await read(contact, admin, 401);
await read('mail', admin, 401);
assert.deepEqual(await read(contact, owner, 200), address);
assert.equal(JSON.stringify(await read(thread, null, 200)).includes(address.email), false);
await create({ [contact]: { ...address, email: 'other@example.com' } }, 401);
await create({ [incoming]: null }, 401);
await create({ [outgoing]: at }, 401);
await read('tickets', null, 401);
await read('tickets', outsider, 401, page);
await read('tickets', admin, 401, { ...page, limitToLast: 41 });
await read('tickets', admin, 401);
await read('limits', null, 401);
await read('tickets/' + ticket(), null, 401);
assert.equal((await read(thread, null, 200)).message, '한글\nexample');
await create(make(ticket()), 401);
await create(make(receipt, '1'), 401);
await create(make('short', '1'), 401);
await create(make(ticket(), '12'), 401);
for (const fields of [{ reply }, { fake: true }, { message: ' ' }, { project: 'unknown' },
  { createdAt: 100 }, { system: 'x'.repeat(101) }, { message: 'x'.repeat(2001) }]) {
  await create(make(ticket(), '1', fields), 401);
}
await create({ ...make(ticket(), '2'), ...make(ticket(), '2') }, 401);
await create(make(ticket(), '1'), 200);
assert.equal(Object.keys(await read('tickets', admin, 200, page)).length, 2);
await requestHub(thread + '/message', 'PUT', 'overwritten', null, 401);
await requestHub(thread + '/message', 'PUT', 'overwritten', admin, 401);
for (const user of [null, outsider, { ...admin, token: { ...admin.token, email_verified: false } },
  { ...admin, token: { ...admin.token, firebase: { sign_in_provider: 'anonymous' } } }]) {
  await request('hubSupport', 'PATCH', { [thread + '/reply']: reply, [outgoing]: at }, user, 401);
}
await requestHub(thread + '/reply', 'PUT', { ...reply, text: 'x'.repeat(3001) }, admin, 401);
await requestHub(thread + '/reply', 'PUT', reply, admin, 401);
await request('hubSupport', 'PATCH', { [outgoing]: at }, admin, 401);
await request('hubSupport', 'PATCH', { [thread + '/reply']: reply, [outgoing]: at }, admin, 200);
await requestHub(outgoing, 'DELETE', undefined, owner, 200);
await request('hubSupport', 'PATCH', { [thread + '/reply']: reply, [outgoing]: at }, admin, 401);
assert.equal((await read(thread, null, 200)).reply.text, reply.text);
await requestHub(thread + '/reply', 'PUT', { ...reply, text: 'Updated' }, admin, 200);
await requestHub(thread + '/reply', 'DELETE', undefined, null, 401);
await requestHub(thread, 'DELETE', undefined, null, 401);
await create({ [thread]: null, [contact]: null, [incoming]: null, [outgoing]: null }, 200);
assert.equal(await read(contact, owner, 200), null);
assert.equal(await read(incoming, owner, 200), null);
await read(thread, null, 401);
console.log('Support database rules passed', passed, 'checks.');
