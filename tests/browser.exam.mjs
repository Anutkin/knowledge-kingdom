// Browser test for exams: takes papers of every game through the real buttons and checks the timer, saving, handing in,
// the result, the answer review and the practice links. Fails on page errors, untranslated text and sideways scrolling.
// GAMES=math, SIZES=phone, LANGS=th, STYLES=choice and PAPERS=term1,test-time limit the run. Needs the same server as browser.smoke.mjs (:8765).
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = await import('playwright').catch(() => createRequire(import.meta.url)('playwright'));
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const OUT = process.env.SHOTS || '.shots';
mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:8765/';
const list = (name, all) => (process.env[name] ? process.env[name].split(',') : all);
const sizes = { phone: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 }, pc: { width: 1366, height: 800 } };
const games = { math: ['math-market', 'mathMarket', 'makeMathMarketRules'], english: ['english-village', 'englishVillage', 'makeEnglishVillageRules'], science: ['science-lab', 'scienceLab', 'makeScienceLabRules'], math5: ['math-town', 'mathTown', 'makeMathTownRules'] };
const errors = [];
const shots = new Set();
let papers = 0;
for (const size of list('SIZES', Object.keys(sizes))) for (const lang of list('LANGS', ['th', 'en'])) for (const style of list('STYLES', ['hands', 'choice'])) {
  const ctx = await browser.newContext({ viewport: sizes[size], isMobile: size === 'phone', hasTouch: size !== 'pc' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${size} ${page.url()}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()} ${r.url()}`); });
  async function scan(where) {
    const r = await page.evaluate(() => {
      const table = KK.strings.th, words = document.body.innerText.match(/[a-z]+(?:\.[\w-]+)+/gi) || [];
      const heads = new Set(Object.keys(table).map((k) => k.split('.')[0]));
      return { key: words.find((w) => heads.has(w.split('.')[0])), hole: /\{\w+\}/.exec(document.body.innerText)?.[0], bad: /undefined|NaN|\bnull\b|\[object/.exec(document.body.innerText)?.[0], over: document.documentElement.scrollWidth - innerWidth };
    });
    if (r.key || r.hole || r.bad) errors.push(`${size} ${lang} ${where}: ${r.key || r.hole || r.bad}`);
    if (r.over > 0) errors.push(`${size} ${lang} ${where}: ${r.over}px too wide`);
  }
  const shot = async (name) => { const f = `${size}-${lang}-${style}-${name}`; if (!shots.has(f)) { shots.add(f); await page.screenshot({ path: `${OUT}/exam-${f}.png`, fullPage: true }); } };
  const tap = (id) => page.locator(`[data-action="${id}"]:not([disabled])`).first().click();
  const saved = () => page.evaluate(() => KK.progress.store.all());

  for (const g of list('GAMES', Object.keys(games))) {
    const [dir, content, make] = games[g];
    await page.goto(`${BASE}index.html?zone=${content}&lang=${lang}`);
    await page.click(`[data-style="${style}"]`);
    assert.ok((await page.locator('[data-exam]').first().getAttribute('href')).includes('style=' + style), 'links carry the style');
    await scan('hub');
    await shot('hub-' + g);
    const ids = await page.$$eval('[data-exam]', (a) => a.map((x) => x.dataset.exam));
    assert.ok(ids.length > 8, 'papers in the hub');
    for (const id of list('PAPERS', ids)) {
      const where = `${g} ${id}`;
      papers++;
      await page.goto(`${BASE}games/${dir}/index.html?exam=${id}&lang=${lang}&seed=${papers * 7}`);
      assert.equal(await page.locator('.style.on').getAttribute('data-action'), 'style-' + style, 'the style chosen last is remembered');
      await tap('style-' + (style === 'hands' ? 'choice' : 'hands'));
      await tap('style-' + style);
      await scan(where + ' intro');
      await shot(g + '-intro');
      await tap('exam-start');
      const mock = !id.startsWith('test-');
      assert.equal(await page.locator('.timer').count(), mock ? 1 : 0, 'timer only on mock exams');
      const n = await page.evaluate(() => __GA__.state().tasks.length);
      // Answer all but the last two questions; every fourth answer is only started, so it is usually wrong.
      for (let j = 0; j < n - 2; j++) {
        const ids = await page.evaluate(([c, m, j]) => {
          const T = __GA__.state().tasks[j];
          if (T.options) return { kind: T.kind, mode: T.form, step: '', a: ['o:' + (j % 4 === 3 ? (T.want + 1) % 4 : T.want)] };
          const a = KK[m](KK.content[c]).stations[T.kind].solve(T);
          return { kind: T.kind, mode: T.mode || '', step: T.step || '', a: a.slice(0, a.indexOf('submit')) };
        }, [content, make, j]);
        await shot(`${g}-q-${ids.kind}-${ids.mode}${ids.step}`);
        await scan(`${where} q${j + 1} ${ids.kind}`);
        const press = j % 4 === 3 ? ids.a.slice(0, 1) : ids.a;
        await page.evaluate((press) => { for (const x of press) { const b = document.querySelector(`#app [data-action="${CSS.escape(x)}"]`); if (!b || b.disabled) throw new Error('no button ' + x); b.click(); } }, press);
        assert.equal(await page.evaluate(() => __GA__.state().fb), null, 'no feedback');
        if (style === 'choice') {
          assert.equal(await page.locator('.opt').count(), 4);
          assert.equal(await page.locator('.opt.on').count(), 1);
          assert.equal(await page.locator('.opt.right, .opt.no').count(), 0, 'nothing marked while working');
          if (j === 0) { await page.keyboard.press('3'); assert.equal(await page.evaluate(() => __GA__.state().tasks[0].pick), 2, 'keys 1 to 4'); await tap(ids.a[0]); }
        }
        if (j === 2) { // a refresh keeps the paper, the place and the running timer
          const before = await page.evaluate(() => __GA__.state());
          await page.goto(`${BASE}index.html?zone=${content}&lang=${lang}`);
          await scan('hub with an open exam');
          await tap('exam-continue');
          await page.waitForSelector('.qlist');
          const after = await page.evaluate(() => __GA__.state());
          assert.deepEqual(after.tasks, before.tasks, 'paper kept');
          assert.equal(after.i, 2);
        }
        await tap('exam-next');
      }
      if (mock && id === 'term2') { // run out of time while the page is closed
        await page.evaluate((c) => { const s = KK.progress.store, r = s.run(c + '.exam'); r.endsAt = Date.now() - 1000; s.saveRun(c + '.exam', r); }, content);
        await page.reload();
        await page.waitForSelector('.score');
        assert.ok((await page.evaluate(() => __GA__.state())).timeUp, 'handed in when the time is up');
      } else {
        await tap('exam-ask');
        await scan(where + ' confirm');
        await shot(g + '-confirm');
        await tap('exam-no');
        await tap('exam-ask');
        await tap('handin');
      }
      await scan(where + ' result');
      await shot(`${g}-result-${mock ? 'mock' : 'test'}`);
      const S = await page.evaluate(() => __GA__.state());
      assert.equal(await page.locator('.score').innerText().then((x) => x.replace(/\s/g, '')), `${S.score}/${n}`);
      assert.ok(S.score > 0 && S.score <= n - 2);
      assert.equal(S.style, style);
      if (style === 'choice' && !S.timeUp) assert.equal(S.score, [...Array(n - 2).keys()].filter((j) => j % 4 !== 3).length);
      const P = (await saved()).games[content];
      assert.equal(P.exams[0].exam, id);
      const count = P.exams.length;
      await page.reload(); // the result stays and is recorded once
      await page.waitForSelector('.score');
      assert.equal((await saved()).games[content].exams.length, count, 'recorded once');
      await tap('look0');
      for (let j = 0; j < n; j++) {
        const T = S.tasks[j];
        await scan(`${where} review ${j + 1}`);
        if (style === 'hands') await tap('show-right');
        else assert.equal(await page.locator('.opt.right').count(), 1, 'the right option is marked');
        await scan(`${where} answer ${j + 1} ${T.kind}`);
        await shot(`${g}-a-${T.kind}-${T.form || T.mode || ''}${T.step || ''}`);
        assert.equal(await page.locator('.reviewing button[data-action]:not([disabled])').count(), 0, 'nothing to press in review');
        if (j < n - 1) await tap('exam-next');
      }
      await tap('exam-back');
      const practice = page.locator('[data-action="practice"]').first();
      if (await practice.count()) {
        await practice.click();
        await page.waitForSelector('[data-action="submit"]');
        const topic = await page.evaluate(() => __GA__.state().topic);
        assert.ok(P.exams[0].kind === 'test' ? topic === id.slice(5) : P.exams[0].topics.some((x) => x.id === topic), 'practice opens the weak chapter');
      }
    }
  }
  await page.goto(`${BASE}index.html?lang=${lang}`);
  await page.locator('details summary').first().click();
  await scan('hub after exams');
  await shot('hub-after');
  await ctx.close();
}
await browser.close();
if (errors.length) { console.error([...new Set(errors)].slice(0, 30).join('\n')); process.exit(1); }
console.log(`ok: ${papers} exam papers played in the browser`);
