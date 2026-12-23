// Members of the solar system: star, planets, dwarf planets, moons and small bodies.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.space = (C, lib) => ({
    gen(t, cfg) {
      const all = {};
      for (const [id, x] of Object.entries(C.bodies)) if (cfg.bins.includes(x.bin)) all[id] = x;
      const items = lib.deal(t, all, (x) => x.bin, cfg.bins, cfg.n);
      return Object.assign({ answer: 'sort' }, lib.sort.start(items, cfg.bins, lib.wants(items, (x) => C.bodies[x].bin)));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
