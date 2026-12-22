// Zoo: feed every animal the keeper describes, and no others.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.zoo = (C, lib) => ({
    // true / false, or null when a fact is not clear-cut for this animal
    fits(animal, facts) {
      const r = facts.map((f) => { const v = C.animals[animal][C.facts[f].prop]; return v === null ? null : v === C.facts[f].is; });
      return r.includes(false) ? false : r.includes(null) ? null : true;
    },
    gen(t, cfg, B, _english, day) {
      const sets = C.factSets.filter((s) => s.length === cfg.conds);
      const fresh = sets.filter((s) => !day.used.includes('zoo' + s));
      const facts = t.pick(fresh.length ? fresh : sets);
      day.used.push('zoo' + facts);
      const ids = t.shuffle(Object.keys(C.animals));
      const yes = ids.filter((a) => this.fits(a, facts) === true).slice(0, Math.floor(cfg.animals / 2));
      const no = ids.filter((a) => this.fits(a, facts) === false).slice(0, cfg.animals - yes.length);
      const [a, b] = facts.map((f) => C.facts[f]);
      const line = `Please feed the animals that ${a.en}${b ? ` ${b.neg ? 'but' : 'and'} ${b.en}` : ''}.`;
      return Object.assign({ facts, animals: t.shuffle(yes.concat(no)), want: yes, on: [] },
        lib.text(t, B, [line], [['feed', 'ให้อาหาร'], ['animals that ...', 'สัตว์ที่ ...']].concat(facts.map((f) => [C.facts[f].en, C.facts[f].th]))));
    },
    actions: (T) => T.animals.map((a) => 'f:' + a).concat(T.on.length ? ['submit'] : []),
    apply(T, id) { lib.picks.toggle(T.on, id.slice(2)); },
    check: (T) => lib.picks.check(T.on, T.want, 'zoo'),
    reveal(T) { T.on = T.want.slice(); return { key: 'reveal.zoo' }; },
    solve: (T) => lib.picks.diff(T.on, T.want).map((a) => 'f:' + a).concat('submit'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
