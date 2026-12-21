// Produce scale: put pre-packed bags on the scale to reach the weight asked (decimals, 1 → 2 → 3 places).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.scale = (C, L) => ({
    english: true,
    gen(t, cfg) {
      const P = t.pick(C.produce);
      const parts = cfg.portions;
      let target = 0;
      for (let tries = 0; tries < 20; tries++) {
        const m = t.int(2, 4);
        target = 0;
        for (let i = 0; i < m; i++) target += t.pick(parts);
        // A single bag would make the job trivial, so the target always needs at least two bags.
        if (target <= cfg.maxTarget && !parts.includes(target)) break;
      }
      if (target > cfg.maxTarget || parts.includes(target)) target = parts[0] + parts[1];
      return { produce: C.produce.indexOf(P), target, portions: parts.slice(), places: cfg.places || 3, placed: [] };
    },
    actions(T) {
      const a = [];
      if (T.placed.length < 24) for (const g of T.portions) a.push('p' + g);
      if (T.placed.length) a.push('pundo', 'pclear', 'submit');
      return a;
    },
    apply(T, id) {
      if (/^p\d+$/.test(id)) T.placed.push(Number(id.slice(1)));
      else if (id === 'pundo') T.placed.pop();
      else if (id === 'pclear') T.placed = [];
    },
    check(T) {
      const v = L.sum(T.placed);
      return v === T.target ? { ok: true } : { ok: false, key: v > T.target ? 'bad.scale-heavy' : 'bad.scale-light' };
    },
    reveal(T) { T.placed = L.split(T.target, T.portions); return { key: 'reveal.scale' }; },
    solve: (T) => L.split(T.target, T.portions).map((g) => 'p' + g).concat('submit'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
