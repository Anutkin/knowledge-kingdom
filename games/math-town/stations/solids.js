// Chapter 8. prism: tell prisms from other solids, count faces, edges and corners. tank: volume and capacity of boxes.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtStations = KK.mtStations || {};
  const PRISMS = ['cube', 'cuboid', 'prism3', 'prism5', 'prism6'];
  const OTHERS = ['pyramid3', 'pyramid4', 'cylinder', 'cone', 'sphere'];
  const PART = { faces: (n) => n + 2, edges: (n) => 3 * n, corners: (n) => 2 * n };

  KK.mtStations.prism = (C, L) => ({
    PRISMS, OTHERS, PART,
    gen(t, cfg) {
      const mode = t.pick(cfg.modes);
      if (mode === 'sort') {
        const yes = t.int(1, cfg.n - 1), items = t.shuffle([...t.shuffle(PRISMS).slice(0, yes), ...t.shuffle(OTHERS).slice(0, cfg.n - yes)]);
        return Object.assign({ mode }, L.sort.start(items, ['yes', 'no'], Object.fromEntries(items.map((x) => [x, PRISMS.includes(x) ? 'yes' : 'no']))));
      }
      const n = t.int(...cfg.sides), part = t.pick(Object.keys(PART));
      return L.knobs.start([['v', 0, PART[part](n), 0, 40, [5, 1]]], { mode, n, part });
    },
  });

  KK.mtStations.tank = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), long = (a, b) => [Math.max(a, b), Math.min(a, b)]; // the length is never the shorter side
      if (mode === 'cubes') { // the bottom layer is laid; how many layers make the volume?
        const [l, w, h] = [t.int(2, 5), t.int(2, 4), t.int(2, 6)];
        return L.knobs.start([['h', 1, h, 0, 8, [1]]], { mode, l, w, V: l * w * h });
      }
      if (mode === 'vol') {
        const [l, w] = long(t.int(3, cfg.max + 2), t.int(2, cfg.max)), h = t.int(2, cfg.max);
        return L.num.start({ a: l * w * h * 1000 }, { mode, l, w, h, dot: false });
      }
      const [l, w] = long(t.int(2, 6) * 10, t.int(1, 4) * 10);
      if (mode === 'litre') { const h = t.int(2, 9) * 5; return L.num.start({ a: l * w * h }, { mode, l, w, h }); } // cm³ = thousandths of a litre
      let h; do h = t.int(5, 40); while ((l * w * h) % 500);
      return L.num.start({ a: h * 1000 }, { mode, l, w, h, ml: l * w * h });
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
