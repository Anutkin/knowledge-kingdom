// Moon view: turn through its shapes, order them, or place the Moon around the Earth.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.moon = ({ h, svg, btn, t, C, pick, task, panel, rows, submitRow, draw }) => ({
    avatar: () => '🌙',
    figure: (T) => draw.moon(T.phase, t('moon.space'), 'big'), // the name of the shape would give the answer away
    option: (o, label) => draw.moon(o.pic, label, 'small'),
    vars: (S, T) => (T.mode === 'order' ? {} : { day: pick(C.phases[T.phase]), look: pick(C.phases[T.phase].look) }),
    bubble(S, T) {
      if (T.mode === 'order') return task(t('moon.order', { day: pick(C.phases[T.from]) }), t('moon.south'));
      if (T.mode === 'model') return task(t('moon.model', { day: pick(C.phases[T.phase]) }), t('moon.above'));
      if (T.mode === 'next') { const n = (C.phases[T.phase].day - C.phases[T.from].day + 30) % 30; return task(t('moon.next', { day: pick(C.phases[T.from]), n }), t('moon.south')); }
      return task(t('moon.shape', { day: pick(C.phases[T.phase]) }), t('moon.south'));
    },
    panels(S, T) {
      if (T.mode === 'order') return rows(T, t('moon.strip'), (j) => j + 1, (i) => draw.moon(i, pick(C.phases[i].look), 'small'));
      if (T.mode === 'model') {
        // Sun on the right; the Moon goes anticlockwise seen from above the North Pole
        const at = (i, r) => { const a = Math.PI * i / 4; return [50 + r * Math.cos(a), 50 - r * Math.sin(a)]; };
        return [h('div', { class: 'panel meter' }, h('h4', {}, t('moon.want')), draw.moon(T.phase, pick(C.phases[T.phase].look), 'big')),
          panel(t('moon.space'), h('div', { class: 'scene orbit' }, svg('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, svg('circle', { cx: 50, cy: 50, r: 31, fill: 'none', stroke: '#8b96b8', 'stroke-dasharray': '2 2' }), svg('text', { x: 50, y: 54, 'font-size': 14, 'text-anchor': 'middle' }, '🌍'), svg('text', { x: 94, y: 54, 'font-size': 11, 'text-anchor': 'middle' }, '☀️')),
            C.phases.map((_, i) => { const [x, y] = at(i, 31); return btn('o:' + i, T.pick === i ? '🌕' : '', 'spot round' + (T.pick === i ? ' sel' : ''), { style: `left:${x}%;top:${y}%`, 'aria-label': t('moon.place', { n: i + 1 }), 'aria-pressed': String(T.pick === i) }); })), submitRow())];
      }
      return [T.mode === 'next' ? h('div', { class: 'panel meter' }, h('h4', {}, t('moon.tonight', { day: pick(C.phases[T.from]) })), draw.moon(T.from, pick(C.phases[T.from].look), 'big')) : null,
        h('div', { class: 'panel meter' + (T.mode === 'next' ? '' : ' wide') }, h('h4', {}, t('moon.yours')), h('div', { class: 'turner' }, btn('m-', '◀', '', { 'aria-label': t('moon.back') }), draw.moon(T.val, pick(C.phases[T.val].look), 'big'), btn('m+', '▶', '', { 'aria-label': t('moon.on') })), submitRow())].filter(Boolean);
    },
    hint: (S, T) => t('hint.moon-' + (T.mode === 'model' ? 'model' : 'shape')).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
