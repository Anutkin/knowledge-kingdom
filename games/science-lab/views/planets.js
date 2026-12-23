// Planets view: places from the Sun outwards, or a race against the Earth.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.planets = ({ h, t, C, pick, fmt, task, panel, dial, rows, submitRow, draw }) => ({
    vars(S, T) {
      if (T.mode !== 'race') return {};
      const r = C.races[T.race], p = C.planets[r.planet];
      return { name: pick(p), days: fmt.int(p.days), n: r.earth, all: fmt.int(365 * r.earth), laps: r.laps };
    },
    avatar: (S, T) => (T.mode === 'race' ? '🏁' : '☀️'),
    bubble: (S, T, v) => task(t('planets.' + T.mode, v), T.mode === 'race' ? t('planets.given', v) : null),
    panels(S, T, v) {
      if (T.mode === 'race') {
        const r = C.races[T.race], P = C.planets[r.planet], done = T.stars !== null;
        const lane = (Q, laps) => h('li', {}, draw.planet(Q), h('span', {}, h('b', {}, pick(Q)), h('small', {}, t('planets.year', { d: fmt.int(Q.days) }))), h('span', { class: 'laps' }, laps));
        return [panel(t('planets.track'), h('ul', { class: 'lanes' }, lane(C.planets.earth, t('planets.laps', { n: r.earth })), lane(P, done ? t('planets.laps', { n: r.laps }) : '?'))), panel(t('planets.answer', v), dial(T, t('planets.round')), submitRow())];
      }
      const note = (p) => (T.mode === 'period' ? t('planets.year', { d: fmt.int(p.days) }) : T.live || T.stars !== null ? t('planets.km', { n: fmt.int(p.km) }) : null);
      const show = (id) => h('span', { class: 'pic' }, draw.planet(C.planets[id]), h('small', {}, pick(C.planets[id])), note(C.planets[id]) ? h('small', { class: 'extra' }, note(C.planets[id])) : null);
      const near = T.mode === 'period' ? ['planets.short', 'planets.long'] : ['planets.near', 'planets.far'];
      return rows(T, t('planets.model-' + T.mode), (j) => (j === 0 ? t(near[0]) : j === T.put.length - 1 ? t(near[1]) : j + 1), show);
    },
    hint: (S, T, v) => t('hint.planets-' + T.mode, v).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
