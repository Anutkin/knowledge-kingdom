// English Village rules. Pure: no DOM, no Math.random, no clock. Reads content from KK.content.englishVillage.
// The day itself (queue, hints, tries, stars) is platform/day.js; each station lives in stations/<kind>.js.
// Four ways of answering are shared by the stations. match, picks and sort come from platform/answers.js:
//   match  - put cards into places        (family tree, classroom, daily routine, clubs, story pictures)
//   picks  - switch things on and off     (zoo, clinic, party box, herbs)
//   sort   - put every card in a group    (craft shop, recycling)
// and this file adds tiles - put tiles in order (reply sentences, spelling, story answers).
// Every job keeps its English text in T.lines and its word list in T.gloss ([English, Thai] pairs).
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.evStations = KK.evStations || {};

  KK.makeEnglishVillageRules = function (C) {
    const { same } = KK.answers;
    const lib = Object.assign({}, KK.answers, {
      C,
      // Text for a job; in harder areas some jobs are listening jobs.
      text: (t, B, lines, gloss) => ({ lines, gloss, listen: t.chance(B.listen) }),
      events: (T) => (T.revealed ? [] : [T.kind + '-ok'].concat(T.listen && !T.hinted ? ['listen-ok'] : [])),

      // answers = every correct order of tile texts; the first one is shown when the answer is revealed.
      tiles: {
        // "It is a ruler." -> ['it', 'is', 'a', 'ruler']. The first area keeps the capital letter as a clue.
        split(s, keepCapital) {
          const w = s.replace(/[.!?]$/, '').split(' ');
          if (!keepCapital && w[0] !== 'I') w[0] = w[0][0].toLowerCase() + w[0].slice(1);
          return w;
        },
        start: (tiles, answers) => ({ tiles, answers, got: [] }),
        words: (T) => T.got.map((i) => T.tiles[i]),
        actions(T) {
          const a = T.tiles.map((_, i) => 'l' + i).filter((_, i) => !T.got.includes(i));
          if (T.got.length) a.push('back', 'clear', 'submit');
          return a;
        },
        apply(T, id) {
          if (id === 'back') T.got.pop();
          else if (id === 'clear') T.got = [];
          else T.got.push(Number(id.slice(1)));
        },
        // How many tiles from the start are right, compared with the closest correct order.
        prefix(T) {
          const w = lib.tiles.words(T);
          return Math.max(...T.answers.map((a) => { let n = 0; while (n < w.length && w[n] === a[n]) n++; return n; }));
        },
        check(T) {
          if (T.answers.some((a) => same(a, lib.tiles.words(T)))) return { ok: true };
          return { ok: false, key: 'bad.' + T.kind, vars: { n: lib.tiles.prefix(T), have: T.got.length } };
        },
        order(T) { // tile indexes that spell the first answer
          const free = T.tiles.map((_, i) => i);
          return T.answers[0].map((w) => free.splice(free.findIndex((i) => T.tiles[i] === w), 1)[0]);
        },
        reveal(T) { T.got = lib.tiles.order(T); return { key: 'reveal.' + T.kind }; },
        solve: (T) => (T.got.length ? ['clear'] : []).concat(lib.tiles.order(T).map((i) => 'l' + i), 'submit'),
      },
    });
    const makers = {};
    for (const [kind, make] of Object.entries(KK.evStations)) makers[kind] = (c, l) => Object.assign({ events: lib.events }, make(c, l));
    return KK.makeDayRules(C, makers, lib);
  };
})(typeof window !== 'undefined' ? window : globalThis);
