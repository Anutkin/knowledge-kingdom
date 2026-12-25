// Browser smoke test: plays every lesson of every game on every branch through the real UI at phone, tablet and PC sizes.
// GAMES=english (or math, science, math5) plays one game only; SIZES=phone plays one size only; LANGS=th plays one UI language only; AREAS=3 plays one area only.
// On each job it first presses Hint and one wrong Check, then plays the station's own solver by clicking.
// It fails on page errors, untranslated keys, unfilled {placeholders} and sideways scrolling, and saves screenshots.
// Needs Playwright and a local server on :8765 (python3 -m http.server 8765). Run from the project root.
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
// A global Playwright install is found through NODE_PATH (CommonJS require honours it, import does not).
const { chromium } = await import('playwright').catch(() => createRequire(import.meta.url)('playwright'));
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const OUT = process.env.SHOTS || '.shots';
mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:8765/';
const errors = [];
const KEY = /\b(?:station|topic|skill|hint|bad|ok|done|reveal|ev|dir|walk|talk|spell|family|room|day|cafe|clinic|club|dress|zoo|festival|story|craft|herb|recycle|zone|bank|bakery|clock|angle|floor|chart|kind|kindRange|unit|game|end|hub|tray|tag|scale|checkout|sl|ans|measure|fair|notes|living|mystery|plant|leaf|weigh|fall|cart|light|bench|product|matter|pour|moon|sky|planets|space|mt)\.[a-zA-Z][\w-]*/;
const sizes = { phone: { width: 390, height: 844, isMobile: true, hasTouch: true }, tablet: { width: 820, height: 1180, hasTouch: true }, pc: { width: 1366, height: 800 } };
const games = {
  math: { path: 'games/math-market/index.html', content: 'mathMarket', rules: 'makeMathMarketRules' },
  english: { path: 'games/english-village/index.html', content: 'englishVillage', rules: 'makeEnglishVillageRules' },
  science: { path: 'games/science-lab/index.html', content: 'scienceLab', rules: 'makeScienceLabRules' },
  math5: { path: 'games/math-town/index.html', content: 'mathTown', rules: 'makeMathTownRules' },
};
const playing = (process.env.GAMES ? process.env.GAMES.split(',') : Object.keys(games)).map((g) => games[g]);
const only = process.env.SIZES ? process.env.SIZES.split(',') : Object.keys(sizes);
for (const name of only) {
  const vp = sizes[name];
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${name} ${page.url()}: ${(e.stack || e.message).split('\n').slice(0, 3).join(' | ')}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${name}: HTTP ${r.status()} ${r.url()}`); });
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(name + ' console: ' + m.text()); });
  await page.goto(BASE + 'index.html');
  await page.screenshot({ path: `${OUT}/hub-${name}.png`, fullPage: true });
  const shot = new Set();
  async function scan(where) {
    const r = await page.evaluate(() => ({ text: document.body.innerText, broken: document.body.textContent.includes('[object'), over: document.documentElement.scrollWidth - innerWidth }));
    const m = KEY.exec(r.text);
    if (m) errors.push(`${name} ${where}: untranslated "${m[0]}"`);
    const b = /\{\w+\}/.exec(r.text);
    if (b) errors.push(`${name} ${where}: unfilled ${b[0]}`);
    if (r.broken) errors.push(`${name} ${where}: an element was drawn as text`);
    if (r.over > 0) errors.push(`${name} ${where}: page is ${r.over}px too wide`);
  }
  for (const game of playing) {
    const topics = await page.evaluate((c) => KK.content[c].topics.map((x) => x.id), game.content);
    for (const lang of (process.env.LANGS || 'th,en').split(',')) for (const topic of topics) for (const branch of (process.env.AREAS || '1,2,3').split(',').map(Number)) {
      if (lang === 'en' && name !== 'phone') continue; // English UI once, at the tightest size
      await page.goto(`${BASE}${game.path}?branch=${branch}&topic=${topic}&seed=${branch * 7 + 3}${lang === 'en' ? '&lang=en' : ''}`);
      for (let guard = 0; guard < 300; guard++) {
        if (errors.length > 20) break;
        const st = await page.evaluate(() => { const S = __GA__.state(); const T = S.tasks[S.i] || {}; return { status: __GA__.status(), phase: S.phase, kind: T.kind, mode: T.mode || '', step: T.step || '', i: S.i, english: T.english }; });
        if (st.status !== 'playing') break;
        const where = `${lang} ${topic} b${branch} #${st.i} ${st.kind}/${st.mode}/${st.step}`;
        if (st.phase === 'feedback') {
          await scan(where + ' feedback');
          const k = `fb-${st.kind}-${name}`;
          if (!shot.has(k) && lang === 'th') { shot.add(k); await page.screenshot({ path: `${OUT}/${k}.png` }); }
          await page.click('[data-action="next"]');
          continue;
        }
        // hint, then one wrong try when the station allows a check right away
        if (await page.$('[data-action="hint"]:not([disabled])')) await page.click('[data-action="hint"]');
        const k = `task-${st.kind}-${st.mode}${st.step}-b${branch}-${lang}-${name}`;
        if (!shot.has(k) && (name === 'phone' || branch === 3)) { shot.add(k); await page.screenshot({ path: `${OUT}/${k}.png`, fullPage: true }); }
        await scan(where);
        const before = await page.evaluate(() => __GA__.state().i);
        // Most jobs outside Math Market need something on the table before Check works: use the first enabled control
        if (game !== games.math && !(await page.$('[data-action="submit"]:not([disabled])'))) {
          for (let k2 = 0; k2 < 2; k2++) { const b = await page.$('.stage .place.empty:not([disabled]), .stage [data-action]:not([disabled]):not([data-action="submit"])'); if (b) await b.click(); }
        }
        if (await page.$('[data-action="submit"]:not([disabled])')) {
          await page.click('[data-action="submit"]');
          await scan(where + ' wrong');
          const after = await page.evaluate(() => ({ i: __GA__.state().i, phase: __GA__.state().phase }));
          if (after.i !== before || after.phase !== 'task') continue; // the empty answer happened to be right
        }
        const ids = await page.evaluate((g) => { const S = __GA__.state(); const T = S.tasks[S.i]; return KK[g.rules](KK.content[g.content]).stations[T.kind].solve(T, null); }, game);
        for (const id of ids) {
          const b = await page.$(`[data-action="${id}"]:not([disabled])`);
          if (!b) { errors.push(`${name} ${where}: button ${id} missing or disabled (solver ${ids.join(' ')})`); break; }
          await b.click();
          // a new step is a new screen: go round again so it is scanned and gets its own wrong try
          if (id === 'submit' && (await page.evaluate(() => { const S = __GA__.state(); return S.phase === 'task' ? S.tasks[S.i].step || '' : null; })) !== st.step) break;
        }
      }
      await scan(`${lang} ${topic} b${branch} end`);
      const k = `end-${name}`;
      if (!shot.has(k)) { shot.add(k); await page.screenshot({ path: `${OUT}/${k}.png`, fullPage: true }); }
    }
  }
  await page.goto(BASE + 'index.html');
  await scan('hub after play');
  await page.screenshot({ path: `${OUT}/hub2-${name}.png`, fullPage: true });
  for (const [zone, path, grade] of [['englishVillage', 'english-village', 4], ['scienceLab', 'science-lab', 4], ['mathTown', 'math-town', 5], ['mathMarket', 'math-market', 4]]) {
    await page.click(`[data-grade="${grade}"]`);
    await page.click(`[data-zone="${zone}"]`);
    await scan('hub, ' + zone);
    if (!(await page.getAttribute('[data-action="play"]', 'href')).includes(path)) errors.push(`${name}: hub does not open ${zone}`);
    await page.screenshot({ path: `${OUT}/hub-${path}-${name}.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
console.log(errors.length ? [...new Set(errors)].join('\n') : 'no errors');
process.exit(errors.length ? 1 : 0);
