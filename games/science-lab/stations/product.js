// Workshop: choose the material that suits each part of a product.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.product = (C, lib) => ({
    fits: (m, part) => Object.entries(part.needs).every(([p, v]) => C.materials[m][p] === v),
    gen(t, cfg, B, english, day) {
      const P = lib.fresh(t, day, 'product', C.products, (x) => x.id);
      const cards = P.parts.map((part) => t.pick(part.use.filter((m) => P.parts.every((q) => q === part || !this.fits(m, q)))));
      const spare = Object.keys(C.materials).filter((m) => !P.parts.some((q) => this.fits(m, q)));
      return Object.assign({ product: C.products.indexOf(P), answer: 'match' }, lib.order.start(t, cards, lib.some(t, spare, cfg.spare)));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
