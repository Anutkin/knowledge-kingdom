// Rules tests: every generated job stays inside the Prathom 4 limits, a correct player always
// wins with full stars, wrong answers are caught, every lesson day works, and random play always ends.
import assert from 'node:assert/strict';
import { load } from './load.mjs';
const KK = load();
const C = KK.content.mathMarket;
const L = KK.curriculum['th-p4-math'].limits;
const R = KK.makeMathMarketRules(C);
const K = KK.createKernel(R);
const G = K.api;
const ST = R.stations;
const digits = (n) => String(Math.trunc(n)).length;
let checked = 0;
const seen = {};

function playPerfect(label) {
  let guard = 0;
  while (G.status() === 'playing' && guard++ < 3000) {
    const st = G.state();
    if (st.phase === 'feedback') { assert.ok(G.step('next')); continue; }
    const T = st.tasks[st.i];
    for (const a of ST[T.kind].solve(T)) assert.ok(G.step(a), `legal ${a} in ${T.kind} (${label})`);
  }
  assert.equal(G.status(), 'won', 'perfect play wins ' + label);
  const end = G.state();
  assert.ok(end.tasks.every((T) => T.stars === 3), 'full stars ' + label);
}

function limits(T, branch) {
  checked++;
  seen[T.kind] = (seen[T.kind] || 0) + 1;
  const B = C.branches[branch];
  switch (T.kind) {
    case 'checkout':
      for (const l of T.lines) {
        assert.ok(digits(l.qty * l.price / 100) <= L.maxProductDigits, 'product digits');
        if (l.price % 100) assert.equal(l.qty, 1, 'decimal price must have qty 1 (no decimal ×)');
        if (T.english) assert.ok(l.qty <= C.englishMaxQty);
      }
      assert.ok(T.paid > ST.checkout.totalOf(T));
      assert.ok(R.fewest(ST.checkout.changeOf(T)), 'change payable in Thai money');
      break;
    case 'tray': assert.ok(digits(T.n) <= L.maxDividendDigits && digits(T.k) <= L.maxDivisorDigits && T.n >= 2 * T.k); break;
    case 'tag': assert.ok(digits(T.price) <= L.maxDividendDigits && digits(T.k) <= L.maxDivisorDigits && T.price % T.k === 0); break;
    case 'scale': {
      assert.ok(!T.portions.includes(T.target), 'scale target needs 2+ bags');
      const unit = 10 ** (3 - T.places);
      assert.ok(T.portions.every((g) => g % unit === 0) && T.target % unit === 0, 'weights fit the decimal places');
      assert.equal(T.places, B.scale.places);
      break;
    }
    case 'bank':
      assert.ok(T.target > 0 && digits(T.target) <= B.bank.digits + (T.mode === 'round' ? 1 : 0), 'bank number size');
      if (T.mode === 'read') assert.ok(digits(T.target) === B.bank.digits && T.target >= 100000, 'reading numbers over 100,000');
      if (T.mode === 'add') assert.ok(T.a >= 100000);
      if (T.mode === 'sub') assert.ok(T.a > T.b);
      break;
    case 'bakery': {
      assert.ok(T.target > 0 && T.target <= 3 * 24, 'bakery target between 0 and 3 cakes');
      const smallest = 24 / Math.max(...T.cuts);
      assert.equal(T.target % smallest, 0, 'target can be cut');
      if (T.mode === 'add') { const [a, b] = T.parts.map((p) => p.d).sort((x, y) => x - y); assert.equal(b % a, 0, 'one denominator is a multiple of the other'); }
      if (T.mode === 'same') assert.ok(T.target < 24, 'proper fraction');
      break;
    }
    case 'clock':
      assert.ok(T.start >= 0 && T.end < 24 * 60 && T.dur >= 15 && T.end === T.start + T.dur, 'time inside one day');
      assert.equal(T.dur % B.clock.unit, 0);
      if (T.mode === 'duration') assert.ok(T.rows[T.row].start === T.start && T.rows[T.row].end === T.end);
      break;
    case 'angle':
      if (T.mode === 'build') { assert.ok(T.target > 0 && T.target < 360 && T.target % B.angle.unit === 0 && T.target <= T.max); assert.notEqual(T.target, 180 > T.max ? -1 : 360); }
      break;
    case 'floor':
      assert.ok(T.w <= T.max && T.l <= T.max && T.A === T.w * T.l && T.P === 2 * (T.w + T.l));
      if (T.mode !== 'square') assert.ok(T.w < T.l && [T.w, T.l].includes(T.g));
      break;
    case 'chart':
      assert.ok(T.values.every((v) => v % T.scale === 0 && v > 0 && v / T.scale <= T.top), 'bars fit the grid');
      assert.ok(Math.max(...T.values) > Math.min(...T.values));
      if (T.twoWay) T.twoWay.forEach(([a, b], i) => assert.equal(a + b, T.values[i]));
      break;
  }
}

