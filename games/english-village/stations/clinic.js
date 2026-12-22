// Clinic: tick what is wrong with the patient, then fill in the doctor's should / shouldn't card.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.clinic = (C, lib) => ({
    gen(t, cfg, B) {
      const list = t.shuffle(Object.keys(C.symptoms));
      const sick = list.slice(0, cfg.symptoms);
      const from = (key) => [...new Set(sick.flatMap((s) => C.symptoms[s][key]))];
      const yes = lib.some(t, from('yes'), cfg.yes), no = lib.some(t, from('no'), cfg.no);
      const rest = Object.keys(C.advice).filter((a) => !yes.includes(a) && !no.includes(a));
      const advice = t.shuffle(yes.concat(no, lib.some(t, rest, cfg.advice - yes.length - no.length)));
      const en = (a) => C.advice[a].en;
      const patient = `I don't feel well. I have ${C.say.list(sick.map((s) => C.symptoms[s].en))}.`;
      const doctor = [`You should ${C.say.list(yes.map(en))}.`, `You shouldn't ${no.map(en).join(' or ')}.`];
      return Object.assign({ step: 'symptom', symptoms: t.shuffle(list), sick, ticks: [], advice, yes, no, card: {}, doctor },
        lib.text(t, B, [patient], sick.map((s) => [C.symptoms[s].en, C.symptoms[s].th])),
        { gloss2: [['You should ...', 'คุณควร ...'], ["You shouldn't ...", 'คุณไม่ควร ...']].concat(yes.concat(no).map((a) => [en(a), C.advice[a].th])) });
    },
    actions(T) {
      if (T.step === 'symptom') return T.symptoms.map((s) => 's:' + s).concat(T.ticks.length ? ['submit'] : []);
      return T.advice.flatMap((a) => ['y:' + a, 'n:' + a]).concat(Object.keys(T.card).length ? ['submit'] : []);
    },
    apply(T, id) {
      const [k, v] = id.split(':');
      if (k === 's') lib.picks.toggle(T.ticks, v);
      else if (T.card[v] === k) delete T.card[v];
      else T.card[v] = k;
    },
    marks: (T) => T.yes.map((a) => a + ':y').concat(T.no.map((a) => a + ':n')),
    check(T) {
      if (T.step === 'symptom') {
        const r = lib.picks.check(T.ticks, T.sick, 'symptom');
        return r.ok ? { ok: true, step: 'advice', key: 'ok.symptom' } : r;
      }
      return lib.picks.check(Object.keys(T.card).map((a) => a + ':' + T.card[a]), this.marks(T), 'advice');
    },
    reveal(T) {
      if (T.step === 'symptom') { T.ticks = T.sick.slice(); return { key: 'reveal.symptom', step: 'advice' }; }
      T.card = {};
      T.yes.forEach((a) => { T.card[a] = 'y'; });
      T.no.forEach((a) => { T.card[a] = 'n'; });
      return { key: 'reveal.clinic' };
    },
    solve(T) {
      const out = [];
      if (T.step === 'symptom') out.push(...lib.picks.diff(T.ticks, T.sick).map((s) => 's:' + s), 'submit');
      const want = {};
      this.marks(T).forEach((m) => { const [a, v] = m.split(':'); want[a] = v; });
      for (const a of T.advice) { if (T.card[a] === want[a]) continue; out.push(want[a] ? `${want[a]}:${a}` : `${T.card[a]}:${a}`); }
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
