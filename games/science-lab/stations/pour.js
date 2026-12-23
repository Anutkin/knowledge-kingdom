// Volume: pour a liquid into another shape, sink a stone, or let air fill a flask.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.pour = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'pour', cfg), u = cfg.unit;
      const mult = (lo, hi) => u * t.int(Math.ceil(lo / u), Math.floor(hi / u));
      const thing = t.shuffle(C.sinkers.map((_, i) => i));
      if (mode === 'pour') return Object.assign({ mode, liquid: t.int(0, C.liquids.length - 1) }, lib.dial.start(mult(30, 90), [...new Set([u, 10])], 0, 100, 0));
      if (mode === 'gas') return Object.assign({ mode, air: 100 }, lib.dial.start(t.pick(C.flasks), [50, 100], 0, 1000, 0));
      const before = mult(30, 50), first = mult(10, 25), second = mode === 'two' ? mult(10, 25) : 0;
      return Object.assign({ mode, before, levels: mode === 'two' ? [before, before + first, before + first + second] : [before, before + first], things: thing.slice(0, 2) },
        lib.dial.start(mode === 'two' ? second : first, [...new Set([u, 10])], 0, 100, 0));
    },
    actions: (T) => lib.dial.actions(T),
    apply: (T, id) => lib.dial.apply(T, id),
    check(T) {
      if (T.mode !== 'pour' && T.mode !== 'gas' && T.val === T.levels[T.levels.length - 1]) return { ok: false, key: 'bad.pour-level' };
      if (T.mode === 'gas' && T.val === T.air) return { ok: false, key: 'bad.pour-air' };
      return lib.dial.check(T, T.mode === 'pour' ? 'read' : 'volume');
    },
    reveal(T) { T.val = T.want; return { key: 'reveal.pour-' + T.mode }; },
    solve: (T) => lib.dial.solve(T),
  });
})(typeof window !== 'undefined' ? window : globalThis);
