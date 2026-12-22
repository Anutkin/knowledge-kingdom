// Math Market rules. Pure: no DOM, no Math.random, no clock. Reads content from KK.content.mathMarket.
// The day itself (queue, hints, tries, stars) is platform/day.js; each station lives in stations/<kind>.js.
// This file adds what maths stations share: money, number parts and the keypad.
// Money is kept in satang, weight in grams, fractions in 24ths and time in minutes: all checks are exact integers.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.mmStations = KK.mmStations || {};

  KK.makeMathMarketRules = function (C) {
    const KEY_LEN = 8;
    const sum = (a) => a.reduce((x, y) => x + y, 0);

    // ---- helpers shared by stations, the view and the tests ----------------------------------
    const denominations = C.money.map((m) => m.v);
    const lib = {
      C, sum,
      denominations,
      fewest(v) { // Thai money is canonical, so the greedy split is the fewest pieces
        const out = [];
        for (const d of denominations) while (v >= d) { out.push(d); v -= d; }
        return v === 0 ? out : null;
      },
      // Fewest parts that make `total` exactly (part sizes are not always greedy-friendly).
      split(total, parts) {
        const best = [[]];
        for (let w = 1; w <= total; w++) {
          best[w] = null;
          for (const p of parts) {
            const prev = w >= p ? best[w - p] : null;
            if (prev && (!best[w] || prev.length + 1 < best[w].length)) best[w] = prev.concat(p);
          }
        }
        return (best[total] || []).sort((a, b) => b - a);
      },
      parseMoney(s) { // register keys -> satang ("63.5" -> 6350); null if not money
        if (!/^\d+(\.\d{0,2})?$/.test(s)) return null;
        const [b, f = ''] = s.split('.');
        return Number(b) * 100 + Number((f + '00').slice(0, 2));
      },
      parseWhole: (s) => (/^\d+$/.test(s) ? Number(s) : null),
      keypad(T, dot) {
        const a = [];
        if (T.entry.length < KEY_LEN) {
          for (let d = 0; d <= 9; d++) a.push('k' + d);
          if (dot && !T.entry.includes('.')) a.push('kdot');
        }
        if (T.entry) a.push('kback', 'kclear', 'submit');
        return a;
      },
    };
    const keypad = (T, id) => {
      if (/^k\d$/.test(id)) T.entry += id[1];
      else if (id === 'kdot') T.entry += T.entry ? '.' : '0.';
      else if (id === 'kback') T.entry = T.entry.slice(0, -1);
      else if (id === 'kclear') T.entry = '';
      else return false;
      return true;
    };
    const rules = KK.makeDayRules(C, KK.mmStations, lib, { apply: keypad });
    // older helpers kept for the view and tests
    return Object.assign(rules, {
      totalOf: (T) => rules.stations.checkout.totalOf(T),
      changeOf: (T) => rules.stations.checkout.changeOf(T),
      fewest: lib.fewest,
      parseMoney: lib.parseMoney,
      splitWeight: lib.split,
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
