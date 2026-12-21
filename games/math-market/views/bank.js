// Bank view: the deposit slip in words or the two branch totals, a place-value board and the keypad.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmViews = KK.mmViews || {};
  KK.mmViews.bank = ({ h, t, fmt, en, C, keypad, submitRow, englishBubble, bubble }) => {
    const PLACES = { th: ['ล้าน', 'แสน', 'หมื่น', 'พัน', 'ร้อย', 'สิบ', 'หน่วย'], en: ['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'O'], full: ['millions', 'hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'ones'] };
    const PLACE_NAME = { 1000: ['พัน', 'thousand'], 10000: ['หมื่น', 'ten thousand'], 100000: ['แสน', 'hundred thousand'], 1000000: ['ล้าน', 'million'] };
    const near = (x, p) => Math.round(x / p) * p;
    return {
      avatar: () => '🧑‍💼',
      vars(S, T) {
        const lang = en() ? 'en' : 'th';
        const v = { target: fmt.int(T.target), words: en() ? C.words.english(T.target) : C.words.thai(T.target) };
        if (T.a !== undefined) Object.assign(v, { a: fmt.int(T.a), b: fmt.int(T.b), pa: C.bankPlaces[lang][T.places[0]], pb: C.bankPlaces[lang][T.places[1]] });
        if (T.mode === 'add') v.est = fmt.int(near(T.a, 10000) + near(T.b, 10000));
        if (T.mode === 'sub') v.est = fmt.int(near(T.a, 10000) - near(T.b, 10000));
        if (T.mode === 'round') Object.assign(v, { n: fmt.int(T.n), place: PLACE_NAME[T.place][en() ? 1 : 0], next: PLACE_NAME[T.place / 10] ? PLACE_NAME[T.place / 10][en() ? 1 : 0] : (en() ? 'hundreds' : 'ร้อย') });
        return v;
      },
      bubble(S, T, v) {
        if (T.english) return englishBubble(`I'd like to deposit ${C.words.english(T.target)} baht, please.`, t('bank.type'));
        const key = T.mode === 'sub' ? 'bank.sub-' + T.variant : 'bank.' + T.mode;
        return bubble(t(key, v), h('div', { class: 'muted' }, t('bank.type')));
      },
      panels(S, T) {
        const n = T.mode === 'round' ? 7 : String(T.target).length > 6 || T.a >= 1e6 ? 7 : 6;
        const names = PLACES[en() ? 'en' : 'th'].slice(7 - n), full = PLACES.full.slice(7 - n);
        const digits = T.entry.padStart(n, ' ').slice(-n).split('');
        const board = h('table', { class: 'placeboard' },
          h('tr', {}, names.map((x, i) => h('th', { title: full[i], 'aria-label': full[i] }, x))),
          h('tr', {}, digits.map((d) => h('td', {}, d.trim()))));
        return [
          h('div', { class: 'panel' }, h('div', { class: 'stock' }, '🏦 ' + t('bank.slip')), board,
            h('div', { class: 'register', 'data-ga-readout': 'entry' }, (T.entry ? fmt.int(Number(T.entry)) : '0') + ' ฿')),
          h('div', { class: 'panel' }, keypad(false), submitRow()),
        ];
      },
      hint: (S, T, v) => [t('hint.bank-' + T.mode, v)],
      done: (S, T, v) => t((T.english ? 'done.bank-read' : 'done.bank-' + (T.mode === 'sub' ? 'sub' : T.mode)), v),
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
