// Math Market start-up: what maths adds to the shared screen shell (platform/day-view.js):
// a keypad, Thai money, item names and customers who order in English.
// Each station draws itself in views/<kind>.js; all words live in i18n/ and content/.
(() => {
  const KK = window.KK;
  const C = KK.content.mathMarket;

  function helpers({ h, btn, t, en, fmt }) {
    function keypad(dot) {
      const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', dot ? '.' : null, '0', '⌫'];
      return h('div', { class: 'keypad' }, keys.map((k) => {
        if (k === null) return btn('kclear', t('game.clear'));
        const id = k === '.' ? 'kdot' : k === '⌫' ? 'kback' : 'k' + k;
        return btn(id, k, '', { 'aria-label': k === '⌫' ? 'backspace' : k });
      }));
    }
    const moneyLabel = (v) => (v < 100 ? (en() ? `${v} st` : `${v} สต.`) : fmt.int(v / 100));
    const money = (v, extra = {}) => {
      const m = C.money.find((x) => x.v === v);
      return h('span', Object.assign({ class: `money ${m.kind}`, style: `background:${m.color}` }, extra), moneyLabel(v));
    };
    const itemName = (id, qty = 2) => (en() ? C.items[id].en[qty === 1 ? 0 : 1] : C.items[id].th);
    function englishBubble(line, task) {
      const vocab = h('div', { class: 'vocab', hidden: true });
      const tbl = h('table');
      for (const [a, b] of C.english.vocab) tbl.append(h('tr', {}, h('td', {}, a), h('td', {}, b)));
      for (let n = 1; n <= 12; n++) tbl.append(h('tr', {}, h('td', {}, `${C.english.numbers[n]}`), h('td', {}, `${n} (${C.english.numberTh[n]})`)));
      vocab.append(tbl);
      return h('div', { class: 'bubble en', lang: 'en' },
        h('span', { class: 'tag-en' }, '🌍 ' + t('game.english')),
        h('span', { class: 'en-line' }, line),
        task ? h('div', { class: 'muted', lang: KK.i18n.lang }, task) : null,
        h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', on: { click: () => KK.sound.say(line) } }, t('game.listen')),
          h('button', { class: 'btn', type: 'button', on: { click: () => { vocab.hidden = !vocab.hidden; } } }, t('game.vocab'))),
        vocab);
    }
    return { keypad, money, moneyLabel, itemName, englishBubble };
  }

  const AVATARS = ['👩', '👨', '👵', '👴', '👧', '👦', '🧑', '👩‍🦱', '👨‍🦳', '🧕'];
  const AVATARS_EN = ['👱‍♀️', '🧑‍🦰', '👨‍🦰', '👱'];
  KK.startDayGame({
    game: 'mathMarket',
    content: C,
    rules: KK.makeMathMarketRules(C),
    views: KK.mmViews,
    helpers,
    avatar(S, T, view) {
      if (view.avatar && !T.english) return view.avatar(S, T);
      const list = T.english ? AVATARS_EN : AVATARS;
      return list[(S.seed + S.i * 7) % list.length];
    },
    praise: (S, T, msg) => (T.english ? C.english.thanks[S.i % C.english.thanks.length] + ' ' + msg : msg),
    sound: (id) => /^g\d/.test(id) && (KK.sound.coin(), true),
    key: (k) => (/^\d$/.test(k) ? 'k' + k : { Backspace: 'kback', '.': 'kdot' }[k]),
  });
})();
