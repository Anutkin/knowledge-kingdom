// Fair test: make set B differ from set A in one thing only, say what to measure, then read the result.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.fair = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const X = lib.fresh(t, day, 'fair', C.experiments, (x) => x.id);
      const vars = X.vars.slice(0, cfg.vars);
      const a = {}, b = {};
      vars.forEach((v) => { a[v.id] = t.int(0, 1); b[v.id] = t.int(0, 1); });
      if (this.fairTest({ a, b, test: X.test })) b[X.test] = a[X.test]; // never start solved
      return { step: 'set', x: C.experiments.indexOf(X), test: X.test, order: t.shuffle(vars.map((v) => v.id)), a, b, both: !!cfg.both, ask: cfg.ask,
        choices: t.shuffle(['right', 'not0', 'not1']), pick: null };
    },
    fairTest: (T) => Object.keys(T.a).every((v) => (T.a[v] !== T.b[v]) === (v === T.test)),
    // which set has the bigger measured value
    answer(T) { const r = C.experiments[T.x].result, a = r[T.a[T.test]], b = r[T.b[T.test]]; return a === b ? 'same' : a > b ? 'a' : 'b'; },
    actions(T) {
      if (T.step === 'set') return T.order.flatMap((v) => (T.both ? ['a:' + v] : []).concat('b:' + v)).concat('submit');
      return lib.one.actions(T, T.step === 'what' ? T.choices : ['a', 'b', 'same']);
    },
    apply(T, id) {
      if (T.step !== 'set') return lib.one.apply(T, id);
      const [s, v] = id.split(':');
      T[s][v] = 1 - T[s][v];
    },
    check(T) {
      if (T.step === 'set') {
        if (T.a[T.test] === T.b[T.test]) return { ok: false, key: 'bad.fair-same' };
        const n = Object.keys(T.a).filter((v) => v !== T.test && T.a[v] !== T.b[v]).length;
        return n ? { ok: false, key: 'bad.fair-many', vars: { n } } : { ok: true, step: T.ask ? 'what' : 'result', key: 'ok.fair' };
      }
      if (T.step === 'what') {
        if (T.pick !== 'right') return { ok: false, key: 'bad.fair-what' };
        T.pick = null;
        return { ok: true, step: 'result', key: 'ok.fair-what' };
      }
      return T.pick === this.answer(T) ? { ok: true } : { ok: false, key: 'bad.fair-result' };
    },
    reveal(T) {
      if (T.step === 'set') {
        Object.keys(T.a).forEach((v) => { T.b[v] = v === T.test ? 1 - T.a[v] : T.a[v]; });
        return { key: 'reveal.fair-set', step: T.ask ? 'what' : 'result' };
      }
      if (T.step === 'what') { T.pick = null; return { key: 'reveal.fair-what', step: 'result', shown: { pick: 'right' } }; } // shown = the answer itself, for exam review
      T.pick = this.answer(T);
      return { key: 'reveal.fair' };
    },
    solve(T) {
      const out = [];
      let ans = this.answer(T);
      if (T.step === 'set') {
        Object.keys(T.a).forEach((v) => { if ((T.a[v] !== T.b[v]) !== (v === T.test)) out.push('b:' + v); });
        out.push('submit');
        ans = this.answer({ x: T.x, test: T.test, a: T.a, b: { [T.test]: 1 - T.a[T.test] } });
      }
      if (T.step === 'what' || (T.step === 'set' && T.ask)) out.push('o:right', 'submit');
      return out.concat('o:' + ans, 'submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
