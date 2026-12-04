// Fails when two things share a name and would silently break each other: an element id used twice in index.html (the loading
// screen and the sources page once both had "spbg"), or two top-level functions with one name in app.js (the later one wins).
// Usage: node tools/check_names.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'british-tv', 'app', 'src', 'main', 'assets');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), js = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const dupes = (list) => list.filter((x, i) => list.indexOf(x) !== i).filter((x, i, a) => a.indexOf(x) === i);
const ids = dupes([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const fns = dupes([...js.matchAll(/^ {2}function ([A-Za-z0-9_$]+)\s*\(/gm)].map((m) => m[1]));
if (ids.length) console.error('index.html: id used more than once: ' + ids.join(', '));
if (fns.length) console.error('app.js: function defined more than once: ' + fns.join(', '));
if (ids.length || fns.length) process.exit(1);
console.log('names: no duplicate ids or functions');
