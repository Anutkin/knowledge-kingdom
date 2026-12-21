import assert from 'node:assert/strict';
import { load } from './load.mjs';
const KK = load();
const C = KK.content.mathMarket;
const P = KK.progress;
assert.equal(JSON.stringify(P.levelOf(0, C.levels)), JSON.stringify({ level: 1, base: 0, next: C.levels[1] }));
assert.equal(P.levelOf(C.levels[2], C.levels).level, 3);
// Every mission event is one the rules can emit, and every reward exists.
const emitted = ['change-ok', 'change-fewest', 'tray-ok', 'tag-ok', 'scale-ok', 'bank-ok', 'bakery-ok', 'clock-ok', 'angle-ok', 'floor-ok', 'chart-ok', 'english-ok', 'day-won', 'day-perfect', 'day-done'];
for (const m of C.missions) { assert.ok(emitted.includes(m.event), m.id); assert.ok(C.rewards[m.reward], m.reward); }
const S = { xp: 50, branch: 1, stars: 15, outcome: 'won', events: ['change-ok', 'change-ok', 'change-ok', 'change-ok', 'change-ok', 'day-won'],
  tasks: [{ kind: 'checkout', stars: 3, wrong: 0, hinted: false }] };
const r = P.applyDay(P.blankGame(), C, S, '2026-12-21');
assert.equal(r.newMissions[0], 'change5');
assert.equal(r.newRewards.join(), "coinjar");
assert.equal(r.profile.xp, 80);
assert.equal(r.levelAfter, 1);
// A completed mission does not pay twice.
const r2 = P.applyDay(r.profile, C, S);
assert.equal(r2.newMissions.length, 0);
console.log('ok: progress');
