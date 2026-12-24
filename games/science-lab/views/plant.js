// Plant view: a numbered picture of a plant or a flower, or a story strip.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.plant = ({ h, t, C, pick, task, panel, rows, cards, place, draw }) => ({
    figure: (T) => draw[T.pic === 'flower' ? 'flower' : 'plant'](t('plant.picture')),
    avatar: (S, T) => (T.mode === 'path' ? C.paths[T.path].emoji : T.pic === 'flower' ? '🌺' : '🌻'),
    bubble: (S, T) => (T.mode === 'path' ? task(pick(C.paths[T.path]), t('plant.path')) : task(t(T.jobs ? 'plant.jobs' : 'plant.parts'))),
    panels(S, T) {
      if (T.mode === 'path') return rows(T, t('plant.steps'), (j) => j + 1, (i) => h('span', { class: 'act' }, pick(C.paths[T.path].steps[i])));
      const parts = C.plantParts[T.pic], ids = Object.keys(parts);
      const show = (id) => h('span', { class: 'act' }, pick(T.jobs ? parts[id].job : parts[id]));
      return [h('div', { class: 'panel plantbox' }, draw[T.pic === 'flower' ? 'flower' : 'plant'](t('plant.picture')),
        h('ol', { class: 'strip labelled' }, ids.map((id, j) => h('li', {}, h('span', { class: 'lab' }, T.jobs ? `${j + 1} ${pick(parts[id])}` : j + 1), place(T, j, T.put[j] === null ? '＋' : show(T.cards[T.put[j]])))))),
      cards(T, show)];
    },
    hint(S, T) {
      if (T.mode === 'path') return [t('hint.plant-path', { first: pick(C.paths[T.path].steps[0]) })];
      return T.jobs ? t('hint.plant-' + T.pic).split('|') : Object.values(C.plantParts[T.pic]).map((p) => `${pick(p)}: ${pick(p.job)}`);
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
