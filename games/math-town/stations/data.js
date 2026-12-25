// Chapter 3, data. graph: draw a line graph from a table, then read it. bars: the same with a bar chart that compares two groups.
// With a broken axis (ย่นระยะ) the first square stands for everything up to T.base.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtStations = KK.mtStations || {};
  const chart = (C, L, sets) => {
    const value = (T, s, i) => T.base + T.pts[s][i] * T.scale;
    return {
      value,
      gen(t, cfg) {
        const ds = t.int(0, sets.length - 1), D = sets[ds], scale = t.pick(cfg.scales);
        const series = cfg.series || 1, n = Math.min(cfg.n, D.items.length);
        const first = cfg.series ? 0 : t.int(0, D.items.length - n);
        const items = cfg.series ? t.shuffle(D.items.map((_, i) => i)).slice(0, n).sort((a, b) => a - b) : Array.from({ length: n }, (_, i) => first + i);
        const base = t.chance(cfg.broken) ? scale * t.pick([10, 20, 30]) : 0;
        const ask = t.pick(cfg.asks);
        let vals;
        do vals = Array.from({ length: series }, () => items.map(() => base + t.int(1, cfg.top) * scale));
        while (vals.some((v) => Math.max(...v) === Math.min(...v)));
        // the question: change between two neighbours, range, gap between groups, both groups together, everything
        const span = (v) => Math.max(...v) - Math.min(...v);
        let q = 0, want;
        if (ask === 'change') { const ok = items.map((_, i) => i).filter((i) => i && vals[0][i] !== vals[0][i - 1]); q = t.pick(ok); want = Math.abs(vals[0][q] - vals[0][q - 1]); }
        else if (ask === 'range') want = span(vals[0]);
        else if (ask === 'all') want = vals.flat().reduce((a, b) => a + b, 0);
        else {
          q = t.int(0, n - 1);
          if (ask === 'gap' && vals[0][q] === vals[1][q]) vals[1][q] += vals[1][q] > base + scale ? -scale : scale;
          want = ask === 'gap' ? Math.abs(vals[0][q] - vals[1][q]) : vals[0][q] + vals[1][q];
        }
        return L.num.start({ read: want * 1000 }, { ds, items, base, scale, vals, ask, q, top: cfg.top + 1, pts: vals.map((v) => v.map(() => 0)), steps: ['draw', 'read'], step: 'draw', dot: false });
      },
      actions(T) {
        if (T.step === 'read') return L.num.actions(T);
        return T.pts.flatMap((p, s) => p.flatMap((v, i) => [v < T.top ? `u${s}_${i}` : null, v > 0 ? `d${s}_${i}` : null])).filter(Boolean).concat('submit');
      },
      apply(T, id) { const m = /^([ud])(\d)_(\d)$/.exec(id); if (m) T.pts[m[2]][m[3]] += m[1] === 'u' ? 1 : -1; },
      check(T) {
        if (T.step === 'read') return L.num.check(T);
        for (let s = 0; s < T.pts.length; s++) for (let i = 0; i < T.items.length; i++) {
          const v = value(T, s, i);
          if (v !== T.vals[s][i]) return { ok: false, key: v > T.vals[s][i] ? 'bad.mt-plot-high' : 'bad.mt-plot-low', vars: { s, i } };
        }
        return { ok: true };
      },
      reveal(T) { if (T.step === 'read') L.num.reveal(T); else T.pts = T.vals.map((v) => v.map((x) => (x - T.base) / T.scale)); },
      solve(T) {
        if (T.step === 'read') return L.num.solve(T);
        const out = [];
        T.vals.forEach((v, s) => v.forEach((x, i) => { const d = (x - T.base) / T.scale - T.pts[s][i]; for (let k = 0; k < Math.abs(d); k++) out.push(`${d > 0 ? 'u' : 'd'}${s}_${i}`); }));
        return out.concat('submit');
      },
    };
  };
  KK.mtStations.graph = (C, L) => chart(C, L, C.series);
  KK.mtStations.bars = (C, L) => chart(C, L, C.groups);
})(typeof window !== 'undefined' ? window : globalThis);
