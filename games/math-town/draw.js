// Pictures for Math Town, all drawn as SVG: fraction bars, number line, charts, lines and angles, flat shapes and solids.
(function (root) {
  const KK = (root.KK = root.KK || {});
  const INK = '#2b2a33', BLUE = '#2f6fd1', TEAL = '#0e7c86', ORANGE = '#f28c28', RED = '#e5534b', PALE = '#fdf6e8', GRID = '#e2d6c2';
  KK.mtDraw = ({ h, svg, pick, fmt }) => {
    const pic = (w, ht, label, kids, cls = '') => svg('svg', { viewBox: `0 0 ${w} ${ht}`, class: 'pic2 ' + cls, role: 'img', 'aria-label': label }, kids.flat(2));
    const line = (x1, y1, x2, y2, stroke = INK, width = 2, extra = {}) => svg('line', Object.assign({ x1, y1, x2, y2, stroke, 'stroke-width': width, 'stroke-linecap': 'round' }, extra));
    const text = (x, y, s, size = 13, extra = {}) => svg('text', Object.assign({ x, y, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 700, fill: INK }, extra), s);
    const poly = (pts, extra = {}) => svg('polygon', Object.assign({ points: pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' '), fill: '#dff1f2', stroke: TEAL, 'stroke-width': 3, 'stroke-linejoin': 'round' }, extra));
    const rad = (a) => a * Math.PI / 180;
    const on = (x, y, a, r) => [x + r * Math.cos(rad(a)), y - r * Math.sin(rad(a))]; // angles turn anticlockwise from the right
    // arc from angle a to b (anticlockwise)
    const arc = (x, y, a, b, r, stroke, fill = 'none') => { const [p, q] = on(x, y, a, r), [s, t] = on(x, y, b, r); return svg('path', { d: `M${fill === 'none' ? '' : `${x},${y} L`}${p},${q} A${r},${r} 0 ${b - a > 180 ? 1 : 0} 0 ${s},${t}${fill === 'none' ? '' : ' Z'}`, fill, stroke, 'stroke-width': 3 }); };

    // Whole bars cut into d slices, n of them filled.
    function bars(n, d, color, label) {
      const wholes = Math.max(1, Math.ceil(n / d)), W = 300 / Math.max(wholes, 1) - 6;
      const kids = [];
      for (let w = 0; w < wholes; w++) for (let i = 0; i < d; i++) kids.push(svg('rect', { x: 2 + w * (W + 6) + i * W / d, y: 2, width: W / d, height: 32, fill: w * d + i < n ? color : '#fff', stroke: INK, 'stroke-width': d > 20 || wholes > 3 ? 0.6 : 1.2 }));
      return pic(304, 36, label, kids, 'fbar');
    }
    // An area cut b ways across and a ways down; the double shading is the product.
    const area = ([an, ad], [bn, bd]) => pic(220, 160, `${an}/${ad} × ${bn}/${bd}`, Array.from({ length: ad * bd }, (_, k) => {
      const r = Math.floor(k / bd), c = k % bd, x = c < bn, y = r < an;
      return svg('rect', { x: 10 + c * 200 / bd, y: 5 + r * 150 / ad, width: 200 / bd, height: 150 / ad, fill: x && y ? TEAL : x ? '#cfe9c6' : y ? '#e9f3fb' : '#fff', stroke: INK, 'stroke-width': 1 });
    }));

    function road(T, show) {
      const v = T.knobs[0].val, X = (x) => 24 + 292 * (x - T.lo) / (T.hi - T.lo), n = T.mode === 'frac' ? 10 : (T.hi - T.lo) / T.knobs[0].steps[0], u = (T.hi - T.lo) / n;
      const kids = [line(16, 70, 324, 70, '#6b6676', 12), line(16, 70, 324, 70, '#fff', 2, { 'stroke-dasharray': '10 8' })];
      for (let i = 0; i <= n; i++) {
        kids.push(line(X(T.lo + i * u), 78, X(T.lo + i * u), 88));
        if (T.mode !== 'frac' || i % 5 === 0) kids.push(text(X(T.lo + i * u), 104, KK.content.mathTown.f.dec(T.lo + i * u), 12));
      }
      if (T.mode === 'round' && show) kids.push(line(X(T.x), 30, X(T.x), 70, RED, 2), text(X(T.x), 26, '🏠', 20));
      kids.push(text(X(v), 66, '🛵', 28));
      return pic(340, 112, `${v / 1000}`, kids);
    }

    // Line graph or bars that compare two groups. The first row is squeezed when the axis is broken.
    const COLORS = [TEAL, ORANGE];
    function chart(T, D, graph) {
      const W = 340, x0 = 44, yb = 206, broken = T.base > 0, rows = T.top + (broken ? 1 : 0), dy = 190 / rows, n = T.items.length, dx = (W - x0) / n;
      const Y = (k) => yb - (k + (broken ? 1 : 0)) * dy, X = (i) => x0 + (i + 0.5) * dx;
      const kids = [];
      for (let k = 0; k <= T.top; k++) { kids.push(line(x0, Y(k), W, Y(k), GRID, 1)); if (rows < 9 || k % 2 === 0) kids.push(text(x0 - 5, Y(k) + 4, fmt.int(T.base + k * T.scale), 11, { 'text-anchor': 'end' })); }
      if (broken) kids.push(text(x0 - 5, yb + 4, '0', 11, { 'text-anchor': 'end' }));
      if (graph) {
        const p = T.pts[0].map((k, i) => [X(i), Y(k)]);
        kids.push(svg('polyline', { points: p.map((q) => q.join(',')).join(' '), fill: 'none', stroke: TEAL, 'stroke-width': 3 }), p.map(([x, y]) => svg('circle', { cx: x, cy: y, r: 6, fill: ORANGE, stroke: '#fff', 'stroke-width': 2 })));
      } else {
        const w = Math.min(34, dx * 0.36);
        T.pts.forEach((s, g) => s.forEach((k, i) => kids.push(svg('rect', { x: X(i) + (g - 1) * w, y: Y(k), width: w, height: yb - Y(k), fill: COLORS[g], stroke: '#fff', 'stroke-width': 1 }))));
      }
      if (broken) { // the break mark, on the axis and across the bars
        kids.push(line(x0, yb, x0, yb - dy, '#fff', 4));
        const z = (x, w) => svg('polyline', { points: `${x},${yb - dy * 0.35} ${x + w / 4},${yb - dy * 0.65} ${x + w * 3 / 4},${yb - dy * 0.35} ${x + w},${yb - dy * 0.65}`, fill: 'none', stroke: RED, 'stroke-width': 2 });
        kids.push(z(x0 - 7, 14));
        if (!graph) for (let i = 0; i < n; i++) kids.push(z(X(i) - 36, 72));
        kids.push(line(x0, Y(0), x0, Y(T.top)));
      } else kids.push(line(x0, yb, x0, Y(T.top)));
      kids.push(line(x0, yb, W, yb), T.items.map((it, i) => text(X(i), yb + 17, pick(D.items[it]), 12)));
      return h('div', {}, pic(W, 228, pick(D), kids, 'plot'),
        D.groups ? h('div', { class: 'legend' }, D.groups.map((g, i) => h('span', {}, h('i', { style: `background:${COLORS[i]}` }), pick(g)))) : null);
    }

    // Percentage tiles
    const tiles = (v) => pic(210, 210, v + '%', Array.from({ length: 100 }, (_, i) => svg('rect', { x: 5 + (i % 10) * 20, y: 185 - Math.floor(i / 10) * 20, width: 20, height: 20, fill: i < v ? BLUE : '#fff', stroke: '#9aa9b4', 'stroke-width': 1 })), 'square');
    // One bar for 100 %, part of it coloured
    const whole = (pct, a, b, minus) => pic(320, 74, `${pct}%`, [svg('rect', { x: 10, y: 24, width: 300, height: 26, fill: '#dff1f2', stroke: TEAL, 'stroke-width': 2 }),
      svg('rect', { x: minus ? 310 - 3 * pct : 10, y: 24, width: 3 * pct, height: 26, fill: ORANGE }), text(minus ? Math.min(310 - 1.5 * pct, 280) : Math.max(10 + 1.5 * pct, 40), 16, b), text(160, 68, a)]);

    // Two lines cut by a transversal at P (upper) and Q (lower). theta = angle at Q's inner right side; tilt turns the lower line.
    function crossing(theta, { tilt = 0, marks = [], names = null, size = {} } = {}) {
      const dx = 100 / Math.tan(rad(theta)), P = [160 + dx / 2, 62], Q = [160 - dx / 2, 162];
      const kids = [line(20, 62, 300, 62, INK, 4)];
      const [a, b] = [0, 180].map((d) => on(...Q, d + tilt, Math.min(140, 56 / Math.abs(Math.sin(rad(tilt || 1))))));
      kids.push(line(...a, ...b, INK, 4), line(...on(...P, theta, 52), ...on(...Q, theta + 180, 52), '#8a6d4f', 4));
      // middle direction of each angle
      const mid = { pl: [P, 180, 180 + theta], pr: [P, 180 + theta, 360], pq: [P, 0, theta], po: [P, theta, 180], qr: [Q, tilt, theta], ql: [Q, theta, 180 + tilt], qo: [Q, 180 + tilt, 180 + theta], qq: [Q, 180 + theta, 360 + tilt] };
      for (const [place, color] of marks) { const [c, s, e] = mid[place]; kids.push(arc(...c, s, e, 26, color)); if (size[place]) { const [x, y] = on(...c, (s + e) / 2, 46); kids.push(text(x, y + 5, size[place], 15, { fill: color })); } }
      if (names) for (const [place, n] of Object.entries(names)) { const [c, s, e] = mid[place], [x, y] = on(...c, (s + e) / 2, marks.some((m) => m[0] === place) ? 42 : 31); kids.push(text(x, y + 5, n, 16, { fill: marks.some((m) => m[0] === place) ? RED : INK })); }
      return pic(320, 224, 'transversal', kids);
    }
    function gap(T) {
      const [l, r] = T.knobs.map((k) => k.val), s = 15, post = (x, v) => [line(x, 190, x, 190 - v * s, '#9aa9b4', 2, { 'stroke-dasharray': '5 5' }), text(x + (x < 160 ? -22 : 22), 192 - v * s / 2, String(v), 15, { fill: BLUE })];
      return pic(320, 210, `${l} ${r}`, [svg('g', { transform: 'rotate(-5 160 110)' }, line(20, 190, 300, 190, INK, 5), post(60, l), post(260, r), svg('path', { d: 'M60,180 h10 v10 M260,180 h-10 v10', fill: 'none', stroke: RED, 'stroke-width': 2 }),
        line(20, 190 - (l - (r - l) / 5) * s, 300, 190 - (r + (r - l) / 5) * s, BLUE, 5))]);
    }

    const QUADS = { square: [[30, 10], [90, 10], [90, 70], [30, 70]], rectangle: [[12, 18], [108, 18], [108, 64], [12, 64]], rhombus: [[60, 6], [104, 40], [60, 74], [16, 40]], parallelogram: [[34, 16], [114, 16], [86, 66], [6, 66]], trapezoid: [[30, 14], [74, 14], [112, 68], [8, 68]], kite: [[60, 4], [88, 28], [60, 76], [32, 28]] };
    const quad = (id, diagonals) => pic(120, 80, id, [poly(QUADS[id]), diagonals ? [line(...QUADS[id][0], ...QUADS[id][2], RED, 2), line(...QUADS[id][1], ...QUADS[id][3], RED, 2)] : null], 'small');
    function construct(T) {
      const [p, q, a] = T.knobs.map((k) => k.val), s = 15, kids = [];
      if (T.mode === 'sides') {
        const lean = q * s * Math.cos(rad(a)), x = 160 - (p * s + lean) / 2, y = 175, up = q * s * Math.sin(rad(a));
        kids.push(poly([[x, y], [x + p * s, y], [x + p * s + lean, y - up], [x + lean, y - up]]), arc(x, y, 0, a, 18, RED), text(x + p * s / 2, y + 18, `${p}`), text(x + lean / 2 - 14, y - up / 2, `${q}`), text(...on(x, y, a / 2, 36), a + '°', 12, { fill: RED }));
      } else {
        const c = [160, 100], [A, B] = [on(...c, 0, p * s / 2), on(...c, 180, p * s / 2)], [D, E] = [on(...c, a, q * s / 2), on(...c, a + 180, q * s / 2)];
        kids.push(poly([A, D, B, E]), line(...A, ...B, BLUE, 3), line(...D, ...E, ORANGE, 3), arc(...c, 0, a, 16, RED), text(...on(...c, a / 2, 32), a + '°', 12, { fill: RED }));
      }
      return pic(320, 200, `${p}, ${q}, ${a}°`, kids);
    }
    function plot(T) {
      const { b, h: H, s } = T, b2 = T.mode === 'poly' ? T.b2 : 0, lean = Math.sqrt(s * s - H * H), k = Math.min(270 / (b + b2 + lean), 130 / H), x = (320 - (b + b2 + lean) * k) / 2, y = 160, kids = [];
      const base = x + b2 * k, L = lean * k, U = H * k, t2 = (n) => `${n}`;
      if (b2) kids.push(poly([[x, y], [base, y], [base, y - U], [x, y - U]], { fill: '#fde9cf' }), text(x + b2 * k / 2, y + 18, t2(b2)));
      kids.push(b2 ? poly([[base, y], [base + b * k, y], [base + b * k + L, y - U], [base + L, y - U]]) : poly([[x, y], [x + b * k, y], [x + b * k + L, y - U], [x + L, y - U]]));
      kids.push(text(base + b * k / 2, y + 18, t2(b)));
      if (T.mode !== 'perim') { const hx = base + L; kids.push(line(hx, y, hx, y - U, RED, 2, { 'stroke-dasharray': '5 5' }), text(hx + 12, y - U / 2 + 5, T.mode === 'height' ? '?' : t2(H), 14, { fill: RED })); }
      if (['perim'].includes(T.mode)) kids.push(text(x + b * k + L / 2 + 16, y - U / 2 + 5, t2(s)));
      return pic(320, 186, 'plot', kids);
    }

    // A box seen from the front; units > 0 draws unit cubes.
    function box(l, w, H, { labels = null, cubes = false, fill = '#dff1f2', water = 0 } = {}) {
      const c = 0.45, k = Math.min(210 / (l + w * c), 150 / (Math.max(H, 0.4) + w * c)), D = w * c * k, W = l * k, U = H * k, x = (320 - W - D) / 2, y = 180, kids = [];
      const side = (a, b) => [a, b];
      kids.push(poly([side(x, y), side(x + W, y), side(x + W, y - U), side(x, y - U)], { fill }), poly([side(x, y - U), side(x + W, y - U), side(x + W + D, y - U - D), side(x + D, y - U - D)], { fill: '#f3fbfb' }), poly([side(x + W, y), side(x + W + D, y - D), side(x + W + D, y - U - D), side(x + W, y - U)], { fill: '#bfe0e2' }));
      if (water) kids.push(svg('rect', { x, y: y - U * water, width: W, height: U * water, fill: BLUE, 'fill-opacity': 0.45 }));
      if (cubes) {
        for (let i = 1; i < l; i++) kids.push(line(x + i * k, y, x + i * k, y - U, TEAL, 1), line(x + i * k, y - U, x + i * k + D, y - U - D, TEAL, 1));
        for (let j = 1; j < H; j++) kids.push(line(x, y - j * k, x + W, y - j * k, TEAL, 1), line(x + W, y - j * k, x + W + D, y - j * k - D, TEAL, 1));
        for (let m = 1; m < w; m++) { const e = m * D / w; kids.push(line(x + e, y - U - e, x + W + e, y - U - e, TEAL, 1), line(x + W + e, y - e, x + W + e, y - U - e, TEAL, 1)); }
      }
      if (labels) kids.push(text(x + W / 2, y + 17, labels[0]), text(x + W + D / 2 + 6, y - D / 2 + 14, labels[1], 13, { 'text-anchor': 'start' }), text(x - 6, y - U / 2 + 5, labels[2], 13, { 'text-anchor': 'end' }));
      return pic(320, 202, `${l} × ${w} × ${H}`, kids);
    }
    function solid(id) {
      const kids = [], ring = (n, y, turn = 90) => Array.from({ length: n }, (_, i) => { const a = rad(turn + 360 * i / n); return [60 + 38 * Math.cos(a), y + 13 * Math.sin(a)]; });
      const e = (a, b, hide) => kids.push(line(...a, ...b, TEAL, hide ? 1.2 : 2.5, hide ? { 'stroke-dasharray': '4 4' } : {}));
      const n = { prism3: 3, prism5: 5, prism6: 6, pyramid3: 3, pyramid4: 4 }[id];
      const back = (v, base) => v[1] < 76 && base.some((u) => u[0] < v[0] - 1) && base.some((u) => u[0] > v[0] + 1); // a lower corner hidden behind the solid
      if (id === 'cube' || id === 'cuboid') {
        const [w, H, d] = id === 'cube' ? [44, 44, 18] : [62, 32, 18], x = (120 - w - d) / 2, y = 84;
        kids.push(poly([[x, y], [x + w, y], [x + w, y - H], [x, y - H]]), poly([[x, y - H], [x + w, y - H], [x + w + d, y - H - d], [x + d, y - H - d]], { fill: '#f3fbfb' }), poly([[x + w, y], [x + w + d, y - d], [x + w + d, y - H - d], [x + w, y - H]], { fill: '#bfe0e2' }));
      } else if (id.startsWith('prism')) {
        const turn = n === 6 ? 0 : 90, a = ring(n, 24, turn), b = ring(n, 78, turn);
        kids.push(poly(a));
        b.forEach((v, i) => { const u = b[(i + 1) % n]; e(v, u, (v[1] + u[1]) / 2 < 77); e(a[i], v, back(v, b)); });
      } else if (id.startsWith('pyramid')) {
        const b = ring(n, 78, n === 4 ? 60 : 70), t = [60, 12];
        b.forEach((v, i) => { const u = b[(i + 1) % n]; e(v, u, (v[1] + u[1]) / 2 < 77); e(t, v, back(v, b)); });
      } else {
        const o = { fill: '#dff1f2', stroke: TEAL, 'stroke-width': 2.5 };
        if (id === 'sphere') kids.push(svg('circle', Object.assign({ cx: 60, cy: 50, r: 36 }, o)), svg('ellipse', { cx: 60, cy: 50, rx: 36, ry: 10, fill: 'none', stroke: TEAL, 'stroke-dasharray': '4 4' }));
        if (id === 'cylinder') kids.push(svg('path', Object.assign({ d: 'M26,24 V76 A34,11 0 0 0 94,76 V24' }, o)), svg('ellipse', Object.assign({ cx: 60, cy: 24, rx: 34, ry: 11 }, o)));
        if (id === 'cone') kids.push(svg('path', Object.assign({ d: 'M60,10 L26,76 A34,11 0 0 0 94,76 Z' }, o)));
      }
      return pic(120, 98, id, kids, 'small');
    }
    // Ribbon cut into k equal pieces, or k ribbons in a row
    const ribbon = (k, label, one) => pic(320, 64, label, [Array.from({ length: Math.min(k, 25) }, (_, i) => { const w = 300 / Math.min(k, 25); return svg('rect', { x: 10 + i * w, y: 8, width: w - (k > 15 ? 1 : 3), height: 24, rx: 4, fill: i % 2 ? '#f6a5c0' : '#e8749b' }); }), text(160, 54, label), one]);
    const cloth = (a, b) => pic(320, 150, `${a} × ${b}`, [svg('rect', { x: 50, y: 12, width: 220, height: 104, fill: '#f6d5e2', stroke: '#e8749b', 'stroke-width': 3 }), text(160, 136, b), text(26, 70, a)]);
    return { bars, area, road, chart, tiles, whole, crossing, gap, quad, construct, plot, box, solid, ribbon, cloth, COLORS, TEAL, ORANGE, BLUE, RED };
  };
})(typeof window !== 'undefined' ? window : globalThis);
