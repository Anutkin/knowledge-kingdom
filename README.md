# อาณาจักรแห่งความรู้ · Knowledge Kingdom

Browser learning games for Thai Prathom 4 (ป.4). First prototype: **ตลาดคณิตหรรษา (Math Market)**,
a supermarket simulation covering the Prathom 4 maths topics in the IPST books: big numbers, ×/÷,
time, fractions, decimals, angles, rectangles and bar charts.

- Open `index.html` (via any static web server) → pick a branch and a lesson → start the work day.
- Thai UI by default, English switch in the hub, `?lang=en` on any page.
- Works on phone, tablet and PC browsers. No ads, no purchases, no accounts; progress is saved on the device.
- `npm test` runs the rules and curriculum checks. `tests/browser.smoke.mjs` plays every lesson in a real browser.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design and how it builds on
[Game-Anything](https://github.com/HKUDS/Game-Anything).
