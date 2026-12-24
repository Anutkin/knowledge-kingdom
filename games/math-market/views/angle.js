// Angle view: the sign arm on a protractor (half circle, or a full circle for reflex angles) and turn buttons.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.angle = ({ h, svg, btn, t, C, R, submitRow, pick, bubble }) => {
    const kindOf = R.stations.angle.kindOf;
    function protractor(T) {
      const full = T.max > 180;
      const c = 110, cy = full ? 110 : 112, r = 92;
      const pt = (deg, rr) => { const a = deg * Math.PI / 180; return [c + rr * Math.cos(a), cy - rr * Math.sin(a)]; };
      const parts = [];
      parts.push(full ? svg('circle', { cx: c, cy, r, fill: '#fdf6e8', stroke: '#b89b72', 'stroke-width': 2 })
        : svg('path', { d: `M${c - r},${cy} A${r},${r} 0 0 1 ${c + r},${cy} Z`, fill: '#fdf6e8', stroke: '#b89b72', 'stroke-width': 2 }));
      const lim = full ? 360 : 180;
      for (let d = 0; d < lim + (full ? 0 : 1); d += 5) {
        const [x1, y1] = pt(d, d % 10 ? r - 5 : r - 10), [x2, y2] = pt(d, r);
        parts.push(svg('line', { x1, y1, x2, y2, stroke: '#8a6d4f', 'stroke-width': d % 30 ? 0.8 : 1.6 }));
        if (d % 30 === 0) { const [x, y] = pt(d, r - 20); parts.push(svg('text', { x, y: y + (d % 180 ? 4 : -6), 'text-anchor': 'middle', 'font-size': 10, fill: '#6b5a48' }, String(d))); }
      }
      if (T.deg > 0) {
        const ar = 28, [ax, ay] = pt(T.deg, ar);
        parts.push(svg('path', { d: T.deg === 90 ? `M${c + 16},${cy} L${c + 16},${cy - 16} L${c},${cy - 16}` : `M${c + ar},${cy} A${ar},${ar} 0 ${T.deg > 180 ? 1 : 0} 0 ${ax},${ay}`,
          fill: 'none', stroke: '#e5534b', 'stroke-width': 3 }));
      }
      const [bx, by] = pt(0, r + 8), [mx, my] = pt(T.deg, r + 8);
      parts.push(svg('line', { x1: c, y1: cy, x2: bx, y2: by, stroke: '#3b2f25', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      parts.push(svg('line', { x1: c, y1: cy, x2: mx, y2: my, stroke: '#2f6fd1', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      parts.push(svg('circle', { cx: c, cy, r: 5, fill: '#3b2f25' }));
      return svg('svg', { viewBox: full ? '0 0 220 220' : '0 0 220 124', class: 'protractor', role: 'img', 'aria-label': T.deg + '°' }, parts);
    }
    return {
      avatar: () => '🧑‍🔧',
      vars(S, T) {
        const v = { sign: `${C.signs[T.sign].emoji} ${pick(C.signs[T.sign])}`, deg: T.deg, now: t('kind.' + kindOf(T.deg)) };
        if (T.mode === 'kind') v.kind = t('kind.' + T.want);
        else { v.target = T.target; v.kind = t('kind.' + kindOf(T.target)); if (T.target > 180) v.rest = 360 - T.target; }
        if (S.fb && S.fb.vars && S.fb.vars.now) v.now = t('kind.' + S.fb.vars.now);
        return v;
      },
      bubble: (S, T, v) => bubble(t('angle.' + T.mode, v), h('div', { class: 'muted' }, t('angle.do'))),
      panels(S, T) {
        const exam = T.exam && T.stars === null; // the names and their table would give the answer away
        const show = !exam && (T.live || T.mode === 'kind');
        const steps = T.steps.slice().sort((a, b) => b - a);
        return [
          h('div', { class: 'panel' }, protractor(T),
            h('div', { class: 'lcd' + (show ? '' : ' broken'), 'data-ga-readout': 'angle' }, show ? `${T.deg}°` : '?°'),
            show ? h('div', { class: 'muted', style: 'text-align:center' }, t('kind.' + kindOf(T.deg))) : h('div', { class: 'muted', style: 'text-align:center' }, t('angle.readIt'))),
          h('div', { class: 'panel' },
            h('div', { class: 'timesteps' }, steps.map((s) => h('div', { class: 'stepper' },
              h('span', { class: 'step-label' }, `${s}°`), btn('a-' + s, '↻ −'), btn('a+' + s, '↺ +')))),
            exam ? null : h('table', { class: 'kinds' }, ['acute', 'right', 'obtuse', 'straight', 'reflex'].filter((k) => T.max > 180 || k !== 'reflex').map((k) =>
              h('tr', {}, h('td', {}, t('kind.' + k)), h('td', {}, t('kindRange.' + k))))),
            submitRow()),
        ];
      },
      hint: (S, T, v) => [t(T.mode === 'kind' ? 'hint.angle-kind' : T.target > 180 ? 'hint.angle-reflex' : 'hint.angle-build', v)],
      done: (S, T, v) => t('done.angle', { deg: T.deg, kind: t('kind.' + kindOf(T.deg)), sign: v.sign }),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
