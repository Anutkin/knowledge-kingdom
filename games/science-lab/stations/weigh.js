// Spring scale: read a weight, choose bags for a weight, or work out a weight from a mass. Values are tenths of a newton.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.weigh = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'weigh', cfg), u = cfg.unit;
      if (mode === 'load') {
        const n = t.int(2, 4), take = lib.some(t, C.bags.map((_, i) => i), n);
        return { mode, target: take.reduce((s, i) => s + C.bags[i], 0), on: [] };
      }
      const item = lib.fresh(t, day, 'hang', C.hang.map((_, i) => i)), H = C.hang[item];
      if (mode === 'mass') { const n = t.int(2, 9); return Object.assign({ mode, item, grams: n * 100 }, lib.dial.start(n * 10, [10], 0, 100, 0)); }
      return Object.assign({ mode, item, unit: u }, lib.dial.start(u * t.int(Math.ceil(H.lo / u), Math.floor(H.hi / u)), [...new Set([u, 10])], 0, 100, 0));
    },
    sum: (T) => T.on.reduce((s, i) => s + C.bags[i], 0),
    actions: (T) => (T.mode === 'load' ? C.bags.map((_, i) => 'g' + i).concat('submit') : lib.dial.actions(T)),
    apply(T, id) { if (id[0] === 'g') lib.picks.toggle(T.on, Number(id.slice(1))); else lib.dial.apply(T, id); },
    check(T) {
      if (T.mode !== 'load') return lib.dial.check(T, T.mode === 'mass' ? 'mass' : 'read');
      const s = this.sum(T);
      return s === T.target ? { ok: true } : { ok: false, key: s > T.target ? 'bad.load-high' : 'bad.load-low' };
    },
    pack(T) { // one set of bags with the right weight
      for (let m = 0; m < 1 << C.bags.length; m++) { const on = C.bags.map((_, i) => i).filter((i) => m & (1 << i)); if (this.sum({ on }) === T.target) return on; }
      return null;
    },
    reveal(T) { if (T.mode === 'load') T.on = this.pack(T); else T.val = T.want; return { key: 'reveal.weigh-' + T.mode }; },
    solve(T) { return T.mode === 'load' ? (this.sum(T) === T.target ? [] : lib.picks.diff(T.on, this.pack(T)).map((i) => 'g' + i)).concat('submit') : lib.dial.solve(T); },
  });
})(typeof window !== 'undefined' ? window : globalThis);
