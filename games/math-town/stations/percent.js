// Chapters 4 and 5. ratio: rule of three, first one thing, then many. tiles: show a percentage on 100 tiles.
// sale: percentage of a number, discount, profit and loss.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtStations = KK.mtStations || {};

  KK.mtStations.ratio = (C, L) => ({
    gen(t, cfg) {
      const cents = t.pick(cfg.cents);
      const pool = C.ratios.map((_, i) => i).filter((i) => !cents || C.ratios[i].parts); // things that cannot be cut stay whole
      const r = t.pick(pool), unit = t.int(...cfg.unit) * 1000 + cents;
      const step = cents % 500 ? 4 : cents ? 2 : 1; // keeps both amounts whole
      let a, b; do { a = t.int(Math.ceil(cfg.a[0] / step), Math.floor(cfg.a[1] / step)) * step; b = t.int(...cfg.b); } while (a === b || a === 1);
      return L.num.start({ one: unit, many: unit * b }, { r, a, b, unit, steps: ['one', 'many'], step: 'one' });
    },
  });

  KK.mtStations.tiles = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), d = t.pick(cfg.dens);
      let v, o;
      if (mode === 'dec') { v = t.int(2, 98); if (v % 10 === 0 && t.chance(0.6)) v += t.int(1, 8); o = {}; }
      else {
        const n = d > 100 ? t.int(2, 98) * (d / 100) : t.int(1, d - 1);
        v = 100 * n / d; o = { n, d };
        if (mode === 'part') o.crowd = t.int(0, C.crowds.length - 1);
      }
      return L.knobs.start([['v', 0, v, 0, 100, cfg.steps]], Object.assign({ mode, pct: v }, o));
    },
  });

  KK.mtStations.sale = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), pct = t.pick(cfg.pct);
      let all; do all = t.int(2, cfg.max) * cfg.unit; while ((all * pct) % 100);
      const amt = all * pct / 100, thing = t.int(0, (mode === 'of' ? C.crowds : C.goods).length - 1);
      if (mode === 'of') return L.num.start({ a: amt * 1000 }, { mode, all, pct, thing });
      const end = mode === 'gain' ? all + amt : all - amt;
      return L.num.start({ amt: amt * 1000, price: end * 1000 }, { mode, all, pct, thing, steps: ['amt', 'price'], step: 'amt' });
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
