// Mystery animal: scan a few features, name its group, then find others of the same group.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.mystery = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const all = Object.keys(C.living).filter((x) => C.living[x].group && (cfg.tricky || !C.living[x].tricky));
      const group = lib.fresh(t, day, 'group', Object.keys(C.groups));
      const mine = all.filter((x) => C.living[x].group === group);
      const animal = t.pick(mine);
      const same = lib.some(t, mine.filter((x) => x !== animal), 2);
      const others = lib.some(t, all.filter((x) => C.living[x].group !== group), cfg.offer - same.length);
      return { step: 'group', animal, group, scans: cfg.scans, seen: [], pick: null, offer: t.shuffle(same.concat(others)), want: same, on: [] };
    },
    actions(T) {
      if (T.step === 'group') return (T.seen.length < T.scans ? Object.keys(C.scans).filter((s) => !T.seen.includes(s)).map((s) => 's:' + s) : []).concat(lib.one.actions(T, Object.keys(C.groups)));
      return T.offer.map((x) => 'a:' + x).concat(T.on.length ? ['submit'] : []);
    },
    apply(T, id) {
      if (id[0] === 's') T.seen.push(id.slice(2));
      else if (id[0] === 'a') lib.picks.toggle(T.on, id.slice(2));
      else lib.one.apply(T, id);
    },
    check(T) {
      if (T.step === 'group') return T.pick === T.group ? { ok: true, step: 'members', key: 'ok.mystery' } : { ok: false, key: 'bad.mystery' };
      return lib.picks.check(T.on, T.want, 'member');
    },
    reveal(T) {
      if (T.step === 'group') { T.pick = T.group; return { key: 'reveal.mystery-group', step: 'members' }; }
      T.on = T.want.slice();
      return { key: 'reveal.mystery' };
    },
    solve: (T) => (T.step === 'group' ? ['o:' + T.group, 'submit'] : []).concat(lib.picks.diff(T.on, T.want).map((x) => 'a:' + x), 'submit'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
