// Clubs view: club boards with name cards.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.club = ({ h, t, C, speech, words, cards, place, name }) => ({
    avatar: () => '👨‍🏫',
    bubble: (S, T) => speech(T, t('club.do')),
    panels(S, T) {
      const kid = (n) => `${T.girls.includes(n) ? '👧' : '👦'} ${n}`;
      return [h('div', { class: 'panel' }, h('h4', {}, t('club.boards')), h('div', { class: 'clubs' }, T.slots.map((id, j) => h('div', { class: 'club' },
        h('span', { class: 'em', 'aria-hidden': 'true' }, C.hobbies[id].emoji), T.live ? h('small', {}, name(C.hobbies[id])) : null,
        place(T, j, T.put[j] === null ? '＋' : kid(T.cards[T.put[j]]), { attrs: { 'aria-label': C.hobbies[id].th + (T.put[j] === null ? '' : ': ' + T.cards[T.put[j]]) } }))))),
      cards(T, kid)];
    },
    hint: (S, T) => words(T.gloss).concat(T.lines.some((l) => !/like|enjoy|favourite/.test(l)) ? [] : S.branch === 3 ? [t('hint.club')] : []),
  });
})(typeof window !== 'undefined' ? window : globalThis);
