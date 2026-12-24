// What every playing screen shares (work day and exam): language, DOM helpers, buttons tied to legal rule actions,
// and the station views of a game. platform/day-view.js and platform/exam-view.js build their screens on it.
//   more = { rules? (instead of opts.rules), prefix? (own wording), submit: false when stations show no Check button, redraw() }
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.makeStage = function (opts, more) {
    const { game: GAME, content: C, rules: R } = opts;
    const t = more.prefix ? KK.i18n.scoped(more.prefix) : KK.i18n.t; // wording for this kind of screen first
    const fmt = KK.fmt;
    const params = new URLSearchParams(location.search);
    const settings = KK.progress.store.settings();
    KK.i18n.set(params.get('lang') || settings.lang);
    KK.sound.set(settings.sound);
    const en = () => KK.i18n.lang === 'en';
    const homeUrl = () => '../../index.html?zone=' + GAME + (en() ? '&lang=en' : '');
    const K = KK.createKernel(more.rules || R);
    const G = K.api;
    window.__GA__ = G; // Game-Anything contract: lets test agents and the verifier play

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
    const submitRow = (...extra) => h('div', { class: 'actions' }, ...extra, more.submit === false ? null : btn('submit', t('game.submit'), 'primary submit'));
    const bubble = (...kids) => h('div', { class: 'bubble' }, ...kids);
    const pick = (o) => (en() ? o.en : o.th); // a content record's name in the UI language
    const stepper = (label, minus, plus, value, readout) => h('div', { class: 'stepper' },
      label ? h('span', { class: 'step-label' }, label) : null,
      minus.map(([id, text]) => btn(id, text)),
      h('span', { class: 'count', 'data-ga-readout': readout || null }, value),
      plus.map(([id, text]) => btn(id, text)));

    const base = { h, svg, btn, act, legal, t, fmt, en, C, R, G, submitRow, pick, bubble, stepper, redraw: () => K.S && more.redraw() };
    const ctx = Object.assign(base, opts.helpers ? opts.helpers(base) : {});
    const views = {};
    for (const [kind, make] of Object.entries(opts.views)) views[kind] = make(ctx);

    function vars(S, T) {
      const v = views[T.kind].vars ? views[T.kind].vars(S, T) : {};
      if (S.fb && S.fb.vars) for (const [k, x] of Object.entries(S.fb.vars)) if (!(k in v)) v[k] = typeof x === 'number' ? fmt.int(x) : x;
      return v;
    }
    // The focused button before a redraw, for keyboard players (not after a tap: Enter must still submit).
    const focused = () => { const el = document.activeElement; return el && el.dataset.action && el.matches(':focus-visible') && el.dataset.action; };
    const refind = (app, id) => id && [...app.querySelectorAll('[data-action]')].find((b) => b.dataset.action === id && !b.disabled);
    return Object.assign(base, { K, params, homeUrl, views, vars, focused, refind });
  };
})(typeof window !== 'undefined' ? window : globalThis);
