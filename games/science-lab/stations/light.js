// Light: hold things in front of a candle and sort them, or choose the right sheet for a job.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.slStations = KK.slStations || {};
  KK.slStations.light = (C, lib) => ({
    gen(t, cfg, B, english, day) {
      const mode = lib.mode(t, day, 'light', cfg), all = {};
      for (const [id, x] of Object.entries(C.panes)) if (x.level <= cfg.level) all[id] = x;
      if (mode === 'sort') {
        const bins = Object.keys(C.paneBins), items = lib.deal(t, all, (x) => x.see, bins, cfg.n);
        return Object.assign({ mode, answer: 'sort' }, lib.lab.start(items, bins, lib.wants(items, (x) => all[x].see), cfg.tests));
      }
      // One job per way of seeing, so every card fits one job. Spare cards are left over: at most one place is missing for them.
      const sheets = Object.keys(all).filter((x) => ['glass', 'plastic', 'wax', 'frosted', 'cloudy', 'wood', 'card', 'foil'].includes(x));
      const sees = t.shuffle(Object.keys(C.paneBins)).slice(0, cfg.spare ? 2 : 3), other = Object.keys(C.paneBins).find((s) => !sees.includes(s));
      const jobs = sees.map((s) => { const list = C.paneJobs.map((_, i) => i).filter((i) => C.paneJobs[i].see === s); return t.pick(list); });
      const cards = sees.map((s) => t.pick(sheets.filter((x) => all[x].see === s)));
      return Object.assign({ mode, answer: 'match', jobs }, lib.order.start(t, cards, other ? lib.some(t, sheets.filter((x) => all[x].see === other), cfg.spare) : []));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
