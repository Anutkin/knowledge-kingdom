// Ways of answering that several games share. Pure: no DOM, no Math.random, no clock.
//   match  - put cards into places        sort - put every card in a group        picks - switch things on and off
// Wrong tries use the shared messages bad.match-wrong and bad.match-left; platform/answers-view.js draws cards and places.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.answers = {
    same: (a, b) => a.length === b.length && a.every((x, i) => x === b[i]),
    some: (t, arr, n) => t.shuffle(arr).slice(0, n),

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
})(typeof window !== 'undefined' ? window : globalThis);
