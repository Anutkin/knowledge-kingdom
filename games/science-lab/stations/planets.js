// Solar system model: order the planets by distance or by the length of their year, or race one against the Earth.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.planets = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'planets', cfg), all = Object.keys(C.planets);
      if (mode === 'race') {
        const i = lib.fresh(t, day, 'race', C.races.map((_, j) => j));
        return Object.assign({ mode, race: i }, lib.dial.start(C.races[i].laps, [1], 0, 20, 0));
      }
      const some = lib.some(t, all, cfg.n);
      return Object.assign({ mode, answer: 'match' }, lib.order.start(t, all.filter((p) => some.includes(p))));
    },
    actions: (T) => (T.mode === 'race' ? lib.dial : lib.match).actions(T),
    apply(T, id) { (T.mode === 'race' ? lib.dial : lib.match).apply(T, id); },
    check: (T) => (T.mode === 'race' ? lib.dial.check(T, 'race') : lib.match.check(T)),
    reveal(T) { if (T.mode === 'race') T.val = T.want; else lib.match.reveal(T); return { key: 'reveal.planets-' + T.mode }; },
    solve: (T) => (T.mode === 'race' ? lib.dial : lib.match).solve(T),
  });
})(typeof window !== 'undefined' ? window : globalThis);
