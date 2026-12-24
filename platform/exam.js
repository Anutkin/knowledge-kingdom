// Exam rules for any subject: the same station jobs as a work day, but on a paper. No hints, no feedback while working,
// questions can be answered in any order and changed until the paper is handed in. One mark per question.
// Pure: no DOM, no Math.random, no clock. The view keeps the time and sends 'timeup' when it runs out.
// Two styles: 'hands' (the station jobs themselves) and 'choice' (four options each; C.choices and platform/choice.js).
// Papers come from content/<game>/exam.js (C.exam); every chapter in C.topics also gets a chapter test, 'test-<topic>'.
(function (root) {
  const KK = (root.KK = root.KK || {});
  const clone = (x) => JSON.parse(JSON.stringify(x));

  // Every paper of a game: { id, kind: 'mock' | 'test', minutes (null = no timer), n, parts: { topic: questions } }
  function papers(C) {
    const X = C.exam;
    const mocks = X.papers.map((p) => ({ id: p.id, kind: 'mock', minutes: p.minutes, parts: p.parts }));
    const tests = C.topics.filter((x) => x.stations).map((x) => ({ id: 'test-' + x.id, kind: 'test', topic: x.id, minutes: null, parts: { [x.id]: (X.test.size || {})[x.id] || X.test.n } }));
    return mocks.concat(tests).map((p) => Object.assign(p, { n: Object.values(p.parts).reduce((a, b) => a + b, 0) }));
  }
  const STYLES = ['hands', 'choice'];
  const paper = (C, id) => papers(C).find((p) => p.id === id) || papers(C)[0];

  // What a question asks, whatever order its cards and tiles were shuffled into: equal means the student meets it twice.
  function identity(T) {
    if (T.options) return JSON.stringify([T.kind, T.form, T.q.en, T.text, T.ask, T.fig && identity(T.fig), T.options[T.want]]);
    const out = [T.kind, T.mode, T.step];
    for (const k of Object.keys(T).sort()) {
      if (SHUFFLED.includes(k)) continue;
      out.push(k, JSON.stringify(Array.isArray(T[k]) ? T[k].map((x) => JSON.stringify(x)).sort() : T[k]));
    }
    return out.join('|');
  }
  const SHUFFLED = ['want', 'put', 'sel', 'pick', 'choices', 'tools', 'topic', 'level', 'tests']; // positions in a shuffled list, or not part of the question

  // Marks grouped by chapter (mock exam) or by kind of job (chapter test, which has one chapter only).
  function breakdown(C, S) {
    const by = S.kind === 'mock' ? 'topic' : 'kind';
    const out = [];
    for (const T of S.tasks) {
      let g = out.find((x) => x.id === T[by]);
      if (!g) out.push((g = { id: T[by], topic: T.topic, right: 0, total: 0 }));
      g.total += 1;
      if (T.ok) g.right += 1;
    }
    out.forEach((g) => { g.weak = g.right / g.total < C.exam.weakBelow; });
    return out;
  }

  // R = the game's work-day rules (KK.makeDayRules): its stations, lib and shared input are reused as they are.
  function makeExamRules(C, R) {
    const X = C.exam;
    const station = (T) => R.stations[T.kind];

    // Difficulty of each question: the shares in X.levels, spread over the whole paper.
    function levels(t, n) {
      const ids = Object.keys(X.levels);
      const list = [];
      let share = 0;
      for (const id of ids) { share += X.levels[id]; while (list.length < Math.round(share * n)) list.push(Number(id)); }
      while (list.length < n) list.push(Number(ids[ids.length - 1]));
      return t.shuffle(list);
    }
    // A job with several steps gives one question per step: earlier steps are shown solved, so one slip never costs two marks.
    function steps(T) {
      const out = [T];
      for (let c = clone(T); ;) {
        const r = station(c).reveal(c, R.lib);
        if (!r.step) return out;
        c.step = r.step;
        out.push(clone(c));
      }
    }
    // style 'choice': the job becomes a question with four options, the right one in place `seat`.
    function choices(t, T, level, cfg, seat) {
      const Q = KK.choice.build(C.choices[T.kind](t, T, { C, lib: R.lib, station: R.stations[T.kind], level, cfg }), seat);
      if (Q && Q.fig) Q.fig = Object.assign({ live: false }, Q.fig, { kind: T.kind, exam: true, english: false, hinted: false, revealed: false, stars: null });
      return Q;
    }
    function draft(t, topic, kind, level, day, seen, seat) {
      const own = ((X.only || {})[topic] || {})[kind] || {};
      const lv = own.level || level;
      const B = C.branches[lv];
      const cfg = Object.assign({}, B[kind], (X.override || {})[kind]);
      let best = null;
      for (let i = 0; i < (seat === null ? 5 : 8); i++) { // of a few drafts, keep the one least like the questions already on the paper
        const d = Object.assign(clone(day), { branch: lv });
        const job = station({ kind }).gen(t, cfg, Object.assign({}, B, X.area), false, d);
        for (const J of steps(Object.assign({ kind }, job))) {
          if (own.step && J.step !== own.step) continue;
          const Q = seat === null ? J : choices(t, J, lv, cfg, seat);
          if (!Q) continue;
          const T = Object.assign({ kind }, Q);
          const type = [kind, T.mode, T.step, T.form].join('|'), same = identity(T);
          const cost = (seen[type] || 0) + (seen[same] ? 1000 : 0) + t.rand() * 0.5;
          if (!best || cost < best.cost) best = { cost, T, d, type, same, level: lv };
        }
      }
      return best;
    }
    // The job asked for, or another job or level of the chapter when it would only repeat a question.
    function question(t, topic, kinds, kind, level, day, seen, seat) {
      const other = kinds.filter((k) => k !== kind);
      const plans = [kind, ...other].map((k) => [k, level]).concat(Object.keys(X.levels).map(Number).filter((l) => l !== level).flatMap((l) => kinds.map((k) => [k, l])));
      let best = null;
      for (const [k, l] of plans) {
        const x = draft(t, topic, k, l, day, seen, seat);
        if (!x) continue;
        if (!best || x.cost < best.cost - 500) best = x;
        if (best.cost < 1000) break;
      }
      seen[best.type] = (seen[best.type] || 0) + 1;
      seen[best.same] = 1;
      day.used = best.d.used;
      return Object.assign(best.T, { topic, level: best.level, exam: true, english: false, live: false, hinted: false, revealed: false, wrong: 0, stars: null, touched: false });
    }

    function fresh(o, t) {
      const P = paper(C, o.exam);
      const lv = levels(t, P.n);
      const style = o.style === 'choice' && C.choices ? 'choice' : 'hands';
      const seen = {};
      const tasks = [];
      let seats = []; // places for the right option: each is used equally often, in random order
      for (const [topic, n] of Object.entries(P.parts)) {
        const kinds = [...new Set(C.topics.find((x) => x.id === topic).stations)];
        const day = { topic, used: [] };
        const mine = lv.splice(0, n).sort((a, b) => a - b); // each part starts with its easier questions
        let deck = [];
        for (const level of mine) {
          if (!deck.length) deck = t.shuffle(kinds);
          if (!seats.length) seats = t.shuffle([0, 1, 2, 3]);
          tasks.push(question(t, topic, kinds, deck.pop(), level, day, seen, style === 'choice' ? seats.pop() : null));
        }
      }
      return { exam: P.id, style, kind: P.kind, minutes: P.minutes, tasks, i: 0, phase: 'task', fb: null, score: 0, timeUp: false, outcome: null };
    }

    // A four-choice question is answered with o:0 .. o:3.
    const own = (T) => (T.options ? T.options.map((_, j) => 'o:' + j) : station(T).actions(T, R.lib));
    const answered = (T) => (T.options ? T.pick !== null : T.touched && own(T).includes('submit'));
    const correct = (T) => (T.options ? T.pick === T.want : !!station(T).check(clone(T), R.lib).ok);

    function actions(S) {
      const ids = own(S.tasks[S.i]).filter((id) => id !== 'submit');
      S.tasks.forEach((_, j) => { if (j !== S.i) ids.push('go:' + j); });
      return ids.concat('handin', 'timeup').map((id) => ({ id }));
    }
    function mark(S) {
      for (const T of S.tasks) {
        T.answered = answered(T);
        T.ok = T.answered && correct(T);
        T.stars = T.ok ? 3 : 0;
      }
      S.score = S.tasks.filter((T) => T.ok).length;
      S.phase = 'done';
      S.outcome = 100 * S.score / S.tasks.length >= X.passPercent ? 'won' : 'lost';
    }
    function apply(S, act) {
      const id = act.id;
      if (id === 'handin' || id === 'timeup') { S.timeUp = id === 'timeup'; return mark(S); }
      if (id.startsWith('go:')) { S.i = Number(id.slice(3)); return; }
      const T = S.tasks[S.i];
      T.touched = true;
      if (T.options) { T.pick = Number(id.slice(2)); return; }
      if (R.shared && R.shared(T, id)) return;
      station(T).apply(T, id, R.lib);
    }
    // The question with the right answer filled in, and the message that explains it.
    function solution(T) {
      const c = clone(T);
      if (T.options) return { T: Object.assign(c, { pick: c.want, revealed: true }), key: null };
      const r = station(c).reveal(c, R.lib);
      Object.assign(c, r.shown, { revealed: true });
      return { T: c, key: r.key };
    }
    return {
      init: (o, t) => fresh(o, t),
      actions, apply, answered, solution,
      status: (S) => (S.phase === 'done' ? S.outcome : 'playing'),
      progress: (S) => (S.phase === 'done' ? S.score : 0.5 * S.tasks.filter(answered).length) / S.tasks.length,
      phase: (S) => (S.phase === 'done' ? 'done' : S.tasks[S.i].kind),
      stations: R.stations,
      lib: R.lib,
    };
  }

  KK.exam = { STYLES, papers, paper, breakdown, identity, makeExamRules };
})(typeof window !== 'undefined' ? window : globalThis);
