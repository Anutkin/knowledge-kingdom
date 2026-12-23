// Classifying: plants, animals or neither; flowering or not; backbone or not.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.living = (C, lib) => ({
    of(x, mode) {
      const o = C.living[x];
      if (mode === 'kind') return o.kind;
      if (mode === 'flower') return o.kind === 'plant' ? (o.flower ? 'yes' : 'no') : null;
      return o.kind === 'animal' ? (o.group ? 'yes' : 'no') : null;
    },
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'living', cfg), bins = Object.keys(C.livingBins[mode]);
      const all = Object.keys(C.living).filter((x) => this.of(x, mode));
      const pool = {};
      const easy = all.filter((x) => !C.living[x].tricky), hard = all.filter((x) => C.living[x].tricky);
      easy.forEach((x) => { pool[x] = this.of(x, mode); });
      const tricky = lib.some(t, hard, cfg.tricky);
      const items = t.shuffle(tricky.concat(lib.deal(t, pool, (g) => g, bins, cfg.n - tricky.length)));
      return Object.assign({ mode, answer: 'sort' }, lib.sort.start(items, bins, lib.wants(items, (x) => this.of(x, mode))));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
