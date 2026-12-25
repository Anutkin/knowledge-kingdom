// Kingdom hub: player profile, zones (subjects), branch choice, missions, rewards, teacher panel.
(() => {
  const KK = window.KK;
  const { t } = KK.i18n;
  const store = KK.progress.store;
  // One entry per playable land; the hub shows the lands of one grade at a time. prefix = the game's own wording in i18n ("ev.hub.rewards" before "hub.rewards").
  const LANDS = [
    { id: 'mathMarket', zone: 'math', emoji: '🛒', path: 'games/math-market/index.html', curriculum: 'th-p4-math', prefix: '', grade: 4 },
    { id: 'englishVillage', zone: 'english', emoji: '🗣️', path: 'games/english-village/index.html', curriculum: 'th-p4-english', prefix: 'ev', grade: 4 },
    { id: 'scienceLab', zone: 'science', emoji: '🔬', path: 'games/science-lab/index.html', curriculum: 'th-p4-science', prefix: 'sl', grade: 4 },
    { id: 'mathTown', zone: 'math5', emoji: '🏗️', path: 'games/math-town/index.html', curriculum: 'th-p5-math', prefix: 'mt', grade: 5 },
  ];
  const GRADES = [...new Set(LANDS.map((l) => l.grade))];
  const params = new URLSearchParams(location.search);
  if (LANDS.some((l) => l.id === params.get('zone'))) store.setSettings({ zone: params.get('zone') });
  if (params.get('lang')) store.setSettings({ lang: params.get('lang') === 'en' ? 'en' : 'th' });
  let settings = store.settings();
  let land, C, g; // the chosen land, its content and its wording
  function choose(id) {
    land = LANDS.find((l) => l.id === id) || LANDS[0];
    C = KK.content[land.id];
    g = KK.i18n.scoped(land.prefix);
  }
  choose(settings.zone);
  KK.i18n.set(settings.lang);
  const root = document.getElementById('hub');
  let branch = null;
  let topic = 'mixed';
  let resetArmed = false;

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'on') for (const [ev, f] of Object.entries(v)) el.addEventListener(ev, f);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  }
  const en = () => KK.i18n.lang === 'en';
  function enter(l) { store.setSettings({ zone: l.id }); choose(l.id); branch = null; topic = 'mixed'; render(); }

  function render() {
    settings = store.settings();
    KK.i18n.set(settings.lang);
    document.documentElement.lang = KK.i18n.lang;
    document.title = t('app.title');
    const P = store.game(land.id);
    const player = store.player();
    const lv = KK.progress.levelOf(P.xp, C.levels);
    const unlocked = (b) => lv.level >= C.branches[b].unlockLevel;
    if (branch === null || !unlocked(branch)) branch = [3, 2, 1].find(unlocked);
    const run = store.run(land.id);
    const pct = lv.next ? Math.round(100 * (P.xp - lv.base) / (lv.next - lv.base)) : 100;

    root.replaceChildren(
      h('section', { class: 'panel hero' },
        h('div', { class: 'castle', 'aria-hidden': 'true' }, '🏰'),
        h('div', { class: 'grow' }, h('h1', {}, t('app.title')), h('div', {}, t('app.tagline'))),
        h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', on: { click: () => { store.setSettings({ lang: en() ? 'th' : 'en' }); render(); } } }, t('lang.switch')),
          h('button', { class: 'btn', type: 'button', on: { click: () => { store.setSettings({ sound: !settings.sound }); render(); } } }, settings.sound ? t('sound.on') : t('sound.off')))),

      h('section', { class: 'panel player' },
        h('h2', { style: 'margin:0' }, t('hub.hello', { name: player.name || t('hub.guest') })),
        h('div', { class: 'row' },
          h('span', { class: 'chip' }, `🏅 ${t('hub.level', { level: lv.level })} · ${C.titles[KK.i18n.lang][lv.level - 1]}`),
          h('span', { class: 'chip' }, t('hub.xp', { xp: P.xp }))),
        h('div', { class: 'xpbar', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i', { style: `width:${pct}%` })),
        h('div', { class: 'muted small' }, lv.next ? t('hub.xpNext', { need: lv.next - P.xp }) : t('hub.xpMax')),
        nameForm(player)),

      h('section', {},
        h('h2', {}, t('hub.grade')),
        h('div', { class: 'grades', role: 'group', 'aria-label': t('hub.grade') }, GRADES.map((x) => h('button', { class: 'btn' + (x === land.grade ? ' primary' : ''), type: 'button', 'data-grade': x, 'aria-pressed': String(x === land.grade),
          on: { click: () => { if (x !== land.grade) enter(LANDS.find((l) => l.grade === x)); } } }, t('hub.gradeName', { n: x })))),
        h('h2', {}, t('hub.zones')),
        h('div', { class: 'zones' },
          LANDS.filter((l) => l.grade === land.grade).map((l) => h('button', { class: 'panel zone open' + (l === land ? ' sel' : ''), type: 'button', 'data-zone': l.id, 'aria-pressed': String(l === land),
            on: { click: () => enter(l) } },
          h('span', { class: 'em' }, l.emoji), h('b', { class: 'zname' }, t('zone.' + l.zone)), h('span', { class: 'small' }, t(`zone.${l.zone}.desc`))))),
        land.grade === 5 ? h('p', { class: 'small muted' }, t('hub.p5soon')) : null),

      h('section', { class: 'panel' },
        h('h2', { style: 'margin-top:0' }, land.emoji + ' ' + t('zone.' + land.zone) + ' · ' + g('hub.branches')),
        h('div', { class: 'branches' }, [1, 2, 3].map((b) => h('button', {
          class: 'branch' + (b === branch ? ' sel' : ''), type: 'button', disabled: !unlocked(b), 'aria-pressed': String(b === branch),
          on: { click: () => { branch = b; render(); } },
        }, h('span', { class: 'em' }, C.branches[b].emoji), h('b', {}, g('branch.' + b)), h('span', { class: 'small' }, g('branch.' + b + '.desc')),
          h('span', { class: 'small muted' }, unlocked(b) ? (P.best[b] ? t('branch.best', { stars: P.best[b] }) : '') : t('branch.locked', { level: C.branches[b].unlockLevel }))))),
        h('h3', {}, '📚 ' + t('hub.topics')),
        h('div', { class: 'small muted' }, g('hub.topicsHint')),
        h('div', { class: 'topics' }, C.topics.map((x) => h('button', {
          class: 'topic' + (x.id === topic ? ' sel' : ''), type: 'button', 'aria-pressed': String(x.id === topic), 'data-topic': x.id,
          on: { click: () => { topic = x.id; render(); } },
        }, t('topic.' + x.id)))),
        h('div', { class: 'row', style: 'margin-top:12px' },
          h('a', { class: 'btn go', style: 'text-decoration:none;font-size:22px', href: gameUrl({ branch, topic }), 'data-action': 'play' }, '▶ ' + g('hub.play')),
          run && run.phase !== 'done' ? h('a', { class: 'btn primary', style: 'text-decoration:none', href: gameUrl({ continue: 1 }) }, '⏯ ' + t('hub.continue')) : null)),

      examRoom(P),

      h('div', { class: 'grid2' },
        h('section', { class: 'panel' }, h('h2', { style: 'margin-top:0' }, '🎯 ' + t('hub.missions')), missions(P)),
        h('section', { class: 'panel' },
          h('h2', { style: 'margin-top:0' }, '🎁 ' + g('hub.rewards')),
          h('div', { class: 'shelf' }, P.rewards.length ? P.rewards.map((id) => h('span', { title: en() ? C.rewards[id].en : C.rewards[id].th }, C.rewards[id].emoji)) : h('span', { class: 'small muted' }, g('hub.noRewards'))),
          h('h2', {}, '📈 ' + t('hub.skills')), skills(P))),

      teacher(P));
  }

  // Mock exams with a timer and one short test per chapter; platform/exam.js lists the papers.
  const paperName = (p) => (p.kind === 'mock' ? t('exam.paper.' + p.id) : t('topic.' + p.topic));
  function examRoom(P) {
    const taken = P.exams || [];
    const run = store.run(land.id + '.exam');
    const papers = KK.exam.papers(C);
    const style = KK.exam.STYLES.includes(settings.examStyle) ? settings.examStyle : KK.exam.STYLES[0];
    const best = (p) => {
      const mine = taken.filter((x) => x.exam === p.id && (x.style || 'hands') === style).map((x) => Math.round(100 * x.score / x.total));
      return mine.length ? t('exam.best', { pct: Math.max(...mine) }) : null;
    };
    const link = (p, cls, ...kids) => h('a', { class: cls, href: gameUrl({ exam: p.id, style }), 'data-exam': p.id }, kids);
    const old = run && run.S && papers.find((p) => p.id === run.S.exam);
    return h('section', { class: 'panel' },
      h('h2', { style: 'margin-top:0' }, '📝 ' + t('exam.room') + ' · ' + t('zone.' + land.zone)),
      h('div', { class: 'small muted' }, t('exam.roomHint')),
      old ? h('p', {}, run.S.phase === 'done'
        ? h('a', { class: 'btn', href: gameUrl({ exam: old.id, review: 1 }), 'data-action': 'exam-last' }, '🔍 ' + t('exam.last'))
        : h('a', { class: 'btn primary', href: gameUrl({ exam: old.id }), 'data-action': 'exam-continue' }, '⏯ ' + t('exam.continue', { name: paperName(old) }))) : null,
      h('h3', {}, t('exam.style')),
      h('div', { class: 'styles', role: 'group', 'aria-label': t('exam.style') }, KK.exam.STYLES.map((x) => h('button', { class: 'btn style' + (x === style ? ' on' : ''), type: 'button', 'aria-pressed': String(x === style), 'data-style': x,
        on: { click: () => { store.setSettings({ examStyle: x }); render(); } } }, h('b', {}, t('exam.style.' + x)), h('span', { class: 'small' }, t(`exam.style.${x}.about`))))),
      h('h3', {}, '⏱️ ' + t('exam.mocks')),
      h('div', { class: 'branches' }, papers.filter((p) => p.kind === 'mock').map((p) => link(p, 'branch paper', h('b', {}, paperName(p)),
        h('span', { class: 'small' }, t('exam.questions', { n: p.n }) + ' · ' + t('exam.minutes', { m: p.minutes })),
        h('span', { class: 'small muted' }, best(p) || t('exam.new'))))),
      h('h3', {}, '📚 ' + t('exam.tests')),
      h('div', { class: 'topics' }, papers.filter((p) => p.kind === 'test').map((p) => link(p, 'topic paper', paperName(p), best(p) ? h('span', { class: 'small muted' }, ' · ' + best(p)) : null))));
  }

  function gameUrl(q) {
    const p = new URLSearchParams(q);
    if (en()) p.set('lang', 'en');
    return land.path + '?' + p.toString();
  }

  function nameForm(player) {
    const input = h('input', { type: 'text', maxlength: '20', value: player.name || '', 'aria-label': t('hub.name'), placeholder: t('hub.name'), autocomplete: 'off' });
    return h('form', { on: { submit: (e) => { e.preventDefault(); store.setPlayer({ name: input.value.trim().slice(0, 20) }); render(); } } },
      input, h('button', { class: 'btn primary', type: 'submit' }, t('hub.nameSave')));
  }

  function missions(P) {
    return h('ul', { class: 'missions' }, C.missions.map((m) => {
      const n = Math.min(P.missions[m.id] || 0, m.goal);
      const done = !!P.done[m.id];
      return h('li', { class: done ? 'done' : '' },
        h('span', { style: 'font-size:26px' }, C.rewards[m.reward].emoji),
        h('div', {}, h('div', {}, en() ? m.en : m.th), h('div', { class: 'minibar' }, h('i', { style: `width:${100 * n / m.goal}%` }))),
        h('b', { class: 'small' }, done ? '✓ ' + t('mission.done') : `${n}/${m.goal} · +${m.xp}`));
    }));
  }

  function skills(P) {
    return h('ul', { class: 'missions' }, Object.keys(C.stations).map((k) => {
      const s = P.skills[k] || { tasks: 0, firstTry: 0 };
      const pct = s.tasks ? Math.round(100 * s.firstTry / s.tasks) : 0;
      return h('li', {}, h('span', { style: 'font-size:24px' }, C.stations[k].emoji),
        h('div', {}, h('div', {}, t('skill.' + k)), h('div', { class: 'minibar' }, h('i', { style: `width:${pct}%` }))),
        h('span', { class: 'small' }, t('skill.line', { tasks: s.tasks, pct })));
    }));
  }

  function teacher(P) {
    const cur = KK.curriculum[land.curriculum];
    const codes = [...new Set(Object.values(C.stations).flatMap((s) => s.indicators))];
    return h('details', { class: 'panel' },
      h('summary', {}, '👩‍🏫 ' + t('hub.parents')),
      h('p', { class: 'small' }, t('hub.parents.note')),
      h('h3', {}, t('hub.indicators')),
      h('ul', { class: 'small' }, codes.map((c) => h('li', {}, `${c}: ${en() ? cur.indicators[c].en : cur.indicators[c].th}`))),
      h('h3', {}, g('hub.textbook', { publisher: cur.textbook.publisher })),
      h('ul', { class: 'small' }, [...new Set(Object.values(C.stations).flatMap((x) => x.textbook))].sort().map((l) => h('li', {}, `${l.replace('b', en() ? 'Book ' : 'เล่ม ').replace('u', 'Unit ').replace('-', ' #')}: ${cur.textbook.lessons[l]}`))),
      (P.exams || []).length ? [h('h3', {}, t('exam.history')),
        h('ul', { class: 'small' }, P.exams.slice(0, 10).map((x) => {
          const p = KK.exam.papers(C).find((q) => q.id === x.exam);
          const parts = x.kind === 'mock' ? x.topics.map((g) => `${t('topic.' + g.id)} ${g.right}/${g.total}`).join(', ') : '';
          return p ? h('li', {}, `${(x.when || '').slice(0, 10)} · ${paperName(p)} · ${t('exam.style.' + (x.style || 'hands'))} · ${x.score}/${x.total} (${Math.round(100 * x.score / x.total)}%)`, parts ? h('div', { class: 'muted' }, parts) : null) : null;
        }))] : null,
      h('h3', {}, t('hub.history')),
      h('ul', { class: 'small' }, P.history.slice(0, 10).map((d) => h('li', {}, `${(d.when || '').slice(0, 10)} · ${g('branch.' + d.branch)}${d.topic && d.topic !== 'mixed' ? ' · ' + t('topic.' + d.topic) : ''} · ⭐ ${d.stars}/${d.max} · +${d.xp} XP`))),
      h('div', { class: 'row' },
        h('button', { class: 'btn', type: 'button', on: { click: exportData } }, '⬇ ' + t('hub.export')),
        h('button', { class: 'btn', type: 'button', on: { click: copyData } }, '📋 ' + t('hub.copy')),
        h('button', { class: 'btn', type: 'button', style: resetArmed ? 'border-color:#d64545;color:#d64545' : '', on: { click: () => {
          if (!resetArmed) { resetArmed = true; render(); return; }
          resetArmed = false; store.resetAll(); render();
        } } }, resetArmed ? t('hub.resetConfirm') : t('hub.reset'))));
  }

  function copyData(e) {
    const b = e.currentTarget;
    Promise.resolve().then(() => navigator.clipboard.writeText(store.exportJSON()))
      .then(() => { b.textContent = '✓ ' + t('hub.copied'); }, () => { b.textContent = t('hub.copyFail'); });
  }

  function exportData() {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'knowledge-kingdom-progress.json' });
    document.body.append(a); a.click(); a.remove();
  }

  render();
})();
