// Chart view: the tally table (or a two-way table), a bar chart to draw with ▲ ▼ and, last, a question to read it.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.chart = ({ h, btn, t, fmt, en, C, R, keypad, submitRow, bubble }) => {
    const name = (D, i) => { const it = D.items[i]; return `${it[0]} ${en() ? it[2] : it[1]}`; };
    return {
      avatar: () => '🧑‍💻',
      vars(S, T) {
        const D = C.datasets[T.ds];
        const names = T.items.map((i) => name(D, i));
        const hi = T.values.indexOf(Math.max(...T.values)), lo = T.values.indexOf(Math.min(...T.values));
        const v = { title: en() ? D.en : D.th, unit: en() ? D.unitEn : D.unitTh, scale: fmt.int(T.scale), hi: names[hi], lo: names[lo],
          hiV: fmt.int(T.values[hi]), loV: fmt.int(T.values[lo]), sum: T.values.map(fmt.int).join(' + '), answer: fmt.int(R.stations.chart.answer(T)) };
        if (S.fb && S.fb.vars && S.fb.vars.i !== undefined) { const i = S.fb.vars.i; v.i = names[i]; v.want = fmt.int(T.values[i]); v.squares = T.values[i] / T.scale; }
        return v;
      },
      bubble(S, T, v) {
        if (T.step === 'read') return bubble(t('chart.q-' + T.q, v), h('div', { class: 'muted' }, t('bank.type')));
        return bubble(t(T.twoWay ? 'chart.drawTwo' : 'chart.draw', v), h('div', { class: 'muted' }, t('chart.scale', v)));
      },
      panels(S, T, v) {
        const D = C.datasets[T.ds];
        const table = h('table', { class: 'tally' },
          h('tr', {}, h('th', {}, v.title), T.twoWay ? [h('th', {}, t('chart.am')), h('th', {}, t('chart.pm'))] : h('th', {}, v.unit)),
          T.items.map((it, i) => h('tr', {}, h('td', {}, name(D, it)), T.twoWay ? T.twoWay[i].map((x) => h('td', {}, fmt.int(x))) : h('td', {}, fmt.int(T.values[i])))));
        const drawing = T.step !== 'read';
        const every = T.top > 12 ? 2 : 1;
        const ph = () => h('span', { class: 'btn tiny ph', 'aria-hidden': 'true' }, '▲');
        const labels = [];
        for (let k = 0; k <= T.top; k += every) labels.push(h('span', { style: `bottom:${100 * k / T.top}%` }, fmt.int(k * T.scale)));
        const axis = h('div', { class: 'barcol yaxis', 'aria-hidden': 'true' }, ph(), h('div', { class: 'track' }, labels), ph(), h('div', { class: 'barname' }, ''));
        const bars = h('div', { class: 'bars', style: `--rows:${T.top}` }, axis, T.items.map((it, i) => h('div', { class: 'barcol' },
          drawing ? btn('b+' + i, '▲', 'tiny', { 'aria-label': '+ ' + name(D, it) }) : ph(),
          h('div', { class: 'track' }, h('div', { class: 'bar', style: `height:${100 * T.bars[i] / T.top}%;background:hsl(${30 + i * 70},65%,58%)` })),
          drawing ? btn('b-' + i, '▼', 'tiny', { 'aria-label': '− ' + name(D, it) }) : ph(),
          h('div', { class: 'barname' }, D.items[it][0]))));
        const chart = h('div', { class: 'panel chartpanel' }, h('h4', { style: 'margin:0 0 6px' }, '📊 ' + v.title),
          h('div', { class: 'chart' }, bars), h('div', { class: 'muted', style: 'text-align:center' }, t('chart.key', v)));
        const side = h('div', { class: 'panel' });
        if (drawing) side.append(table, submitRow());
        else side.append(h('p', { class: 'muted' }, t('chart.readOnly')), h('div', { class: 'register', 'data-ga-readout': 'entry' }, (T.entry ? fmt.int(Number(T.entry)) : '0') + ' ' + v.unit), keypad(false), submitRow());
        return [chart, side];
      },
      hint(S, T, v) {
        if (T.step === 'read') return [t('hint.chart-' + T.q, v)];
        return [t(T.twoWay ? 'hint.chart-two' : 'hint.chart', v)];
      },
      done: (S, T, v) => t(T.read ? 'done.chart-read' : 'done.chart', v),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
