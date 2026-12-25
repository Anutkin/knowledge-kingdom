// Loads the browser scripts into a plain object so Node can run the pure rules.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export function load() {
  const ctx = { console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  const scripts = (dir) => fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.js')).map((f) => dir + '/' + f);
  const content = (g) => scripts('content/' + g).sort((a, b) => a.endsWith('/choices.js') - b.endsWith('/choices.js')); // uses the other files
  for (const f of ['platform/kernel.js', 'platform/day.js', 'platform/exam.js', 'platform/choice.js', 'platform/answers.js', 'curriculum/th-p4-math.js', 'content/math-market/items.js',
    'content/math-market/levels.js', 'content/math-market/progression.js', 'content/math-market/numbers.js',
    'content/math-market/english.js', 'content/math-market/exam.js', 'content/math-market/choices.js', ...scripts('games/math-market/stations'), 'games/math-market/rules.js',
    'curriculum/th-p4-english.js', ...content('english-village'), ...scripts('games/english-village/stations'), 'games/english-village/rules.js',
    'curriculum/th-p4-science.js', ...content('science-lab'), ...scripts('games/science-lab/stations'), 'games/science-lab/rules.js',
    'curriculum/th-p5-math.js', ...content('math-town'), ...scripts('games/math-town/stations'), 'games/math-town/rules.js',
    'i18n/th.js', 'i18n/en.js', 'i18n/exam.th.js', 'i18n/exam.en.js', 'i18n/english-village.th.js', 'i18n/english-village.en.js', 'i18n/science-lab.th.js', 'i18n/science-lab.en.js', 'i18n/math-town.th.js', 'i18n/math-town.en.js', 'platform/progress.js']) {
    if (fs.existsSync(path.join(root, f))) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  }
  return ctx.KK;
}
