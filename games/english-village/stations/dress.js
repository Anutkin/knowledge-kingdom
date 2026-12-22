// Weather and clothes: dress the friend in the right clothes and colours.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.dress = (C, lib) => ({
    gen(t, cfg, B) {
      const weather = t.pick(Object.keys(C.weather));
      const parts = lib.some(t, C.weather[weather].wear, cfg.n).map((opts) => t.pick(opts));
      const colors = lib.some(t, Object.keys(C.colors), cfg.n);
      const want = {};
      parts.forEach((id, i) => { want[id] = colors[i]; });
      const girl = parts.includes('skirt') || t.chance(0.5);
      const name = t.pick(girl ? C.names.f : C.names.m);
      // we wear clothes but carry an umbrella, so it gets its own sentence
      const worn = parts.filter((id) => C.clothes[id].on !== 'hand'), carried = parts.filter((id) => C.clothes[id].on === 'hand');
      const plainName = (id) => (C.clothes[id].many ? C.clothes[id].en : C.say.a(C.clothes[id].en));
      const say = cfg.split ? plainName : (id) => C.say.colored(want[id], C.clothes[id]);
      const lines = [C.weather[weather].en];
      lines.push(`${name} is wearing ${C.say.list(worn.map(say))}.`);
      carried.forEach((id) => lines.push(`${girl ? 'She' : 'He'} is carrying ${say(id)}.`));
      if (cfg.split) { // clothes first, colours later, so the whole text has to be read
        lines.push(...t.shuffle(parts.map((id, i) => `The ${C.clothes[id].en} ${C.clothes[id].many ? 'are' : 'is'} ${colors[i]}.`)));
      }
      const gloss = [[C.weather[weather].en, C.weather[weather].th]].concat(parts.map((id) => [C.clothes[id].en, C.clothes[id].th]), colors.map((c) => [c, C.colors[c].th]));
      return Object.assign({ weather, girl, want, wear: {}, color: null }, lib.text(t, B, lines, gloss));
    },
    actions(T) {
      const a = Object.keys(C.colors).map((c) => 'k:' + c);
      Object.keys(C.clothes).forEach((id) => { if (T.color || T.wear[id]) a.push('w:' + id); });
      if (Object.keys(T.wear).length) a.push('submit');
      return a;
    },
    apply(T, id) {
      const [k, v] = id.split(':');
      if (k === 'k') { T.color = v; return; }
      if (T.wear[v] && (!T.color || T.wear[v] === T.color)) { delete T.wear[v]; return; } // same colour again: take it off
      for (const w of Object.keys(T.wear)) if (C.clothes[w].on === C.clothes[v].on) delete T.wear[w];
      T.wear[v] = T.color;
    },
    check(T) {
      const r = lib.picks.check(Object.keys(T.wear), Object.keys(T.want), 'dress');
      if (!r.ok) return r;
      const wrong = Object.keys(T.want).filter((w) => T.want[w] !== T.wear[w]).length;
      return wrong ? { ok: false, key: 'bad.dress-color', vars: { n: wrong } } : { ok: true };
    },
    reveal(T) { T.wear = Object.assign({}, T.want); return { key: 'reveal.dress' }; },
    solve(T) {
      const out = [];
      let color = T.color;
      for (const w of Object.keys(T.wear)) {
        if (T.want[w]) continue;
        if (color && color !== T.wear[w]) { out.push('k:' + T.wear[w]); color = T.wear[w]; }
        out.push('w:' + w);
      }
      for (const w of Object.keys(T.want)) if (T.wear[w] !== T.want[w]) { out.push('k:' + T.want[w], 'w:' + w); color = T.want[w]; }
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
