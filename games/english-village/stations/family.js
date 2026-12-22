// Family tree: read who is who and put the name cards on the tree.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.family = (C, lib) => ({
    gen(t, cfg, B) {
      const f = lib.some(t, C.names.f, 7), m = lib.some(t, C.names.m, 7);
      const people = cfg.slots.map((id) => ({ id, name: (C.family[id].g === 'f' ? f : m).pop(), hard: t.chance(cfg.hard) }));
      const cards = t.shuffle(people.map((p) => p.name));
      const lines = t.shuffle(people).map((p) => C.family[p.id][p.hard ? 'hard' : 'easy'].replace('{x}', p.name));
      const gloss = cfg.slots.map((id) => [id, C.family[id].th]).concat(people.some((p) => p.hard) ? C.familyWords : []);
      return Object.assign({ slots: cfg.slots, cards }, lib.text(t, B, ['Hi, I am Mary. This is my family.', ...lines], gloss),
        lib.match.start(people.map((p) => cards.indexOf(p.name))));
    },
    actions: lib.match.actions, apply: lib.match.apply, check: lib.match.check, reveal: lib.match.reveal, solve: lib.match.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
