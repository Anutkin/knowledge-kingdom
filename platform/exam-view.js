// The exam screens every game shares: start page with the rules, the paper with a timer, the result and the answer review.
// Opened with ?exam=<paper id>&style=<hands|choice> on a game's page; ?review=1 opens the last finished paper. Takes the same opts as KK.startDayGame.
// The deadline is a clock time, so the timer keeps running when the page is closed or refreshed.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.startExamGame = function (opts) {
    const { game: GAME, content: C } = opts;
    const X = C.exam;
    const store = KK.progress.store;
    const SLOT = GAME + '.exam'; // saved apart from an unfinished work day
    const R = KK.exam.makeExamRules(C, opts.rules);
    const { K, G, t, params, h, act, btn, bubble, pick, legal, en, homeUrl, views, vars, focused, refind, speech } = KK.makeStage(opts, { rules: R, prefix: 'exam', submit: false, redraw: () => render() });
    const app = document.getElementById('app');
    const paperName = (P) => (P.kind === 'mock' ? t('exam.paper.' + P.id) : t('exam.testOf', { topic: t('topic.' + P.topic) }));
    const subject = `${t('exam.subject.' + GAME)} ${en() ? KK.curriculum[X.curriculum].grade.replace('ป.', 'P') : KK.curriculum[X.curriculum].grade}`;
    const button = (label, click, cls = '', extra = {}) => h('button', Object.assign({ class: 'btn ' + cls, type: 'button', on: { click } }, extra), label);

    let P = KK.exam.paper(C, params.get('exam'));
    let run = store.run(SLOT); // { S, startedAt, endsAt, usedSec? }
    if (run && !(run.S && run.S.tasks.every((T) => R.stations[T.kind]))) run = null; // saved by another version
    // Style of the paper: the link, else what this student chose last time.
    let style = KK.exam.STYLES.find((x) => x === (params.get('style') || store.settings().examStyle)) || KK.exam.STYLES[0];
    const styleName = (x) => t('exam.style.' + x);
    let confirming = false;
    let look = null; // answer review: { i, right }
    let result = null; // what this exam added to the profile

    const open = () => run && run.S.phase !== 'done';
    const left = () => (run.endsAt ? Math.max(0, Math.ceil((run.endsAt - Date.now()) / 1000)) : null);
    const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

    // ---- start page ------------------------------------------------------------------------------
    function renderIntro() {
      const other = open() ? KK.exam.paper(C, run.S.exam) : null;
      const rule = (emoji, text) => h('li', {}, `${emoji} ${text}`);
      app.replaceChildren(h('section', { class: 'panel end exam-intro' },
        h('div', { class: 'big', 'aria-hidden': 'true' }, '📝'),
        h('p', { class: 'muted' }, subject),
        h('h1', {}, paperName(P)),
        h('p', { class: 'row', style: 'justify-content:center' }, h('span', { class: 'chip' }, t('exam.questions', { n: P.n })), h('span', { class: 'chip' }, P.minutes ? t('exam.minutes', { m: P.minutes }) : t('exam.noTimer'))),
        h('h3', {}, t('exam.style')),
        h('div', { class: 'styles', role: 'group', 'aria-label': t('exam.style') }, KK.exam.STYLES.map((x) => button([h('b', {}, styleName(x)), h('span', { class: 'small' }, t(`exam.style.${x}.about`))],
          () => { style = x; store.setSettings({ examStyle: x }); renderIntro(); }, 'style' + (x === style ? ' on' : ''), { 'aria-pressed': String(x === style), 'data-action': 'style-' + x }))),
        h('ul', {},
          P.minutes ? rule('⏱️', t('exam.rule.time')) : null,
          rule('🚫', t('exam.rule.hints')), rule('🔁', t('exam.rule.change')), rule('✅', t('exam.rule.answers')),
          P.minutes ? rule('🚪', t('exam.rule.leave')) : null),
        other ? h('p', { class: 'feedback bad' }, t('exam.unfinished', { name: paperName(other) })) : null,
        h('div', { class: 'row', style: 'justify-content:center' },
          button(t('exam.start'), start, 'go', { 'data-action': 'exam-start' }),
          h('a', { class: 'btn', href: homeUrl() }, t('end.home')))));
    }
    function start() {
      const now = Date.now();
      run = { S: null, startedAt: now, endsAt: P.minutes ? now + P.minutes * 60000 : null };
      G.reset({ seed: Number(params.get('seed')) || (now % 2147483647), exam: P.id, style });
      root.scrollTo(0, 0);
    }

    // ---- the paper -------------------------------------------------------------------------------
    // A question with four options. Its picture, if any, comes from the station's own view: figure(T), or else the first panel.
    function choiceQuestion(S, T, note) {
      const marked = S.phase === 'done', view = views[T.kind], F = T.fig;
      const own = F && Object.assign({}, S, { tasks: S.tasks.map((x, j) => (j === S.i ? F : x)) });
      const words = (s) => (T.frac ? s.split(/(\d+\/\d+)/).map((x) => (/^\d+\/\d+$/.test(x) ? h('span', { class: 'frac', role: 'img', 'aria-label': x }, x.split('/').map((n) => h('span', {}, n))) : x)) : s);
      const ask = T.ask ? h('div', { class: 'ask', lang: 'en' }, T.ask) : null;
      const letters = t('exam.letters');
      const cls = (j) => (!marked ? (T.pick === j ? ' on' : '') : j === T.want ? ' right' : j === T.pick ? ' no' : '');
      const long = T.options.some((o) => o.pic === undefined && pick(o).length > 22);
      return h('section', { class: 'stage choice', 'data-station': T.kind },
        note ? note() : null,
        h('div', { class: 'panel wide qtext' }, T.text && speech ? [speech(T, [pick(T.q), ask], T.text)] : bubble(h('b', {}, words(pick(T.q))), ask)),
        F ? (view.figure ? h('div', { class: 'panel meter fig' }, view.figure(F)) : view.panels(own, F, view.vars ? view.vars(own, F) : {})[0]) : null,
        h('div', { class: 'panel wide opts' + (long ? ' long' : ''), role: 'group', 'aria-label': t('exam.options') }, T.options.map((o, j) => btn('o:' + j,
          [h('b', { class: 'letter' }, letters[j]), o.pic === undefined ? h('span', {}, words(pick(o))) : view.option(o, pick(o)), marked && (j === T.want || j === T.pick) ? h('span', { class: 'mark' }, j === T.want ? '✓' : '✗') : null],
          'opt' + cls(j), { 'aria-pressed': String(T.pick === j) }))));
    }
    function question(S, T, note) {
      if (T.options) return choiceQuestion(S, T, note);
      const v = vars(S, T);
      const view = views[T.kind];
      return h('section', { class: 'stage', 'data-station': T.kind },
        note ? note(v) : null,
        h('div', { class: 'panel customer wide' }, h('div', { class: 'avatar', 'aria-hidden': 'true' }, opts.avatar(S, T, view)), view.bubble(S, T, v)),
        view.panels(S, T, v));
    }
    function timer() {
      const s = left();
      return s === null ? null : h('span', { class: 'chip timer' + (s <= 60 ? ' last' : s <= 300 ? ' soon' : ''), role: 'timer', 'aria-live': 'off', 'aria-label': t('exam.timeLeft') }, '⏱️ ' + clock(s));
    }
    function go(j) { confirming = false; act('go:' + j); root.scrollTo(0, 0); }
    function renderPaper(S) {
      const T = S.tasks[S.i], n = S.tasks.length;
      const done = S.tasks.filter(R.answered).length;
      const last = S.i === n - 1;
      const ask = () => { confirming = true; render(); };
      app.append(
        h('header', { class: 'top examtop' },
          h('a', { class: 'btn', href: homeUrl() }, t('game.home')),
          h('div', { class: 'station' }, t('exam.at', { i: S.i + 1, n }), h('small', {}, t('topic.' + T.topic))),
          timer()),
        question(S, T),
        h('nav', { class: 'panel examnav', 'aria-label': t('exam.list') },
          h('div', { class: 'row steps' },
            button(t('exam.prev'), () => go(S.i - 1), '', { disabled: S.i === 0, 'data-action': 'exam-prev' }),
            last ? button(t('exam.handin'), ask, 'go', { 'data-action': 'exam-ask' }) : button(t('exam.next'), () => go(S.i + 1), 'primary', { 'data-action': 'exam-next' })),
          confirming ? h('div', { class: 'feedback wide bad', role: 'alert' },
            h('span', { class: 'msg' }, done < n ? t('exam.confirmLeft', { n: n - done }) : t('exam.confirm')),
            button(t('exam.yes'), () => act('handin'), 'go', { 'data-action': 'handin' }),
            button(t('exam.no'), () => { confirming = false; render(); }, '', { 'data-action': 'exam-no' })) : null,
          h('div', { class: 'qlist' }, S.tasks.map((x, j) => {
            const a = R.answered(x);
            return button(String(j + 1), () => go(j), 'q' + (a ? ' did' : '') + (j === S.i ? ' now' : ''), { 'aria-label': t(a ? 'exam.qDone' : 'exam.qOpen', { i: j + 1 }), 'aria-current': j === S.i ? 'step' : null, 'data-action': 'q' + j });
          })),
          h('div', { class: 'row steps' }, h('span', { class: 'muted small' }, t('exam.done', { done, n })),
            last ? null : button(t('exam.handin'), ask, '', { 'data-action': 'exam-ask' }))));
    }

    // ---- result and review -----------------------------------------------------------------------
    function practiceUrl(topic) {
      const lv = KK.progress.levelOf(store.game(GAME).xp, C.levels).level;
      const branch = [3, 2, 1].find((b) => lv >= C.branches[b].unlockLevel);
      const q = new URLSearchParams({ branch, topic }); if (en()) q.set('lang', 'en');
      return '?' + q.toString();
    }
    function renderResult(S) {
      const n = S.tasks.length, pct = Math.round(100 * S.score / n);
      const groups = KK.exam.breakdown(C, S);
      const weak = groups.filter((g) => g.weak);
      const again = new URLSearchParams({ exam: S.exam, style: S.style || 'hands' }); if (en()) again.set('lang', 'en');
      const name = (g) => (S.kind === 'mock' ? t('topic.' + g.id) : `${C.stations[g.id].emoji} ${t('skill.' + g.id)}`);
      const row = (g) => h('li', { class: g.weak ? 'weak' : '' },
        h('div', {}, h('div', {}, name(g)), h('div', { class: 'meter' }, h('i', { style: `width:${100 * g.right / g.total}%` }))),
        h('b', {}, `${g.right}/${g.total}`),
        g.weak && S.kind === 'mock' ? h('a', { class: 'btn primary', href: practiceUrl(g.topic), 'data-action': 'practice' }, t('exam.practise')) : null);
      app.append(h('section', { class: 'panel end exam-result' },
        h('h1', {}, t('exam.result')),
        h('p', { class: 'muted' }, `${subject} · ${paperName(P)} · ${styleName(S.style || 'hands')}`),
        S.timeUp ? h('p', { class: 'chip' }, '⏱️ ' + t('exam.timeUp')) : null,
        h('div', { class: 'score', 'data-ga-readout': 'score' }, String(S.score), h('small', {}, '/' + n)),
        h('p', { class: 'row', style: 'justify-content:center' }, h('span', { class: 'chip' }, pct + '%'), h('span', { class: 'chip' }, t('exam.used', { time: clock(run.usedSec) })), result && result.xpGained ? h('span', { class: 'chip' }, `+${result.xpGained} XP`) : null),
        h('h2', {}, t(pct >= 80 ? 'exam.great' : S.outcome === 'won' ? 'exam.pass' : 'exam.tryMore')),
        result && result.levelAfter > result.levelBefore ? h('p', {}, t('end.levelUp', { level: result.levelAfter, title: C.titles[KK.i18n.lang][result.levelAfter - 1] })) : null,
        h('h3', {}, weak.length ? t('exam.weak') : t('exam.noWeak')),
        h('ul', { class: 'marks' }, groups.map(row)),
        S.kind === 'test' && weak.length ? h('p', {}, h('a', { class: 'btn primary', href: practiceUrl(P.topic), 'data-action': 'practice' }, t('exam.practise'))) : null,
        h('h3', {}, t('exam.review')),
        h('p', { class: 'muted small' }, t('exam.reviewHow')),
        h('div', { class: 'qlist' }, S.tasks.map((T, j) => button(`${j + 1} ${T.ok ? '✓' : T.answered ? '✗' : '–'}`, () => { look = { i: j, right: false }; render(); root.scrollTo(0, 0); }, 'q ' + (T.ok ? 'ok' : 'no'),
          { 'data-action': 'look' + j, 'aria-label': t(T.ok ? 'exam.qRight' : T.answered ? 'exam.qWrong' : 'exam.qBlank', { i: j + 1 }) }))),
        h('div', { class: 'row', style: 'justify-content:center;margin-top:16px' },
          h('a', { class: 'btn go', href: '?' + again.toString(), 'data-action': 'again' }, t('exam.again')),
          h('a', { class: 'btn', href: homeUrl() }, t('end.home')))));
    }
    function renderReview(S) {
      const mine = S.tasks[look.i], n = S.tasks.length;
      const sol = R.solution(mine);
      const T = look.right ? sol.T : mine;
      const shown = Object.assign({}, S, { i: look.i, tasks: S.tasks.map((x, j) => (j === look.i ? T : x)) });
      const to = (patch) => () => { Object.assign(look, patch); render(); };
      const turn = (j) => () => { look = { i: j, right: false }; render(); root.scrollTo(0, 0); };
      const tab = (right, label) => button(label, to({ right }), look.right === right ? 'primary' : '', { 'aria-pressed': String(look.right === right), 'data-action': right ? 'show-right' : 'show-mine' });
      app.append(
        h('header', { class: 'top examtop' },
          button(t('exam.back'), () => { look = null; render(); }, '', { 'data-action': 'exam-back' }),
          h('div', { class: 'station' }, t('exam.at', { i: look.i + 1, n }), h('small', {}, t('topic.' + mine.topic))),
          h('span', { class: 'chip' }, mine.ok ? '✓ ' + t('exam.right') : mine.answered ? '✗ ' + t('exam.wrong') : '– ' + t('exam.blank'))),
        ...(mine.options ? [] : [h('div', { class: 'row tabs' }, tab(false, t('exam.mine')), tab(true, t('exam.answer')))]),
        h('div', { class: 'reviewing' }, question(shown, T, (v) => (mine.options ? (T.why ? h('div', { class: 'feedback reveal wide', role: 'status' }, h('span', { class: 'msg' }, '💡 ' + pick(T.why))) : null) : look.right ? h('div', { class: 'feedback reveal wide', role: 'status' }, h('span', { class: 'msg' }, t(sol.key, v))) : null))),
        h('nav', { class: 'panel examnav' }, h('div', { class: 'row steps' },
          button(t('exam.prev'), turn(look.i - 1), '', { disabled: look.i === 0, 'data-action': 'exam-prev' }),
          button(t('exam.next'), turn(look.i + 1), 'primary', { disabled: look.i === n - 1, 'data-action': 'exam-next' }))));
    }

    function render() {
      const S = K.S;
      if (!S) return renderIntro();
      const active = focused();
      app.replaceChildren();
      if (S.phase !== 'done') renderPaper(S); else if (look) renderReview(S); else renderResult(S);
      const again = refind(app, active);
      if (again) again.focus({ preventScroll: true });
    }

    // ---- time, saving, keyboard --------------------------------------------------------------------
    function finish(S) {
      const now = Math.min(Date.now(), run.endsAt || Infinity);
      run.usedSec = Math.max(0, Math.round((now - run.startedAt) / 1000));
      const r = KK.progress.applyExam(store.game(GAME), C, S, { when: new Date().toISOString(), usedSec: run.usedSec, topics: KK.exam.breakdown(C, S) });
      store.saveGame(GAME, r.profile);
      result = r;
      (S.outcome === 'won' ? KK.sound.win : KK.sound.good)();
      const q = new URLSearchParams(location.search); q.set('exam', S.exam); q.set('review', '1');
      try { history.replaceState(null, '', '?' + q.toString()); } catch (e) { /* a refresh then shows the start page */ }
      root.scrollTo(0, 0);
    }
    K.on((ev, a) => {
      if (ev !== 'restore') {
        if (a && (a.id === 'handin' || a.id === 'timeup')) finish(K.S);
        run.S = G.snapshot();
        store.saveRun(SLOT, run);
      }
      render();
    });
    root.setInterval(() => {
      if (!K.S || K.S.phase === 'done' || !run.endsAt) return;
      if (left() <= 0) return void G.step('timeup');
      const old = app.querySelector('.timer'), next = timer();
      if (old && old.textContent !== next.textContent) old.replaceWith(next);
    }, 250);
    document.addEventListener('keydown', (e) => {
      if (!K.S || K.S.phase === 'done' || confirming) return;
      if (e.target && (e.target.tagName === 'INPUT' || (e.key === 'Enter' && /^(BUTTON|A)$/.test(e.target.tagName) && e.target.matches(':focus-visible')))) return;
      if (e.key === 'Enter') { if (K.S.i < K.S.tasks.length - 1) { e.preventDefault(); go(K.S.i + 1); } return; }
      const T = K.S.tasks[K.S.i];
      const id = T.options ? 'o:' + (Number(e.key) - 1) : opts.key && opts.key(e.key, K.S);
      if (id && legal().has(id)) { e.preventDefault(); act(id); }
    });

    // Continue an open paper, show the last result, or start at the rules page.
    if (run && run.S.exam === P.id && (open() || params.get('review') === '1')) {
      G.restore(run.S);
      if (open() && run.endsAt && left() <= 0) G.step('timeup');
    } else render();
  };
})(typeof window !== 'undefined' ? window : globalThis);
