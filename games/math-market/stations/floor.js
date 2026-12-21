// New stall floor: set the width and length of a rectangular stall so its area and/or fence
// (perimeter) match the plan. Sides in metres, area in square metres.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.floor = (C) => ({
    gen(t, cfg) {
      const m = cfg.maxSide;
      const mode = t.pick(cfg.modes);
      const T = { mode, stall: t.int(0, C.stalls.length - 1), setW: 1, setL: 1, max: m };
      if (mode === 'square') {
        const s = t.int(3, m);
        Object.assign(T, { w: s, l: s, A: s * s, P: 4 * s, sq: t.pick(['area', 'perim']) });
      } else {
        const w = t.int(2, m - 1), l = t.int(w + 1, m);
        Object.assign(T, { w, l, A: w * l, P: 2 * (w + l), g: t.pick([w, l]) });
      }
      return T;
    },
    actions(T) {
      const a = [];
      if (T.setW < T.max) a.push('w+'); if (T.setW > 1) a.push('w-');
      if (T.setL < T.max) a.push('l+'); if (T.setL > 1) a.push('l-');
      a.push('submit');
      return a;
    },
    apply(T, id) {
      if (id === 'w+') T.setW++; else if (id === 'w-') T.setW--;
      else if (id === 'l+') T.setL++; else if (id === 'l-') T.setL--;
    },
    check(T) {
      const a = T.setW * T.setL, p = 2 * (T.setW + T.setL);
      const area = () => (a === T.A ? null : { ok: false, key: a < T.A ? 'bad.floor-area-more' : 'bad.floor-area-less', vars: { now: a } });
      const perim = () => (p === T.P ? null : { ok: false, key: p < T.P ? 'bad.floor-perim-more' : 'bad.floor-perim-less', vars: { now: p } });
      const side = () => (T.setW === T.g || T.setL === T.g ? null : { ok: false, key: 'bad.floor-side' });
      let r = null;
      if (T.mode === 'area-side') r = side() || area();
      else if (T.mode === 'perim-side') r = side() || perim();
      else if (T.mode === 'area-perim') r = area() || perim();
      else r = (T.setW !== T.setL ? { ok: false, key: 'bad.floor-square' } : null) || (T.sq === 'area' ? area() : perim());
      return r || { ok: true };
    },
    reveal(T) { T.setW = T.w; T.setL = T.l; return { key: 'reveal.floor' }; },
    solve(T) {
      const out = [];
      for (let i = T.setW; i < T.w; i++) out.push('w+');
      for (let i = T.setL; i < T.l; i++) out.push('l+');
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
