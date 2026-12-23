// Measuring: choose the right tool, then read its scale. In the last area the ruler does not start at zero.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.measure = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const tool = lib.fresh(t, day, 'tool', Object.keys(C.tools));
      const list = C.measures.map((m, i) => i).filter((i) => C.measures[i].tool === tool);
      const item = lib.fresh(t, day, 'measure', list), M = C.measures[item], D = C.tools[tool];
      const unit = D.units[cfg.fine];
      const want = unit * t.int(Math.ceil(M.lo / unit), Math.floor(M.hi / unit));
      const from = cfg.offset && D.draw === 'ruler' ? D.major * t.int(1, 3) : 0; // where the thing starts on the ruler
      const near = Object.keys(C.tools).filter((x) => x !== tool);
      return Object.assign({ step: 'tool', item, tool, from, pick: null, tools: t.shuffle(near.slice(0).concat(tool)) },
        lib.dial.start(want, [...new Set([unit, D.major])], 0, D.max, 0));
    },
    actions: (T) => (T.step === 'tool' ? lib.one.actions(T, T.tools) : lib.dial.actions(T)),
    apply(T, id) { (T.step === 'tool' ? lib.one : lib.dial).apply(T, id); },
    check(T) {
      if (T.step === 'tool') return T.pick === T.tool ? { ok: true, step: 'read', key: 'ok.measure' } : { ok: false, key: 'bad.measure-tool' };
      if (T.from && T.val === T.from + T.want) return { ok: false, key: 'bad.measure-from' };
      return lib.dial.check(T, 'read');
    },
    reveal(T) {
      if (T.step === 'tool') { T.pick = T.tool; return { key: 'reveal.measure-tool', step: 'read' }; }
      T.val = T.want; return { key: 'reveal.measure' };
    },
    solve: (T) => (T.step === 'tool' ? ['o:' + T.tool, 'submit'] : []).concat(lib.dial.solve(T)),
  });
})(typeof window !== 'undefined' ? window : globalThis);
