// Science Lab tests: every generated job has one clear answer and stays inside the Prathom 4 limits,
// a correct player always wins with full stars, wrong answers are caught and random play always ends.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from './load.mjs';
const KK = load();
const C = KK.content.scienceLab;
const cur = KK.curriculum['th-p4-science'];
const L = cur.limits;
const R = KK.makeScienceLabRules(C);
const G = KK.createKernel(R).api;
const ST = R.stations;
const seen = {};
let jobs = 0;

// ---- content ---------------------------------------------------------------------------------
const usedCodes = new Set(), usedLessons = new Set();
for (const [k, s] of Object.entries(C.stations)) {
  assert.ok(ST[k], 'station has rules: ' + k);
  s.indicators.forEach((i) => { assert.ok(cur.indicators[i], `${k}: indicator ${i}`); usedCodes.add(i); });
  s.textbook.forEach((l) => { assert.ok(cur.textbook.lessons[l], `${k}: lesson ${l}`); usedLessons.add(l); });
  assert.ok(s.words.length >= 2);
  assert.ok(C.topics.some((x) => x.stations && x.stations.includes(k)), 'a lesson uses ' + k);
  for (const b of [1, 2, 3]) assert.ok(C.branches[b][k], `${k} area ${b}`);
}
assert.equal(usedCodes.size, Object.keys(cur.indicators).length, 'every indicator has a station');
assert.equal(usedLessons.size, Object.keys(cur.textbook.lessons).length, 'every IPST lesson has a station');
const emitted = Object.keys(C.stations).map((k) => k + '-ok').concat('day-won', 'day-perfect', 'day-done');
for (const m of C.missions) { assert.ok(emitted.includes(m.event), m.id); assert.ok(C.rewards[m.reward], m.reward); }
assert.equal(Object.keys(C.rewards).length, C.missions.length);
assert.equal(C.titles.th.length, C.levels.length);
assert.equal(C.titles.en.length, C.levels.length);
// Every content record has both languages.
(function walk(x, path) {
  if (!x || typeof x !== 'object') return;
  if ('th' in x || 'en' in x) if (!Array.isArray(x.th)) for (const l of ['th', 'en']) assert.ok(typeof x[l] === 'string' && x[l].trim(), `${path}.${l}`);
  if (typeof x.th === 'string') { assert.match(x.th, /[฀-๿]|°C|\d/, path + ' is Thai'); assert.doesNotMatch(x.en, /[฀-๿]/, path + ' is English'); }
  for (const [k, v] of Object.entries(x)) walk(v, path + '.' + k);
})(C, 'content');
// Same UI strings in both languages with the same {placeholders}, and every key the code asks for exists.
const read = (f) => fs.readFileSync(new URL('../i18n/' + f, import.meta.url), 'utf8');
const keysOf = (f) => [...read(f).matchAll(/^ {4}'([^']+)':/gm)].map((m) => m[1]);
assert.deepEqual(keysOf('science-lab.th.js'), keysOf('science-lab.en.js'));
assert.equal(new Set(keysOf('science-lab.th.js')).size, keysOf('science-lab.th.js').length, 'no key twice');
for (const other of ['th.js', 'english-village.th.js']) for (const k of keysOf('science-lab.th.js')) assert.ok(!keysOf(other).includes(k), 'key not used by another game: ' + k);
for (const k of keysOf('science-lab.th.js')) {
  const vars = (s) => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join();
  assert.equal(vars(KK.strings.th[k]), vars(KK.strings.en[k]), k + ' placeholders');
}
const has = (k) => assert.ok(KK.strings.th[k] !== undefined && KK.strings.en[k] !== undefined, 'string ' + k);
for (const x of C.topics) has('topic.' + x.id);
for (const k of Object.keys(C.stations)) ['station.', 'skill.', 'done.'].forEach((p) => has(p + k));
// Science facts the data must respect
assert.ok(Object.values(C.living).every((x) => x.kind !== 'animal' || x.group === null || C.groups[x.group]));
for (const g of Object.keys(C.groups)) assert.ok(Object.values(C.living).filter((x) => x.group === g && !x.tricky).length >= 3, 'three clear examples of ' + g);
const P = Object.values(C.planets);
P.slice(1).forEach((p, i) => assert.ok(p.km > P[i].km && p.days > P[i].days, 'planets go outwards: ' + p.en));
for (const r of C.races) assert.ok(Math.abs(r.earth * 365 / C.planets[r.planet].days - r.laps) < 0.45, `race ${r.planet} ${r.earth}`);
for (const x of C.experiments) {
  assert.equal(x.vars[0].id, x.test);
  assert.equal(x.vars.length, 4);
  assert.equal(x.not.length, 2);
}

