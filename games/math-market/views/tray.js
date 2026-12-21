// Stock room view: the stock pile, the filled containers and the − / + steppers.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.tray = ({ h, btn, t, fmt, en, C, submitRow, bubble }) => {
    const boxName = (P) => (en() ? P.boxEn : P.boxTh);
    const unitName = (P) => (en() ? '' : P.unitTh);
    return {
      avatar: () => '🧑‍💼',
      vars(S, T) {
        const P = C.packing[T.pack];
        return { n: fmt.int(T.n), k: T.k, q: fmt.int(Math.floor(T.n / T.k)), r: T.n % T.k, item: en() ? P.en : P.th, box: boxName(P), unit: unitName(P),
          k10: fmt.int(T.k * 10), k100: fmt.int(T.k * 100) };
      },
      bubble: (S, T, v) => bubble(t('tray.ask', v)),
      panels(S, T) {
        const P = C.packing[T.pack];
        const used = T.k * T.trays, left = T.n - used;
        const small = T.n <= 120 && T.k <= 12;
        const shown = Math.min(T.trays, 24);
        const boxes = h('div', { class: 'boxes' });
        for (let i = 0; i < shown; i++) boxes.append(h('div', { class: 'box' }, P.box, h('span', { class: 'mini' }, small ? P.emoji.repeat(T.k) : '×' + T.k)));
        if (T.trays > shown) boxes.append(h('div', { class: 'box' }, `+${fmt.int(T.trays - shown)}`));
        const steps = T.steps.slice().sort((a, b) => b - a);
        return [
          h('div', { class: 'panel' },
            h('div', { class: 'stock' }, `${P.emoji} ${fmt.int(T.n)} ${unitName(P)}`),
            small && T.live && left > 0 ? h('div', { class: 'loose', 'aria-hidden': 'true' }, P.emoji.repeat(left)) : null,
            h('div', { class: 'stat' },
              T.live ? h('span', {}, t('tray.used', { used: fmt.int(used), unit: unitName(P) })) : null,
              h('span', {}, T.live ? t('tray.left', { left: fmt.int(left), unit: unitName(P) }) : t('tray.leftHidden', { unit: unitName(P) })))),
          h('div', { class: 'panel' },
            h('h4', { style: 'margin:0 0 6px' }, `${P.box} ${t('tray.filled', { trays: fmt.int(T.trays), box: boxName(P) })} (${T.k} ${unitName(P)}/${boxName(P)})`),
            boxes,
            h('div', { class: 'stepper' },
              steps.map((s) => btn('t-' + s, '−' + s)),
              h('span', { class: 'count', 'data-ga-readout': 'trays' }, fmt.int(T.trays)),
              steps.slice().reverse().map((s) => btn('t+' + s, '+' + s))),
            submitRow()),
        ];
      },
      hint: (S, T, v) => [t('hint.tray', v)],
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
