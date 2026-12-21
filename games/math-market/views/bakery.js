// Bakery view: the order, the cake box drawn as pies, and the knife buttons.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.bakery = ({ h, svg, btn, t, en, C, submitRow, pick, bubble }) => {
    const U = 24;
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    function fr(x) { // 24ths -> "1 3/4", "7/8", "2"
      const w = Math.floor(x / U), r = x % U;
      if (!r) return String(w);
      const g = gcd(r, U);
      return (w ? w + ' ' : '') + `${r / g}/${U / g}`;
    }
    const part = (p) => (p.w ? `${p.w} ${p.n}/${p.d}` : `${p.n}/${p.d}`);
    const improper = (p) => `${p.w * p.d + p.n}/${p.d}`;
    function pies(T, color) {
      const pieces = T.box.map((d) => U / d).sort((a, b) => b - a);
      const plates = [];
      let cur = null;
      for (const p of pieces) {
        if (!cur || cur.used + p > U) { cur = { used: 0, parts: [] }; plates.push(cur); }
        cur.parts.push([cur.used, p]); cur.used += p;
      }
      const R = 46, c = 50;
      const pt = (a) => [c + R * Math.sin(2 * Math.PI * a / U), c - R * Math.cos(2 * Math.PI * a / U)];
      return h('div', { class: 'pies' }, (plates.length ? plates : [{ parts: [] }]).slice(0, 4).map((pl) => svg('svg', { viewBox: '0 0 100 100', class: 'pie', role: 'img' },
        svg('circle', { cx: c, cy: c, r: R + 2, fill: '#fff', stroke: '#d8c9b4', 'stroke-width': 2, 'stroke-dasharray': '4 3' }),
        pl.parts.map(([s, v]) => {
          if (v === U) return svg('circle', { cx: c, cy: c, r: R, fill: color, stroke: '#fff', 'stroke-width': 2 });
          const [x1, y1] = pt(s), [x2, y2] = pt(s + v);
          return svg('path', { d: `M${c},${c} L${x1},${y1} A${R},${R} 0 ${v > U / 2 ? 1 : 0} 1 ${x2},${y2} Z`, fill: color, stroke: '#fff', 'stroke-width': 2 });
        }))), plates.length > 4 ? h('span', { class: 'chip' }, '+' + (plates.length - 4)) : null);
    }
    return {
      fr,
      avatar: () => '👩‍🍳',
      vars(S, T) {
        const v = { cake: pick(C.cakes[T.cake]), total: fr(T.target), now: fr(T.box.reduce((a, d) => a + U / d, 0)) };
        if (T.parts) { v.f = part(T.parts[0]); v.f1 = part(T.parts[0]); if (T.parts[1]) v.f2 = part(T.parts[1]); }
        if (T.mode === 'improper') v.f = improper(T.parts[0]);
        if (T.mode === 'same') Object.assign(v, { d: T.parts[0].d, n: T.parts[0].n });
        if (T.mode === 'sub') Object.assign(v, { have: T.have, sold: part(T.sold), d: T.sold.d, haveAs: `${T.have * T.sold.d}/${T.sold.d}` });
        if (T.mode === 'mixed' || T.mode === 'improper') Object.assign(v, { mixed: part(T.parts[0]), imp: improper(T.parts[0]), w: T.parts[0].w, rest: `${T.parts[0].n}/${T.parts[0].d}` });
        if (T.mode === 'add') {
          const big = Math.max(T.parts[0].d, T.parts[1].d), small = Math.min(T.parts[0].d, T.parts[1].d);
          v.eq = `1/${small} = ${big / small}/${big}`;
        }
        return v;
      },
      bubble: (S, T, v) => bubble(`${C.cakes[T.cake].emoji} ` + t('bakery.' + T.mode, v), h('div', { class: 'muted' }, t('bakery.do'))),
      panels(S, T, v) {
        const cake = C.cakes[T.cake];
        return [
          h('div', { class: 'panel' },
            h('h4', { style: 'margin:0 0 6px' }, '📦 ' + t('bakery.box')),
            pies(T, cake.color),
            h('div', { class: 'stat' }, h('span', {}, T.live ? t('bakery.boxed', { now: v.now }) : t('bakery.boxedHidden')), h('span', {}, t('bakery.pieces', { n: T.box.length })))),
          h('div', { class: 'panel' },
            h('div', { class: 'portions' }, T.cuts.map((d) => btn('c' + d, d === 1 ? '🍰 ' + t('bakery.whole') : `🔪 1/${d} ` + t('bakery.piece')))),
            submitRow(btn('cundo', t('game.undo')), btn('cclear', t('game.clear')))),
        ];
      },
      hint: (S, T, v) => [t('hint.bakery-' + T.mode, v)],
      done(S, T, v) {
        const expr = T.mode === 'same' ? `${v.n}/${v.d}` : T.mode === 'add' ? `${v.f1} + ${v.f2} = ${v.total}` : T.mode === 'mixed' ? `${v.mixed} = ${v.imp}` : T.mode === 'improper' ? `${v.imp} = ${v.mixed}` : `${v.have} − ${v.sold} = ${v.total}`;
        return t('done.bakery', { expr, cake: v.cake });
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
