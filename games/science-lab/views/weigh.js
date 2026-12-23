// Spring scale view: read it, load it, or work out what it will show.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.weigh = ({ h, btn, t, C, pick, fmt, task, panel, dial, submitRow, draw }) => ({
    avatar: (S, T) => (T.mode === 'load' ? '🏋️' : C.hang[T.item].emoji),
    vars: (S, T) => ({ want: T.mode === 'load' ? T.target / 10 : T.want / 10, grams: fmt.int(T.grams || 0) }),
    bubble: (S, T) => (T.mode === 'load' ? task(t('weigh.load', { n: T.target / 10 })) : T.mode === 'mass' ? task(t('weigh.mass', { name: pick(C.hang[T.item]), g: fmt.int(T.grams) }), t('weigh.rule')) : task(t('weigh.read', { name: pick(C.hang[T.item]) }), t('weigh.still'))),
    panels(S, T) {
      if (T.mode !== 'load') return [h('div', { class: 'panel meter' }, draw.spring(T.mode === 'read' || T.stars !== null ? T.want : null, T.unit || 10, C.hang[T.item].emoji, t('weigh.scale'))), panel(t('weigh.value'), dial(T, 'N', 10), submitRow())];
      return [h('div', { class: 'panel meter' }, draw.spring(T.stars !== null ? T.target : null, 10, T.on.length ? '👜' : '', t('weigh.scale'))),
        panel(t('weigh.bags'), h('div', { class: 'picks' }, C.bags.map((n, i) => btn('g' + i, h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, '👜'), h('b', {}, `${n / 10} N`)), 'tile' + (T.on.includes(i) ? ' on' : ''), { 'aria-pressed': String(T.on.includes(i)) }))), submitRow())];
    },
    hint: (S, T) => t('hint.weigh-' + T.mode, { unit: (T.unit || 10) / 10 }).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
