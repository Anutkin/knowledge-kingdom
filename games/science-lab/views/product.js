// Workshop view: parts of a product and the material cards.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.product = ({ h, t, C, pick, task, rows }) => ({
    avatar: (S, T) => C.products[T.product].emoji,
    vars: (S, T) => ({ why: C.products[T.product].parts.map((p, j) => `${pick(p)}: ${pick(C.materials[T.cards[T.want[j]]])} (${pick(p.why)})`).join(' · ') }),
    bubble: (S, T) => task(t('product.do', { name: pick(C.products[T.product]) })),
    panels(S, T) {
      const parts = C.products[T.product].parts;
      const props = (needs) => Object.entries(needs).map(([p, v]) => `${C.props[p].emoji} ${pick(C.props[p][v ? 'yes' : 'no'])}`).join(' · ');
      const show = (m) => h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, C.materials[m].emoji), h('small', {}, pick(C.materials[m])));
      return rows(T, t('product.parts'), (j) => h('span', {}, h('b', {}, pick(parts[j])), h('small', {}, T.live ? props(parts[j].needs) : pick(parts[j].why))), show);
    },
    hint: (S, T) => T.cards.map((m) => `${pick(C.materials[m])}: ` + ['heat', 'electric', 'elastic', 'strong'].map((p) => pick(C.props[p][C.materials[m][p] ? 'yes' : 'no'])).join(', ')),
  });
})(typeof window !== 'undefined' ? window : globalThis);
