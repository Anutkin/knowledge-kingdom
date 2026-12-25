// Four-choice exam tests: every question has four different options with exactly one right answer, in a mixed place.
// Where a question can be worked out from its own words, this file works it out again and compares.
// DUMP=mathMarket prints one example of every kind of question (OPTIONS_LANG=en for English).
import assert from 'node:assert/strict';
import { load } from './load.mjs';
const KK = load();
const games = { mathMarket: KK.makeMathMarketRules, englishVillage: KK.makeEnglishVillageRules, scienceLab: KK.makeScienceLabRules, mathTown: KK.makeMathTownRules };
const seeds = Number(process.env.SEEDS) || 40;
const plain = (x) => JSON.parse(JSON.stringify(x));

// "1 3/4 bags", "12,000 baht", "2 hours 5 minutes" as a number (null: not a number)
function value(s) {
  const x = s.replace(/,/g, '');
  let m = /^(\d+) hours?(?: (\d+) minutes?)?$/.exec(x); if (m) return m[1] * 60 + Number(m[2] || 0);
  m = /^(\d\d):(\d\d)$/.exec(x); if (m) return m[1] * 60 + Number(m[2]);
  m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(x); if (m) return Number(m[1] || 0) + m[2] / m[3];
  m = /^(\d+(?:\.\d+)?)(?: [a-z ]+)?$/i.exec(x); return m ? Number(m[1]) : null;
}
const numbers = (s) => (s.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+ \d+\/\d+|\d+\/\d+|\d\d:\d\d|\d+(?:\.\d+)?/g) || []).map(value);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const pairs = (a) => { let s = 0; for (let i = 0; i < a.length; i += 2) s += a[i] * a[i + 1]; return s; };
const angle = (d) => (d < 90 ? 'Acute' : d === 90 ? 'Right' : d < 180 ? 'Obtuse' : d === 180 ? 'Straight' : 'Reflex') + ' angle';
const place = (s) => { const [, d, n] = /digit (\d) in ([\d.,]+)\?/.exec(s), x = n.replace(/,/g, '').replace(/\.$/, ''); const i = x.indexOf(d), dot = x.includes('.') ? x.indexOf('.') : x.length; return d * 10 ** (i < dot ? dot - i - 1 : dot - i); };
const NEAR = { ten: 10, hundred: 100, thousand: 1e3, 'ten thousand': 1e4, 'hundred thousand': 1e5, million: 1e6 };
const round = (s) => { const [, n, u] = /Round ([\d,]+) to the nearest ([a-z ]+)\./.exec(s), k = NEAR[u]; return Math.floor(value(n) / k + 0.5) * k; };
const duration = (s) => { const m = /(?:(\d+) hours?)? ?(?:(\d+) minutes?)?/.exec(s); return Number(m[1] || 0) * 60 + Number(m[2] || 0); };
// kind + form -> the right value, worked out from the English words of the question
const MATH = {
  'bank add': (q, n) => sum(n), 'bank sub': (q, n) => Math.abs(n[0] - n[1]), 'bank place': place, 'bank round': round,
  'checkout basket': (q, n) => pairs(n), 'checkout times': (q, n) => pairs(n), 'checkout change': (q, n) => n[1] - n[0],
  'tag each': (q, n) => n[1] / n[0],
  'bakery add': (q, n) => sum(n), 'bakery sub': (q, n) => n[0] - n[1], 'bakery equal': (q, n) => n[0], 'bakery mixed': (q, n) => n[0], 'bakery improper': (q, n) => n[0],
  'scale add': (q, n) => sum(n.slice(1)), 'scale sub': (q, n) => n[0] - n[1], 'scale place': place,
  'clock end': (q, n) => n[0] + duration(/takes (.*?)\. When/.exec(q)[1]), 'clock start': (q) => value(/at (\d\d:\d\d)/.exec(q)[1]) - duration(/takes (.*?) and must/.exec(q)[1]),
  'clock units': (q, n) => n[0],
  'floor area': (q, n) => n[0] * n[1], 'floor perim': (q, n) => 2 * (n[0] + n[1]), 'floor area-side': (q, n) => n[0] / n[1], 'floor perim-side': (q, n) => n[0] / 2 - n[1],
  'floor square-perim': (q, n) => (n[0] / 4) ** 2, 'floor square-area': (q, n) => 4 * Math.sqrt(n[0]),
};
function checkMath(T, options, label) {
  const key = T.kind + ' ' + T.form, q = T.q.en, right = options[T.want], v = options.map(value);
  if (v.every((x) => x !== null) && !['floor grid'].includes(key)) assert.equal(new Set(v.map((x) => x.toFixed(6))).size, 4, `${label}: two options have the same value: ${options}`);
  if (/ compare$/.test(key)) { assert.equal(v[T.want], /smallest/.test(q) ? Math.min(...v) : Math.max(...v), label); return true; }
  if (key === 'angle kind') { assert.equal(right, angle(numbers(q)[0]), label); return true; }
  if (key === 'angle size') { const a = /an? (\w+) angle/.exec(q)[1]; options.forEach((o, i) => assert.equal(angle(parseInt(o)).toLowerCase() === a.toLowerCase() + ' angle', i === T.want, label + ' ' + o)); return true; }
  if (key === 'tray share') {
    const [n, size] = numbers(q);
    options.forEach((o, i) => { const [a, b] = numbers(o); assert.equal(a * size + b === n && b < size, i === T.want, `${label}: ${o}`); });
    return true;
  }
  if (!MATH[key]) return false;
  assert.ok(Math.abs(MATH[key](q, numbers(q)) - v[T.want]) < 1e-6, `${label}: ${q} -> ${right}, worked out ${MATH[key](q, numbers(q))}`);
  return true;
}

