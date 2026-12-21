// Clock view: the job card or timetable, an analog clock with a digital readout, and time steppers.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.clock = ({ h, svg, btn, t, en, C, R, submitRow, pick, bubble }) => {
    const pad = (n) => String(n).padStart(2, '0');
    const clockText = (m) => { m = ((m % 1440) + 1440) % 1440; return en() ? `${pad(Math.floor(m / 60))}:${pad(m % 60)}` : `${pad(Math.floor(m / 60))}.${pad(m % 60)} น.`; };
    const durText = (d, minutesOnly) => {
      if (minutesOnly || d < 60) return t('clock.min', { m: d });
      return d % 60 ? t('clock.hm', { h: Math.floor(d / 60), m: d % 60 }) : t('clock.h', { h: d / 60 });
    };
    const stepName = (s) => (s === 60 ? t('clock.step60') : t('clock.stepMin', { m: s }));
    function face(m) {
      const c = 60, hr = ((m / 60) % 12) * 30, mn = (m % 60) * 6;
      const hand = (deg, len, w, color) => {
        const a = (deg - 90) * Math.PI / 180;
        return svg('line', { x1: c, y1: c, x2: c + len * Math.cos(a), y2: c + len * Math.sin(a), stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' });
      };
      const marks = [];
      for (let i = 0; i < 60; i++) {
        const a = (i * 6 - 90) * Math.PI / 180, r1 = i % 5 ? 50 : 46;
        marks.push(svg('line', { x1: c + r1 * Math.cos(a), y1: c + r1 * Math.sin(a), x2: c + 53 * Math.cos(a), y2: c + 53 * Math.sin(a), stroke: '#6b5a48', 'stroke-width': i % 5 ? 0.8 : 2 }));
      }
      for (let i = 1; i <= 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180;
        marks.push(svg('text', { x: c + 38 * Math.cos(a), y: c + 38 * Math.sin(a) + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#3b2f25' }, String(i)));
      }
      const pm = m % 1440 >= 720;
      return svg('svg', { viewBox: '0 0 120 120', class: 'clockface', role: 'img', 'aria-label': clockText(m) },
        svg('circle', { cx: c, cy: c, r: 56, fill: pm ? '#eef0ff' : '#fffaf0', stroke: '#8a6d4f', 'stroke-width': 4 }),
        marks, hand(hr, 26, 5, '#3b2f25'), hand(mn, 42, 3, '#e5534b'), svg('circle', { cx: c, cy: c, r: 3.5, fill: '#3b2f25' }));
    }
    return {
      avatar: () => '👷',
      vars(S, T) {
        const J = C.jobs[T.job];
        return { job: `${J.emoji} ${pick(J)}`, start: clockText(T.start), end: clockText(T.end), dur: durText(T.dur, T.minutesOnly),
          durHM: durText(T.dur), durMin: t('clock.min', { m: T.dur }), now: T.mode === 'duration' ? durText(T.set) : clockText(T.set) };
      },
      bubble: (S, T, v) => bubble(t('clock.' + T.mode, v), h('div', { class: 'muted' }, t(T.mode === 'duration' ? 'clock.doDur' : 'clock.do'))),
      panels(S, T, v) {
        const steps = T.steps.slice().sort((a, b) => b - a);
        const left = h('div', { class: 'panel clockpanel' });
        if (T.mode === 'duration') {
          left.append(h('h4', { style: 'margin:0 0 6px' }, '🗓️ ' + t('clock.table')),
            h('table', { class: 'timetable' },
              h('tr', {}, h('th', {}, t('clock.colJob')), h('th', {}, t('clock.colStart')), h('th', {}, t('clock.colEnd'))),
              T.rows.map((r, i) => h('tr', { class: i === T.row ? 'mark' : '' }, h('td', {}, `${C.jobs[r.job].emoji} ${pick(C.jobs[r.job])}`), h('td', {}, clockText(r.start)), h('td', {}, clockText(r.end))))));
        } else {
          left.append(face(T.set), h('div', { class: 'lcd', 'data-ga-readout': 'time' }, clockText(T.set)),
            h('div', { class: 'muted', style: 'text-align:center' }, T.set % 1440 >= 720 ? t('clock.pm') : t('clock.am')));
        }
        const right = h('div', { class: 'panel' });
        if (T.mode === 'duration') right.append(h('div', { class: 'stock' }, '⏱️ ' + t('clock.took')), h('div', { class: 'register', 'data-ga-readout': 'duration' }, durText(T.set)));
        right.append(h('div', { class: 'timesteps' }, steps.map((s) => h('div', { class: 'stepper' },
          h('span', { class: 'step-label' }, stepName(s)), btn('c-' + s, '−'), btn('c+' + s, '+')))), submitRow());
        return [left, right];
      },
      hint(S, T, v) {
        if (T.mode === 'duration') return [t('hint.clock-duration', v)];
        return [t('hint.clock-' + T.mode, v), T.minutesOnly ? t('hint.clock-minutes', v) : null].filter(Boolean);
      },
      done: (S, T, v) => t('done.clock-' + T.mode, v),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
