// Herb garden: pick the herbs the cook needs.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.herb = (C, lib) => ({
    gen(t, cfg, B) {
      const ids = t.shuffle(Object.keys(C.herbs));
      const hidden = ids.filter((x) => C.herbs[x].clue).slice(0, cfg.clues);
      const rest = ids.filter((x) => !hidden.includes(x));
      const named = rest.slice(0, cfg.need - cfg.clues);
      const not = cfg.not ? rest[named.length] : null;
      const want = named.concat(hidden);
      const offer = t.shuffle(want.concat(rest.slice(named.length, named.length + cfg.offer - want.length)));
      const en = (x) => C.herbs[x].en;
      const lines = [`I'm making ${t.pick(C.dishes)}.`, `I need ${C.say.list(named.map(en))}.`];
      if (not) lines.push(`I don't need ${en(not)}.`);
      hidden.forEach((x) => lines.push(`I need one more thing. ${C.herbs[x].clue}`));
      const gloss = named.concat(not || []).map((x) => [en(x), C.herbs[x].th]);
      if (not) gloss.push(["don't need", 'ไม่ต้องใช้']);
      return Object.assign({ offer, want, on: [] }, lib.text(t, B, lines, gloss));
    },
    actions: (T) => T.offer.map((x) => 'g:' + x).concat(T.on.length ? ['submit'] : []),
    apply(T, id) { lib.picks.toggle(T.on, id.slice(2)); },
    check: (T) => lib.picks.check(T.on, T.want, 'herb'),
    reveal(T) { T.on = T.want.slice(); return { key: 'reveal.herb' }; },
    solve: (T) => lib.picks.diff(T.on, T.want).map((x) => 'g:' + x).concat('submit'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