// ---- generated jobs --------------------------------------------------------------------------
function inspect(T, branch) {
  jobs++;
  const id = T.kind + (T.mode ? '/' + T.mode : '') + branch;
  seen[id] = (seen[id] || 0) + 1;
  if (T.items) {
    assert.equal(new Set(T.items).size, T.items.length, 'cards differ');
    assert.equal(T.items.length, T.kind === 'mystery' ? T.items.length : C.branches[branch][T.kind].n, `${T.kind} card count`);
    assert.equal(new Set(Object.values(T.want)).size, T.bins.length, `${T.kind} ${T.mode}: no empty group`);
    T.items.forEach((x) => assert.ok(T.bins.includes(T.want[x])));
  }
  if (T.cards) {
    const used = T.want.filter((c) => c !== null);
    assert.equal(used.length, T.want.length);
    assert.equal(new Set(used).size, used.length);
    assert.ok(used.every((c) => c >= 0 && c < T.cards.length));
  }
  if (T.steps) {
    assert.ok(T.want >= T.lo && T.want <= T.hi && T.val !== T.want, `${id}: ${T.want} can be set`);
    assert.ok(T.want % Math.min(...T.steps) === 0, id + ' reachable');
    assert.ok(T.want <= L.maxNumber);
  }
  switch (T.kind) {
    case 'measure': {
      const D = C.tools[T.tool], M = C.measures[T.item];
      assert.equal(M.tool, T.tool);
      assert.ok(T.want >= M.lo && T.want <= M.hi && T.from + T.want <= D.max, 'fits on the scale');
      assert.equal(new Set(T.tools).size, 5);
      break;
    }
    case 'fair': {
      assert.ok(!ST.fair.fairTest(T), 'does not start solved');
      assert.equal(Object.keys(T.a).length, C.branches[branch].fair.vars);
      assert.equal(ST.fair.actions(T).filter((a) => a !== 'submit').length, T.order.length * (T.both ? 2 : 1));
      break;
    }
    case 'mystery':
      assert.equal(T.want.length, 2);
      assert.equal(T.offer.length, C.branches[branch].mystery.offer);
      for (const x of T.offer) assert.equal(C.living[x].group === T.group, T.want.includes(x), 'only the answers belong to the group');
      assert.ok(!T.offer.includes(T.animal));
      break;
    case 'leaf': assert.ok(T.items.some((x) => /leaf|morning|green|white/.test(x)), 'a leaf in every job'); break;
    case 'weigh':
      if (T.mode === 'load') assert.ok(T.target > 0 && T.target <= 100 && ST.weigh.pack(T), 'bags reach the target on a 10 N scale');
      if (T.mode === 'mass') assert.equal(T.want / 10, T.grams / 100 * L.newtonsPer100g);
      break;
    case 'fall': assert.equal(new Set(T.at).size, T.at.length); break;
    case 'cart': { const sums = T.want.map((c) => T.cards[c].sum); sums.forEach((s, i) => { assert.ok(!i || s > sums[i - 1], 'one order'); assert.equal(s, T.cards[T.want[i]].bags.reduce((a, b) => a + b)); }); break; }
    case 'light':
      if (T.mode === 'job') T.cards.forEach((c, i) => T.jobs.forEach((j, k) => assert.equal(C.panes[c].see === C.paneJobs[j].see, T.want[k] === i, 'one sheet per job')));
      break;
    case 'bench':
      if (T.mode === 'hard') { // the scratch marks alone give one order
        assert.equal(T.marks.length, T.cards.length - 1);
        const loses = Object.fromEntries(T.marks.map(([a, b]) => [b, a]));
        T.want.forEach((c, j) => assert.equal(loses[T.cards[c]], j ? T.cards[T.want[j - 1]] : undefined));
      }
      break;
    case 'product': {
      const parts = C.products[T.product].parts;
      T.cards.forEach((m, i) => parts.forEach((p, j) => assert.equal(ST.product.fits(m, p), T.want[j] === i, `${m} for ${p.en}`)));
      break;
    }
    case 'pour': if (T.levels) assert.ok(T.levels.at(-1) <= 100 && T.want === T.levels.at(-1) - T.levels.at(-2)); break;
    case 'moon':
      if (T.mode === 'next') assert.ok(ST.moon.nights(T.from, T.phase) > 0);
      if (T.mode === 'order') { assert.equal(T.cards[T.want[0]], T.from); T.want.forEach((c, j) => assert.equal(T.cards[c], (T.from + j) % 8)); }
      break;
    case 'sky': {
      const run = T.want.map((c) => T.cards[c]); // left to right
      const fromEast = T.facing === 'south' ? run : run.slice().reverse();
      assert.equal(fromEast[0], T.rise);
      assert.equal(fromEast.at(-1), T.set);
      assert.equal((T.set - T.rise + 1440) % 1440, 720);
      break;
    }
    case 'planets':
      if (T.mode !== 'race') T.want.forEach((c, j) => assert.ok(!j || C.planets[T.cards[c]].days > C.planets[T.cards[T.want[j - 1]]].days));
      break;
  }
}
function playPerfect(label) {
  let guard = 0;
  while (G.status() === 'playing' && guard++ < 3000) {
    const st = G.state();
    if (st.phase === 'feedback') { has(st.fb.key); assert.ok(G.step('next')); continue; }
    const T = st.tasks[st.i];
    for (const a of ST[T.kind].solve(T)) assert.ok(G.step(a), `legal ${a} in ${T.kind}/${T.mode} (${label})`);
  }
  assert.equal(G.status(), 'won', 'perfect play wins ' + label);
  assert.ok(G.state().tasks.every((T) => T.stars === 3), 'full stars ' + label);
}
for (const branch of [1, 2, 3]) for (let seed = 1; seed <= 300; seed++) for (const { id: topic, tasks } of C.topics) {
  G.reset({ seed, branch, topic });
  const S = G.state();
  assert.equal(S.topic, topic);
  assert.equal(S.tasks.length, topic === 'mixed' ? C.branches[branch].mix : tasks || C.topicTasks);
  S.tasks.forEach((T) => inspect(T, branch));
  // a day never repeats an experiment, a product or a mystery group before all were used
  for (const [kind, key, all] of [['fair', 'x', C.experiments.length], ['product', 'product', C.products.length], ['mystery', 'group', 5]]) {
    const got = S.tasks.filter((T) => T.kind === kind).map((T) => T[key]);
    if (got.length <= all) assert.equal(new Set(got).size, got.length, 'no repeat of ' + kind);
  }
  playPerfect(`b${branch} s${seed} ${topic}`);
}
for (const k of Object.keys(C.stations)) for (const b of [1, 2, 3]) for (const m of C.branches[b][k].modes || (k === 'cart' ? ['start', 'stop'] : [''])) assert.ok(seen[k + (m && '/' + m) + b] > 50, `generated: ${k} ${m} area ${b}`);

