// Classifying view: living things to put in groups.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.living = ({ t, C, pick, task, face, bin, sorter }) => ({
    vars: (S, T) => ({ list: T.bins.map((b) => `${pick(C.livingBins[T.mode][b])}: ${T.items.filter((x) => T.want[x] === b).map((x) => pick(C.living[x])).join(', ')}`).join(' · ') }),
    bubble: (S, T) => task(t('living.do'), t('living.' + T.mode)),
    panels: (S, T) => sorter(T, t('living.groups'), (x) => face(C.living[x]), (b) => bin(C.livingBins[T.mode][b])),
    hint: (S, T) => t('hint.living-' + T.mode).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
