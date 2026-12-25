# Knowledge Kingdom (อาณาจักรแห่งความรู้): architecture

Browser learning games for Thai Prathom 4 (Mathematics, Science and English) and Prathom 5 (Mathematics so far).
Thai is the main UI language and English is the second one. No ads, no in-app purchases, no accounts,
no server. Progress stays in the browser on the student's device.

## 1. What we take from Game-Anything

[Game-Anything](https://github.com/HKUDS/Game-Anything) (HKUDS, MIT licence) is a harness that helps an AI
coding agent build browser learning games, plus 22 games built with it. Each game has the same layout:

| Game-Anything piece | What it does | What Knowledge Kingdom does with it |
| --- | --- | --- |
| `game/rules.js` | Pure rules: no DOM, no `Math.random`, no clock | **Adopted.** `games/<game>/rules.js` is pure and seeded |
| `ga-kernel.js` → `window.__GA__` | `reset / step / legalActions / state / snapshot / restore` | **Adopted** as `platform/kernel.js` (same API), so `ga verify` and agent play-testers can drive our games |
| `game/main.js` | View only: draws state, sends actions | **Adopted** |
| `design/knowledge.json` | Each deciding rule with its source and simplification boundary | **Adopted**, with curriculum indicator codes added |
| `requirements.json` + `ga verify` | Scripted state checks, playability, newcomer, "ground truth" checks | **Adopted as idea**: `tests/` checks curriculum limits, perfect play, random play |
| `i18n/<lang>.json` loaded with `fetch` | Message keys only in rules | Keys adopted; strings are `.js` files so games open from `file://` and offline |
| Templates and style packs (e.g. `room-management`) | Starting points for a genre | Not used at runtime; Math Market is close to the room-management genre |
| Node CLI, Chromium, Python toolchain | Authoring and verification | Optional for developers only; teachers and students need nothing installed |

What Game-Anything does not provide, and we add: a shared player profile across games, XP, levels,
missions and rewards, a kingdom hub, and a curriculum registry with limits the content must obey.

## 2. Layers

```
index.html                      Kingdom hub (zones, branches, lessons, missions, rewards, teacher panel)
platform/                       Subject-agnostic engine. Never mentions maths, science or English.
  kernel.js                     Seeded rules runner, window.__GA__ contract
  day.js                        Rules of a work day: job queue, hints, tries, stars, XP (pure)
  answers.js, answers-view.js, answers.css  Shared ways of answering: cards in places, cards in groups, on/off choices
  day-view.js, day.css          Screen shell of a work day: top bar, feedback, end screen, keyboard, saving
  stage.js                      What the work day and the exam screens share: DOM helpers, action buttons, station views
  exam.js                       Rules of an exam paper on top of the same stations (pure); exam-view.js, exam.css draw it
  progress.js                   Profile, XP → level, missions, rewards, per-skill stats, localStorage
  i18n.js                       t(key, vars), Thai default + English, shared number formats
  sound.js                      Synthesised sounds + English speech (browser voice)
  ui.css, hub.css, hub.js       Shared look and the hub
curriculum/
  th-p4-math.js                 Indicator codes (ค1.1 ป.4/…) + limits (max digits, decimal ops allowed)
  th-p4-english.js              Indicator codes (ต1.1 ป.4/…), DLTV lesson list, vocabulary limit
  th-p4-science.js              Indicator codes (ว1.2 ป.4/…), IPST lesson list
  th-p5-math.js                 Indicator codes (ค1.1 ป.5/…), IPST lesson list, limits
content/<game>/                 DATA ONLY: items, prices, branches (difficulty), missions, rewards, English lines, exam papers (exam.js)
games/<game>/
  rules.js                      What the game's stations share, on top of platform/day.js
  stations/<kind>.js            Pure rules for one station (gen, actions, check, reveal, solve)
  views/<kind>.js               How one station is drawn
  main.js, index.html, style.css Start-up, on top of platform/day-view.js
  ga.json, design/knowledge.json Game-Anything manifest + rule sources
i18n/th.js, i18n/en.js          Shared and maths UI words; english-village, science-lab and math-town.<lang>.js for the other games
tests/                          Rules, curriculum guard rails, progress, browser smoke test
```

Data flow: `content` + `curriculum` → `rules` (pure) → state + events → `main.js` draws it →
at the end of a day `progress.applyDay(profile, content.progression, state)` → localStorage.

Rules never touch storage, the DOM or the clock. Content never contains logic beyond sentence
builders for English. A curriculum designer can change prices, ranges, missions, rewards or wording
without reading game code, and the tests tell them if a change breaks a curriculum limit.

Grades: each land in `platform/hub.js` has a `grade`, and the hub shows one grade at a time. Every game has its own profile (XP, level,
missions) under its id, so adding a grade does not change what students have saved in another one. The `station.`, `skill.` and
`topic.` text keys are shared by all games, so new station and topic ids must differ from those of the other games.

## 3. Math Market

One work day is a queue of station jobs. Each is an action with a visible consequence, not a quiz.
In the hub the student picks a branch (difficulty) and a lesson: one IPST chapter (6 jobs from its
stations) or "all topics" (7-8 mixed jobs).

| Station | Player action | Maths | Indicators |
| --- | --- | --- | --- |
| 🏦 Market bank | Type a deposit written in words; add or subtract branch takings; round yearly sales | numbers over 100,000, +, −, rounding | ค1.1 ป.4/1, 4/2, 4/7, 4/8, 4/11 |
| 🧾 Checkout | Type the basket total on the register (qty × price, then add) | ×, two-step problems | ค1.1 ป.4/9, 4/10, 4/11 |
| 🪙 Change | Pick coins and notes from the drawer | − with baht and satang | ค1.1 ป.4/15, ค2.1 ป.3/1 |
| 📦 Stock room | Set how many trays/crates to fill with −/+1, 10, 100 | ÷ with remainder, estimation | ค1.1 ป.4/7, 4/9 |
| 🏷️ Price tags | Write the price of one piece of a multipack | exact ÷, check by × | ค1.1 ป.4/9 |
| ⏰ Work schedule | Turn a clock to when a job ends or must start; read a timetable and set how long a job took | time, hours and minutes | ค2.1 ป.4/1 |
| 🧁 Bakery | Cut whole cakes and 1/2…1/12 pieces into a box to match an order (3/4, 1 2/3, 7/4, 2 − 5/6…) | fractions, mixed numbers, + and − | ค1.1 ป.4/3, 4/4, 4/13, 4/14 |
| ⚖️ Scale | Put 0.050–1.000 kg bags on the scale to hit e.g. 1.375 kg | decimals to 3 places | ค1.1 ป.4/5, 4/6, 4/15 |
| 📐 Sign workshop | Turn a sign arm on a protractor to an exact angle or to a kind of angle | measuring and naming angles | ค2.1 ป.4/2, ค2.2 ป.4/1 |
| 🧱 Stall builder | Set width and length on a square-metre grid to match an area and/or fence length | area, perimeter, squares | ค2.1 ป.4/3, ค2.2 ป.4/2 |
| 📊 Sales report | Raise bars with ▲ ▼ on a 1/2/5/10/20/50 scale from a table (two-way on branch 3), then answer from the chart with the table hidden | bar charts, two-way tables | ค3.1 ป.4/1 |

Each station is a pair of small files: `stations/<kind>.js` (pure rules: gen, actions, apply, check,
reveal, solve) and `views/<kind>.js` (drawing only). `platform/day.js` is the shared core: the day plan, hints,
wrong-try counting, stars and events. `rules.js` adds money and the keypad. A new topic is one new pair plus content and strings.

Branches (difficulty): Village shop (running totals shown, small numbers, 10° and 5-minute steps) →
Fresh market (level 3, totals hidden, larger ranges, 1-minute and 1° steps) → Big mall (level 5,
7-digit numbers, satang prices, 0.050 kg bags, reflex angles, two-way tables).
English-speaking customers order in English at the checkout, scale and bank, with a 🔊 listen button and a
word list; the quantities are only in the English sentence.

Feedback: a wrong try says which way it is off ("too much change", "too early", "the area is 24 sq m,
too small"). A hint costs one star. After three wrong tries the game shows the working and moves on with
0 stars. Every finished job shows the number sentence for what the student just did.

Curriculum guard rails enforced by the generators and the tests: products ≤ 6 digits, dividend
≤ 6 digits, divisor ≤ 2 digits, decimals only added or subtracted (a satang price always has quantity 1,
because decimal multiplication is Prathom 5), weights ≤ 3 decimal places, all change payable in Thai money,
fraction denominators where one is a multiple of the other, bar values exact on the chart scale.

## 4. Progress, XP, missions, rewards

- XP: 5 per star, 2 per job, 5 per English customer, 20 for a passed day, plus mission XP.
- Levels 1–10 with Thai/English job titles; branches unlock at level 3 and 5.
- Missions count rule events (`change-ok`, `tray-ok`, `english-ok`, `day-perfect`…). Each pays XP and a
  shop decoration once.
- Saved in `localStorage` key `knowledge-kingdom.v1`. An unfinished day is saved after every action and
  can be continued after a refresh. The teacher panel exports the profile as JSON or erases it.

## 5. English Village (v0.5)

The student helps an English-speaking village for a day. Every job is an action that shows whether the English
was understood. Lessons follow the six units of the national DLTV course (อ14101); "all topics" mixes them.

| Station | Player action | English | Unit |
| --- | --- | --- | --- |
| 💬 Reception desk | Put word tiles in order to answer a visitor | questions and replies, word order | 1-6 |
| 🪧 Sign workshop | Spell the word for a picture with letter tiles | vocabulary | 1-6 |
| 🌳 Family tree | Put name cards on Mary's family tree | family words, my father's sister | 1 |
| 🏫 Classroom | Put things where the teacher says | on, under, in, next to, behind, between | 2 |
| 🗺️ Village map | Turn and walk block by block | places, turn left/right, between | 2 |
| ⏰ My day | Put activities on a timetable | routines, clock times, -s verbs | 2 |
| 🍽️ Restaurant | Fill a tray | food, amounts, "not three, four" | 3 |
| 🏥 Clinic | Tick symptoms, then fill in the advice card | I have a ..., should / shouldn't | 3 |
| 🎨 Clubs | Put friends in clubs from clues | likes, doesn't like, enjoys | 4 |
| 👕 Weather & clothes | Dress a friend | weather, clothes, colours | 5 |
| 🦁 Zoo | Feed every animal that fits | can / can't, have, eat | 5 |
| 🎉 Festival | Set the date, pack the box | ordinals, months, festivals, Visakha Bucha, the King's Birthday, Children's Day | 6 |
| 📖 Story corner | Put the pictures of a short story in order, then build the answer to a question | reading, past tense, sequence words, years | 1-6 |
| 🧺 Craft shop | Put products on the handmade or machine-made table | materials, handicrafts | 5 |
| 🌿 Herb garden | Pick the herbs the cook needs | Thai herbs, need / don't need, describing | 5 |
| ♻️ Recycling centre | Put rubbish in the right bin; sort ideas into Reduce, Reuse, Recycle | rubbish, colours, instructions | 5 |

Unit 5 is two lessons in the hub: weather, clothes and animals (`u5`), and crafts, herbs and recycling (`u5b`). "Story Time" (`stories`)
is a day of 4 stories. The 15 stories live in `content/english-village/stories.js`. Story text is never hidden.
Religious and royal days use only plain spare things in the box (`quiet` in `words.js`), and "Our King" states facts and years only.

Areas: Village Gate (short sentences, Thai labels) → Village Square (level 3, no labels, about a quarter of the
jobs outside the reception desk and sign workshop are listening jobs) → World Harbour (level 5, several sentences, clues, about half are listening jobs).
A listening job hides the text and speaks it with the browser's English voice. A hint shows the text and a word list.
If the device has no English voice the text is always shown. Four ways of answering (match, tiles, picks, sort) live in
`games/english-village/rules.js` and are shared by the stations.

Checked by `tests/english.test.mjs`: one clear answer per job, directions that lead to the target, club clues with one
solution, no unclear animal facts, at most 700 different words (700 now, so new words need old ones taken out; the curriculum expects about 550-700).

Not covered: speaking and reading aloud (the game cannot judge pronunciation), free writing, and some DLTV lessons (such as My Idol, Plants,
Food Group, Sports Day). Vocabulary for u5-04, u5-05 and u5-12 comes from the DLTV worksheets. The indicator wording was compared with a published school
curriculum document and lesson titles with dltv.ac.th (2026-12-22). No English textbook has been checked, so `verified` stays `false`.

## 6. Science Lab (v0.6)

The student helps in a lab for a day. The nine lessons are the nine chapters of the two IPST Prathom 4 science books; "all topics" mixes them.
All 16 science indicators (2560 revision) and every IPST lesson title have at least one station; a test checks this.

| Station | Player action | Lesson | Indicators |
| --- | --- | --- | --- |
| measure | Pick the tool, then read its scale | s1 | ว2.1-ป4/4 |
| fair | Change set B until only one thing differs, say what to measure, conclude from the result | s1 | ว2.1-ป4/2 |
| notes | Sort notes into observation, inference, prediction | s1 | ว2.1-ป4/2 |
| living | Classify: plant / animal / neither, flowering or not, backbone or not | s2 | ว1.3-ป4/1, 4/2, 4/3 |
| mystery | Scan a few features, name the group, find two more members | s2 | ว1.3-ป4/4 |
| plant | Label a plant or a flower, match parts and jobs, order a process | s3 | ว1.2-ป4/1 |
| leaf | Drop iodine, find starch | s3 | ว1.2-ป4/1 |
| weigh | Read a spring scale, load it to a weight, work out a weight from a mass | s4 | ว2.2-ป4/2 |
| fall | Turn arrows the way things fall around the Earth | s4 | ว2.2-ป4/1 |
| cart | Order loaded carts by how easy they are to start or stop | s4 | ว2.2-ป4/3 |
| light | Hold things in front of a candle, choose a sheet for a job | s5 | ว2.3-ป4/1 |
| bench | Test heat, electricity and elasticity; order hardness from scratch marks | s6 | ว2.1-ป4/1, 4/2 |
| product | Choose a material for each part of a product | s6 | ว2.1-ป4/1 |
| matter | Sort by state, tick a table of properties | s7 | ว2.1-ป4/3 |
| pour | Pour a liquid, sink a stone, fill a flask with air | s7 | ว2.1-ป4/3, 4/4 |
| moon | Show, predict or order Moon shapes; place the Moon in a model | s8 | ว3.1-ป4/2 |
| sky | Put times on the Moon's path | s8 | ว3.1-ป4/1 |
| planets | Order planets by distance or year, race one against the Earth | s9 | ว3.1-ป4/3 |
| space | Sort the members of the solar system | s9 | ว3.1-ป4/3 |

Areas: Science classroom (every card can be tested) → Laboratory (level 3, few tests, more jobs) → Research station (level 5, examples
students often get wrong such as bat, shark, fog or pencil lead, and jobs with more steps). `rules.js` adds four ways of answering:
`order`, `lab` (sorting with a machine that can test a limited number of cards), `dial` and `one`. Each finished job shows one English science word.

Checked by `tests/science.test.mjs` (53,700 jobs): one answer per job, one material per product part, scratch marks that give one order,
readings that fall on a mark, no empty group, Moon and sky patterns, both languages complete.

Sources (2026-12-23): lesson titles from proj14.ipst.ac.th; parts of the IPST teacher guides that could be read online (classifying, leaves and
flowers, spring scale, light, hardness, heat conduction, solids, the Moon's misconceptions); planet years from NASA Space Place. The indicator wording
was compared only in paraphrase, and the guide pages on elasticity, electricity, Moon phases and the solar system could not be read, so
`verified` stays `false`. Simplifications are listed in `games/science-lab/design/knowledge.json`.

Not covered: hands-on investigations, classroom discussion (ว2.1 ป.4/2 is practised only as reasoning from results), weighing gases,
the level surface of liquids, and computing science (ว4.2), which has its own IPST book.

## 7. Math Town, Prathom 5 (v0.9)

The student helps a town for a day. The eight lessons are the eight chapters of the two IPST Prathom 5 maths books; "all topics" mixes them.
All 19 maths indicators (2560 revision) have at least one station; a test checks this.

| Station | Player action | Lesson | Indicators |
| --- | --- | --- | --- |
| rank | Put fractions and mixed numbers in order | m1 | ค1.1 ป.5/3 |
| juice | Choose a common denominator, then fill the bar for a sum or difference | m1 | ค1.1 ป.5/3 |
| cup | Type a fraction: part of an amount, ×, ÷, two steps | m1 | ค1.1 ป.5/4, 5/5 |
| post | Drive to a fraction or a rounded decimal on a number line | m2 | ค1.1 ป.5/1 |
| cloth | × and ÷ with decimals, two-step problems | m2 | ค1.1 ป.5/6, 5/7, 5/8 |
| parcel | Add, subtract and pack weights, lengths and volumes in mixed units | m2 | ค2.1 ป.5/1, 5/2 |
| graph | Draw a line graph from a table, then read it | m3 | ค3.1 ป.5/1 |
| bars | Draw paired bars, also on a broken axis, then read them | m3 | ค3.1 ป.5/2 |
| ratio | Find the value of one, then of many (บัญญัติไตรยางศ์) | m4 | ค1.1 ป.5/2 |
| tiles | Tile a floor of 100 squares to a percentage | m5 | ค1.1 ป.5/9 |
| sale | Percentage of an amount, discount, profit, loss | m5 | ค1.1 ป.5/9 |
| cross | Find alternate and interior angles, sort pairs that make parallel lines | m6 | ค2.2 ป.5/1 |
| rail | Turn or move a rail until it is parallel | m6 | ค2.2 ป.5/1 |
| quad | Tap every quadrilateral with a property | m7 | ค2.2 ป.5/2 |
| build | Set sides, angle or diagonals of a quadrilateral | m7 | ค2.2 ป.5/3 |
| land | Perimeter and area of parallelograms and rhombuses | m7 | ค2.1 ป.5/4 |
| prism | Sort prisms from other solids, count faces, edges and corners | m8 | ค2.2 ป.5/4 |
| tank | Volume, capacity in litres, water level | m8 | ค2.1 ป.5/3 |

Districts: three levels of difficulty, opened at level 3 and 5 as in the other games. `rules.js` has three ways of answering: `num` (keypad, kept in thousandths so decimal
checks are exact), `frac` (whole, numerator and denominator boxes; any equal value is right) and `knobs` (+ and − buttons). A job can have
steps (`T.steps`). Each finished job shows one English maths word. There are no English-speaking customers here yet.

Checked by `tests/town.test.mjs`: every answer is worked out again from the words of the question.

Sources (2026-12-25): lesson titles from proj14.ipst.ac.th (p5, books 1 and 2); indicators from a published copy of the 2560 indicators. The book
pages themselves were not checked, so `verified` stays `false`. Simplifications are in `games/math-town/design/knowledge.json`.

Not covered: mixed operations without brackets (B1 #27), drawing kites and trapezoids (B2 #33-34), the area of a trapezoid (B2 #42),
drawing solids on dotted paper (B2 #52), and work with real ruler, set square and protractor.

## 8. Exams (v0.7, four choices v0.8)

The hub's exam room has, for every game, timed mock exams (term 1, term 2: 20 questions in 40 minutes; whole year: 30 questions in
60 minutes) and one untimed chapter test per lesson (10 questions; 6 for Story Time). Opened with `?exam=<paper id>` on the game's page.

- **Same stations, exam rules.** `platform/exam.js` builds a paper from `C.exam` and calls each station's `gen`, `actions`, `apply` and
  `check`, so a new station or grade gets exams without new code. No hint, no Check button, no running totals (`live` is off), no
  English-speaking customers in maths. Questions can be done in any order and changed until the paper is handed in.
- **Two styles.** The student picks one on the start page or in the exam room (`&style=hands` or `&style=choice`; remembered). *Hands-on* is the
  station job itself. *4 choices* turns the same job into a question with four options: one maker per station in
  `content/<game>/choices.js` gives the question, the right answer and believable wrong ones, and `platform/choice.js` places them so ก ข ค ง
  are right equally often. A question can show a picture: the station's view draws it (`figure`, or its first panel).
  A new station needs a maker there; `tests/choice.test.mjs` fails without one.
- **One question, one mark.** A job with several steps (checkout, chart, story, clinic, fair test, measuring, mystery) gives one question
  per step, with the earlier steps already solved. No two questions on a paper are the same.
- **Difficulty** is mixed from all three branches (30 / 40 / 30 %), whatever the student has unlocked.
- **Timer.** Rules have no clock: the view keeps a deadline and sends `timeup`. The deadline is a clock time, so closing the page does not
  stop it. The paper is saved after every action, apart from an unfinished work day.
- **Result.** Score, time used, marks per chapter (per kind of job in a chapter test), practice links for chapters under 70 %, and every question
  with the student's answer and the right one. Results are kept in `profile.exams` (last 50) and listed for teachers and parents.
  Exams give 3 XP per right answer and do not count for missions.
- **To change** question counts, minutes, chapters, difficulty or the pass mark (50 %), edit `content/<game>/exam.js`.

`tests/exam.test.mjs` takes papers of every game (blank, perfect and random). `tests/choice.test.mjs` does the same for four choices: four different
options, one right, no repeats, and most maths answers worked out again from the question's own words. `tests/browser.exam.mjs` takes every paper through the real buttons.
Not a copy of any school's or O-NET's paper: the questions are the game's own.

## 9. Prathom 4 maths content review against textbooks

Checked on 2026-12-21 against the IPST (สสวท.) Prathom 4 Math lesson lists (proj14.ipst.ac.th, Book 1 and
Book 2). Those pages list lesson titles and videos, not the book text, so the check covers topics, order and
number ranges, not page-level wording. Each station names its lessons in `content/math-market/levels.js`
(`textbook`), and `curriculum/th-p4-math.js` keeps the lesson titles. The hub's teacher panel lists them.

| Station | IPST lessons | Result |
| --- | --- | --- |
| Checkout | B1 #24, #26 (multi-digit ×), #43 (brackets), #50, #52 (two-step problems); B2 #24-25 (2-place decimal +) | Matches |
| Change | B2 #27-28 (decimal − with and without regrouping) | Matches; money itself is a P.3 context |
| Stock room | B1 #31-32 (long division, 2-digit divisor), #38 (product closest to a given number), #40 | Matches; #38 is exactly the tray mechanic |
| Price tags | B1 #35 (× and ÷ relationship), #37 (unknown in a ÷ sentence), #41 | Matches |
| Scale | B2 #19-21 (decimals with 1, 2, then 3 places for quantities), #23, #26, #29 | **Changed**: branches now use 1, 2, then 3 decimal places |
| Bank (v0.3) | B1 #1-2, #6, #8 (reading, writing, place value), #10-11 (compare), #16 (rounding), #19 (+ − of big numbers) | New |
| Work schedule (v0.3) | B1 #58, #60, #62-64 (time, durations, timetables) | New |
| Bakery (v0.3) | B2 #1, #5-7 (fractions, mixed numbers), #13 (+ with one denominator a multiple of the other), #15, #17-18 (−, word problems) | New |
| Sign workshop (v0.3) | B2 #36-41 (measure, draw, name angles) | New |
| Stall builder (v0.3) | B2 #42, #45, #50-51, #53 (rectangles, perimeter, area) | New |
| Sales report (v0.3) | B2 #56-60 (bar charts, two-way tables) | New |

Not covered yet: averages (B1 #55-56), diagonals and square-wa units (B2 #43, #46, #48, #52), school timetable reading (B1 #61).
Still open: how the book writes a remainder (the game shows `150 ÷ 12 = 12 เศษ 6`), and Book 1 also teaches
short division and 3-digit divisors (#29, #33-34), which the game leaves out to stay within the indicator's 2-digit limit.
`verified` stays `false` until a teacher checks the book pages.

## 10. Running and testing

- Play: open `index.html` from any static server (or the published link). No build step.
- `npm test`: generates 15,540 jobs across all branches and lessons and checks the limits; plays perfect
  days (must win with full stars), three wrong tries on every station (must show the working) and random
  days (must always end); checks textbook ids, Thai/English number words, missions and levels.
- `npm test` also runs the English Village checks (48,300 jobs, section 5) and the Science Lab checks (53,700 jobs, section 6).
- `npm test` also runs the Math Town checks (section 7) and ends with the exam checks (section 8).
- `tests/browser.smoke.mjs`: plays every lesson of every game on every branch through the real buttons at phone, tablet
  and PC sizes (with a hint and a wrong try on each job) and fails on page errors, untranslated text and
  sideways scrolling.
