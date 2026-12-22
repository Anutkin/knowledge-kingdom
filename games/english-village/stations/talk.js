// Reception desk: build an English reply from word tiles.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.talk = (C, lib) => ({
    // "It is a ruler." -> ['it', 'is', 'a', 'ruler']. The first area keeps the capital letter as a clue.
    split(s, keepCapital) {
      const w = s.replace(/[.!?]$/, '').split(' ');
      if (!keepCapital && w[0] !== 'I') w[0] = w[0][0].toLowerCase() + w[0].slice(1);
      return w;
    },
    gen(t, cfg, B, _english, day) {
      const area = Number(Object.keys(C.branches).find((b) => C.branches[b] === B));
      const all = C.talks.map((x, i) => i).filter((i) => C.talks[i].b === area && (day.topic === 'mixed' || C.talks[i].u === day.topic));
      const fresh = all.filter((i) => !day.used.includes('talk' + i));
      const talk = t.pick(fresh.length ? fresh : all);
      day.used.push('talk' + talk);
      const x = C.talks[talk];
      const answers = [x.say].concat(x.alt || []).map((s) => this.split(s, area === 1));
      let tiles = answers[0].concat(cfg.extra ? [x.extra] : []);
      do tiles = t.shuffle(tiles); while (lib.same(tiles.slice(0, answers[0].length), answers[0]));
      return Object.assign({ talk, lines: [x.ask], gloss: [], listen: false }, lib.tiles.start(tiles, answers));
    },
    actions: lib.tiles.actions, apply: lib.tiles.apply, check: lib.tiles.check, reveal: lib.tiles.reveal, solve: lib.tiles.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
