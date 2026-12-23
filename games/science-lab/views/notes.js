// Lab notebook view: notes to sort.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.notes = ({ h, t, C, pick, task, bin, sorter }) => ({
    bubble: () => task(t('notes.do')),
    panels: (S, T) => sorter(T, t('notes.pages'), (x) => h('span', { class: 'act' }, pick(C.notes[x])), (b) => bin(C.noteBins[b])),
    hint: (S, T) => T.bins.map((b) => `${C.noteBins[b].emoji} ${pick(C.noteBins[b])}: ${pick(C.noteBins[b].about)}`),
  });
})(typeof window !== 'undefined' ? window : globalThis);
