// The screen shell every "work day" game shares: top bar, speech bubble, stations, feedback, end of day,
// keyboard, saving and resuming. It draws the rules state and turns taps and keys into rule actions.
// A game passes its content, rules, station views and a few optional hooks; see games/*/main.js.
//   opts = { game, content, rules, views, helpers?(base), avatar(S, T, view), prefix?, praise?, sound?, key? }
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.startDayGame = function (opts) {
    const { game: GAME, content: C, rules: R } = opts;
    const { t } = KK.i18n;
    const own = KK.i18n.scoped(opts.prefix); // the game's own wording for shared messages
    const fmt = KK.fmt;
    const store = KK.progress.store;

    const params = new URLSearchParams(location.search);
    const settings = store.settings();
    KK.i18n.set(params.get('lang') || settings.lang);
    KK.sound.set(settings.sound);
    const en = () => KK.i18n.lang === 'en';
    const homeUrl = () => '../../index.html?zone=' + GAME + (en() ? '&lang=en' : '');

    const K = KK.createKernel(R);
    const G = K.api;
    window.__GA__ = G; // Game-Anything contract: lets test agents and the verifier play

    let recorded = null; // summary of the finished day, recorded once
    const app = document.getElementById('app');

    // ---- tiny DOM helpers (text only, never HTML strings) --------------------------------------
    function fill(el, attrs, kids) {
      for (const [k, v] of Object.entries(attrs || {})) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'on') for (const [ev, f] of Object.entries(v)) el.addEventListener(ev, f);
        else el.setAttribute(k === 'className' ? 'class' : k, v === true ? '' : v);
      }
      for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
      return el;
    }
    const h = (tag, attrs, ...kids) => fill(document.createElement(tag), attrs, kids);
    const svg = (tag, attrs, ...kids) => fill(document.createElementNS('http://www.w3.org/2000/svg', tag), attrs, kids);
    const legal = () => new Set(G.legalActions().map((a) => a.id));
    function act(id) {
      const ok = G.step(id);
      if (!ok) return;
      const S = K.S;
      if (opts.sound && opts.sound(id)) { /* the game played its own sound */ }
      else if (S.fb && id === 'submit') (S.fb.kind === 'bad' ? KK.sound.bad : KK.sound.good)();
      else KK.sound.tap();
    }
    const btn = (id, label, cls = '', extra = {}) => {
      const L = legal();
      return h('button', Object.assign({ class: 'btn ' + cls, type: 'button', 'data-action': id, disabled: !L.has(id), on: { click: () => act(id) } }, extra), label);
    };
    const submitRow = (...extra) => h('div', { class: 'actions' }, ...extra, btn('submit', t('game.submit'), 'primary submit'));
    const bubble = (...kids) => h('div', { class: 'bubble' }, ...kids);
    const pick = (o) => (en() ? o.en : o.th); // a content record's name in the UI language
    const stepper = (label, minus, plus, value, readout) => h('div', { class: 'stepper' },
      label ? h('span', { class: 'step-label' }, label) : null,
      minus.map(([id, text]) => btn(id, text)),
      h('span', { class: 'count', 'data-ga-readout': readout || null }, value),
      plus.map(([id, text]) => btn(id, text)));

    const base = { h, svg, btn, act, legal, t, fmt, en, C, R, G, submitRow, pick, bubble, stepper, redraw: () => K.S && render() };
    const ctx = Object.assign(base, opts.helpers ? opts.helpers(base) : {});
    const views = {};
    for (const [kind, make] of Object.entries(opts.views)) views[kind] = make(ctx);

    function vars(S, T) {
      const v = views[T.kind].vars ? views[T.kind].vars(S, T) : {};
      if (S.fb && S.fb.vars) for (const [k, x] of Object.entries(S.fb.vars)) if (!(k in v)) v[k] = typeof x === 'number' ? fmt.int(x) : x;
      return v;
    }

    // ---- screens -------------------------------------------------------------------------------
    function render() {
      const S = K.S;
      const el = document.activeElement; // keep focus across redraws for keyboard players (not after a tap: Enter must still submit)
      const active = el && el.dataset.action && el.matches(':focus-visible') && el.dataset.action;
      app.replaceChildren();
      if (G.status() !== 'playing') return renderEnd(S);
      const T = S.tasks[S.i];
      const v = vars(S, T);
      const view = views[T.kind];
      app.append(renderTop(S, T));
      const stage = h('section', { class: 'stage', 'data-station': T.kind });
      stage.append(h('div', { class: 'panel customer wide' }, h('div', { class: 'avatar', 'aria-hidden': 'true' }, opts.avatar(S, T, view)), view.bubble(S, T, v)));
      stage.append(...view.panels(S, T, v));
      if (T.hinted) {
        const lines = view.hint(S, T, v);
        stage.append(h('div', { class: 'hintbox wide', role: 'note' }, lines.map((x, i) => h('p', {}, (i ? '' : '💡 ') + x))));
      }
      if (S.fb) stage.append(renderFeedback(S, T, v));
      app.append(stage);
      const focus = app.querySelector('[data-action="next"]');
      const again = active && [...app.querySelectorAll('[data-action]')].find((b) => b.dataset.action === active && !b.disabled);
      if (focus || again) (focus || again).focus({ preventScroll: !focus });
    }

    function renderTop(S, T) {
      const dots = h('div', { class: 'progress-dots', 'aria-label': t('game.task', { i: S.i + 1, n: S.tasks.length }) },
        S.tasks.map((x, i) => h('i', { class: i === S.i && S.phase === 'task' ? 'now' : x.stars === null ? '' : 's' + x.stars })));
      return h('header', { class: 'top' },
        h('a', { class: 'btn', href: homeUrl() }, t('game.home')),
        h('div', { class: 'station' }, t('station.' + T.kind)),
        dots,
        h('span', { class: 'chip' }, `⭐ ${S.stars}`),
        h('span', { class: 'chip' }, `+${S.xp} XP`),
        btn('hint', t('game.hint'), 'warn'));
    }

    function renderFeedback(S, T, v) {
      const fb = S.fb;
      const box = h('div', { class: `feedback wide ${fb.kind}`, role: 'status' });
      const view = views[T.kind];
      let msg = fb.kind === 'done' && view.done ? view.done(S, T, v) : t(fb.key, v);
      if (fb.kind === 'done' || fb.kind === 'reveal') {
        if (fb.kind === 'done' && opts.praise) msg = opts.praise(S, T, msg);
        if (fb.stars === 0) msg += ' · ' + t('stars.0');
        if (fb.stars !== undefined) box.append(h('span', { class: 'stars', 'aria-label': `${fb.stars} stars` }, '★'.repeat(fb.stars) + '☆'.repeat(3 - fb.stars)));
      }
      box.append(h('span', { class: 'msg' }, msg));
      if (S.phase === 'feedback') box.append(btn('next', t('game.next'), 'go'));
      return box;
    }

    function recordDay(S) {
      if (recorded) return recorded;
      const before = store.game(GAME);
      const r = KK.progress.applyDay(before, C, S, new Date().toISOString());
      store.saveGame(GAME, r.profile);
      store.clearRun(GAME);
      recorded = r;
      (S.outcome === 'won' ? KK.sound.win : KK.sound.bad)();
      return r;
    }

    function renderEnd(S) {
      const r = recordDay(S);
      const max = S.tasks.length * 3;
      const list = h('ul');
      if (r.levelAfter > r.levelBefore) list.append(h('li', {}, t('end.levelUp', { level: r.levelAfter, title: C.titles[KK.i18n.lang][r.levelAfter - 1] })));
      for (const id of r.newMissions) { const m = C.missions.find((x) => x.id === id); list.append(h('li', {}, t('end.mission', { name: pick(m) }))); }
      for (const id of r.newRewards) { const w = C.rewards[id]; list.append(h('li', {}, t('end.reward', { emoji: w.emoji, name: pick(w) }))); }
      const again = new URLSearchParams({ branch: S.branch, topic: S.topic }); if (en()) again.set('lang', 'en');
      const five = Math.round(5 * S.stars / max);
      app.append(h('section', { class: 'panel end' },
        h('div', { class: 'big', 'aria-hidden': 'true' }, S.outcome === 'won' ? '🎉' : '💪'),
        h('h1', {}, t('end.title')),
        h('p', { class: 'muted' }, t('topic.' + S.topic)),
        h('p', { class: 'stars' }, '★'.repeat(five) + '☆'.repeat(5 - five)),
        h('p', {}, t('end.stars', { stars: S.stars, max })),
        h('h2', {}, S.outcome === 'won' ? own('end.won') : t('end.lost', { need: S.passStars })),
        h('p', { class: 'chip' }, `+${r.xpGained} XP`),
        list.children.length ? list : null,
        h('div', { class: 'row', style: 'justify-content:center' },
          h('a', { class: 'btn go', href: '?' + again.toString(), 'data-action': 'again' }, t('end.again')),
          h('a', { class: 'btn', href: homeUrl() }, t('end.home')))));
    }

    // ---- keyboard ------------------------------------------------------------------------------
    document.addEventListener('keydown', (e) => {
      if (e.target && e.target.tagName === 'INPUT') return;
      const L = legal();
      const map = { Enter: L.has('next') ? 'next' : 'submit', h: 'hint' };
      const id = (opts.key && opts.key(e.key, K.S)) || map[e.key];
      if (e.key === 'Enter' && e.target && e.target.tagName === 'BUTTON' && !e.target.disabled && e.target.dataset.action !== 'submit') return; // let the focused button act
      if (id && L.has(id)) { e.preventDefault(); act(id); }
    });

    // ---- start ---------------------------------------------------------------------------------
    K.on(() => {
      if (G.status() === 'playing') store.saveRun(GAME, G.snapshot());
      render();
    });
    const saved = store.run(GAME);
    // A day saved by an older version (without `topic`) starts fresh instead of breaking.
    if (params.get('continue') === '1' && saved && saved.topic && saved.tasks.every((T) => R.stations[T.kind])) G.restore(saved);
    else {
      const branch = Number(params.get('branch')) || 1;
      const seed = Number(params.get('seed')) || (Date.now() % 2147483647);
      G.reset({ seed, branch, topic: params.get('topic') || 'mixed' });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
