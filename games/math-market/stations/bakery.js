// Bakery: cut cakes into halves, quarters, eighths (or thirds, sixths, twelfths) and box exactly the
// amount ordered. Fractions are counted in 24ths, so 1/2 = 12, 1/3 = 8, 1/8 = 3, 1/12 = 2.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.bakery = (C, L) => {
    const U = 24;
    const val = (p) => (p.w || 0) * U + (p.n * U) / p.d;
    return {
      U, val,
      gen(t, cfg) {
        const fam = t.pick(cfg.families);
        const mode = t.pick(cfg.modes);
        const cake = t.int(0, C.cakes.length - 1);
        const T = { mode, cake, box: [], cuts: [1, ...fam] };
        if (mode === 'same') {
          const d = t.pick(fam), n = t.int(1, d - 1);
          T.parts = [{ n, d }];
          T.cuts = [d];
          T.target = val(T.parts[0]);
        } else if (mode === 'add') {
          // One denominator is a multiple of the other (IPST Book 2 #13).
          const d1 = t.pick(fam.slice(0, 2)), d2 = t.pick(fam.filter((x) => x > d1 && x % d1 === 0));
          T.parts = t.shuffle([{ n: t.int(1, d1 - 1), d: d1 }, { n: t.int(1, d2 - 1), d: d2 }]);
          T.target = L.sum(T.parts.map(val));
        } else if (mode === 'mixed' || mode === 'improper') {
          const d = t.pick(fam), w = t.int(1, 2), n = t.int(1, d - 1);
          T.parts = [{ w, n, d }];
          T.target = val(T.parts[0]);
        } else { // sub: whole cakes on the shelf, some sold, box what is left
          const w = t.int(1, 2), d = t.pick(fam), n = t.int(1, d - 1), sw = t.int(0, w - 1);
          T.have = w;
          T.sold = { w: sw, n, d };
          T.target = w * U - val(T.sold);
        }
        return T;
      },
      actions(T) {
        const a = [];
        if (T.box.length < 40) for (const d of T.cuts) a.push('c' + d);
        if (T.box.length) a.push('cundo', 'cclear', 'submit');
        return a;
      },
      apply(T, id) {
        if (/^c\d+$/.test(id)) T.box.push(Number(id.slice(1)));
        else if (id === 'cundo') T.box.pop();
        else if (id === 'cclear') T.box = [];
      },
      boxed: (T) => L.sum(T.box.map((d) => U / d)),
      check(T) {
        const v = L.sum(T.box.map((d) => U / d));
        return v === T.target ? { ok: true } : { ok: false, key: v > T.target ? 'bad.cake-less' : 'bad.cake-more' };
      },
      reveal(T) {
        const out = []; let left = T.target;
        for (const d of T.cuts.slice().sort((a, b) => a - b)) while (left >= U / d) { out.push(d); left -= U / d; }
        T.box = out;
        return { key: 'reveal.bakery' };
      },
      solve(T) {
        const out = []; let left = T.target;
        for (const d of T.cuts.slice().sort((a, b) => a - b)) while (left >= U / d) { out.push('c' + d); left -= U / d; }
        return out.concat('submit');
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