let questions = 0, worked = 0;
const seen = {};
for (const [id, make] of Object.entries(games)) {
  const C = KK.content[id], day = make(C), R = KK.exam.makeExamRules(C, day), G = KK.createKernel(R).api;
  for (const kind of new Set(C.topics.flatMap((x) => x.stations || []))) assert.equal(typeof C.choices[kind], 'function', `${id}: questions for ${kind}`);
  const forms = (seen[id] = {});
  for (const p of KK.exam.papers(C)) for (let seed = 1; seed <= seeds; seed++) {
    G.reset({ seed, exam: p.id, style: 'choice' });
    const S = G.state(), seats = [0, 0, 0, 0];
    assert.equal(S.style, 'choice');
    assert.equal(S.tasks.length, p.n);
    for (const [topic, n] of Object.entries(p.parts)) assert.equal(S.tasks.filter((T) => T.topic === topic).length, n, `${id} ${p.id} ${seed}`);
    S.tasks.forEach((T, j) => {
      const label = `${id} ${p.id} seed ${seed} question ${j + 1} (${T.kind} ${T.form})`;
      questions++;
      seats[T.want]++;
      forms[T.kind + ' ' + T.form] = forms[T.kind + ' ' + T.form] || T;
      assert.equal(T.options.length, 4, label);
      for (const l of ['th', 'en']) {
        const texts = T.options.map((o) => (typeof o === 'string' ? o : o[l]));
        assert.equal(new Set(texts.map((x) => x.trim().toLowerCase())).size, 4, `${label}: options differ: ${texts}`);
        for (const x of [...texts, T.q[l], T.why && T.why[l], T.ask, ...(T.text || [])]) if (x !== null && x !== undefined) assert.ok(x && !/undefined|NaN|null|\[object|\{\w+\}/.test(x), `${label}: "${x}"`);
        assert.ok(!/(^|\D )1 (times|nights|minutes|hours|metres|sandbags)\b/.test(l === 'en' ? T.q.en + ' ' + texts.join(' | ') : ''), `${label}: "1 ...s" in ${T.q.en} ${texts}`);
      }
      const o = T.options.map((x) => (typeof x === 'string' ? x : x.en));
      if (id === 'mathMarket' && checkMath(T, o, label)) worked++;
      assert.ok(T.pick === null && !T.live && !T.hinted && !T.english, label);
      if (T.fig) assert.ok(T.fig.exam && !T.fig.hinted, label);
    });
    assert.ok(Math.max(...seats) - Math.min(...seats) <= 1, `right answers are spread over the four places: ${seats}`);
    const q = S.tasks.map(KK.exam.identity);
    assert.equal(new Set(q).size, q.length, `${id} ${p.id} seed ${seed}: a question repeats`);

    // blank, all wrong, all right
    G.step('handin');
    assert.equal(G.state().score, 0);
    for (const shift of [1, 0]) {
      G.reset({ seed, exam: p.id, style: 'choice' });
      assert.deepEqual(G.state().tasks, S.tasks, 'a seed always gives the same paper');
      S.tasks.forEach((T, j) => {
        if (G.state().i !== j) assert.ok(G.step('go:' + j));
        assert.deepEqual(plain(G.legalActions().map((a) => a.id).filter((a) => a.startsWith('o:'))), ['o:0', 'o:1', 'o:2', 'o:3']);
        assert.ok(G.step('o:' + ((T.want + 2) % 4))); // the answer can be changed
        assert.ok(G.step('o:' + ((T.want + shift) % 4)));
        const now = G.state();
        assert.ok(R.answered(now.tasks[j]) && now.fb === null && now.score === 0, 'no feedback while working');
      });
      G.step('handin');
      assert.equal(G.state().score, shift ? 0 : p.n);
      assert.equal(G.status(), shift ? 'lost' : 'won');
    }
    assert.equal(R.solution(S.tasks[0]).T.pick, S.tasks[0].want);
  }
  // The other style is still the default, and the record says which one was used.
  G.reset({ seed: 1, exam: 'term1' });
  assert.equal(G.state().style, 'hands');
  assert.ok(G.state().tasks.every((T) => !T.options));
  G.reset({ seed: 1, exam: 'term1', style: 'choice' }); G.step('handin');
  const r = KK.progress.applyExam(KK.progress.blankGame(), C, G.state(), { when: '2026-12-24T00:00:00Z', usedSec: 1, topics: KK.exam.breakdown(C, G.state()) });
  assert.equal(r.profile.exams[0].style, 'choice');
}

// English: answers fit only their own question, and stories have their own wrong answers.
{
  const C = KK.content.englishVillage, { REPLY, STORY } = C.choiceData;
  assert.deepEqual(plain(Object.keys(REPLY).sort()), plain([...new Set(C.talks.map((x) => x.ask))].sort()), 'every question has its kinds of reply');
  assert.deepEqual(plain(Object.keys(STORY).sort()), plain(C.stories.map((x) => x.title).sort()), 'every story has wrong answers');
  for (const x of C.stories) assert.ok(STORY[x.title].length === 3 && !STORY[x.title].includes(x.say), x.title);
  const words = (x) => JSON.stringify(x).replace(/\\n/g, ' ').toLowerCase().match(/[a-z][a-z'-]*/g) || [];
  const known = new Set(Object.keys(C).filter((k) => !['choices', 'choiceData'].includes(k)).flatMap((k) => words(C[k])));
  assert.deepEqual([...new Set(words(Object.values(STORY)))].filter((w) => !known.has(w)), [], 'wrong answers use words from the game');
}
if (process.env.DUMP) for (const [k, T] of Object.entries(seen[process.env.DUMP]).sort()) {
  const l = process.env.OPTIONS_LANG || 'th';
  console.log(`[${k}] ${T.text ? T.text.join(' ') + ' || ' : ''}${T.q[l]} ${T.ask || ''}${T.fig ? ' (picture)' : ''}\n   ${T.options.map((o, i) => (i === T.want ? '*' : '') + (o[l] || o)).join(' | ')}`);
}
console.log(`ok: four-choice exams, ${questions} questions, ${worked} maths answers worked out again`);
