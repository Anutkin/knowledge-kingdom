// Moonrise and moonset: put times on the Moon's path, from the east to the west.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.sky = (C, lib) => ({
    // places run left to right in the picture; facing north puts the east on the right
    gen(t, cfg, B, english, day) {
      const phase = lib.fresh(t, day, 'sky', cfg.phases), facing = t.pick(cfg.facing);
      const rise = C.moonPaths[phase].rise, gap = 720 / (cfg.n - 1);
      const times = Array.from({ length: cfg.n }, (_, i) => (rise + gap * i) % 1440);
      return Object.assign({ answer: 'match', phase, facing, rise, set: (rise + 720) % 1440 }, lib.order.start(t, facing === 'south' ? times : times.slice().reverse()));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
