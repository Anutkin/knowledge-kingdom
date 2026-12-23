// Recycling centre view: coloured bins, or three boards for Reduce, Reuse and Recycle.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.recycle = ({ h, t, C, speech, words, sorter, name }) => ({
    avatar: () => '♻️',
    bubble: (S, T) => speech(T, t(T.mode === 'three' ? 'recycle.doThree' : 'recycle.do')),
    panels(S, T) {
      if (T.mode === 'three') {
        return sorter(T, t('recycle.boards'), (x) => h('span', { lang: 'en', class: 'act' }, C.greenActs[x].en),
          (b) => ({ head: `${C.threeR[b].emoji} ${C.threeR[b].en}`, label: C.threeR[b].en }));
      }
      return sorter(T, t('recycle.bins'),
        (x) => h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, C.rubbish[x].emoji), T.live ? h('small', {}, name(C.rubbish[x])) : null),
        (b) => ({ head: '🗑️', sub: T.live ? C.bins[b].th : '', label: name(C.bins[b]), color: C.bins[b].hex }),
        (x) => C.rubbish[x].th);
    },
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
