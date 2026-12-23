// Story corner view: the story, a strip of numbered pictures, then the question with word tiles.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.story = ({ h, t, C, speech, words, cards, place, tiles, listenBtn }) => {
    const x = (T) => C.stories[T.story];
    // Pictures alone can be read in more than one way, so every scene keeps its Thai caption.
    const scene = (T, c) => h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, x(T).scenes[c][0]), h('small', { lang: 'th' }, x(T).scenes[c][1]));
    return {
      avatar: () => '📖',
      vars: (S, T) => ({ say: x(T).say, th: x(T).th, first: T.answers[0][0], last: T.answers[0][T.answers[0].length - 1], extra: T.tiles.length > T.answers[0].length ? t('hint.talk-extra') : '' }),
      bubble: (S, T) => h('div', { class: 'story' }, h('h3', { lang: 'en' }, x(T).title), speech(T, t(T.step === 'order' ? 'story.order' : 'story.answer'))),
      panels(S, T) {
        if (T.step === 'order') {
          return [h('div', { class: 'panel' }, h('h4', {}, t('story.strip')), h('ol', { class: 'strip' }, T.put.map((c, j) => h('li', {}, h('b', {}, String(j + 1)),
            place(T, j, c === null ? '＋' : scene(T, T.cards[c]), { attrs: { 'aria-label': `${j + 1}` + (c === null ? '' : ': ' + x(T).scenes[T.cards[c]][1]) } }))))),
          cards(T, (c) => scene(T, c))];
        }
        return [h('div', { class: 'panel wide meaning' }, h('b', {}, '❓ '), h('span', { lang: 'en' }, x(T).ask), ' ', listenBtn(x(T).ask), T.live ? h('div', {}, h('b', {}, t('talk.meaning')), ' ', h('span', { lang: 'th' }, x(T).th)) : null),
          tiles(T, 'words', '.')];
      },
      hint: (S, T, v) => (T.step === 'order' ? words(T.gloss) : [t('hint.talk', v) + v.extra, x(T).th]),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
