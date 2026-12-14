/* The Telly Addicts addon: the Telly Addict Scraper's search, built into the app.
 *
 * It answers like a Stremio addon (/manifest.json, /stream/series/tt0081912:3:4.json), so the addon list, the
 * sources screen and "addons as a main source" treat it like any other. Asked for an episode, it looks the IMDb
 * number up on TVmaze, searches the whole show once on archive.org and YouTube, and keeps only what the scraper
 * would keep: the show's name in the title, no junk words, no box sets, the right file size, no American or foreign
 * copies, no video game recordings or blocked uploads, and on YouTube only full episodes. Every episode found is
 * remembered for a week, so the show's other episodes answer at once.
 *
 * The rules are the scraper's own (data/addon-rules.json, written by its addon_rules.py; a copy ships with the app).
 * Episode numbers and air dates are read the scraper's way (library.parse_episode). Nothing runs on a computer.
 */
(function (root) {
  'use strict';

  var BASE = 'builtin:telly-addicts';
  var NAME = 'Telly Addicts addon';
  var MANIFEST = { id: 'uk.tellyaddicts.builtin', version: '1.0.0', name: NAME, description: 'Episodes found on archive.org and YouTube with the Telly Addict Scraper’s rules.',
    resources: ['stream'], types: ['series'], idPrefixes: ['tt'], catalogs: [] };
  // What is found is kept for KEEP and answered from at once; after FRESH the show is searched again behind the scenes.
  var KEEP = 90 * 86400000, FRESH = 7 * 86400000, DAY = 86400000, MAX_ITEMS = 40, FIRST_WAIT = 13000;

  var R = null, X = {}, RSIG = '';       // the rules, their patterns compiled, and a fingerprint of them
  function rx(src, flags) { try { return new RegExp(src, flags || ''); } catch (e) { return null; } }
  function sigOf(text) { var h = 0; for (var i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0; return text.length + ':' + h; }
  function setRules(r) {
    if (!r || r.format !== 'telly-addicts-addon-rules') return false;
    var sig = sigOf(JSON.stringify(r));
    if (sig !== RSIG) shows = {};          // new rules: what was found under the old ones is looked for again
    R = r; RSIG = sig;
    X = {
      callsign: rx(r.us_callsign), nonLatin: rx(r.non_latin, 'g'), prefixNum: rx('^(?:' + r.prefix_num + ')$'), sxxexx: rx(r.sxxexx, 'i'),
      game: rx(r.game_rec, 'i'), gameCh: rx(r.game_channel, 'i'), season: rx(r.season_re), date2: rx(r.date2, 'g'),
      ep: r.ep_patterns.map(function (p) { return [rx(p[0]), p[1]]; }),
      dates: r.date_patterns.map(function (p) { return [rx(p[0], 'g'), p[1]]; }),
      notThis: {}, noise: {}, nextOk: {}, english: {},
      yt: {}
    };
    Object.keys(r.not_this_show || {}).forEach(function (k) { X.notThis[k] = rx(r.not_this_show[k], 'i'); });
    r.prefix_noise.forEach(function (w) { X.noise[w] = 1; });
    r.next_ok.forEach(function (w) { X.nextOk[w] = 1; });
    r.english_codes.forEach(function (w) { X.english[w] = 1; });
    Object.keys(r.yt).forEach(function (k) { X.yt[k] = rx(r.yt[k], 'i'); });
    var u = r.uk;                                      // game shows: only the British version (the scraper's uk_versions.py)
    X.uk = u ? { games: {}, req: {}, none: {}, uk: rx(u.uk, 'g'), ukci: rx(u.uk_ci, 'gi'), weak: rx(u.uk_weak || '(?!)', 'g'), date: rx(u.uk_date || '(?!)'), fx: rx(u.foreign), up: rx(u.uk_uploaders, 'i') } : null;
    if (u) {
      u.game_shows.forEach(function (n) { X.uk.games[showKey(n)] = 1; });
      u.require_uk.forEach(function (k) { X.uk.req[k] = 1; });
      (u.no_uk_version || []).forEach(function (k) { X.uk.none[k] = 1; });
    }
    return true;
  }

  // ---- the scraper's text rules (library.py and telly_addict_scraper.py) ----
  function norm(s) {
    s = String(s == null ? '' : s);
    if (/[^\x00-\x7f]/.test(s)) s = s.normalize('NFKD').replace(/[^\x00-\x7f]/g, '');      // Pokémon -> Pokemon
    return s.toLowerCase().replace(/\.(mp4|m4v|mkv|avi|mpg|mpeg|ogv)$/, '').replace(/&/g, ' and ')
      .replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function showKey(name) { var k = norm(name); if (k.indexOf('the ') === 0) k = k.slice(4); return k.replace(/ /g, ''); }
  function nameTokens(name) { var t = norm(name).split(' ').filter(Boolean); if (t[0] === 'the') t = t.slice(1); return t; }
  function has(hay, needle) { return (' ' + hay + ' ').indexOf(' ' + needle + ' ') >= 0; }
  function isNum(tok) { return X.prefixNum && X.prefixNum.test(tok || ''); }

  function oneWordFollowedOk(word, title) {
    var toks = String(title || '').match(/[A-Za-z0-9À-ɏ'’]+|[^\sA-Za-z0-9]/g) || [];
    // a letter or digit of any script starts a word (Python's isalnum); punctuation and symbols do not
    var n = toks.map(function (t) { return /^[A-Za-z0-9]/.test(t) || /^[^\x00-\x7f -¿×÷ -⯿　-〿＀-／]/.test(t) ? norm(t).replace(/ /g, '') : null; });
    var i = 0;
    while (i < toks.length && (n[i] === null || X.noise[n[i]] || isNum(n[i]))) { if (n[i] === word) break; i++; }
    if (i >= toks.length || n[i] !== word) return false;
    var j = i + 1;
    if (j >= toks.length || n[j] === null) return true;              // the end, or "Rainbow - ...", "Chef! ..."
    return !!X.nextOk[n[j]] || isNum(n[j]);
  }
  function leadName(title) {
    var t = String(title || ''), m = X.sxxexx && X.sxxexx.exec(t);
    if (m) { var lead = t.slice(0, m.index); if (/[A-Za-z]{2}/.test(lead)) return lead; }
    return t;
  }
  /** The scraper's show_in_title: longer names anywhere, a one-word name only where it starts the title. */
  function showInTitle(name, title) {
    var nt = nameTokens(name);
    if (!nt.length) return false;
    title = leadName(title);
    var other = X.notThis[showKey(name)];
    if (other && other.test(title)) return false;
    var tt = norm(title).split(' ').filter(Boolean);
    if (nt.length > 1) {
      if (has(tt.join(' '), nt.join(' '))) return true;
      var core = nt.filter(function (w) { return w !== 'and'; });
      return core.length >= 2 && core.length <= 3 && showInTitle(core.join(''), title);
    }
    if (norm(name).split(' ')[0] === 'the' && has(tt.join(' '), 'the ' + nt[0])) return true;
    var i = 0;
    while (i < tt.length && (X.noise[tt[i]] || isNum(tt[i]))) { if (tt[i] === nt[0]) break; i++; }
    if (tt[i] !== nt[0]) return false;
    return oneWordFollowedOk(nt[0], title);
  }
  function languages(v) {
    if (Array.isArray(v)) v = v.join(';');
    return String(v || '').split(/[;,/|]+/).map(norm).filter(Boolean);
  }
  /** Why this looks like an upload without an English soundtrack, or ''. */
  function foreignHit(text, language, own) {
    var raw = String(text || ''), t = ' ' + norm(raw) + ' ';
    (own || []).forEach(function (n) { n = norm(n); if (n) t = t.split(' ' + n + ' ').join(' '); });
    if (R.english_markers.some(function (m) { return t.indexOf(' ' + m + ' ') >= 0; })) return '';
    var L = languages(language);
    if (L.length && !L.some(function (l) { return X.english[l] || l.indexOf('english') === 0; })) return L.join(', ') + ' audio (archive.org)';
    var stripped = raw;
    (own || []).forEach(function (n) { if (n) stripped = stripped.split(n).join(' '); });
    if (X.nonLatin && (stripped.match(X.nonLatin) || []).length >= 2) return 'non-English writing in the title';
    var w = R.foreign_words.filter(function (f) { return t.indexOf(' ' + norm(f) + ' ') >= 0; })[0];
    return w ? 'foreign-language word ‘' + w + '’' : '';
  }
  /** The first US network or station named, or ''. */
  function americanHit(text) {
    var m = X.callsign && X.callsign.exec(text || '');
    if (m) return m[0];
    var t = ' ' + norm(text) + ' ';
    return R.us_terms.filter(function (term) { var n = norm(term); return n && t.indexOf(' ' + n + ' ') >= 0; })[0] || '';
  }
  /** Why an upload of a show that also had an American version looks like the American one, or ''. */
  function americanVersion(show, text) {
    var v = R.same_name[showKey(show || '')];
    if (!v) return '';
    var raw = String(text || ''), t = ' ' + norm(raw) + ' ', inT = function (w) { return t.indexOf(' ' + norm(w) + ' ') >= 0; };
    if (v[1].some(inT) || R.uk_version_words.some(inT)) return '';
    var host = v[0].filter(inT)[0];
    if (host) return 'hosted by ' + host + ', the American version';
    if (raw.indexOf('$') >= 0) return 'prizes in dollars, the American version';
    var w = R.us_version_words.filter(inT)[0];
    return w ? '‘' + w + '’, the American version' : '';
  }
  function gameRecording(text) { var t = String(text || '').replace(/_/g, ' '); return (X.game && X.game.test(t)) || (X.gameCh && X.gameCh.test(t)); }
  function blocked(ident, fname, show) {
    var t = (String(ident || '') + ' ' + String(fname || '')).toLowerCase(), subs = R.wrong_for_show[showKey(show || '')] || [];
    return R.blocked.some(function (b) { return t.indexOf(b) >= 0; }) || subs.some(function (b) { return t.indexOf(b) >= 0; });
  }
  /** The scraper's per-file tests for one archive.org file, or the reason it is left out. */
  function fileWhy(show, docTitle, fname, size, ident) {
    var tl = String(docTitle || '').toLowerCase(), text = String(fname || '').toLowerCase() + ' ' + tl;
    var ex = R.excludes.filter(function (w) { return tl.indexOf(w) >= 0; })[0];
    if (ex) return 'junk word ‘' + ex + '’';
    if (R.bundle.some(function (b) { return text.indexOf(b) >= 0; })) return 'a box set in one file';
    if (size && (size > R.max_mb * 1e6 || size < R.min_mb * 1e6)) return 'size ' + Math.round(size / 1e6) + ' MB';
    var us = americanHit(fname) || americanVersion(show, fname + ' ' + docTitle);
    if (us) return 'American (' + us + ')';
    var fx = foreignHit(fname, null, [show]);
    if (fx) return 'not English (' + fx + ')';
    if (gameRecording(fname + ' ' + ident) || blocked(ident, fname, show)) return 'not an episode';
    return '';
  }

  // ---- which episode a file is (library.parse_episode) ----
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function iso(y, mo, d) {
    var t = new Date(Date.UTC(y, mo - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d ? y + '-' + pad(mo) + '-' + pad(d) : '';
  }
  function findDate(text) {
    for (var i = 0; i < X.dates.length; i++) {
      var re = X.dates[i][0], kind = X.dates[i][1], m;
      if (!re) continue;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        var g = m.slice(1).filter(function (x) { return x !== undefined; }), y, mo, d, out;
        if (kind === 'mdy') { y = +g[2]; mo = R.months[g[0]]; d = +g[1]; }
        else if (kind === 'dmy') { y = +g[2]; mo = R.months[g[1]]; d = +g[0]; }
        else if (kind === 'ymd') { y = +g[0]; mo = +g[1]; d = +g[2]; }
        else { d = +g[0]; mo = +g[1]; y = +g[2]; if (mo > 12 && d <= 12) { var s = d; d = mo; mo = s; } }
        out = mo ? iso(y, mo, d) : '';
        if (out) return out;
      }
    }
    return '';
  }
  function findDate2(raw) {
    var re = X.date2, m;
    if (!re) return '';
    re.lastIndex = 0;
    while ((m = re.exec(raw || ''))) {
      var a = +m[1], sep = m[2], b = +m[3], yy = +m[4], y = yy >= 60 ? 1900 + yy : yy <= 10 ? 2000 + yy : 0, d, mo;
      if (!y) continue;
      if (a > 12 && b <= 12) { d = a; mo = b; } else if (b > 12 && a <= 12) { mo = a; d = b; }
      else if (a <= 12 && b <= 12) { if (sep === ':') { mo = a; d = b; } else { mo = b; d = a; } } else continue;
      var out = iso(y, mo, d);
      if (out) return out;
    }
    return '';
  }
  /** 'S03E04', 'E04', 'D:1983-12-01' or 'T:<the name>' for a file, the way the scraper files it. */
  function epKey(fileName, sourceTitle) {
    var base = String(fileName || '').split('/').pop(), text = norm(base), season = null, episode = null;
    for (var i = 0; i < X.ep.length; i++) {
      var re = X.ep[i][0], m = re && re.exec(text);
      if (!m) continue;
      if (X.ep[i][1] === 'se') { season = +m[1]; episode = +m[2]; }
      else {
        episode = +m[1];
        var sm = X.season.exec(text.slice(0, m.index)) || X.season.exec(norm(sourceTitle));
        if (sm) season = +(sm[1] || sm[2]);
      }
      break;
    }
    if (episode !== null) return season !== null ? 'S' + pad(season) + 'E' + pad(episode) : 'E' + pad(episode);
    var d = findDate(text) || findDate2(base);
    return d ? 'D:' + d : 'T:' + text;
  }

  // ---- game shows: only the British version (uk_versions.verdict / not_british) ----
  function hostIn(n, h, plural) { var t = norm(h); return t && new RegExp(' ' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (plural ? 's?' : '') + ' ').test(n); }
  function ukVerdict(show, title, extra, files) {
    var U = X.uk, k = showKey(show);
    files = files || [];
    if (!showInTitle(show, title) && !files.some(function (f) { return showInTitle(show, f); })) return ['not the show', 'the title does not name ' + show];
    if (U.none[k]) return ['foreign', 'there was no British version'];
    var tf0 = title + ' ' + files.join(' '), raw = tf0 + ' ' + extra, n = ' ' + norm(raw) + ' ';
    var hosts = R.uk.show_hosts[k] || [[], []];
    var uk = hosts[0].filter(function (h) { return hostIn(n, h, true); }).concat(raw.match(U.uk) || [], raw.match(U.ukci) || [], tf0.match(U.weak) || []);
    var yr = R.uk.uk_only_years[k], fy = R.uk.foreign_years[k] || [];
    var ys = (tf0.match(/\b(19[4-9]\d|200\d)\b/g) || []).map(Number);
    if (yr && ys.length && ys.every(function (y) { return y >= yr[0] && y <= yr[1] && fy.indexOf(y) < 0; })) uk.push('aired ' + ys[0]);
    var fx = hosts[1].filter(function (h) { return hostIn(n, h, false); }), m = U.fx.exec(raw);
    if (m) fx.push(m[0]);
    var a = americanHit(raw); if (a && a.toLowerCase() !== 'abc') fx.push(a);
    var av = americanVersion(show, raw); if (av) fx.push(av);
    if (fx.length && !uk.length) return ['foreign', fx.join(', ')];
    if (fx.length) {                                   // both: what the upload's own title says decides
      var n2 = ' ' + norm(tf0) + ' ', tf = U.fx.exec(tf0) || hosts[1].filter(function (h) { return hostIn(n2, h, false); })[0];
      var ukT = (tf0.match(U.uk) || []).length + (tf0.match(U.ukci) || []).length + (tf0.match(U.weak) || []).length +
        hosts[0].filter(function (h) { return hostIn(n2, h, true); }).length;
      if ((tf || U.req[k]) && !ukT) return ['foreign', 'the title says so'];
      return ['keep', ''];
    }
    if (U.req[k] && !uk.length && !U.date.test(tf0)) return ['no sign it is British', ''];
    return ['keep', ''];
  }
  /** Why this copy of a game show is not the British one (or not the show), or '' to keep it. Other shows: always ''. */
  function notBritish(show, title, extra, files, uploader, youtube) {
    var U = X.uk;
    if (!U || !U.games[showKey(show)]) return '';
    if (youtube && U.up && U.up.test(uploader || '')) return '';
    var v = ukVerdict(show, title, (extra || '') + ' ' + (uploader || ''), files);
    U.uk.lastIndex = 0;
    if (v[0] === 'not the show') return youtube && !U.uk.test(title + ' ' + (uploader || '')) ? 'not the show (' + v[1] + ')' : '';
    if (v[0] === 'foreign') return 'not the British version (' + v[1] + ')';
    if (v[0] === 'no sign it is British') return 'not the British version (nothing shows it is British)';
    return '';
  }

  // ---- YouTube (youtube_source.py) ----
  function okVideo(show, title, by) {
    var y = X.yt;
    if ((y.junk && y.junk.test(title)) || (y.junk2 && y.junk2.test(title)) || (y.not_uk && y.not_uk.test(title)) || (y.music_by && y.music_by.test(by || ''))) return false;
    if (y.year && y.year.test(title)) return false;                     // a title year after 1999
    var sk = String(show).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp("^(?!series|season|episode|ep\\b)[\\w']+(?:\\s[\\w']+){0,2}\\s+(on|talks|reacts to|plays|reviews)\\s+(the\\s+)?" + sk + '\\b').test(String(title).toLowerCase().trim())) return false;
    var letters = String(title).match(/[A-Za-zÀ-ɏͰ-ϿЀ-ӿ֐-ۿऀ-ॿ฀-๿぀-ヿ㐀-鿿가-힯]/g) || [];
    if (letters.length && letters.filter(function (c) { return c.charCodeAt(0) < 128; }).length / letters.length <= 0.8) return false;     // another language
    return !notBritish(show, title, '', [], by, true);
  }
  function ytNumbers(title) {
    var y = X.yt, se = y.se && y.se.exec(title), tm = y.series && y.series.exec(title), em = y.ep && y.ep.exec(title), pm = y.part && y.part.exec(title), s = 0, e = 0;
    if (se) return { s: +(se[1] || se[3]), e: +(se[2] || se[4]) };
    if (tm) s = +tm[1];
    if (em) e = +em[1]; else if (pm) e = +(pm[1] || pm[2]);
    return { s: s, e: e };
  }
  var KEY = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ''); };

  // ---- the search ----
  var io = null;                // { http(url) -> Promise<text>, yt(query) -> Promise<text>, get(k), set(k, v), log(text) }
  var shows = {}, running = {};
  function log(t) { try { if (io && io.log) io.log('TELLY ADDON: ' + t); } catch (e) { /* no log */ } }
  function loadShow(imdb) {
    if (shows[imdb]) return shows[imdb];
    var s = null;
    try { s = io.get('taddon:' + imdb); } catch (e) { s = null; }
    if (s && s.done && s.rs === RSIG && Date.now() - s.at < KEEP) shows[imdb] = s;
    return shows[imdb] || null;
  }
  function add(rec, key, stream) {
    var l = rec.eps[key] || (rec.eps[key] = []);
    if (!l.some(function (x) { return (x.url && x.url === stream.url) || (x.ytId && x.ytId === stream.ytId); })) l.push(stream);
  }
  function searchUrl(name) {
    var q = 'title:("' + name.replace(/"/g, '') + '") AND (format:"MPEG4" OR format:"h.264" OR format:"512Kb MPEG4" OR format:"Matroska")';
    return 'https://archive.org/advancedsearch.php?q=' + encodeURIComponent(q) +
      ['identifier', 'title', 'creator', 'publisher', 'subject', 'language', 'description', 'contributor'].map(function (f) { return '&fl%5B%5D=' + f; }).join('') +
      '&sort%5B%5D=downloads+desc&rows=400&output=json';
  }
  function flat(v) { return Array.isArray(v) ? v.join(' ') : String(v || ''); }
  /** The upload-level tests (the search answer carries its language, uploader, tags and description). */
  function docWhy(show, d) {
    var title = flat(d.title);
    if (!showInTitle(show, title)) return 'does not name the show';
    var fx = foreignHit('', d.language);
    if (fx) return 'not English (' + fx + ')';
    var us = americanHit([d.creator, d.publisher, d.subject, d.contributor].map(flat).join(' '));
    if (us) return 'American broadcast (' + us + ')';
    var av = americanVersion(show, title + ' ' + flat(d.description).replace(/<[^>]+>/g, ' ') + ' ' + flat(d.creator) + ' ' + flat(d.subject));
    return av || '';
  }
  function pool(items, n, fn) {
    var i = 0, workers = [];
    function next() { if (i >= items.length) return Promise.resolve(); var it = items[i++]; return Promise.resolve().then(function () { return fn(it); }).then(null, function () { /* one upload failed */ }).then(next); }
    for (var w = 0; w < Math.min(n, items.length); w++) workers.push(next());
    return Promise.all(workers);
  }
  function save(imdb, rec) { try { io.set('taddon:' + imdb, rec); } catch (e) { /* kept for this run only */ } }
  /** [quiet]: a recheck of a show already known, which keeps its old answers unless the whole search gets through. */
  function search(imdb, quiet) {
    var t0 = Date.now(), rec = { at: Date.now(), used: Date.now(), done: false, rs: RSIG, name: '', eps: {}, guide: {} }, byTitle = {};
    if (!quiet) shows[imdb] = rec;
    return io.http('https://api.tvmaze.com/lookup/shows?imdb=' + encodeURIComponent(imdb)).then(JSON.parse).then(function (show) {
      rec.name = show.name;
      return io.http('https://api.tvmaze.com/shows/' + show.id + '/episodes?specials=1').then(JSON.parse, function () { return []; });
    }).then(function (eps) {
      (eps || []).forEach(function (e) {
        if (!e.number) return;
        var k = 'S' + pad(e.season) + 'E' + pad(e.number), t = norm(e.name || '');
        rec.guide[k] = e.airdate || '';
        if (t.length > 6) byTitle[t] = k;
      });
      var name = rec.name;
      log(imdb + ' is ' + name + ' (' + Object.keys(rec.guide).length + ' in the guide)');
      var fileBy = function (key, stream) {
        if (key.indexOf('T:') === 0) {                         // named by its episode title only: the guide's number for that title
          var hit = Object.keys(byTitle).filter(function (t) { return has(key.slice(2), t); })[0];
          if (hit) add(rec, byTitle[hit], stream);
          return;
        }
        add(rec, key, stream);
      };
      var archive = io.http(searchUrl(name)).then(JSON.parse).then(function (r) {
        var docs = ((r.response || {}).docs || []).filter(function (d) { return !docWhy(name, d); }).slice(0, MAX_ITEMS);
        log(name + ': ' + docs.length + ' archive.org uploads pass');
        return pool(docs, 4, function (d) {
          return io.http('https://archive.org/metadata/' + encodeURIComponent(d.identifier)).then(JSON.parse).then(function (m) {
            var title = flat(d.title);
            if (notBritish(name, title, [d.description, d.creator, d.subject, d.publisher].map(flat).join(' ').replace(/<[^>]+>/g, ' '),
                (m.files || []).map(function (f) { return f.name || ''; }).filter(function (f) { return /\.(mp4|m4v|mkv)$/i.test(f); }))) return;
            (m.files || []).forEach(function (f) {
              var fname = f.name || '', size = +f.size || 0;
              if (!/\.(mp4|m4v|mkv)$/i.test(fname) || fileWhy(name, title, fname, size, d.identifier)) return;
              fileBy(epKey(fname, title), { url: 'https://archive.org/download/' + encodeURIComponent(d.identifier) + '/' + fname.split('/').map(encodeURIComponent).join('/'),
                name: 'Telly Addicts\narchive.org', title: 'archive.org \u00b7 ' + fname.split('/').pop() + '\n' + title + (size ? ' (' + Math.round(size / 1e6) + ' MB)' : ''),
                behaviorHints: size ? { bingeGroup: 'telly-addicts-' + d.identifier, videoSize: size } : { bingeGroup: 'telly-addicts-' + d.identifier } });
            });
          });
        });
      }, function (e) { rec.partial = true; log(name + ': archive.org search failed ' + (e && e.message)); });
      var youtube = !io.yt ? Promise.resolve() : Promise.all([name + ' full episode', name].map(function (q) {
        return io.yt(q).then(JSON.parse).then(function (r) { return r.items || []; }, function () { rec.partial = true; return []; });
      })).then(function (lists) {
        var seen = {}, want = KEY(name), n = 0;
        [].concat.apply([], lists).forEach(function (v) {
          if (seen[v.id] || KEY(v.title).indexOf(want) < 0 || !okVideo(name, v.title, v.channel) || v.dur < 8 * 60) return;
          seen[v.id] = 1; n++;
          var nb = ytNumbers(v.title), d = findDate(norm(v.title)) || findDate2(v.title);
          var key = nb.s && nb.e ? 'S' + pad(nb.s) + 'E' + pad(nb.e) : d ? 'D:' + d : 'T:' + norm(v.title);
          fileBy(key, { ytId: v.id, name: 'Telly Addicts\nYouTube', title: 'YouTube \u00b7 ' + v.title + '\n' + (v.channel || '') });
        });
        log(name + ': ' + n + ' YouTube videos pass');
      });
      return Promise.all([archive, youtube]);
    }).then(function () {
      rec.done = true; rec.at = Date.now();
      log((rec.name || imdb) + ': ' + Object.keys(rec.eps).length + ' episodes found in ' + Math.round((Date.now() - t0) / 1000) + ' s');
      var old = quiet && shows[imdb];
      if (old && rec.partial) { old.at = Date.now() - FRESH + DAY; save(imdb, old); return old; }     // part of it failed: ask again tomorrow
      if (rec.partial) rec.at = Date.now() - FRESH;              // part of it failed: ask again next time
      if (old) rec.used = old.used;
      shows[imdb] = rec;
      save(imdb, rec);
      return rec;
    }, function (e) {
      log(imdb + ': lookup failed ' + (e && e.message));
      if (!quiet) delete shows[imdb];                           // try again next time
      throw e;
    });
  }
  function pick(rec, s, e) {
    var k = 'S' + pad(s) + 'E' + pad(e), day = rec.guide[k], out = (rec.eps[k] || []).slice();
    if (day) out = out.concat(rec.eps['D:' + day] || []);
    return out.sort(function (a, b) { return (a.ytId ? 1 : 0) - (b.ytId ? 1 : 0); });     // archive.org before YouTube
  }
  function start(imdb, quiet) {
    return running[imdb] || (running[imdb] = search(imdb, quiet).then(function (r) { delete running[imdb]; return r; }, function () { delete running[imdb]; return null; }));
  }
  /** Streams for one episode: at once when it has been found before; otherwise as soon as a copy of it turns up,
   *  when the search ends, or after FIRST_WAIT, whichever is first (the search carries on and is remembered). */
  function streams(imdb, s, e) {
    var rec = loadShow(imdb);
    if (rec && rec.done) {
      var found = pick(rec, s, e), age = Date.now() - rec.at;
      rec.used = Date.now(); save(imdb, rec);
      if (found.length || age < 3600000) {                      // (looked within the hour: it is not there)
        if (age > FRESH) start(imdb, true);
        return Promise.resolve(found);
      }
      if (!running[imdb]) delete shows[imdb];                   // this one was missing: look again now
    }
    var job = start(imdb, false);
    return new Promise(function (res) {
      var over = false, end = function () { if (!over) { over = true; clearInterval(t); res(shows[imdb] ? pick(shows[imdb], s, e) : []); } };
      var t = setInterval(function () { if (shows[imdb] && pick(shows[imdb], s, e).some(function (x) { return x.url; })) setTimeout(end, 800); }, 500);
      job.then(end, end);
      setTimeout(end, FIRST_WAIT);
    });
  }
  /** An addon request (the part after the base), answered as the JSON text a web addon would send. */
  function handle(path) {
    if (!R) return Promise.reject(new Error('rules not loaded'));
    if (/^\/manifest\.json$/.test(path)) return Promise.resolve(JSON.stringify(MANIFEST));
    var m = /^\/stream\/series\/(tt\d+):(\d+):(\d+)\.json$/.exec(path);
    if (!m) return Promise.resolve(JSON.stringify({ streams: [] }));
    return streams(m[1], +m[2], +m[3]).then(function (l) { return JSON.stringify({ streams: l }); });
  }

  root.TELLYADDON = { BASE: BASE, NAME: NAME, MANIFEST: MANIFEST, setRules: setRules, init: function (o) { io = o; }, handle: handle,
    _t: { norm: norm, showInTitle: showInTitle, foreignHit: foreignHit, americanHit: americanHit, americanVersion: americanVersion,
          fileWhy: fileWhy, epKey: epKey, okVideo: okVideo, ytNumbers: ytNumbers, docWhy: docWhy, notBritish: notBritish } };
})(typeof window !== 'undefined' ? window : this);
