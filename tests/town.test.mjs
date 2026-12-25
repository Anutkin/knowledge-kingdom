// Math Town tests (Prathom 5): every job stays inside the curriculum limits, and its answer is worked out again here from the
// English words of the question, not from the game's own sums. Perfect play wins, wrong play is caught, random play ends.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from './load.mjs';
const KK = load();
const C = KK.content.mathTown, cur = KK.curriculum['th-p5-math'], R = KK.makeMathTownRules(C), G = KK.createKernel(R).api, ST = R.stations;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b) => Math.abs(a - b) < 1e-9;
const value = (s) => { const m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(s); return m ? Number(m[1] || 0) + m[2] / m[3] : Number(s); };
const nums = (s) => (s.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+ \d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?/g) || []).map(value);
const seen = {};
let jobs = 0;

// kind + mode (+ step) -> the answer from the numbers in the question
const SUM = {
  'juice add': (n) => n[0] + n[1], 'juice sub': (n) => n[0] - n[1],
  'cup of': (n) => n[0] * n[1], 'cup times': (n) => n[0] * n[1], 'cup divw': (n) => n[0] / n[1], 'cup tmix': (n) => n[0] * n[1], 'cup divf': (n) => n[0] / n[1], 'cup two': (n) => (n[0] + n[1]) * n[2],
  'post frac': (n) => n[0], 'cloth times': (n) => n[0] * n[1], 'cloth times2': (n) => n[0] * n[1], 'cloth share': (n) => n[0] / n[1], 'cloth whole': (n) => n[0] / n[1],
  'cloth ten': (n, T) => (T.up ? n[0] * n[1] : n[1] / n[0]), 'cloth two': (n) => n[2] - n[0] * n[1],
  'parcel total': (n, T) => n[0] + n[1] / C.units[T.unit].factor, 'parcel less': (n, T) => n[0] - n[1] / C.units[T.unit].factor,
  'tiles part': (n) => 100 * n[1] / n[0], 'tiles frac': (n) => 100 * n[0], 'tiles dec': (n) => 100 * n[0],
  'sale of': (n) => n[0] * n[1] / 100, 'sale off amt': (n) => n[0] * n[1] / 100, 'sale gain amt': (n) => n[0] * n[1] / 100, 'sale loss amt': (n) => n[0] * n[1] / 100,
  'sale off price': (n) => n[0] * (100 - n[1]) / 100, 'sale loss price': (n) => n[0] * (100 - n[1]) / 100, 'sale gain price': (n) => n[0] * (100 + n[1]) / 100,
  'rail gap': (n) => n[0], 'rail alt': (n) => n[0], 'rail inner': (n) => 180 - n[0], 'cross size': (n, T) => (T.rel === 'alt' ? n[1] : 180 - n[1]),
  'land area': (n) => n[0] * n[1], 'land height': (n) => n[0] / n[1], 'land perim': (n, T) => (T.rhombus ? 4 * n[0] : 2 * (n[0] + n[1])), 'land poly': (n) => (n[0] + n[1]) * n[2],
  'tank cubes': (n) => n[2] / (n[0] * n[1]), 'tank vol': (n) => n[0] * n[1] * n[2], 'tank litre': (n) => n[0] * n[1] * n[2] / 1000, 'tank level': (n) => n[2] * 1000 / (n[0] * n[1]),
};
const places = (v) => assert.ok(Number.isInteger(v) && v > 0, 'at most 3 decimal places: ' + v);

