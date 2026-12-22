// Classroom view: a drawn desk, chair and box with places to put things.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  const AT = { deskOn: [21, 27], deskUnder: [21, 72], between: [43.5, 76], chairOn: [58, 46], chairUnder: [57.5, 78], boxIn: [87, 47], boxBehind: [87, 20], boxFront: [85, 86], boxNext: [72.5, 76] };
  KK.evViews.room = ({ h, svg, t, C, speech, words, cards, place }) => ({
    avatar: () => '👩‍🏫',
    bubble: (S, T) => speech(T, t('room.do')),
    panels(S, T) {
      const wood = '#b9824a', dark = '#8a5a2b';
      const r = (x, y, w, hh, fill) => svg('rect', { x, y, width: w, height: hh, fill, rx: 1 });
      const scene = h('div', { class: 'scene room' },
        svg('svg', { viewBox: '0 0 200 130', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
          r(0, 0, 200, 78, '#eaf5f4'), r(0, 78, 200, 52, '#f3dfbf'),
          r(82, 6, 62, 26, '#2f6b4f'), svg('text', { x: 113, y: 23, 'text-anchor': 'middle', fill: '#fff', 'font-size': 9 }, 'English'),
          r(8, 50, 68, 7, wood), r(12, 57, 5, 58, dark), r(67, 57, 5, 58, dark), // desk
          r(98, 34, 5, 40, dark), r(98, 74, 34, 6, wood), r(99, 80, 4, 37, dark), r(127, 80, 4, 37, dark), // chair
          svg('path', { d: 'M158 52 L152 44 M190 52 L196 44', stroke: dark, 'stroke-width': 3 }), r(158, 52, 32, 46, '#d9a866'), svg('path', { d: 'M158 72H190', stroke: '#c08f4e', 'stroke-width': 1.5 })),
        T.slots.map((id, j) => {
          const c = T.put[j] === null ? null : C.things[T.cards[T.put[j]]];
          return h('div', { class: 'spot', style: `left:${AT[id][0]}%;top:${AT[id][1]}%` },
            place(T, j, c ? c.emoji : T.live ? h('small', {}, C.spots[id].th) : '·', { cls: 'round', attrs: { 'aria-label': C.spots[id].th + (c ? ': ' + c.th : '') } }));
        }));
      return [h('div', { class: 'panel' }, scene), cards(T, (c) => h('span', { class: 'pic' }, h('span', { class: 'em' }, C.things[c].emoji), T.live ? h('small', {}, C.things[c].th) : null))];
    },
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
