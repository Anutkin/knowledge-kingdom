// States of matter view: things to sort, or a table of facts to tick.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.matter = ({ h, btn, t, C, pick, task, face, bin, sorter, submitRow }) => ({
    bubble: (S, T) => task(t('matter.' + T.mode)),
    panels(S, T) {
      if (T.mode === 'sort') return sorter(T, t('matter.groups'), (x) => face(C.things[x]), (b) => bin(C.states[b]));
      const states = Object.keys(C.states);
      return [h('div', { class: 'panel wide' }, h('div', { class: 'facts' }, h('span', {}), states.map((s) => h('b', {}, `${C.states[s].emoji} ${pick(C.states[s])}`)),
        Object.keys(C.stateFacts).flatMap((f) => [h('span', { class: 'var' }, pick(C.stateFacts[f]))].concat(states.map((s) => { const on = T.on.includes(`${s}-${f}`); return btn(`f:${s}-${f}`, on ? '✓' : '–', on ? 'on' : '', { 'aria-pressed': String(on), 'aria-label': `${pick(C.states[s])}: ${pick(C.stateFacts[f])}` }); })))), submitRow())];
    },
    hint: (S, T) => t('hint.matter-' + T.mode).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
