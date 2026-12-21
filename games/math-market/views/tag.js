// Price tag view: the multipack, its price sticker and the blank tag.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.tag = ({ h, t, fmt, en, C, keypad, submitRow, itemName, bubble }) => ({
    avatar: () => '🧑‍💼',
    vars: (S, T) => ({ k: T.k, price: fmt.int(T.price), each: fmt.int(T.unit), item: itemName(T.item), unit: en() ? '' : C.items[T.item].unitTh, k10: fmt.int(T.k * 10) }),
    bubble: (S, T, v) => bubble(t('tag.ask', v)),
    panels(S, T) {
      const it = C.items[T.item];
      return [
        h('div', { class: 'panel' },
          h('div', { class: 'pack' },
            h('div', { class: 'crate', 'aria-label': `${T.k}` }, T.k <= 12 ? it.emoji.repeat(T.k) : `${it.emoji} × ${T.k}`),
            h('div', { class: 'sticker' }, `${fmt.int(T.price)} ฿`)),
          h('div', { class: 'pricetag', 'data-ga-readout': 'entry' }, (T.entry || '?'), h('small', {}, t('tag.card', { unit: en() ? '' : it.unitTh })))),
        h('div', { class: 'panel' }, keypad(false), submitRow()),
      ];
    },
    hint: (S, T, v) => [t('hint.tag', v)],
  });
})(typeof window !== 'undefined' ? window : globalThis);
