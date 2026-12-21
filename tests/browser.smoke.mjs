// Browser smoke test: plays every lesson on every branch through the real UI at phone, tablet and PC sizes.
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
const KEY = /\b(?:station|topic|skill|hint|bad|ok|done|reveal|bank|bakery|clock|angle|floor|chart|kind|kindRange|unit|game|end|hub|tray|tag|scale|checkout)\.[a-zA-Z][\w-]*/;
const sizes = { phone: { width: 390, height: 844, isMobile: true, hasTouch: true }, tablet: { width: 820, height: 1180, hasTouch: true }, pc: { width: 1366, height: 800 } };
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
    const r = await page.evaluate(() => ({ text: document.body.innerText, over: document.documentElement.scrollWidth - innerWidth }));
    const m = KEY.exec(r.text);
    if (m) errors.push(`${name} ${where}: untranslated "${m[0]}"`);
    const b = /\{\w+\}/.exec(r.text);
    if (b) errors.push(`${name} ${where}: unfilled ${b[0]}`);
    if (r.over > 0) errors.push(`${name} ${where}: page is ${r.over}px too wide`);
  }
  const topics = await page.evaluate(() => KK.content.mathMarket.topics.map((x) => x.id));
  for (const lang of ['th', 'en']) for (const topic of topics) for (const branch of [1, 2, 3]) {
    if (lang === 'en' && name !== 'phone') continue; // English UI once, at the tightest size
    await page.goto(`${BASE}games/math-market/index.html?branch=${branch}&topic=${topic}&seed=${branch * 7 + 3}${lang === 'en' ? '&lang=en' : ''}`);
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
      if (await page.$('[data-action="submit"]:not([disabled])')) {
        await page.click('[data-action="submit"]');
        await scan(where + ' wrong');
        const after = await page.evaluate(() => ({ i: __GA__.state().i, phase: __GA__.state().phase }));
        if (after.i !== before || after.phase !== 'task') continue; // the empty answer happened to be right
      }
      const ids = await page.evaluate(() => { const S = __GA__.state(); const T = S.tasks[S.i]; return KK.makeMathMarketRules(KK.content.mathMarket).stations[T.kind].solve(T, null); });
      for (const id of ids) {
        const b = await page.$(`[data-action="${id}"]:not([disabled])`);
        if (!b) { errors.push(`${name} ${where}: button ${id} missing or disabled (solver ${ids.join(' ')})`); break; }
        await b.click();
      }
    }
    await scan(`${lang} ${topic} b${branch} end`);
    const k = `end-${name}`;
    if (!shot.has(k)) { shot.add(k); await page.screenshot({ path: `${OUT}/${k}.png`, fullPage: true }); }
  }
  await page.goto(BASE + 'index.html');
  await scan('hub after play');
  await page.screenshot({ path: `${OUT}/hub2-${name}.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
console.log(errors.length ? [...new Set(errors)].join('\n') : 'no errors');
process.exit(errors.length ? 1 : 0);
