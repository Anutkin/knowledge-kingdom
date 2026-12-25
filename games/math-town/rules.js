// Math Town rules (Prathom 5). Pure: no DOM, no Math.random, no clock. Reads content from KK.content.mathTown.
// The day itself (queue, hints, tries, stars) is platform/day.js; stations live in stations/<chapter>.js.
// This file adds the ways of answering that several stations share. A job uses the one whose fields it has:
//   T.entries  type a number (kept in thousandths, so every check is exact)   T.want = { step: value }
//   T.fr       type a fraction or mixed number, any equal value is right      T.goal = [n, d]
//   T.knobs    set one or more numbers with + and - buttons
//   T.bins     sort cards into groups (platform/answers.js)
// A job with several steps lists them in T.steps; T.step is the current one.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.mtStations = KK.mtStations || {};

  KK.makeMathTownRules = function (C) {
    const A = KK.answers;
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const lcm = (a, b) => (a / gcd(a, b)) * b;
    const low = ([n, d]) => { const g = gcd(n, d); return [n / g, d / g]; };
    const at = (T) => T.step || 'a';

    const num = {
      start: (want, extra) => Object.assign({ want, entries: Object.fromEntries(Object.keys(want).map((k) => [k, ''])), dot: true }, extra),
      parse(s) { // "2.35" -> 2350
        const m = /^(\d+)(?:\.(\d{0,3}))?$/.exec(s);
        return m ? Number(m[1]) * 1000 + Number(((m[2] || '') + '000').slice(0, 3)) : null;
      },
      keys: (v) => [...String(v / 1000)].map((c) => (c === '.' ? 'kdot' : 'k' + c)),
      actions(T) {
        const s = T.entries[at(T)], a = [];
        if (s.length < 9 && !/\.\d{3}$/.test(s)) {
          for (let d = 0; d <= 9; d++) a.push('k' + d);
          if (T.dot && !s.includes('.')) a.push('kdot');
        }
        if (s) a.push('kback', 'kclear', 'submit');
        return a;
      },
      check(T) {
        const v = num.parse(T.entries[at(T)]), want = T.want[at(T)];
        return v === want ? { ok: true } : { ok: false, key: v > want ? 'bad.mt-high' : 'bad.mt-low' };
      },
      reveal(T) { T.entries[at(T)] = String(T.want[at(T)] / 1000); },
      solve: (T) => (T.entries[at(T)] ? ['kclear'] : []).concat(num.keys(T.want[at(T)]), 'submit'),
    };

    const frac = {
      start: (goal, extra) => Object.assign({ goal: low(goal), fr: { w: '', n: '', d: '' }, box: 'n' }, extra),
      value({ w, n, d }) { return n && d && Number(d) ? [Number(w || 0) * Number(d) + Number(n), Number(d)] : w && !n && !d ? [Number(w), 1] : null; },
      parts([n, d]) { const w = Math.floor(n / d), r = n % d; return { w: w ? String(w) : '', n: r ? String(r) : '', d: r ? String(d) : '' }; },
      actions(T) {
        const a = ['w', 'n', 'd'].filter((b) => b !== T.box).map((b) => 'f' + b);
        if (T.fr[T.box].length < 3) for (let d = 0; d <= 9; d++) a.push('k' + d);
        if (T.fr[T.box]) a.push('kback', 'kclear');
        if (T.fr.w || T.fr.n || T.fr.d) a.push('submit');
        return a;
      },
      check(T) {
        const v = frac.value(T.fr);
        if (!v) return { ok: false, key: 'bad.mt-frac' };
        const diff = v[0] * T.goal[1] - T.goal[0] * v[1];
        return diff === 0 ? { ok: true } : { ok: false, key: diff > 0 ? 'bad.mt-high' : 'bad.mt-low' };
      },
      reveal(T) { T.fr = frac.parts(T.goal); },
      solve(T) {
        const p = frac.parts(T.goal), out = [];
        let box = T.box;
        for (const b of ['w', 'n', 'd']) {
          if (!p[b] && !T.fr[b]) continue;
          if (box !== b) { out.push('f' + b); box = b; }
          if (T.fr[b]) out.push('kclear');
          for (const c of p[b]) out.push('k' + c);
        }
        return out.concat('submit');
      },
    };

    const knobs = {
      // list of [id, start, want, lo, hi, steps]; a start equal to the answer is moved, so there is always something to do
      start: (list, extra) => Object.assign({ knobs: list.map(([id, val, want, lo, hi, steps]) => {
        const s = Math.min(...steps);
        return { id, val: val !== want ? val : val + s <= hi ? val + s : val - s, want, lo, hi, steps };
      }) }, extra),
      get: (T, id) => T.knobs.find((k) => k.id === id).val,
      actions: (T) => T.knobs.flatMap((k) => k.steps.flatMap((s) => [k.val + s <= k.hi ? `${k.id}+${s}` : null, k.val - s >= k.lo ? `${k.id}-${s}` : null]).filter(Boolean)).concat('submit'),
      apply(T, id) {
        const m = /^([a-z]+)([+-])(\d+)$/.exec(id);
        if (m) T.knobs.find((k) => k.id === m[1]).val += (m[2] === '+' ? 1 : -1) * Number(m[3]);
      },
      check(T) {
        const k = T.knobs.find((x) => x.val !== x.want);
        return k ? { ok: false, key: k.val > k.want ? 'bad.mt-knob-high' : 'bad.mt-knob-low', vars: { knob: k.id } } : { ok: true };
      },
      reveal(T) { T.knobs.forEach((k) => { k.val = k.want; }); },
      solve(T) {
        const out = [];
        for (const k of T.knobs) {
          let d = k.want - k.val;
          for (const s of k.steps.slice().sort((a, b) => b - a)) while (Math.abs(d) >= s) { out.push(`${k.id}${d > 0 ? '+' : '-'}${s}`); d -= Math.sign(d) * s; }
        }
        return out.concat('submit');
      },
    };

    const lib = Object.assign({}, A, { C, gcd, lcm, low, at, num, frac, knobs });
    const way = (T) => (T.fr ? frac : T.knobs ? knobs : T.entries ? num : A.sort);
    // What a station leaves out is filled in from the job's way of answering.
    const shared = {
      actions: (T) => way(T).actions(T),
      apply: (T, id) => { const w = way(T); if (w.apply) w.apply(T, id); },
      check: (T) => way(T).check(T),
      reveal: (T) => { way(T).reveal(T); },
      solve: (T) => way(T).solve(T),
    };
    const makers = {};
    for (const [kind, make] of Object.entries(KK.mtStations)) makers[kind] = () => {
      const st = Object.assign({}, shared, make(C, lib));
      const { check, reveal } = st;
      const next = (T) => (T.steps && T.step !== T.steps[T.steps.length - 1] ? T.steps[T.steps.indexOf(T.step) + 1] : null);
      st.check = (T) => { const r = check(T); return r.ok && next(T) ? { ok: true, step: next(T), key: 'ok.mt' } : r; };
      st.reveal = (T) => { reveal(T); return next(T) ? { step: next(T), key: 'reveal.mt-step' } : { key: 'reveal.mt' }; };
      return st;
    };
    // The keypad types into the number or fraction box in use.
    const keypad = (T, id) => {
      const o = T.fr || T.entries, k = T.fr ? T.box : at(T);
      if (!o) return false;
      if (/^k\d$/.test(id)) o[k] = (o[k] === '0' ? '' : o[k]) + id[1];
      else if (id === 'kdot') o[k] += o[k] ? '.' : '0.';
      else if (id === 'kback') o[k] = o[k].slice(0, -1);
      else if (id === 'kclear') o[k] = '';
      else if (/^f[wnd]$/.test(id)) T.box = id[1];
      else return false;
      return true;
    };
    return KK.makeDayRules(C, makers, lib, { apply: keypad });
  };
})(typeof window !== 'undefined' ? window : globalThis);
