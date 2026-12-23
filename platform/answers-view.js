// Draws the cards, places and groups of platform/answers.js for any game. Look: platform/answers.css.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.answersView = ({ h, btn, t, submitRow }) => {
    // Cards the student picks up, and the place buttons they go to.
    function cards(T, show) {
      return h('div', { class: 'panel' },
        h('h4', {}, t('ans.cards')),
        h('div', { class: 'cards' }, T.cards.map((c, i) => (T.put.includes(i) ? null : btn('c' + i, show(c, i), 'cardbtn' + (T.sel === i ? ' sel' : ''), { 'aria-pressed': String(T.sel === i) }))),
          T.cards.every((_, i) => T.put.includes(i)) ? h('span', { class: 'muted' }, t('ans.cardsDone')) : null),
        h('p', { class: 'muted small' }, T.sel === null ? t('ans.pickCard') : t('ans.pickPlace')),
        submitRow());
    }
    // Cards that go into groups (T.items, T.bins). show(item) draws a card; bin(id) gives { head, sub, label, color }.
    function sorter(T, title, show, bin, label = () => null) {
      const left = T.items.filter((x) => !T.put[x]);
      return [h('div', { class: 'panel' }, h('h4', {}, title), h('div', { class: 'bins' }, T.bins.map((b) => {
        const o = bin(b);
        return h('div', { class: 'bin', style: o.color ? `border-color:${o.color};border-top-color:${o.color}` : null },
          btn('b:' + b, h('span', {}, h('b', {}, o.head), o.sub ? h('small', {}, o.sub) : null), 'place empty', { 'aria-label': o.label, style: o.color ? `background:${o.color}` : null }),
          T.items.filter((x) => T.put[x] === b).map((x) => btn('x:' + x, show(x), 'place full', { 'aria-label': label(x) })));
      }))),
      h('div', { class: 'panel' }, h('h4', {}, t('ans.cards')),
        h('div', { class: 'cards' }, left.map((x) => btn('c:' + x, show(x), 'cardbtn' + (T.sel === x ? ' sel' : ''), { 'aria-label': label(x), 'aria-pressed': String(T.sel === x) })),
          left.length ? null : h('span', { class: 'muted' }, t('ans.cardsDone'))),
        h('p', { class: 'muted small' }, T.sel === null ? t('ans.pickCard') : t('ans.pickPlace')),
        submitRow())];
    }
    const place = (T, j, content2, extra = {}) => btn(T.put[j] === null ? 'p' + j : 'x' + j, content2, `place ${T.put[j] === null ? 'empty' : 'full'} ${extra.cls || ''}`, Object.assign({}, extra.attrs));
    return { cards, sorter, place };
  };
})(typeof window !== 'undefined' ? window : globalThis);
