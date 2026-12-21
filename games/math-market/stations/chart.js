// Sales report: draw a bar chart from the day's tally (or a two-way table: morning + afternoon),
// on a scale where one square stands for 1, 2, 5, 10, 20 or 50; then answer a question from it.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.mmStations = KK.mmStations || {};
  KK.mmStations.chart = (C, L) => {
    const answer = (T) => (T.q === 'total' ? L.sum(T.values) : Math.max(...T.values) - Math.min(...T.values));
    return {
      answer,
      gen(t, cfg) {
        const ds = t.int(0, C.datasets.length - 1);
        const items = t.shuffle([0, 1, 2, 3, 4]).slice(0, cfg.n);
        const scale = t.pick(cfg.scales);
        const top = Math.floor(cfg.maxVal / scale);
        const values = items.map(() => t.int(Math.max(1, Math.ceil(top / 5)), top) * scale);
        if (Math.max(...values) === Math.min(...values)) values[0] = values[0] === scale ? 2 * scale : values[0] - scale;
        const twoWay = cfg.twoWay ? values.map((v) => { const am = t.int(1, v - 1); return [am, v - am]; }) : null;
        return { ds, items, values, scale, twoWay, top: top + 2, bars: items.map(() => 0), step: 'draw',
          read: cfg.read, q: t.pick(['diff', 'total']), entry: '' };
      },
      actions(T) {
        if (T.step === 'read') return L.keypad(T, false);
        const a = [];
        T.bars.forEach((b, i) => { if (b < T.top) a.push('b+' + i); if (b > 0) a.push('b-' + i); });
        a.push('submit');
        return a;
      },
      apply(T, id) {
        const m = /^b([+-])(\d+)$/.exec(id);
        if (m) T.bars[Number(m[2])] += m[1] === '+' ? 1 : -1;
      },
      check(T) {
        if (T.step === 'read') {
          const v = L.parseWhole(T.entry), want = answer(T);
          return v === want ? { ok: true } : { ok: false, key: v > want ? 'bad.chart-read-high' : 'bad.chart-read-low' };
        }
        const i = T.bars.findIndex((b, j) => b * T.scale !== T.values[j]);
        if (i < 0) return T.read ? { ok: true, step: 'read', key: 'ok.chart' } : { ok: true };
        return { ok: false, key: T.bars[i] * T.scale > T.values[i] ? 'bad.chart-high' : 'bad.chart-low', vars: { i } };
      },
      reveal(T) {
        if (T.step === 'read') { T.entry = String(answer(T)); return { key: 'reveal.chart-read' }; }
        T.bars = T.values.map((v) => v / T.scale);
        return T.read ? { key: 'reveal.chart', step: 'read' } : { key: 'reveal.chart' };
      },
      solve(T) {
        if (T.step === 'read') return [...String(answer(T))].map((c) => 'k' + c).concat('submit');
        const out = [];
        T.values.forEach((v, i) => { for (let b = T.bars[i]; b < v / T.scale; b++) out.push('b+' + i); });
        return out.concat('submit');
      },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
