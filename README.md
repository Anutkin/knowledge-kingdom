# อาณาจักรแห่งความรู้ · Knowledge Kingdom

Browser learning games for Thai Prathom 4 and 5 (ป.4-5). The student picks a grade first.

Prathom 4:

- **ตลาดคณิตหรรษา (Math Market)**: a supermarket simulation covering the Prathom 4 maths topics in the IPST books.
- **หมู่บ้านภาษาอังกฤษ (English Village)**: a village-helper game covering the six units of the DLTV Prathom 4 English course, with 15 short reading stories.
- **ห้องทดลองวิทยาศาสตร์ (Science Lab)**: a lab-helper game covering the nine chapters of the IPST Prathom 4 science books.

Prathom 5:

- **เมืองช่างคณิต (Math Town)**: a town-helper game covering the eight chapters of the IPST Prathom 5 maths books.

Every game also has an exam room: timed mock exams and a test for each chapter, with a score, weak topics and answers.
The student chooses hands-on questions or a normal paper with four choices.

- Open `index.html` (via any static web server) → pick a grade, a land, an area and a lesson → start the work day.
- Thai UI by default, English switch in the hub, `?lang=en` on any page.
- Works on phone, tablet and PC browsers. No ads, no purchases, no accounts; progress is saved on the device.
- `npm test` runs the rules and curriculum checks. `tests/browser.smoke.mjs` plays every lesson in a real browser.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design and how it builds on
[Game-Anything](https://github.com/HKUDS/Game-Anything).
