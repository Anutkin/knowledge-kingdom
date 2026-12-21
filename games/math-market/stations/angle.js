// Sign workshop: turn an arm on a protractor to an exact angle, or to any angle of a kind
// (acute, right, obtuse, straight, reflex).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.angle = (C) => {
    const kindOf = (a) => (a <= 0 ? 'none' : a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : a === 180 ? 'straight' : 'reflex');
    const SAMPLE = { acute: 40, right: 90, obtuse: 120, straight: 180, reflex: 270 };
    return {
      kindOf,
      gen(t, cfg) {
        const mode = t.pick(cfg.modes);
        const u = cfg.unit;
        const T = { mode, sign: t.int(0, C.signs.length - 1), deg: 0, max: cfg.max, steps: cfg.steps };
        if (mode === 'kind') T.want = t.pick(cfg.kinds);
        else if (cfg.kinds.includes('reflex') && t.chance(0.5)) T.target = Math.ceil(181 / u) * u + t.int(0, Math.floor((359 - 181) / u)) * u;
        else T.target = t.int(1, Math.floor(179 / u)) * u;
        return T;
      },
      actions(T) {
        const a = [];
        for (const s of T.steps) if (T.deg + s <= T.max) a.push('a+' + s);
        for (const s of T.steps) if (T.deg - s >= 0) a.push('a-' + s);
        if (T.deg > 0) a.push('submit');
        return a;
      },
      apply(T, id) { if (/^a[+-]\d+$/.test(id)) T.deg += (id[1] === '+' ? 1 : -1) * Number(id.slice(2)); },
      check(T) {
        if (T.mode === 'kind') return kindOf(T.deg) === T.want ? { ok: true } : { ok: false, key: 'bad.angle-kind', vars: { now: kindOf(T.deg) } };
        return T.deg === T.target ? { ok: true } : { ok: false, key: T.deg > T.target ? 'bad.angle-big' : 'bad.angle-small' };
      },
      reveal(T) { T.deg = T.mode === 'kind' ? SAMPLE[T.want] : T.target; return { key: 'reveal.angle-' + T.mode }; },
      solve(T) {
        let left = (T.mode === 'kind' ? SAMPLE[T.want] : T.target) - T.deg; const out = [];
        for (const s of T.steps.slice().sort((a, b) => b - a)) while (left >= s) { out.push('a+' + s); left -= s; }
        return out.concat('submit');
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
