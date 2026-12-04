// The link ranking for Find sources and Auto play (app.js: adRank and the helpers it uses), run on made-up links.
// Usage: node tools/test_sources.js
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'british-tv', 'app', 'src', 'main', 'assets', 'app.js'), 'utf8');
const grab = (n) => { const i = src.indexOf('  function ' + n + '('); let d = 0, j = src.indexOf('{', i); for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}' && --d === 0) return src.slice(i, k + 1); } };
const code = ['adText', 'adQuality', 'adKind', 'adTags', 'adJunk', 'adDevice', 'adEpFit', 'adSame', 'adRank'].map(grab).join('\n');
const env = new Function('adLangs', 'adBgOf', 'addons', 'adLang', 'adCurTitle', code + '; return { adQuality, adRank, adEpFit, adJunk };');
const F = env(() => ({ en: true, other: [] }), () => false, [{ name: 'A' }, { name: 'B' }], 'any', 'Big Trouble in Little China');
const mk = (addon, title, extra) => ({ s: Object.assign({ name: addon, title, url: 'https://x/' + title }, extra || {}), q: 0, size: 0, why: '', label: title, addon });
const all = [mk('A', 'Big.Trouble.1986.720p.BluRay'), mk('B', 'Big.Trouble.1986.2160p.UHD.BluRay.REMUX.HDR'), mk('A', 'Big.Trouble.1986.HDCAM'),
  mk('B', 'Big.Trouble.1986.1080p.WEB-DL'), mk('A', 'Big.Trouble.1986.1080p.BluRay.x265'), mk('B', 'Big.Trouble.1986.2160p.WEB.AV1')];
all.forEach((x) => { x.q = F.adQuality(x.s); });
const out = F.adRank(all, {}, null).map((x) => x.q + ' ' + x.label);
const assert = (c, m) => { if (!c) { console.error('FAIL ' + m); process.exit(1); } };
assert(out[0].indexOf('REMUX') > 0, 'remux 4K first');
assert(out[1].indexOf('AV1') > 0, 'AV1 4K after the playable 4K');
assert(out.some((l) => /HDCAM/.test(l)), 'camera copies are still listed for now (they should probably be left out later)');
assert(out.findIndex((l) => /BluRay.x265/.test(l)) < out.findIndex((l) => /1080p.WEB-DL/.test(l)), '1080p Blu-ray before 1080p web');
assert(F.adQuality({ title: 'Movie 3840x2160 HEVC' }) === 2160 && F.adQuality({ behaviorHints: { filename: 'show.s01e01.1080p.mkv' } }) === 1080, 'resolution from size and file name');
assert(F.adEpFit({ title: 'Show S01E05 1080p' }, { s: 1, e: 5 }) === 2 && F.adEpFit({ title: 'Show Season 1 Complete' }, { s: 1, e: 5 }) === 0, 'episode fit');
const up = { s: { title: 'Big.Trouble.in.Little.China.1986.UNCUT.BluRay.2160p.Ai.DTS-HD' } };
assert(!F.adJunk(up.s), 'AI upscales (2160p.Ai) are still listed for now (they should probably be left out later)');
assert(F.adJunk({ title: 'Big.Trouble.1986.1080p.Sample.mkv' }), 'a sample is left out');
assert(!F.adJunk({ title: 'Big.Trouble.in.Little.China.1986.2160p.UHD.BluRay.REMUX.HDR.Atmos' }), 'a real 4K remux is not junk');
assert(F.adEpFit({ title: 'Show S01E05E06 1080p' }, { s: 1, e: 5 }) !== 2, 'a double episode is not the exact episode');
const same = [mk('A', 'One.File.1080p', { behaviorHints: { filename: 'one.file.1080p.mkv' } }), mk('B', 'One.File.1080p', { behaviorHints: { filename: 'one.file.1080p.mkv' } })];
same.forEach((x) => { x.q = F.adQuality(x.s); });
assert(F.adRank(same, {}, null).length === 1 && F.adRank(same, {}, null)[0].addon === 'A', 'the same file from two addons is listed once, from the addon higher in the list');
console.log('sources: all checks pass');
