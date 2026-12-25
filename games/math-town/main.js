// Math Town start-up: what Prathom 5 maths adds to the shared screen shell (platform/day-view.js):
// the job bubble, the number, fraction and + / − answer panels, and stacked fractions in sentences.
// Each station draws itself in views/<chapter>.js; sentences live in content/math-town/words.js.
(() => {
  const KK = window.KK;
  const C = KK.content.mathTown;

  function helpers(base) {
    const { h, btn, t, pick, submitRow, bubble, stepper } = base;
    const A = KK.answersView(base);
    // "1 3/4" with the fraction stacked
    const rich = (s) => String(s).split(/(\d+\/\d+)/).map((x) => (/^\d+\/\d+$/.test(x) ? h('span', { class: 'frac', role: 'img', 'aria-label': x }, x.split('/').map((n) => h('span', {}, n))) : x));
    const panel = (...kids) => h('div', { class: 'panel' }, kids.flat(2));
    const at = (T) => T.step || 'a';
    const HOW = (T) => (T.fr ? 'frac' : T.knobs ? 'knobs' : T.bins ? 'sort' : T.entries && T.step !== 'draw' ? 'num' : null);

    function keypad(dot) {
      return h('div', { class: 'keypad' }, ['7', '8', '9', '4', '5', '6', '1', '2', '3'].concat(dot ? ['.', '0', '⌫', null] : [null, '0', '⌫']).map((k) => {
        if (k === null) return btn('kclear', t('game.clear'), dot ? 'wide' : '');
        return btn(k === '.' ? 'kdot' : k === '⌫' ? 'kback' : 'k' + k, k, '', { 'aria-label': k === '⌫' ? t('mt.back') : k });
      }));
    }
    const unitOf = (T) => { const f = C.say[T.kind].unit; return f && f(T) ? pick(f(T)) : ''; };
    const num = (T) => panel(h('div', { class: 'register', 'data-ga-readout': 'entry' }, T.entries[at(T)] || '0', h('small', {}, unitOf(T))), keypad(T.dot), submitRow());
    function fraction(T) {
      const cell = (b) => btn('f' + b, T.fr[b] || '\u00a0', 'cellf' + (T.box === b && T.stars === null ? ' now' : ''), { 'aria-label': `${t('mt.box.' + b)} ${T.fr[b]}` });
      return panel(h('div', { class: 'register fracbox' }, cell('w'), h('span', { class: 'stack' }, cell('n'), h('i'), cell('d')), h('small', {}, unitOf(T))),
        h('p', { class: 'muted small' }, t('mt.fracHow')), keypad(false), submitRow());
    }
    function knobs(T, unit) {
      const say = C.say[T.kind], names = say.knobs ? say.knobs(T) : say.knob || {};
      const value = (k) => (T.kind === 'post' ? C.f.dec(k.val) : T.kind === 'tiles' ? k.val + '%' : k.id === 'deg' || k.id === 'x' ? k.val + '°' : k.val);
      const show = (s) => (T.kind === 'post' ? C.f.dec(s) : s);
      return panel(T.knobs.map((k) => { const st = k.steps.slice().sort((a, b) => a - b); return stepper(names[k.id] ? pick(names[k.id]) : null, st.slice().reverse().map((s) => [`${k.id}-${s}`, '−' + show(s)]), st.map((s) => [`${k.id}+${s}`, '+' + show(s)]), h('span', {}, value(k), unit ? h('small', {}, ' ' + unit) : null), k.id); }), submitRow());
    }
    const answer = (T, unit) => ({ frac: fraction, knobs, num }[HOW(T)] || (() => panel(submitRow())))(T, unit);

    // Everything a station needs except its picture. figure(T) = the picture; panels(S, T, v) when it has its own controls.
    const station = (kind, own) => {
      const say = C.say[kind];
      return Object.assign({
        vars: (S, T) => {
          const v = { work: pick(say.work(T, T.steps ? T.step : null)) };
          if (T.steps && (T.steps[0] !== T.step || T.exam)) v.prev = pick(say.work(T, T.exam ? T.step : T.steps[T.steps.indexOf(T.step) - 1]));
          if (S.fb && S.fb.vars && S.fb.vars.knob) { const names = say.knobs ? say.knobs(T) : say.knob || {}; v.knob = names[S.fb.vars.knob] ? pick(names[S.fb.vars.knob]) : t('mt.value'); }
          return v;
        },
        bubble(S, T) {
          const todo = say.todo && say.todo(T), how = own.how ? own.how(T) : HOW(T);
          return bubble(h('b', {}, rich(pick(say.ask(T)))), todo ? h('div', {}, pick(todo)) : null, how ? h('div', { class: 'muted' }, t('mt.do.' + how)) : null);
        },
        panels: (S, T) => { const f = own.figure && own.figure(T); return (f ? [panel(f)] : []).concat(answer(T, own.unit && own.unit(T))); },
        hint: (S, T) => say.hint(T).map((x) => pick(x)),
        done: (S, T, v) => t('done.mt', v),
      }, own);
    };
    return Object.assign({ rich, panel, station, answer, unitOf, draw: KK.mtDraw(base) }, A);
  }

  KK.startDayGame({
    game: 'mathTown',
    prefix: 'mt',
    content: C,
    rules: KK.makeMathTownRules(C),
    views: KK.mtViews,
    helpers,
    avatar: (S, T) => C.stations[T.kind].emoji,
    // After a job, one English maths word to remember.
    praise(S, T, msg) { const list = C.stations[T.kind].words, [en, th] = list[S.i % list.length]; return `${msg} · 🔤 ${en} = ${th}`; },
    key: (k, S) => {
      if (/^\d$/.test(k)) return 'k' + k;
      const T = S && S.tasks[S.i];
      if (k === '/' && T && T.fr) return 'fd';
      return { Backspace: 'kback', '.': 'kdot' }[k];
    },
  });
})();
