// Chapters 6 and 7. cross: angles made by a transversal. rail: make a line parallel to another.
// quad: find quadrilaterals by a property. build: construct one. land: perimeter and area.
// Angle places around the crossings: P is on the upper line and Q on the lower one; pl, pr, ql, qr are the inner angles
// (left, right) and po, pq, qo, qq the outer ones. pl and qr both equal T.theta.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtStations = KK.mtStations || {};
  const PLACES = ['pl', 'pr', 'ql', 'qr', 'po', 'pq', 'qo', 'qq'];
  const ALT = { pl: 'qr', qr: 'pl', pr: 'ql', ql: 'pr' };
  const INNER = { pl: 'ql', ql: 'pl', pr: 'qr', qr: 'pr' };

  KK.mtStations.cross = (C, L) => {
    const parallel = (p) => (p.rel === 'alt' ? p.a === p.b : p.a + p.b === 180);
    const size = (T, place) => (['pl', 'qr'].includes(place) ? T.theta : 180 - T.theta);
    // a pair of inner angles that does or does not make the lines parallel
    function pair(t, cfg, yes) {
      const u = cfg.unit, rel = t.pick(['alt', 'inner']);
      let a; do a = t.int(Math.ceil(40 / u), Math.floor(140 / u)) * u; while (a === 90);
      const right = rel === 'alt' ? a : 180 - a, slip = rel === 'alt' ? 180 - a : a; // the usual mistake: the rule of the other pair
      const b = yes ? right : t.pick([slip, right + 2 * u, right - 2 * u].filter((x) => x !== right));
      return { rel, a, b };
    }
    return {
      parallel, size, pair, ALT, INNER,
      gen(t, cfg) {
        const mode = t.pick(cfg.modes);
        if (mode === 'sort') {
          const items = [], pairs = {}, want = {}, yes = t.shuffle([true, false, ...Array.from({ length: cfg.n - 2 }, () => t.chance(0.5))]);
          for (let i = 0; i < cfg.n; i++) {
            let p; do p = pair(t, cfg, yes[i]); while (Object.values(pairs).some((x) => x.a === p.a && x.rel === p.rel));
            const id = 'k' + i; items.push(id); pairs[id] = p; want[id] = yes[i] ? 'yes' : 'no';
          }
          return Object.assign({ mode, pairs }, L.sort.start(items, ['yes', 'no'], want));
        }
        const names = t.shuffle([1, 2, 3, 4, 5, 6, 7, 8]), name = {};
        PLACES.forEach((p, i) => { name[p] = names[i]; });
        const rel = t.pick(['alt', 'inner']), from = t.pick(['pl', 'pr', 'ql', 'qr']), to = (rel === 'alt' ? ALT : INNER)[from];
        let theta; do theta = t.int(Math.ceil(45 / cfg.unit), Math.floor(135 / cfg.unit)) * cfg.unit; while (theta === 90);
        const o = { mode, rel, from, to, name, theta };
        return mode === 'pair' ? Object.assign(o, { tap: null }) : L.num.start({ a: size(o, to) * 1000 }, Object.assign(o, { dot: false }));
      },
      actions(T) {
        if (T.mode === 'pair') return PLACES.filter((p) => p !== T.from).map((p) => 't:' + T.name[p]).concat(T.tap === null ? [] : 'submit');
        return T.mode === 'sort' ? L.sort.actions(T) : L.num.actions(T);
      },
      apply(T, id) { if (T.mode === 'pair') T.tap = Number(id.slice(2)); else if (T.mode === 'sort') L.sort.apply(T, id); },
      check(T) {
        if (T.mode !== 'pair') return T.mode === 'sort' ? L.sort.check(T) : L.num.check(T);
        return T.tap === T.name[T.to] ? { ok: true } : { ok: false, key: 'bad.mt-angle-' + T.rel };
      },
      reveal(T) { if (T.mode === 'pair') T.tap = T.name[T.to]; else (T.mode === 'sort' ? L.sort : L.num).reveal(T); },
      solve(T) { return T.mode === 'pair' ? ['t:' + T.name[T.to], 'submit'] : (T.mode === 'sort' ? L.sort : L.num).solve(T); },
    };
  };

  KK.mtStations.rail = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes);
      if (mode === 'gap') {
        const d = t.int(3, 9);
        return L.knobs.start([['l', 1, d, 0, 10, [1]], ['r', 5, d, 0, 10, [1]]], { mode, d });
      }
      let g; do g = t.int(Math.ceil(50 / cfg.unit), Math.floor(130 / cfg.unit)) * cfg.unit; while (g === 90);
      return L.knobs.start([['x', 90, mode === 'alt' ? g : 180 - g, 30, 150, cfg.steps]], { mode, g });
    },
  });

  // What is true for each shape drawn in this game (the general shape, not its special cases).
  const HAS = {
    square: ['right4', 'equal4', 'opp', 'par2', 'oppAngles', 'diagEqual', 'diagPerp', 'diagBisect'],
    rectangle: ['right4', 'opp', 'par2', 'oppAngles', 'diagEqual', 'diagBisect'],
    rhombus: ['equal4', 'opp', 'par2', 'oppAngles', 'diagPerp', 'diagBisect'],
    parallelogram: ['opp', 'par2', 'oppAngles', 'diagBisect'],
    trapezoid: ['par1'],
    kite: ['diagPerp'],
  };
  KK.mtStations.quad = (C, L) => ({
    HAS,
    gen(t, cfg) {
      const prop = t.pick(cfg.props), all = Object.keys(HAS), has = (s) => HAS[s].includes(prop);
      let shapes; do shapes = t.shuffle(all).slice(0, cfg.n); while (!shapes.some(has) || shapes.every(has));
      return { prop, shapes, goal: shapes.filter(has), on: [] };
    },
    actions: (T) => T.shapes.map((s) => 's:' + s).concat(T.on.length ? 'submit' : []),
    apply(T, id) { L.picks.toggle(T.on, id.slice(2)); },
    check: (T) => L.picks.check(T.on, T.goal, 'mt-quad'),
    reveal(T) { T.on = T.goal.slice(); },
    solve: (T) => L.picks.diff(T.on, T.goal).map((s) => 's:' + s).concat('submit'),
  });

  // Parallelograms only: sides p, q and the angle between them, or two diagonals that cut each other in half.
  const nameOf = (mode, p, q, deg) => (mode === 'sides' ? (deg === 90 ? (p === q ? 'square' : 'rectangle') : p === q ? 'rhombus' : 'parallelogram') : (deg === 90 ? (p === q ? 'square' : 'rhombus') : p === q ? 'rectangle' : 'parallelogram'));
  KK.mtStations.build = (C, L) => ({
    nameOf,
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), shape = t.pick(cfg.shapes), u = cfg.unit;
      let p = t.int(3, 10), q; do q = t.int(3, 8); while (q === p);
      let deg; do deg = t.int(Math.ceil(40 / u), Math.floor(130 / u)) * u; while (deg === 90);
      if ((mode === 'sides' ? ['rectangle', 'square'] : ['rhombus', 'square']).includes(shape)) deg = 90;
      if ((mode === 'sides' ? ['rhombus', 'square'] : ['rectangle', 'square']).includes(shape)) { p = Math.min(p, 8); q = p; }
      return L.knobs.start([['p', 2, p, 1, 10, [1]], ['q', 2, q, 1, 8, [1]], ['deg', 30, deg, 20, 160, cfg.steps]], { mode, shape });
    },
  });

  KK.mtStations.land = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), m = cfg.max, rhombus = mode !== 'poly' && t.chance(0.35);
      const h = t.int(3, Math.max(4, Math.floor(m * 0.6))), s = h + t.int(1, 3);
      const b = rhombus ? s : t.int(Math.max(4, h), m + 3);
      const b2 = t.int(3, m), plot = t.int(0, C.plots.length - 1);
      const want = { area: b * h, height: h, perim: rhombus ? 4 * b : 2 * (b + s), poly: (b + b2) * h }[mode];
      return L.num.start({ a: want * 1000 }, { mode, rhombus, b, h, s, b2, plot, dot: false });
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
