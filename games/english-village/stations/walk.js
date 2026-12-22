// Village map: walk to a place by following English directions. Directions: 0 up, 1 right, 2 down, 3 left.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  KK.evStations.walk = (C, lib) => ({
    inside: (T, x, y) => x >= 0 && y >= 0 && x < T.cols && y < T.rows,
    at: (T, x, y) => T.map[y * T.cols + x],
    gen(t, cfg, B) {
      const T = { mode: t.pick(cfg.modes), cols: cfg.cols, rows: cfg.rows, map: lib.some(t, Object.keys(C.places), cfg.cols * cfg.rows) };
      const name = (id) => C.places[id].en;
      const gloss = [];
      let lines;
      for (;;) {
        T.sx = t.int(0, cfg.cols - 1); T.sy = t.int(0, cfg.rows - 1); T.sdir = t.int(0, 3);
        if (T.mode === 'follow') {
          let x = T.sx, y = T.sy, d = T.sdir, ok = true;
          lines = [];
          for (let leg = 0; leg <= cfg.turns && ok; leg++) {
            if (leg) { const right = t.chance(0.5); d = (d + (right ? 1 : 3)) % 4; lines.push(right ? C.turns.right : C.turns.left); }
            let room = 0;
            while (this.inside(T, x + DX[d] * (room + 1), y + DY[d] * (room + 1))) room++;
            if (!room) { ok = false; break; }
            const n = t.int(1, Math.min(room, 3));
            x += DX[d] * n; y += DY[d] * n;
            lines.push(leg ? `Go ${C.say.number(n)} ${n === 1 ? 'block' : 'blocks'}.` : `Go straight ahead for ${C.say.number(n)} ${n === 1 ? 'block' : 'blocks'}.`);
          }
          if (!ok || (x === T.sx && y === T.sy)) continue;
          T.tx = x; T.ty = y;
          lines.push('Stop there.');
          gloss.push(...C.directionWords);
        } else {
          T.tx = t.int(T.mode === 'between' ? 1 : 0, cfg.cols - (T.mode === 'between' ? 2 : 1)); T.ty = t.int(0, cfg.rows - 1);
          if (Math.abs(T.tx - T.sx) + Math.abs(T.ty - T.sy) < 2) continue;
          if (T.mode === 'go') {
            const id = this.at(T, T.tx, T.ty);
            lines = [`Excuse me. How can I get to the ${name(id)}?`];
            gloss.push([name(id), C.places[id].th]);
          } else {
            const [a, b] = t.shuffle([this.at(T, T.tx - 1, T.ty), this.at(T, T.tx + 1, T.ty)]);
            lines = [`Please take me to the place between the ${name(a)} and the ${name(b)}.`];
            gloss.push(['between ... and ...', 'ระหว่าง ... กับ ...'], [name(a), C.places[a].th], [name(b), C.places[b].th]);
          }
        }
        break;
      }
      return Object.assign(T, { x: T.sx, y: T.sy, dir: T.sdir }, lib.text(t, B, lines, gloss));
    },
    actions(T) {
      const a = ['left', 'right'];
      if (this.inside(T, T.x + DX[T.dir], T.y + DY[T.dir])) a.push('fwd');
      if (T.x !== T.sx || T.y !== T.sy || T.dir !== T.sdir) a.push('restart');
      return a.concat('submit');
    },
    apply(T, id) {
      if (id === 'left') T.dir = (T.dir + 3) % 4;
      if (id === 'right') T.dir = (T.dir + 1) % 4;
      if (id === 'fwd') { T.x += DX[T.dir]; T.y += DY[T.dir]; }
      if (id === 'restart') { T.x = T.sx; T.y = T.sy; T.dir = T.sdir; }
    },
    check: (T) => (T.x === T.tx && T.y === T.ty ? { ok: true } : { ok: false, key: 'bad.walk-' + T.mode }),
    reveal(T) { T.x = T.tx; T.y = T.ty; return { key: 'reveal.walk' }; },
    solve(T) {
      const out = [];
      let d = T.dir;
      const go = (want, n) => {
        if (!n) return;
        const turn = (want - d + 4) % 4;
        out.push(...(turn === 3 ? ['left'] : Array(turn).fill('right')), ...Array(n).fill('fwd'));
        d = want;
      };
      go(T.tx > T.x ? 1 : 3, Math.abs(T.tx - T.x));
      go(T.ty > T.y ? 2 : 0, Math.abs(T.ty - T.y));
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
