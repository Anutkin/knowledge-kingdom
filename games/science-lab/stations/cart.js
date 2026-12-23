// Carts: the same push moves a light cart most easily; a heavy moving cart is hardest to stop.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.cart = (C, lib) => ({
    gen(t, cfg) {
      const mode = t.pick(['start', 'stop']);
      const carts = [], sums = new Set();
      while (carts.length < cfg.n) {
        const bags = cfg.mix ? Array.from({ length: t.int(1, 3) }, () => t.pick([100, 200, 500])) : Array(t.int(1, cfg.n + 1)).fill(500);
        const sum = bags.reduce((a, b) => a + b, 0);
        if (!sums.has(sum)) { sums.add(sum); carts.push({ bags, sum }); }
      }
      return Object.assign({ mode, answer: 'match' }, lib.order.start(t, carts.sort((a, b) => a.sum - b.sum)));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
