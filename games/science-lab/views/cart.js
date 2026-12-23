// Carts view: loaded carts to put in order.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.cart = ({ h, t, C, fmt, task, rows }) => ({
    bubble: (S, T) => task(t('cart.' + T.mode), t('cart.same')),
    panels(S, T) {
      const show = (c) => h('span', { class: 'pic' }, h('span', { class: 'bags', 'aria-hidden': 'true' }, c.bags.map((g) => h('i', { class: 'bag g' + g }, g))), h('span', { class: 'em cartpic', 'aria-hidden': 'true' }, '🛒'),
        h('small', {}, T.live || T.stars !== null ? t('cart.total', { g: fmt.int(c.sum) }) : t('cart.bags', { list: c.bags.join(' + ') })));
      return rows(T, t('cart.row'), (j) => (j === 0 ? t('cart.easy') : j === T.put.length - 1 ? t('cart.hard') : j + 1), show);
    },
    hint: (S, T) => t('hint.cart').split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
