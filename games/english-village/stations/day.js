// Daily routine: read about someone's day and put the activities on the right times.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.day = (C, lib) => ({
    gen(t, cfg, B) {
      const chosen = lib.some(t, C.routine.map((_, i) => i), cfg.n + cfg.spare).sort((a, b) => a - b);
      let last = 0;
      const used = [];
      const times = chosen.map((i) => {
        const [lo, hi] = C.routine[i].when;
        const all = [];
        for (let hour = lo; hour <= hi; hour++) for (const min of cfg.minutes) all.push(hour * 60 + min);
        // later than the activity before; without a.m./p.m. a clock time may appear only once
        const ok = all.filter((m) => m > last && (cfg.ampm || !used.includes(m % 720)));
        const m = ok.length ? t.pick(ok) : null;
        if (m !== null) { last = m; used.push(m % 720); }
        return m;
      });
      if (times.includes(null)) return this.gen(t, cfg, B); // two activities wanted the same time: draw again
      const spare = lib.some(t, chosen.map((_, j) => j), cfg.spare); // times with no activity in the text
      const jobs = chosen.map((_, j) => j).filter((j) => !spare.includes(j));
      const cards = t.shuffle(jobs.map((j) => C.routine[chosen[j]].id));
      const girl = t.chance(0.5);
      const name = t.pick(girl ? C.names.f : C.names.m);
      const order = cfg.third ? t.shuffle(jobs) : jobs;
      const lines = order.map((j, i) => {
        const r = C.routine[chosen[j]];
        const who = i % 2 ? (girl ? 'She' : 'He') : name;
        return `${cfg.third ? `${who} ${r.he}` : r.i} at ${C.say.time(times[j], cfg.ampm)}.`.replace('..', '.');
      });
      if (!cfg.third) lines.unshift(`Hello, I'm ${name}. This is my day.`);
      const gloss = jobs.map((j) => [C.routine[chosen[j]].i.slice(2), C.routine[chosen[j]].th]);
      if (cfg.ampm) gloss.push(['a.m.', 'ก่อนเที่ยง'], ['p.m.', 'หลังเที่ยง']);
      return Object.assign({ times, cards }, lib.text(t, B, lines, gloss),
        lib.match.start(times.map((_, j) => (spare.includes(j) ? null : cards.indexOf(C.routine[chosen[j]].id)))));
    },
    actions: lib.match.actions, apply: lib.match.apply, check: lib.match.check, reveal: lib.match.reveal, solve: lib.match.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
