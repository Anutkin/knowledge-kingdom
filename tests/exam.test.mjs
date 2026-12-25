// Exam tests: every paper of every game has the right size and chapters, a correct student gets full marks,
// a blank paper gets none, nothing tells the student the answer while working, and random play never breaks a paper.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from './load.mjs';
const KK = load();
const games = { mathMarket: KK.makeMathMarketRules, englishVillage: KK.makeEnglishVillageRules, scienceLab: KK.makeScienceLabRules, mathTown: KK.makeMathTownRules };
const plain = (x) => JSON.parse(JSON.stringify(x));
const seeds = Number(process.env.SEEDS) || 40;
let papers = 0, questions = 0;

for (const [id, make] of Object.entries(games)) {
  const C = KK.content[id], X = C.exam;
  const day = make(C);
  const R = KK.exam.makeExamRules(C, day);
  const G = KK.createKernel(R).api;
  const all = KK.exam.papers(C);
  const lessons = C.topics.filter((x) => x.stations).map((x) => x.id);

  // ---- content
  assert.equal(new Set(all.map((p) => p.id)).size, all.length);
  assert.ok(Math.abs(Object.values(X.levels).reduce((a, b) => a + b, 0) - 1) < 1e-9, 'levels add up to 1');
  for (const x of lessons) assert.ok(all.some((p) => p.id === 'test-' + x), 'chapter test for ' + x);
  for (const p of all) {
    for (const x of Object.keys(p.parts)) assert.ok(lessons.includes(x), `${p.id}: chapter ${x}`);
    if (p.kind === 'mock') {
      assert.ok(p.minutes > 0 && p.n >= 20 && p.n <= 30, `${id} ${p.id}: ${p.n} questions, ${p.minutes} minutes`);
      for (const l of ['th', 'en']) assert.ok(KK.strings[l]['exam.paper.' + p.id]);
    } else assert.equal(p.minutes, null);
  }
  const [t1, t2, year] = ['term1', 'term2', 'year'].map((x) => Object.keys(all.find((p) => p.id === x).parts));
  assert.deepEqual([...t1, ...t2].sort(), year.slice().sort(), 'the year paper covers both terms');

  // ---- papers
  const right = (T) => { const ids = day.stations[T.kind].solve(T); return ids.slice(0, ids.indexOf('submit')); }; // this question's step only
  for (const p of all) for (let seed = 1; seed <= seeds; seed++) {
    const label = `${id} ${p.id} seed ${seed}`;
    papers++;
    G.reset({ seed, exam: p.id });
    const S = G.state();
    assert.equal(S.tasks.length, p.n, label);
    questions += p.n;
    for (const [topic, n] of Object.entries(p.parts)) {
      const mine = S.tasks.filter((T) => T.topic === topic);
      assert.equal(mine.length, n, label);
      mine.forEach((T) => assert.ok(C.topics.find((x) => x.id === topic).stations.includes(T.kind)));
      const only = (X.only || {})[topic] || {};
      mine.forEach((T) => { if (only[T.kind]?.step) assert.equal(T.step, only[T.kind].step); });
    }
    assert.ok(S.tasks.every((T) => !T.english && !T.live && !T.hinted), 'no help on the paper');
    assert.ok(!G.legalActions().some((a) => ['submit', 'hint'].includes(a.id)), 'no check and no hint button');

    // blank paper
    G.step('handin');
    assert.equal(G.state().score, 0, 'blank paper: ' + label);
    assert.equal(G.status(), 'lost');
    assert.equal(G.legalActions().length, 0);

    // full marks, answering from the last question to the first
    G.reset({ seed, exam: p.id });
    assert.deepEqual(G.state().tasks, S.tasks, 'a seed always gives the same paper');
    for (let j = p.n - 1; j >= 0; j--) {
      if (G.state().i !== j) assert.ok(G.step('go:' + j));
      const T = G.state().tasks[j];
      for (const a of right(T)) assert.ok(G.step(a), `legal ${a} in ${T.kind} ${T.step || T.mode || ''} (${label})`);
      const now = G.state();
      assert.ok(R.answered(now.tasks[j]), `answered ${T.kind}: ${label}`);
      assert.ok(now.fb === null && now.score === 0 && now.tasks[j].stars === null, 'no feedback while working');
    }
    const half = G.snapshot();
    G.step('timeup');
    const end = G.state();
    const missed = end.tasks.find((T) => !T.ok);
    assert.equal(end.score, p.n, `full marks ${label} ${missed && missed.kind + ' ' + missed.step}`);
    assert.equal(end.timeUp, true);
    assert.equal(G.status(), 'won');
    G.restore(half); G.step('handin');
    assert.equal(G.state().timeUp, false, 'a restored paper can be handed in');

    // the review shows an answer that would be marked right, with a message in both languages
    for (const T of S.tasks) {
      const sol = R.solution(T);
      assert.ok(day.stations[T.kind].check(plain(sol.T), day.lib).ok, `solution of ${T.kind} ${T.step || ''} is right: ${label}`);
      for (const l of ['th', 'en']) assert.ok(KK.strings[l]['exam.' + sol.key] || KK.strings[l][sol.key], sol.key);
    }
  }

  // No repeats: no two questions on a paper are the same.
  let twins = 0, count = 0;
  for (const p of all) for (let seed = 1; seed <= seeds; seed++) {
    G.reset({ seed, exam: p.id });
    const q = G.state().tasks.map(KK.exam.identity);
    twins += q.length - new Set(q).size; count += q.length;
  }
  assert.equal(twins, 0, `${id}: ${twins} of ${count} questions repeat on the same paper`);

  // Random play never breaks a paper.
  for (let seed = 1; seed <= 60; seed++) {
    G.reset({ seed, exam: all[seed % all.length].id });
    for (let n = 0; n < 300; n++) {
      const acts = G.legalActions().filter((a) => !['handin', 'timeup'].includes(a.id));
      assert.ok(G.step(acts[(seed * 31 + n * 17) % acts.length]));
    }
    G.step('handin');
    assert.ok(G.state().score <= G.state().tasks.length);
    assert.ok(Number.isFinite(G.progress()));
  }

  // ---- the result: chapters, weak topics and the record
  G.reset({ seed: 5, exam: 'term1' });
  const first = Object.keys(all[0].parts)[0];
  G.state().tasks.forEach((T, j) => { // only the first chapter is answered
    if (T.topic !== first) return;
    if (G.state().i !== j) G.step('go:' + j);
    right(G.state().tasks[j]).forEach((a) => G.step(a));
  });
  G.step('handin');
  const S = G.state(), groups = KK.exam.breakdown(C, S);
  assert.deepEqual(plain(groups.map((g) => [g.id, g.right, g.total, g.weak])), Object.entries(all[0].parts).map(([x, n]) => [x, x === first ? n : 0, n, x !== first]));
  const old = Object.assign(KK.progress.blankGame(), { xp: 95 }); delete old.exams; // a profile from before v0.7
  const r = KK.progress.applyExam(old, C, S, { when: '2026-12-24T00:00:00Z', usedSec: 61, topics: groups });
  assert.equal(r.xpGained, S.score * X.xpPerRight);
  assert.equal(r.levelAfter, 2);
  assert.equal(r.profile.exams.length, 1);
  assert.equal(r.profile.exams[0].score, S.score);
  assert.deepEqual(plain(r.profile.missions), {}, 'exams do not count for missions');
  assert.equal(old.exams, undefined, 'the old profile is not changed');
}

// Same strings in both languages with the same placeholders.
const keysOf = (f) => [...fs.readFileSync(new URL('../i18n/' + f, import.meta.url), 'utf8').matchAll(/^ {4}'([^']+)':/gm)].map((m) => m[1]);
assert.deepEqual(keysOf('exam.th.js'), keysOf('exam.en.js'));
for (const k of keysOf('exam.th.js')) {
  const vars = (s) => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join();
  assert.equal(vars(KK.strings.th[k]), vars(KK.strings.en[k]), k + ' placeholders');
}
console.log(`ok: exams, ${papers} papers with ${questions} questions across 4 games`);
