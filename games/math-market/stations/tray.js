// Stock room: pack n goods into containers of k; fill as many as possible (÷ with remainder, estimation).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.tray = (C) => ({
    gen(t, cfg) {
      const [kLo, kHi] = cfg.sizes;
      const P = t.pick(C.packing.filter((p) => p.sizes.some((k) => k >= kLo && k <= kHi)));
      const k = t.pick(P.sizes.filter((x) => x >= kLo && x <= kHi));
      const n = Math.max(t.int(cfg.n[0], cfg.n[1]), k * 2);
      return { pack: C.packing.indexOf(P), k, n, trays: 0, steps: cfg.steps };
    },
    actions(T) {
      const a = [];
      for (const s of T.steps) a.push('t+' + s);
      for (const s of T.steps) if (T.trays >= s) a.push('t-' + s);
      a.push('submit');
      return a;
    },
    apply(T, id) {
      if (/^t[+-]\d+$/.test(id)) T.trays += (id[1] === '+' ? 1 : -1) * Number(id.slice(2));
    },
    check(T) {
      const left = T.n - T.k * T.trays;
      if (left < 0) return { ok: false, key: 'bad.tray-over', vars: { short: -left } };
      if (left >= T.k) return { ok: false, key: 'bad.tray-more', vars: { left } };
      return { ok: true };
    },
    reveal(T) { T.trays = Math.floor(T.n / T.k); return { key: 'reveal.tray' }; },
    solve(T) {
      let n = Math.floor(T.n / T.k) - T.trays; const out = [];
      for (const s of T.steps.slice().sort((a, b) => b - a)) while (n >= s) { out.push('t+' + s); n -= s; }
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
