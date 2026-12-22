// Clubs: read what each friend likes and put them in the right club.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.club = (C, lib) => ({
    gen(t, cfg, B) {
      const slots = lib.some(t, Object.keys(C.hobbies), cfg.n + cfg.spare);
      const girls = Math.ceil(cfg.n / 2);
      const kids = t.shuffle(lib.some(t, C.names.f, girls).map((name) => ({ name, she: 'She' })).concat(lib.some(t, C.names.m, cfg.n - girls).map((name) => ({ name, she: 'He' }))));
      const club = t.shuffle(slots).slice(0, cfg.n);
      const en = (id) => C.hobbies[id].en;
      const lines = kids.map((k, i) => {
        const other = club[(i + 1) % cfg.n];
        if (cfg.style === 'likes') return `${k.name} likes ${en(club[i])}.`;
        if (cfg.style === 'contrast') return t.chance(0.5) ? `${k.name} doesn't like ${en(other)}. ${k.she} likes ${en(club[i])}.` : `${k.name} likes ${en(club[i])}, but ${k.she.toLowerCase()} doesn't like ${en(other)}.`;
        // deduce: the last two friends only say what they do not like; the other clubs are taken by then
        if (i === cfg.n - 1) return `${k.name} doesn't like ${en(club[i - 1])}.`;
        if (i === cfg.n - 2) return `${k.name} doesn't like ${en(club[i + 1])}.`;
        return t.chance(0.5) ? `${k.name}'s favourite activity is ${en(club[i])}.` : `In ${k.she === 'She' ? 'her' : 'his'} free time, ${k.name} enjoys ${en(club[i])}.`;
      });
      const cards = t.shuffle(kids.map((k) => k.name));
      const gloss = [['likes / enjoys', 'ชอบ'], ["doesn't like", 'ไม่ชอบ']].concat(club.map((id) => [en(id), C.hobbies[id].th]));
      return Object.assign({ slots, cards, girls: kids.filter((k) => k.she === 'She').map((k) => k.name) },
        lib.text(t, B, cfg.style === 'deduce' ? t.shuffle(lines) : lines, gloss),
        lib.match.start(slots.map((s) => (club.includes(s) ? cards.indexOf(kids[club.indexOf(s)].name) : null))));
    },
    actions: lib.match.actions, apply: lib.match.apply, check: lib.match.check, reveal: lib.match.reveal, solve: lib.match.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
