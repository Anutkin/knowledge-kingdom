// English Village start-up: what English adds to the shared screen shell (platform/day-view.js):
// the English speech bubble with a listen button, listening jobs, word-list hints, cards and tiles.
// Each station draws itself in views/<kind>.js; all words live in i18n/ and content/.
(() => {
  const KK = window.KK;
  const C = KK.content.englishVillage;

  function helpers({ h, btn, t, en, submitRow, redraw }) {
    KK.sound.onVoices(redraw); // voices can load late; listening jobs need one
    const hidden = (T) => T.listen && !T.hinted && !T.revealed && T.stars === null && KK.sound.canSay();
    const listenBtn = (text) => ('speechSynthesis' in window ? h('button', { class: 'btn', type: 'button', 'data-listen': '', on: { click: () => KK.sound.say(text) } }, t('game.listen')) : null);
    // What the villager says (English), with the job in the UI language underneath.
    function speech(T, task, lines = T.lines, hide = hidden(T)) {
      return h('div', { class: 'bubble en' },
        h('span', { class: 'tag-en' }, hide ? t('ev.listening') : t('ev.reading')),
        hide ? h('span', { class: 'en-line' }, '🎧 ' + t('ev.listenFirst'))
          : h('div', { class: 'en-line' + (lines.length > 3 ? ' list' : ''), lang: 'en' }, lines.map((l) => h('span', { class: 'sentence' }, l + ' '))),
        h('div', { class: 'task' }, task),
        h('div', { class: 'row' }, listenBtn(lines.join(' '))));
    }
    const words = (list) => list.map(([a, b]) => `${a} = ${b}`);
    const name = (o) => (en() ? o.en : o.th);
    // A picture button; Thai captions only show where the area helps with them (T.live).
    const picture = (id, o, extra = {}) => btn(id, h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, o.emoji), extra.caption ? h('small', {}, extra.caption) : null),
      'tile ' + (extra.cls || ''), { 'aria-label': extra.label || o.th || o.en, 'aria-pressed': extra.pressed === undefined ? null : String(extra.pressed) });
    // Cards the student picks up, and the place buttons they go to.
    function cards(T, show) {
      return h('div', { class: 'panel' },
        h('h4', {}, t('ev.cards')),
        h('div', { class: 'cards' }, T.cards.map((c, i) => (T.put.includes(i) ? null : btn('c' + i, show(c, i), 'cardbtn' + (T.sel === i ? ' sel' : ''), { 'aria-pressed': String(T.sel === i) }))),
          T.cards.every((_, i) => T.put.includes(i)) ? h('span', { class: 'muted' }, t('ev.cardsDone')) : null),
        h('p', { class: 'muted small' }, T.sel === null ? t('ev.pickCard') : t('ev.pickPlace')),
        submitRow());
    }
    // Cards that go into groups (T.items, T.bins). show(item) draws a card; bin(id) gives { head, sub, label, color }.
    function sorter(T, title, show, bin, label = () => null) {
      const left = T.items.filter((x) => !T.put[x]);
      return [h('div', { class: 'panel' }, h('h4', {}, title), h('div', { class: 'bins' }, T.bins.map((b) => {
        const o = bin(b);
        return h('div', { class: 'bin', style: o.color ? `border-color:${o.color};border-top-color:${o.color}` : null },
          btn('b:' + b, h('span', {}, h('b', {}, o.head), o.sub ? h('small', {}, o.sub) : null), 'place empty', { 'aria-label': o.label, style: o.color ? `background:${o.color}` : null }),
          T.items.filter((x) => T.put[x] === b).map((x) => btn('x:' + x, show(x), 'place full', { 'aria-label': label(x) })));
      }))),
      h('div', { class: 'panel' }, h('h4', {}, t('ev.cards')),
        h('div', { class: 'cards' }, left.map((x) => btn('c:' + x, show(x), 'cardbtn' + (T.sel === x ? ' sel' : ''), { 'aria-label': label(x), 'aria-pressed': String(T.sel === x) })),
          left.length ? null : h('span', { class: 'muted' }, t('ev.cardsDone'))),
        h('p', { class: 'muted small' }, T.sel === null ? t('ev.pickCard') : t('ev.pickPlace')),
        submitRow())];
    }
    const place = (T, j, content2, extra = {}) => btn(T.put[j] === null ? 'p' + j : 'x' + j, content2, `place ${T.put[j] === null ? 'empty' : 'full'} ${extra.cls || ''}`, Object.assign({}, extra.attrs));
    // Tiles in a row: what is built so far, then the tiles left to use.
    function tiles(T, cls, end = '') {
      const got = T.got.map((i) => T.tiles[i]);
      return h('div', { class: 'panel wide' },
        h('div', { class: 'built ' + cls, lang: 'en', 'data-ga-readout': 'built' }, got.length ? got.map((w) => h('span', { class: 'w' }, w)) : h('span', { class: 'muted' }, '…'), got.length ? end : ''),
        h('div', { class: 'tiles ' + cls, lang: 'en' }, T.tiles.map((w, i) => btn('l' + i, w, T.got.includes(i) ? 'used' : ''))),
        submitRow(btn('back', t('game.undo')), btn('clear', t('game.clear'))));
    }
    return { speech, listenBtn, words, name, picture, cards, place, tiles, sorter };
  }

  const FOLK = ['👱‍♀️', '🧑‍🦰', '👨‍🦰', '👩‍🦱', '👨‍🦱', '👩', '👨', '🧑'];
  // Hints: a word list (English = Thai). In listening jobs a hint also shows the hidden text.
  KK.startDayGame({
    game: 'englishVillage',
    prefix: 'ev',
    content: C,
    rules: KK.makeEnglishVillageRules(C),
    views: KK.evViews,
    helpers,
    avatar: (S, T, view) => (view.avatar ? view.avatar(S, T) : FOLK[(S.seed + S.i * 5) % FOLK.length]),
    key: (k, S) => {
      const T = S.tasks[S.i];
      if (!T) return null;
      if (T.kind === 'walk') return { ArrowUp: 'fwd', ArrowLeft: 'left', ArrowRight: 'right' }[k];
      if (T.kind !== 'spell' && T.kind !== 'talk' && T.step !== 'answer') return null;
      if (k === 'Backspace') return 'back';
      if (T.kind === 'spell' && /^[a-z]$/i.test(k)) { const i = T.tiles.findIndex((c, j) => c === k.toLowerCase() && !T.got.includes(j)); return i < 0 ? 'none' : 'l' + i; }
      return null;
    },
  });
})();
