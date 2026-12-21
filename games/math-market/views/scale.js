// Scale view: the target, the (maybe broken) display, the pan and the bag buttons.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.scale = ({ h, btn, t, fmt, en, C, submitRow, englishBubble, bubble }) => ({
    vars(S, T) {
      const placed = T.placed.reduce((a, b) => a + b, 0);
      const kg = (g) => fmt.kg(g, T.places);
      const big = T.portions.slice().sort((a, b) => b - a);
      return { kg: kg(T.target), now: kg(placed), sum: T.placed.map(kg).join(' + ') || '0', one: kg(1000),
        ex: `${kg(big[1])} + ${kg(big[2] || big[1])} = ${kg(big[1] + (big[2] || big[1]))}`,
        item: en() ? C.produce[T.produce].en : C.produce[T.produce].th };
    },
    bubble(S, T, v) {
      const P = C.produce[T.produce];
      if (T.english) return englishBubble(C.english.weightOrder(T.target, P.en), t('scale.do'));
      return bubble(`${P.emoji} ` + t('scale.ask', v), h('div', { class: 'muted' }, t('scale.do')));
    },
    panels(S, T, v) {
      const P = C.produce[T.produce];
      const placed = T.placed.reduce((a, b) => a + b, 0);
      return [
        h('div', { class: 'panel scale' },
          h('div', { class: 'chip' }, t('scale.target', { kg: v.kg })),
          T.live ? null : h('p', { class: 'muted', style: 'margin:6px 0' }, t('scale.broken')),
          h('div', { class: 'lcd' + (T.live ? '' : ' broken'), 'data-ga-readout': 'weight' }, (T.live ? fmt.kg(placed, T.places) : '-.' + '-'.repeat(T.places)) + ' kg'),
          h('div', { class: 'pan', 'aria-label': t('scale.bags') }, T.placed.map((g) => h('span', { class: 'bag' }, `${P.emoji} ${fmt.kg(g, T.places)}`)))),
        h('div', { class: 'panel' },
          h('div', { class: 'portions' }, T.portions.map((g) => btn('p' + g, `🛍️ ${fmt.kg(g, T.places)} ${t('unit.kg')}`))),
          submitRow(btn('pundo', t('game.undo')), btn('pclear', t('game.clear')))),
      ];
    },
    hint: (S, T, v) => [t(T.live ? 'hint.scale' : 'hint.scaleHidden', v)],
  });
})(typeof window !== 'undefined' ? window : globalThis);
