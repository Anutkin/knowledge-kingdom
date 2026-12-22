// Zoo view: animals to feed.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.zoo = ({ h, t, C, speech, words, submitRow, picture, name }) => ({
    avatar: () => '👩‍🌾',
    vars: (S, T) => ({ list: T.want.map((a) => name(C.animals[a])).join(', ') }),
    bubble: (S, T) => speech(T, t('zoo.do')),
    panels: (S, T) => [h('div', { class: 'panel wide' },
      h('div', { class: 'picks zoo' }, T.animals.map((a) => { const on = T.on.includes(a); return picture('f:' + a, C.animals[a], { caption: (on ? '🥣 ' : '') + (T.live ? name(C.animals[a]) : ''), pressed: on, cls: on ? 'on' : '' }); })),
      submitRow())],
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
