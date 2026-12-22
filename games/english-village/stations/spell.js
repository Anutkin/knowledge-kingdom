// Sign workshop: spell the word for a picture with letter tiles.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.spell = (C, lib) => ({
    gen(t, cfg, B, _english, day) {
      const units = day.topic === 'mixed' ? Object.keys(C.spelling) : [day.topic];
      const all = units.flatMap((u) => C.spelling[u].map((w, i) => [u, i])).filter(([u, i]) => { const n = C.spelling[u][i][0].length; return n >= cfg.len[0] && n <= cfg.len[1]; });
      const fresh = all.filter(([u, i]) => !day.used.includes('spell' + u + i));
      const [unit, index] = t.pick(fresh.length ? fresh : all);
      day.used.push('spell' + unit + index);
      const letters = [...C.spelling[unit][index][0]];
      const spare = t.shuffle([...'aeioulnrst'].filter((c) => !letters.includes(c))).slice(0, cfg.extra);
      let tiles;
      do tiles = t.shuffle(letters.concat(spare)); while (lib.same(tiles.slice(0, letters.length), letters));
      return Object.assign({ unit, index, lines: [], gloss: [], listen: false }, lib.tiles.start(tiles, [letters]));
    },
    actions: lib.tiles.actions, apply: lib.tiles.apply, check: lib.tiles.check, reveal: lib.tiles.reveal, solve: lib.tiles.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
