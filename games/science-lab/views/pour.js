// Volume view: cylinders before and after, or a flask that fills with air.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.pour = ({ h, t, C, pick, task, panel, dial, submitRow, draw }) => ({
    avatar: (S, T) => (T.mode === 'gas' ? '🎈' : T.mode === 'pour' ? '🥤' : C.sinkers[T.things[0]].emoji),
    vars(S, T) {
      const v = { want: T.want, a: T.mode === 'pour' ? pick(C.liquids[T.liquid]) : '' };
      if (T.levels) { const n = T.levels.length; Object.assign(v, { a: pick(C.sinkers[T.things[0]]), b: pick(C.sinkers[T.things[1]]), hi: T.levels[n - 1], lo: T.levels[n - 2] }); }
      return v;
    },
    bubble: (S, T, v) => task(t('pour.' + T.mode, v), t('pour.note-' + T.mode)),
    panels(S, T) {
      const D = { max: 100, major: 10, div: 1 }, u = T.steps[0];
      let pics;
      if (T.mode === 'pour') {
        const color = C.liquids[T.liquid].hex; // the same liquid in a wide and a narrow cylinder; the second is hidden until answered
        pics = [draw.column(D, u, T.want, t('pour.first'), { color, wide: 40, caption: t('pour.first') }), h('span', { class: 'to' }, '➜'), draw.column({ max: 200, major: 20, div: 1 }, 20, T.stars === null ? 0 : T.want, t('pour.second'), { color, wide: 74, caption: T.stars === null ? '?' : t('pour.second') })];
      } else if (T.mode === 'gas') {
        const F = { max: T.want, major: T.want / 5, div: 1 };
        pics = [draw.column({ max: 100, major: 20, div: 1 }, 20, 100, t('pour.pump'), { color: '#d6ecf7', wide: 44, caption: t('pour.pump') }), h('span', { class: 'to' }, '➜'), draw.column(F, F.major, T.stars === null ? 0 : T.want, t('pour.flask'), { color: '#d6ecf7', wide: 74, caption: t('pour.flask') })];
      } else {
        pics = T.levels.map((n, i) => draw.column(D, u, n, t('pour.level', { i: i + 1 }), { things: T.things.slice(0, i).map((x) => C.sinkers[x].emoji), caption: String(i + 1) }));
      }
      return [h('div', { class: 'panel meter row' }, pics), panel(t('pour.value'), dial(T, t('pour.unit')), submitRow())];
    },
    hint: (S, T, v) => t('hint.pour-' + T.mode, v).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
