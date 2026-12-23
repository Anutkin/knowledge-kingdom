// Pictures the lab stations share, all SVG: scales to read, the Moon, a candle behind a sheet, plants.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.slDraw = ({ svg }) => {
    const INK = '#3a3342';
    const line = (x1, y1, x2, y2, w = 1.2, extra) => svg('line', Object.assign({ x1, y1, x2, y2, stroke: INK, 'stroke-width': w }, extra));
    const text = (x, y, s, size = 12, extra) => svg('text', Object.assign({ x, y, 'font-size': size, 'text-anchor': 'middle', fill: INK }, extra), s);
    const box = (cls, vb, label, ...kids) => svg('svg', { class: cls, viewBox: vb, role: 'img', 'aria-label': label }, ...kids);
    const marks = (max, step) => Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
    const show = (n, div) => String(n / div);

    // D = a tool from content (max, major, div); unit = smallest mark.
    // Ruler with a coloured bar from `from` to `from + value`.
    function ruler(D, unit, from, value, emoji, label) {
      const X = (n) => 14 + n * 332 / D.max;
      return box('ruler', '0 0 360 116', label,
        svg('rect', { x: X(from), y: 34, width: X(from + value) - X(from), height: 14, rx: 6, fill: '#f28c28', stroke: INK }),
        text((X(from) + X(from + value)) / 2, 26, emoji, 24),
        line(X(from), 34, X(from), 62, 1, { 'stroke-dasharray': '3 3' }), line(X(from + value), 34, X(from + value), 62, 1, { 'stroke-dasharray': '3 3' }),
        svg('rect', { x: 4, y: 62, width: 352, height: 46, rx: 5, fill: '#ffe9a8', stroke: INK }),
        marks(D.max, unit).map((n) => line(X(n), 62, X(n), n % D.major ? 70 : 78)),
        marks(D.max, D.major).map((n) => text(X(n), 94, show(n, D.div), 13)));
    }
    // Round scale with a needle (kitchen scale, stopwatch).
    function dial(D, unit, value, label) {
      const at = (n, r) => { const a = 2 * Math.PI * n / D.max - Math.PI / 2; return [120 + r * Math.cos(a), 120 + r * Math.sin(a)]; };
      const tick = (n, r1, w) => { const [a, b] = at(n, r1), [c, d] = at(n, 104); return line(a, b, c, d, w); };
      const [x, y] = at(value, 92);
      return box('dial', '0 0 240 240', label,
        svg('circle', { cx: 120, cy: 120, r: 112, fill: '#fffdf8', stroke: INK, 'stroke-width': 4 }),
        marks(D.max - 1, unit).map((n) => (n % D.major ? tick(n, 96, 1.2) : null)),
        marks(D.max - 1, D.major).map((n) => tick(n, 90, 2.4)),
        marks(D.max - 1, D.major).map((n) => { const [a, b] = at(n, 74); return text(a, b + 5, show(n, D.div), 15); }),
        line(120, 120, x, y, 4, { stroke: '#d64545', 'stroke-linecap': 'round' }), svg('circle', { cx: 120, cy: 120, r: 7, fill: '#d64545' }));
    }
    // Upright scale: a measuring cylinder, a flask or a thermometer. fill = level, things = emoji lying at the bottom.
    function column(D, unit, value, label, { color = '#9fd3ee', things = [], bulb = false, wide = 64, caption = '' } = {}) {
      const Y = (n) => 206 - n * 180 / D.max, x = 60 - wide / 2, right = 60 + wide / 2;
      return box('column', '0 0 134 246', label,
        bulb ? svg('circle', { cx: 60, cy: 216, r: 15, fill: color, stroke: INK, 'stroke-width': 2 }) : null,
        svg('rect', { x, y: Y(value), width: wide, height: 206 - Y(value), fill: color }),
        svg('path', { d: `M${x} 14 V206 H${right} V14`, fill: 'none', stroke: INK, 'stroke-width': 2.5 }),
        marks(D.max, unit).map((n) => line(right - (n % D.major ? 7 : 13), Y(n), right, Y(n), n % D.major ? 1 : 1.8)),
        marks(D.max, D.major).filter((n) => D.max / D.major <= 10 || n % (2 * D.major) === 0).map((n) => text(right + 4, Y(n) + 4, show(n, D.div), 12, { 'text-anchor': 'start' })),
        things.map((e, i) => text(60 - 6 + (i % 2 ? 11 : -4), 202 - i * 20, e, 20)),
        caption ? text(60, 240, caption, 14, { 'font-weight': 700 }) : null);
    }
    // Spring scale, 0-10 N. value in tenths; null hides the pointer.
    function spring(value, unit, emoji, label) {
      const Y = (n) => 40 + n * 1.5;
      return box('spring', '0 0 160 270', label,
        svg('circle', { cx: 80, cy: 12, r: 9, fill: 'none', stroke: INK, 'stroke-width': 3 }),
        svg('rect', { x: 46, y: 22, width: 68, height: 180, rx: 8, fill: '#eaf3f7', stroke: INK, 'stroke-width': 2 }),
        marks(100, unit).map((n) => line(80, Y(n), 80 + (n % 10 ? 9 : 16), Y(n), n % 10 ? 1 : 1.8)),
        marks(100, 10).map((n) => text(104, Y(n) + 4, n / 10, 11)), text(103, 34, 'N', 13, { 'font-weight': 700 }),
        value === null ? text(62, 118, '?', 28, { fill: '#d64545' }) : [line(62, 28, 62, Y(value), 3, { 'stroke-dasharray': '4 2', stroke: '#7a8b94' }), svg('path', { d: `M52 ${Y(value) - 5} L82 ${Y(value)} L52 ${Y(value) + 5} Z`, fill: '#d64545' })],
        line(80, 202, 80, 220, 3), emoji ? text(80, 254, emoji, 34) : null);
    }
    // The Moon as seen facing south from Thailand: west on the right. phase = 0..7.
    function moon(phase, label = '', size = '') {
      const lit = Math.min(phase, 8 - phase); // 0 dark .. 4 full
      const right = phase <= 4, r = 40, k = r * Math.cos(Math.PI * lit / 4); // half width of the light-dark edge
      const outer = right ? 1 : 0, edge = (k > 0) === right ? 0 : 1;
      const d = `M50 10 A${r} ${r} 0 0 ${outer} 50 90 A${Math.abs(k).toFixed(2)} ${r} 0 0 ${edge} 50 10 Z`;
      return svg('svg', { class: 'moon ' + size, viewBox: '0 0 100 100', role: label ? 'img' : null, 'aria-label': label || null, 'aria-hidden': label ? null : 'true' },
        svg('rect', { width: 100, height: 100, rx: 14, fill: '#1d2745' }), svg('circle', { cx: 50, cy: 50, r, fill: '#3b4668' }),
        lit === 0 ? null : lit === 4 ? svg('circle', { cx: 50, cy: 50, r, fill: '#fdf3c0' }) : svg('path', { d, fill: '#fdf3c0' }));
    }
    // A candle seen through a sheet: clear, blur or none. null = nothing held up yet.
    function candle(see, label) {
      return box('candle', '0 0 200 130', label,
        svg('rect', { width: 200, height: 130, rx: 12, fill: '#2c2740' }),
        svg('g', { class: see === 'blur' ? 'blurry' : '' },
          svg('circle', { cx: 100, cy: 46, r: 34, fill: '#ffb347', opacity: .35 }), svg('path', { d: 'M100 18 Q116 42 100 58 Q84 42 100 18 Z', fill: '#ffd45e' }), svg('rect', { x: 92, y: 60, width: 16, height: 52, rx: 3, fill: '#fff6e5' })),
        see === null ? null : svg('rect', { x: 46, y: 8, width: 108, height: 114, rx: 4, fill: { clear: 'rgba(190,225,255,.14)', blur: 'rgba(255,255,255,.38)', none: '#8a6d4f' }[see], stroke: '#fff', 'stroke-width': 2 }));
    }
    const dot = (x, y, n) => [svg('circle', { cx: x, cy: y, r: 13, fill: '#0e7c86', stroke: '#fff', 'stroke-width': 2 }), text(x, y + 5, n, 15, { fill: '#fff', 'font-weight': 700 })];
    const p = (d, fill, extra) => svg('path', Object.assign({ d, fill, stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, extra));
    const petals = (cx, cy, n, len, w, fill) => Array.from({ length: n }, (_, i) => svg('ellipse', { cx, cy: cy - len / 2, rx: w, ry: len / 2, fill, stroke: INK, 'stroke-width': 1.2, transform: `rotate(${360 * i / n} ${cx} ${cy})` }));
    // Numbers follow the order of C.plantParts: flower, leaf, stem, root.
    const plant = (label) => box('plantpic', '0 0 240 300', label,
      svg('rect', { y: 200, width: 240, height: 100, fill: '#b98a5a' }), svg('rect', { width: 240, height: 200, fill: '#e6f5fb' }),
      p('M116 204 Q108 230 84 250 M120 204 V284 M124 204 Q134 232 160 246 M112 222 Q96 226 72 224 M128 226 Q150 226 172 220', 'none', { stroke: '#f3e2c0', 'stroke-width': 5 }),
      p('M115 206 L117 80 H123 L125 206 Z', '#5aa64f'), p('M118 160 Q80 150 58 118 Q104 112 118 160 Z', '#6fbf5f'), p('M122 134 Q160 126 182 92 Q136 88 122 134 Z', '#6fbf5f'),
      petals(120, 62, 9, 40, 9, '#ffcf3f'), svg('circle', { cx: 120, cy: 62, r: 15, fill: '#8a5a33', stroke: INK }),
      dot(172, 40, 1), dot(196, 106, 2), dot(146, 176, 3), dot(180, 262, 4));
    // A flower cut in half: petal, stamen, pistil, sepal.
    const flower = (label) => box('plantpic', '0 0 240 260', label,
      svg('rect', { width: 240, height: 260, rx: 12, fill: '#f2f8ff' }), p('M114 210 H126 V256 H114 Z', '#5aa64f'),
      p('M112 196 Q20 170 26 62 Q92 76 114 190 Z', '#f58fb0'), p('M128 196 Q220 170 214 62 Q148 76 126 190 Z', '#f58fb0'),
      p('M108 214 Q62 206 58 164 Q96 168 114 206 Z', '#7cc46a'), p('M132 214 Q178 206 182 164 Q144 168 126 206 Z', '#7cc46a'),
      p('M104 196 Q88 150 90 112', 'none', { stroke: '#c79a2e', 'stroke-width': 3 }), p('M136 196 Q152 150 150 112', 'none', { stroke: '#c79a2e', 'stroke-width': 3 }),
      svg('ellipse', { cx: 90, cy: 106, rx: 8, ry: 12, fill: '#ffcf3f', stroke: INK }), svg('ellipse', { cx: 150, cy: 106, rx: 8, ry: 12, fill: '#ffcf3f', stroke: INK }),
      p('M120 214 Q98 204 104 184 Q112 172 117 164 L117 84 Q108 82 110 74 H130 Q132 82 123 84 L123 164 Q128 172 136 184 Q142 204 120 214 Z', '#a7d86f'), svg('circle', { cx: 116, cy: 194, r: 4, fill: '#fff', stroke: INK }), svg('circle', { cx: 125, cy: 192, r: 4, fill: '#fff', stroke: INK }),
      dot(40, 92, 1), dot(168, 92, 2), dot(120, 58, 3), dot(184, 186, 4));
    const arrow = (dir) => svg('svg', { class: 'arrow', viewBox: '0 0 40 40', 'aria-hidden': 'true', style: `transform:rotate(${45 * dir}deg)` }, svg('path', { d: 'M20 3 L34 19 H25 V37 H15 V19 H6 Z', fill: '#d64545', stroke: '#fff', 'stroke-width': 1.5 }));
    const planet = (P) => svg('svg', { class: 'planet', viewBox: '0 0 60 60', 'aria-hidden': 'true' }, svg('circle', { cx: 30, cy: 30, r: P.r, fill: P.color, stroke: INK, 'stroke-width': 1.2 }),
      P.en === 'Saturn' ? svg('ellipse', { cx: 30, cy: 30, rx: 28, ry: 7, fill: 'none', stroke: '#a88b4a', 'stroke-width': 3 }) : null);
    return { ruler, dial, column, spring, moon, candle, plant, flower, arrow, planet, text, line, box };
  };
})(typeof window !== 'undefined' ? window : globalThis);
