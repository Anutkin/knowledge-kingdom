// Floor view: the plan card, a square-metre grid of the stall and width / length steppers.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.floor = ({ h, svg, t, C, submitRow, pick, bubble, stepper }) => {
    function grid(T) {
      const n = T.max, cell = 200 / n;
      const parts = [svg('rect', { x: 0, y: 0, width: 200, height: 200, fill: '#f5efe4' })];
      for (let i = 0; i <= n; i++) {
        parts.push(svg('line', { x1: i * cell, y1: 0, x2: i * cell, y2: 200, stroke: '#e2d6c2', 'stroke-width': 0.6 }));
        parts.push(svg('line', { x1: 0, y1: i * cell, x2: 200, y2: i * cell, stroke: '#e2d6c2', 'stroke-width': 0.6 }));
      }
      const w = T.setW * cell, l = T.setL * cell;
      parts.push(svg('rect', { x: 0, y: 200 - w, width: l, height: w, fill: '#9cc77a', 'fill-opacity': 0.75, stroke: '#7a4b22', 'stroke-width': 3 }));
      for (let i = 1; i < T.setL; i++) parts.push(svg('line', { x1: i * cell, y1: 200 - w, x2: i * cell, y2: 200, stroke: '#fff', 'stroke-width': 0.8 }));
      for (let i = 1; i < T.setW; i++) parts.push(svg('line', { x1: 0, y1: 200 - i * cell, x2: l, y2: 200 - i * cell, stroke: '#fff', 'stroke-width': 0.8 }));
      return svg('svg', { viewBox: '-2 -2 204 204', class: 'floorgrid', role: 'img', 'aria-label': `${T.setW} × ${T.setL}` }, parts);
    }
    return {
      avatar: () => '👷‍♀️',
      vars(S, T) {
        const v = { stall: `${C.stalls[T.stall].emoji} ${pick(C.stalls[T.stall])}`, A: T.A, P: T.P, g: T.g, w: T.setW, l: T.setL,
          area: T.setW * T.setL, perim: 2 * (T.setW + T.setL) };
        if (T.g) { v.other = T.A / T.g; v.half = T.P / 2; v.otherP = T.P / 2 - T.g; }
        if (T.mode === 'square') v.side = T.w;
        return v;
      },
      bubble(S, T, v) {
        const key = T.mode === 'square' ? 'floor.square-' + T.sq : 'floor.' + T.mode;
        return bubble(t(key, v), h('div', { class: 'muted' }, t('floor.do')));
      },
      panels(S, T, v) {
        return [
          h('div', { class: 'panel' }, grid(T), h('div', { class: 'muted', style: 'text-align:center' }, t('floor.cell'))),
          h('div', { class: 'panel' },
            stepper(t('floor.width'), [['w-', '−']], [['w+', '+']], `${T.setW} ${t('unit.m')}`, 'width'),
            stepper(t('floor.length'), [['l-', '−']], [['l+', '+']], `${T.setL} ${t('unit.m')}`, 'length'),
            T.live ? h('div', { class: 'stat' }, h('span', {}, t('floor.area', v)), h('span', {}, t('floor.perim', v))) : h('p', { class: 'muted' }, t('floor.calc')),
            submitRow()),
        ];
      },
      hint(S, T, v) {
        if (T.mode === 'square') return [t('hint.floor-square-' + T.sq, v)];
        return [t('hint.floor-' + T.mode, v), t('hint.floor-rules')];
      },
      done: (S, T, v) => t('done.floor', v),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
