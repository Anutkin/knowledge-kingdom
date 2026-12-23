// States of matter: sort things by state, or tick what is true for solids, liquids and gases.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.matter = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'matter', cfg), states = Object.keys(C.states);
      if (mode === 'facts') return { mode, on: [], want: Object.keys(C.stateFacts).flatMap((f) => C.stateFacts[f].of.map((s) => s + '-' + f)) };
      const all = {};
      for (const [id, x] of Object.entries(C.things)) if (x.level <= cfg.level) all[id] = x;
      const items = lib.deal(t, all, (x) => x.state, states, cfg.n);
      return Object.assign({ mode, answer: 'sort' }, lib.sort.start(items, states, lib.wants(items, (x) => all[x].state)));
    },
    actions: (T) => (T.mode === 'sort' ? lib.sort.actions(T) : Object.keys(C.states).flatMap((s) => Object.keys(C.stateFacts).map((f) => `f:${s}-${f}`)).concat(T.on.length ? ['submit'] : [])),
    apply(T, id) { if (T.mode === 'sort') lib.sort.apply(T, id); else lib.picks.toggle(T.on, id.slice(2)); },
    check: (T) => (T.mode === 'sort' ? lib.sort.check(T) : lib.picks.check(T.on, T.want, 'facts')),
    reveal(T) { if (T.mode === 'sort') return lib.sort.reveal(T); T.on = T.want.slice(); return { key: 'reveal.matter-facts' }; },
    solve: (T) => (T.mode === 'sort' ? lib.sort.solve(T) : lib.picks.diff(T.on, T.want).map((x) => 'f:' + x).concat('submit')),
  });
})(typeof window !== 'undefined' ? window : globalThis);
