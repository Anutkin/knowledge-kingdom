// Knowledge Kingdom game kernel.
// Turns a pure rules object { init, actions, apply, status, progress } into an API that a view,
// a test script or an AI play-tester can drive the same way. It follows the Game-Anything
// browser contract (window.__GA__: reset / state / legalActions / step / status / progress /
// snapshot / restore), so the Game-Anything verifier and agent tools can play the games too.
// The random generator lives inside the state, so a seed always replays the same day.
(function (root) {
  function createKernel(rules) {
    let S = null;
    const listeners = [];
    const clone = (x) => JSON.parse(JSON.stringify(x));

    function rand() {
      S._rng = (S._rng + 0x6d2b79f5) >>> 0;
      let t = S._rng;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    const tools = {
      rand,
      int: (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1)),
      pick: (arr) => arr[Math.floor(rand() * arr.length)],
      chance: (p) => rand() < p,
      shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    };
    const emit = (ev, a) => listeners.forEach((f) => f(ev, a));

    function reset(options = {}) {
      const o = typeof options === 'number' ? { seed: options } : options;
      const seed = (o.seed >>> 0) || 1;
      S = { _rng: Math.imul(seed, 2654435761) >>> 0, seed, turn: 0 };
      Object.assign(S, rules.init(o, tools));
      emit('reset', o);
    }
    const status = () => rules.status(S);
    const legalActions = () => (status() === 'playing' ? rules.actions(S) : []);
    function step(a) {
      const id = typeof a === 'string' ? a : a && a.id;
      const act = legalActions().find((x) => x.id === id);
      if (!act) return false;
      rules.apply(S, act, tools);
      S.turn += 1;
      emit('step', act);
      return true;
    }
    const api = {
      version: 1,
      reset,
      state: () => clone(S),
      status,
      legalActions: () => clone(legalActions()),
      step,
      progress: () => Math.max(0, Math.min(1, rules.progress(S))),
      snapshot: () => clone(S),
      restore: (snap) => { S = clone(snap); emit('restore'); },
      phase: () => (rules.phase ? String(rules.phase(S)) : 'all'),
    };
    return { on: (f) => listeners.push(f), get S() { return S; }, api };
  }
  root.KK = root.KK || {};
  root.KK.createKernel = createKernel;
})(typeof window !== 'undefined' ? window : globalThis);
