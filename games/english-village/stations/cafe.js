// Restaurant: put what the guest orders on the tray, in the right amounts.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evStations = KK.evStations || {};
  KK.evStations.cafe = (C, lib) => ({
    gen(t, cfg, B) {
      const menu = lib.some(t, Object.keys(C.menu), cfg.menu);
      const ids = menu.slice(0, cfg.kinds);
      const want = {};
      ids.forEach((id) => { want[id] = t.int(1, cfg.max); });
      if (ids.every((id) => want[id] === 1)) want[ids[0]] = 2;
      const said = Object.assign({}, want);
      const amount = (id, n) => C.say.amount(C.menu[id], n);
      const lines = [];
      if (cfg.twist === 'change') do said[ids[0]] = t.int(1, cfg.max); while (said[ids[0]] === want[ids[0]]);
      lines.push(`${t.pick(["I'd like", 'Can I have'])} ${C.say.list(ids.map((id) => amount(id, said[id])))}, please`);
      lines[0] += lines[0].startsWith('Can') ? '?' : '.';
      const gloss = ids.map((id) => [C.menu[id].one, C.menu[id].th]);
      if (cfg.twist === 'change') { lines.push(`Oh, I'm sorry! ${C.say.cap(amount(ids[0], want[ids[0]]))}, not ${amount(ids[0], said[ids[0]])}.`); gloss.push(['not', 'ไม่ใช่']); }
      if (cfg.twist === 'no') { const no = menu[cfg.kinds]; lines.push(`No ${C.menu[no].many} for me, thank you.`); gloss.push(['No ... for me', 'ฉันไม่เอา ...']); }
      gloss.push(...ids.filter((id) => want[id] > 1).map((id) => [C.say.number(want[id]), String(want[id])]));
      return Object.assign({ menu: t.shuffle(menu), want, tray: {} }, lib.text(t, B, lines, gloss));
    },
    actions(T) {
      const a = [];
      for (const id of T.menu) { if ((T.tray[id] || 0) < 9) a.push('+' + id); if (T.tray[id]) a.push('-' + id); }
      if (Object.keys(T.tray).length) a.push('submit');
      return a;
    },
    apply(T, id) {
      const k = id.slice(1);
      T.tray[k] = (T.tray[k] || 0) + (id[0] === '+' ? 1 : -1);
      if (!T.tray[k]) delete T.tray[k];
    },
    check(T) {
      const extra = Object.keys(T.tray).filter((k) => T.tray[k] > (T.want[k] || 0)).length;
      if (extra) return { ok: false, key: 'bad.cafe-more', vars: { n: extra } };
      const less = Object.keys(T.want).filter((k) => (T.tray[k] || 0) < T.want[k]).length;
      return less ? { ok: false, key: 'bad.cafe-less', vars: { n: less } } : { ok: true };
    },
    reveal(T) { T.tray = Object.assign({}, T.want); return { key: 'reveal.cafe' }; },
    solve(T) {
      const out = [];
      for (const k of T.menu) { const d = (T.want[k] || 0) - (T.tray[k] || 0); for (let i = 0; i < Math.abs(d); i++) out.push((d > 0 ? '+' : '-') + k); }
      return out.concat('submit');
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
