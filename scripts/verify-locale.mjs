import assert from 'node:assert/strict';
import { entryLocale, rememberLocale, selectEntryLocale } from '../src/i18n/entryLocale.ts';

assert.equal(entryLocale('/', 'ko-KR', 'UTC', null), 'ko');
assert.equal(entryLocale('/', 'en-US', 'Asia/Seoul', null), 'ko');
assert.equal(entryLocale('/', 'en-US', 'UTC', null), 'en');
assert.equal(entryLocale('/ko/', 'en-US', 'UTC', 'en'), 'ko');
assert.equal(entryLocale('/skills/', 'ko', 'Asia/Seoul', 'en'), 'en');
assert.equal(entryLocale('/skills/', 'en', 'Europe/London', 'ko'), 'ko');

const root = 'https://chw3021.github.io/rpgskills-site';
const params = '?class=medic&level=13#compare';
const storage = new Map();
globalThis.localStorage = {
  setItem: (key, value) => storage.set(key, value),
  getItem: (key) => storage.get(key) ?? null,
};
globalThis.window = {
  location: new URL(root + '/simulator/' + params),
  history: { replaceState: (_, __, url) => { window.location = url; } },
};
assert.equal(rememberLocale('ko'), true);
assert.equal(selectEntryLocale('/rpgskills-site'), 'ko');
assert.equal(window.location.href, root + '/ko/simulator/' + params);
assert.equal(selectEntryLocale('/rpgskills-site'), 'ko');
assert.equal(window.location.href, root + '/ko/simulator/' + params);
assert.equal(rememberLocale('en'), true);
window.location = new URL(root + '/skills/');
assert.equal(selectEntryLocale('/rpgskills-site'), 'en');
assert.equal(window.location.href, root + '/skills/');
Object.defineProperty(globalThis, 'localStorage', { get() { throw new Error('Storage blocked'); } });
assert.equal(rememberLocale('en'), false);
window.location = new URL(root + '/download/?mc=26.3&lang=en#jar');
assert.equal(selectEntryLocale('/rpgskills-site'), 'en');
assert.equal(window.location.href, root + '/download/?mc=26.3#jar');
console.log('Language preference, fallback, explicit routes and query preservation passed.');
