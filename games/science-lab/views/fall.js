// Gravity view: the Earth with people around it, each with an arrow to turn.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.fall = ({ h, svg, btn, t, C, pick, task, submitRow, draw }) => {
    const spot = (p, r) => { const a = Math.PI * p / 4; return `left:${50 + r * Math.sin(a)}%;top:${50 - r * Math.cos(a)}%`; };
    const thing = (T) => h('span', { class: 'thing', 'aria-hidden': 'true' }, C.drops[T.drop].emoji);
    // held(p, i) draws what the child at place p holds
    const globe = (T, held) => h('div', { class: 'scene globe' },
      svg('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, svg('circle', { cx: 50, cy: 50, r: 21, fill: '#4a90d9', stroke: '#2c5f96' }), svg('path', { d: 'M38 40 Q46 32 54 38 Q56 46 48 48 Q44 56 38 52 Z M56 52 Q66 50 66 58 Q60 66 54 62 Z', fill: '#6fbf5f' })),
      T.at.map((p) => h('span', { class: 'spot kid', style: spot(p, 26), 'aria-hidden': 'true' }, h('i', { style: `transform:rotate(${45 * p}deg)` }, '🧒'))),
      T.at.map(held));
    return {
      figure: (T) => globe(T, (p) => h('span', { class: 'spot kid', style: spot(p, 37) }, thing(T))), // no arrow: it would give the answer away
      option: (o, label) => h('span', { role: 'img', 'aria-label': label }, draw.arrow(o.pic)),
      avatar: (S, T) => C.drops[T.drop].emoji,
      vars: (S, T) => ({ thing: pick(C.drops[T.drop]) }),
      bubble: (S, T, v) => task(t('fall.do', v), t('fall.help')),
      panels(S, T) {
        return [h('div', { class: 'panel wide' }, globe(T, (p, i) => btn('r' + i, h('span', {}, thing(T), draw.arrow(T.dir[i])), 'spot turn', { style: spot(p, 40), 'aria-label': t('fall.turn', { n: i + 1, dir: t('fall.dir' + T.dir[i]) }) })),
        submitRow())];
      },
      hint: () => t('hint.fall').split('|'),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
