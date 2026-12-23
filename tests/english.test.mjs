// English Village tests: every generated job has one clear answer, stays inside the Prathom 4 limits,
// a correct player always wins with full stars, wrong answers are caught and random play always ends.
import assert from 'node:assert/strict';
import { load } from './load.mjs';
const KK = load();
const C = KK.content.englishVillage;
const cur = KK.curriculum['th-p4-english'];
const L = cur.limits;
const R = KK.makeEnglishVillageRules(C);
const G = KK.createKernel(R).api;
const ST = R.stations;
const plain = (x) => JSON.parse(JSON.stringify(x)); // values cross a vm boundary
const vocabulary = new Set();
const seen = {};
let jobs = 0;

// ---- content ---------------------------------------------------------------------------------
for (const [k, s] of Object.entries(C.stations)) {
  assert.ok(ST[k], 'station has rules: ' + k);
  s.indicators.forEach((i) => assert.ok(cur.indicators[i], `${k}: indicator ${i}`));
  s.textbook.forEach((l) => assert.ok(cur.textbook.lessons[l], `${k}: lesson ${l}`));
}
for (const x of C.talks) {
  const split = (s) => s.replace(/[.!?]$/, '').toLowerCase().split(' ').sort().join(' ');
  for (const a of x.alt || []) assert.equal(split(a), split(x.say), 'other word order uses the same words: ' + a);
  if (x.b === 3) assert.ok(x.extra && !x.say.toLowerCase().split(' ').includes(x.extra), 'spare word is really spare: ' + x.say);
}
for (const x of C.stories) {
  const split = (s) => s.replace(/[.!?]$/, '').toLowerCase().split(' ').sort().join(' ');
  for (const a of x.alt || []) assert.equal(split(a), split(x.say), 'other word order uses the same words: ' + a);
  if (x.b.includes(3)) assert.ok(x.extra && !x.say.toLowerCase().split(' ').includes(x.extra), 'spare word is really spare: ' + x.say);
  assert.ok(!/,/.test(x.say), 'no commas on tiles');
  assert.equal(new Set(x.scenes.map((s) => s[0])).size, x.scenes.length, 'pictures differ: ' + x.title);
  assert.equal(new Set(x.scenes.map((s) => s[1])).size, x.scenes.length, 'captions differ: ' + x.title);
}
for (const u of Object.keys(C.spelling)) for (const b of [1, 2, 3]) assert.ok(C.stories.some((x) => x.u === u && x.b.includes(b)), `a story for ${u} area ${b}`);
for (const [k, f] of Object.entries(C.festivals)) f.items.forEach((p) => assert.ok(C.party[p], `${k}: ${p}`));
for (const [u, list] of Object.entries(C.spelling)) for (const b of [1, 2, 3]) {
  const [lo, hi] = C.branches[b].spell.len;
  assert.ok(list.filter(([w]) => w.length >= lo && w.length <= hi).length >= 2, `two spelling words for ${u} area ${b}`);
  assert.ok(C.talks.filter((x) => x.u === u && x.b === b).length >= 3, `three replies for ${u} area ${b}`);
  list.forEach(([w]) => assert.match(w, /^[a-z]+$/));
}
const emitted = Object.keys(C.stations).map((k) => k + '-ok').concat('listen-ok', 'day-won', 'day-perfect', 'day-done');
for (const m of C.missions) { assert.ok(emitted.includes(m.event), m.id); assert.ok(C.rewards[m.reward], m.reward); }
assert.equal(C.titles.th.length, C.levels.length);
assert.equal(C.titles.en.length, C.levels.length);
// Both UI languages have the same English Village strings, with the same {placeholders}.
for (const [k, th] of Object.entries(KK.strings.th)) {
  if (!/^(ev|talk|spell|family|room|walk|day|cafe|clinic|club|dress|zoo|festival|story|craft|herb|recycle)\.|\.(u\d|stories|talk|spell|family|room|walk|day|cafe|clinic|club|dress|zoo|festival|story|craft|herb|recycle)/.test(k)) continue;
  const en = KK.strings.en[k];
  assert.ok(en !== undefined, 'English string for ' + k);
  for (const v of en.match(/\{\w+\}/g) || []) assert.ok(th.includes(v), `${k} uses ${v} in both languages`);
}
// English helpers
const say = C.say;
assert.deepEqual(plain([1, 2, 3, 12, 20, 21, 22, 23, 30, 31].map(say.ordinal)), ['first', 'second', 'third', 'twelfth', 'twentieth', 'twenty-first', 'twenty-second', 'twenty-third', 'thirtieth', 'thirty-first']);
assert.deepEqual(plain([1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 30].map(say.ordinalShort)), ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '23rd', '30th']);
assert.equal(say.time(360), "six o'clock");
assert.equal(say.time(12 * 60 + 30, true), 'twelve thirty p.m.');
assert.equal(say.time(18 * 60 + 45, true), 'six forty-five p.m.');

