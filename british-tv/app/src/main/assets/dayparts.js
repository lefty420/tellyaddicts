/* Daypart schedules: channels laid out against the clock instead of as one endless loop, so the same thing is
 * on at the same time every day, the way a real channel works.
 *
 * Each entry is { cycle, blocks, filler }. A block is { at: "18:00", exact: true, want: fn } and runs until the
 * next one starts; `want` says which of the channel's programmes belong in it. `exact` means it starts on the
 * dot, with short filler before it cut to fit, the way continuity fills up to the news.
 *
 * A block with nothing to put in it is dropped, and a channel whose blocks all come up empty falls back to the
 * ordinary shuffled loop, so a thin library never leaves a channel dead.
 */
var DAYPARTS_SRC = function (root) {      // kept as a named function so the page can hand its code to a worker (guide building off the drawing core)
  'use strict';

  function norm(s) { return ' ' + String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' '; }
  /**
   * Is this one of these programmes? Matched on the show name the library gives, and only on the title when
   * there is no show name. A clip whose description happens to mention Newsnight is not Newsnight, and matching
   * on its text put one on air as the one o'clock news.
   */
  function mentions(list) {
    var keys = list.map(function (k) { return ' ' + k.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' '; });
    return function (p) {
      var show = p.show || p.group || '';
      var t = norm(show || ((p.title || '') + ' ' + (p.sub || '')));
      for (var i = 0; i < keys.length; i++) if (t.indexOf(keys[i]) >= 0) return true;
      return false;
    };
  }
  function not(fn) { return function (p) { return !fn(p); }; }
  function any() { return true; }
  function shorter(sec) { return function (p) { return p.dur && p.dur <= sec; }; }

  // ---------------------------------------------------------------- TV Archive

  // The bulletins, national and regional. Newsround is here too: it was the news, just earlier and for children.
  var NEWS = mentions([
    'news at ten', 'news at 5 45', 'news at 545', 'one o clock news', 'six o clock news', 'nine o clock news',
    'ten o clock news', 'six oclock news', 'nine oclock news', 'bbc news', 'itn', 'itv news', 'channel 4 news',
    'newsnight', 'newsround', 'john craven', 'breakfast news', 'the news', 'news bulletin', 'news summary',
    'look north', 'look east', 'look west', 'thames news', 'granada reports', 'calendar news', 'central news',
    'anglia news', 'tyne tees', 'border news', 'points west', 'south today', 'midlands today', 'north west tonight',
    'reporting scotland', 'wales today', 'scotland today', 'ulster news', 'london tonight', 'thames at 6'
  ]);

  /** The BBC Archive clips: continuity between the programmes, not programmes in their own right. */
  function isClip(p) { return (p.group || p.show) === 'BBC Archive'; }
  /** Today's programmes: everything that is not a bulletin and not a clip. */
  function daytime(p) { return !NEWS(p) && !isClip(p); }

  var TVARCHIVE = {
    cycle: 'day',
    // the clips, and anything else short, fill the run-up to each bulletin
    filler: function (progs) { return progs.filter(function (p) { return isClip(p) || shorter(600)(p); }); },
    blocks: [
      { at: '06:00', want: isClip },
      { at: '13:00', exact: true, want: NEWS },
      { at: '13:30', want: isClip },
      { at: '18:00', exact: true, want: NEWS },
      { at: '18:30', want: isClip },
      { at: '22:00', exact: true, want: NEWS },
      { at: '22:30', want: isClip }
    ]
  };

  // ---------------------------------------------------------------- Saturday Night TV

  // The ones the evening was built around: the shows that got the 7-to-9 slot.
  var BIG = mentions([
    'noels house party', 'noel s house party', 'gladiators', 'blind date', 'the generation game',
    'generation game', 'stars in their eyes', 'beadles about', 'beadle s about', 'you bet',
    'the price is right', 'surprise surprise', 'game for a laugh', 'strike it lucky', 'big break',
    'catchphrase', 'family fortunes', 'bullseye', 'the krypton factor', 'blankety blank'
  ]);
  // after the big shows: what actually followed them on a Saturday night
  var LATE = mentions([
    'casualty', 'the two ronnies', 'tales of the unexpected', 'match of the day', 'parkinson',
    'aspel', 'film', 'the paul daniels magic show', 'paul daniels', 'jasper carrott', 'cannon and ball',
    'les dawson', 'russ abbot', 'the bob monkhouse show', 'hale and pace'
  ]);

  var SATURDAY = {
    cycle: 'day',
    filler: function (progs) { return progs.filter(shorter(900)); },
    blocks: [
      { at: '08:00', want: any },                                   // daytime: whatever the channel has
      { at: '17:30', want: function (p) { return !BIG(p) && !LATE(p); } },   // teatime, before the main event
      { at: '19:00', exact: true, want: BIG },                      // the 7-to-9 shows, starting on the hour
      { at: '21:00', want: LATE },                                  // after the watershed
      { at: '23:30', want: any }
    ]
  };

  // ---------------------------------------------------------------- The Video Shop

  /**
   * The watershed. A film plays by its certificate: family certificates through the day, 15s from eight, and
   * the 18s only after nine, as they were on television.
   *
   * A film with no certificate is treated as an 18, not as a U. The scraped list has had pornography in it, and
   * an unknown certificate is exactly the case that cannot be vouched for, so it waits until after nine rather
   * than being given the benefit of the doubt in the middle of the afternoon.
   */
  function certOf(p) { return String(p.cert || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); }
  var DAYTIME = { U: 1, UC: 1, PG: 1, '12': 1, '12A': 1, G: 1, TVY: 1, TVG: 1, TVPG: 1 };
  // R is the American 15-to-18; it waits for the watershed with them, rather than going out at eight
  var EVENING = { '15': 1, PG13: 1, TV14: 1 };
  function familyFilm(p) { return !!DAYTIME[certOf(p)]; }
  function eveningFilm(p) { return !!EVENING[certOf(p)]; }
  function lateFilm(p) { var c = certOf(p); return !DAYTIME[c] && !EVENING[c]; }   // 18, NC17, X, and the unknown

  var VIDEOSHOP = {
    cycle: 'day',
    filler: function (progs) { return progs.filter(shorter(900)); },
    blocks: [
      // the watershed runs from nine at night to half past five in the morning, so the family films start there
      { at: '05:30', exact: true, want: familyFilm },
      { at: '20:00', want: function (p) { return eveningFilm(p) || familyFilm(p); } },
      { at: '21:00', exact: true, want: lateFilm },             // the watershed, on the hour
      { at: '01:00', want: function (p) { return lateFilm(p) || eveningFilm(p); } }
    ]
  };

  // ---------------------------------------------------------------- Drama

  // The Bill is most of what the channel has, so it gets its own slot rather than swamping the day. It was an
  // eight o'clock programme; the rest of the evening is the heavier crime and the serials.
  var BILL = mentions(['the bill']);
  // Gentle and period drama: the daytime and early-evening end of the schedule
  var GENTLE = mentions([
    'heartbeat', 'ballykissangel', 'hamish macbeth', 'hetty wainthropp', 'pie in the sky', 'lovejoy',
    'peak practice', 'where the heart is', 'juliet bravo', 'upstairs downstairs', 'miss marple',
    'agatha christies poirot', 'agatha christie hour', 'casualty', 'jonathan creek', 'londons burning',
    'auf wiedersehen pet', 'a touch of frost', 'midsomer murders'
  ]);
  // The grown-up end: after the watershed
  var DARK = mentions([
    'inspector morse', 'prime suspect', 'cracker', 'the professionals', 'the sweeney', 'bergerac', 'minder',
    'spooks', 'silent witness', 'rebus', 'taggart', 'dalziel and pascoe', 'wycliffe', 'dangerfield',
    'city central', 'the cops', 'shoestring', 'i claudius'
  ]);

  var DAY = 86400;
  function secs(h, m) { return h * 3600 + m * 60; }
  function ceil5(sec) { return Math.ceil(sec / 300) * 300; }
  function seedOf(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function shuffled(list, seed) {
    var a = list.slice(), x = seed || 1;
    for (var i = a.length - 1; i > 0; i--) {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      var j = x % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** The Bill has hundreds of episodes and most of the other dramas have a handful, so left alone it takes over.
   *  It is capped at BILL_PER_DAY a day, a different set each day of the week: one at teatime, then the eight
   *  o'clock slot. Everything else in the day is the other dramas. */
  var BILL_PER_DAY = 3;
  var DRAMA = {
    cycle: 'week',
    filler: function (progs) { return progs.filter(shorter(900)); },
    make: function (progs, seed) {
      var bills = progs.filter(function (p) { return BILL(p) && p.dur >= 1200 && p.dur <= 3300; });
      bills = shuffled(bills, seedOf(String(seed) + 'bill'));
      var gentle = progs.filter(function (p) { return GENTLE(p) && !BILL(p); });
      var dark = progs.filter(function (p) { return DARK(p) && !BILL(p); });
      var rest = progs.filter(function (p) { return !BILL(p); });
      if (!gentle.length) gentle = rest;
      if (!dark.length) dark = rest;
      var blocks = [];
      for (var d = 0; d < 7; d++) {
        var o = d * DAY, n = bills.length, pick = [];
        for (var k = 0; k < BILL_PER_DAY && n; k++) pick.push(bills[(d * BILL_PER_DAY + k) % n]);
        blocks.push({ at: o + secs(6, 0), items: gentle });
        var a = pick[0];
        if (a) {
          // one Bill at half past six, then back to the others until eight
          var aEnd = secs(18, 30) + ceil5(a.dur);
          blocks.push({ at: o + secs(17, 30), items: gentle });
          blocks.push({ at: o + secs(18, 30), exact: true, items: [a] });
          blocks.push({ at: o + aEnd, exact: true, items: gentle });
        } else {
          blocks.push({ at: o + secs(17, 30), items: gentle });
        }
        if (pick.length > 1) blocks.push({ at: o + secs(20, 0), exact: true, items: pick.slice(1) });
        else blocks.push({ at: o + secs(20, 0), exact: true, items: gentle });
        blocks.push({ at: o + secs(21, 0), exact: true, items: dark });      // after the watershed
        blocks.push({ at: o + secs(23, 0), items: dark });
      }
      return blocks;
    }
  };

  // ---------------------------------------------------------------- Soaps

  var NEIGHBOURS = mentions(['neighbours']);
  var HOMEAWAY = mentions(['home and away']);
  var CROSSROADS = mentions(['crossroads']);
  var EASTENDERS = mentions(['eastenders']);
  var EMMERDALE = mentions(['emmerdale']);
  var CORRIE = mentions(['coronation street', 'brookside', 'hollyoaks', 'albion market']);
  function named(p) { return NEIGHBOURS(p) || HOMEAWAY(p) || CROSSROADS(p) || EASTENDERS(p) || EMMERDALE(p) || CORRIE(p); }

  /** Each soap at about the time it went out: Neighbours at lunch and teatime, Crossroads and Home and Away early
   *  evening, Emmerdale at seven, EastEnders at half past, and the rest of the evening's serials after them. A
   *  soap the library has only a few episodes of is topped up from the others rather than repeating itself. */
  var SOAPS = {
    cycle: 'day',
    filler: function (progs) { return progs.filter(shorter(900)); },
    make: function (progs) {
      var rest = progs.filter(function (p) { return !named(p); });
      function pool(want, min) {
        var items = progs.filter(want);
        return items.length >= (min || 1) ? (items.length >= 6 || !rest.length ? items : items.concat(rest)) : [];
      }
      // the daytime and late-night mix: every soap on the channel, so EastEnders, Neighbours and the rest can be found at
      // any time of day as well as in their own evening slots. The big soaps have far more episodes than the small ones
      // and will fill most of it; see tools/schedule-notes.md
      var all = progs;
      var plan = [
        [secs(6, 0), false, all],                               // daytime: the soaps that had no fixed slot
        [secs(13, 45), true, pool(NEIGHBOURS)],                 // lunchtime Neighbours
        [secs(14, 15), false, all],
        [secs(17, 0), false, pool(CROSSROADS)],                 // the early-evening ITV serial
        [secs(17, 35), true, pool(NEIGHBOURS)],                 // teatime Neighbours
        [secs(18, 5), false, pool(HOMEAWAY)],
        [secs(19, 0), true, pool(EMMERDALE)],
        [secs(19, 30), true, pool(EASTENDERS)],
        [secs(20, 0), true, pool(CORRIE)],
        [secs(20, 30), false, all]                              // the rest of the night, until six
      ];
      return plan.filter(function (b) { return b[2].length; }).map(function (b) { return { at: b[0], exact: b[1], items: b[2] }; });
    }
  };


  // ---------------------------------------------------------------- Real time EPG

  /**
   * A week laid out the way real channels were, for any channel without a plan of its own (Options > TV Guide >
   * Real time EPG). It knows nothing about what a programme is, only how long it runs, and shapes the week by that:
   * short items in the morning and at lunchtime, half hours through the early evening, hour-long programmes and
   * longer in prime time, films on weekend afternoons, and Saturday and Sunday laid out differently from the
   * weekdays. Programmes start on the hour and half hour. Within each kind a series plays in episode order, one show
   * after another in turn, and carries on from one day to the next.
   */
  function showOf(p) { return String(p.show || p.group || String(p.title || '').replace(/\s+S\d+E\d+.*$/i, '')).toLowerCase(); }
  function epOf(p) { var m = /S(\d{1,4})[ED](\d{1,3})/i.exec(p.title || ''); return m ? [+m[1], +m[2]] : [0, 0]; }
  /** Every show's episodes in order, the shows taken in turn. */
  function inTurn(list, seed) {
    var by = {}, keys = [];
    list.forEach(function (p, i) { var k = showOf(p); if (!by[k]) { by[k] = []; keys.push(k); } by[k].push({ p: p, i: i, e: epOf(p) }); });
    keys = shuffled(keys, seedOf(String(seed) + 'turn'));
    keys.forEach(function (k) {
      by[k].sort(function (a, b) { var x = a.e, y = b.e; return (x[0] - y[0]) || (x[1] - y[1]) || (a.i - b.i); });   // the season and episode are read once per programme, not at every comparison
    });
    var out = [];
    for (var r = 0, more = true; more; r++) {
      more = false;
      for (var j = 0; j < keys.length; j++) { var e = by[keys[j]][r]; if (e) { out.push(e.p); more = true; } }
    }
    return out;
  }
  function lengthClass(p) { var d = p.dur || 0; return d <= 1080 ? 'bite' : d <= 2400 ? 'half' : d <= 4200 ? 'hour' : d <= 6000 ? 'long' : 'film'; }
  var KIDS = { citv: 1, childrens: 1, kidsmovies: 1, kidsxmas: 1, disney: 1, mc_toons80: 1, mc_toons90: 1, mc_toons_classic: 1, mc_cbbc: 1, mc_nursery: 1, mc_teen: 1, mc_xmas_toons: 1 };
  // [time, starts on the dot, the kinds of programme that belong]; each day of the week, Sunday first
  var T = function (h, m) { return secs(h, m); };
  var WEEKDAY = [[T(6, 0), 0, 'bite half'], [T(9, 30), 0, 'half'], [T(12, 0), 0, 'half bite'], [T(14, 0), 0, 'half hour'],
    [T(17, 30), 0, 'half'], [T(20, 0), 0, 'hour half'], [T(21, 0), 0, 'hour long'],
    [T(22, 0), 0, 'half hour'], [T(23, 0), 0, 'half bite'], [T(24, 30), 0, '']];
  var WEEKDAY_KIDS = [[T(6, 30), 0, 'bite half'], [T(9, 30), 0, 'half'], [T(12, 0), 0, 'half bite'], [T(15, 30), 0, 'half bite'],
    [T(17, 0), 0, 'half'], [T(18, 30), 0, 'film long hour'], [T(20, 0), 0, 'half'], [T(22, 0), 0, 'half bite'], [T(24, 30), 0, '']];
  var SATDAY = [[T(6, 0), 0, 'bite half'], [T(9, 0), 0, 'half bite'], [T(12, 0), 0, 'half'], [T(14, 0), 0, 'long film hour'],
    [T(16, 30), 0, 'half'], [T(19, 0), 0, 'hour long'], [T(20, 30), 0, 'hour long film'],
    [T(22, 30), 0, 'half hour'], [T(24, 0), 0, '']];
  var SATDAY_KIDS = [[T(6, 30), 0, 'bite half'], [T(9, 0), 0, 'half bite'], [T(12, 0), 0, 'half'], [T(14, 0), 0, 'film long hour'],
    [T(16, 30), 0, 'half'], [T(18, 0), 0, 'half bite'], [T(19, 0), 0, 'film long hour'], [T(21, 0), 0, 'half']];
  var SUNDAY = [[T(6, 0), 0, 'bite half'], [T(9, 0), 0, 'half'], [T(12, 0), 0, 'half'], [T(14, 0), 0, 'film long'],
    [T(16, 0), 0, 'hour half'], [T(19, 0), 0, 'hour long'], [T(21, 0), 0, 'hour half'],
    [T(22, 30), 0, 'half bite'], [T(24, 0), 0, '']];
  var SUNDAY_KIDS = [[T(6, 30), 0, 'bite half'], [T(9, 0), 0, 'half bite'], [T(12, 0), 0, 'half'], [T(14, 0), 0, 'film long'],
    [T(16, 0), 0, 'half bite'], [T(18, 0), 0, 'hour long half'], [T(20, 0), 0, 'half']];

  var REAL = {
    cycle: 'week',
    /** Gap filler: the short programmes, but only when there are enough of them across enough shows. US Drama had one
     *  five-minute X-Files file, which then filled every gap on the channel (90 of the week's 228 programmes). With too
     *  few, each show's shortest programme stands in, so the gaps are shared out and each is cut to fit. */
    filler: function (progs) {
      var f = progs.filter(shorter(900)), seen = {}, n = 0;
      f.forEach(function (p) { var k = showOf(p); if (!seen[k]) { seen[k] = 1; n++; } });
      if (f.length >= 8 && n >= 3) return f;
      var best = {};
      progs.forEach(function (p) { var k = showOf(p); if (p.dur > 0 && (!best[k] || p.dur < best[k].dur)) best[k] = p; });
      var out = Object.keys(best).map(function (k) { return best[k]; });
      return out.length >= 3 ? out : (f.length ? f : progs);
    },
    make: function (progs, seed, ctx) {
      var kids = !!KIDS[ctx && ctx.id];
      var byClass = { bite: [], half: [], hour: [], long: [], film: [] };
      progs.forEach(function (p) { byClass[lengthClass(p)].push(p); });
      var lists = {};
      var ORDER = ['bite', 'half', 'hour', 'long', 'film'], shows = {};
      progs.forEach(function (p) { shows[showOf(p)] = 1; });
      var manyShows = Object.keys(shows).length >= 3;
      /** One show can own a whole kind of slot (Santa Barbara's files run 40 minutes, so every half-hour slot was
       *  Santa Barbara). When a show is more than a third of the list, other shows' programmes of the nearest lengths are
       *  added until it is about a quarter, so the slot still shows the variety the channel has. */
      function balanced(want, items) {
        var n = items.length, cnt = {}, top = '', t;
        if (!manyShows || n < 6) return items;
        items.forEach(function (p) { var k = showOf(p); cnt[k] = (cnt[k] || 0) + 1; if (!top || cnt[k] > cnt[top]) top = k; });
        if (cnt[top] / n <= 0.35) return items;
        var need = Math.ceil(cnt[top] / 0.25) - n, idx = want.map(function (k) { return ORDER.indexOf(k); }), more = [];
        progs.forEach(function (p) {
          var c = lengthClass(p), ci = ORDER.indexOf(c);
          if (want.indexOf(c) >= 0 || showOf(p) === top || (c === 'film' && want.indexOf('film') < 0)) return;
          var d = 9; idx.forEach(function (i) { d = Math.min(d, Math.abs(i - ci)); });
          more.push({ p: p, d: d });
        });
        var add = [];                                  // nearest lengths first, and within one length the shows in turn (not one show's whole run)
        for (var d = 0; d <= 4 && add.length < need; d++) {
          var at = more.filter(function (m) { return m.d === d; }).map(function (m) { return m.p; });
          if (at.length) add = add.concat(inTurn(at, seed + 'bal' + want.join('') + d));
        }
        return items.concat(add.slice(0, need));
      }
      var days = [SUNDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, SATDAY];
      if (kids) days = [SUNDAY_KIDS, WEEKDAY_KIDS, WEEKDAY_KIDS, WEEKDAY_KIDS, WEEKDAY_KIDS, WEEKDAY_KIDS, SATDAY_KIDS];
      var room = {};                                   // seconds of the week each kind of slot has to fill
      days.forEach(function (slots) {
        slots.forEach(function (sl, i) { var nx = slots[i + 1] ? slots[i + 1][0] : slots[0][0] + DAY; room[sl[2]] = (room[sl[2]] || 0) + nx - sl[0]; });
      });
      /** A kind of slot with too few programmes loops the same few all week (US Drama's half-hour slots were ten
       *  files, mostly two shows, over a hundred hours). When the list does not cover the time, the nearest lengths
       *  of other shows are added, the shows in turn, until it does. */
      function capShows(list) {                        // no show more than about half as much again as an even share
        var per = {}, ns = 0;
        list.forEach(function (p) { var k = showOf(p); if (!per[k]) { per[k] = 0; ns++; } });
        var cap = Math.max(4, Math.ceil(list.length / ns * 1.5));
        return list.filter(function (p) { return ++per[showOf(p)] <= cap; });
      }
      function topUp(want, items, kinds) {
        if (!manyShows) return items;
        var need = room[kinds] || 0, have = 0, idx = want.map(function (k) { return ORDER.indexOf(k); });
        items = capShows(items);
        items.forEach(function (p) { have += p.dur || 0; });
        if (have >= need) return items;
        var seen = {}, more = [];
        items.forEach(function (p) { seen[p.url || p.id] = 1; });
        progs.forEach(function (p) {
          var c = lengthClass(p), ci = ORDER.indexOf(c);
          if (seen[p.url || p.id] || (c === 'film' && want.indexOf('film') < 0) || (c === 'long' && want.indexOf('long') < 0 && want.indexOf('film') < 0)) return;
          var d = 9; idx.forEach(function (i) { d = Math.min(d, Math.abs(i - ci)); });
          more.push({ p: p, d: d });
        });
        var out = items.slice();
        for (var d = 0; d <= 4 && have < need; d++) {
          var at = more.filter(function (m) { return m.d === d; }).map(function (m) { return m.p; });
          inTurn(at, seed + 'top' + kinds + d).forEach(function (p) { if (have < need) { out.push(p); have += p.dur || 0; } });
        }
        return capShows(out);
      }
      function listFor(kinds) {                        // the kinds named, in one list; everything when there are too few of them
        if (lists[kinds]) return lists[kinds];
        var items = [], want = kinds.split(' ');
        want.forEach(function (k) { if (byClass[k]) items = items.concat(byClass[k]); });
        items = balanced(want, items);
        if (kinds) items = topUp(want, items, kinds);
        if (items.length < 3) return (lists[kinds] = listFor.all || (listFor.all = { key: 'any', items: inTurn(progs, seed + 'any') }));
        return (lists[kinds] = { key: kinds, items: inTurn(items, seed + kinds) });
      }
      var blocks = [];
      days.forEach(function (slots, d) {
        slots.forEach(function (sl) {
          var l = listFor(sl[2]);
          blocks.push({ at: d * DAY + sl[0], exact: !!sl[1], items: l.items, ordered: true, cursor: l.key });
        });
      });
      return blocks;
    }
  };

  var DAYPARTS = { tvarchive: TVARCHIVE, saturday: SATURDAY, videoshop: VIDEOSHOP, drama: DRAMA, soaps: SOAPS };
  // the Magic movie channels keep the Video Shop's watershed
  ['mc_action', 'mc_horror', 'mc_scifi_movies', 'mc_comedy_movies', 'mc_thriller', 'mc_drama_movies', 'xmasmovies'].forEach(function (id) { DAYPARTS[id] = VIDEOSHOP; });

  /** Build a clock schedule for this channel, or null to use the ordinary shuffled loop. `days` is how long the
   *  schedule runs before it repeats: each day (or week, for a weekly plan) is laid out afresh from its own seed. */
  function schedule(channelId, progs, seed, days, opts) {
    // Real time EPG: a channel with no plan of its own gets the general week; the adverts channel keeps its own way
    var plan = DAYPARTS[channelId] || (opts && opts.real && channelId !== 'adbreak' ? REAL : null);
    if (!plan || !progs || progs.length < 4 || !root.Engine) return null;
    var unitDays = plan.cycle === 'week' ? 7 : 1;
    var n = Math.max(1, Math.min(28, Math.round((days || 1) / unitDays)));
    var list = [], cursors = {};
    for (var d = 0; d < n; d++) {
      var sd = d ? seed + '|d' + d : seed;
      var blocks = [];
      if (plan.make) blocks = plan.make(progs, sd, { id: channelId });          // a plan that needs more than "which programmes fit"
      else plan.blocks.forEach(function (b) {
        var items = progs.filter(b.want);
        if (items.length) blocks.push({ at: b.at, exact: b.exact, items: items });
      });
      if (blocks.length < 2) { if (d === 0) return null; break; }   // nothing to shape: an ordinary loop is more honest
      var filler = plan.filler ? plan.filler(progs) : [];
      list.push(root.Engine.buildClockSchedule(blocks, filler.length ? filler : progs, sd, plan.cycle, cursors));
    }
    return n > 1 ? root.Engine.joinCycles(list) : list[0];
  }

  var Dayparts = { has: function (id, real) { return !!DAYPARTS[id] || (!!real && id !== 'adbreak'); }, schedule: schedule, isNews: NEWS };
  if (typeof module !== 'undefined' && module.exports) module.exports = Dayparts; else root.DAYPARTS = Dayparts;
};
DAYPARTS_SRC(typeof window !== 'undefined' ? window : this);
