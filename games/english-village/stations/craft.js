// Craft shop: put every product on the handmade or the machine-made table.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.craft = (C, lib) => ({
    // One sentence that says how a product is made.
    line(t, c, byHand, style) {
      const it = `the ${C.crafts[c].en}`;
      const plain = `${C.say.cap(it)} is ${byHand ? 'handmade' : 'machine-made'}.`;
      const made = byHand ? `My grandmother made ${it} with her hands.` : `A machine made ${it}.`;
      const not = `${C.say.cap(it)} isn't ${byHand ? 'machine-made' : 'handmade'}.`;
      return t.pick({ plain: [plain], made: [plain, made], not: [plain, made, not] }[style]);
    },
    gen(t, cfg, B) {
      const by = (v) => Object.keys(C.crafts).filter((c) => C.crafts[c].hand === v);
      // at least one product for each table
      const hand = t.pick(by(true)), machine = t.pick(by(false));
      const items = t.shuffle([hand, machine].concat(lib.some(t, Object.keys(C.crafts).filter((c) => c !== hand && c !== machine), cfg.n - 2)));
      const want = {};
      items.forEach((c) => { const v = C.crafts[c].hand; want[c] = (v === null ? t.chance(0.5) : v) ? 'hand' : 'machine'; });
      const gloss = [['handmade', 'ทำด้วยมือ'], ['machine-made', 'ทำด้วยเครื่องจักร'], ["isn't", 'ไม่ใช่']].slice(0, cfg.style === 'not' ? 3 : 2);
      return Object.assign(lib.text(t, B, items.map((c) => this.line(t, c, want[c] === 'hand', cfg.style)), gloss.concat(items.map((c) => [C.crafts[c].en, C.crafts[c].th]))),
        lib.sort.start(t.shuffle(items), ['hand', 'machine'], want));
    },
    actions: lib.sort.actions, apply: lib.sort.apply, check: lib.sort.check, reveal: lib.sort.reveal, solve: lib.sort.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
