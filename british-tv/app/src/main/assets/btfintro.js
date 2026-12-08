/* The jump into Back to the Future: a short retro pixel film drawn on a 480 x 270 canvas, scaled up blocky, with scanlines over it.
 * Full version (the first time each run): night, a wet street; two original characters (an old inventor and a young driver) walk to
 * the car and get in under its lifting door; a caption. Inside: the road ahead through the windscreen, the speedometer climbing and the
 * destination year rolling while the app loads (the scene that may wait: a stutter there looks like dials ticking). Then from behind the
 * car crackles with electricity, drives off leaving two trails of fire, and vanishes in a flash at 88 mph; the white fades into the page.
 * Short version: the drive-off only.
 * hooks: load() at the dashboard, progress() 0..1, ready() true once there is enough to show, build() under the white, done() at the end.
 * Returns { skip() } to cut straight to the flash. */
(function (root) {
  'use strict';
  var W = 480, H = 270;

  // ---- sprites: rows of characters, one colour each
  function sprite(rows, pal) {
    var c = document.createElement('canvas'); c.width = rows[0].length; c.height = rows.length;
    var x = c.getContext('2d');
    rows.forEach(function (r, y) { for (var i = 0; i < r.length; i++) { var p = pal[r[i]]; if (p) { x.fillStyle = p; x.fillRect(i, y, 1, 1); } } });
    return c;
  }
  // Dan, the dentist: neat white hair, a head-lamp, teal scrubs with a dental mirror in the pocket, white clogs
  var OLD_TOP = [
    '...wwwwww...', '..wwwwwwww..', '..wbbLLbbw..', '..wkkkkkkw..', '...kokkok...', '...kkkkkk...', '...kkmmkk...', '....kkkk....',
    '.cccckkcccc.', 'ccccckkccccc', 'cccccccqqccc', 'ccccccciqccc', 'kcccccccqcck', 'kcccccccccck', '.cccccccccc.', '.cccccccccc.',
    '.CCCCCCCCCC.', '..ppppppp...'
  ];
  var OLD_PAL = { w: '#eef1f4', b: '#30343c', L: '#fff6c8', k: '#e7b98f', o: '#1b1d22', m: '#b07a5a', c: '#2a9d9a', C: '#217d7a', q: '#217d7a', i: '#cfd6dd', p: '#217d7a', s: '#f2f2f2' };
  // his brother, who drives: brown hair, green eyes, a navy hoodie and jeans, white trainers
  var KID_TOP = [
    '..hhhhhhh...', '.hhhhhhhhh..', '.hhkkkkkhh..', '..kgkkkgk...', '..kkkkkkk...', '...kkmkk....', '....kkk.....',
    '..nnNNNnn...', '.nnnNnNnnn..', '.nnnnwnnnn..', '.nnnnwnnnn..', 'nnnnnnnnnnn.', 'knnnnnnnnnk.', 'k.nnnnnnn.k.', '..NNNNNNN...'
  ];
  var KID_PAL = { h: '#5a3a22', k: '#e8b48e', g: '#3fbf6a', m: '#b07a5a', n: '#24345a', N: '#1a2644', w: '#cfd6e8', e: '#3a5fa8', s: '#f2f2f2' };
  function legs(pal, frame, n, top) {      // four frames of walking, n rows long, under the body
    var c = pal.p ? 'p' : 'e', rows = [];
    var a = [[3, 7], [4, 6], [5, 5], [4, 6]][frame], b = [[3, 7], [2, 8], [3, 7], [4, 6]][frame];
    for (var i = 0; i < n; i++) {
      var r = '............'.split(''), last = i === n - 1;
      var l = Math.round(a[0] + (b[0] - a[0]) * i / n), rr = Math.round(a[1] + (b[1] - a[1]) * i / n);
      r[l] = r[l + 1] = last ? 's' : c; r[rr] = r[rr + 1] = last ? 's' : c;
      rows.push(r.join(''));
    }
    return sprite(top.concat(rows), pal);
  }

  // a 3 x 5 pixel font, for the number plate
  var F35 = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011',
    H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '101111111111101', O: '010101101101010',
    P: '110101110100100', Q: '010101101111011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101',
    X: '101101010101101', Y: '101101010010010', Z: '111001010100111', '0': '111101101101111', '1': '010110010010111', '2': '110001010100111', '3': '110001010001110', '4': '101101111001001',
    '5': '111100110001110', '6': '011100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001110' };
  function pixText(ctx, str, x0, y0, col) { ctx.fillStyle = col; for (var i = 0; i < str.length; i++) { var g = F35[str[i]]; if (g) for (var k = 0; k < 15; k++) if (g[k] === '1') ctx.fillRect(x0 + i * 4 + k % 3, y0 + Math.floor(k / 3), 1, 1); } }
  var PLATE = 'ALLAN0AMSER';
  root.BTF_INTRO = function (box, carRects, hooks, full) {
    var cv = document.createElement('canvas'), cap = document.createElement('div'), mph = document.createElement('div'), fl = document.createElement('div'), fx = document.createElement('div');
    cap.className = 'bwc'; mph.className = 'bwy'; fl.className = 'bwf'; fx.className = 'bwx';
    box.appendChild(cv); box.appendChild(cap); box.appendChild(mph); box.appendChild(fx); box.appendChild(fl);
    cv.width = W; cv.height = H;
    var x = cv.getContext('2d'); x.imageSmoothingEnabled = false;
    function px(c, a, b, w, h) { x.fillStyle = c; x.fillRect(a, b, w, h); }
    function glow(cx0, cy0, r, col, a) {      // a soft round light
      if (r <= 0 || a <= 0) return;
      var g = x.createRadialGradient(cx0, cy0, 0, cx0, cy0, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
      x.fillStyle = g; x.fillRect(cx0 - r, cy0 - r, r * 2, r * 2);
    }

    // the car from the side, as the app draws it elsewhere
    var car = document.createElement('canvas'); car.width = 96; car.height = 26;
    var cx = car.getContext('2d'); carRects.forEach(function (r) { cx.fillStyle = r[4]; cx.fillRect(r[0], r[1], r[2], r[3]); });
    var oldF = [], kidF = [];
    for (var f = 0; f < 4; f++) { oldF.push(legs(OLD_PAL, f, 7, OLD_TOP)); kidF.push(legs(KID_PAL, f, 8, KID_TOP)); }

    // the car from behind, drawn once at 120 x 52 and scaled: a low steel wedge, slatted rear window, a black band with long tail lights
    // the car from behind, drawn once at 160 x 70 and scaled: the stainless road car (no add-ons): brushed steel, a louvred rear window,
    // the black rear panel with gridded red and amber tail lights, a blank plate, a black bumper and two round exhausts
    var RW = 160, RH = 70, rearC = document.createElement('canvas'); rearC.width = RW; rearC.height = RH;
    (function () {
      var r = rearC.getContext('2d'); function q(c, a, b, w, h) { r.fillStyle = c; r.fillRect(a, b, w, h); }
      function shape(pts, c) { r.fillStyle = c; r.beginPath(); r.moveTo(pts[0], pts[1]); for (var k = 2; k < pts.length; k += 2) r.lineTo(pts[k], pts[k + 1]); r.closePath(); r.fill(); }
      q('#06070a', 10, 56, 26, 14); q('#06070a', 124, 56, 26, 14);                                  // tyres
      var st = r.createLinearGradient(0, 0, 0, RH); st.addColorStop(0, '#eef1f4'); st.addColorStop(0.35, '#b7bec7'); st.addColorStop(0.6, '#8e969f'); st.addColorStop(1, '#5d656e');
      shape([30, 4, 130, 4, 146, 22, 154, 30, 156, 52, 4, 52, 6, 30, 14, 22], st);                // the body: roof, deck and rear, rounded at the corners
      r.globalAlpha = 0.12; for (var b = 6; b < 52; b += 2) q('#ffffff', 6, b, 148, 1); r.globalAlpha = 1;      // brushed grain
      shape([36, 6, 124, 6, 136, 22, 24, 22], '#2a3038');                                         // rear window, under its louvres
      for (var l = 0; l < 7; l++) q('#9aa2ac', 36 - l * 1.7, 8 + l * 2.2, 88 + l * 3.4, 1);
      q('#ffffff', 14, 22, 132, 1);                                                                 // the crease along the deck
      q('#0a0b0e', 8, 28, 144, 20);                                                                 // the black rear panel
      [[10, 30], [108, 30]].forEach(function (o) {                                                  // tail lights: a grid of cells, red inside, amber at the outer edge
        for (var cx2 = 0; cx2 < 6; cx2++) for (var cy2 = 0; cy2 < 3; cy2++) {
          var outer = o[0] < 80 ? cx2 === 0 : cx2 === 5;
          q(outer ? '#ff8a1e' : (cy2 === 1 ? '#ff3b2e' : '#d81e1e'), o[0] + cx2 * 7, o[1] + cy2 * 5, 6, 4);
        }
        q('rgba(255,220,200,.5)', o[0], o[1], 41, 1);
      });
      var pw = PLATE.length * 4 + 5, px0 = Math.round(80 - pw / 2); q('#f1f3f5', px0, 31, pw, 12); q('#1c2a6b', px0, 31, pw, 1); pixText(r, PLATE, px0 + 3, 35, '#1c2a6b');      // the number plate
      q('#1a1c22', 4, 50, 152, 8); q('#2c3038', 4, 50, 152, 1);                                     // black bumper
      q('#050608', 6, 58, 148, 4);
      [[30, 60], [124, 60]].forEach(function (e) { r.fillStyle = '#2b2f36'; r.beginPath(); r.arc(e[0] + 3, e[1], 4, 0, Math.PI * 2); r.fill(); r.fillStyle = '#0a0b0d'; r.beginPath(); r.arc(e[0] + 3, e[1], 2, 0, Math.PI * 2); r.fill(); });      // exhausts
    })();

    var rnd = (function () { var s = 7; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
    var stars = []; for (var i = 0; i < 90; i++) stars.push([rnd() * W, rnd() * 130, rnd()]);
    var blds = []; for (var b = 0, bx = -10; bx < W + 20; b++) { var bw = 22 + Math.floor(rnd() * 34), bh = 30 + Math.floor(rnd() * 70), wins = []; for (var wy = 8; wy < bh - 8; wy += 8) for (var wx = 4; wx < bw - 4; wx += 6) if (rnd() < 0.28) wins.push([wx, wy, rnd() < 0.2 ? '#9fd8ff' : '#ffcf7a']); blds.push([bx, bw, bh, wins]); bx += bw + 2; }
    var fog = []; for (var i2 = 0; i2 < 14; i2++) fog.push([rnd() * W, 175 + rnd() * 30, 40 + rnd() * 60, rnd()]);

    var S1 = full ? 3200 : 0, S2MIN = full ? 2600 : 0, S2MAX = 7500, S3 = 2400, FL = 160, FADE = 650, CUT = 110;
    var picsIn = false, tReal = performance.now(), builtAt = 0, smooth = 0, lastT = 0, t0 = performance.now(), s2at = -1, s3at = -1, flashAt = -1, built = false, loaded = false, endAt = -1, skipped = false;
    var destYear = 1955 + Math.floor(Math.random() * 45), nowYear = new Date().getFullYear(), trail = null, embers = [];
    var CAPTION = 'Buckle up, Dan — next stop: Back to the Future!';

    // ---- scene 1: the street at night
    var ROAD = 196, PX = 1.9, CW = Math.round(96 * PX), CH = Math.round(26 * PX), CX = 250, CY = ROAD - CH + 4, DOOR = CX + Math.round(CW * 0.33);
    function street(t) {
      var sky = x.createLinearGradient(0, 0, 0, ROAD); sky.addColorStop(0, '#04050c'); sky.addColorStop(0.65, '#0d1230'); sky.addColorStop(1, '#2a1a3c');
      x.fillStyle = sky; x.fillRect(0, 0, W, ROAD);
      stars.forEach(function (s) { px('rgba(220,230,255,' + (0.2 + s[2] * 0.6 * (0.7 + 0.3 * Math.sin(t / 300 + s[0]))) + ')', s[0], s[1], 1, 1); });
      glow(400, 40, 40, 'rgba(210,225,255,A)', 0.25); px('#e9eef8', 392, 32, 16, 16); px('#cdd5e6', 396, 36, 4, 4); px('#cdd5e6', 402, 42, 3, 3);
      var drift = t * 0.004;
      blds.forEach(function (bd) {
        var bx0 = bd[0] - drift, by = ROAD - 14 - bd[2];
        px('#0a0e1e', bx0, by, bd[1], bd[2]);
        bd[3].forEach(function (w) { px(w[2], bx0 + w[0], by + w[1], 2, 3); });
      });
      var rd = x.createLinearGradient(0, ROAD, 0, H); rd.addColorStop(0, '#141a2c'); rd.addColorStop(1, '#090c16');
      x.fillStyle = rd; x.fillRect(0, ROAD, W, H - ROAD);
      px('#2a3148', 0, ROAD, W, 2);
      for (var d = 0; d < W; d += 46) px('rgba(255,200,61,.5)', d + 10, ROAD + 30, 20, 2);
      var lampX = 120, fk = (Math.sin(t / 37) + Math.sin(t / 91)) > 1.6 ? 0.55 : 1;      // the street lamp, flickering now and then
      px('#1c2130', lampX, 70, 3, ROAD - 70); px('#1c2130', lampX, 70, 18, 3); px('#ffe7a8', lampX + 12, 73, 8, 3);
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = 0.18 * fk; x.fillStyle = '#ffd98a'; x.beginPath(); x.moveTo(lampX + 12, 76); x.lineTo(lampX + 20, 76); x.lineTo(lampX + 70, ROAD); x.lineTo(lampX - 40, ROAD); x.closePath(); x.fill();
      x.globalAlpha = 1; glow(lampX + 16, 75, 26, 'rgba(255,220,150,A)', 0.5 * fk); glow(lampX + 16, ROAD + 30, 60, 'rgba(255,200,120,A)', 0.18 * fk);
      x.globalCompositeOperation = 'source-over';
      var inT = Math.max(0, Math.min(1, (t - 2200) / 300));
      x.save(); x.globalAlpha = 0.28; x.translate(0, ROAD * 2 + 6); x.scale(1, -1); x.drawImage(car, 0, 0, 96, 26, CX, CY, CW, CH); x.restore();      // its reflection in the wet road
      x.drawImage(car, 0, 0, 96, 26, CX, CY, CW, CH);
      var dO = t < 1500 ? 0 : t < 1800 ? (t - 1500) / 300 : t < 2350 ? 1 : t < 2600 ? 1 - (t - 2350) / 250 : 0;      // the door lifts as they reach it
      if (dO < 0.08) dO = 0;      // closed: nothing left over the car
      if (dO > 0) {
        x.fillStyle = '#c7ced6'; x.beginPath(); x.moveTo(DOOR, CY + 7); x.lineTo(DOOR + 34, CY + 7); x.lineTo(DOOR + 34 - 6 * dO, CY + 7 - 30 * dO); x.lineTo(DOOR + 4 - 8 * dO, CY + 7 - 26 * dO); x.closePath(); x.fill();
        x.fillStyle = 'rgba(255,225,160,' + 0.35 * dO + ')'; x.beginPath(); x.moveTo(DOOR + 4, CY + 9); x.lineTo(DOOR + 30, CY + 9); x.lineTo(DOOR + 28, CY + 19); x.lineTo(DOOR + 6, CY + 19); x.closePath(); x.fill();
      }
      if (inT > 0) {
        x.globalCompositeOperation = 'lighter'; x.globalAlpha = 0.22 * inT; x.fillStyle = '#fff3c4';
        x.beginPath(); x.moveTo(CX + CW - 6, CY + 26); x.lineTo(W + 40, CY - 4); x.lineTo(W + 40, ROAD + 24); x.closePath(); x.fill();
        x.globalAlpha = 1; glow(CX + CW - 4, CY + 27, 12, 'rgba(255,250,220,A)', 0.9 * inT); x.globalCompositeOperation = 'source-over';
      }
      [[oldF, 0, -10], [kidF, 320, 8]].forEach(function (p) {
        var tt = t - p[1], walk = Math.min(1, tt / 1500), sx = -30 + (DOOR + p[2] - 12 + 30) * walk;
        var gone = tt < 1500 ? 0 : Math.min(1, (tt - 1500) / 300);
        if (tt <= 0 || gone >= 1) return;
        var spr = p[0][walk < 1 ? Math.floor(tt / 110) % 4 : 0], sw = spr.width * 2, sh = spr.height * 2, fy = ROAD + 4 - sh - gone * 10;
        x.globalAlpha = 1 - gone;
        px('rgba(0,0,0,.35)', sx + 2, ROAD + 2, sw - 4, 3);
        x.drawImage(spr, 0, 0, spr.width, spr.height, Math.round(sx), Math.round(fy), sw, sh);
        x.globalAlpha = 1;
      });
      fog.forEach(function (f) { var fxx = ((f[0] + t * 0.01 * (0.5 + f[3])) % (W + 120)) - 60; px('rgba(150,170,210,.05)', fxx, f[1], f[2], 10); px('rgba(150,170,210,.04)', fxx + 10, f[1] - 4, f[2] - 20, 6); });
    }

    // ---- the road ahead in perspective (the windscreen view and the drive-off share it)
    var HZ = 104;
    function yAt(z) { return HZ + (H - HZ) * (1.3 / z); }
    function sAt(z) { return 1.3 / z; }
    function road(t, speed) {
      var sky = x.createLinearGradient(0, 0, 0, HZ); sky.addColorStop(0, '#04050c'); sky.addColorStop(1, '#241a3a');
      x.fillStyle = sky; x.fillRect(0, 0, W, HZ);
      stars.forEach(function (s) { px('rgba(220,230,255,' + (0.2 + s[2] * 0.5) + ')', s[0], s[1] * 0.7, 1, 1); });
      blds.forEach(function (bd) { var bh = bd[2] * 0.45, by = HZ - bh; px('#0b0f20', bd[0], by, bd[1], bh); bd[3].forEach(function (w) { if (w[1] < bh - 3) px(w[2], bd[0] + w[0], by + w[1], 1, 2); }); });
      glow(W / 2, HZ, 90, 'rgba(255,140,80,A)', 0.18);
      var gr = x.createLinearGradient(0, HZ, 0, H); gr.addColorStop(0, '#0c1120'); gr.addColorStop(1, '#05070c');
      x.fillStyle = gr; x.fillRect(0, HZ, W, H - HZ);
      x.fillStyle = '#171e30'; x.beginPath(); x.moveTo(W / 2 - 3, HZ); x.lineTo(W / 2 + 3, HZ); x.lineTo(W + 140, H); x.lineTo(-140, H); x.closePath(); x.fill();
      var mv = (t * (0.4 + speed / 60) / 300) % 1;
      for (var k = 0; k < 14; k++) {
        var z1 = 1.3 * Math.pow(1.28, k + mv), z2 = z1 * 1.12, y1 = yAt(z1), y2 = yAt(z2), ww = Math.max(1, 5 * sAt(z1));
        if (k % 2 === 0) px('rgba(255,205,70,.75)', W / 2 - ww / 2, y2, ww, Math.max(1, y1 - y2));
      }
      for (var l = 0; l < 6; l++) {                                                      // lamp posts on both sides, whipping past
        var zl = 1.3 * Math.pow(1.6, l + ((t * (0.3 + speed / 70) / 500) % 1)), sl = sAt(zl), yl = yAt(zl), hl = 150 * sl, off = 260 * sl;
        [W / 2 - off, W / 2 + off].forEach(function (lx) {
          px('#1a2032', lx - Math.max(1, 3 * sl) / 2, yl - hl, Math.max(1, 3 * sl), hl);
          x.globalCompositeOperation = 'lighter'; glow(lx, yl - hl, Math.max(3, 34 * sl), 'rgba(255,215,140,A)', 0.55); x.globalCompositeOperation = 'source-over';
        });
      }
    }
    function arc(ax, ay, len, col) {      // a jagged electric spark
      x.strokeStyle = col; x.lineWidth = 1; x.beginPath(); x.moveTo(ax, ay);
      var a = rnd() * Math.PI * 2;
      for (var i = 0; i < 6; i++) { a += (rnd() - 0.5) * 1.6; ax += Math.cos(a) * len / 6; ay += Math.sin(a) * len / 6; x.lineTo(ax, ay); }
      x.stroke();
    }

    // ---- scene 2: inside, the dashboard
    // rain on the windscreen: fixed drops, each with a highlight
    var drops = []; for (var di = 0; di < 70; di++) drops.push([30 + rnd() * 420, 26 + rnd() * 120, 1 + Math.floor(rnd() * 2)]);
    function seg7(n, x0, y0, sz, on, off, halo) {      // a seven-segment digit: the unlit segments show faintly behind, as on a real display
      var S = ['1110111', '0010010', '1011101', '1011011', '0111010', '1101011', '1101111', '1010010', '1111111', '1111011'][n] || '0000000';
      var w = sz, h = sz * 2, th = Math.max(1, Math.round(sz / 5));
      var R = [[th, 0, w - 2 * th, th], [0, th, th, h / 2 - th], [w - th, th, th, h / 2 - th], [th, h / 2 - th / 2, w - 2 * th, th], [0, h / 2 + th / 2, th, h / 2 - th], [w - th, h / 2 + th / 2, th, h / 2 - th], [th, h - th, w - 2 * th, th]];
      for (var k = 0; k < 7; k++) {
        if (S[k] === '1') { px(halo, x0 + R[k][0] - 1, y0 + R[k][1] - 1, R[k][2] + 2, R[k][3] + 2); px(on, x0 + R[k][0], y0 + R[k][1], R[k][2], R[k][3]); }      // a soft edge for the glow: much cheaper on a TV than a blurred shadow
        else px(off, x0 + R[k][0], y0 + R[k][1], R[k][2], R[k][3]);
      }
    }
    function readout(label, val, x0, y0, on, off, glowCol) {
      x.font = 'bold 7px monospace'; x.fillStyle = '#7f8aa0'; x.fillText(label, x0, y0 - 3);
      px('#020304', x0 - 3, y0, 4 * 15 + 6, 26); px('#1d222b', x0 - 3, y0, 4 * 15 + 6, 1);
      var str = String(val);
      for (var k = 0; k < 4; k++) seg7(+str[k], x0 + k * 15, y0 + 3, 10, on, off, glowCol);
    }
    function gauge(gx, gy, r, val, max, red, label, num) {      // a chrome-ringed dial
      var bz = x.createLinearGradient(gx - r, gy - r, gx + r, gy + r); bz.addColorStop(0, '#e9edf2'); bz.addColorStop(0.5, '#6b737d'); bz.addColorStop(1, '#c9ced6');
      x.fillStyle = bz; x.beginPath(); x.arc(gx, gy, r + 3, 0, Math.PI * 2); x.fill();
      var face = x.createRadialGradient(gx, gy - r * 0.3, 2, gx, gy, r); face.addColorStop(0, '#1a1e27'); face.addColorStop(1, '#05060a');
      x.fillStyle = face; x.beginPath(); x.arc(gx, gy, r, 0, Math.PI * 2); x.fill();
      for (var k = 0; k <= 40; k++) {
        var an = Math.PI * 0.75 + k / 40 * Math.PI * 1.5, big = k % 5 === 0, rr = r - (big ? 6 : 4);
        x.strokeStyle = k / 40 >= red ? '#ff5a3c' : '#d6dce6'; x.lineWidth = big ? 1.5 : 0.7;
        x.beginPath(); x.moveTo(gx + Math.cos(an) * (r - 2), gy + Math.sin(an) * (r - 2)); x.lineTo(gx + Math.cos(an) * rr, gy + Math.sin(an) * rr); x.stroke();
      }
      x.font = '5px monospace'; x.fillStyle = '#aab3c2'; x.textAlign = 'center';
      for (var m = 0; m <= 4; m++) { var am = Math.PI * 0.75 + m / 4 * Math.PI * 1.5; x.fillText(String(Math.round(max * m / 4)), gx + Math.cos(am) * (r - 11), gy + Math.sin(am) * (r - 11) + 2); }
      var na = Math.PI * 0.75 + Math.min(1, val / max) * Math.PI * 1.5;
      x.shadowColor = '#ff7a3c'; x.shadowBlur = 5; x.strokeStyle = '#ff8a4c'; x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(gx - Math.cos(na) * 4, gy - Math.sin(na) * 4); x.lineTo(gx + Math.cos(na) * (r - 5), gy + Math.sin(na) * (r - 5)); x.stroke(); x.shadowBlur = 0;
      x.fillStyle = '#9aa3ad'; x.beginPath(); x.arc(gx, gy, 2.5, 0, Math.PI * 2); x.fill();
      x.font = 'bold 5px monospace'; x.fillStyle = '#7f8aa0'; x.fillText(label, gx, gy + r * 0.45);
      if (num != null) { x.font = 'bold 9px monospace'; x.fillStyle = '#eef2f8'; x.fillText(String(num), gx, gy + r * 0.75); }
      var sh = x.createLinearGradient(gx, gy - r, gx, gy); sh.addColorStop(0, 'rgba(255,255,255,.10)'); sh.addColorStop(1, 'rgba(255,255,255,0)');      // the glass catching the light
      x.fillStyle = sh; x.beginPath(); x.ellipse(gx, gy - r * 0.45, r * 0.8, r * 0.4, 0, 0, Math.PI * 2); x.fill();
      x.textAlign = 'left';
    }

    // ---- scene 2: inside, behind the wheel
    function dashboard(t, speed, prog) {
      road(t, speed);
      if (t > S2MIN - 900) { x.globalCompositeOperation = 'lighter'; for (var a = 0; a < 3; a++) arc(40 + rnd() * 400, 20 + rnd() * 90, 30 + rnd() * 50, 'rgba(120,200,255,.8)'); x.globalCompositeOperation = 'source-over'; }
      drops.forEach(function (d) { px('rgba(170,190,230,.35)', d[0], d[1], d[2], d[2] + 1); px('rgba(255,255,255,.55)', d[0], d[1], 1, 1); });      // rain on the glass
      x.globalAlpha = 0.05; x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(300, 22); x.lineTo(330, 22); x.lineTo(240, 150); x.lineTo(210, 150); x.closePath(); x.fill(); x.globalAlpha = 1;      // a reflection across the windscreen
      x.strokeStyle = '#0b0c10'; x.lineWidth = 3; x.beginPath(); x.moveTo(60, 146); x.lineTo(230, 128); x.stroke();      // the wiper, parked
      // the frame of the windscreen, the roof lining and the pillars, with their trim
      x.fillStyle = '#0a0b10'; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, 16); x.lineTo(W - 44, 24); x.lineTo(44, 24); x.lineTo(0, 16); x.closePath(); x.fill();
      px('#1b1e26', 44, 23, W - 88, 1);
      x.beginPath(); x.moveTo(0, 0); x.lineTo(44, 24); x.lineTo(22, 160); x.lineTo(0, 160); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(W, 0); x.lineTo(W - 44, 24); x.lineTo(W - 22, 160); x.lineTo(W, 160); x.closePath(); x.fill();
      x.strokeStyle = '#22262f'; x.lineWidth = 1; x.beginPath(); x.moveTo(44, 24); x.lineTo(22, 160); x.moveTo(W - 44, 24); x.lineTo(W - 22, 160); x.stroke();
      // the mirror, with the dark road and two headlights behind
      px('#15171d', 352, 24, 66, 16); px('#2a2e38', 352, 24, 66, 1); px('#06070a', 355, 27, 60, 10);
      px('#141a2a', 355, 32, 60, 5); px('rgba(255,240,200,.9)', 378, 32, 2, 1); px('rgba(255,240,200,.9)', 388, 32, 2, 1); px('#2a2e38', 383, 40, 4, 6);
      // the dashboard: leather top with stitching, then the panel
      var dg = x.createLinearGradient(0, 140, 0, H); dg.addColorStop(0, '#2e333d'); dg.addColorStop(0.08, '#1a1d24'); dg.addColorStop(0.5, '#121419'); dg.addColorStop(1, '#08090c');
      x.fillStyle = dg; x.beginPath(); x.moveTo(0, 156); x.quadraticCurveTo(W / 2, 132, W, 156); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(160,170,190,.35)'; x.setLineDash([2, 2]); x.beginPath(); x.moveTo(0, 162); x.quadraticCurveTo(W / 2, 138, W, 162); x.stroke(); x.setLineDash([]);
      x.globalAlpha = 0.06; for (var gr = 0; gr < 60; gr++) px('#ffffff', rnd() * W, 150 + rnd() * 120, 1, 1); x.globalAlpha = 1;      // leather grain
      // air vents, left and right of the panel
      [[14, 176], [432, 220]].forEach(function (v) { px('#050608', v[0], v[1], 32, 18); for (var sl = 0; sl < 5; sl++) px('#2a2f39', v[0] + 2, v[1] + 2 + sl * 3.4, 28, 1); px('#3a404c', v[0], v[1], 32, 1); });
      // the gauge hood, and the two dials under it
      x.fillStyle = '#0b0c10'; x.beginPath(); x.moveTo(44, 200); x.quadraticCurveTo(130, 160, 220, 200); x.lineTo(214, 206); x.quadraticCurveTo(130, 172, 50, 206); x.closePath(); x.fill();
      px('rgba(255,140,60,.08)', 58, 196, 150, 60);
      var rpm = 800 + speed * 70 + Math.sin(t / 50) * 60;
      gauge(96, 226, 30, speed, 100, 0.85, 'MPH', Math.floor(speed));
      gauge(166, 228, 24, rpm / 1000, 7, 0.78, 'RPM x1000', null);
      px(t % 700 < 350 ? '#3dff7a' : '#0c2a14', 128, 206, 4, 3); px('#ffb02e', 134, 206, 4, 3);      // indicator and warning lights
      // the readout unit: a brushed bezel with screws, two seven-segment rows and three status lights
      var lx = 262, ly = 168, uw = 150, uh = 78;
      var bez = x.createLinearGradient(lx, ly, lx, ly + uh); bez.addColorStop(0, '#3c424d'); bez.addColorStop(1, '#1c2027');
      x.fillStyle = bez; x.fillRect(lx - 4, ly - 4, uw + 8, uh + 8); px('#07080b', lx, ly, uw, uh);
      [[lx - 2, ly - 2], [lx + uw + 0, ly - 2], [lx - 2, ly + uh], [lx + uw, ly + uh]].forEach(function (sc2) { px('#8a929d', sc2[0], sc2[1], 2, 2); });
      var roll = t < 1600 ? 1900 + Math.floor(Math.random() * 100) : destYear;
      readout('DESTINATION', roll, lx + 10, ly + 11, '#ffbe3a', 'rgba(255,190,58,.08)', 'rgba(255,154,30,.35)');
      readout('NOW', nowYear, lx + 10, ly + 48, '#5dff8e', 'rgba(93,255,142,.07)', 'rgba(45,255,106,.3)');
      for (var dl = 0; dl < 3; dl++) { var on = Math.floor(t / 250 + dl) % 3 === 0; px('#1a0705', lx + 120, ly + 14 + dl * 12, 10, 7); px(on ? '#ff5a3c' : '#4a160e', lx + 121, ly + 15 + dl * 12, 8, 5); if (on) glow(lx + 125, ly + 17 + dl * 12, 8, 'rgba(255,90,60,A)', 0.55); }
      // the power meter: ten lit cells and a scale, filling as On now loads
      var bx = 436, by = 168;
      px('#2a2f39', bx - 3, by - 3, 30, 44); px('#050608', bx, by, 24, 38);
      var fill = Math.max(0, Math.min(1, prog)) * 10;
      for (var s2 = 0; s2 < 10; s2++) { var lit = s2 < fill; px(lit ? (s2 > 7 ? '#ff5a3c' : s2 > 5 ? '#ffb02e' : '#5cc8ff') : '#11151d', bx + 3, by + 34 - s2 * 3.4, 18, 2); }
      x.font = 'bold 6px monospace'; x.fillStyle = '#7f8aa0'; x.fillText('POWER', bx, by - 5);
      // a row of switches under the readouts
      for (var sw = 0; sw < 4; sw++) { var swx = lx + 20 + sw * 30; px('#2a2f39', swx, ly + uh + 10, 12, 8); px(sw === 1 ? '#ff4a3a' : '#c9ced6', swx + 4, ly + uh + 6, 4, 6); }
      // the steering wheel: three spokes to the hub, leather rim, his hands at ten and two
      var shake = speed > 60 ? Math.sin(t / 30) * 0.8 : 0, WX = 130, WY = 316, WR = 142, wy = WY + shake;
      x.strokeStyle = '#121318'; x.lineWidth = 12;
      [Math.PI * 1.08, Math.PI * 1.92].forEach(function (sa) { x.beginPath(); x.moveTo(WX, wy); x.lineTo(WX + Math.cos(sa) * WR, wy + Math.sin(sa) * WR); x.stroke(); });
      x.fillStyle = '#16181e'; x.beginPath(); x.arc(WX, wy, 34, Math.PI, Math.PI * 2); x.fill(); px('#3a404c', WX - 6, wy - 28, 12, 6);
      x.strokeStyle = '#0a0b0f'; x.lineWidth = 14; x.beginPath(); x.arc(WX, wy, WR, Math.PI * 1.04, Math.PI * 1.96); x.stroke();
      x.strokeStyle = '#2c3039'; x.lineWidth = 1.5; x.beginPath(); x.arc(WX, wy, WR + 5, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
      x.strokeStyle = 'rgba(150,160,180,.25)'; x.setLineDash([2, 3]); x.lineWidth = 1; x.beginPath(); x.arc(WX, wy, WR, Math.PI * 1.06, Math.PI * 1.94); x.stroke(); x.setLineDash([]);
      [-1, 1].forEach(function (sd) {
        var an = Math.PI * 1.5 + sd * Math.PI * 0.27, hx = WX + Math.cos(an) * WR, hy = wy + Math.sin(an) * WR;
        x.fillStyle = '#24345a'; x.beginPath(); x.moveTo(hx - 12, hy + 6); x.lineTo(hx + 12, hy + 8); x.lineTo(hx + sd * 40 + 16, H); x.lineTo(hx + sd * 40 - 24, H); x.closePath(); x.fill();      // hoodie sleeve
        x.fillStyle = '#2f4272'; x.beginPath(); x.moveTo(hx - 8, hy + 8); x.lineTo(hx - 2, hy + 8); x.lineTo(hx + sd * 40 - 10, H); x.lineTo(hx + sd * 40 - 18, H); x.closePath(); x.fill();      // a fold catching the light
        x.fillStyle = '#1a2644'; x.fillRect(hx - 11, hy + 5, 22, 4);
        x.save(); x.translate(hx, hy); x.rotate(sd * 0.5);
        x.fillStyle = '#b8805f'; x.beginPath(); x.ellipse(0, 1, 13, 9, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#e8b48e'; x.beginPath(); x.ellipse(-1, -1, 12, 7.5, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#f6cfae'; x.beginPath(); x.ellipse(-3, -4, 7, 2.5, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#a86e50'; for (var kn = -1; kn <= 2; kn++) x.fillRect(kn * 5 - 3, -5, 1, 6);
        x.fillStyle = '#e8b48e'; x.beginPath(); x.ellipse(sd * -10, 4, 4, 6, sd * 0.6, 0, Math.PI * 2); x.fill();      // the thumb round the rim
        x.restore();
      });
    }

    // ---- scene 3: from behind, the car crackles with power, drives off and leaves two trails of fire
    function driveOff(t, p, tf) {
      var shk = p > 0.7 && tf < 0 ? (p - 0.7) * 10 : 0;
      x.save(); x.translate(Math.round((rnd() - 0.5) * shk * 2), Math.round((rnd() - 0.5) * shk));
      road(t, 60 + p * 40);
      var zc = 1.75 + 9 * Math.pow(p, 3), sc = sAt(zc), cy = yAt(zc), cw = 220 * sc, chh = cw * RH / RW, ccx = W / 2, wheelOff = cw * 0.36;
      if (p > 0.3 && !trail) trail = zc;
      x.globalCompositeOperation = 'lighter';
      if (trail) {                                                                       // the fire, with embers lifting off it
        var zEnd = tf >= 0 ? Math.max(zc, 10.75) : zc;
        for (var zf = trail; zf < zEnd; zf *= 1.03) {
          var ss = sAt(zf), fy = yAt(zf), off = 220 * ss * 0.36, hot = 0.45 + 0.55 * (zf - trail) / Math.max(0.01, zEnd - trail);
          var fh = Math.max(1, (5 + rnd() * 10) * ss * 2.4 * hot), fw = Math.max(2, 18 * ss);
          for (var side = -1; side <= 1; side += 2) {
            var fx2 = ccx + side * off;
            px('rgba(255,' + Math.round(70 + 120 * hot) + ',20,' + (0.4 + 0.5 * hot) + ')', fx2 - fw / 2, fy - fh, fw, fh);
            px('rgba(255,240,190,' + 0.75 * hot + ')', fx2 - fw / 5, fy - Math.max(1, fh / 2.5), fw / 2.5, Math.max(1, fh / 2.5));
            if (rnd() < 0.06 * hot && embers.length < 160) embers.push([fx2, fy - fh, (rnd() - 0.5) * 0.4, -0.3 - rnd() * 0.5, 1]);
          }
        }
      }
      embers = embers.filter(function (e) { e[0] += e[2]; e[1] += e[3]; e[4] -= 0.025; if (e[4] > 0) px('rgba(255,180,80,' + e[4] + ')', e[0], e[1], 1, 1); return e[4] > 0; });
      x.globalCompositeOperation = 'source-over';
      if (tf < 0) {
        px('rgba(0,0,0,.45)', ccx - cw / 2, cy - 2, cw, Math.max(1, 4 * sc));
        x.drawImage(rearC, 0, 0, RW, RH, Math.round(ccx - cw / 2), Math.round(cy - chh), Math.round(cw), Math.round(chh));
        x.globalCompositeOperation = 'lighter';
        glow(ccx, cy, cw * 0.55, 'rgba(60,110,255,A)', 0.55);      // the blue glow under it
        glow(ccx - wheelOff, cy - chh * 0.42, 20 * sc + 4, 'rgba(255,40,40,A)', 0.55); glow(ccx + wheelOff, cy - chh * 0.42, 20 * sc + 4, 'rgba(255,40,40,A)', 0.55);
        if (p > 0.35) { var n = Math.floor(2 + p * 6); for (var a = 0; a < n; a++) arc(ccx + (rnd() - 0.5) * cw * 1.1, cy - chh * rnd(), (20 + rnd() * 40) * sc * 1.5, 'rgba(130,210,255,' + (0.5 + p * 0.5) + ')'); }
        if (p > 0.7) { x.globalAlpha = Math.min(1, (p - 0.7) * 3.3) * 0.9; x.drawImage(rearC, 0, 0, RW, RH, Math.round(ccx - cw / 2), Math.round(cy - chh), Math.round(cw), Math.round(chh)); x.globalAlpha = 1; glow(ccx, cy - chh / 2, cw * (0.6 + p), 'rgba(140,210,255,A)', (p - 0.7) * 1.6); }
        x.globalCompositeOperation = 'source-over';
      } else {                                                                           // gone: a burst of light and a ring rushing out
        var ft = Math.max(0, Math.min(1, tf / 420)), fcy = cy - chh / 2;
        x.globalCompositeOperation = 'lighter';
        glow(ccx, fcy, 20 + ft * 260, 'rgba(200,235,255,A)', 1 - ft);
        x.strokeStyle = 'rgba(180,225,255,' + (1 - ft) + ')'; x.lineWidth = 3; x.beginPath(); x.ellipse(ccx, fcy, 10 + ft * 300, 4 + ft * 90, 0, 0, Math.PI * 2); x.stroke();
        px('rgba(230,245,255,' + (1 - ft) + ')', 0, fcy - 1, W, 2);
        x.globalCompositeOperation = 'source-over';
      }
      x.restore();
    }

    var api = { skip: function () { skipped = true; } };
    function finish() { if (box.parentNode) box.parentNode.removeChild(box); if (hooks.done) hooks.done(); }
    function cut(tc) { if (tc < CUT) { var k = 1 - tc / CUT; px('rgba(0,0,0,' + k + ')', 0, 0, W, H); px('rgba(255,255,255,' + 0.5 * k + ')', 0, H / 2 - 2 - 60 * (1 - k), W, 4); } }      // a quick CRT-style cut between scenes
    var log = root.BTF_INTRO_LOG = [];      // frame times by scene, for checking it runs smoothly
    (function frame() {
      var t = performance.now() - t0;
      if (lastT && t - lastT > 100 && flashAt < 0) { t0 += t - lastT - 17; t = lastT + 17; }      // a long stall (the TV busy elsewhere) holds the picture, rather than skipping ahead
      log.push([Math.round(performance.now() - tReal), flashAt >= 0 ? 4 : s3at >= 0 ? 3 : s2at >= 0 ? 2 : 1]);
      if (skipped && flashAt < 0) { if (!loaded) { loaded = true; if (hooks.load) hooks.load(); } if (s3at < 0) s3at = t; flashAt = t; }
      if (s2at < 0 && t >= S1) { s2at = t; if (!loaded) { loaded = true; if (hooks.load) hooks.load(); } }
      if (s2at >= 0 && s3at < 0) { var t2 = t - s2at; if (!full || (t2 >= S2MIN && (!hooks.ready || hooks.ready() || t2 >= S2MAX))) s3at = t; }      // the short version never waits on the dashboard
      if (s3at < 0 && s2at < 0) {
        street(t);
        var n = Math.max(0, Math.min(CAPTION.length, Math.floor((t - 1900) / 24)));
        var c = n ? CAPTION.slice(0, n) : ''; if (cap.textContent !== c) cap.textContent = c;
        cap.style.opacity = n ? 1 : 0; mph.style.opacity = 0;
      } else if (s3at < 0) {
        var t2b = t - s2at, sp = 70 * Math.min(1, Math.pow(t2b / 2200, 0.8)) + (t2b > 2200 ? Math.sin(t2b / 90) * 0.7 : 0);
        dashboard(t2b, sp, hooks.progress ? hooks.progress() : Math.min(1, t2b / S2MIN));
        if (full) cut(t2b);
        cap.style.opacity = 0; mph.style.opacity = 0;
      } else {
        var t3 = t - s3at, p = Math.min(1, t3 / S3);
        if (p >= 1 && flashAt < 0) flashAt = t;
        driveOff(t3, flashAt >= 0 ? 1 : p, flashAt >= 0 ? t - flashAt : -1);
        if (full) cut(t3);
        var base = full ? 70 : 0, m = (flashAt >= 0 ? 88 : Math.floor(base + (88 - base) * Math.pow(p, 0.8))) + ' MPH';
        if (mph.textContent !== m) mph.textContent = m;
        mph.style.opacity = 1; cap.style.opacity = 0;
      }
      if (flashAt >= 0) {
        var tf = t - flashAt;
        if (tf < FL) fl.style.opacity = tf / FL;
        else if (!built) { fl.style.opacity = 1; built = true; if (hooks.build) hooks.build(); endAt = -1; builtAt = performance.now() - t0; smooth = 0; picsIn = !hooks.wait; if (hooks.wait) hooks.wait().then(function () { picsIn = true; }, function () { picsIn = true; }); }      // all white: the page is built now (a frame or two may hold, unseen)
        else if (endAt < 0) { smooth = t - lastT < 24 ? smooth + 1 : 0; if ((smooth >= 4 && picsIn) || t - builtAt > 1800) endAt = t; }      // stay white until the page under it has settled
        else {      // the fade into the page: a CSS transition, which the TV runs on its own while the page underneath is still drawing
          cv.style.visibility = 'hidden'; mph.style.opacity = 0; fx.style.opacity = 0;
          box.style.transition = 'opacity ' + FADE + 'ms ease-out'; box.style.opacity = 0;
          setTimeout(finish, FADE + 60); return;
        }
      }
      lastT = t; requestAnimationFrame(frame);
    })();
    return api;
  };
})(typeof window !== 'undefined' ? window : this);