function answerOf(T) { // what the rules accept
  if (T.fr) return T.goal[0] / T.goal[1];
  if (T.knobs) return T.kind === 'post' ? T.knobs[0].want / 1000 : T.knobs[0].want;
  if (T.entries) return T.want[T.step || 'a'] / 1000;
}
function check(T) {
  jobs++;
  seen[T.kind + ' ' + (T.op || T.mode || T.ask || T.prop || '')] = 1;
  const label = `${T.kind} ${T.mode || ''} ${JSON.stringify(T)}`, say = C.say[T.kind];
  for (const step of T.steps || [T.step]) {
    const J = Object.assign(plain(T), { step }); if (step === undefined) delete J.step;
    if (T.kind === 'juice') J.pick = ST.juice.common(T);
    const q = say.ask(J).en, key = [T.kind, T.op || T.mode, step].filter((x) => x && !['a', 'cut', 'count', 'draw'].includes(x)).join(' ');
    for (const x of [say.ask(J), say.todo && say.todo(J), say.work(J, step || null), ...say.hint(J), say.unit && say.unit(J)]) if (x) for (const l of ['th', 'en']) assert.ok(x[l] && !/undefined|NaN|null|\[object/.test(x[l]), `${label}: ${x[l]}`);
    assert.ok(!/\b1 (notebooks|hours|buses|layers|litres|trays)\b/.test(q), q);
    if (T.kind === 'juice') { if (step === 'count') assert.ok(near(SUM[key](nums(q)), ST.juice.slices(J) / J.pick), label); }
    else if (SUM[key]) assert.ok(near(SUM[key](nums(q), T), answerOf(J)), `${label}: ${q} -> ${SUM[key](nums(q), T)}`);
    else if (T.kind === 'ratio') { const n = nums(q), per = /km on|bricks in/.test(q) ? n[0] / n[1] : n[1] / n[0]; assert.ok(near(per * n[2], answerOf(J)), label + q); }
    else assert.ok(['rank', 'graph', 'bars', 'quad', 'build', 'prism', 'post', 'cross', 'parcel'].includes(T.kind), 'answer not worked out: ' + key);
  }
  switch (T.kind) {
    case 'rank': { const v = T.want.map((i) => value(C.f.card(T.cards[i]))); assert.ok(v.every((x, i) => !i || (T.dir === 'up' ? x > v[i - 1] : x < v[i - 1])), label); break; }
    case 'juice': assert.ok(T.dens.filter((d) => d % T.a[2] === 0 && d % T.b[2] === 0).length >= 1 && T.dens.length >= 4 && ST.juice.slices(T, ST.juice.common(T) * 2) <= 99, label); break;
    case 'cup': assert.ok(T.goal[0] < 1000 && T.goal[1] < 1000 && T.goal[0] > 0, label); break;
    case 'post': if (T.mode === 'round') { const u = 10 ** (3 - T.places); assert.equal(T.knobs[0].want, Math.round(T.x / u) * u, label); assert.ok(T.x % u, label); } else assert.equal(1000 % T.d, 0); break;
    case 'cloth': Object.values(T.want).forEach(places); if (T.mode !== 'two') places(T.x); if (['share', 'whole'].includes(T.mode)) assert.ok(Number.isInteger(T.k), 'whole divisor'); break;
    case 'parcel': if (T.mode === 'make') { assert.equal(ST.parcel.fill(T).reduce((a, b) => a + b, 0), T.target, label); assert.ok(ST.parcel.fill(T).length <= 30); } else places(T.want.a); break;
    case 'graph': case 'bars': {
      const v = T.vals, q = T.q;
      assert.ok(v.flat().every((x) => Number.isInteger(x) && x > T.base && (x - T.base) / T.scale <= T.top), label);
      const want = { change: () => Math.abs(v[0][q] - v[0][q - 1]), range: () => Math.max(...v[0]) - Math.min(...v[0]), gap: () => Math.abs(v[0][q] - v[1][q]), both: () => v[0][q] + v[1][q], all: () => v.flat().reduce((a, b) => a + b, 0) }[T.ask]();
      assert.ok(want > 0 && T.want.read === want * 1000, label); break;
    }
    case 'ratio': assert.ok(Number.isInteger(T.unit * T.a / 1000), label); if (!C.ratios[T.r].parts) assert.equal(T.unit % 1000, 0); break;
    case 'tiles': assert.ok(Number.isInteger(T.pct) && T.pct > 0 && T.pct < 100, label); break;
    case 'sale': assert.ok(Object.values(T.want).every((x) => x > 0 && x % 1000 === 0), label); break;
    case 'cross': if (T.mode === 'sort') for (const [k, p] of Object.entries(T.pairs)) assert.equal(T.want[k] === 'yes', p.rel === 'alt' ? p.a === p.b : p.a + p.b === 180, label); break;
    case 'quad': assert.ok(T.goal.length > 0 && T.goal.length < T.shapes.length, label); break;
    case 'build': { const [p, q, d] = T.knobs.map((k) => k.want); assert.equal(ST.build.nameOf(T.mode, p, q, d), T.shape, label); break; }
    case 'land': assert.ok(T.s > T.h && (!T.rhombus || T.b === T.s), label); break;
    case 'prism': if (T.mode === 'parts') assert.equal(T.knobs[0].want, { faces: T.n + 2, edges: 3 * T.n, corners: 2 * T.n }[T.part]); break;
  }
}

function perfect(label) {
  for (let guard = 0; G.status() === 'playing' && guard < 5000; guard++) {
    const S = G.state();
    if (S.phase === 'feedback') { G.step('next'); continue; }
    const T = S.tasks[S.i];
    for (const a of ST[T.kind].solve(T)) assert.ok(G.step(a), `legal ${a} in ${T.kind} ${T.mode || ''} (${label})`);
  }
  assert.equal(G.status(), 'won', label);
  assert.ok(G.state().tasks.every((T) => T.stars === 3), 'full stars ' + label);
}
for (const branch of [1, 2, 3]) for (const { id } of C.topics) for (let seed = 1; seed <= (id === 'mixed' ? 200 : 80); seed++) {
  G.reset({ seed, branch, topic: id });
  G.state().tasks.forEach(check);
  perfect(`b${branch} ${id} s${seed}`);
}

// Every mode in levels.js is met, and a job never starts with the right answer in place.
for (const B of Object.values(C.branches)) for (const [kind, cfg] of Object.entries(B)) for (const m of cfg.modes || cfg.asks || cfg.props || []) assert.ok(seen[`${kind} ${m}`], `never generated: ${kind} ${m}`);
for (let seed = 1; seed <= 400; seed++) {
  G.reset({ seed, branch: 1 + seed % 3, topic: 'mixed' });
  while (G.status() === 'playing') { // Check at once, then keep trying the same wrong answer
    const S = G.state(), T = S.tasks[S.i], ids = G.legalActions().map((a) => a.id);
    if (S.phase === 'feedback') { assert.equal(T.stars, 0, `untouched ${T.kind} ${T.mode || ''} must not be right`); G.step('next'); continue; }
    if (ids.includes('submit')) { G.step('submit'); continue; }
    if (T.kind === 'rank') T.want.forEach((c, j) => { G.step('c' + T.want[(j + 1) % T.want.length]); G.step('p' + j); });
    else if (T.kind === 'juice') G.step('n:' + T.dens.find((d) => d % T.a[2] || d % T.b[2]));
    else if (T.kind === 'quad') G.step('s:' + T.shapes.find((s) => !T.goal.includes(s)));
    else if (T.bins) { G.step('c:' + T.items[0]); G.step('b:' + (T.want[T.items[0]] === 'yes' ? 'no' : 'yes')); }
    else if (T.tap === null) G.step('t:' + T.name[Object.keys(T.name).find((p) => ![T.from, T.to].includes(p))]);
    else if (T.on) G.step('p' + T.pieces[T.pieces.length - 1]);
    else for (const d of [7, 7, 7]) G.step('k' + d);
  }
  assert.equal(G.state().stars, 0);
  assert.equal(G.status(), 'lost');
}
// Random play always ends.
for (let seed = 1; seed <= 200; seed++) {
  G.reset({ seed, branch: 1 + seed % 3, topic: C.topics[seed % C.topics.length].id });
  let n = 0;
  for (; G.status() === 'playing' && n < 8000; n++) { const a = G.legalActions(), go = a.find((x) => ['submit', 'next'].includes(x.id)); G.step(go && n % 3 === 0 ? go : a[(seed * 31 + n * 17) % a.length]); }
  assert.notEqual(G.status(), 'playing');
}

// Fractions: any equal way of writing the answer is right.
const F = R.lib.frac, ok = (goal, w, n, d) => F.check({ goal, fr: { w, n, d } }).ok;
assert.ok(ok([7, 4], '1', '3', '4') && ok([7, 4], '', '7', '4') && ok([7, 4], '', '14', '8') && ok([2, 1], '2', '', '') && ok([2, 1], '', '4', '2'));
assert.ok(!ok([7, 4], '1', '4', '3') && !ok([7, 4], '1', '3', '') && !ok([1, 2], '', '1', '0'));

// Curriculum: every indicator and nearly every lesson is practised, and the hub can name them all.
const list = (f) => new Set(Object.values(C.stations).flatMap(f));
assert.equal(Object.keys(cur.indicators).length, 19);
assert.deepEqual([...list((s) => s.indicators)].sort(), Object.keys(cur.indicators).sort(), 'every indicator has a station');
const lessons = list((s) => s.textbook);
for (const l of lessons) assert.ok(cur.textbook.lessons[l], 'lesson ' + l);
assert.deepEqual(Object.keys(cur.textbook.lessons).filter((l) => !lessons.has(l)), ['b1-027', 'b2-033', 'b2-034', 'b2-042', 'b2-052'], 'lessons that are left out');
for (const m of C.missions) assert.ok(C.rewards[m.reward] && (C.stations[m.event.slice(0, -3)] || m.event.startsWith('day-')), m.id);

// Same strings in both languages with the same placeholders, and every key the rules use.
const keys = (l) => [...fs.readFileSync(new URL(`../i18n/math-town.${l}.js`, import.meta.url), 'utf8').matchAll(/^ {4}'([^']+)':/gm)].map((m) => m[1]);
assert.deepEqual(keys('th'), keys('en'));
for (const k of keys('th')) assert.equal(...['th', 'en'].map((l) => (KK.strings[l][k].match(/\{\w+\}/g) || []).sort().join()), k);
const src = ['rules.js', 'main.js', ...['stations', 'views'].flatMap((d) => fs.readdirSync(new URL('../games/math-town/' + d, import.meta.url)).map((f) => d + '/' + f))].map((f) => fs.readFileSync(new URL('../games/math-town/' + f, import.meta.url), 'utf8')).join('\n');
for (const [, k] of src.matchAll(/'((?:bad|ok|done|reveal)\.mt[\w-]*[a-z]|mt\.[\w.]*\w)'/g)) if (!/-(alt|inner)$/.test(k)) assert.ok(KK.strings.th[k] || k.endsWith('.'), k);
for (const k of Object.keys(C.stations)) for (const p of ['station.', 'skill.']) assert.ok(KK.strings.th[p + k]);
console.log(`ok: Math Town, ${jobs} jobs across ${Object.keys(C.stations).length} stations, answers worked out again from the questions`);
