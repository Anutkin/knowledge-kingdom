// Story corner: put the pictures in story order, then answer a question about the story with word tiles.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.story = (C, lib) => ({
    gen(t, cfg, B, _english, day) {
      const area = Number(Object.keys(C.branches).find((b) => C.branches[b] === B));
      const any = ['mixed', 'stories'].includes(day.topic);
      const all = C.stories.map((x, i) => i).filter((i) => C.stories[i].b.includes(area) && (any || C.stories[i].u === day.topic));
      const fresh = all.filter((i) => !day.used.includes('story' + i));
      const story = t.pick(fresh.length ? fresh : all);
      day.used.push('story' + story);
      const x = C.stories[story];
      const inOrder = x.scenes.map((_, i) => i);
      let cards;
      do cards = t.shuffle(inOrder); while (lib.same(cards, inOrder));
      const answers = [x.say].concat(x.alt || []).map((s) => lib.tiles.split(s, area === 1 || x.proper));
      let tiles = answers[0].concat(cfg.extra ? [x.extra] : []);
      do tiles = t.shuffle(tiles); while (lib.same(tiles.slice(0, answers[0].length), answers[0]));
      // Stories are for reading, so the text always stays on the screen (the listen button still reads it aloud).
      return Object.assign({ story, step: 'order', cards, lines: x.lines, gloss: x.gloss, listen: false },
        lib.match.start(inOrder.map((i) => cards.indexOf(i))), lib.tiles.start(tiles, answers));
    },
    part: (T) => (T.step === 'order' ? lib.match : lib.tiles),
    actions(T) { return this.part(T).actions(T); },
    apply(T, id) { this.part(T).apply(T, id); },
    check(T) {
      const r = this.part(T).check(T);
      return r.ok && T.step === 'order' ? { ok: true, step: 'answer', key: 'ok.story' } : r;
    },
    reveal(T) {
      if (T.step !== 'order') return lib.tiles.reveal(T);
      lib.match.reveal(T);
      return { key: 'reveal.story-order', step: 'answer' };
    },
    solve: (T) => (T.step === 'order' ? lib.match.solve(T) : []).concat(lib.tiles.solve(T)),
  });
})(typeof window !== 'undefined' ? window : globalThis);
