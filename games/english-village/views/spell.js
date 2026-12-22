// Sign workshop view: a picture, its Thai meaning and letter tiles.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.spell = ({ h, t, C, bubble, listenBtn, tiles }) => {
    const w = (T) => C.spelling[T.unit][T.index];
    return {
      avatar: () => '👩‍🎨',
      vars: (S, T) => ({ word: w(T)[0], th: w(T)[1], len: w(T)[0].length, first: w(T)[0][0], last: w(T)[0].slice(-1) }),
      bubble: (S, T, v) => bubble(t('spell.do', v), h('div', { class: 'row' }, listenBtn(v.word))),
      panels: (S, T, v) => [h('div', { class: 'panel wide signboard' }, h('span', { class: 'em', 'aria-hidden': 'true' }, w(T)[2]), h('b', { lang: 'th' }, v.th)), tiles(T, 'letters')],
      hint: (S, T, v) => [t('hint.spell', v)],
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
