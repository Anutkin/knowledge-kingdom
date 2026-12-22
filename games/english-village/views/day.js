// Daily routine view: a timeline of clock times and activity cards.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.day = ({ h, t, C, speech, words, cards, place, name }) => {
    const act = (id) => C.routine.find((r) => r.id === id);
    const digital = (m) => { const hour = Math.floor(m / 60); return `${hour % 12 || 12}:${String(m % 60).padStart(2, '0')} ${hour < 12 ? 'a.m.' : 'p.m.'}`; };
    const label = (r) => name({ en: r.i.slice(2), th: r.th });
    return {
      bubble: (S, T) => speech(T, t('day.do')),
      panels(S, T) {
        const rows = h('ol', { class: 'timeline' }, T.times.map((m, j) => {
          const c = T.put[j] === null ? null : act(T.cards[T.put[j]]);
          return h('li', {}, h('span', { class: 'time' }, digital(m)), place(T, j, c ? `${c.emoji} ${T.live ? label(c) : ''}` : '＋', { attrs: { 'aria-label': `${digital(m)} ${c ? c.th : ''}` } }));
        }));
        return [h('div', { class: 'panel' }, h('h4', {}, t('day.plan')), rows, T.put.includes(null) && T.times.length > T.cards.length ? h('p', { class: 'small muted' }, t('day.spare')) : null),
          cards(T, (id) => h('span', { class: 'pic' }, h('span', { class: 'em' }, act(id).emoji), T.live ? h('small', {}, label(act(id))) : null))];
      },
      hint: (S, T) => words(T.gloss),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
