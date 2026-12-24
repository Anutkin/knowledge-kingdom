// Four-choice exam questions, for any subject. A game lists question makers in C.choices (content/<game>/choices.js):
//   C.choices[station](t, T, x) -> question, or null when this job does not suit a four-choice question
//     t = seeded dice, T = a job from that station, x = { C, lib, station, level, cfg }
//   question = { form, q, right, wrong, text?, ask?, fig?, why?, listen?, frac? }
//     form   name of the kind of question (a paper mixes forms)     q      the question, { th, en }
//     right  the right option     wrong  wrong options, best ones first; the first three that differ are used
//     text   English lines to read or hear     ask  a question in English about the text
//     fig    a job whose picture belongs to the question     why  { th, en } shown in the answer review
//     frac   draw 3/4 as a stacked fraction
//   option = text, or { th, en, v?, pic? }: v = its value (two options never share one), pic = drawn by the station's view
// Pure: no DOM, no Math.random, no clock.
(function (root) {
  const KK = (root.KK = root.KK || {});
  const L = (th, en) => ({ th, en });
  const option = (o) => (typeof o === 'object' ? o : L(String(o), String(o)));
  const names = (o) => (o.pic !== undefined ? ['pic ' + o.pic] : [o.th, o.en]);
  const same = (a, b) => (a.v !== undefined && b.v !== undefined && a.v === b.v) || names(a).some((x) => names(b).includes(x));

  KK.choice = {
    COUNT: 4,
    L,
    int: (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    // Number options: near misses in random order, topped up with neighbours. ok(n) = may be shown.
    numbers(t, right, near, show, { step = 1, ok = (n) => n > 0 } = {}) {
      const more = [1, -1, 2, -2, 3, -3, 4, 5].map((k) => right + k * step);
      const all = t.shuffle(near).concat(more).filter((n) => Number.isInteger(n) && ok(n));
      const o = (n) => Object.assign({}, option(show(n)), { v: n });
      return { right: o(right), wrong: all.map(o) };
    },
    // One thing that is `yes` among things that are not; ids come in random order.
    odd(t, ids, yes) {
      const good = ids.filter(yes);
      return good.length ? { right: t.pick(good), wrong: t.shuffle(ids.filter((x) => !yes(x))) } : null;
    },
    // Question -> the fields of an exam task, with the right answer in place `seat`; null when three wrong options are missing.
    build(Q, seat) {
      if (!Q) return null;
      const right = option(Q.right), wrong = [];
      for (const x of Q.wrong.map(option)) if (wrong.length < 3 && ![right, ...wrong].some((y) => same(x, y))) wrong.push(x);
      if (wrong.length < 3) return null;
      const options = wrong.slice();
      options.splice(seat, 0, right);
      return { form: Q.form, q: Q.q, text: Q.text || null, ask: Q.ask || null, fig: Q.fig || null, why: Q.why || null, listen: !!Q.listen, frac: !!Q.frac,
        options: options.map(({ v, ...o }) => o), want: seat, pick: null };
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
