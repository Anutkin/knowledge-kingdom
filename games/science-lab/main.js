// Science Lab start-up: what the lab adds to the shared screen shell (platform/day-view.js):
// the task bubble, number dial, choice buttons, lists of places and the test machine.
// Each station draws itself in views/<kind>.js; words live in i18n/ and content/.
(() => {
  const KK = window.KK;
  const C = KK.content.scienceLab;

  function helpers(base) {
    const { h, btn, t, pick, submitRow, bubble, stepper } = base;
    const A = KK.answersView(base);
    const task = (title, ...more) => bubble(h('b', {}, title), more.map((x) => (x ? h('div', { class: 'task' }, x) : null)));
    const face = (o, extra) => h('span', { class: 'pic' }, h('span', { class: 'em', 'aria-hidden': 'true' }, o.emoji), h('small', {}, pick(o)), extra ? h('small', { class: 'extra' }, extra) : null);
    const bin = (o, sub) => ({ head: `${o.emoji || ''} ${pick(o)}`, sub, label: pick(o) });
    const panel = (title, ...kids) => h('div', { class: 'panel' }, title ? h('h4', {}, title) : null, ...kids);
    // T.val with its step buttons; div turns the whole-number value into the shown one
    const dial = (T, unit, div = 1) => stepper(null, T.steps.slice().sort((a, b) => b - a).map((s) => ['d-' + s, '−' + s / div]), T.steps.slice().sort((a, b) => a - b).map((s) => ['d+' + s, '+' + s / div]), `${KK.fmt.int(T.val / div)} ${unit}`, 'value');
    const choice = (T, id, label, cls = '') => btn('o:' + id, label, `tile ${cls}${T.pick === id ? ' on' : ''}`, { 'aria-pressed': String(T.pick === id) });
    // Places in a numbered list, then the cards. label(j) = text beside place j.
    const rows = (T, title, label, show) => [panel(title, h('ol', { class: 'strip labelled' }, T.put.map((c, j) => h('li', {}, h('span', { class: 'lab' }, label(j)), A.place(T, j, c === null ? '＋' : show(T.cards[c])))))), A.cards(T, show)];
    // The test machine of a lab job. draw(id or null) = picture; result(id) = words. Tested cards keep their result.
    function machine(T, title, draw, result) {
      const x = T.sel, seen = x && T.tested.includes(x);
      return h('div', { class: 'panel wide machine' }, h('div', { class: 'show' }, draw(seen ? x : null, x)),
        h('div', { class: 'side' }, h('h4', {}, title),
          h('p', { class: 'result', role: 'status' }, seen ? result(x) : x ? t(T.tests ? 'sl.ready' : 'sl.noTests') : t('sl.choose')),
          btn('test', t('sl.test', { n: T.tests }), 'warn')));
    }
    return Object.assign({ task, face, bin, panel, dial, choice, rows, machine, draw: KK.slDraw(base) }, A);
  }

  KK.startDayGame({
    game: 'scienceLab',
    prefix: 'sl',
    content: C,
    rules: KK.makeScienceLabRules(C),
    views: KK.slViews,
    helpers,
    avatar: (S, T, view) => (view.avatar ? view.avatar(S, T) : C.stations[T.kind].emoji),
    // After a job, one English science word to remember.
    praise(S, T, msg) {
      const list = C.stations[T.kind].words, [en, th] = list[S.i % list.length];
      return `${msg} · 🔤 ${en} = ${th}`;
    },
    key: (k) => ({ ArrowRight: 'm+', ArrowLeft: 'm-', t: 'test' }[k]),
  });
})();
