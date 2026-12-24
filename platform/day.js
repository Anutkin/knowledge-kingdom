// A "work day" for any subject: a queue of station jobs with hints, wrong tries, stars, XP and an ending.
// Pure: no DOM, no Math.random, no clock. Each station provides pure parts:
//   gen(t, cfg, B, english, day) -> job fields     actions(T, lib) -> action ids for the job
//   apply(T, id, lib) handles its own ids          check(T, lib) -> { ok, key?, vars?, step? }
//   reveal(T, lib) -> { key, step? }               events?(T) -> mission events on success
// A game calls KK.makeDayRules(content, stationMakers, lib, hooks) and gets rules for KK.createKernel.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.makeDayRules = function (C, makers, lib, hooks = {}) {
    const MAX_WRONG = 3; // wrong tries in one step before the answer is shown
    lib.MAX_WRONG = MAX_WRONG;
    const S_ = {};
    for (const [kind, make] of Object.entries(makers)) S_[kind] = make(C, lib);
    const station = (T) => S_[T.kind];

    // ---- a day -------------------------------------------------------------------------------
    function plan(o, t, B) {
      const topic = C.topics.find((x) => x.id === o.topic && x.stations);
      if (topic) {
        const list = topic.stations.filter((k) => S_[k] && B[k]);
        return Array.from({ length: topic.tasks || C.topicTasks }, (_, i) => list[i % list.length]);
      }
      const pool = Object.keys(S_).filter((k) => B[k]);
      return t.shuffle(pool).slice(0, B.mix);
    }
    const topicOf = (o) => (C.topics.some((x) => x.id === o.topic && x.stations) ? o.topic : 'mixed');
    function fresh(o, t) {
      const branch = C.branches[o.branch] ? Number(o.branch) : 1;
      const B = C.branches[branch];
      const kinds = plan(o, t, B);
      const day = { topic: topicOf(o), branch, used: [] }; // lets a station avoid repeating a sentence or word in one day
      const tasks = kinds.map((kind) => {
        const st = S_[kind];
        const english = !!st.english && t.chance(B.englishChance);
        return Object.assign({ kind, english, live: B.live, wrong: 0, stepWrong: 0, hinted: false, revealed: false, stars: null }, st.gen(t, B[kind], B, english, day));
      });
      return { branch, topic: day.topic, tasks, i: 0, phase: 'task', fb: null, events: [], xp: 0, stars: 0, outcome: null,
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
      if (hooks.apply && hooks.apply(T, id)) return; // input shared by a game's stations, e.g. a keypad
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
      shared: hooks.apply, // input shared by a game's stations; the exam rules (platform/exam.js) use it too
      MAX_WRONG,
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
