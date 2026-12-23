// Festivals: read the invitation, set the date and pack the party box.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.festival = (C, lib) => ({
    gen(t, cfg, B, _english, day) {
      const birthday = t.pick(cfg.modes) === 'birthday';
      const all = Object.keys(C.festivals);
      const fresh = all.filter((f) => !day.used.includes('fest' + f));
      const fest = birthday ? null : t.pick(fresh.length ? fresh : all);
      if (fest) day.used.push('fest' + fest);
      const month = t.int(1, 12);
      const date = birthday ? [month, t.int(1, C.monthDays[month - 1])] : C.festivals[fest].date;
      const name = t.pick(C.names.f.concat(C.names.m));
      const own = birthday ? C.birthdayItems : C.festivals[fest].items;
      const want = lib.some(t, own, cfg.items);
      // no other thing that also belongs to this day, so the box has one right answer
      const offer = t.shuffle(want.concat(lib.some(t, (fest && C.festivals[fest].quiet ? C.quietOffer : Object.keys(C.party).filter((p) => !C.party[p].quiet)).filter((p) => !own.includes(p)), cfg.offer - want.length)));
      const when = date && `the ${cfg.ordinal ? C.say.ordinal(date[1]) : C.say.ordinalShort(date[1])} of ${C.months[date[0] - 1]}`;
      const lines = [];
      if (birthday) lines.push(`Hi, I'm ${name}. My birthday is on ${when}.`, 'Please come to my party!');
      else lines.push(date ? `${C.festivals[fest].en} is on ${when}.` : C.festivals[fest].fact || `Let's get ready for ${C.festivals[fest].en}!`);
      const hidden = want.slice(0, cfg.clues), named = want.slice(cfg.clues);
      lines.push(`We need ${C.say.list(named.map((p) => C.party[p].en))}.`);
      hidden.forEach((p) => lines.push(`We need one more thing. ${C.party[p].clue}`));
      const gloss = (date ? [[C.months[date[0] - 1], C.monthsTh[date[0] - 1]], [cfg.ordinal ? C.say.ordinal(date[1]) : C.say.ordinalShort(date[1]), `วันที่ ${date[1]}`]] : [])
        .concat(fest ? [[C.festivals[fest].en, C.festivals[fest].th]] : [], named.map((p) => [C.party[p].en, C.party[p].th]));
      // the calendar starts on another date, so it always has to be set
      return Object.assign({ fest, date, set: date ? [date[0] === 1 ? 2 : 1, date[1] === 1 ? 2 : 1] : null, offer, want, box: [] }, lib.text(t, B, lines, gloss));
    },
    actions(T) {
      const a = T.offer.map((p) => 'i:' + p);
      if (T.set) a.push('m-', 'm+', 'd-1', 'd+1', 'd-10', 'd+10');
      if (T.box.length) a.push('submit');
      return a;
    },
    days: (T) => C.monthDays[T.set[0] - 1],
    apply(T, id) {
      if (id.startsWith('i:')) lib.picks.toggle(T.box, id.slice(2));
      if (id[0] === 'm') { T.set[0] = (T.set[0] - 1 + (id === 'm+' ? 1 : 11)) % 12 + 1; T.set[1] = Math.min(T.set[1], this.days(T)); }
      if (id[0] === 'd') { const n = this.days(T); T.set[1] = (T.set[1] - 1 + Number(id.slice(1)) + n) % n + 1; }
    },
    check(T) {
      if (T.set && T.set[0] !== T.date[0]) return { ok: false, key: 'bad.festival-month' };
      if (T.set && T.set[1] !== T.date[1]) return { ok: false, key: 'bad.festival-day' };
      return lib.picks.check(T.box, T.want, 'festival');
    },
    reveal(T) { if (T.set) T.set = T.date.slice(); T.box = T.want.slice(); return { key: 'reveal.festival' }; },
    solve(T) {
      const out = lib.picks.diff(T.box, T.want).map((p) => 'i:' + p);
      if (T.set) {
        for (let m = T.set[0]; m !== T.date[0]; m = m % 12 + 1) out.push('m+');
        let d = Math.min(T.set[1], this.days({ set: T.date }));
        // passing a short month can lower the day, so walk the months first and count from there
        for (let m = T.set[0]; m !== T.date[0];) { m = m % 12 + 1; d = Math.min(d, C.monthDays[m - 1]); }
        while (d + 10 <= T.date[1]) { out.push('d+10'); d += 10; }
        while (d < T.date[1]) { out.push('d+1'); d++; }
        while (d > T.date[1]) { out.push('d-1'); d--; }
      }
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