// ---- known answers, worked out by hand -------------------------------------------------------
assert.equal(ST.fall.down(0), 4); // on top of the Earth things fall down the page
assert.equal(ST.fall.down(2), 6); // on the right side they fall to the left
assert.equal(C.phases[(0 + 4) % 8].look.en, 'full moon');
assert.equal(ST.moon.nights(6, 2), 15); // waning day 8 -> waxing day 8
assert.equal(ST.moon.nights(4, 0), 15);

// ---- wrong, messy and random play ------------------------------------------------------------
const rng = (seed) => { let r = seed; return (n) => { r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff; return (r >> 8) % n; }; };
for (let seed = 1; seed <= 900; seed++) { // from any messy state the solver still finds the answer
  G.reset({ seed, branch: 1 + (seed % 3), topic: C.topics[seed % C.topics.length].id });
  const rnd = rng(seed);
  for (let task = 0; G.status() === 'playing' && task < 20; task++) {
    for (let i = 0; i < 9; i++) { const a = G.legalActions().filter((x) => !['submit', 'next', 'hint'].includes(x.id)); if (a.length) G.step(a[rnd(a.length)].id); }
    let S = G.state();
    for (let step = 0; step < 4 && S.phase === 'task'; step++) { for (const a of ST[S.tasks[S.i].kind].solve(S.tasks[S.i])) if (S.phase === 'task') assert.ok(G.step(a), `${a} legal after a mess in ${S.tasks[S.i].kind}/${S.tasks[S.i].mode}`); S = G.state(); }
    assert.equal(S.tasks[S.i].stars, 3, 'solver repairs ' + S.tasks[S.i].kind);
    G.step('next');
  }
  assert.equal(G.status(), 'won');
}
const shown = new Set(), messages = new Set();
for (let seed = 1; seed <= 900; seed++) { // three wrong tries always show the answer, give 0 stars and move on
  G.reset({ seed, branch: 1 + (seed % 3), topic: C.topics[seed % C.topics.length].id });
  const rnd = rng(seed);
  let n = 0;
  while (G.status() === 'playing' && n++ < 4000) {
    const S = G.state();
    if (S.fb) { has(S.fb.key); messages.add(S.fb.key); }
    if (S.phase === 'feedback') { const T = S.tasks[S.i]; if (T.revealed) { shown.add(T.kind + (T.mode ? '/' + T.mode : '')); assert.equal(T.stars, 0); } G.step('next'); continue; }
    const other = G.legalActions().filter((x) => x.id !== 'submit');
    if (rnd(3) && other.length) G.step(other[rnd(other.length)].id); else if (!G.step('submit')) G.step(other[0].id);
  }
  assert.notEqual(G.status(), 'playing', 'random play ends');
}
for (const k of Object.keys(seen)) assert.ok(shown.has(k.slice(0, -1)), 'answer shown after 3 wrong tries: ' + k);
for (const k of keysOf('science-lab.th.js').filter((x) => /^(bad|reveal)\./.test(x))) if (!messages.has(k)) console.log('note: message not met in random play: ' + k);

// ---- progress --------------------------------------------------------------------------------
G.reset({ seed: 5, branch: 3, topic: 'mixed' });
playPerfect('progress');
const p = KK.progress.applyDay(KK.progress.blankGame(), C, G.state(), '2026-12-23');
assert.equal(p.profile.xp, p.xpGained);
console.log(`ok: Science Lab, ${jobs} generated jobs across ${Object.keys(C.stations).length} stations`);
