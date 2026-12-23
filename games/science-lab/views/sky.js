// Moon path view: an arc over the horizon with places for times.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slTime = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; // minutes after midnight
  KK.slViews.sky = ({ h, svg, t, C, pick, task, cards, place }) => ({
    avatar: () => '🌄',
    vars: (S, T) => ({ rise: KK.slTime(T.rise), set: KK.slTime(T.set) }),
    bubble: (S, T, v) => task(t('sky.do', { day: pick(C.phases[C.moonPaths[T.phase].phase]), ...v }), t('sky.' + T.facing)),
    panels(S, T) {
      const n = T.put.length, east = T.facing === 'south';
      const at = (j) => { const a = Math.PI * (1 - j / (n - 1)); return `left:${50 + 40 * Math.cos(a)}%;top:${78 - 58 * Math.sin(a)}%`; };
      return [h('div', { class: 'panel' }, h('div', { class: 'scene sky' },
        svg('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, svg('rect', { y: 86, width: 100, height: 14, fill: '#3f7a4d' }), svg('path', { d: 'M10 78 A40 58 0 0 1 90 78', fill: 'none', stroke: '#fdf3c0', 'stroke-width': .8, 'stroke-dasharray': '2 2' })),
        T.put.map((c, j) => h('span', { class: 'spot', style: at(j) }, place(T, j, c === null ? '🌕' : KK.slTime(T.cards[c]), { attrs: { 'aria-label': t('sky.place', { n: j + 1 }) + (c === null ? '' : ': ' + KK.slTime(T.cards[c])) } }))),
        h('b', { class: 'side left' }, t(east ? 'sky.e' : 'sky.w')), h('b', { class: 'side right' }, t(east ? 'sky.w' : 'sky.e')))), cards(T, (m) => KK.slTime(m))];
    },
    hint: () => t('hint.sky').split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
