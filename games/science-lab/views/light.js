// Light view: a candle behind the chosen sheet, or jobs that need the right sheet.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.light = ({ t, C, pick, task, face, bin, sorter, rows, machine, draw }) => ({
    bubble: (S, T) => task(t('light.' + T.mode), T.mode === 'sort' ? t('light.note') : null),
    panels(S, T) {
      if (T.mode === 'job') return rows(T, t('light.jobs'), (j) => pick(C.paneJobs[T.jobs[j]]), (x) => face(C.panes[x]));
      return [machine(T, t('light.machine'), (seen) => draw.candle(seen ? C.panes[seen].see : null, t('light.view')), (x) => t('light.see-' + C.panes[x].see, { name: pick(C.panes[x]) })),
        ...sorter(T, t('light.groups'), (x) => face(C.panes[x], T.tested.includes(x) ? C.paneBins[C.panes[x].see].emoji : null), (b) => bin(C.paneBins[b]))];
    },
    hint: () => Object.values(C.paneBins).map((b) => `${b.emoji} ${pick(b)}: ${pick(b.about)}`),
  });
})(typeof window !== 'undefined' ? window : globalThis);
