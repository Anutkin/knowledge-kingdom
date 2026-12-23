// Science Lab rules. Pure: no DOM, no Math.random, no clock. Reads content from KK.content.scienceLab.
// The day itself (queue, hints, tries, stars) is platform/day.js; each station lives in stations/<kind>.js.
// match, sort and picks come from platform/answers.js. This file adds what only lab stations share:
//   order  - cards that go in one order, on top of match
//   lab    - sorting where a machine can test the chosen card, a limited number of times
//   dial   - set a number with + and - buttons      one - choose one of a few things
// Stations with several kinds of job take turns through cfg.modes, so one day never repeats a job type too early.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.slStations = KK.slStations || {};

  KK.makeScienceLabRules = function (C) {
    const A = KK.answers;
    const lib = Object.assign({}, A, {
      C,
      // Pick from `list`, avoiding what this day already used under `tag`; starts over when all are used.
      fresh(t, day, tag, list, id = (x) => x) {
        const used = (x) => day.used.includes(tag + ':' + id(x));
        if (list.every(used)) day.used = day.used.filter((u) => !u.startsWith(tag + ':'));
        const x = t.pick(list.filter((y) => !used(y)));
        day.used.push(tag + ':' + id(x));
        return x;
      },
      mode: (t, day, kind, cfg) => lib.fresh(t, day, kind, cfg.modes),
      // n ids of `all`, at least one from every group (more, evenly, when n allows)
      deal(t, all, group, groups, n) {
        const decks = groups.map((g) => t.shuffle(Object.keys(all).filter((x) => group(all[x]) === g)));
        const out = decks.map((d) => d.pop());
        const rest = t.shuffle(decks.flat());
        while (out.length < n && rest.length) out.push(rest.pop());
        return t.shuffle(out);
      },
      wants(items, f) { const w = {}; items.forEach((x) => { w[x] = f(x); }); return w; },

      order: {
        // sorted = things in the right order; spares fit nowhere
        start(t, sorted, spares = []) {
          const deck = t.shuffle(sorted.map((x, j) => ({ x, j })).concat(spares.map((x) => ({ x, j: null }))));
          return Object.assign({ cards: deck.map((d) => d.x) }, A.match.start(sorted.map((_, j) => deck.findIndex((d) => d.j === j))));
        },
      },

      lab: {
        start: (items, bins, want, tests) => Object.assign(A.sort.start(items, bins, want), { tests: tests === 'all' ? items.length : tests, tested: [] }),
        actions(T) {
          const a = A.sort.actions(T);
          if (T.sel && T.tests > 0 && !T.tested.includes(T.sel)) a.push('test');
          return a;
        },
        apply(T, id) {
          if (id === 'test') { T.tested.push(T.sel); T.tests -= 1; } else A.sort.apply(T, id);
        },
      },

      dial: {
        start: (want, steps, lo, hi, val) => ({ want, steps, lo, hi, val }),
        actions: (T) => T.steps.flatMap((s) => [T.val - s >= T.lo ? 'd-' + s : null, T.val + s <= T.hi ? 'd+' + s : null]).filter(Boolean).concat('submit'),
        apply(T, id) { T.val += Number(id.slice(1)); },
        check: (T, key) => (T.val === T.want ? { ok: true } : { ok: false, key: `bad.${key}-${T.val > T.want ? 'high' : 'low'}` }),
        solve(T) {
          const out = [], big = T.steps.slice().sort((a, b) => b - a);
          let d = T.want - T.val;
          for (const s of big) while (Math.abs(d) >= s) { out.push((d > 0 ? 'd+' : 'd-') + s); d -= Math.sign(d) * s; }
          return out.concat('submit');
        },
      },

      one: {
        actions: (T, ids) => ids.map((x) => 'o:' + x).concat(T.pick === null ? [] : ['submit']),
        apply(T, id) { T.pick = id.slice(2); },
      },
    });
    const makers = {};
    const withMode = { check: (T) => A[T.answer].check(T), reveal: (T) => A[T.answer].reveal(T), solve: (T) => A[T.answer].solve(T), actions: (T) => A[T.answer].actions(T), apply: (T, id) => A[T.answer].apply(T, id) };
    // A station may leave out its answering parts when every job is a plain match, sort or lab job (T.answer).
    for (const [kind, make] of Object.entries(KK.slStations)) {
      const own = make(C, lib);
      const st = Object.assign({}, withMode, own);
      if (!own.actions) {
        st.actions = (T) => (T.tested ? lib.lab : A[T.answer]).actions(T);
        st.apply = (T, id) => (T.tested ? lib.lab : A[T.answer]).apply(T, id);
      }
      makers[kind] = () => st;
    }
    return KK.makeDayRules(C, makers, lib);
  };
})(typeof window !== 'undefined' ? window : globalThis);
