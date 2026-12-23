// Gravity: people stand around the Earth and let go of something. Turn each arrow the way it falls.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.fall = (C, lib) => ({
    // Places and arrows count clockwise in eighths of a turn; 0 = top of the picture / pointing up.
    gen(t, cfg, B, english, day) {
      const spots = cfg.diagonal ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6];
      const at = cfg.people === 1 ? [lib.fresh(t, day, 'fall', spots)] : lib.some(t, spots, cfg.people);
      return { at, drop: t.int(0, C.drops.length - 1), dir: at.map((p) => (p + 4 + t.int(1, 7)) % 8) };
    },
    down: (p) => (p + 4) % 8,
    actions: (T) => T.at.map((_, i) => 'r' + i).concat('submit'),
    apply(T, id) { const i = Number(id.slice(1)); T.dir[i] = (T.dir[i] + 1) % 8; },
    check(T) {
      const n = T.at.filter((p, i) => T.dir[i] !== this.down(p)).length;
      return n ? { ok: false, key: 'bad.fall', vars: { n } } : { ok: true };
    },
    reveal(T) { T.dir = T.at.map(this.down); return { key: 'reveal.fall' }; },
    solve(T) { return T.at.flatMap((p, i) => Array((this.down(p) - T.dir[i] + 8) % 8).fill('r' + i)).concat('submit'); },
  });
})(typeof window !== 'undefined' ? window : globalThis);
