// Short synthesized sounds (no audio files, works offline). Respects the sound setting.
(function (root) {
  const KK = (root.KK = root.KK || {});
  let ctx = null;
  let on = true;
  function tone(freq, dur, type = 'sine', when = 0, vol = 0.12) {
    if (!on) return;
    try {
      ctx = ctx || new (root.AudioContext || root.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq;
      const t0 = ctx.currentTime + when;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* audio not available */ }
  }
  const voice = () => { try { const all = root.speechSynthesis.getVoices(); return all.find((v) => /^en[-_]US/i.test(v.lang)) || all.find((v) => /^en/i.test(v.lang)); } catch (e) { return null; } };
  KK.sound = {
    set: (v) => { on = !!v; },
    get on() { return on; },
    tap: () => tone(660, 0.05, 'triangle', 0, 0.06),
    coin: () => { tone(1320, 0.08, 'square', 0, 0.04); tone(1760, 0.1, 'square', 0.06, 0.04); },
    good: () => { tone(523, 0.12); tone(659, 0.12, 'sine', 0.1); tone(784, 0.2, 'sine', 0.2); },
    bad: () => { tone(220, 0.18, 'sawtooth', 0, 0.06); tone(180, 0.22, 'sawtooth', 0.12, 0.05); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', i * 0.12)),
    // English listening practice with the browser's own speech voice, when there is one.
    canSay: () => !!voice(), // only then may a game hide the text of a listening job
    onVoices(f) { try { root.speechSynthesis.addEventListener('voiceschanged', f); } catch (e) { /* no speech here */ } },
    say(text) {
      try {
        const u = new root.SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.85;
        const v = voice(); if (v) u.voice = v;
        root.speechSynthesis.cancel(); root.speechSynthesis.speak(u);
        return true;
      } catch (e) { return false; }
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