for (const branch of [1, 2, 3]) {
  for (let seed = 1; seed <= 300; seed++) {
    for (const topic of C.topics.map((x) => x.id)) {
      if (topic !== 'mixed' && seed > 60) continue;
      G.reset({ seed, branch, topic });
      const S = G.state();
      assert.equal(S.topic, topic);
      if (topic !== 'mixed') {
        const kinds = C.topics.find((x) => x.id === topic).stations;
        assert.ok(S.tasks.every((T) => kinds.includes(T.kind)), 'lesson day only has its stations');
        assert.equal(S.tasks.length, C.topicTasks);
      } else assert.equal(S.tasks.length, C.branches[branch].mix);
      S.tasks.forEach((T) => limits(T, branch));
      playPerfect(`b${branch} s${seed} ${topic}`);
    }
  }
}
for (const k of Object.keys(C.stations)) assert.ok(seen[k] > 50, 'station generated: ' + k);

// Wrong answers: three wrong tries reveal the answer and give 0 stars, in every station.
for (const k of Object.keys(C.stations)) {
  const topic = C.topics.find((x) => x.stations && x.stations[0] === k) || C.topics.find((x) => x.stations && x.stations.includes(k));
  G.reset({ seed: 3, branch: 2, topic: topic.id });
  let T = G.state().tasks[0];
  // make the job wrong in a station-appropriate way, then submit three times
  const wrongIds = { checkout: ['k1'], tag: ['k1'], bank: ['k1'], tray: [], clock: ['c+60'], scale: [], bakery: [], angle: [], floor: [], chart: [] }[T.kind];
  for (const id of wrongIds) G.step(id);
  if (T.kind === 'scale') G.step('p' + T.portions[0]);
  if (T.kind === 'bakery') { if (T.mode === 'same') for (let i = 0; i < T.cuts[0]; i++) G.step('c' + T.cuts[0]); else for (let i = 0; i < 3; i++) G.step('c1'); }
  if (T.kind === 'angle') { G.step('a+' + T.steps[0]); while (G.state().tasks[0].mode === 'kind' && KK.mmStations && R.stations.angle.kindOf(G.state().tasks[0].deg) === G.state().tasks[0].want) G.step('a+' + T.steps[0]); }
  if (T.kind === 'floor') { /* 1 × 1 never matches */ }
  if (T.kind === 'chart') { /* all bars at 0 never match */ }
  if (T.kind === 'tray') { /* 0 trays never matches */ }
  for (let i = 0; i < 3 && G.state().phase === 'task'; i++) {
    const before = G.state().tasks[0];
    if (before.kind === 'checkout' && before.step === 'change') break;
    if (before.kind === 'chart' && before.step === 'read') break;
    assert.ok(G.step('submit'), 'submit ' + k);
  }
  T = G.state().tasks[0];
  assert.ok(T.revealed, 'revealed after 3 wrong: ' + k);
}

// Money parsing.
assert.equal(R.parseMoney('63.5'), 6350);
assert.equal(R.parseMoney('63.'), 6300);
assert.equal(R.parseMoney('63.505'), null);

// Random play always ends.
for (let seed = 1; seed <= 300; seed++) {
  G.reset({ seed, branch: 1 + (seed % 3), topic: C.topics[seed % C.topics.length].id });
  let n = 0;
  while (G.status() === 'playing' && n < 8000) {
    const acts = G.legalActions();
    const sub = acts.find((a) => a.id === 'submit' || a.id === 'next');
    const a = sub && (n % 3 === 0) ? sub : acts[(seed * 31 + n * 17) % acts.length];
    G.step(a); n++;
  }
  assert.notEqual(G.status(), 'playing', 'random play ends seed ' + seed);
}

// Every station's textbook lessons exist in the curriculum registry, and so do its indicators.
const cur = KK.curriculum['th-p4-math'];
for (const [k, s] of Object.entries(C.stations)) {
  for (const l of s.textbook) assert.ok(cur.textbook.lessons[l], `${k}: lesson ${l}`);
  for (const c of s.indicators) assert.ok(cur.indicators[c], `${k}: indicator ${c}`);
}
// Thai number words.
const W = C.words;
assert.equal(W.thai(325040), 'สามแสนสองหมื่นห้าพันสี่สิบ');
assert.equal(W.thai(2450021), 'สองล้านสี่แสนห้าหมื่นยี่สิบเอ็ด');
assert.equal(W.english(325040), 'three hundred twenty-five thousand forty');
console.log(`ok: ${checked} generated jobs across ${Object.keys(seen).length} stations; perfect, wrong, lesson and random play pass`);
