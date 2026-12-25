// Views for charts, lines, quadrilaterals and solids (chapters 3, 6, 7 and 8).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtViews = KK.mtViews || {};
  const C = () => KK.content.mathTown;

  const chart = (kind) => ({ h, btn, t, fmt, pick, station, panel, answer, submitRow, draw }) => {
    const sets = () => (kind === 'graph' ? C().series : C().groups);
    const name = (T, s, i) => { const D = sets()[T.ds]; return pick(D.items[T.items[i]]) + (D.groups ? ' ' + pick(D.groups[s]) : ''); };
    const base = station(kind, {});
    return Object.assign(base, {
      figure: (T) => draw.chart(T, sets()[T.ds], kind === 'graph'),
      bubble: station(kind, { how: (T) => (T.step === 'draw' ? 'plot' : 'read') }).bubble,
      vars: ((old) => (S, T) => { const v = old(S, T), b = S.fb && S.fb.vars; if (b && b.i !== undefined) v.place = name(T, b.s, b.i); return v; })(base.vars),
      panels(S, T) {
        const D = sets()[T.ds], pic = draw.chart(T, D, kind === 'graph');
        if (T.step === 'read') return [panel(pic), answer(T)];
        const col = (dir, sign) => h('div', { class: 'plotrow' }, T.items.map((_, i) => h('div', {}, T.pts.map((_, s) => btn(`${dir}${s}_${i}`, sign, 'tiny', { 'aria-label': `${sign} ${name(T, s, i)}`, style: `border-color:${T.pts.length > 1 ? draw.COLORS[s] : draw.TEAL}` })))));
        const table = h('table', { class: 'tally' }, h('tr', {}, h('th', {}, pick(D)), (D.groups || [D.unit]).map((g) => h('th', {}, pick(g)))),
          T.items.map((it, i) => h('tr', {}, h('td', {}, pick(D.items[it])), T.vals.map((v) => h('td', {}, fmt.int(v[i]))))));
        return [panel(pic, col('u', '▲'), col('d', '▼')), panel(table, submitRow())];
      },
    });
  };
  KK.mtViews.graph = chart('graph');
  KK.mtViews.bars = chart('bars');

  KK.mtViews.cross = ({ h, btn, t, pick, station, panel, submitRow, sorter, answer, draw }) => {
    const deg = (n) => n + '°';
    const card = (p) => { const mark = p.rel === 'alt' ? ['pl', 'qr'] : ['pl', 'ql']; return h('span', { class: 'anglecard' }, h('small', {}, t('mt.rel.' + p.rel)), draw.crossing(65, { marks: [[mark[0], draw.RED], [mark[1], draw.BLUE]] }), h('b', {}, `${deg(p.a)} · ${deg(p.b)}`)); };
    const figure = (T) => (T.mode === 'sort' ? null : draw.crossing(T.theta, { names: T.name, marks: [[T.from, draw.RED]] }));
    return station('cross', {
      figure,
      how: (T) => ({ pair: 'pair', sort: 'sketch', size: 'num' }[T.mode]),
      panels(S, T) {
        if (T.mode === 'sort') return sorter(T, t('mt.groups'), (x) => card(T.pairs[x]), (b) => ({ head: t('mt.par.' + b), label: t('mt.par.' + b) }));
        if (T.mode === 'size') return [panel(figure(T)), answer(T)];
        return [panel(figure(T)), panel(h('div', { class: 'cards' }, Object.values(T.name).filter((n) => n !== T.name[T.from]).sort().map((n) => btn('t:' + n, String(n), 'cardbtn big' + (T.tap === n ? ' sel' : ''), { 'aria-pressed': String(T.tap === n), 'aria-label': t('mt.angle', { n }) }))), submitRow())];
      },
    });
  };

  KK.mtViews.rail = ({ station, draw, pick }) => station('rail', {
    figure(T) {
      if (T.mode === 'gap') return draw.gap(T);
      const x = T.knobs[0].val, theta = T.mode === 'alt' ? T.g : 180 - T.g, from = T.mode === 'alt' ? 'pl' : 'pr'; // the blue angle is the inner right one
      return draw.crossing(theta, { tilt: theta - x, marks: [[from, draw.RED], ['qr', draw.BLUE]], size: { [from]: T.g + '°', qr: x + '°' } });
    },
    unit: (T) => (T.mode === 'gap' ? pick(C().say.rail.unit(T)) : ''),
  });

  KK.mtViews.quad = ({ h, btn, pick, station, panel, submitRow, draw }) => station('quad', {
    how: () => null,
    option: (o, name) => h('span', {}, name),
    panels(S, T) {
      const lines = T.prop.startsWith('diag') && (T.live || T.hinted || T.stars !== null);
      return [h('div', { class: 'panel wide' }, h('div', { class: 'shapes' }, T.shapes.map((s) => btn('s:' + s, h('span', { class: 'shape' }, draw.quad(s, lines), h('small', {}, pick(C().shapes[s]))), 'tile' + (T.on.includes(s) ? ' on' : ''), { 'aria-pressed': String(T.on.includes(s)) }))), submitRow())];
    },
  });

  KK.mtViews.build = ({ station, draw }) => station('build', { figure: draw.construct });
  KK.mtViews.land = ({ station, draw }) => station('land', { figure: draw.plot });

  KK.mtViews.prism = ({ h, t, pick, station, sorter, draw, answer, panel }) => station('prism', {
    panels(S, T) {
      if (T.mode === 'parts') return [panel(T.n < 7 && T.live ? h('div', { class: 'one' }, draw.solid({ 3: 'prism3', 4: 'cuboid', 5: 'prism5', 6: 'prism6' }[T.n])) : h('div', { class: 'thing' }, '🧊'), h('p', { class: 'muted center' }, `${t('mt.base')}: ${pick(C().polygons[T.n])}`)), answer(T)];
      return sorter(T, t('mt.groups'), (x) => h('span', { class: 'shape' }, draw.solid(x), h('small', {}, pick(C().solids[x]))), (b) => ({ head: t('mt.prism.' + b), label: t('mt.prism.' + b) }), (x) => pick(C().solids[x]));
    },
  });

  KK.mtViews.tank = ({ station, draw, t }) => station('tank', {
    figure(T) {
      if (T.mode === 'cubes') return draw.box(T.l, T.w, T.knobs[0].val, { cubes: true });
      const cm = (n) => `${n} ${t('mt.cm')}`;
      return T.mode === 'level' ? draw.box(T.l, T.w, 30, { labels: [cm(T.l), cm(T.w), '?'], fill: '#f3fbfb', water: 0.6 }) : draw.box(T.l, T.w, T.h, { labels: [cm(T.l), cm(T.w), cm(T.h)] });
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
