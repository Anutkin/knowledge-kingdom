// Price tags: write the price of one piece of a multipack (exact ÷, checked by ×).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.tag = (C, L) => ({
    gen(t, cfg) {
      const k = t.int(cfg.k[0], cfg.k[1]);
      const unit = t.int(cfg.unit[0], cfg.unit[1]);
      return { item: t.pick(Object.keys(C.items)), k, unit, price: k * unit, entry: '' };
    },
    actions: (T) => L.keypad(T, false),
    apply() {},
    check(T) {
      const v = L.parseWhole(T.entry);
      return v === T.unit ? { ok: true } : { ok: false, key: v > T.unit ? 'bad.tag-high' : 'bad.tag-low', vars: { guess: v, prod: v * T.k } };
    },
    reveal(T) { T.entry = String(T.unit); return { key: 'reveal.tag' }; },
    solve: (T) => [...String(T.unit)].map((c) => 'k' + c).concat('submit'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
