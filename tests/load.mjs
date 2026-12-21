// Loads the browser scripts into a plain object so Node can run the pure rules.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export function load() {
  const ctx = { console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  const stations = fs.readdirSync(path.join(root, 'games/math-market/stations')).filter((f) => f.endsWith('.js')).map((f) => 'games/math-market/stations/' + f);
  for (const f of ['platform/kernel.js', 'curriculum/th-p4-math.js', 'content/math-market/items.js',
    'content/math-market/levels.js', 'content/math-market/progression.js', 'content/math-market/numbers.js',
    'content/math-market/english.js', ...stations, 'games/math-market/rules.js', 'platform/progress.js']) {
    if (fs.existsSync(path.join(root, f))) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  }
  return ctx.KK;
}
