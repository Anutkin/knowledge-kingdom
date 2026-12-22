// Clinic view: the patient's symptom chart, then the doctor's should / shouldn't card.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.clinic = ({ h, btn, t, C, speech, words, submitRow, picture, name }) => ({
    avatar: (S, T) => (T.step === 'symptom' ? '🤒' : '👩‍⚕️'),
    vars: (S, T) => ({ sick: T.sick.map((s) => name(C.symptoms[s])).join(', ') }),
    bubble: (S, T) => (T.step === 'symptom' ? speech(T, t('clinic.do1')) : speech(T, t('clinic.do2'), T.doctor)),
    panels(S, T) {
      if (T.step === 'symptom') {
        return [h('div', { class: 'panel wide' }, h('h4', {}, t('clinic.chart')),
          h('div', { class: 'picks' }, T.symptoms.map((s) => picture('s:' + s, C.symptoms[s], { caption: name({ en: C.symptoms[s].en, th: C.symptoms[s].th }), pressed: T.ticks.includes(s), cls: T.ticks.includes(s) ? 'on' : '' }))),
          submitRow())];
      }
      return [h('div', { class: 'panel wide' }, h('h4', {}, t('clinic.card')),
        h('ul', { class: 'advice' }, T.advice.map((a) => h('li', {}, h('span', { class: 'em', 'aria-hidden': 'true' }, C.advice[a].emoji), h('span', {}, name(C.advice[a])),
          btn('y:' + a, '✓', 'yes' + (T.card[a] === 'y' ? ' on' : ''), { 'aria-label': `${t('clinic.should')} ${C.advice[a].th}`, 'aria-pressed': String(T.card[a] === 'y') }),
          btn('n:' + a, '✗', 'no' + (T.card[a] === 'n' ? ' on' : ''), { 'aria-label': `${t('clinic.shouldnt')} ${C.advice[a].th}`, 'aria-pressed': String(T.card[a] === 'n') })))),
        h('p', { class: 'small muted' }, t('clinic.key')), submitRow())];
    },
    hint: (S, T) => words(T.step === 'symptom' ? T.gloss : T.gloss2),
  });
})(typeof window !== 'undefined' ? window : globalThis);
