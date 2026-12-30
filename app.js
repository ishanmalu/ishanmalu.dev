(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const root = document.documentElement;
  const DEFAULT_HL = '#f3f1ec';

  // ---------- noise ----------
  const perm = new Uint8Array(512);
  {
    const p = [...Array(256).keys()];
    let s = 7;
    for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  }
  const fd = t => t * t * (3 - 2 * t);
  const hs = (x, y) => perm[(perm[x & 255] + (y & 255)) & 511] / 255;
  function noise(x, y) {
    const a = Math.floor(x), b = Math.floor(y), u = fd(x - a), v = fd(y - b);
    const A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1);
    return A + (B - A) * u + (C - A) * v + (A - B - C + D) * u * v;
  }

  // ---------- per-project animations ----------
  const QR = 'jtyf3,a5xdt,ek4m5,ejckd,ejeql,a5v0h,jvfy7,1nnk,ioyx0,ifz5t,41avr,d9ede,13vu3,9ecsp,dwt47,86tg2,c5at4,2fiz,jv9zv,a74m2,ekum3,ej324,ejzf5,a75ui,jv2w3'
    .split(',').map(r => parseInt(r, 36).toString(2).padStart(25, '0'));
  const G = {
    tapli(x, w, h, t, c) {
      x.fillStyle = '#0d1716'; x.fillRect(0, 0, w, h);
      const rr = (X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); };
      // table top with a QR tent card
      const ty = h * .62;
      x.fillStyle = '#1c2a28'; x.beginPath(); x.ellipse(w * .32, ty, w * .26, h * .14, 0, 0, 7); x.fill();
      x.strokeStyle = c; x.globalAlpha = .35; x.lineWidth = 1.2; x.stroke(); x.globalAlpha = 1;
      const q = Math.min(w, h) * .36, qx = w * .32 - q / 2, qy = ty - q * .95;
      { const m = q / 12; x.fillStyle = '#f3f1ec'; rr(qx - m, qy - m, q + 2 * m, q + 2 * m, 4); x.fill(); }
      // a real, scannable code for https://tapliapp.com (rows packed in base 36)
      const n = QR.length, cs = q / n; x.fillStyle = '#0d1716';
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++)
        if (QR[j][i] === '1') x.fillRect(qx + i * cs, qy + j * cs, cs + .3, cs + .3);
      // scan line over the QR
      const sp = (t * .6) % 1;
      x.fillStyle = c; x.globalAlpha = .7 * (1 - sp); x.fillRect(qx - 4, qy + sp * q, q + 8, 2); x.globalAlpha = 1;
      // phone with an "order ready" screen
      const ph = h * .72, pw = ph * .5, px = w * .7 - pw / 2, py = h * .14 + Math.sin(t * 1.2) * 4;
      x.fillStyle = '#05090a'; rr(px, py, pw, ph, pw * .16); x.fill();
      x.strokeStyle = '#ffffff22'; x.lineWidth = 1; x.stroke();
      x.fillStyle = '#121d1c'; rr(px + 5, py + 5, pw - 10, ph - 10, pw * .13); x.fill();
      x.fillStyle = '#05090a'; rr(px + pw * .38, py + 9, pw * .24, 5, 3); x.fill();
      const ready = (t * .3) % 1 > .35, pulse = .5 + .5 * Math.sin(t * 4);
      const cx = px + pw / 2, cy = py + ph * .42, R = pw * .26;
      if (ready) {
        x.fillStyle = '#3ddc84'; x.globalAlpha = .25 + .2 * pulse;
        x.beginPath(); x.arc(cx, cy, R * (1.25 + .1 * pulse), 0, 7); x.fill(); x.globalAlpha = 1;
        x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
        x.strokeStyle = '#05140c'; x.lineWidth = R * .2; x.lineCap = 'round'; x.lineJoin = 'round';
        x.beginPath(); x.moveTo(cx - R * .42, cy + R * .02); x.lineTo(cx - R * .1, cy + R * .34); x.lineTo(cx + R * .45, cy - R * .3); x.stroke();
        x.fillStyle = '#3ddc84'; x.font = `600 ${Math.round(pw * .11)}px system-ui, sans-serif`; x.textAlign = 'center';
        x.fillText('Order ready', cx, py + ph * .72);
      } else {
        x.strokeStyle = c; x.lineWidth = 3; x.lineCap = 'round';
        x.beginPath(); x.arc(cx, cy, R * .7, t * 5, t * 5 + 4.2); x.stroke();
        x.fillStyle = '#ffffff55'; x.font = `500 ${Math.round(pw * .1)}px system-ui, sans-serif`; x.textAlign = 'center';
        x.fillText('Preparing…', cx, py + ph * .72);
      }
      x.fillStyle = '#ffffff1a';
      for (let i = 0; i < 2; i++) { rr(px + pw * .18, py + ph * (.8 + i * .07), pw * (.64 - i * .2), 4, 2); x.fill(); }
    },
    seedscape(x, w, h, t, c) {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0f1a12'); g.addColorStop(1, '#1d2f1c');
      x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = c; x.lineWidth = 1.2;
      for (let k = 0; k < 14; k++) {
        x.beginPath();
        for (let i = 0; i <= 80; i++) {
          const px = i / 80 * w, py = h * .12 + k * h * .06 + (noise(i * .07 + t * .15, k * .4) - .5) * h * .22;
          i ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.globalAlpha = .15 + k * .05; x.stroke();
      }
    },
    daisy(x, w, h, t, c) {
      x.fillStyle = '#16150f'; x.fillRect(0, 0, w, h);
      x.save(); x.translate(w / 2, h / 2); x.rotate(t * .25);
      const R = h * .2; x.fillStyle = '#f5f3ea'; x.globalAlpha = .9;
      for (let i = 0; i < 12; i++) {
        x.rotate(Math.PI / 6);
        const p = 1 + .08 * Math.sin(t * 2 + i);
        x.beginPath(); x.ellipse(0, -R * 1.05 * p, R * .33, R * .8, 0, 0, 7); x.fill();
      }
      x.restore(); x.globalAlpha = 1; x.fillStyle = c;
      x.beginPath(); x.arc(w / 2, h / 2, R * .42, 0, 7); x.fill();
    },
    leftovers(x, w, h, t, c) {
      // One loop, 10 s: a session writes its list, closes, and the unfinished things stay behind.
      // It opens again, two get done, and the last one waits for you.
      const T = (t % 10) / 10, cl = v => Math.min(1, Math.max(0, v)), ease = v => 1 - (1 - cl(v)) ** 3;
      const ink = '#f3f1ec', u = Math.min(w / 300, h / 225);
      x.fillStyle = '#120b0e'; x.fillRect(0, 0, w, h);
      const glow = x.createRadialGradient(w * .5, h * .5, 4, w * .5, h * .5, Math.max(w, h) * .6);
      glow.addColorStop(0, '#3a1c27'); glow.addColorStop(1, '#120b0e00'); x.fillStyle = glow; x.fillRect(0, 0, w, h);
      const shut = ease((T - .3) / .07), back = ease((T - .5) / .07), open = 1 - shut + back;
      const end = 1 - cl((T - .95) / .05), W = 236 * u, H = 158 * u, X = (w - W) / 2, Y = (h - H) / 2;
      // the session window
      x.save(); x.globalAlpha = open * end;
      x.translate(w / 2, h / 2); x.scale(.9 + .1 * open, .9 + .1 * open); x.translate(-w / 2, -h / 2);
      x.fillStyle = '#09090a'; x.beginPath(); x.roundRect(X, Y, W, H, 10 * u); x.fill();
      x.strokeStyle = '#ffffff24'; x.lineWidth = 1; x.stroke();
      x.fillStyle = '#ffffff2e';
      for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(X + (14 + i * 9) * u, Y + 13 * u, 2.4 * u, 0, 7); x.fill(); }
      x.font = `400 ${10 * u}px "Geist Mono", ui-monospace, monospace`; x.textBaseline = 'middle';
      x.fillStyle = '#a3a19a'; x.fillText(T < .4 ? 'Still to do:' : '3 things left from earlier', X + 20 * u, Y + 38 * u);
      x.restore();
      // the list: it outlives the window
      const px = X + 26 * u, at = i => Y + (66 + i * 32) * u;
      x.lineWidth = 1.2; x.strokeStyle = ink; x.globalAlpha = .22 * end * cl(T / .05);
      x.beginPath(); x.moveTo(px, at(0)); x.lineTo(px, at(0) + (at(2) - at(0)) * ease(T / .22)); x.stroke();
      ['Add the tests', 'Fix the layout', 'Pick a colour'].forEach((text, i) => {
        const on = ease((T - .04 - i * .06) / .06) * end, done = i < 2 ? ease((T - .66 - i * .11) / .05) : 0;
        if (on <= 0) return;
        const y = at(i), kept = shut * (1 - back), beat = 1 + .15 * Math.sin(t * 3 + i);
        x.fillStyle = c; x.globalAlpha = on * (.16 + .16 * kept) * (1 - done);
        x.beginPath(); x.arc(px, y, (9 + 4 * kept) * u * beat, 0, 7); x.fill();
        x.globalAlpha = on; x.fillStyle = done > .5 ? ink : c;
        x.beginPath(); x.arc(px, y, 4.6 * u, 0, 7); x.fill();
        if (done) {
          x.strokeStyle = ink; x.globalAlpha = on * (1 - done); x.lineWidth = 1.5;
          x.beginPath(); x.arc(px, y, (5 + 16 * done) * u, 0, 7); x.stroke();
        }
        x.font = `600 ${17 * u}px "Bricolage Grotesque", "Helvetica Neue", sans-serif`; x.textBaseline = 'middle';
        x.fillStyle = done > .5 ? ink : c; x.globalAlpha = on * (1 - .6 * done);
        x.fillText(text, px + 18 * u, y + u);
        const tw = x.measureText(text).width;
        if (done) { x.fillRect(px + 18 * u, y, tw * done, 1.4 * u); }
        // the last one is yours
        if (i === 2) {
          x.font = `400 ${10 * u}px "Geist Mono", ui-monospace, monospace`; x.textAlign = 'right';
          x.fillStyle = '#a3a19a'; x.globalAlpha = on * cl((T - .84) / .04); x.fillText('for you', X + W - 18 * u, y + u); x.textAlign = 'left';
        }
      });
      x.globalAlpha = 1;
    },
    corral(x, w, h, t) {
      // The ranch from corral.ishanmalu.dev: a pixel pen that lives through one day every 40 s, from 07:00.
      const S = Math.max(2, Math.round(w / 230)), W = Math.ceil(w / S), H = Math.ceil(h / S), hour = (7 + t * .6) % 24;
      const px = (col, X, Y, a = 1, b = 1) => { x.fillStyle = col; x.fillRect(Math.round(X) * S, Math.round(Y) * S, a * S, b * S); };
      const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, '0')).join('');
      // sky top, sky bottom, far hill, near hill, grass, sand, rail
      const night = ['#080a14', '#1c2a58', '#17233f', '#13222d', '#152b20', '#5a4b3c', '#6d4b35'];
      const dawn = ['#3a2447', '#ffb48a', '#a06f7c', '#6f7a63', '#5d7f4b', '#d2a878', '#7f4d33'];
      const day = ['#7fb0e8', '#dbe9fb', '#aecfb8', '#93bf87', '#82b066', '#dfc896', '#8f5f40'];
      const dusk = ['#2a1838', '#ff9a66', '#86506a', '#5a4a58', '#4b5f40', '#c08a62', '#6f422f'];
      const keys = [[0, night], [4.5, night], [6.6, dawn], [9, day], [17, day], [19.5, dusk], [21.5, night], [24, night]];
      const n = keys.findIndex(q => q[0] > hour), [h0, p0] = keys[n - 1], [h1, p1] = keys[n];
      const C = p0.map((col, i) => mix(col, p1[i], (hour - h0) / (h1 - h0)));
      const at2 = v => { const q = Math.sin(v * 127.1 + 3.7) * 43758.5; return q - Math.floor(q); }; // the same scatter every frame
      const line = Math.round(H * .46), dark = Math.max(0, Math.min(1, Math.max(hour - 19.5, 6.6 - hour) / 1.6));
      for (let i = 0; i < 14; i++) px(mix(C[0], C[1], i / 13), 0, line * i / 14, W, Math.ceil(line / 14) + 1);
      if (dark) for (let i = 0; i < 40; i++) {
        x.globalAlpha = dark * (.35 + .5 * Math.abs(Math.sin(i * 2.3 + t * .7)));
        px('#fff', at2(i * 3.1) * W, at2(i * 7.7 + 40) * line * .72);
      }
      x.globalAlpha = 1;
      // the sun by day, the moon by night, both on the same arc
      const sun = hour > 5.5 && hour < 20.5, a = sun ? (hour - 5.5) / 15 : ((hour + 3.5) % 24) / 9, r = Math.round(H * (sun ? .055 : .042));
      const ox = W * (.06 + .88 * a), oy = line + r - Math.sin(a * Math.PI) * line * .84;
      for (let y = -r; y <= r; y++) { const q = Math.round(Math.sqrt((r + .4) ** 2 - y * y) - .3); px(sun ? '#ffcf5c' : '#eef0ff', ox - q, oy + y, q * 2 + 1); }
      if (sun) for (const [k, y] of [[.12, .2], [.52, .12], [.82, .27]]) {
        x.globalAlpha = .8 * (1 - dark); const X = ((k * W + t * 1.1) % (W + 40)) - 30;
        px('#fff', X, line * y + 2, 26, 3); px('#fff', X + 6, line * y, 13, 2); x.globalAlpha = 1;
      }
      for (let X = 0; X < W; X += 2) {
        const f = line - H * .05 - Math.sin(X * .021 + 1) * H * .035 - Math.sin(X * .05) * H * .012, m = line + H * .012 - Math.sin(X * .03 + 4) * H * .026;
        px(C[2], X, f, 2, H * .2); px(C[3], X, m, 2, H * .2);
      }
      px(C[4], 0, line + H * .05, W, H);
      const tuft = mix(C[4], '#0a1a10', .3);
      for (let i = 0; i < 70; i++) px(tuft, at2(i * 5.3) * W, line + H * .1 + at2(i * 2.9 + 9) * H * .44, i % 3 ? 1 : 2, 1);
      // the pen: sand, then the back of the fence, then the herd, then the front
      const cx = W / 2, cy = H * .7, ry = H * .17, rx = Math.min(W * .44, ry * 4.2), gate = .2;
      for (let y = -ry; y <= ry; y++) { const q = rx * Math.sqrt(Math.max(0, 1 - y * y / ry / ry)); px(C[5], cx - q, cy + y, Math.round(q * 2)); }
      const post = mix(C[6], '#1a0f0a', .35), at = b => [cx + Math.cos(b) * rx, cy + Math.sin(b) * ry];
      const fence = (from, to) => {
        const steps = Math.ceil((to - from) * rx * 1.3);
        for (let i = 0; i <= steps; i++) { const [X, Y] = at(from + (to - from) * i / steps); px(C[6], X, Y - 7); px(C[6], X, Y - 4); }
        const many = Math.max(4, Math.round((to - from) * 3.4));
        for (let i = 0; i <= many; i++) { const [X, Y] = at(from + (to - from) * i / many); px(post, X - 1, Y - 9, 2, 10); }
      };
      fence(Math.PI, Math.PI * 2);
      const bots = [
        ['#e07a5f', '.XXXXXX.', 'XX.XX.XX', 'XXXXXXXX', '.XXXXXX.'],
        ['#33b089', '..XXXX..', '.XX..XX.', 'XX.XX.XX', '.XX..XX.', '..XXXX..'],
        ['#5b8def', '...XX...', '..XXXX..', 'XXXXXXXX', '..XXXX..', '...XX...'],
        ['#a98bff', '.X....X.', '.XXXXXX.', 'XX.XX.XX', 'XXXXXXXX', '.XX..XX.'],
        ['#f3f1ec', 'XXXXXXXX', 'X......X', 'X..XX..X', 'X......X', 'XXXXXXXX'],
        ['#f0b45c', '.....XX.', '...XXX..', '..XXX...', '.XXX....', '.X......'],
      ];
      const big = H > 110 ? 2 : 1, herd = bots.map((b, i) => {
        if (i === 5) { // the last one comes home through the gate, stays a while and leaves again
          const k = (t % 26) / 26, go = Math.min(1, k / .28, Math.max(0, 1 - k) / .28), e = go * go * (3 - 2 * go);
          return { b, X: cx, Y: cy + ry * .1 + (1 - e) * (H * .34), move: go < 1 };
        }
        const s = t * .22 + i * 1.9, turn = Math.sin(s), near = Math.abs(Math.cos(s));
        return { b, X: cx + (i - 2) * rx * .31 + turn * rx * .09, Y: cy + (i % 2 ? .38 : -.36) * ry + Math.sin(s * .7) * ry * .12, move: near > .35 };
      }).sort((p, q) => p.Y - q.Y);
      for (const o of herd) {
        const { b, move } = o, X = Math.round(o.X), Y = Math.round(o.Y);
        const rows = b.slice(1), L = X - 4 * big, foot = move ? Math.floor(t * 5) % 2 : 0, T = Y - (rows.length + 2) * big - foot;
        x.globalAlpha = .25; px('#000', L, Y, 8 * big, big); x.globalAlpha = 1;
        rows.forEach((row, y) => [...row].forEach((v, k) => { if (v === 'X') px(b[0], L + k * big, T + y * big, big, big); }));
        px(b[0], L + 2 * big, Y - 2 * big - foot, big, (foot ? 1 : 2) * big); px(b[0], L + 5 * big, Y - 2 * big - foot, big, 2 * big + foot);
      }
      fence(0, Math.PI / 2 - gate); fence(Math.PI / 2 + gate, Math.PI);
      if (w < 420) return;
      // one of them asks, and someone says yes
      const ask = t % 14, who = herd.find(o => o.b === bots[3]);
      if (ask > 3 && ask < 8.4) {
        const yes = ask > 6.6, q = yes ? 'On it.' : 'Can I run the tests?', X = who.X * S, Y = (who.Y - 9 * big) * S;
        x.font = '500 13px Geist, sans-serif'; x.textBaseline = 'middle';
        const tw = x.measureText(q).width, bw = tw + (yes ? 28 : 86), L = Math.max(10, Math.min(w - bw - 10, X - bw / 2));
        x.globalAlpha = Math.min(1, (ask - 3) * 5, (8.4 - ask) * 5);
        x.fillStyle = '#fff'; x.beginPath(); x.roundRect(L, Y - 44, bw, 36, 12); x.moveTo(X - 6, Y - 9); x.lineTo(X, Y - 2); x.lineTo(X + 6, Y - 9); x.fill();
        x.fillStyle = '#121a2b'; x.fillText(q, L + 14, Y - 25);
        if (!yes) { x.fillStyle = ask > 6.2 ? '#125732' : '#1c7a45'; x.beginPath(); x.roundRect(L + bw - 58, Y - 39, 53, 26, 8); x.fill(); x.fillStyle = '#fff'; x.fillText('Allow', L + bw - 48, Y - 25); }
        x.globalAlpha = 1;
      }
      // the clock from the site's top bar
      const ink = mix('#121a2b', '#f3f1ec', Math.max(dark, hour < 8 || hour > 18 ? 1 : 0));
      x.strokeStyle = ink; x.globalAlpha = .4; x.lineWidth = 1.5; x.beginPath(); x.arc(46, 48, 24, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); x.globalAlpha = 1;
      const g = Math.PI * (1.12 + .76 * a); x.fillStyle = sun ? '#f3a52b' : '#f2efdc'; x.beginPath(); x.arc(46 + Math.cos(g) * 24, 48 + Math.sin(g) * 24, 4.5, 0, 7); x.fill();
      x.fillStyle = ink; x.font = '12px "Geist Mono", monospace'; x.textBaseline = 'alphabetic';
      x.fillText(String(Math.floor(hour)).padStart(2, '0') + ':' + String(Math.floor(hour % 1 * 6) * 10).padStart(2, '0'), 80, 41);
    },
    kaiku(x, w, h, t, c) {
      // a chat on the Mac; the phone shows it in its own shape. A finger flicks it, and both scroll
      const P = 8, k = (t % P) / P, cl = v => Math.min(1, Math.max(0, v)), io = v => { v = cl(v); return v * v * (3 - 2 * v); };
      const bg = x.createRadialGradient(w * .72, h * .4, 4, w * .72, h * .4, Math.max(w, h) * .8);
      bg.addColorStop(0, '#12233a'); bg.addColorStop(1, '#0a0c11'); x.fillStyle = bg; x.fillRect(0, 0, w, h);
      const rr = (X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); };
      const u = Math.min(w / 1.7, h), mw = u * .92, mh = mw * .63, ph = u * .78, pw = ph * .47;
      const gap = u * .1, mx = (w - mw - gap - pw) / 2, my = h * .5 - mh * .55, px = mx + mw + gap, py = h * .5 - ph / 2;
      // flick, glide to a stop, and back again
      const flick = (a, d) => 1 - Math.pow(1 - cl((k - a) / d), 4);
      const off = flick(.14, .3) + flick(.36, .3) - 2 * io((k - .82) / .14);
      const chat = (X, Y, W, H, row, R) => {
        x.save(); rr(X, Y, W, H, R); x.clip(); x.fillStyle = '#16181d'; x.fillRect(X, Y, W, H);
        const y0 = Y - off * row * 3.2;
        for (let i = 0; i < 16; i++) {
          const y = y0 + i * row + row * .3, me = i % 3 === 1, bw = W * (me ? .46 : .5 + .32 * noise(i * 1.7, 5));
          if (y > Y + H || y + row < Y) continue;
          x.fillStyle = me ? c : '#2a2e37'; x.globalAlpha = me ? .85 : 1;
          rr(me ? X + W * .94 - bw : X + W * .06, y, bw, row * .72, row * .2); x.fill();
          x.fillStyle = '#ffffff'; x.globalAlpha = me ? .75 : .32;
          for (let l = 0; l < 2; l++) x.fillRect((me ? X + W * .94 - bw : X + W * .06) + row * .2, y + row * (.2 + l * .22), (bw - row * .4) * (l ? .6 : .92), Math.max(1, row * .08));
          x.globalAlpha = 1;
        }
        x.restore();
      };
      // the Mac
      x.fillStyle = '#23272f'; rr(mx, my, mw, mh, mw * .03); x.fill();
      const b = mw * .018, sx = mx + b, sy = my + b, sw = mw - b * 2, sh = mh - b * 2;
      const wall = x.createLinearGradient(sx, sy, sx + sw, sy + sh); wall.addColorStop(0, '#0d1b33'); wall.addColorStop(1, '#1f4d86');
      x.fillStyle = wall; rr(sx, sy, sw, sh, mw * .016); x.fill();
      const wx = sx + sw * .16, wy = sy + sh * .12, ww = sw * .68, wh = sh * .78, bar = wh * .09;
      x.fillStyle = '#20242c'; rr(wx, wy, ww, wh, mw * .014); x.fill();
      ['#ff5f57', '#febc2e', '#28c840'].forEach((q, i) => { x.fillStyle = q; x.beginPath(); x.arc(wx + bar * (.6 + i * .6), wy + bar / 2, bar * .18, 0, 7); x.fill(); });
      chat(wx, wy + bar, ww, wh - bar, wh * .15, mw * .01);
      x.fillStyle = '#3a404b'; rr(mx - mw * .07, my + mh, mw * 1.14, mh * .045, mh * .02); x.fill();
      // an echo travels from the phone to the Mac with every flick
      const fx = px + pw * .5, fy = py + ph * .62;
      [.14, .36].forEach(a => {
        for (let i = 0; i < 3; i++) {
          const e = cl((k - a - i * .025) / .16); if (e <= 0 || e >= 1) continue;
          x.strokeStyle = c; x.globalAlpha = (1 - e) * .5; x.lineWidth = Math.max(1, u * .006);
          x.beginPath(); x.arc(fx, fy, u * (.05 + e * .62), Math.PI * .78, Math.PI * 1.22); x.stroke(); x.globalAlpha = 1;
        }
      });
      // the phone
      x.fillStyle = '#000'; rr(px, py, pw, ph, pw * .17); x.fill();
      x.strokeStyle = '#4a505c'; x.lineWidth = Math.max(1, pw * .02); x.stroke();
      chat(px + pw * .045, py + pw * .045, pw * .91, ph - pw * .09, ph * .115, pw * .13);
      x.fillStyle = '#000'; rr(px + pw * .35, py + pw * .1, pw * .3, pw * .085, pw * .05); x.fill();
      // the finger
      [.1, .32].forEach(a => {
        const v = (k - a) / .1; if (v < 0 || v > 1) return;
        const y = fy + ph * .12 - ph * .3 * io(v), al = Math.min(1, v * 5, (1 - v) * 5);
        x.globalAlpha = al * .35; x.fillStyle = '#fff'; x.beginPath(); x.arc(fx, y, pw * .13, 0, 7); x.fill();
        x.globalAlpha = al * .9; x.beginPath(); x.arc(fx, y, pw * .07, 0, 7); x.fill(); x.globalAlpha = 1;
      });
    },
    kulku(x, w, h, t, c) {
      x.fillStyle = '#0e0d0b'; x.fillRect(0, 0, w, h);
      // a route with a bus gliding along it
      const pt = k => ({ x: w * (.06 + .88 * k), y: h * (.78 - .5 * k) + Math.sin(k * 7) * h * .06 });
      x.strokeStyle = '#ffffff1f'; x.lineWidth = 6; x.lineCap = 'round';
      x.beginPath(); for (let i = 0; i <= 60; i++) { const p = pt(i / 60); i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y); } x.stroke();
      const b = pt((t * .08) % 1);
      x.fillStyle = c; x.globalAlpha = .2; x.beginPath(); x.arc(b.x, b.y, 14, 0, 7); x.fill();
      x.globalAlpha = 1; x.beginPath(); x.arc(b.x, b.y, 6, 0, 7); x.fill();
      // the leave-by ring
      const R = Math.min(w, h) * .2, cx = w * .3, cy = h * .34, k = 1 - (t * .1) % 1;
      x.lineWidth = R * .16; x.strokeStyle = '#ffffff14'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
      x.strokeStyle = c; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); x.stroke();
      const s = Math.ceil(k * 300);
      x.fillStyle = '#f5f3ee'; x.font = `600 ${Math.round(R * .5)}px system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, cx, cy);
    },
    kvanta(x, w, h, t, c) {
      x.fillStyle = '#f4f2ec'; x.fillRect(0, 0, w, h);
      const g = Math.max(14, Math.round(w / 22)); x.strokeStyle = '#00000010'; x.lineWidth = 1;
      for (let i = g; i < w; i += g) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); }
      for (let i = g; i < h; i += g) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
      // one loop: draw a right triangle by hand, label it, write the sum, get the answer in orange
      const P = 9, k = (t % P) / P, fade = k > .92 ? 1 - (k - .92) / .08 : 1;
      const seg = (a, b) => Math.min(1, Math.max(0, (k - a) / (b - a)));
      const ink = '#1d1d1d', u = Math.min(w * .1, h * .2);
      const A = { x: w * .12, y: h * .5 + 1.5 * u }, B = { x: A.x + 4 * u, y: A.y }, C = { x: A.x, y: A.y - 3 * u };
      // a slightly wobbly pen line, revealed from start to end
      const line = (p, q, f, seed) => {
        if (f <= 0) return; x.beginPath();
        for (let i = 0, n = 40; i <= n * f; i++) {
          const v = i / n, j = Math.sin(v * 9 + seed) * u * .025;
          const px = p.x + (q.x - p.x) * v + j * (q.y - p.y) / u / 5, py = p.y + (q.y - p.y) * v + j;
          i ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.stroke();
      };
      x.globalAlpha = fade; x.strokeStyle = ink; x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = Math.max(2, w / 230);
      line(C, A, seg(.02, .12), 1); line(A, B, seg(.12, .24), 2); line(B, C, seg(.24, .38), 3);
      // the right-angle mark
      const m = u * .38, rm = seg(.38, .43);
      if (rm > 0) { x.lineWidth = Math.max(1.5, w / 320); x.beginPath(); x.moveTo(A.x, A.y - m); x.lineTo(A.x + m * rm, A.y - m); if (rm > .5) x.lineTo(A.x + m, A.y - m + m * (rm - .5) * 2); x.stroke(); }
      // labels appear like handwriting (clip sweep left to right)
      const write = (s, px, py, f, size, col, font) => {
        if (f <= 0) return; x.save(); x.font = font || `italic 400 ${Math.round(size)}px Georgia, serif`;
        const tw = x.measureText(s).width; x.beginPath(); x.rect(px - 2, py - size, (tw + 4) * f, size * 1.4); x.clip();
        x.fillStyle = col || ink; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillText(s, px, py); x.restore();
      };
      const fs = u * .5;
      write('3', A.x - fs * .9, (A.y + C.y) / 2 + fs * .3, seg(.44, .48), fs);
      write('4', (A.x + B.x) / 2 - fs * .2, A.y + fs * 1.15, seg(.48, .52), fs);
      write('c', (B.x + C.x) / 2 + fs * .25, (B.y + C.y) / 2 - fs * .1, seg(.52, .56), fs);
      // the working, then Kvanta's answer in orange
      const lx = B.x + u * .7, ly = C.y + u * 1.1, lh = fs * 1.6;
      write('c² = 3² + 4²', lx, ly, seg(.58, .68), fs);
      write('c = ', lx, ly + lh, seg(.69, .73), fs);
      const ans = seg(.76, .8);
      if (ans > 0) {
        x.save(); x.font = `italic 400 ${Math.round(fs)}px Georgia, serif`; const off = x.measureText('c = ').width; x.restore();
        x.save(); x.globalAlpha = fade * ans; x.fillStyle = c; x.font = `italic 500 ${Math.round(fs * 1.05)}px Georgia, serif`;
        x.fillText('5', lx + off, ly + lh + (1 - ans) * fs * .3); x.restore();
        // a soft tick: the step checker agrees
        const v = seg(.82, .88); x.strokeStyle = '#2f9e6a'; x.lineWidth = Math.max(2, w / 220);
        const tx = lx + off + fs * 1.1, ty = ly + lh - fs * .3;
        x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + fs * .25 * Math.min(1, v * 2), ty + fs * .25 * Math.min(1, v * 2));
        if (v > .5) x.lineTo(tx + fs * .25 + fs * .45 * (v - .5) * 2, ty + fs * .25 - fs * .6 * (v - .5) * 2);
        x.stroke();
      }
      // angle θ at B, measured
      const th = seg(.6, .7);
      if (th > 0) { x.strokeStyle = c; x.lineWidth = Math.max(1.5, w / 300); x.beginPath(); x.arc(B.x, B.y, u * .7, Math.PI, Math.PI + Math.atan2(3, 4) * th, false); x.stroke();
        write('36.9°', B.x - u * 2.05, B.y - u * .3, seg(.7, .76), fs * .62, c); }
      x.globalAlpha = 1;
    },
    brew(x, w, h, t, c) {
      const g = x.createRadialGradient(w / 2, 0, 4, w / 2, 0, h * 1.1); g.addColorStop(0, '#2a1b10'); g.addColorStop(1, '#120c08');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      // cup filling, then a fresh one
      const P = 6, k = Math.min(1, (t % P) / (P * .75)), cw = w * .26, ch = h * .3, cx = w / 2 - cw / 2, cy = h * .5;
      x.fillStyle = c; x.globalAlpha = .9;
      if (k < 1) x.fillRect(w / 2 - 1.5, h * .16, 3, cy + ch - h * .16 - ch * k);
      x.save(); x.beginPath(); x.roundRect(cx, cy, cw, ch, [0, 0, cw * .4, cw * .4]); x.clip();
      const fg = x.createLinearGradient(0, cy, 0, cy + ch); fg.addColorStop(0, '#c58a52'); fg.addColorStop(1, '#5a3317');
      x.fillStyle = fg; x.globalAlpha = 1; x.fillRect(cx, cy + ch * (1 - k), cw, ch * k); x.restore();
      x.strokeStyle = '#f4ede4cc'; x.lineWidth = 2.5;
      x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy + ch - cw * .4); x.arcTo(cx, cy + ch, cx + cw * .4, cy + ch, cw * .4);
      x.lineTo(cx + cw - cw * .4, cy + ch); x.arcTo(cx + cw, cy + ch, cx + cw, cy + ch - cw * .4, cw * .4); x.lineTo(cx + cw, cy); x.stroke();
      x.beginPath(); x.arc(cx + cw + 4, cy + ch * .38, ch * .2, -Math.PI / 2, Math.PI / 2); x.stroke();
      x.fillStyle = '#f4ede4'; x.font = `300 ${Math.round(h * .1)}px system-ui, sans-serif`; x.textAlign = 'center';
      x.fillText((k * 28).toFixed(1) + 's', w / 2, h * .92);
    },
    dash(x, w, h, t, c) {
      x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
      const g = x.createRadialGradient(w * .2, 0, 4, w * .2, 0, w * .8); g.addColorStop(0, '#16202c'); g.addColorStop(1, '#0000');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      const m = w * .05, gw = (w - m * 4) / 3, top = h * .3, gh = (h - top - m * 2) / 2;
      const tile = (i, j, cw, chh) => {
        const X = m + i * (gw + m), Y = top + j * (gh + m), W = gw * cw + m * (cw - 1), H = gh * chh + m * (chh - 1);
        x.fillStyle = '#ffffff10'; x.strokeStyle = '#ffffff22'; x.lineWidth = 1;
        x.beginPath(); x.roundRect(X, Y, W, H, 10); x.fill(); x.stroke();
        return { X, Y, W, H };
      };
      x.fillStyle = '#f5f5f7'; x.font = `600 ${Math.round(h * .09)}px system-ui, sans-serif`; x.textBaseline = 'alphabetic';
      x.fillText('Good morning.', m, h * .2);
      // the brief writes itself line by line
      const b = tile(0, 0, 1, 2), lines = Math.floor((t * 1.5) % 8);
      x.fillStyle = '#ffffff40';
      for (let i = 0; i < Math.min(lines, 6); i++) x.fillRect(b.X + 10, b.Y + 14 + i * 12, (b.W - 20) * (i % 3 === 2 ? .6 : .9), 4);
      const wx = tile(1, 0, 1, 1); x.fillStyle = '#f5f5f7'; x.font = `500 ${Math.round(gh * .34)}px system-ui, sans-serif`; x.fillText('−2°', wx.X + 10, wx.Y + gh * .62);
      const s = tile(2, 0, 1, 1); x.strokeStyle = c; x.lineWidth = 2; x.beginPath();
      for (let i = 0; i <= 20; i++) { const px = s.X + 8 + i / 20 * (s.W - 16), py = s.Y + s.H * .7 - (noise(i * .3, t * .4) - .3) * s.H * .5; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
      // electricity price bars, the current hour lit
      const e = tile(1, 1, 2, 1), n = 16;
      for (let i = 0; i < n; i++) {
        const v = .25 + .6 * noise(i * .5, 2), bw = (e.W - 20) / n;
        x.fillStyle = i === Math.floor(t) % n ? c : '#ffffff30';
        x.fillRect(e.X + 10 + i * bw, e.Y + e.H - 8 - v * (e.H - 18), bw - 3, v * (e.H - 18));
      }
    },
    cadence(x, w, h, t) {
      x.fillStyle = '#130f1b'; x.fillRect(0, 0, w, h); x.lineWidth = 2; x.globalAlpha = .85;
      ['#c9a7ff', '#9fe8cf', '#ffb38a'].forEach((col, k) => {
        x.beginPath();
        for (let i = 0; i <= w; i += 3) {
          const py = h / 2 + Math.sin(i * .018 * (k + 1) + t * (1 + k * .5)) * h * .2 * (1 - k * .2);
          i ? x.lineTo(i, py) : x.moveTo(i, py);
        }
        x.strokeStyle = col; x.stroke();
      });
    },
    bridge(x, w, h, t, c) {
      x.fillStyle = '#17110e'; x.fillRect(0, 0, w, h);
      const ink = '#f1ede4', P = 9, T = (t % P) / P;
      const ease = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      // Devices: a laptop on the left, a monitor on the right.
      const sw = w * .36, sh = sw * .62, base = h * .76;
      const L = { x: w * .05, y: base - sh, w: sw, h: sh }, R = { x: w * .58, y: base - sh - h * .1, w: sw * 1.08, h: sh * 1.08 };
      const onPc = T > .22 && T < .72, hit = (a, b) => T > a && T < b;
      const frame = (r, lit) => {
        x.strokeStyle = lit ? c : ink; x.globalAlpha = lit ? 1 : .7; x.lineWidth = 2.5;
        x.beginPath(); x.roundRect(r.x, r.y, r.w, r.h, 8); x.stroke(); x.globalAlpha = 1;
      };
      const clipTo = (r) => { x.save(); x.beginPath(); x.roundRect(r.x + 1.5, r.y + 1.5, r.w - 3, r.h - 3, 7); x.clip(); };
      // macOS: soft dusk wallpaper, translucent menu bar, a window, and a dock.
      const mac = (r, lit) => {
        clipTo(r);
        const g = x.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
        g.addColorStop(0, '#3b2f6b'); g.addColorStop(.55, '#b0567a'); g.addColorStop(1, '#f2a65a');
        x.fillStyle = g; x.fillRect(r.x, r.y, r.w, r.h);
        const mb = r.h * .08;
        x.fillStyle = '#ffffff33'; x.fillRect(r.x, r.y, r.w, mb);
        x.fillStyle = '#fff'; x.globalAlpha = .9;
        x.beginPath(); x.arc(r.x + r.w * .05, r.y + mb / 2, mb * .22, 0, 7); x.fill();
        for (let i = 0; i < 3; i++) { x.fillRect(r.x + r.w * (.1 + i * .08), r.y + mb * .38, r.w * .05, mb * .24); }
        x.fillRect(r.x + r.w * .8, r.y + mb * .38, r.w * .12, mb * .24);
        x.globalAlpha = 1;
        const wx = r.x + r.w * .14, wy = r.y + r.h * .2, ww = r.w * .56, wh = r.h * .48;
        x.fillStyle = '#f5f3ef'; x.beginPath(); x.roundRect(wx, wy, ww, wh, 5); x.fill();
        ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { x.fillStyle = col; x.beginPath(); x.arc(wx + 7 + i * 7, wy + 6, 2.2, 0, 7); x.fill(); });
        x.fillStyle = '#d9d4cb'; for (let i = 0; i < 3; i++) x.fillRect(wx + ww * .1, wy + wh * (.35 + i * .18), ww * (.7 - i * .15), wh * .07);
        const dw = r.w * .56, dh = r.h * .11, dx = r.x + (r.w - dw) / 2, dy = r.y + r.h - dh - r.h * .04;
        x.fillStyle = '#ffffff40'; x.beginPath(); x.roundRect(dx, dy, dw, dh, dh * .35); x.fill();
        ['#4aa3ff', '#34c759', '#ff9f0a', '#ff375f', '#bf5af2', '#e5e5ea'].forEach((col, i) => {
          const s = dh * .7; x.fillStyle = col; x.beginPath(); x.roundRect(dx + dw * .06 + i * (dw * .88 / 6) + (dw * .88 / 6 - s) / 2, dy + (dh - s) / 2, s, s, s * .25); x.fill();
        });
        x.restore(); frame(r, lit);
      };
      // Windows: blue bloom wallpaper with the logo, a window, and a centred taskbar.
      const win = (r, lit) => {
        clipTo(r);
        const g = x.createRadialGradient(r.x + r.w * .5, r.y + r.h * .45, 2, r.x + r.w * .5, r.y + r.h * .45, r.w * .7);
        g.addColorStop(0, '#5fb4ff'); g.addColorStop(.45, '#1f5fd6'); g.addColorStop(1, '#0a1f5c');
        x.fillStyle = g; x.fillRect(r.x, r.y, r.w, r.h);
        const ls = r.h * .09, lx = r.x + r.w * .74, ly = r.y + r.h * .16;
        x.fillStyle = '#ffffffb0';
        for (let i = 0; i < 4; i++) x.fillRect(lx + (i % 2) * ls * 1.08, ly + Math.floor(i / 2) * ls * 1.08, ls, ls);
        const wx = r.x + r.w * .08, wy = r.y + r.h * .14, ww = r.w * .52, wh = r.h * .52;
        x.fillStyle = '#f3f3f3'; x.fillRect(wx, wy, ww, wh);
        x.fillStyle = '#e1e1e1'; x.fillRect(wx, wy, ww, wh * .12);
        x.fillStyle = '#666'; ['', '', ''].forEach((_, i) => x.fillRect(wx + ww - 8 - i * 9, wy + wh * .05, 5, 1.5));
        x.fillStyle = '#d0d0d0'; for (let i = 0; i < 3; i++) x.fillRect(wx + ww * .08, wy + wh * (.3 + i * .18), ww * (.75 - i * .15), wh * .07);
        const th = r.h * .1;
        x.fillStyle = '#1b1e2bee'; x.fillRect(r.x, r.y + r.h - th, r.w, th);
        const s = th * .55, n = 6, gap = s * .55, sx = r.x + r.w / 2 - (n * s + (n - 1) * gap) / 2, sy = r.y + r.h - th + (th - s) / 2;
        for (let i = 0; i < n; i++) {
          const ix = sx + i * (s + gap);
          if (i === 0) { const q = s * .46; x.fillStyle = '#4cc2ff'; for (let k = 0; k < 4; k++) x.fillRect(ix + (k % 2) * (q + s * .08), sy + Math.floor(k / 2) * (q + s * .08), q, q); }
          else { x.fillStyle = ['#ffd04a', '#4aa3ff', '#ff6b6b', '#34c759', '#c7c7cc'][i - 1]; x.beginPath(); x.roundRect(ix, sy, s, s, 2); x.fill(); }
        }
        x.restore(); frame(r, lit);
      };
      mac(L, !onPc && hit(.12, .24)); win(R, onPc);
      x.fillStyle = ink; x.globalAlpha = .6;
      x.beginPath(); x.roundRect(L.x - L.w * .07, base + 2, L.w * 1.14, 6, 3); x.fill();
      x.fillRect(R.x + R.w * .46, R.y + R.h, R.w * .08, h * .07);
      x.beginPath(); x.roundRect(R.x + R.w * .32, R.y + R.h + h * .07, R.w * .36, 4, 2); x.fill();
      x.globalAlpha = 1;
      // Pointer path: wander on the Mac, cross, wander on the PC, cross back.
      const mL = { x: L.x + L.w * .3, y: L.y + L.h * .35 }, eL = { x: L.x + L.w - 4, y: L.y + L.h * .55 };
      const eR = { x: R.x + 4, y: R.y + R.h * .55 }, mR = { x: R.x + R.w * .48, y: R.y + R.h * .22 };
      const seg = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
      let p;
      if (T < .2) p = seg(mL, eL, ease(T / .2));
      else if (T < .26) { const k = (T - .2) / .06; p = seg(eL, eR, k); p.y -= Math.sin(k * Math.PI) * h * .12; }
      else if (T < .45) p = seg(eR, mR, ease((T - .26) / .19));
      else if (T < .66) p = { x: mR.x + Math.sin(T * 40) * 2, y: mR.y };
      else if (T < .72) p = seg(mR, eR, ease((T - .66) / .06));
      else if (T < .78) { const k = (T - .72) / .06; p = seg(eR, eL, k); p.y -= Math.sin(k * Math.PI) * h * .12; }
      else p = seg(eL, mL, ease((T - .78) / .22));
      // Trail while crossing.
      if (hit(.18, .3) || hit(.7, .82)) {
        for (let i = 1; i < 12; i++) {
          const q = Math.max(0, T - i * .004);
          const k = T > .5 ? (q - .72) / .06 : (q - .2) / .06;
          if (k < 0 || k > 1) continue;
          const a = T > .5 ? eR : eL, b = T > .5 ? eL : eR, tp = seg(a, b, k);
          tp.y -= Math.sin(k * Math.PI) * h * .12;
          x.globalAlpha = .5 * (1 - i / 12); x.fillStyle = c;
          x.beginPath(); x.arc(tp.x, tp.y, 4 - i * .25, 0, 7); x.fill();
        }
        x.globalAlpha = 1;
      }
      // Arrival ring.
      const ring = T > .26 && T < .34 ? (T - .26) / .08 : T > .78 && T < .86 ? (T - .78) / .08 : -1;
      if (ring >= 0) {
        const at = T < .5 ? eR : eL;
        x.strokeStyle = c; x.lineWidth = 2; x.globalAlpha = 1 - ring;
        x.beginPath(); x.arc(at.x, at.y, 6 + ring * 26, 0, 7); x.stroke(); x.globalAlpha = 1;
      }
      // Clipboard chip rides along after the crossing; then the ⌘C → Ctrl C chip.
      const chip = (label, a) => {
        if (a <= 0) return;
        const pad = 6;
        let fs = Math.max(8, h * .045);
        x.font = `500 ${fs}px system-ui, sans-serif`;
        while (x.measureText(label).width + 16 > R.w - pad * 2 && fs > 6) { fs -= .5; x.font = `500 ${fs}px system-ui, sans-serif`; }
        const tw = x.measureText(label).width + 16, ch = fs * 1.9;
        // Centred low on the PC's screen, just above the taskbar and clear of the pointer.
        const cx = R.x + (R.w - tw) / 2;
        const cy = R.y + R.h * .9 - ch - pad;
        x.globalAlpha = a; x.fillStyle = '#17110e';
        x.beginPath(); x.roundRect(cx, cy, tw, ch, 6); x.fill();
        x.fillStyle = ink; x.textBaseline = 'middle'; x.fillText(label, cx + 8, cy + ch / 2);
        x.globalAlpha = 1;
      };
      const fade = (a, b) => Math.max(0, Math.min(1, (T - a) * 40, (b - T) * 40));
      chip('copied text', fade(.27, .45));
      chip('⌘C  →  Ctrl+C', fade(.48, .64));
      // The pointer.
      x.save(); x.translate(p.x, p.y); x.scale(h / 240, h / 240);
      x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 26); x.lineTo(7, 20); x.lineTo(12, 31); x.lineTo(17, 29); x.lineTo(12, 18); x.lineTo(21, 18); x.closePath();
      x.fillStyle = c; x.fill(); x.strokeStyle = '#17110e'; x.lineWidth = 2; x.stroke(); x.restore();
    },
    perch(x, w, h, t, c) {
      x.fillStyle = '#0e1614'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffffff14'; x.fillRect(0, 0, w, h * .1);
      x.fillStyle = c; x.globalAlpha = Math.sin(t * 2.2) > 0 ? 1 : .35;
      x.beginPath(); x.arc(w * .86, h * .05, 4, 0, 7); x.fill();
      const o = Math.max(0, Math.sin(t * .9));
      x.globalAlpha = o; x.fillStyle = '#1b2a26'; x.fillRect(w * .56, h * .13, w * .36, h * .5 * o);
      x.strokeStyle = c; x.strokeRect(w * .56, h * .13, w * .36, h * .5 * o);
    },
    clipmine(x, w, h, t, c) {
      x.fillStyle = '#1a120c'; x.fillRect(0, 0, w, h); x.fillStyle = c; x.strokeStyle = c; x.lineWidth = 2;
      const n = 40, bw = w / n;
      for (let i = 0; i < n; i++) {
        const v = noise(i * .25, t * 1.6), a = v * h * .6 + 3, px = i * bw + bw / 2;
        x.globalAlpha = .35 + .65 * (i / n);
        if (v > .72) {
          const top = h / 2 - a / 2;
          x.beginPath(); x.moveTo(px, h / 2 + a / 2); x.lineTo(px, top);
          x.arc(px + 5, top, 5, Math.PI, 0, false); x.stroke();
        } else x.fillRect(i * bw + 1, h / 2 - a / 2, bw - 2.5, a);
      }
    },
    prompter(x, w, h, t, c) {
      x.fillStyle = '#121211'; x.fillRect(0, 0, w, h); x.fillStyle = c;
      const L = 16, sp = h / 9;
      for (let i = 0; i < L; i++) {
        const y = ((i * sp - t * 30) % (L * sp) + L * sp) % (L * sp) - sp;
        const lw = w * (.3 + noise(i, 3) * .45), f = 1 - Math.abs(y - h / 2) / (h / 2);
        x.globalAlpha = Math.max(0, f) ** 1.5; x.fillRect((w - lw) / 2, y, lw, 6);
      }
    },
  };
  const paint = (surf, k, t, c) => { surf.x.save(); G[k](surf.x, surf.w, surf.h, t, c); surf.x.restore(); };

  // Size a canvas from its layout box (offset size ignores CSS scale, so the card stays sharp).
  function fit(cv) {
    const w = cv.offsetWidth, h = cv.offsetHeight, d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(w * d)); cv.height = Math.max(1, Math.round(h * d));
    const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0);
    return { x, w, h };
  }

  // ---------- data from the markup ----------
  const rowsEl = $('#rows');
  const rows = [...rowsEl.querySelectorAll('.row')];
  const STATUS = { live: 'Live', soon: 'Coming soon', tool: 'Runs locally' };
  const P = rows.map(r => ({
    k: r.dataset.k,
    n: $('.t', r).textContent,
    d: $('.d', r).textContent,
    c: r.dataset.c,
    g: r.dataset.group,
    y: r.dataset.year,
    status: r.dataset.status,
    label: r.dataset.label,
    stack: r.dataset.stack,
    story: r.dataset.story.split(','),
    links: r.dataset.links ? r.dataset.links.split(';').map(s => s.split('|')) : [],
  }));
  rows.forEach((r, i) => { r.style.setProperty('--c', P[i].c); r.parentElement.style.setProperty('--c', P[i].c); r.parentElement.style.setProperty('--n', i); });
  const statusText = p => p.status === 'tool' ? p.label[0].toUpperCase() + p.label.slice(1) : STATUS[p.status];

  // frame-rate independent easing toward a target
  const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

  // ---------- highlight colour ----------
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  let target = hex(DEFAULT_HL);
  const col = target.slice();
  function setHL(c) { root.style.setProperty('--hl', c); target = hex(c); }
  // when nothing is hovered or open, the world takes the colour of the last project the quest line reached
  let storyC = DEFAULT_HL;
  const rest = () => setHL(storyC);

  // ---------- headline split ----------
  // Letters get their own spans for the animation; a hidden copy keeps the text readable to screen readers.
  const split = [];
  let n = 0;
  document.querySelectorAll('.split').forEach(el => {
    const text = el.textContent;
    const small = el.classList.contains('by');
    const hidden = document.createElement('span');
    hidden.className = 'vh';
    hidden.textContent = text;
    const letters = document.createElement('span');
    letters.setAttribute('aria-hidden', 'true');
    // letters are grouped per word, so a narrow screen wraps between words, never inside one
    let word = null;
    for (const ch of text) {
      const box = document.createElement('span');
      if (ch === ' ') { box.className = 'sp'; letters.append(box); word = null; continue; }
      if (!word) { word = document.createElement('span'); word.className = 'wd'; letters.append(word); }
      const g = document.createElement('b');
      g.textContent = ch;
      box.className = 'ch';
      box.style.setProperty('--i', n++);
      box.append(g);
      word.append(box);
      split.push({ el: box, g, small, w: 500, y: 0, o: .55 });
    }
    el.replaceChildren(hidden, letters);
    if (el.id === 'title') n += 3;
  });
  // Lock each letter's box to its regular-weight width (in em, so it scales with the viewport).
  // When a letter gets bolder it grows inside that box and the line never shifts.
  function lockWidths() {
    split.forEach(s => { s.el.style.width = ''; s.w = 500; s.g.style.setProperty('--w', 500); });
    const fs = new Map();
    const ws = split.map(s => s.el.getBoundingClientRect().width);
    split.forEach((s, i) => {
      const p = s.el.closest('.split');
      if (!fs.has(p)) fs.set(p, parseFloat(getComputedStyle(p).fontSize));
      s.el.style.width = (ws[i] / fs.get(p)).toFixed(4) + 'em';
    });
  }
  root.classList.add('fonts-pending');
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 800))]).then(() => {
    lockWidths();
    root.classList.remove('fonts-pending');
    root.classList.add('ready');
  });

  // ---------- smooth scrolling ----------
  const lenis = window.Lenis && !RM ? new window.Lenis({ lerp: .06, wheelMultiplier: .75, autoRaf: false }) : null;

  // ---------- scroll cue ----------
  const cue = $('#cue');
  cue.addEventListener('click', e => {
    e.preventDefault();
    const top = pinned ? pinStart() : $('#rows').getBoundingClientRect().top + scrollY - innerHeight * .18;
    lenis ? lenis.scrollTo(top, { duration: 2.4, easing: t => 1 - Math.pow(1 - t, 4) }) : scrollTo({ top, behavior: RM ? 'auto' : 'smooth' });
  });
  const cueState = () => cue.classList.toggle('gone', scrollY > 40);
  addEventListener('scroll', cueState, { passive: true });
  cueState();

  // ---------- rows reveal as they scroll in ----------
  // A plain position check (no IntersectionObserver) plus a safety timer, so rows can never stay hidden.
  if (!RM) {
    root.classList.add('reveal');
    const items = rows.map(r => r.parentElement);
    const check = () => {
      let k = 0;
      const line = innerHeight * (FINE ? .92 : .96);
      items.forEach(li => {
        if (li.classList.contains('seen')) return;
        if (li.getBoundingClientRect().top < line) { li.style.setProperty('--r', k++); li.classList.add('seen'); }
      });
    };
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    check();
    setTimeout(() => items.forEach(li => li.classList.add('seen')), 4000);
  }

  // cmd/ctrl/shift-click or a middle click should open the real address in a new tab, as usual
  const newTab = e => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

  // ---------- rows ----------
  const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=';
  function scramble(el, text) {
    if (RM) return;
    let i = 0;
    clearInterval(el._s);
    el._s = setInterval(() => {
      el.textContent = [...text].map((c, k) => k < i || c === ' ' ? c : CH[Math.random() * CH.length | 0]).join('');
      i += .6;
      if (i > text.length) { el.textContent = text; clearInterval(el._s); }
    }, 30);
  }
  const card = $('#card'), cardCanvas = $('canvas', card);
  let cc = fit(cardCanvas);
  let cur = -1, dwell = 0;
  function enter(i) {
    if (cur === i) return;
    const first = cur < 0;
    cur = i;
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    rowsEl.classList.add('hov');
    $('#cn').textContent = P[i].n;
    $('#cs').textContent = P[i].label;
    card.classList.add('on');
    if (!first) { card.classList.remove('sw'); void card.offsetWidth; card.classList.add('sw'); }
    setHL(P[i].c);
    // only scramble once the cursor settles, so sweeping the list stays calm
    clearTimeout(dwell);
    dwell = setTimeout(() => scramble($('.t', rows[i]), P[i].n), 120);
  }
  function leave() {
    clearTimeout(dwell);
    if (cur < 0) return;
    cur = -1;
    rows.forEach(r => r.classList.remove('on'));
    rowsEl.classList.remove('hov');
    card.classList.remove('on');
    rest();
  }
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') enter(i); });
    r.addEventListener('focus', () => { if (r.matches(':focus-visible')) enter(i); });
    r.addEventListener('blur', leave);
    r.addEventListener('click', e => { if (newTab(e)) return; e.preventDefault(); open(i, true); });
  });
  rowsEl.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') leave(); });

  // ---------- next quest teaser ----------
  // Hovering "next quest" shows a blurred glimpse of that project; clicking opens it.
  const nextLink = $('#next');
  const teaseI = P.findIndex(p => p.k === nextLink.dataset.k);
  let teasing = false;
  function tease(on) {
    if (on === teasing || teaseI < 0) return;
    teasing = on;
    card.classList.toggle('tease', on);
    card.classList.toggle('on', on);
    if (on) { $('#cn').textContent = 'Next quest'; $('#cs').textContent = 'coming soon'; setHL(P[teaseI].c); }
    else rest();
  }
  nextLink.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') tease(true); });
  nextLink.addEventListener('pointerleave', () => tease(false));
  nextLink.addEventListener('click', e => { if (newTab(e)) return; e.preventDefault(); tease(false); if (teaseI >= 0) open(teaseI, true); });

  // ---------- project view ----------
  const ov = $('#ov'), main = $('main'), ovBody = $('.body', ov);
  let ovI = -1, ovc = null, lastFocus = null, pushed = false, swapT = 0, covered = false;

  function magnetic(el) {
    if (!FINE || RM) return;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  }
  document.querySelectorAll('[data-mag]').forEach(magnetic);

  function fill(i) {
    const p = P[i];
    ovI = i;
    ov.style.setProperty('--c', p.c);
    ov.dataset.k = p.k;
    $('#ovn').textContent = `${String(i + 1).padStart(2, '0')} / ${String(P.length).padStart(2, '0')} · ${p.g}`;
    $('#ovt').textContent = p.n;
    $('#ovd').textContent = p.d;
    const story = $('#ovs');
    story.replaceChildren();
    p.story.forEach((s, k) => {
      if (k) { const b = document.createElement('b'); b.textContent = '→'; b.style.setProperty('--k', k); story.append(b); }
      const sp = document.createElement('span'); sp.textContent = s; sp.style.setProperty('--k', k); story.append(sp);
    });
    const dl = $('#ovl');
    dl.replaceChildren();
    [['Status', statusText(p)], ['Year', p.y], ['Built with', p.stack]].forEach(([a, b]) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = a; dd.textContent = b; dl.append(dt, dd);
    });
    $('#ovsoon').hidden = p.status !== 'soon';
    const btns = $('#ovbtn');
    btns.replaceChildren();
    p.links.forEach(([label, url], k) => {
      const a = document.createElement('a');
      a.className = k ? 'btn' : 'btn solid';
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      const arr = document.createElement('span');
      arr.className = 'arr';
      arr.setAttribute('aria-hidden', 'true');
      arr.textContent = '↗';
      a.append(label + ' ', arr);
      magnetic(a);
      btns.append(a);
    });
    const next = document.createElement('button');
    next.type = 'button'; next.className = 'btn'; next.textContent = 'Next project →';
    next.onclick = () => swapTo((ovI + 1) % P.length);
    magnetic(next);
    btns.append(next);
    setHL(p.c);
    // replay the staggered entrance
    ovBody.classList.remove('enter'); void ovBody.offsetWidth; ovBody.classList.add('enter');
  }

  // Each project has its own address (/seedscape). Old #seedscape links still work.
  const pathOf = i => '/' + P[i].k;
  const routeIndex = () => {
    const slug = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '') || location.hash.slice(1);
    return P.findIndex(p => p.k === slug);
  };

  // Next project: slide the current one out, then bring the new one in.
  function swapTo(i) {
    history.replaceState(history.state, '', pathOf(i));
    if (RM) { fill(i); return; }
    clearTimeout(swapT);
    ovBody.classList.add('leaving');
    swapT = setTimeout(() => {
      ov.scrollTo({ top: 0 });
      ovBody.classList.remove('leaving');
      fill(i);
      $('#ovbtn .btn:last-child').focus({ preventScroll: true });
    }, 260);
  }

  function open(i, push) {
    if (push) { history.pushState({ ov: 1 }, '', pathOf(i)); pushed = true; }
    if (!ov.hidden && ov.classList.contains('on')) { swapTo(i); return; }
    fill(i);
    lastFocus = document.activeElement;
    leave();
    setHL(P[i].c);
    ov.classList.remove('out');
    ov.hidden = false;
    main.inert = true;
    lenis && lenis.stop();
    root.classList.add('locked');
    ov.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ov.classList.add('on');
      ovc = fit($('.vis canvas', ov));
      $('#ovx').focus({ preventScroll: true });
      setTimeout(() => { if (ov.classList.contains('on')) covered = true; }, RM ? 0 : 850);
    }));
  }

  function close(fromHistory) {
    if (ov.hidden || !ov.classList.contains('on')) return;
    clearTimeout(swapT);
    ovBody.classList.remove('leaving');
    covered = false;
    ov.classList.remove('on');
    ov.classList.add('out');
    main.inert = false;
    root.classList.remove('locked');
    lenis && lenis.start();
    rest();
    const done = () => { if (!ov.classList.contains('on')) { ov.hidden = true; ov.classList.remove('out'); ovc = null; } };
    RM ? done() : setTimeout(done, 900);
    if (!fromHistory) {
      if (pushed) history.back();
      else history.replaceState(null, '', '/');
    }
    pushed = false;
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  $('#ovx').addEventListener('click', () => close(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') close(false); });
  // (4) landing on a project address opens it without adding history, and closing returns to "/"
  const fromRoute = () => {
    const i = routeIndex();
    if (i >= 0) {
      if (location.hash) history.replaceState(null, '', pathOf(i));
      open(i, false);
    } else close(true);
  };
  addEventListener('popstate', fromRoute);
  fromRoute();

  // ---------- background + motion loop ----------
  const bg = $('#bg');
  let B = fit(bg);
  let rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      B = fit(bg); cc = fit(cardCanvas); bgDirty = true;
      if (ovc) ovc = fit($('.vis canvas', ov));
      if (root.classList.contains('ready')) lockWidths();
    }, 120);
  });

  // Only a real mouse takes over the spotlight; on touch screens it keeps drifting on its own.
  let mx = innerWidth * .6, my = innerHeight * .35, cx = mx, cy = my, kx = mx, ky = my, vx = 0, last = mx, moved = false;
  let bgDirty = true;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY; moved = true; bgDirty = true;
  }, { passive: true });

  // ---------- the scroll story ----------
  const lift = $('#lift'), quest = $('#quest'), nextEl = $('#next'), work = $('.work');
  // The list pins in the middle of the screen and the quest line moves one project at a time:
  // each project is a stop with about three quarters of a screen of scroll, and the page settles on the
  // nearest stop when you stop scrolling. Skipped when the list is too tall to fit.
  const railEnd = parseFloat(getComputedStyle(quest).getPropertyValue('--rail-end')) || 28;
  const items = rows.map(r => r.parentElement);
  // the height the layout was built for (see the resize handler below)
  let layoutW = innerWidth, layoutH = innerHeight;
  let pinned = false, pinTop = 0, pinExtra = 0, seg = 0, stops = [];
  const NUDGE_MAX = .08;
  let NUDGE = NUDGE_MAX; // see stopFor()
  // Measured once per layout (load, fonts, resize) so nothing is re-measured while animating.
  let docH = 0, railLen = 1, centers = [];
  function layoutPin() {
    work.classList.remove('pinned');
    const qh = quest.offsetHeight, vh = layoutH;
    railLen = Math.max(1, qh - railEnd);
    centers = items.map(li => li.offsetTop + li.offsetHeight / 2);
    pinned = qh < vh * .86;
    if (!pinned) { docH = document.documentElement.scrollHeight; return; }
    pinTop = Math.round((vh - qh) / 2);
    seg = Math.round(vh * .75);
    NUDGE = Math.min(NUDGE_MAX, 60 / seg);
    pinExtra = seg * P.length;
    // where the line stops: each checkpoint's centre, then the next-quest ring at the very end
    stops = centers.map(c => c / railLen);
    stops.push(1);
    work.style.setProperty('--pin-top', pinTop + 'px');
    // the extra pinTop at the end lets the last stop be reached before the page runs out
    work.style.setProperty('--pin-h', qh + pinExtra + pinTop + 'px');
    work.classList.add('pinned');
    docH = document.documentElement.scrollHeight;
  }
  const pinStart = () => work.getBoundingClientRect().top + scrollY - pinTop;
  const ease = f => f * f * f * (f * (f * 6 - 15) + 10);
  layoutPin();
  let liftP = -1, questP = -1, lastLit = -2, endLit = false, stepAt = -1, lastStep = -2;
  // (6) only re-measure when the scroll position or the page size actually changed
  let seenY = NaN, seenH = 0, seenDoc = 0;
  // Which stop a scroll position means. Moving about 8% of a step (one mouse-wheel notch) away from the project you
  // were resting on commits to the next one in that direction, like jaru.dev, so a gentle
  // scroll moves on instead of being pulled back.
  let anchor = 0;
  // one wheel notch is ~75px after Lenis' multiplier, so on tall screens 8% of a step can be more than a notch
  function stopFor(sPos) {
    const d = sPos - anchor;
    const i = d > NUDGE ? Math.ceil(sPos - NUDGE) : d < -NUDGE ? Math.floor(sPos + NUDGE) : anchor;
    return Math.min(P.length, Math.max(0, i));
  }
  function story() {
    const vh = innerHeight, doc = docH;
    if (scrollY === seenY && vh === seenH && doc === seenDoc) return;
    seenY = scrollY; seenH = vh; seenDoc = doc;
    // 1. the title lifts, shrinks a touch and dissolves as you leave the first screen
    if (!RM) {
      const p = Math.min(1, Math.max(0, scrollY / (vh * .95)));
      if (Math.abs(p - liftP) > .001) {
        liftP = p;
        const e = p * p * (3 - 2 * p);
        lift.style.transform = `translateY(${(-e * vh * .12).toFixed(1)}px) scale(${(1 - e * .07).toFixed(4)})`;
        lift.style.opacity = (1 - e).toFixed(3);
        // blur is costly on phones; there the title only fades and lifts
        if (FINE) lift.style.filter = e > .01 ? `blur(${(e * 6).toFixed(2)}px)` : '';
      }
    }
    // 2. scrolling picks where the quest line should be; questFrame() glides it there
    const qr = quest.getBoundingClientRect();
    if (pinned) {
      // Like jaru.dev: scroll only chooses the stop (0 = first project ... P.length = next quest),
      // and the line glides to it on its own, easing out as it arrives.
      const sPos = Math.min(P.length, Math.max(0, (scrollY - pinStart()) / seg));
      // resting on a stop (after a settle or a jump) makes it the new anchor
      if (Math.abs(sPos - Math.round(sPos)) < .01) anchor = Math.round(sPos);
      const idx = stopFor(sPos);
      if (scrollY < pinStart()) {
        // from the moment the list slides into view, the line grows from the top toward the first checkpoint
        const pre = Math.min(1, Math.max(0, (scrollY - pinStart() + vh * .8) / (vh * .8)));
        qTarget = stops[0] * ease(pre);
        mode = FOLLOW;
      } else {
        const t2 = stops[idx];
        if (t2 !== qTarget || mode !== STEP_MODE) { qFrom = qShown; qTarget = t2; qT = 0; }
        mode = STEP_MODE;
      }
      // before the list pins, the first project comes into focus the moment its checkpoint lights
      stepAt = scrollY >= pinStart() - 2 ? idx : lastLit >= 0 ? 0 : -1;
    } else {
      const start = qr.top + scrollY - vh * .62;
      const endY = Math.max(start + 1, doc - vh);
      qTarget = Math.min(1, Math.max(0, (scrollY - start) / (endY - start)));
      mode = FOLLOW;
      stepAt = -1; // (4) no dimming when the list isn't pinned
    }
    // one project at a time: the current stop is bright, the rest dim
    applyStep();
  }

  // One project in focus at a time. Reaching the last checkpoint brightens the list top to bottom.
  function applyStep() {
    if (stepAt !== lastStep) {
      lastStep = stepAt;
      rowsEl.classList.toggle('step', pinned && stepAt >= 0 && stepAt < P.length);
      rowsEl.classList.toggle('done', pinned && stepAt === P.length);
      items.forEach((li, i) => li.classList.toggle('cur', i === stepAt));
      // arriving at a project by scrolling plays the same name effect as hovering it
      if (stepAt >= 0 && stepAt < P.length && cur < 0) {
        clearTimeout(dwell);
        const i = stepAt;
        dwell = setTimeout(() => { if (lastStep === i && cur < 0) scramble($('.t', rows[i]), P[i].n); }, 120);
      }
    }
  }

  // 3. the line glides toward its target; checkpoints light as it passes them
  // Steps use a fixed 0.75s ease-out, so the line lands exactly on the checkpoint and slows as it arrives.
  // FOLLOW tracks the scroll closely; STEP_MODE is the timed glide between projects.
  const FOLLOW = 'follow', STEP_MODE = 'step';
  let qShown = 0, qTarget = 0, mode = FOLLOW, qFrom = 0, qT = 1;
  // a gentle ease-in-out so each step starts softly and lands softly
  const STEP = 1.15, easeOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function questFrame(dt) {
    let qp;
    if (RM) qp = qTarget;
    else if (mode === STEP_MODE) { qT = Math.min(1, qT + dt / STEP); qp = qFrom + (qTarget - qFrom) * easeOut(qT); }
    else qp = damp(qShown, qTarget, FINE ? 8 : 5, dt);
    if (Math.abs(qp - qShown) < .00005 && questP >= 0) return;
    qShown = Math.abs(qp - qTarget) < .0002 ? qTarget : qp;
    if (Math.abs(qShown - questP) > .0002 || qShown === qTarget) { questP = qShown; quest.style.setProperty('--p', qShown.toFixed(4)); }
    const reach = qShown * railLen;
    let lit = -1;
    items.forEach((li, i) => {
      // cached layout positions, not on-screen ones, so the rise-in animation can't delay a checkpoint
      const on = reach >= centers[i] - 1;
      if (on) lit = i;
      if (on !== li.classList.contains('lit')) li.classList.toggle('lit', on);
    });
    if (lit !== lastLit) {
      lastLit = lit;
      storyC = lit >= 0 ? P[lit].c : DEFAULT_HL;
      if (cur < 0 && !teasing && ov.hidden) rest();
      if (pinned && scrollY < pinStart() - 2) { stepAt = lit >= 0 ? 0 : -1; applyStep(); }
    }
    // 4. the line ends at an open checkpoint: the next quest
    const end = qShown > .995;
    if (end !== endLit) { endLit = end; nextEl.classList.toggle('lit', end); }
  }

  addEventListener('scroll', story, { passive: true });
  // Phone address bars change the height a little while scrolling; re-laying out then would move
  // the stops under your finger. Only a width change or a big height change (rotation, window resize) counts.
  addEventListener('resize', () => {
    if (innerWidth === layoutW && Math.abs(innerHeight - layoutH) < 160) return;
    layoutW = innerWidth; layoutH = innerHeight;
    layoutPin(); seenY = NaN; story(); questP = -1; questFrame(1);
  });

  let settleT = 0, touching = false, dragging = false, keyTo = -1, keyAt = 0;
  addEventListener('touchstart', () => { touching = true; clearTimeout(settleT); }, { passive: true });
  const touchDone = () => { touching = false; queueSettle(); };
  addEventListener('touchend', touchDone, { passive: true });
  addEventListener('touchcancel', touchDone, { passive: true });
  // a press on the scrollbar (outside the page's width) means the user is dragging it
  addEventListener('pointerdown', e => { if (e.clientX >= document.documentElement.clientWidth) { dragging = true; clearTimeout(settleT); } });
  addEventListener('pointerup', () => { if (dragging) { dragging = false; queueSettle(); } });
  const glideTo = y => lenis ? lenis.scrollTo(y, { duration: 1, easing: t => 1 - Math.pow(1 - t, 4) }) : scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
  function settle() {
    if (!pinned || touching || dragging || !ov.hidden) return;
    if (lenis && Math.abs(lenis.velocity) > .15) { queueSettle(); return; }
    const start = pinStart(), sPos = (scrollY - start) / seg;
    if (sPos < -.02 || sPos > P.length + .02) return;
    const target = start + stopFor(Math.min(P.length, Math.max(0, sPos))) * seg;
    if (Math.abs(target - scrollY) < 2) return;
    glideTo(target);
  }
  // arrow keys, Page Up/Down and Space move exactly one project at a time while the list is pinned
  addEventListener('keydown', e => {
    if (!pinned || !ov.hidden || e.altKey || e.metaKey || e.ctrlKey) return;
    const down = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey);
    const up = e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey);
    if (!down && !up) return;
    // Space presses buttons and types in fields; everywhere else (links included) it scrolls
    if (e.key === ' ' && e.target.closest && e.target.closest('button, input, textarea, select, [contenteditable]')) return;
    const start = pinStart(), sPos = (scrollY - start) / seg;
    if (sPos < -.02 || sPos > P.length + .02) return;
    // quick repeated presses queue up: count from where the last press was heading
    const heading = performance.now() - keyAt < 900 && keyTo >= 0;
    const here = heading ? keyTo : Math.round(Math.min(P.length, Math.max(0, sPos)));
    const to = here + (down ? 1 : -1);
    if (to < 0 || to > P.length) return; // past either end, scroll normally
    e.preventDefault();
    // anchor on the stop we're leaving, so the line keeps heading forward during the glide
    anchor = Math.min(P.length, Math.max(0, down ? Math.floor(sPos + .02) : Math.ceil(sPos - .02)));
    keyTo = to; keyAt = performance.now();
    glideTo(start + to * seg);
  });
  function queueSettle() { clearTimeout(settleT); settleT = setTimeout(settle, 180); }
  addEventListener('scroll', () => { if (!touching) queueSettle(); }, { passive: true });
  document.fonts.ready.then(() => { layoutPin(); seenY = NaN; story(); questP = -1; });
  story();

  const t0 = performance.now();
  let prev = t0, fade = 0;
  function frame(now) {
    const dt = Math.min(.05, (now - prev) / 1000);
    prev = now;
    const t = RM ? 2 : (now - t0) / 1000;

    if (!moved && !RM) { mx = innerWidth * (.55 + .3 * Math.sin(t * .35)); my = innerHeight * (.4 + .2 * Math.sin(t * .5)); }
    cx = damp(cx, mx, 5, dt); cy = damp(cy, my, 5, dt);
    kx = damp(kx, mx, 9, dt); ky = damp(ky, my, 9, dt);
    vx = damp(vx, mx - last, 10, dt); last = mx;
    for (let i = 0; i < 3; i++) col[i] = damp(col[i], target[i], 4, dt);
    fade = RM ? 1 : Math.min(1, fade + dt / 1.4);

    if (lenis) lenis.raf(now);

    // headline letters lean toward the cursor (or a slow wave on touch screens): read every box first, then write
    if (!RM && root.classList.contains('ready') && liftP < .98 && split.length) {
      const boxes = split.map(s => s.el.getBoundingClientRect());
      const tb = boxes[0], te = boxes[boxes.length - 1];
      const ax = FINE ? mx : tb.left + (te.right - tb.left) * (.5 + .5 * Math.sin(t * .45));
      const ay = FINE ? my : null;
      const reach = FINE ? 380 : innerWidth * .28, amp = FINE ? 1 : .55;
      split.forEach((s, i) => {
        const r = boxes[i];
        const d = ay === null ? Math.abs(ax - (r.left + r.width / 2)) : Math.hypot(ax - (r.left + r.width / 2), ay - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / reach);
        const e = k * k * (3 - 2 * k) * amp;
        const w2 = damp(s.w, 500 + 300 * e, 7, dt);
        const y2 = damp(s.y, -e * (s.small ? .22 : .06) * r.height, 7, dt);
        if (Math.abs(w2 - s.w) > .05) { s.w = w2; s.g.style.setProperty('--w', w2.toFixed(1)); }
        if (Math.abs(y2 - s.y) > .02) { s.y = y2; s.g.style.translate = `0 ${y2.toFixed(2)}px`; }
        if (s.small) {
          const o2 = damp(s.o, .55 + .45 * e, 7, dt);
          if (Math.abs(o2 - s.o) > .004) { s.o = o2; s.g.style.opacity = o2.toFixed(3); }
        }
      });
    }

    story();
    questFrame(dt);

    const shown = cur >= 0 ? cur : teasing ? teaseI : -1;
    if (shown >= 0) {
      card.style.transform = `translate(${Math.min(innerWidth - 316, kx + 28)}px,${Math.max(16, ky - 250)}px) rotate(${Math.max(-10, Math.min(10, vx * .5))}deg)`;
    }

    // (5) dot grid with a spotlight: paused while a project covers it, and only redrawn on change under reduced motion
    const colMoving = Math.abs(col[0] - target[0]) + Math.abs(col[1] - target[1]) + Math.abs(col[2] - target[2]) > .5;
    const spotMoving = Math.abs(cx - mx) + Math.abs(cy - my) > .5;
    if (!covered && (!RM || bgDirty || colMoving || spotMoving)) {
      bgDirty = false;
      const { x, w, h } = B, rgb = col.map(Math.round).join(',');
      x.globalAlpha = 1; x.fillStyle = '#09090a'; x.fillRect(0, 0, w, h);
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(320, w * .3));
      g.addColorStop(0, `rgba(${rgb},${.07 * fade})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      const S = 34, R = 220;
      x.fillStyle = `rgb(${rgb})`;
      for (let yy = S / 2; yy < h; yy += S) {
        for (let xx = S / 2; xx < w; xx += S) {
          const dx = xx - cx, dy = yy - cy, d = Math.hypot(dx, dy);
          const k = Math.max(0, 1 - d / R), kk = k * k, push = kk * 6;
          const px = xx + (d ? dx / d * push : 0), py = yy + (d ? dy / d * push : 0);
          x.globalAlpha = ((.05 + .05 * noise(xx * .01 + t * .2, yy * .01)) * .7 + kk * .55) * fade;
          const r = 1 + kk * 1.2;
          x.fillRect(px - r / 2, py - r / 2, r, r);
        }
      }
    }

    if (shown >= 0) paint(cc, P[shown].k, t, P[shown].c);
    if (ovc) paint(ovc, P[ovI].k, t, P[ovI].c);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
