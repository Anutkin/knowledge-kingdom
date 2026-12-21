// Checkout: ring up the basket (qty × price, then add), then build the change from the drawer.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.checkout = (C, L) => {
    const PAY_NOTES = [2000, 5000, 10000, 50000, 100000];
    const totalOf = (T) => L.sum(T.lines.map((l) => l.qty * l.price));
    const changeOf = (T) => T.paid - totalOf(T);
    function payment(total) {
      for (const n of PAY_NOTES) if (n > total) return n;
      return (Math.floor(total / 100000) + 1) * 100000;
    }
    return {
      english: true, totalOf, changeOf,
      gen(t, cfg, B, english) {
        let n = t.int(cfg.lines[0], cfg.lines[1]);
        if (english) n = Math.min(n, 2);
        const ids = t.shuffle(Object.keys(C.items)).slice(0, n);
        const lo = english ? Math.min(cfg.qty[0], C.englishMaxQty) : cfg.qty[0];
        const hi = english ? Math.min(cfg.qty[1], C.englishMaxQty) : cfg.qty[1];
        const lines = ids.map((id) => ({ item: id, qty: t.int(Math.max(lo, 2), hi), price: t.pick(C.items[id].prices) * 100 }));
        // A baht-and-satang price only ever comes with quantity 1: Prathom 4 adds decimals, it does not multiply them.
        if (cfg.satangLine && !english) {
          const last = lines[lines.length - 1];
          last.qty = 1;
          last.price = t.pick(C.items[last.item].satang);
        }
        const T = { step: 'ring', entry: '', given: [], lines };
        T.paid = payment(totalOf(T));
        return T;
      },
      actions(T) {
        if (T.step === 'ring') return L.keypad(T, true);
        const a = [];
        if (T.given.length < 40) for (const v of L.denominations) a.push('g' + v);
        if (T.given.length) a.push('gundo', 'gclear', 'submit');
        return a;
      },
      apply(T, id) {
        if (/^g\d+$/.test(id)) T.given.push(Number(id.slice(1)));
        else if (id === 'gundo') T.given.pop();
        else if (id === 'gclear') T.given = [];
      },
      check(T) {
        if (T.step === 'ring') {
          const v = L.parseMoney(T.entry), want = totalOf(T);
          if (v === want) return { ok: true, step: 'change', key: 'ok.ring' };
          return { ok: false, key: v > want ? 'bad.ring-high' : 'bad.ring-low' };
        }
        const v = L.sum(T.given), want = changeOf(T);
        return v === want ? { ok: true } : { ok: false, key: v > want ? 'bad.change-less' : 'bad.change-more' };
      },
      reveal(T) {
        if (T.step === 'ring') {
          const v = totalOf(T);
          T.entry = v % 100 ? (v / 100).toFixed(2) : String(v / 100);
          return { key: 'reveal.ring', step: 'change' };
        }
        T.given = L.fewest(changeOf(T));
        T.changeRevealed = true;
        return { key: 'reveal.checkout' };
      },
      events(T) {
        if (T.changeRevealed) return [];
        const ev = ['change-ok'];
        if (T.given.length === L.fewest(changeOf(T)).length) ev.push('change-fewest');
        return ev;
      },
      // The ids a correct player presses for the current step (tests and play-testers use this).
      solve(T) {
        const v = totalOf(T);
        if (T.step === 'ring') return [...(v % 100 ? (v / 100).toFixed(2) : String(v / 100))].map((c) => (c === '.' ? 'kdot' : 'k' + c)).concat('submit');
        return L.fewest(changeOf(T)).map((x) => 'g' + x).concat('submit');
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
