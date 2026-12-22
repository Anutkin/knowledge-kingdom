// Village map view: a grid of places and a walker who turns and steps.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.walk = ({ h, btn, t, C, speech, words, submitRow, name }) => ({
    vars: (S, T) => { const id = T.map[T.ty * T.cols + T.tx]; return { place: C.places[id].en, th: C.places[id].th }; },
    bubble: (S, T) => speech(T, t('walk.' + T.mode)),
    panels(S, T) {
      const grid = h('div', { class: 'map', style: `--cols:${T.cols}`, role: 'img', 'aria-label': t('walk.map', { place: name(C.places[T.map[T.y * T.cols + T.x]]), dir: t('dir.' + T.dir) }) },
        T.map.map((id, i) => {
          const here = i === T.y * T.cols + T.x, start = i === T.sy * T.cols + T.sx;
          return h('div', { class: 'cell' + (here ? ' here' : '') + (start ? ' start' : '') + (T.revealed && here ? ' goal' : '') },
            h('span', { class: 'em', 'aria-hidden': 'true' }, C.places[id].emoji), T.live ? h('small', {}, name(C.places[id])) : null,
            here ? h('span', { class: 'walker', style: `transform:rotate(${T.dir * 90}deg)` }, '⬆') : null);
        }));
      return [h('div', { class: 'panel' }, grid),
        h('div', { class: 'panel' }, h('p', { class: 'small muted', style: 'margin-top:0' }, t('walk.help')),
          h('div', { class: 'pad' }, btn('left', '↰', 'big', { 'aria-label': t('walk.left') }), btn('fwd', '⬆', 'big', { 'aria-label': t('walk.fwd') }), btn('right', '↱', 'big', { 'aria-label': t('walk.right') })),
          submitRow(btn('restart', t('walk.restart'))))];
    },
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
