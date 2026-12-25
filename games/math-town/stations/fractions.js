// Chapter 1, fractions. rank: put fractions in order. juice: cut two fractions into equal slices, then add or subtract.
// cup: multiply and divide fractions. Fractions are [whole, n, d] on cards and [n, d] in sums.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtStations = KK.mtStations || {};
  const top = ([w, n, d]) => w * d + n;
  const proper = (t, d, gcd) => { let n; do n = t.int(1, d - 1); while (gcd(n, d) > 1); return n; }; // in lowest terms

  KK.mtStations.rank = (C, L) => {
    // n fractions with different values, as [whole, n, d]
    function draw(t, cfg, n) {
      for (;;) {
        const dens = t.pick(cfg.dens), out = [];
        for (let i = 0; i < 40 && out.length < n; i++) {
          const d = t.pick(dens), c = [cfg.whole ? t.int(cfg.whole - 1, cfg.whole) : 0, proper(t, d, L.gcd), d];
          if (!out.some((x) => top(x) * d === top(c) * x[2])) out.push(c);
        }
        if (out.length === n && new Set(out.map((x) => x[2])).size > 1) return out;
      }
    }
    return {
      draw,
      gen(t, cfg) {
        const dir = t.pick(['up', 'down']), cards = draw(t, cfg, cfg.n);
        const order = cards.map((_, i) => i).sort((a, b) => (dir === 'up' ? 1 : -1) * (top(cards[a]) / cards[a][2] - top(cards[b]) / cards[b][2]));
        // improper form for some mixed numbers, so both kinds of writing are met
        const improper = cards.map(() => cfg.whole > 0 && t.chance(0.4));
        return Object.assign({ dir, cards: cards.map((c, i) => (improper[i] ? [0, top(c), c[2]] : c)) }, L.match.start(order));
      },
      actions: L.match.actions, apply: L.match.apply, check: L.match.check, solve: L.match.solve,
      reveal: (T) => { L.match.reveal(T); },
    };
  };

  KK.mtStations.juice = (C, L) => {
    const common = (T) => L.lcm(T.a[2], T.b[2]);
    const slices = (T, D = T.pick) => (top(T.a) * D) / T.a[2] + (T.op === 'add' ? 1 : -1) * (top(T.b) * D) / T.b[2];
    return {
      common, slices, top,
      gen(t, cfg) {
        const op = t.pick(['add', 'sub']);
        let a, b;
        do {
          const [p, q] = t.shuffle(t.pick(cfg.pairs));
          a = [cfg.whole ? t.int(1, cfg.whole) : 0, proper(t, p, L.gcd), p];
          b = [cfg.whole ? t.int(0, 1) : 0, proper(t, q, L.gcd), q];
        } while (op === 'sub' && top(a) * b[2] <= top(b) * a[2]);
        const m = L.lcm(a[2], b[2]);
        const wrong = t.shuffle([...new Set([a[2], b[2], a[2] + b[2], m + 1, m - 1, m + 2])].filter((d) => d > 1 && (d % a[2] || d % b[2]))).slice(0, 3);
        return { op, a, b, drink: t.int(0, C.drinks.length - 1), dens: t.shuffle([m, m * 2, ...wrong]).slice().sort((x, y) => x - y), pick: null, val: 0, steps: ['cut', 'count'], step: 'cut' };
      },
      actions(T) {
        if (T.step === 'cut') return T.dens.map((d) => 'n:' + d).concat(T.pick ? 'submit' : []);
        const a = [];
        for (const s of [10, 1]) { if (T.val + s <= 99) a.push('v+' + s); if (T.val >= s) a.push('v-' + s); }
        return a.concat('submit');
      },
      apply(T, id) {
        if (id.startsWith('n:')) T.pick = Number(id.slice(2));
        else if (/^v[+-]\d+$/.test(id)) T.val += Number(id.slice(1));
      },
      check(T) {
        if (T.step === 'cut') return T.pick % T.a[2] || T.pick % T.b[2] ? { ok: false, key: 'bad.mt-cut', vars: { d: T.pick } } : { ok: true };
        const want = slices(T);
        return T.val === want ? { ok: true } : { ok: false, key: T.val > want ? 'bad.mt-high' : 'bad.mt-low' };
      },
      reveal(T) { if (T.step === 'cut') T.pick = common(T); else T.val = slices(T); },
      solve(T) {
        if (T.step === 'cut') return ['n:' + common(T), 'submit'];
        const out = [];
        let d = slices(T) - T.val;
        for (const s of [10, 1]) while (Math.abs(d) >= s) { out.push((d > 0 ? 'v+' : 'v-') + s); d -= Math.sign(d) * s; }
        return out.concat('submit');
      },
    };
  };

  KK.mtStations.cup = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes);
      const f = () => { const d = t.pick(cfg.dens); return [proper(t, d, L.gcd), d]; };
      const [a, b] = [f(), f()], k = t.int(2, cfg.big);
      if (mode === 'of') { const N = a[1] * k; return L.frac.start([a[0] * k, 1], { mode, a, N }); }
      if (mode === 'times') return L.frac.start([a[0] * b[0], a[1] * b[1]], { mode, a, b });
      if (mode === 'divw') { const n = Math.min(k, 6); return L.frac.start([a[0], a[1] * n], { mode, a, k: n }); }
      if (mode === 'tmix') { const w = t.int(1, 3), n = Math.min(k, 8); return L.frac.start([(w * a[1] + a[0]) * n, a[1]], { mode, w, a, k: n }); }
      if (mode === 'divf') { // k glasses of a litres each, so the answer is a whole number
        const n = Math.min(k, 9);
        return L.frac.start([n, 1], { mode, a, all: L.low([a[0] * n, a[1]]) });
      }
      const c = f(); // two steps: (a + b) x c
      return L.frac.start([(a[0] * b[1] + b[0] * a[1]) * c[0], a[1] * b[1] * c[1]], { mode: 'two', a, b, c });
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
