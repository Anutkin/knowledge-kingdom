// Festival view: a calendar page and the party box.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.festival = ({ h, btn, t, C, speech, words, submitRow, picture, stepper, name }) => ({
    vars: (S, T) => ({ list: T.want.map((p) => name(C.party[p])).join(', ') }),
    bubble: (S, T) => speech(T, t('festival.do' + (T.set ? '' : 'Box'))),
    panels(S, T) {
      const box = h('div', { class: 'panel' + (T.set ? '' : ' wide') }, h('h4', {}, t('festival.box')),
        h('div', { class: 'picks' }, T.offer.map((p) => { const on = T.box.includes(p); return picture('i:' + p, C.party[p], { caption: T.live ? name({ en: C.party[p].en.replace(/^(an?|some) /, ''), th: C.party[p].th }) : '', pressed: on, cls: on ? 'on' : '' }); })),
        submitRow());
      if (!T.set) return [box];
      const month = C.months[T.set[0] - 1], th = C.monthsTh[T.set[0] - 1];
      return [h('div', { class: 'panel' }, h('h4', {}, t('festival.date')),
        h('div', { class: 'calendar' }, h('div', { class: 'month' }, month, T.live ? h('small', {}, th) : null), h('div', { class: 'date' }, String(T.set[1]))),
        stepper(t('festival.month'), [['m-', '◀']], [['m+', '▶']], String(T.set[0]), 'month'),
        stepper(t('festival.day'), [['d-10', '−10'], ['d-1', '−1']], [['d+1', '+1'], ['d+10', '+10']], String(T.set[1]), 'day')), box];
    },
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
