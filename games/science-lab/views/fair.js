// Fair test view: two sets side by side, what to measure, then the result.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slViews = KK.slViews || {};
  KK.slViews.fair = ({ h, btn, t, C, pick, task, choice, submitRow }) => ({
    avatar: (S, T) => C.experiments[T.x].emoji,
    vars(S, T) {
      const X = C.experiments[T.x], v = X.vars.find((x) => x.id === T.test);
      const r = X.result, a = r[T.a[T.test]], b = r[T.b[T.test]];
      return { test: pick(v), measure: pick(X.measure), end: a === b ? t('fair.noEffect', { test: pick(v), measure: pick(X.measure) }) : t('fair.effect', { test: pick(v), measure: pick(X.measure) }) };
    },
    bubble: (S, T) => task(pick(C.experiments[T.x]), t('fair.' + T.step + (T.step === 'set' && T.both ? 'Both' : ''))),
    panels(S, T) {
      const X = C.experiments[T.x], by = (id) => X.vars.find((v) => v.id === id);
      const show = (s, v) => pick(by(v).options[T[s][v]]);
      const cell = (s, v) => (T.step === 'set' && (s === 'b' || T.both) ? btn(`${s}:${v}`, h('span', {}, show(s, v), ' ⇄'), 'swap', { 'aria-label': `${s.toUpperCase()} ${pick(by(v))}: ${show(s, v)}` }) : h('span', { class: 'fixed' }, show(s, v)));
      const out = [h('div', { class: 'panel wide' }, h('h4', {}, t('fair.sets')), h('div', { class: 'sets', role: 'table' },
        h('span', {}), h('b', {}, t('fair.a')), h('b', {}, t('fair.b')), T.order.flatMap((v) => [h('span', { class: 'var' }, `${by(v).emoji} ${pick(by(v))}`), cell('a', v), cell('b', v)])),
      T.step === 'set' ? submitRow() : null)];
      if (T.step === 'what') out.push(h('div', { class: 'panel wide' }, h('h4', {}, t('fair.whatTitle')), h('div', { class: 'options' }, T.choices.map((c) => choice(T, c, pick(c === 'right' ? X.measure : X.not[Number(c.slice(3))])))), submitRow()));
      if (T.step === 'result') {
        const val = (s) => X.result[T[s][T.test]], max = Math.max(...X.result);
        out.push(h('div', { class: 'panel wide' }, h('h4', {}, '📊 ' + pick(X.measure)),
          ['a', 'b'].map((s) => h('div', { class: 'bar' }, h('b', {}, t('fair.' + s)), h('span', { class: 'track' }, h('i', { style: `width:${100 * val(s) / max}%` })), h('span', {}, `${val(s)} ${pick(X.unit)}`))),
          h('div', { class: 'options' }, choice(T, 'a', `${t('fair.a')}: ${pick(X.more)}`), choice(T, 'b', `${t('fair.b')}: ${pick(X.more)}`), choice(T, 'same', t('fair.same'))), submitRow()));
      }
      return out;
    },
    hint: (S, T, v) => t('hint.fair-' + T.step, v).split('|'),
  });
})(typeof window !== 'undefined' ? window : globalThis);
