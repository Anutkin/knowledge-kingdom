// Test bench view: heat, electricity and elasticity machines, and a list of scratch marks.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.bench = ({ h, svg, t, C, pick, task, face, bin, panel, sorter, rows, machine }) => ({
    bubble: (S, T) => task(t('bench.' + T.mode), t('bench.note-' + T.mode)),
    panels(S, T) {
      if (T.mode === 'hard') {
        const m = (i) => C.hardness[i];
        return [h('div', { class: 'panel wide' }, h('h4', {}, t('bench.marks')), h('ul', { class: 'marks' }, T.marks.map(([a, b]) => h('li', {}, `${m(a).emoji} ➜ ${m(b).emoji} `, t('bench.mark', { a: pick(m(a)), b: pick(m(b)) }))))),
          ...rows(T, t('bench.order'), (j) => (j === 0 ? t('bench.hardest') : j === T.put.length - 1 ? t('bench.softest') : j + 1), (i) => face(m(i)))];
      }
      const all = C.bench[T.mode], ok = (x) => x && all[x].yes;
      const pic = (seen, x) => {
        const s = (tag, a, ...k) => svg(tag, a, ...k), item = x ? s('text', { x: 100, y: 84, 'font-size': 40, 'text-anchor': 'middle' }, all[x].emoji) : null;
        const kids = {
          electric: () => [s('path', { d: 'M40 70 V20 H160 V70', fill: 'none', stroke: '#3a3342', 'stroke-width': 3 }), s('text', { x: 100, y: 36, 'font-size': 32, 'text-anchor': 'middle', opacity: ok(seen) ? 1 : .3 }, '💡'), s('text', { x: 40, y: 62, 'font-size': 24, 'text-anchor': 'middle' }, '🔋'), s('path', { d: 'M40 70 H72 M128 70 H160', stroke: '#3a3342', 'stroke-width': 3 }), ok(seen) ? s('circle', { cx: 100, cy: 24, r: 24, fill: '#ffe45e', opacity: .4 }) : null],
          heat: () => [s('text', { x: 40, y: 118, 'font-size': 30, 'text-anchor': 'middle' }, '♨️'), s('rect', { x: 34, y: 88, width: 132, height: 8, rx: 4, fill: ok(seen) ? '#e2743a' : seen ? '#c9c2b4' : '#ddd6c7', stroke: '#3a3342' }), s('text', { x: 158, y: ok(seen) ? 118 : 86, 'font-size': 22, 'text-anchor': 'middle' }, ok(seen) ? '💧' : '🕯️')],
          elastic: () => [s('path', { d: ok(seen) ? 'M40 104 H160' : 'M40 104 H160', stroke: '#8a8478', 'stroke-width': 3 }), seen ? s('text', { x: 164, y: 84, 'font-size': 28, 'text-anchor': 'middle' }, ok(seen) ? '↩️' : '➡️') : s('text', { x: 36, y: 84, 'font-size': 28, 'text-anchor': 'middle' }, '🤏')],
        }[T.mode]();
        return s('svg', { class: 'drop', viewBox: '0 0 200 130', 'aria-hidden': 'true' }, kids, item);
      };
      return [machine(T, t('bench.machine-' + T.mode), pic, (x) => t(`bench.${T.mode}-${ok(x) ? 'yes' : 'no'}`, { name: pick(all[x]) })),
        ...sorter(T, t('bench.groups'), (x) => face(all[x], T.tested.includes(x) ? C.benchBins[T.mode][ok(x) ? 'yes' : 'no'].emoji : null), (b) => bin(C.benchBins[T.mode][b]))];
    },
    hint: (S, T) => t('hint.bench-' + T.mode).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
