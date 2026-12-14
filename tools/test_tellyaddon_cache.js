// The addon's keeping of finds: answered at once, rechecked after a week, searched again when the episode was missing.
global.window = global;
const assert = require('assert'), fs = require('fs'), path = require('path');
const ADDON = path.join(__dirname, '../british-tv/app/src/main/assets/tellyaddon.js');
require(ADDON);
const rules = JSON.parse(fs.readFileSync(path.join(__dirname, '../british-tv/data/addon-rules.json')));
const store = {}, asked = []; let fail = false;
const http = u => { asked.push(u); if (u.includes('lookup/shows')) return Promise.resolve('{"id":1,"name":"Bread"}'); if (u.includes('/episodes')) return Promise.resolve('[]');
  if (u.includes('advancedsearch') && fail) return Promise.reject(new Error('down')); return Promise.resolve('{"response":{"docs":[]}}'); };
window.TELLYADDON.init({ http, get: k => store[k] && JSON.parse(store[k]), set: (k, v) => { store[k] = JSON.stringify(v); } });
assert(window.TELLYADDON.setRules(rules));
const ask = () => window.TELLYADDON.handle('/stream/series/tt1:1:1.json').then(JSON.parse);
const tick = () => new Promise(r => setTimeout(r, 30));
const age = days => { const r = JSON.parse(store['taddon:tt1']); r.at = Date.now() - days * 86400000; r.eps = { S01E01: [{ url: 'http://x/a.mp4' }] }; store['taddon:tt1'] = JSON.stringify(r); };
(async () => {
  await ask(); await tick(); const first = asked.length; assert(first > 0, 'searched the first time');
  await ask(); assert.strictEqual(asked.length, first, 'just looked, not there: not searched again');
  age(10);
  // a new run of the app: nothing in memory
  delete require.cache[require.resolve(ADDON)];
  require(ADDON);
  window.TELLYADDON.init({ http, get: k => store[k] && JSON.parse(store[k]), set: (k, v) => { store[k] = JSON.stringify(v); } });
  window.TELLYADDON.setRules(rules);
  fail = true; const got = await ask(); assert.strictEqual(got.streams.length, 1, 'a week old: answered at once');
  await tick(); assert(asked.length > first, 'and rechecked behind');
  assert.strictEqual(JSON.parse(store['taddon:tt1']).eps.S01E01.length, 1, 'a failed recheck keeps the old finds');
  console.log('addon cache: all checks pass');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
