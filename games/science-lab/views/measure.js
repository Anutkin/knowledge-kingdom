// Measuring view: a shelf of tools, then the chosen scale.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.measure = ({ h, t, C, pick, task, panel, choice, dial, submitRow, draw }) => ({
    avatar: (S, T) => C.measures[T.item].emoji,
    vars: (S, T) => ({ tool: pick(C.tools[T.tool]), want: `${T.want / C.tools[T.tool].div} ${pick(C.tools[T.tool].unit)}`, how: T.from ? t('measure.from', { a: T.from / 10, b: (T.from + T.want) / 10 }) : '' }),
    bubble: (S, T) => task(pick(C.measures[T.item]), t(T.step === 'tool' ? 'measure.tool' : T.from ? 'measure.readFrom' : 'measure.read')),
    panels(S, T) {
      if (T.step === 'tool') return [h('div', { class: 'panel wide' }, h('h4', {}, t('measure.shelf')), h('div', { class: 'picks' }, T.tools.map((x) => choice(T, x, h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, C.tools[x].emoji), h('small', {}, pick(C.tools[x])))))), submitRow())];
      const D = C.tools[T.tool], u = T.steps[0], M = C.measures[T.item];
      const pic = D.draw === 'ruler' ? draw.ruler(D, u, T.from, T.want, M.emoji, t('measure.scale')) : D.draw === 'dial' ? draw.dial(D, u, T.want, t('measure.scale'))
        : draw.column(D, u, T.want, t('measure.scale'), T.tool === 'thermometer' ? { bulb: true, wide: 22, color: '#e2544f' } : {});
      return [h('div', { class: 'panel meter' }, pic), panel(t('measure.value'), dial(T, pick(D.unit), D.div), submitRow())];
    },
    hint: (S, T) => (T.step === 'tool' ? Object.values(C.tools).map((x) => `${x.emoji} ${pick(x)}: ${pick(x.unit)}`) : [t(T.from ? 'hint.measure-from' : 'hint.measure', { unit: `${T.steps[0] / C.tools[T.tool].div} ${pick(C.tools[T.tool].unit)}` })]),
  });
})(typeof window !== 'undefined' ? window : globalThis);
