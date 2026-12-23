// Starch test: drop iodine on samples and sort them. Later areas have only a few drops left.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.leaf = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const all = {};
      for (const [id, x] of Object.entries(C.samples)) if (x.level <= cfg.level) all[id] = x;
      // every job compares a leaf from the light with one from the dark or a white part, once the area has them
      const must = cfg.level === 1 ? [t.pick(['sunleaf', 'morning'])] : cfg.level === 2 ? ['sunleaf', 'darkleaf'] : ['green', 'white'];
      must.forEach((x) => delete all[x]);
      const items = t.shuffle(must.concat(lib.deal(t, all, (x) => x.starch, [true, false], cfg.n - must.length)));
      return Object.assign({ answer: 'sort' }, lib.lab.start(items, ['yes', 'no'], lib.wants(items, (x) => (C.samples[x].starch ? 'yes' : 'no')), cfg.tests));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
