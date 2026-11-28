// Checks that the built-in Telly Addicts addon (tellyaddon.js) judges uploads the way the Telly Addict Scraper does.
// tools/tellyaddon-cases.json holds real file names and titles with the scraper's own answers (show name, episode,
// foreign, American, YouTube full-episode test). Run: node tools/test_tellyaddon.js
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const A = path.join(__dirname, '../british-tv/app/src/main/assets');
global.window = global;
require(path.join(A, 'tellyaddon.js'));
const T = window.TELLYADDON, t = T._t;
assert(T.setRules(JSON.parse(fs.readFileSync(path.join(__dirname, '../british-tv/data/addon-rules.json'), 'utf8'))), 'the rules file loads');

let n = 0;
for (const c of JSON.parse(fs.readFileSync(path.join(__dirname, 'tellyaddon-cases.json'), 'utf8'))) {
  const key = t.epKey(c.file, c.title), kind = (k) => (k.startsWith('T:') ? 'T' : k);
  const got = { in: t.showInTitle(c.show, c.title), in_other: t.showInTitle(c.other, c.title), in_file: t.showInTitle(c.show, c.file),
    key: kind(key), fx: !!t.foreignHit(c.file, null, [c.show]), us: !!t.americanHit(c.file),
    av: !!t.americanVersion(c.show, c.file + ' ' + c.title), yt: t.okVideo(c.show, c.title) };
  for (const f of Object.keys(got)) {
    assert.strictEqual(got[f], f === 'key' ? kind(c.key) : c[f], `${f} for ${JSON.stringify([c.show, c.file, c.title])}`);
    n++;
  }
}
// game shows: only the British version (the scraper's uk_versions.py), on archive.org and YouTube
for (const c of JSON.parse(fs.readFileSync(path.join(__dirname, 'tellyaddon-uk-cases.json'), 'utf8'))) {
  assert.strictEqual(!!t.notBritish(c.show, c.title, c.extra, c.files, c.up, c.yt), c.nb, `British test for ${JSON.stringify([c.show, c.title, c.up])}`);
  n++;
}
assert.strictEqual(t.epKey('Bullseye 9th November 1981.mp4', ''), 'D:1981-11-09');
assert.strictEqual(t.epKey('Count Duckula - 1x02 - Vampire Vacation (upscaled).ia.mp4', ''), 'S01E02');
assert(!t.showInTitle('Chef', 'Iron Chef S01E01') && t.showInTitle('Chef', 'Chef! S01E01'));
n += 3;
console.log('tellyaddon: all ' + n + ' checks pass');
