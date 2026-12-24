// Knowledge Kingdom progress: XP, player levels, missions, rewards and per-skill records.
// The pure part (applyDay, levelOf) takes a profile and returns a new one, so it can be tested.
// The storage part keeps everything in this browser's localStorage; nothing leaves the device.
(function (root) {
  const KK = (root.KK = root.KK || {});
  const KEY = 'knowledge-kingdom.v1';
  const clone = (x) => JSON.parse(JSON.stringify(x));

  function blankGame() {
    return { xp: 0, days: 0, missions: {}, done: {}, rewards: [], skills: {}, best: {}, history: [], exams: [] };
  }
  function levelOf(xp, levels) {
    let lv = 1;
    levels.forEach((need, i) => { if (xp >= need) lv = i + 1; });
    const next = levels[lv] ?? null;
    return { level: lv, base: levels[lv - 1], next };
  }

  // Apply a finished day (the rules' end state) to a game profile. `def` is the game's
  // progression content: { xp, levels, missions, rewards }.
  function applyDay(profile, def, S, when) {
    const p = clone(profile);
    const before = levelOf(p.xp, def.levels).level;
    let xpGained = S.xp;
    const newMissions = [];
    const newRewards = [];
    for (const e of S.events) {
      for (const m of def.missions) {
        if (m.event !== e || p.done[m.id]) continue;
        p.missions[m.id] = (p.missions[m.id] || 0) + 1;
        if (p.missions[m.id] >= m.goal) {
          p.done[m.id] = true;
          xpGained += m.xp;
          newMissions.push(m.id);
          if (m.reward && !p.rewards.includes(m.reward)) { p.rewards.push(m.reward); newRewards.push(m.reward); }
        }
      }
    }
    for (const T of S.tasks) {
      const k = T.kind;
      const s = (p.skills[k] = p.skills[k] || { tasks: 0, firstTry: 0, stars: 0, revealed: 0 });
      s.tasks += 1;
      s.stars += T.stars || 0;
      if (T.wrong === 0 && !T.hinted) s.firstTry += 1;
      if (T.revealed) s.revealed += 1;
    }
    p.xp += xpGained;
    p.days += 1;
    p.best[S.branch] = Math.max(p.best[S.branch] || 0, S.stars);
    p.history.unshift({ when: when || null, branch: S.branch, topic: S.topic || 'mixed', stars: S.stars, max: S.tasks.length * 3, outcome: S.outcome, xp: xpGained });
    p.history = p.history.slice(0, 30);
    const after = levelOf(p.xp, def.levels).level;
    return { profile: p, xpGained, levelBefore: before, levelAfter: after, newMissions, newRewards };
  }

  // Record a finished exam (platform/exam.js end state). info = { when, usedSec, topics: KK.exam.breakdown(...) }.
  // Exams give XP for right answers but do not count for missions or the practice record.
  function applyExam(profile, def, S, info) {
    const p = clone(profile);
    const before = levelOf(p.xp, def.levels).level;
    const xpGained = S.score * def.exam.xpPerRight;
    p.xp += xpGained;
    p.exams = p.exams || []; // profiles saved before v0.7 have none
    p.exams.unshift({ when: info.when || null, exam: S.exam, style: S.style || 'hands', kind: S.kind, score: S.score, total: S.tasks.length, usedSec: info.usedSec, timeUp: S.timeUp,
      topics: info.topics.map((g) => ({ id: g.id, right: g.right, total: g.total })) });
    p.exams = p.exams.slice(0, 50);
    return { profile: p, xpGained, levelBefore: before, levelAfter: levelOf(p.xp, def.levels).level };
  }

  // ---- storage -----------------------------------------------------------------------------
  let memory = null; // used when localStorage is blocked (some private-browsing modes)
  function readAll() {
    try {
      const raw = root.localStorage && root.localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* fall through */ }
    return memory || { version: 1, player: { name: '' }, games: {}, runs: {}, settings: { lang: 'th', sound: true } };
  }
  function writeAll(all) {
    memory = all;
    try { root.localStorage && root.localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch (e) { return false; }
  }
  const store = {
    all: readAll,
    game(id) { const a = readAll(); return a.games[id] || blankGame(); },
    saveGame(id, profile) { const a = readAll(); a.games[id] = profile; writeAll(a); },
    player() { return readAll().player; },
    setPlayer(patch) { const a = readAll(); a.player = Object.assign(a.player || {}, patch); writeAll(a); },
    settings() { return Object.assign({ lang: 'th', sound: true }, readAll().settings); },
    setSettings(patch) { const a = readAll(); a.settings = Object.assign(a.settings || {}, patch); writeAll(a); },
    // An unfinished day, so a refresh or a closed tab can continue where the student stopped.
    run(id) { return readAll().runs?.[id] || null; },
    saveRun(id, snap) { const a = readAll(); a.runs = a.runs || {}; a.runs[id] = snap; writeAll(a); },
    clearRun(id) { const a = readAll(); if (a.runs) delete a.runs[id]; writeAll(a); },
    exportJSON() { return JSON.stringify(readAll(), null, 2); },
    resetAll() { memory = null; try { root.localStorage && root.localStorage.removeItem(KEY); } catch (e) { /* ignore */ } },
  };

  KK.progress = { applyDay, applyExam, levelOf, blankGame, store, KEY };
})(typeof window !== 'undefined' ? window : globalThis);
