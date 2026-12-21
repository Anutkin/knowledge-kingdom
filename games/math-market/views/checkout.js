// Checkout view: basket, register keypad, then the cash drawer.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.checkout = ({ h, btn, t, fmt, en, C, R, keypad, submitRow, money, moneyLabel, itemName, englishBubble, bubble }) => ({
    vars: (S, T) => ({ total: fmt.baht(R.totalOf(T)), paid: fmt.baht(T.paid), change: fmt.baht(R.changeOf(T)),
      work: T.lines.map((l) => `(${l.qty} × ${fmt.baht(l.price)})`).join(' + ') }),
    bubble(S, T) {
      const task = T.step === 'ring' ? t('checkout.ring') : t('checkout.change');
      if (T.english) return englishBubble(C.english.order(T.lines, C.items), task);
      return bubble(t('checkout.greet'), h('div', { class: 'muted' }, task));
    },
    panels(S, T) {
      const basket = h('ul', { class: 'basket' }, T.lines.map((l) => {
        const it = C.items[l.item];
        const label = T.english ? t('checkout.lineEn', { price: fmt.baht(l.price) }) : t('checkout.line', { qty: l.qty, unit: en() ? '' : it.unitTh, price: fmt.baht(l.price) });
        return h('li', {}, h('span', { class: 'em', 'aria-hidden': 'true' }, it.emoji), h('span', {}, T.english ? it.en[1] : itemName(l.item, l.qty)), h('span', { class: 'price' }, label));
      }));
      const left = h('div', { class: 'panel' }, h('h3', { style: 'margin:0 0 8px' }, '🛒'), basket);
      if (T.step === 'ring') {
        return [left, h('div', { class: 'panel' },
          h('div', { class: 'register', 'data-ga-readout': 'entry' }, h('small', {}, t('checkout.total')), (T.entry || '0') + ' ฿'),
          keypad(true), submitRow())];
      }
      const given = T.given.reduce((a, b) => a + b, 0);
      return [left, h('div', { class: 'panel' },
        h('div', { class: 'paybox' },
          h('span', {}, t('checkout.total') + ' ', h('b', {}, fmt.baht(R.totalOf(T))), ' ' + t('unit.baht')),
          h('span', {}, t('checkout.paid') + ' ', ...R.fewest(T.paid).map((x) => money(x)))),
        h('h4', { style: 'margin:12px 0 4px' }, t('checkout.given') + ' · ' + (T.live ? t('checkout.givenSum', { sum: fmt.baht(given) }) : t('checkout.hidden'))),
        h('div', { class: 'given', 'aria-label': t('checkout.given') }, T.given.map((x) => money(x))),
        h('h4', { style: 'margin:12px 0 4px' }, t('checkout.drawer')),
        h('div', { class: 'drawer' }, C.money.map((m) => {
          const b = btn('g' + m.v, '', 'money ' + m.kind, { style: `background:${m.color}`, 'aria-label': moneyLabel(m.v) + ' ' + t('unit.baht') });
          b.textContent = moneyLabel(m.v);
          return b;
        })),
        submitRow(btn('gundo', t('game.undo')), btn('gclear', t('game.clear'))))];
    },
    hint(S, T, v) {
      const out = [t('hint.' + T.step, v)];
      if (T.step === 'ring' && !T.english) { // the quantity is the English reading task
        for (const l of T.lines) {
          const price = fmt.baht(l.price);
          out.push(l.qty >= 10 && l.qty % 10 ? t('hint.split', { a: l.qty, b: price, tens: l.qty - (l.qty % 10), ones: l.qty % 10 }) : `${l.qty} × ${price} = ?`);
        }
      }
      return out;
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
