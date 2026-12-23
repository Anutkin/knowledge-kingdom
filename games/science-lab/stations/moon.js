// The Moon's shape: show it for a day, predict it, put it in order, or place the Moon in a model.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.moon = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'moon', cfg), main = [0, 2, 4, 6];
      if (mode === 'order') {
        const from = t.pick(cfg.main ? main : [0, 1, 2, 3, 4, 5, 6, 7]);
        return Object.assign({ mode, answer: 'match', from }, lib.order.start(t, Array.from({ length: cfg.n }, (_, i) => (from + i) % 8)));
      }
      const phase = lib.fresh(t, day, 'phase', cfg.main ? main : [0, 1, 2, 3, 4, 5, 6, 7]);
      if (mode === 'model') return { mode, phase, pick: null };
      const jump = mode === 'next' ? t.int(1, 6) : 0;
      return { mode, phase, from: (phase - jump + 8) % 8, val: (phase + t.int(1, 7)) % 8 };
    },
    nights: (from, to) => (C.phases[to].day - C.phases[from].day + 30) % 30,
    actions(T) {
      if (T.mode === 'order') return lib.match.actions(T);
      return T.mode === 'model' ? lib.one.actions(T, C.phases.map((_, i) => i)) : ['m-', 'm+', 'submit'];
    },
    apply(T, id) {
      if (T.mode === 'order') lib.match.apply(T, id);
      else if (T.mode === 'model') T.pick = Number(id.slice(2));
      else T.val = (T.val + (id === 'm+' ? 1 : 7)) % 8;
    },
    check(T) {
      if (T.mode === 'order') return lib.match.check(T);
      const got = T.mode === 'model' ? T.pick : T.val;
      if (got === T.phase) return { ok: true };
      // the mirror image is the usual mistake: right amount of light, wrong side
      return { ok: false, key: got === (8 - T.phase) % 8 ? 'bad.moon-side' : 'bad.moon-' + (T.mode === 'model' ? 'model' : 'shape') };
    },
    reveal(T) {
      if (T.mode === 'order') { lib.match.reveal(T); return { key: 'reveal.moon-order' }; }
      if (T.mode === 'model') T.pick = T.phase; else T.val = T.phase;
      return { key: 'reveal.moon' };
    },
    solve(T) {
      if (T.mode === 'order') return lib.match.solve(T);
      if (T.mode === 'model') return ['o:' + T.phase, 'submit'];
      return Array((T.phase - T.val + 8) % 8).fill('m+').concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
