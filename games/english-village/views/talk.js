// Reception desk view: the visitor's question, the Thai meaning of the reply and the word tiles.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.talk = ({ h, t, C, speech, tiles }) => {
    const x = (T) => C.talks[T.talk];
    const end = (T) => x(T).say.slice(-1);
    return {
      vars: (S, T) => ({ say: x(T).say, th: x(T).th, first: T.answers[0][0], last: T.answers[0][T.answers[0].length - 1], extra: T.tiles.length > T.answers[0].length ? t('hint.talk-extra') : '' }),
      bubble: (S, T) => speech(T, t('talk.do')),
      panels: (S, T) => [h('div', { class: 'panel wide meaning' }, h('b', {}, t('talk.meaning')), ' ', h('span', { lang: 'th' }, x(T).th)), tiles(T, 'words', end(T))],
      hint: (S, T, v) => [t('hint.talk', v) + v.extra],
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
