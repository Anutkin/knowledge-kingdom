// Bank counter: numbers over 100,000. Read a number written in words, add two branches' sales,
// find how much is still missing (subtraction) or round a total for the report (estimation).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.bank = (C, L) => ({
    english: true,
    gen(t, cfg, B, english) {
      const d = cfg.digits, lo = 10 ** (d - 1), hi = 10 ** d - 1;
      const mode = t.pick(cfg.modes);
      const places = t.shuffle([0, 1, 2, 3]).slice(0, 2);
      const T = { mode, entry: '', places, english: english && mode === 'read' };
      if (mode === 'read') {
        // Some zero digits, so the student meets numbers like สามแสนห้าพันสี่สิบ.
        const digits = [t.int(1, 9)];
        for (let i = 1; i < d; i++) digits.push(t.chance(0.35) ? 0 : t.int(1, 9));
        if (digits[d - 1] === 1 && digits[d - 2] === 0) digits[d - 1] = 2; // keep the Thai wording unambiguous (เอ็ด)
        T.target = Number(digits.join(''));
      } else if (mode === 'add') {
        T.a = t.int(lo, Math.floor(hi * 0.6));
        T.b = t.int(Math.floor(lo / 2), hi - T.a);
        T.target = T.a + T.b;
      } else if (mode === 'sub') {
        T.a = t.int(Math.floor(hi * 0.5), hi);
        T.b = t.int(Math.floor(lo / 2), T.a - Math.floor(lo / 10));
        T.target = T.a - T.b;
        T.variant = t.pick(['goal', 'more']);
      } else { // round to the nearest thousand / ten thousand / hundred thousand (/ million)
        T.n = t.int(lo, hi);
        T.place = t.pick(d >= 7 ? [10000, 100000, 1000000] : [1000, 10000, 100000]);
        T.target = Math.floor((T.n + T.place / 2) / T.place) * T.place;
      }
      return T;
    },
    actions: (T) => L.keypad(T, false),
    apply() {},
    check(T) {
      const v = L.parseWhole(T.entry);
      return v === T.target ? { ok: true } : { ok: false, key: T.mode === 'read' ? 'bad.bank-read' : v > T.target ? 'bad.bank-high' : 'bad.bank-low' };
    },
    reveal(T) { T.entry = String(T.target); return { key: 'reveal.bank-' + T.mode }; },
    solve: (T) => [...String(T.target)].map((c) => 'k' + c).concat('submit'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
