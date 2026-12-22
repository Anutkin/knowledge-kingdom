// Family tree view: three generations around Mary.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  const AT = { grandfather: [22, 14], grandmother: [46, 14], aunt: [15, 50], father: [46, 50], mother: [78, 50], brother: [20, 86], sister: [80, 86] };
  const AT_SMALL = { father: [32, 22], mother: [70, 22], brother: [20, 78], sister: [80, 78] };
  KK.evViews.family = ({ h, svg, t, C, speech, words, cards, place, name }) => ({
    avatar: () => '👧',
    bubble: (S, T) => speech(T, t('family.do')),
    panels(S, T) {
      const has = (id) => T.slots.includes(id);
      const small = !has('grandfather');
      const at = small ? AT_SMALL : AT;
      const line = (d) => svg('path', { d, fill: 'none', stroke: '#b08a55', 'stroke-width': 1.2, 'vector-effect': 'non-scaling-stroke', style: 'stroke-width:4px' });
      const tree = h('div', { class: 'scene tree' + (small ? ' small' : '') },
        svg('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
          has('grandfather') ? line('M22 14H46M34 14V32M34 32H46V50') : null, has('aunt') ? line('M34 32H15V50') : null,
          line(small ? 'M32 22H70M50 22V78M20 78V50H80V78' : 'M46 50H78M62 50V68M20 86V68H80V86M50 68V86')),
        h('div', { class: 'spot me', style: `left:50%;top:${small ? 78 : 86}%` }, h('span', { class: 'em' }, '👧'), h('small', {}, 'Mary')),
        T.slots.map((id, j) => {
          const card = T.put[j] === null ? '?' : T.cards[T.put[j]];
          return h('div', { class: 'spot', style: `left:${at[id][0]}%;top:${at[id][1]}%` },
            place(T, j, h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, C.family[id].face), h('small', {}, card), T.live ? h('small', { class: 'cap' }, name({ en: id, th: C.family[id].th })) : null),
              { attrs: { 'aria-label': `${C.family[id].th}: ${card}` } }));
        }));
      return [h('div', { class: 'panel' }, tree), cards(T, (c) => c)];
    },
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
