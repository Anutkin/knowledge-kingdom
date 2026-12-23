// Mystery animal view: a scanner with three features, five groups, then others like it.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.mystery = ({ h, btn, t, C, pick, task, face, choice, submitRow }) => ({
    avatar: (S, T) => (T.step === 'group' ? '❔' : C.living[T.animal].emoji),
    vars: (S, T) => ({ animal: pick(C.living[T.animal]), group: pick(C.groups[T.group]), list: T.want.map((x) => pick(C.living[x])).join(', '), why: pick(C.groups[T.group].skin) }),
    bubble: (S, T, v) => (T.step === 'group' ? task(t('mystery.do'), t('mystery.scans', { n: T.scans - T.seen.length })) : task(t('mystery.found', v), t('mystery.members', v))),
    panels(S, T) {
      if (T.step === 'members') return [h('div', { class: 'panel wide' }, h('h4', {}, `${C.groups[T.group].emoji} ${pick(C.groups[T.group])}`), h('div', { class: 'picks' }, T.offer.map((x) => btn('a:' + x, face(C.living[x]), 'tile' + (T.on.includes(x) ? ' on' : ''), { 'aria-pressed': String(T.on.includes(x)) }))), submitRow())];
      return [h('div', { class: 'panel' }, h('h4', {}, t('mystery.scanner')), h('div', { class: 'scans' }, Object.keys(C.scans).map((s) => (T.seen.includes(s)
        ? h('div', { class: 'scan' }, h('b', {}, `${C.scans[s].emoji} ${pick(C.scans[s])}`), h('div', {}, pick(C.groups[T.group][s])))
        : btn('s:' + s, `${C.scans[s].emoji} ${t('mystery.scan')} ${pick(C.scans[s])}`))))),
      h('div', { class: 'panel' }, h('h4', {}, t('mystery.groups')), h('div', { class: 'picks' }, Object.keys(C.groups).map((g) => choice(T, g, face(C.groups[g])))), submitRow())];
    },
    hint: (S, T) => (T.step === 'group' ? Object.values(C.groups).map((g) => `${g.emoji} ${pick(g)}: ${pick(g.skin)}`) : ['skin', 'breath', 'young'].map((s) => `${C.scans[s].emoji} ${pick(C.groups[T.group][s])}`)),
  });
})(typeof window !== 'undefined' ? window : globalThis);
