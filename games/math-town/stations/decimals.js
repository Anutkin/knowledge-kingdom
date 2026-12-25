// Chapter 2, decimals. post: put a scooter on a number line. cloth: multiply and divide decimals.
// parcel: change units and write them as decimals. Decimals are whole numbers of thousandths.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtStations = KK.mtStations || {};

  KK.mtStations.post = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes);
      if (mode === 'frac') {
        const d = t.pick(cfg.dens);
        let n; do n = t.int(1, d - 1); while (L.gcd(n, d) > 1);
        return L.knobs.start([['v', 0, 1000 * n / d, 0, 1000, cfg.steps]], { mode, n, d, lo: 0, hi: 1000 });
      }
      const places = t.pick(cfg.places), u = 10 ** (3 - places);
      let x; do x = t.int(1000, 9999); while (x % u === 0);
      if (places === 0) x = Math.floor(x / 100) * 100 + (x % 1000 < 100 ? 300 : 0); // 3.7
      else if (places === 1) { x = Math.floor(x / 10) * 10; if (x % 100 === 0) x += 40; }
      const base = Math.floor(x / u) * u, want = Math.floor(x / u + 0.5) * u;
      return L.knobs.start([['v', base - u, want, base - 2 * u, base + 3 * u, [u]]], { mode, x, places, lo: base - 2 * u, hi: base + 3 * u });
    },
  });

  KK.mtStations.cloth = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), u = 10 ** (3 - cfg.places);
      const dec = (lo, hi, unit = u) => { let v; do v = t.int(lo * 1000 / unit, hi * 1000 / unit) * unit; while (v % 1000 === 0); return v; };
      const k = t.int(...cfg.k);
      const Q = (want, o) => L.num.start({ a: want }, Object.assign({ mode }, o));
      if (mode === 'times') { const x = dec(1, cfg.max); return Q(x * k, { x, k }); }
      if (mode === 'times2') { const x = dec(1, 9, 100), y = dec(1, 9, u === 1 ? 10 : u); return Q(x * y / 1000, { x: Math.min(x, y), y: Math.max(x, y) }); }
      if (mode === 'share') { const one = dec(1, Math.max(3, cfg.max / 4)); return Q(one, { x: one * k, k }); }
      if (mode === 'whole') {
        let d, n; do { d = t.pick([2, 4, 5, 8, 20, 25]); n = t.int(d === 8 ? 1 : 3, 60); } while (n % d === 0);
        return Q(1000 * n / d, { x: n * 1000, k: d });
      }
      if (mode === 'ten') {
        const p = t.pick([10, 100, 1000]);
        if (t.chance(0.5)) { const x = dec(1, 9); return Q(x * p, { x, p, up: true }); }
        const q = p === 1000 ? 100 : p, one = t.int(11, 99) * (q === 10 ? 100 : 10); // 1.1-9.9 or 0.11-0.99
        return Q(one, { x: one * q, p: q, up: false });
      }
      // two steps: y metres at p baht, paid with a note
      let y, p; do { y = t.int(3, 30) * 500; p = t.int(12, 48); } while (y % 1000 === 0 || y * p > 990000);
      const cost = y * p, pay = [100, 500, 1000].find((n) => n * 1000 > cost);
      return Q(pay * 1000 - cost, { y, p, pay });
    },
  });

  const PIECES = { kg: [1000, 500, 200, 100, 50, 10, 5], m: [100, 50, 10, 5, 1], km: [1000, 500, 200, 100, 50, 10, 5], l: [1000, 500, 200, 100, 50, 10, 5] };
  function fill(T) { const out = []; let left = T.target; for (const p of T.pieces) while (left >= p) { out.push(p); left -= p; } return out; }
  KK.mtStations.parcel = (C, L) => ({
    gen(t, cfg) {
      const mode = t.pick(cfg.modes), unit = t.pick(['kg', 'm', 'km', 'l']), F = C.units[unit].factor;
      const s = Math.max(F / 10 ** cfg.places, F / 1000, 1), small = (lo, hi) => { let v; do v = t.int(Math.ceil(lo * F / s), Math.floor(hi * F / s)) * s; while (v % F === 0); return v; };
      if (mode === 'make') { const v = small(1.1, 3.9); return { mode, unit, target: cfg.places === 3 && F === 1000 ? Math.round(v / 5) * 5 || 5 : v, pieces: PIECES[unit].filter((p) => p >= Math.min(s, 100) || (cfg.places === 3 && F === 1000 && p >= 5)), on: [] }; }
      const b = small(0.1, 0.9), a = small(1.1, 8.9), k = 1000 / F;
      return L.num.start({ a: (mode === 'total' ? a + b : a - b) * k }, { mode, unit, a, b });
    },
    actions(T) {
      if (T.mode !== 'make') return L.num.actions(T);
      return (T.on.length < 30 ? T.pieces.map((p) => 'p' + p) : []).concat(T.on.length ? ['pundo', 'pclear', 'submit'] : []);
    },
    apply(T, id) {
      if (/^p\d+$/.test(id)) T.on.push(Number(id.slice(1)));
      else if (id === 'pundo') T.on.pop();
      else if (id === 'pclear') T.on = [];
    },
    check(T) {
      if (T.mode !== 'make') return L.num.check(T);
      const v = T.on.reduce((a, b) => a + b, 0);
      return v === T.target ? { ok: true } : { ok: false, key: v > T.target ? 'bad.mt-high' : 'bad.mt-low' };
    },
    fill,
    reveal(T) { if (T.mode === 'make') T.on = fill(T); else L.num.reveal(T); },
    solve(T) { return T.mode === 'make' ? (T.on.length ? ['pclear'] : []).concat(fill(T).map((p) => 'p' + p), 'submit') : L.num.solve(T); },
  });
})(typeof window !== 'undefined' ? window : globalThis);
