// Delivery clock: time in minutes from midnight. Set the clock to when a job ends or must start,
// or read a timetable and set how long a job takes (hours and minutes).
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.clock = (C) => {
    const DAY = 24 * 60;
    const answer = (T) => (T.mode === 'end' ? T.end : T.mode === 'start' ? T.start : T.dur);
    function job(t, cfg) {
      const u = cfg.unit;
      const dur = t.int(Math.ceil(15 / u), Math.floor(cfg.maxDur / u)) * u;
      const hiStart = Math.min(cfg.start[1], DAY - 1 - dur);
      const start = Math.floor(t.int(cfg.start[0], Math.max(cfg.start[0], hiStart)) / u) * u;
      return { job: t.int(0, C.jobs.length - 1), start, dur, end: start + dur };
    }
    return {
      answer,
      gen(t, cfg) {
        const mode = t.pick(cfg.modes);
        const T = Object.assign({ mode, steps: cfg.steps, minutesOnly: !!cfg.minutesOnly && t.chance(0.5) }, job(t, cfg));
        T.set = mode === 'end' ? T.start : mode === 'start' ? T.end : 0;
        if (mode === 'duration') { // a timetable of three jobs; the student times the marked one
          const rows = [{ job: T.job, start: T.start, end: T.end }];
          const others = t.shuffle(C.jobs.map((_, k) => k).filter((k) => k !== T.job)); // every row is a different job
          for (let i = 0; i < 2; i++) { const j = job(t, cfg); rows.push({ job: others[i], start: j.start, end: j.end }); }
          T.rows = t.shuffle(rows);
          T.row = T.rows.findIndex((r) => r.start === T.start && r.end === T.end && r.job === T.job);
        }
        return T;
      },
      actions(T) {
        const a = [];
        for (const s of T.steps) a.push('c+' + s);
        for (const s of T.steps) if (T.mode !== 'duration' || T.set >= s) a.push('c-' + s);
        a.push('submit');
        return a;
      },
      apply(T, id) {
        if (!/^c[+-]\d+$/.test(id)) return;
        const d = (id[1] === '+' ? 1 : -1) * Number(id.slice(2));
        T.set = T.mode === 'duration' ? Math.max(0, T.set + d) : (T.set + d + DAY) % DAY;
      },
      check(T) {
        const want = answer(T);
        if (T.set === want) return { ok: true };
        if (T.mode === 'duration') return { ok: false, key: T.set < want ? 'bad.dur-short' : 'bad.dur-long' };
        return { ok: false, key: T.set < want ? 'bad.clock-early' : 'bad.clock-late' };
      },
      reveal(T) { T.set = answer(T); return { key: 'reveal.clock-' + T.mode }; },
      solve(T) {
        let diff = answer(T) - T.set; const out = [];
        const sign = diff < 0 ? '-' : '+'; diff = Math.abs(diff);
        for (const s of T.steps.slice().sort((a, b) => b - a)) while (diff >= s) { out.push('c' + sign + s); diff -= s; }
        return out.concat('submit');
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
