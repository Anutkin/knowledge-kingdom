// Material test bench: heat, electricity and elasticity tests, and ordering by scratch marks.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.bench = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'bench', cfg);
      if (mode === 'hard') {
        const list = lib.some(t, C.hardness.map((_, i) => i), cfg.hard).sort((a, b) => a - b);
        const marks = t.shuffle(list.slice(1).map((soft, j) => [list[j], soft])); // [scratches, gets the mark]
        return Object.assign({ mode, answer: 'match', marks }, lib.order.start(t, list));
      }
      const all = {};
      for (const [id, x] of Object.entries(C.bench[mode])) if (x.level <= cfg.level) all[id] = x;
      const items = lib.deal(t, all, (x) => x.yes, [true, false], cfg.n);
      return Object.assign({ mode, answer: 'sort' }, lib.lab.start(items, ['yes', 'no'], lib.wants(items, (x) => (all[x].yes ? 'yes' : 'no')), cfg.tests));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
