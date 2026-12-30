import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { createHash } from 'node:crypto';

const code = await readFile(new URL('Code.gs', import.meta.url), 'utf8');
const id = n => n.toString(16).padStart(48, '0');
const data = { incoming: {}, replies: {}, recipients: {} };
const markers = {};
const letters = [];
const timers = [];
let quota = 100, failPatch = false, failSend = false, locked = false;
const script = vm.createContext({
  console: { log() {} },
  Session: { getEffectiveUser: () => ({ getEmail: () => 'owner@example.org' }) },
  ScriptApp: {
    getOAuthToken: () => 'test',
    getProjectTriggers: () => timers,
    newTrigger: name => ({ timeBased: () => ({ everyMinutes: n => ({ create: () => {
      assert.equal(n, 5);
      timers.push({ getHandlerFunction: () => name });
    } }) }) }),
  },
  LockService: { getScriptLock: () => ({ tryLock: () => !locked, releaseLock() {} }) },
  PropertiesService: { getScriptProperties: () => ({
    getProperty: k => markers[k], getProperties: () => markers,
    setProperties: pairs => Object.assign(markers, pairs),
    deleteProperty: k => delete markers[k],
  }) },
  Utilities: {
    DigestAlgorithm: { SHA_256: 'sha256' },
    computeDigest: (alg, value) => createHash(alg).update(value).digest(),
    base64EncodeWebSafe: bytes => bytes.toString('base64url'),
  },
  MailApp: {
    getRemainingDailyQuota: () => quota,
    sendEmail: mail => {
      if (failSend) throw new Error('temporary mail outage');
      letters.push(mail);
    },
  },
  UrlFetchApp: {
    fetch: (url, options) => {
      assert.equal(options.headers.Authorization, 'Bearer test');
      const parts = url.split('/hubSupport/mail')[1].split('.json')[0].split('/').filter(Boolean);
      if (options.method === 'patch') {
        if (failPatch) throw new Error('unavailable');
        for (const path of Object.keys(JSON.parse(options.payload))) {
          const [bucket, key] = path.split('/');
          delete data[bucket][key];
        }
      }
      const value = parts.reduce((obj, part) => obj[part], data);
      return { getResponseCode: () => 200, getContentText: () => JSON.stringify(value ?? null) };
    },
  },
});
vm.runInContext(code, script);
script.installSupportMail();
script.installSupportMail();
assert.equal(timers.length, 1);
data.incoming[id(1)] = 1;
data.incoming[id(2)] = 2;
data.replies[id(1)] = 3;
data.replies[id(2)] = 4;
data.recipients[id(2)] = { email: 'opt-in@example.org', language: 'en' };
locked = true;
script.deliverSupportMail();
assert.equal(letters.length, 0);
locked = false;
quota = 0;
script.deliverSupportMail();
assert.equal(letters.length, 0);
quota = 5;
failPatch = true;
assert.throws(() => script.deliverSupportMail(), /connection failed/);
assert.equal(letters.length, 1);
failPatch = false;
script.deliverSupportMail();
script.deliverSupportMail();
assert.deepEqual(letters.map(x => x.to), ['owner@example.org', 'opt-in@example.org']);
assert.match(letters[0].subject, /2건/);
assert.match(letters[1].body, /en\/support\/#check/);
assert.equal(Object.keys(data.recipients).length, 0);
data.replies[id(3)] = 5;
data.recipients[id(3)] = { email: 'another@example.org', language: 'ko' };
failSend = true;
assert.throws(() => script.deliverSupportMail(), /pending/i);
assert.ok(data.recipients[id(3)]);
failSend = false;
script.deliverSupportMail();
assert.match(letters[2].body, /ko\/support\/#check/);
assert.equal(Object.keys(markers).length, 0);
assert.equal(Object.keys(data.replies).length, 0);
assert.ok(letters.every(l => !/[0-9a-f]{48}/.test(l.subject + l.body)));
console.log('Mail tests passed: opt-in, batching, limits, locking, retries, deduplication, cleanup, locale.');
