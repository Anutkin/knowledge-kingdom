// Views for fractions, decimals and percentages (chapters 1, 2, 4 and 5).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mtViews = KK.mtViews || {};
  const C = () => KK.content.mathTown;

  KK.mtViews.rank = ({ h, t, rich, station, panel, cards, place }) => station('rank', {
    how: () => 'rank',
    panels(S, T) {
      const show = (c) => h('span', { class: 'big' }, rich(C().f.card(c)));
      const [a, b] = T.dir === 'up' ? ['mt.least', 'mt.most'] : ['mt.most', 'mt.least'];
      return [panel(h('div', { class: 'shelfrow' }, h('small', {}, t(a)), T.put.map((c, j) => place(T, j, c === null ? '＋' : show(T.cards[c]))), h('small', {}, t(b)))), cards(T, show)];
    },
  });

  KK.mtViews.juice = ({ h, btn, t, station, panel, submitRow, stepper, rich, draw }) => station('juice', {
    how: () => null,
    panels(S, T) {
      const f = C().f, D = T.pick, fits = D && D % T.a[2] === 0 && D % T.b[2] === 0;
      const row = (x, color) => {
        const d = fits ? D : x[2], n = f.top(x) * d / x[2];
        return h('div', { class: 'fraction' }, h('b', {}, rich(f.card(x) + (fits && D !== x[2] ? ` = ${n}/${D}` : ''))), draw.bars(n, d, color, f.card(x)));
      };
      const parts = panel(row(T.a, draw.TEAL), h('div', { class: 'opsign' }, T.op === 'add' ? '+' : '−'), row(T.b, draw.ORANGE));
      if (T.step === 'cut') return [parts, panel(h('h4', {}, t('mt.common')), h('div', { class: 'cards' }, T.dens.map((d) => btn('n:' + d, String(d), 'cardbtn big' + (T.pick === d ? ' sel' : ''), { 'aria-pressed': String(T.pick === d) }))), submitRow())];
      return [parts, panel(h('div', { class: 'fraction' }, h('b', { class: 'big' }, rich(`${T.val}/${D}`)), draw.bars(T.val, D, draw.BLUE, `${T.val}/${D}`)),
        stepper(null, [['v-10', '−10'], ['v-1', '−1']], [['v+1', '+1'], ['v+10', '+10']], T.val, 'slices'), submitRow())];
    },
  });

  KK.mtViews.cup = ({ station, draw, h, rich }) => station('cup', {
    figure(T) {
      const f = C().f, bar = (n, d, color = draw.TEAL) => h('div', { class: 'fraction' }, h('b', {}, rich(f.raw([n, d]))), draw.bars(n, d, color, `${n}/${d}`));
      if (T.mode === 'times') return T.live || T.hinted || T.revealed ? draw.area(T.a, T.b) : h('div', {}, bar(...T.b, draw.ORANGE), bar(...T.a));
      if (T.mode === 'tmix') return bar(T.w * T.a[1] + T.a[0], T.a[1]);
      if (T.mode === 'divf') return h('div', {}, bar(...T.all), bar(...T.a, draw.ORANGE));
      if (T.mode === 'two') return h('div', {}, bar(...T.a), bar(...T.b, draw.ORANGE), bar(...T.c, draw.BLUE));
      return bar(...T.a);
    },
  });

  KK.mtViews.post = ({ station, draw, t }) => station('post', { figure: (T) => draw.road(T, T.live || T.hinted), unit: () => t('mt.km') });

  KK.mtViews.cloth = ({ station, draw, pick }) => station('cloth', {
    figure(T) {
      const f = C().f, x = f.dec(T.x || 0), L = (th, en) => pick({ th, en });
      if (T.mode === 'times2') return draw.cloth(x + L(' ม.', ' m'), f.dec(T.y) + L(' ม.', ' m'));
      if (T.mode === 'two') return draw.ribbon(1, `${f.dec(T.y)} × ${T.p}`);
      if (T.mode === 'ten') return draw.ribbon(10, T.up ? `${x} × ${f.int(T.p)}` : `${x} ÷ ${f.int(T.p)}`);
      return draw.ribbon(T.k, T.mode === 'times' ? `${x} × ${T.k}` : `${x} ÷ ${T.k}`);
    },
  });

  KK.mtViews.parcel = ({ h, btn, t, station, panel, submitRow, answer, pick }) => station('parcel', {
    how: (T) => (T.mode === 'make' ? 'pieces' : 'num'),
    panels(S, T) {
      const U = C().units[T.unit], f = C().f, big = (v) => `${f.dec(v * 1000 / U.factor)} ${pick(U.big)}`, small = (v) => `${f.int(v)} ${pick(U.small)}`;
      if (T.mode !== 'make') return [panel(h('div', { class: 'parcels' }, h('span', {}, '📦 ', big(T.a)), h('b', {}, T.mode === 'total' ? '+' : '−'), h('span', {}, '📦 ', small(T.b)))), answer(T)];
      const sum = T.on.reduce((a, b) => a + b, 0), open = T.live || T.stars !== null;
      return [panel(h('div', { class: 'register' }, open ? f.int(sum) : '?', h('small', {}, pick(U.small) + (open ? '' : ' · ' + t('mt.addYourself')))),
        h('div', { class: 'tray' }, T.on.length ? T.on.map((p) => h('span', { class: 'piece' }, f.int(p))) : h('span', { class: 'muted' }, t('mt.empty')))),
      panel(h('div', { class: 'portions' }, T.pieces.map((p) => btn('p' + p, '+ ' + small(p)))), h('div', { class: 'actions' }, btn('pundo', t('game.undo')), btn('pclear', t('game.clear'))), submitRow())];
    },
  });

  KK.mtViews.ratio = ({ h, station, pick }) => station('ratio', {
    figure(T) {
      const f = C().f, R = C().ratios[T.r], late = T.step === 'many';
      const row = (n, v, on) => h('tr', { class: on ? 'mark' : '' }, h('td', {}, pick(R.say(n, v))));
      return h('table', { class: 'three' }, row(T.a, f.dec(T.unit * T.a)), row(1, late ? f.dec(T.unit) : '?', !late), row(T.b, '?', late));
    },
  });

  KK.mtViews.tiles = ({ station, draw }) => station('tiles', { figure: (T) => draw.tiles(T.knobs[0].val) });

  KK.mtViews.sale = ({ h, station, draw, pick }) => station('sale', {
    figure(T) {
      const f = C().f, unit = pick(C().say.sale.unit(T));
      return h('div', {}, h('div', { class: 'thing', 'aria-hidden': 'true' }, (T.mode === 'of' ? C().crowds : C().goods)[T.thing].emoji),
        draw.whole(T.pct, `100% = ${f.int(T.all)} ${unit}`, `${T.pct}% = ${T.step === 'price' ? f.int(T.want.amt / 1000) : '?'}`, T.mode === 'off' || T.mode === 'loss'));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
