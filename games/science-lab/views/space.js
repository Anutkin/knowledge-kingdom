// Solar system members view: cards with a short fact, sorted into groups.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.space = ({ t, C, pick, task, face, bin, sorter }) => ({
    bubble: () => task(t('space.do')),
    panels: (S, T) => sorter(T, t('space.groups'), (x) => face(C.bodies[x], pick(C.bodies[x].fact)), (b) => bin(C.bodyBins[b])),
    hint: (S, T) => T.bins.map((b) => `${C.bodyBins[b].emoji} ${pick(C.bodyBins[b])}: ${pick(C.bodyBins[b].about)}`),
  });
})(typeof window !== 'undefined' ? window : globalThis);
