// Classroom: follow instructions with prepositions (on, under, in, next to, behind, between ...).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.room = (C, lib) => ({
    gen(t, cfg, B) {
      const cards = lib.some(t, Object.keys(C.things), cfg.things + 1); // one thing is not in the text
      const used = t.shuffle(cards).slice(0, cfg.things);
      const where = lib.some(t, cfg.slots, cfg.things);
      const lines = used.map((id, i) => `Put the ${C.things[id].en} ${C.spots[where[i]].where}.`);
      const gloss = used.map((id) => [C.things[id].en, C.things[id].th]).concat(where.map((s) => [C.spots[s].where, C.spots[s].th]));
      return Object.assign({ slots: cfg.slots, cards }, lib.text(t, B, lines, gloss),
        lib.match.start(cfg.slots.map((s) => (where.includes(s) ? cards.indexOf(used[where.indexOf(s)]) : null))));
    },
    actions: lib.match.actions, apply: lib.match.apply, check: lib.match.check, reveal: lib.match.reveal, solve: lib.match.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
