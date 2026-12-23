// Herb garden view: drawn herbs. Several leaves look alike, so every herb always has its Thai name.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.herb = ({ h, svg, btn, t, C, speech, words, submitRow, name }) => {
    const p = (d, fill, more) => svg('path', Object.assign({ d, fill }, more));
    const c = (cx, cy, r, fill, more) => svg('circle', Object.assign({ cx, cy, r, fill }, more));
    const line = (d, stroke, w = 2) => p(d, 'none', { stroke, 'stroke-width': w, 'stroke-linecap': 'round' });
    const leaf = (x, y, turn, len, wide, fill) => svg('g', { transform: `translate(${x} ${y}) rotate(${turn})` },
      p(`M0 0 Q${wide} ${-len / 2} 0 ${-len} Q${-wide} ${-len / 2} 0 0`, fill), line(`M0 -2 V${4 - len}`, 'rgba(255,255,255,.55)', 1));
    const sprig = (stem, fill, len, wide) => [line('M32 60 V14', stem, 3), leaf(32, 48, 65, len, wide, fill), leaf(32, 48, -65, len, wide, fill), leaf(32, 34, 50, len, wide, fill), leaf(32, 34, -50, len, wide, fill), leaf(32, 22, 0, len - 4, wide, fill)];
    const DRAW = {
      chilli: () => [p('M18 18 Q44 22 50 54 Q24 48 18 18', '#d93a3a'), p('M32 12 Q56 20 56 46 Q36 38 32 12', '#e8564a'), line('M18 18 L12 10 M32 12 L28 5', '#2f8f46', 4)],
      ginger: () => [svg('g', { fill: '#cfa25e' }, svg('ellipse', { cx: 30, cy: 38, rx: 22, ry: 11 }), svg('ellipse', { cx: 22, cy: 24, rx: 8, ry: 13 }), svg('ellipse', { cx: 44, cy: 24, rx: 7, ry: 13 }), svg('ellipse', { cx: 50, cy: 44, rx: 9, ry: 8 })), svg('ellipse', { cx: 52, cy: 44, rx: 6, ry: 5, fill: '#f6dc6a' }), line('M18 34 Q22 38 18 42 M32 32 Q36 38 32 44', '#a87c3c')],
      garlic: () => [p('M32 6 Q34 20 48 28 Q60 40 48 52 Q32 60 16 52 Q4 40 16 28 Q30 20 32 6', '#fbf7ee', { stroke: '#b9ab91', 'stroke-width': 2 }), line('M32 20 V55 M28 24 Q16 40 25 54 M36 24 Q48 40 39 54', '#cbbda3')],
      lime: () => [c(24, 34, 18, '#5fb544'), c(44, 40, 16, '#3f9636'), c(44, 40, 12, '#dff2b4'), line('M44 29 V51 M33 40 H55 M36 32 L52 48 M52 32 L36 48', '#8fc766', 1.5)],
      pepper: () => [[18, 40], [30, 46], [42, 40], [24, 28], [38, 27], [50, 50], [12, 52], [32, 58]].map(([x, y]) => c(x, y, 6, '#33302e', { stroke: '#77706a', 'stroke-width': 1.5 })),
      shallot: () => [[22, 38], [44, 42]].map(([x, y]) => svg('g', { transform: `translate(${x} ${y})` }, p('M0 -26 Q3 -14 12 -4 Q18 10 0 18 Q-18 10 -12 -4 Q-3 -14 0 -26', '#9c3f74'), line('M0 -14 V15 M-6 -4 Q-9 6 -3 14 M6 -4 Q9 6 3 14', '#d08fb4', 1.5))),
      holybasil: () => sprig('#7a3b78', '#4c8f3c', 22, 13),
      sweetbasil: () => sprig('#6a2f7d', '#2f8f46', 26, 9).concat([[32, 8], [28, 12], [36, 12]].map(([x, y]) => c(x, y, 3, '#a86cc4'))),
      mint: () => sprig('#5a8f3c', '#5cc06a', 20, 18),
      limeleaf: () => [leaf(32, 60, 0, 28, 20, '#237a37'), leaf(32, 34, 0, 30, 20, '#2f9446')],
    };
    return {
      avatar: () => '👨‍🍳',
      vars: (S, T) => ({ list: T.want.map((x) => name(C.herbs[x])).join(', ') }),
      bubble: (S, T) => speech(T, t('herb.do')),
      panels: (S, T) => [h('div', { class: 'panel wide' }, h('h4', {}, t('herb.garden')),
        h('div', { class: 'picks' }, T.offer.map((x) => { const on = T.on.includes(x); return btn('g:' + x, h('span', { class: 'pic' }, svg('svg', { viewBox: '0 0 64 64', class: 'herb', 'aria-hidden': 'true' }, DRAW[x]()), h('small', { lang: 'th' }, C.herbs[x].th)), 'tile' + (on ? ' on' : ''), { 'aria-pressed': String(on) }); })),
        submitRow())],
      hint: (S, T) => words(T.gloss),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
