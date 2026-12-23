// Starch test view: an iodine dropper and samples.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.leaf = ({ h, svg, t, C, pick, task, face, bin, sorter, machine }) => ({
    bubble: (S, T) => task(t('leaf.do'), t('leaf.note')),
    panels: (S, T) => [machine(T, t('leaf.machine'),
      (seen, x) => svg('svg', { class: 'drop', viewBox: '0 0 200 130', 'aria-hidden': 'true' }, svg('ellipse', { cx: 100, cy: 88, rx: 82, ry: 32, fill: '#fff', stroke: '#8a8478', 'stroke-width': 2 }),
        x ? svg('text', { x: 78, y: 98, 'font-size': 40, 'text-anchor': 'middle' }, C.samples[x].emoji) : null, svg('path', { d: 'M126 4 h12 v22 l-6 12 l-6 -12 Z', fill: '#b5651d', stroke: '#3a3342' }),
        seen ? svg('circle', { cx: 132, cy: 88, r: 17, fill: C.samples[seen].starch ? '#1c2459' : '#d98a2b' }) : null),
      (x) => t(C.samples[x].starch ? 'leaf.blue' : 'leaf.brown', { name: pick(C.samples[x]) })),
    ...sorter(T, t('leaf.trays'), (x) => face(C.samples[x], T.tested.includes(x) ? (C.samples[x].starch ? '🔵' : '🟠') : null), (b) => bin(C.sampleBins[b]))],
    hint: () => t('hint.leaf').split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
