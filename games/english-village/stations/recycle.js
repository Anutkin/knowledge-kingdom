// Recycling centre: put rubbish in the right bin, or green ideas under Reduce, Reuse and Recycle.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.recycle = (C, lib) => ({
    // n cards from `all` that use exactly `groups` different groups
    deal(t, all, group, groups, n) {
      const used = lib.some(t, [...new Set(Object.keys(all).map((x) => all[x][group]))], groups);
      const first = used.map((g) => t.pick(Object.keys(all).filter((x) => all[x][group] === g)));
      const more = lib.some(t, Object.keys(all).filter((x) => used.includes(all[x][group]) && !first.includes(x)), n - first.length);
      const items = t.shuffle(first.concat(more)), want = {};
      items.forEach((x) => { want[x] = all[x][group]; });
      return { used, items, want };
    },
    gen(t, cfg, B) {
      const mode = t.pick(cfg.modes);
      if (mode === 'three') {
        const { items, want } = this.deal(t, C.greenActs, 'r', 3, cfg.n);
        const bins = Object.keys(C.threeR);
        return Object.assign({ mode }, lib.text(t, B, bins.map((r) => C.threeR[r].means), items.map((x) => [C.greenActs[x].en, C.greenActs[x].th])), lib.sort.start(items, bins, want));
      }
      const { used, items, want } = this.deal(t, C.rubbish, 'bin', cfg.bins, cfg.n);
      const the = (x) => `the ${C.rubbish[x].en}`;
      const lines = used.map((b) => (mode === 'rule' ? C.bins[b].rule : `Put ${C.say.list(items.filter((x) => want[x] === b).map(the))} in the ${C.bins[b].en}.`));
      // "Other rubbish" only makes sense after the other rules
      if (mode === 'rule' && used.includes('blue')) lines.push(lines.splice(used.indexOf('blue'), 1)[0]);
      const gloss = (mode === 'rule' ? [['Dangerous things', 'ของอันตราย'], ['Other rubbish', 'ขยะอื่น ๆ']] : []).concat(items.map((x) => [C.rubbish[x].en, C.rubbish[x].th]));
      return Object.assign({ mode }, lib.text(t, B, lines, gloss), lib.sort.start(items, Object.keys(C.bins).filter((b) => used.includes(b)), want));
    },
    actions: lib.sort.actions, apply: lib.sort.apply, check: lib.sort.check, reveal: lib.sort.reveal, solve: lib.sort.solve,
  });
})(typeof window !== 'undefined' ? window : globalThis);
