// Math Market rules core. Pure: no DOM, no Math.random, no clock. Reads content from KK.content.mathMarket.
// One day = a queue of station jobs. Each station lives in stations/<kind>.js and provides pure parts:
//   gen(t, cfg, B, english) -> job fields        actions(T, lib) -> action ids for the job
//   apply(T, id) -> true if it handled the id      check(T, lib) -> { ok, key?, vars?, step? }
//   reveal(T, lib) -> { key, step? }               events?(T) -> mission events on success
// This core handles hints, the keypad, wrong tries, stars, XP and the end of the day.
// Money is kept in satang, weight in grams, fractions in 24ths and time in minutes: all checks are exact integers.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.mmStations = KK.mmStations || {};

  KK.makeMathMarketRules = function (C) {
    const MAX_WRONG = 3; // wrong tries in one step before the answer is shown
    const KEY_LEN = 8;
    const sum = (a) => a.reduce((x, y) => x + y, 0);

    // ---- helpers shared by stations, the view and the tests ----------------------------------
    const denominations = C.money.map((m) => m.v);
    const lib = {
      C, sum, MAX_WRONG,
      denominations,
      fewest(v) { // Thai money is canonical, so the greedy split is the fewest pieces
        const out = [];
        for (const d of denominations) while (v >= d) { out.push(d); v -= d; }
        return v === 0 ? out : null;
      },
      // Fewest parts that make `total` exactly (part sizes are not always greedy-friendly).
      split(total, parts) {
        const best = [[]];
        for (let w = 1; w <= total; w++) {
          best[w] = null;
          for (const p of parts) {
            const prev = w >= p ? best[w - p] : null;
            if (prev && (!best[w] || prev.length + 1 < best[w].length)) best[w] = prev.concat(p);
          }
        }
        return (best[total] || []).sort((a, b) => b - a);
      },
      parseMoney(s) { // register keys -> satang ("63.5" -> 6350); null if not money
        if (!/^\d+(\.\d{0,2})?$/.test(s)) return null;
        const [b, f = ''] = s.split('.');
        return Number(b) * 100 + Number((f + '00').slice(0, 2));
      },
      parseWhole: (s) => (/^\d+$/.test(s) ? Number(s) : null),
      keypad(T, dot) {
        const a = [];
        if (T.entry.length < KEY_LEN) {
          for (let d = 0; d <= 9; d++) a.push('k' + d);
          if (dot && !T.entry.includes('.')) a.push('kdot');
        }
        if (T.entry) a.push('kback', 'kclear', 'submit');
        return a;
      },
    };
    const S_ = {};
    for (const [kind, make] of Object.entries(KK.mmStations)) S_[kind] = make(C, lib);
    const station = (T) => S_[T.kind];

    // ---- a day -------------------------------------------------------------------------------
    function plan(o, t, B) {
      const topic = C.topics.find((x) => x.id === o.topic && x.stations);
      if (topic) {
        const list = topic.stations.filter((k) => S_[k] && B[k]);
        return Array.from({ length: C.topicTasks }, (_, i) => list[i % list.length]);
      }
      const pool = Object.keys(S_).filter((k) => B[k]);
      return t.shuffle(pool).slice(0, B.mix);
    }
    function fresh(o, t) {
      const branch = C.branches[o.branch] ? Number(o.branch) : 1;
      const B = C.branches[branch];
      const kinds = plan(o, t, B);
      const tasks = kinds.map((kind) => {
        const st = S_[kind];
        const english = !!st.english && t.chance(B.englishChance);
        return Object.assign({ kind, english, live: B.live, wrong: 0, stepWrong: 0, hinted: false, revealed: false, stars: null }, st.gen(t, B[kind], B, english));
      });
      const topic = C.topics.some((x) => x.id === o.topic && x.stations) ? o.topic : 'mixed';
      return { branch, topic, tasks, i: 0, phase: 'task', fb: null, events: [], xp: 0, stars: 0, outcome: null,
        passStars: Math.ceil(tasks.length * 3 * C.passShare) };
    }

    function actions(S) {
      if (S.phase === 'feedback') return [{ id: 'next' }];
      const T = S.tasks[S.i];
      const ids = station(T).actions(T, lib);
      if (!T.hinted) ids.unshift('hint');
      return ids.map((id) => ({ id }));
    }

    function reveal(S, T) {
      T.revealed = true;
      const r = station(T).reveal(T, lib);
      if (r.step) { T.step = r.step; T.stepWrong = 0; S.fb = { kind: 'reveal', key: r.key }; return; }
      complete(S, T, r.key);
    }

    function complete(S, T, key) {
      const x = C.xp;
      T.stars = T.revealed ? 0 : Math.max(1, 3 - T.wrong - (T.hinted ? 1 : 0));
      const st = station(T);
      const ev = st.events ? st.events(T, lib) : (T.revealed ? [] : [T.kind + '-ok']);
      if (T.english && !T.revealed) ev.push('english-ok');
      S.events.push(...ev);
      S.stars += T.stars;
      S.xp += T.stars * x.perStar + (T.revealed ? 0 : x.perTask) + (T.english && !T.revealed ? x.english : 0);
      S.phase = 'feedback';
      S.fb = { kind: T.revealed ? 'reveal' : 'done', key: key || 'done.' + T.kind, stars: T.stars };
    }

    function finish(S) {
      S.phase = 'done';
      S.outcome = S.stars >= S.passStars ? 'won' : 'lost';
      if (S.outcome === 'won') { S.events.push('day-won'); S.xp += C.xp.dayWon; }
      if (S.tasks.every((T) => T.stars === 3)) S.events.push('day-perfect');
      S.events.push('day-done');
      S.fb = null;
    }

    function apply(S, act) {
      const id = act.id;
      if (id === 'next') {
        S.i += 1;
        S.fb = null;
        if (S.i >= S.tasks.length) finish(S); else S.phase = 'task';
        return;
      }
      const T = S.tasks[S.i];
      if (id === 'hint') { T.hinted = true; return; } // the view shows the hint for the current step
      if (/^k\d$/.test(id)) { T.entry += id[1]; return; }
      if (id === 'kdot') { T.entry += T.entry ? '.' : '0.'; return; }
      if (id === 'kback') { T.entry = T.entry.slice(0, -1); return; }
      if (id === 'kclear') { T.entry = ''; return; }
      if (id === 'submit') {
        const r = station(T).check(T, lib);
        if (!r.ok) {
          T.wrong += 1;
          T.stepWrong += 1;
          if (T.stepWrong >= MAX_WRONG) return reveal(S, T);
          S.fb = { kind: 'bad', key: r.key, vars: r.vars || {} };
          return;
        }
        if (r.step) { T.step = r.step; T.stepWrong = 0; S.fb = { kind: 'good', key: r.key }; return; }
        complete(S, T);
        return;
      }
      station(T).apply(T, id, lib);
    }

    return {
      init: (o, t) => fresh(o, t),
      actions,
      apply,
      status: (S) => (S.phase === 'done' ? S.outcome : 'playing'),
      progress: (S) => {
        const n = S.tasks.length;
        return 0.5 * (S.i + (S.phase === 'feedback' ? 1 : 0)) / n + 0.5 * S.stars / (3 * n);
      },
      phase: (S) => (S.phase === 'done' ? 'done' : S.tasks[S.i].kind),
      stations: S_,
      lib,
      MAX_WRONG,
      // older helpers kept for the view and tests
      totalOf: (T) => S_.checkout.totalOf(T),
      changeOf: (T) => S_.checkout.changeOf(T),
      fewest: lib.fewest,
      parseMoney: lib.parseMoney,
      splitWeight: lib.split,
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
