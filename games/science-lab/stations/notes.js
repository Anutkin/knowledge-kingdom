// Lab notebook: is each note an observation, an inference or a prediction?
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.notes = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const fresh = {};
      for (const [id, x] of Object.entries(C.notes)) if (cfg.bins.includes(x.bin) && !day.used.includes('note:' + id)) fresh[id] = x;
      const enough = cfg.bins.every((b) => Object.values(fresh).some((x) => x.bin === b)) && Object.keys(fresh).length >= cfg.n;
      const all = enough ? fresh : Object.fromEntries(Object.entries(C.notes).filter(([, x]) => cfg.bins.includes(x.bin)));
      const items = lib.deal(t, all, (x) => x.bin, cfg.bins, cfg.n);
      day.used.push(...items.map((x) => 'note:' + x));
      return Object.assign({ answer: 'sort' }, lib.sort.start(items, cfg.bins, lib.wants(items, (x) => C.notes[x].bin)));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