// ---- generated jobs --------------------------------------------------------------------------
function inspect(T, branch) {
  jobs++;
  seen[T.kind + branch] = (seen[T.kind + branch] || 0) + 1;
  const text = T.lines.concat(T.doctor || [], T.kind === 'talk' ? [C.talks[T.talk].say] : [], T.kind === 'story' ? [C.stories[T.story].title + '.', C.stories[T.story].ask, C.stories[T.story].say] : [],
    T.mode === 'three' ? T.items.map((x) => C.greenActs[x].en) : []).join(' ');
  assert.ok(!/undefined|null|\{|NaN|\ba [aeio]|\.\.|\s\s/.test(text), 'clean English: ' + text);
  for (const s of text.split(/[.!?]\s/)) assert.ok(s.split(' ').length <= L.maxSentenceWords, 'short sentence: ' + s);
  for (const w of text.toLowerCase().match(/[a-z][a-z'-]*/g) || []) vocabulary.add(w);
  if (T.kind === 'spell') vocabulary.add(T.answers[0].join(''));
  T.gloss.forEach(([a, b]) => assert.ok(a && b, 'word list pair in ' + T.kind));
  if (branch === 1) assert.equal(T.listen, false);
  if (T.cards) {
    assert.equal(new Set(T.cards).size, T.cards.length, 'cards differ');
    const used = T.want.filter((c) => c !== null);
    assert.equal(new Set(used).size, used.length);
    assert.ok(used.every((c) => c >= 0 && c < T.cards.length));
  }
  switch (T.kind) {
    case 'club': { // solve the clues by brute force: exactly one way to seat the friends
      const like = {}, dislike = {};
      const id = (s) => T.slots.find((x) => s.includes(C.hobbies[x].en));
      for (const name of T.cards) {
        const about = T.lines.find((l) => l.includes(name));
        const no = /(?:doesn't like) ([^.,]+)/.exec(about), yes = /(?:likes|activity is|enjoys) ([^.,]+)/.exec(about);
        if (no) dislike[name] = id(no[1]);
        if (yes) like[name] = id(yes[1]);
      }
      let ways = 0;
      (function seat(i, taken) {
        if (i === T.cards.length) { ways++; return; }
        for (const s of T.slots) if (!taken.includes(s) && (!like[T.cards[i]] || like[T.cards[i]] === s) && dislike[T.cards[i]] !== s) seat(i + 1, taken.concat(s));
      })(0, []);
      assert.equal(ways, 1, 'one way to fill the clubs: ' + T.lines.join(' '));
      break;
    }
    case 'day':
      assert.ok(T.times.every((m, i) => !i || m > T.times[i - 1]), 'times go forward');
      if (branch < 3) assert.equal(new Set(T.times.map((m) => m % 720)).size, T.times.length, 'no clock time twice without a.m./p.m.');
      break;
    case 'walk': {
      assert.equal(new Set(T.map).size, T.cols * T.rows, 'every place once');
      assert.ok(T.tx !== T.sx || T.ty !== T.sy);
      if (T.mode !== 'follow') break;
      let { sx: x, sy: y, sdir: d } = T; // follow the English text
      const num = { one: 1, two: 2, three: 3 };
      for (const l of T.lines) {
        if (l === 'Turn left.') d = (d + 3) % 4; else if (l === 'Turn right.') d = (d + 1) % 4;
        else if (l !== 'Stop there.') { const n = num[/(one|two|three) block/.exec(l)[1]]; x += [0, 1, 0, -1][d] * n; y += [-1, 0, 1, 0][d] * n; }
      }
      assert.deepEqual([x, y], [T.tx, T.ty], 'the directions lead to the target');
      break;
    }
    case 'zoo': {
      assert.ok(T.want.length >= 1 && T.want.length < T.animals.length);
      for (const a of T.animals) assert.equal(ST.zoo.fits(a, T.facts), T.want.includes(a), `${a}: clear answer for ${T.facts}`);
      break;
    }
    case 'clinic': assert.ok(T.yes.every((a) => !T.no.includes(a)) && T.sick.length); break;
    case 'dress': assert.ok(!/wearing[^.]*umbrella/.test(text), 'umbrellas are carried'); assert.equal(new Set(Object.keys(T.want).map((w) => C.clothes[w].on)).size, Object.keys(T.want).length, 'one thing per body part'); break;
    case 'festival':
      if (T.fest && C.festivals[T.fest].quiet) assert.ok(T.offer.every((p) => C.festivals[T.fest].items.includes(p) || C.quietOffer.includes(p)), 'plain things only');
      else assert.ok(!T.offer.some((p) => C.party[p].quiet), 'religious and royal things stay with their day');
      if (T.date) assert.ok(T.date[1] <= C.monthDays[T.date[0] - 1]);
      assert.ok(T.want.every((p) => T.offer.includes(p)) && new Set(T.offer).size === T.offer.length);
      break;
    case 'story':
      assert.deepEqual(plain(T.want.map((c) => T.cards[c])), plain(T.cards.map((_, i) => i)), 'pictures in story order');
      break;
    case 'craft': // work out each product from its own sentence
      for (const c of T.items) {
        const about = T.lines.find((l) => l.toLowerCase().includes('the ' + C.crafts[c].en));
        const hand = /with her hands/.test(about) || (/ handmade/.test(about) !== /isn't/.test(about) && !/^A machine/.test(about));
        assert.equal(hand ? 'hand' : 'machine', T.want[c], about);
      }
      assert.equal(new Set(Object.values(T.want)).size, 2, 'both tables are used');
      break;
    case 'herb':
      assert.ok(T.want.every((x) => T.offer.includes(x)) && new Set(T.offer).size === T.offer.length && T.want.length < T.offer.length);
      for (const x of T.offer) if (T.lines.includes(`I don't need ${C.herbs[x].en}.`)) assert.ok(!T.want.includes(x));
      break;
    case 'recycle':
      assert.equal(new Set(Object.values(T.want)).size, T.bins.length, 'no empty bin');
      for (const x of T.items) assert.equal(T.want[x], T.mode === 'three' ? C.greenActs[x].r : C.rubbish[x].bin);
      if (T.mode === 'bins') for (const x of T.items) assert.ok(T.lines.some((l) => l.includes('the ' + C.rubbish[x].en) && l.endsWith(`in the ${T.want[x]} bin.`)), T.lines.join(' '));
      break;
    case 'cafe': assert.ok(Object.values(T.want).every((n) => n >= 1 && n <= 6)); break;
  }
}
function playPerfect(label) {
  let guard = 0;
  while (G.status() === 'playing' && guard++ < 3000) {
    const st = G.state();
    if (st.phase === 'feedback') { assert.ok(G.step('next')); continue; }
    const T = st.tasks[st.i];
    for (const a of ST[T.kind].solve(T)) assert.ok(G.step(a), `legal ${a} in ${T.kind} (${label})`);
  }
  assert.equal(G.status(), 'won', 'perfect play wins ' + label);
  assert.ok(G.state().tasks.every((T) => T.stars === 3), 'full stars ' + label);
}
for (const branch of [1, 2, 3]) for (let seed = 1; seed <= 300; seed++) for (const topic of C.topics.map((x) => x.id)) {
  G.reset({ seed, branch, topic });
  const S = G.state();
  assert.equal(S.topic, topic);
  S.tasks.forEach((T) => {
    inspect(T, branch);
    if (topic !== 'mixed' && T.kind === 'talk') assert.equal(C.talks[T.talk].u, topic);
    if (!['mixed', 'stories'].includes(topic) && T.kind === 'story') assert.equal(C.stories[T.story].u, topic);
  });
  const said = S.tasks.filter((T) => T.kind === 'talk' || T.kind === 'spell' || T.kind === 'story').map((T) => T.kind + (T.talk ?? T.story ?? T.unit + T.index));
  assert.equal(new Set(said).size, said.length, 'no sentence or word twice in a day');
  playPerfect(`b${branch} s${seed} ${topic}`);
}
for (const k of Object.keys(C.stations)) for (const b of [1, 2, 3]) assert.ok(seen[k + b] > 50, `station generated: ${k} area ${b}`);
assert.ok(vocabulary.size <= L.maxVocabulary, `vocabulary ${vocabulary.size} words`);

// ---- wrong, messy and random play ------------------------------------------------------------
// From any messy state the solver still finds the answer (so the hint to "fix it" always has a way out).
for (let seed = 1; seed <= 600; seed++) {
  const topic = C.topics[seed % C.topics.length].id;
  G.reset({ seed, branch: 1 + (seed % 3), topic });
  let r = seed;
  const rnd = (n) => { r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff; return (r >> 8) % n; };
  for (let task = 0; G.status() === 'playing' && task < 20; task++) {
    for (let i = 0; i < 8; i++) { const a = G.legalActions().filter((x) => !['submit', 'next', 'hint'].includes(x.id)); if (a.length) G.step(a[rnd(a.length)].id); }
    let S = G.state();
    for (let step = 0; step < 3 && S.phase === 'task'; step++) { for (const a of ST[S.tasks[S.i].kind].solve(S.tasks[S.i])) assert.ok(G.step(a), `${a} legal after a mess in ${S.tasks[S.i].kind}`); S = G.state(); }
    assert.equal(S.phase, 'feedback');
    assert.equal(S.tasks[S.i].stars, 3, 'solver repairs ' + S.tasks[S.i].kind);
    G.step('next');
  }
  assert.equal(G.status(), 'won');
}
// Three wrong tries always show the answer, give 0 stars and move on.
const shown = new Set();
for (let seed = 1; seed <= 300; seed++) {
  G.reset({ seed, branch: 1 + (seed % 3), topic: C.topics[seed % C.topics.length].id });
  let n = 0, r = seed;
  while (G.status() === 'playing' && n++ < 4000) {
    r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff;
    const a = G.legalActions();
    const S = G.state();
    if (S.phase === 'feedback') { if (S.tasks[S.i].revealed) { shown.add(S.tasks[S.i].kind); assert.equal(S.tasks[S.i].stars, 0); } G.step('next'); continue; }
    const other = a.filter((x) => x.id !== 'submit');
    if ((r >> 8) % 3 && other.length) G.step(other[(r >> 10) % other.length].id); else if (!G.step('submit')) G.step(other[0].id);
  }
  assert.notEqual(G.status(), 'playing', 'random play ends');
}
for (const k of Object.keys(C.stations)) assert.ok(shown.has(k), 'answer shown after 3 wrong tries: ' + k);

// ---- progress --------------------------------------------------------------------------------
G.reset({ seed: 5, branch: 3, topic: 'mixed' });
playPerfect('progress');
const end = G.state();
const p = KK.progress.applyDay(KK.progress.blankGame(), C, end, '2026-12-22');
assert.equal(p.profile.xp, p.xpGained);
assert.equal(p.profile.missions.listen3 || 0, Math.min(3, end.tasks.filter((T) => T.listen).length));
console.log(`ok: English Village, ${jobs} generated jobs across ${Object.keys(C.stations).length} stations, ${vocabulary.size} different words`);
