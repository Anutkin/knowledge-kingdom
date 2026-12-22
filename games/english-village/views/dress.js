// Weather and clothes view: a friend to dress, colour pots and a wardrobe, all drawn as SVG.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.dress = ({ h, svg, btn, t, C, speech, words, submitRow, name }) => {
    const LINE = { stroke: '#3a3342', 'stroke-width': 1.5, 'stroke-linejoin': 'round' };
    const p = (d, fill, extra) => svg('path', Object.assign({ d, fill }, LINE, extra));
    // Every garment is drawn in place on a 120 × 200 figure; box = the part shown on its button.
    const ART = {
      hat: { box: '30 0 60 34', draw: (c) => [p('M42 24 Q42 4 60 4 Q78 4 78 24 Z', c), p('M33 24 H87 Q88 30 82 30 H38 Q32 30 33 24 Z', c)] },
      scarf: { box: '36 54 48 52', draw: (c) => [p('M44 60 Q60 70 76 60 L78 69 Q60 79 42 69 Z', c), p('M66 70 L77 68 L79 98 L68 99 Z', c)] },
      tshirt: { box: '20 62 80 66', draw: (c) => [p('M46 67 Q60 76 74 67 L96 80 L88 95 L80 91 V124 H40 V91 L32 95 L24 80 Z', c)] },
      jacket: { box: '14 62 92 72', draw: (c) => [p('M46 67 Q60 74 74 67 L94 76 L101 120 L89 122 L82 96 V129 H38 V96 L31 122 L19 120 L26 76 Z', c), p('M60 72 V129', 'none')].concat([82, 97, 112].map((y) => svg('circle', { cx: 64, cy: y, r: 2, fill: '#fff' }))) },
      raincoat: { box: '10 58 100 96', draw: (c) => [p('M44 65 Q60 76 76 65 L95 76 L102 120 L90 122 L83 98 L90 148 H30 L37 98 L30 122 L18 120 L25 76 Z', c), p('M60 71 V148', 'none'), p('M42 122 h12 v10 h-12 Z M66 122 h12 v10 h-12 Z', c)] },
      shorts: { box: '30 114 60 46', draw: (c) => [p('M40 120 H80 L84 153 H64 L60 136 L56 153 H36 Z', c)] },
      trousers: { box: '28 114 64 76', draw: (c) => [p('M40 120 H80 L82 184 H65 L60 138 L55 184 H38 Z', c)] },
      skirt: { box: '26 114 68 48', draw: (c) => [p('M42 120 H78 L90 155 H30 Z', c), p('M52 122 L48 154 M68 122 L72 154', 'none')] },
      shoes: { box: '26 178 68 22', draw: (c) => [p('M40 184 H56 V196 H31 Q30 189 40 188 Z', c), p('M80 184 H64 V196 H89 Q90 189 80 188 Z', c)] },
      boots: { box: '26 158 68 42', draw: (c) => [p('M40 164 H56 V196 H31 Q30 187 40 186 Z', c), p('M80 164 H64 V196 H89 Q90 187 80 186 Z', c)] },
      umbrella: { box: '92 26 60 104', draw: (c) => [p('M121 60 V124 Q121 130 114 128', 'none', { 'stroke-width': 3 }), p('M94 62 Q96 32 121 32 Q146 32 148 62 Q142 56 135 62 Q128 56 121 62 Q114 56 107 62 Q100 56 94 62 Z', c)] },
    };
    const ORDER = ['shoes', 'boots', 'trousers', 'shorts', 'skirt', 'tshirt', 'jacket', 'raincoat', 'scarf', 'hat', 'umbrella'];
    const skin = '#f2c79c';
    const hex = (c) => (c ? C.colors[c].hex : '#efe9dc');
    function figure(T) {
      return svg('svg', { class: 'doll ' + T.weather, viewBox: '0 0 160 204', role: 'img', 'aria-label': t('dress.doll') },
        T.girl ? p('M38 40 Q36 8 60 8 Q84 8 82 40 L85 66 H35 Z', '#4a3428') : null,
        p('M42 118 H78 L76 188 H64 L60 140 L56 188 H44 Z', skin), p('M44 184 H56 V194 H36 Z M76 184 H64 V194 H84 Z', skin),
        p('M46 68 H74 L94 78 L101 124 L92 126 L82 92 V122 H38 V92 L28 126 L19 124 L26 78 Z', '#fff'), p('M91 116 L101 114 L103 126 L93 128 Z M29 116 L19 114 L17 126 L27 128 Z', skin),
        p('M54 54 H66 V70 H54 Z', skin), svg('ellipse', Object.assign({ cx: 60, cy: 38, rx: 20, ry: 22, fill: skin }, LINE)),
        p(T.girl ? 'M40 34 Q42 12 60 14 Q78 12 80 34 Q70 22 60 24 Q50 22 40 34 Z' : 'M40 32 Q40 12 60 12 Q80 12 80 32 Q72 24 60 25 Q48 24 40 32 Z', '#4a3428'),
        svg('circle', { cx: 53, cy: 40, r: 2.4 }), svg('circle', { cx: 67, cy: 40, r: 2.4 }), svg('path', { d: 'M52 49 Q60 55 68 49', fill: 'none', stroke: '#9c4a3c', 'stroke-width': 2 }),
        ORDER.filter((id) => T.wear[id]).flatMap((id) => ART[id].draw(hex(T.wear[id]))));
    }
    return {
      avatar: (S, T) => (T.live ? C.weather[T.weather].emoji : '📻'),
      bubble: (S, T) => speech(T, t('dress.do')),
      panels: (S, T) => [
        h('div', { class: 'panel' }, figure(T)),
        h('div', { class: 'panel' }, h('h4', {}, t('dress.color')),
          h('div', { class: 'pots' }, Object.keys(C.colors).map((c) => btn('k:' + c, T.live ? name({ en: c, th: C.colors[c].th.replace('สี', '') }) : '', 'pot' + (T.color === c ? ' sel' : ''), { style: `background:${hex(c)}`, 'aria-label': C.colors[c].th, 'aria-pressed': String(T.color === c) }))),
          h('h4', {}, t('dress.wardrobe')),
          h('div', { class: 'wardrobe' }, Object.keys(C.clothes).map((id) => btn('w:' + id, h('span', { class: 'pic' }, svg('svg', { viewBox: ART[id].box, 'aria-hidden': 'true' }, ART[id].draw(hex(T.wear[id] || T.color))), T.live ? h('small', {}, name(C.clothes[id])) : null),
            'tile' + (T.wear[id] ? ' on' : ''), { 'aria-label': C.clothes[id].th, 'aria-pressed': String(!!T.wear[id]) }))),
          h('p', { class: 'small muted' }, t('dress.help')), submitRow())],
      hint: (S, T) => words(T.gloss),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
