// English Village rules. Pure: no DOM, no Math.random, no clock. Reads content from KK.content.englishVillage.
// The day itself (queue, hints, tries, stars) is platform/day.js; each station lives in stations/<kind>.js.
// This file adds the four ways of answering that several stations share:
//   match  - put cards into places        (family tree, classroom, daily routine, clubs, story pictures)
//   tiles  - put tiles in order           (reply sentences, spelling, story answers)
//   picks  - switch things on and off     (zoo, clinic, party box, herbs)
//   sort   - put every card in a group    (craft shop, recycling)
// Every job keeps its English text in T.lines and its word list in T.gloss ([English, Thai] pairs).
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.evStations = KK.evStations || {};

  KK.makeEnglishVillageRules = function (C) {
    const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
    const lib = {
      C, same,
      some: (t, arr, n) => t.shuffle(arr).slice(0, n),
      // Text for a job; in harder areas some jobs are listening jobs.
      text: (t, B, lines, gloss) => ({ lines, gloss, listen: t.chance(B.listen) }),
      events: (T) => (T.revealed ? [] : [T.kind + '-ok'].concat(T.listen && !T.hinted ? ['listen-ok'] : [])),

      // want[j] = index of the card that belongs in place j, or null when the place stays empty.
      match: {
        start: (want) => ({ want, put: want.map(() => null), sel: null }),
        actions(T) {
          const a = [];
          T.cards.forEach((_, i) => { if (!T.put.includes(i)) a.push('c' + i); });
          T.put.forEach((c, j) => { if (c !== null) a.push('x' + j); else if (T.sel !== null) a.push('p' + j); });
          if (T.put.some((c) => c !== null)) a.push('submit');
          return a;
        },
        apply(T, id) {
          const n = Number(id.slice(1));
          if (id[0] === 'c') T.sel = T.sel === n ? null : n;
          if (id[0] === 'p') { T.put[n] = T.sel; T.sel = null; }
          if (id[0] === 'x') { T.put[n] = null; }
        },
        check(T) {
          const wrong = T.put.filter((c, j) => c !== null && c !== T.want[j]).length;
          if (wrong) return { ok: false, key: 'bad.match-wrong', vars: { n: wrong } };
          const left = T.want.filter((c, j) => c !== null && T.put[j] === null).length;
          return left ? { ok: false, key: 'bad.match-left', vars: { n: left } } : { ok: true };
        },
        reveal(T) { T.put = T.want.slice(); T.sel = null; return { key: 'reveal.' + T.kind }; },
        solve(T) {
          const out = [];
          T.put.forEach((c, j) => { if (c !== null && c !== T.want[j]) out.push('x' + j); });
          T.want.forEach((c, j) => { if (c !== null && T.put[j] !== c) { if (T.sel !== c || out.some((x) => x[0] === 'c')) out.push('c' + c); out.push('p' + j); } });
          return out.concat('submit');
        },
      },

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

      // want[item] = the group it belongs to; put[item] = where the student put it.
      sort: {
        start: (items, bins, want) => ({ items, bins, want, put: {}, sel: null }),
        actions(T) {
          const a = T.items.map((x) => (T.put[x] ? 'x:' : 'c:') + x);
          if (T.sel) a.push(...T.bins.map((b) => 'b:' + b));
          if (Object.keys(T.put).length) a.push('submit');
          return a;
        },
        apply(T, id) {
          const v = id.slice(2);
          if (id[0] === 'c') T.sel = T.sel === v ? null : v;
          if (id[0] === 'x') delete T.put[v];
          if (id[0] === 'b') { T.put[T.sel] = v; T.sel = null; }
        },
        check(T) {
          const wrong = T.items.filter((x) => T.put[x] && T.put[x] !== T.want[x]).length;
          if (wrong) return { ok: false, key: 'bad.match-wrong', vars: { n: wrong } };
          const left = T.items.filter((x) => !T.put[x]).length;
          return left ? { ok: false, key: 'bad.match-left', vars: { n: left } } : { ok: true };
        },
        reveal(T) { T.put = Object.assign({}, T.want); T.sel = null; return { key: 'reveal.' + T.kind }; },
        solve(T) {
          const out = [], todo = T.items.filter((x) => T.put[x] !== T.want[x]);
          todo.forEach((x) => { if (T.put[x]) out.push('x:' + x); });
          todo.forEach((x, i) => { if (i || T.sel !== x) out.push('c:' + x); out.push('b:' + T.want[x]); });
          return out.concat('submit');
        },
      },

      // on = ids that are switched on; want = ids that should be.
      picks: {
        toggle(on, id) { const i = on.indexOf(id); if (i < 0) on.push(id); else on.splice(i, 1); },
        check(on, want, key) {
          const wrong = on.filter((x) => !want.includes(x)).length;
          if (wrong) return { ok: false, key: `bad.${key}-wrong`, vars: { n: wrong } };
          const left = want.filter((x) => !on.includes(x)).length;
          return left ? { ok: false, key: `bad.${key}-left`, vars: { n: left } } : { ok: true };
        },
        diff: (on, want) => on.filter((x) => !want.includes(x)).concat(want.filter((x) => !on.includes(x))),
      },
    };
    const makers = {};
    for (const [kind, make] of Object.entries(KK.evStations)) makers[kind] = (c, l) => Object.assign({ events: lib.events }, make(c, l));
    return KK.makeDayRules(C, makers, lib);
  };
})(typeof window !== 'undefined' ? window : globalThis);
