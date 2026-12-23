// Craft shop view. A picture cannot show what a thing is made of, so products always have a Thai name.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.craft = ({ h, t, C, speech, words, sorter }) => ({
    avatar: () => '👵',
    bubble: (S, T) => speech(T, t('craft.do')),
    panels: (S, T) => sorter(T, t('craft.tables'),
      (c) => h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, C.crafts[c].emoji), h('small', { lang: 'th' }, C.crafts[c].th)),
      (b) => ({ head: `${C.craftTables[b].emoji} ${C.craftTables[b].en}`, sub: T.live ? C.craftTables[b].th : '', label: C.craftTables[b].en })),
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
