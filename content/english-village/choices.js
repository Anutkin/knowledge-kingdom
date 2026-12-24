// Four-choice questions for English Village: wording, wrong answers and one maker per station (see platform/choice.js).
// The English text to read comes from the station's own job. Instructions are in the UI language, questions about a text in English.
(function (root) {
  const KK = root.KK;
  const C = KK.content.englishVillage;
  const { L, odd } = KK.choice;

  // What kind of reply each question at the reception desk asks for. Two questions that share a kind never lend each other
  // a wrong answer, so a wrong option can not be right by accident.
  const REPLY = {
    "What's your name?": 'name', 'How old are you?': 'age', 'Who is he?': 'who', 'Where are you from?': 'from place', 'How many people are there in your family?': 'count',
    'What does your sister look like?': 'looks', 'What do you do at home?': 'act', 'Where does your father work?': 'place', 'How do you help at home?': 'act', 'Do you have any brothers or sisters?': 'count yesno',
    "What's this?": 'thing', 'Where is the book?': 'place', "What's your favourite subject?": 'like', 'What time do you have lunch?': 'time', 'What is the rule in the library?': 'should',
    'How many chairs are there?': 'count', 'How can I get to the English room?': 'place', 'Where is the art room?': 'place', 'What are the students doing?': 'doing',
    "What's the matter?": 'ill', 'What would you like?': 'want like', 'How do you feel?': 'ill', 'Are you all right?': 'ill yesno', 'I have a toothache.': 'should ill', 'What did you have for dinner?': 'ate want',
    "I'm tired every morning.": 'should ill', 'How can I stay healthy?': 'should', 'What should I do first?': 'should',
    'Can you swim?': 'yesno', 'What do you like?': 'like want act', 'What can he do?': 'can', 'What do you do in your free time?': 'act like', 'What is she doing?': 'doing', 'Can your brother dance?': 'yesno can',
    'Where did you go last weekend?': 'place', 'What are you going to do tomorrow?': 'act like want', "What's on TV tonight?": 'tv',
    "What's the weather like?": 'weather', 'What animal is it?': 'thing', 'What does a cow eat?': 'eats', "What's the weather like in winter?": 'weather', 'What is he wearing?': 'wears', 'Can a penguin fly?': 'yesno can',
    'How can we save energy?': 'should', 'Why do you need an umbrella?': 'because', 'What does an elephant look like?': 'looks',
    'What is it?': 'thing', 'What herb is this?': 'thing', 'Where does the can go?': 'place', 'Is it handmade or machine-made?': 'made', 'How can we reuse a bottle?': 'should', 'Do you need a plastic bag?': 'yesno want',
    'What is this umbrella made of?': 'made thing', 'What do you need for the soup?': 'want', 'Why should we recycle?': 'because',
    'What day is it today?': 'date', 'What do you do on Visakha Bucha Day?': 'act', 'When did the volunteer project start?': 'date time', 'When is your birthday?': 'date time', 'Happy birthday! This is for you.': 'thanks',
    'What do you want for your party?': 'want like', 'When is Songkran Day?': 'date time', 'What do people do on Loy Krathong?': 'act', 'What do you do on Songkran?': 'act', 'What do children do on Halloween?': 'act',
    "What do you do on New Year's Day?": 'act', 'What do people do at Christmas?': 'act',
  };
  // Wrong answers to the question of each story.
  const STORY = {
    'Mali at Home': ['She cleans the classroom.', 'She cleans her school bag.', 'She cleans the park.'],
    'Goldilocks and the Three Bears': ['The three bears ate the porridge.', 'Her mother ate the porridge.', 'Her father ate the porridge.'],
    'Where Is My Pencil?': ['It is under the desk.', 'It is in his school bag.', 'It is on the chair.'],
    "Let's Go Camping!": ['They cooked rice on a fire.', 'They cooked fish on a fire.', 'They cooked eggs on a fire.'],
    'Too Many Sweets': ['He goes to a library.', 'He goes to a market.', 'He goes to a zoo.'],
    'Soup for Grandmother': ['Because she had a toothache.', 'Because she was tired.', 'Because she cooked the soup.'],
    'Good Dog!': ['It goes under a tree.', 'It goes into the house.', 'It goes into a box.'],
    'The Amusement Park': ['She ate a big cake.', 'She ate a sandwich.', 'She ate fried rice.'],
    'A Hot Day': ['The tiger is wet and happy.', 'The dog is wet and happy.', 'The duck is wet and happy.'],
    'The Rabbit and the Turtle': ['It slept in a bed.', 'It walked and walked.', 'It won the race.'],
    'The Old Bottle': ['She puts some water in it.', 'She puts a pencil in it.', 'She puts a balloon in it.'],
    'Our Clean River': ['They picked up books and pencils.', 'They picked up flowers.', 'They picked up old shoes.'],
    "Children's Day": ['Krit takes the balloon.', 'His father takes the balloon.', 'A lion takes the balloon.'],
    'Visakha Bucha Day': ['We walk around the temple two times.', 'We walk around the temple four times.', 'We walk around the temple five times.'],
    'Our King': ['They play football in the park.', 'They cook noodles for the students.', 'They read books in the library.'],
  };
  // Swapping one of these words with a neighbour always breaks the sentence.
  const SMALL = ['a', 'an', 'the', 'my', 'his', 'her', 'is', 'am', 'are', 'can', 'to', 'in', 'on', 'at', 'for', 'of', 'from', 'would', 'should', 'does', 'do'];

  const READ = L('อ่านแล้วเลือกคำตอบที่ถูกต้อง', 'Read and choose the right answer.');
  const read = (T, more) => Object.assign({ q: READ, text: T.lines, listen: T.listen }, more);
  const by = (T, slot) => T.cards[T.want[slot]]; // the card that belongs in a place
  const filled = (T) => T.want.map((c, j) => j).filter((j) => T.want[j] !== null);

  C.choices = {
    talk(t, T, { level }) {
      const x = C.talks[T.talk];
      if (t.chance(level === 1 ? 0.8 : 0.6)) {
        const kinds = REPLY[x.ask].split(' ');
        const others = t.shuffle(C.talks.filter((y) => y !== x && !REPLY[y.ask].split(' ').some((k) => kinds.includes(k))));
        const start = (y) => y.say.split(' ')[0] === x.say.split(' ')[0];
        return { form: 'reply', q: L('เลือกคำตอบที่เหมาะกับคำพูดนี้', 'Choose the best reply.'), text: [x.ask], right: x.say, wrong: others.filter(start).concat(others.filter((y) => !start(y))).map((y) => y.say) };
      }
      const words = x.say.replace(/[.!?]$/, '').split(' '), end = x.say.slice(-1), ok = [x.say].concat(x.alt || []).map((s) => s.toLowerCase());
      const spots = t.shuffle(words.slice(1).map((_, i) => i).filter((i) => i > 0 && (SMALL.includes(words[i].toLowerCase()) || SMALL.includes(words[i + 1]?.toLowerCase())) && !words[i].endsWith(',')));
      const wrong = spots.map((i) => { const w = words.slice(); [w[i], w[i + 1]] = [w[i + 1], w[i]]; return w.join(' ') + end; }).filter((s) => !s.includes('undefined') && !ok.includes(s.toLowerCase()));
      return { form: 'order', q: L(`ประโยคใดเรียงคำถูกต้องและมีความหมายว่า "${x.th}"`, 'Which sentence has the words in the right order?'), right: x.say, wrong };
    },

    spell(t, T) {
      const list = C.spelling[T.unit], [w, th, pic] = list[T.index];
      if (t.chance(0.5)) {
        const far = (a) => !a.includes(th) && !th.includes(a);
        const others = t.shuffle(Object.values(C.spelling).flat().filter((x) => x[0] !== w && far(x[1])));
        const near = others.filter((x) => list.includes(x));
        return { form: 'meaning', q: L(`คำว่า "${w}" ตรงกับข้อใด`, `Which picture goes with "${w}"?`), right: L(th, pic), wrong: near.concat(others).filter((x) => x[2] !== pic).map((x) => L(x[1], x[2])) };
      }
      const V = 'aeiou', bad = [];
      for (let i = 0; i < w.length; i++) {
        if (i && i < w.length - 1 && w[i] !== w[i + 1]) bad.push(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
        if (i && V.includes(w[i])) bad.push(w.slice(0, i) + t.pick([...V].filter((c) => c !== w[i])) + w.slice(i + 1));
        if (i && w.length > 3) bad.push(w.slice(0, i) + w.slice(i + 1));
      }
      const real = Object.values(C.spelling).flat().map((x) => x[0]);
      return { form: 'spelling', q: L(`${pic} "${th}" สะกดเป็นภาษาอังกฤษอย่างไร`, `${pic} Which word has the right spelling?`), right: w, wrong: t.shuffle(bad.filter((x) => !real.includes(x))) };
    },

    family(t, T) {
      const j = t.pick(filled(T)), who = T.slots[j];
      if (t.chance(0.6)) return read(T, { form: 'who', ask: `Who is Mary's ${who}?`, right: by(T, j), wrong: t.shuffle(T.cards) });
      return read(T, { form: 'relation', ask: `Who is ${by(T, j)}?`, right: `Mary's ${who}`, wrong: t.shuffle(T.slots.filter((s) => s !== who)).map((s) => `Mary's ${s}`) });
    },

    room(t, T) {
      const j = t.pick(filled(T)), thing = C.things[by(T, j)], many = thing.en === 'scissors', at = (s) => C.spots[s].where;
      if (t.chance(0.5)) return read(T, { form: 'where', ask: `Where ${many ? 'are' : 'is'} the ${thing.en}?`, right: at(T.slots[j]), wrong: t.shuffle(T.slots).concat(t.shuffle(Object.keys(C.spots))).map(at) });
      const show = (id) => L(C.things[id].th, `${C.things[id].emoji} ${C.things[id].en}`);
      return read(T, { form: 'what', ask: `What is ${at(T.slots[j])}?`, right: show(by(T, j)), wrong: t.shuffle(T.cards.filter((c) => c !== by(T, j))).concat(t.shuffle(Object.keys(C.things))).map(show) });
    },

    walk(t, T, { level }) {
      if (T.mode === 'go') return null; // names the place already
      const goal = T.map[T.ty * T.cols + T.tx], en = (id) => C.places[id].en;
      const show = (id) => (level === 1 ? L(`${C.places[id].en} (${C.places[id].th})`, en(id)) : en(id));
      return read(T, { form: T.mode, q: T.mode === 'follow' ? L('เริ่มที่ลูกศรในแผนที่ เดินตามคำบอก จะไปถึงที่ใด', 'Start at the arrow and follow the directions. Where are you now?') : L('ดูแผนที่แล้วหาสถานที่ที่เขาบอก', 'Look at the map and find the place.'),
        fig: Object.assign({}, T, { live: level === 1 }), right: show(goal), wrong: t.shuffle(T.map.filter((x) => x !== goal)).map(show) });
    },

    day(t, T, { cfg }) {
      const j = t.pick(filled(T)), r = C.routine.find((x) => x.id === by(T, j)), say = (m) => C.say.time(m, cfg.ampm);
      const name = /^\w+/.exec(T.lines[0].replace("Hello, I'm ", ''))[0];
      const base = (x) => x.i.slice(2).replace('my ', '');
      if (t.chance(0.5)) {
        const m = T.times[j], near = T.times.concat(m + 60, m - 60, cfg.minutes.length > 1 ? [m + 30, m - 30] : m + 120).flat().concat(cfg.ampm ? (m + 720) % 1440 : []);
        return read(T, { form: 'time', ask: `What time does ${name} ${base(r)}?`, right: 'At ' + say(m), wrong: t.shuffle(near.filter((x) => x !== m && x > 0 && x < 1440)).map((x) => 'At ' + say(x)) });
      }
      const show = (x) => L(`${x.emoji} ${x.th}`, `${x.emoji} ${base(x)}`);
      const mine = T.cards.map((id) => C.routine.find((x) => x.id === id));
      return read(T, { form: 'what', ask: `What does ${name} do at ${say(T.times[j])}?`, right: show(r), wrong: t.shuffle(mine).concat(t.shuffle(C.routine)).filter((x) => x !== r).map(show) });
    },

    cafe(t, T) {
      const ids = Object.keys(T.want), pic = (w) => Object.keys(w).filter((k) => w[k] > 0).map((k) => `${C.menu[k].emoji} × ${w[k]}`).join(',  ');
      const change = (f) => { const w = Object.assign({}, T.want); f(w); return pic(w); };
      const other = t.pick(T.menu.filter((k) => !ids.includes(k))), [a, b] = t.shuffle(ids);
      const wrong = [change((w) => { w[a] += 1; }), change((w) => { w[b] += w[b] > 1 ? -1 : 2; }), change((w) => { [w[a], w[b]] = [w[b], w[a]]; }), change((w) => { delete w[b]; w[other] = T.want[b]; }), change((w) => { w[a] += 2; w[b] += 1; })];
      return read(T, { form: 'order', ask: 'What does the customer want?', right: pic(T.want), wrong: t.shuffle(wrong) });
    },

    clinic(t, T, { station }) {
      if (T.step === 'symptom') {
        const all = Object.keys(C.symptoms), show = (list) => L(list.map((s) => `${C.symptoms[s].emoji} ${C.symptoms[s].th}`).join(' '), list.map((s) => C.symptoms[s].emoji + ' ' + C.symptoms[s].en).join(' + '));
        const rest = t.shuffle(all.filter((s) => !T.sick.includes(s))), order = (l) => all.filter((s) => l.includes(s));
        const wrong = T.sick.length === 1 ? rest.map((s) => [s]) : [[T.sick[0], rest[0]], [T.sick[1], rest[1]], [rest[2], rest[3]], [T.sick[0], rest[4]]];
        return read(T, { form: 'ill', ask: "What's the matter?", right: show(order(T.sick)), wrong: wrong.map((l) => show(order(l))) });
      }
      const yes = t.chance(0.5), good = yes ? T.yes : T.no, bad = yes ? T.no : T.yes, show = (a) => L(`${C.advice[a].emoji} ${C.advice[a].th}`, `${C.advice[a].emoji} ${C.advice[a].en}`);
      return read(T, { form: yes ? 'should' : 'shouldnt', text: T.doctor, ask: yes ? 'What should the patient do?' : "What shouldn't the patient do?", right: show(t.pick(good)), wrong: bad.concat(t.shuffle(T.advice.filter((a) => !good.includes(a) && !bad.includes(a)))).concat(t.shuffle(Object.keys(C.advice).filter((a) => !good.includes(a)))).map(show) });
    },

    club(t, T) {
      const told = filled(T).filter((j) => T.lines.some((l) => l.includes(by(T, j)) && l.includes(C.hobbies[T.slots[j]].en))); // some lines only say what a friend does not like
      const j = t.pick(told), name = by(T, j), show = (id) => L(`${C.hobbies[id].emoji} ${C.hobbies[id].th}`, `${C.hobbies[id].emoji} ${C.hobbies[id].en}`);
      if (T.cards.length > 3 && t.chance(0.5)) return read(T, { form: 'who', ask: `Who likes ${C.hobbies[T.slots[j]].en}?`, right: name, wrong: t.shuffle(T.cards) });
      return read(T, { form: 'likes', ask: `What does ${name} like?`, right: show(T.slots[j]), wrong: t.shuffle(T.slots.filter((s) => s !== T.slots[j])).concat(t.shuffle(Object.keys(C.hobbies))).map(show) });
    },

    dress(t, T, { level }) {
      const ids = Object.keys(T.want), id = t.pick(ids), it = C.clothes[id], colors = Object.keys(C.colors);
      const name = /^(\w+) is/.exec(T.lines[1])[1];
      const spare = t.shuffle(ids.filter((x) => x !== id).map((x) => T.want[x])).concat(t.shuffle(colors)).filter((c) => c !== T.want[id]);
      if (t.chance(0.5)) return read(T, { form: 'colour', ask: `What colour ${it.many ? 'are' : 'is'} the ${it.en}?`, right: L(C.colors[T.want[id]].th, T.want[id]), wrong: spare.map((c) => L(C.colors[c].th, c)) });
      const other = t.pick(Object.keys(C.clothes).filter((x) => !ids.includes(x))), say = (c, x) => C.say.colored(c, C.clothes[x]);
      return read(T, { form: 'has', ask: `What does ${name} have today?`, right: say(T.want[id], id), wrong: [say(spare[0], id), say(T.want[id], other), say(spare[level > 1 ? 1 : 2], id), say(spare[3], other)] });
    },

    zoo(t, T, { station }) {
      const [a, b] = T.facts.map((f) => C.facts[f]);
      const want = odd(t, Object.keys(C.animals).filter((x) => station.fits(x, T.facts) !== null), (x) => station.fits(x, T.facts));
      const near = want.wrong.filter((x) => T.facts.some((f) => station.fits(x, [f]))); // fits one of two facts
      const show = (x) => `${C.animals[x].emoji} ${C.animals[x].en}`;
      return { form: 'fact', q: L('อ่านคำถามแล้วเลือกสัตว์ที่ถูกต้อง', 'Read the question and choose the right animal.'), text: [`Which animals ${a.en}${b ? ` ${b.neg ? 'but' : 'and'} ${b.en}` : ''}?`], right: show(want.right), wrong: near.concat(want.wrong).map(show) };
    },

    festival(t, T) {
      const show = (p) => L(`${C.party[p].emoji} ${C.party[p].th}`, `${C.party[p].emoji} ${C.party[p].en}`);
      if (T.date && t.chance(0.5)) {
        const [m, d] = T.date, day = (mm, dd) => L(`${dd} ${C.monthsTh[mm - 1]}`, `${dd} ${C.months[mm - 1]}`), fit = (mm, dd) => dd >= 1 && dd <= C.monthDays[mm - 1];
        const mm = (k) => (m - 1 + k + 12) % 12 + 1;
        const near = [[mm(1), d], [mm(-1), d], [m, d + 10], [m, d - 10], [m, d + 1], [m, d - 1], [mm(2), d]].filter((x) => fit(...x));
        return read(T, { form: 'date', ask: T.fest ? `When is ${C.festivals[T.fest].en}?`.replace('The King', 'the King') : 'When is the birthday?', right: day(m, d), wrong: t.shuffle(near).map((x) => day(...x)) });
      }
      const clue = T.lines.some((l) => l.startsWith('We need one more thing')), p = clue ? T.want[0] : t.pick(T.want); // the thing with a clue comes first
      return read(T, { form: clue ? 'clue' : 'need', ask: clue ? 'What is the one more thing?' : 'What do they need?', right: show(p), wrong: (clue ? T.want.slice(1, 2) : []).concat(t.shuffle(T.offer.filter((x) => !T.want.includes(x)))).map(show) });
    },

    story(t, T) {
      const x = C.stories[T.story];
      if (T.step === 'answer') return read(T, { form: 'answer', q: L(`อ่านเรื่อง "${x.title}" แล้วตอบคำถาม`, `Read "${x.title}" and answer the question.`), ask: x.ask, right: x.say, wrong: t.shuffle(STORY[x.title]) });
      const n = x.scenes.length, last = t.chance(0.5), i = last ? n - 1 : 0;
      const pic = (k) => L(x.scenes[k].join(' '), x.scenes[k][0]);
      return read(T, { form: last ? 'last' : 'first', q: last ? L(`อ่านเรื่อง "${x.title}" เหตุการณ์ใดเกิดขึ้นหลังสุด`, `Read "${x.title}". What happens last?`) : L(`อ่านเรื่อง "${x.title}" เหตุการณ์ใดเกิดขึ้นก่อน`, `Read "${x.title}". What happens first?`),
        right: pic(i), wrong: t.shuffle(x.scenes.map((_, k) => k).filter((k) => k !== i)).map(pic) });
    },

    craft(t, T, { cfg, station }) {
      // one product of one kind among three of the other
      const hand = t.chance(0.5), of = (v) => t.shuffle(Object.keys(C.crafts).filter((c) => C.crafts[c].hand === v || C.crafts[c].hand === null));
      const one = of(hand)[0], three = of(!hand).filter((c) => c !== one).slice(0, 3), made = (c) => (c === one ? hand : !hand);
      const lines = t.shuffle([one, ...three]).map((c) => station.line(t, c, made(c), cfg.style)), show = (c) => L(C.crafts[c].th, C.crafts[c].en);
      return read(T, { form: hand ? 'hand' : 'machine', text: lines, ask: `Which one is ${hand ? 'handmade' : 'machine-made'}?`, right: show(one), wrong: three.map(show) });
    },

    herb(t, T, { cfg }) {
      const show = (x) => L(C.herbs[x].th, C.herbs[x].en), said = (x) => T.lines.some((l) => l.includes("don't") && l.includes(C.herbs[x].en));
      const clue = cfg.clues > 0 && t.chance(0.6), p = clue ? T.want[T.want.length - 1] : t.pick(T.want.slice(0, T.want.length - cfg.clues));
      const spare = T.offer.filter((x) => !T.want.includes(x));
      return read(T, { form: clue ? 'clue' : 'need', ask: clue ? 'What is the one more thing?' : 'What does the cook need?', right: show(p), wrong: spare.filter(said).concat(clue ? T.want.slice(0, 1) : [], t.shuffle(spare)).map(show) });
    },

    recycle(t, T, { level }) {
      if (T.mode === 'three') {
        const r = t.pick(Object.keys(C.threeR)), x = odd(t, Object.keys(C.greenActs), (a) => C.greenActs[a].r === r), en = (a) => C.greenActs[a].en;
        return { form: r, q: L(`ข้อใดเป็นตัวอย่างของ "${C.threeR[r].en}"`, `Which one is an example of "${C.threeR[r].en}"?`), text: level < 3 ? [C.threeR[r].means] : null, right: en(x.right), wrong: x.wrong.map(en) };
      }
      const bin = t.pick(T.bins), x = odd(t, Object.keys(C.rubbish), (a) => C.rubbish[a].bin === bin), show = (a) => `${C.rubbish[a].emoji} ${C.rubbish[a].en}`;
      const text = ['yellow', 'green', 'red', 'blue'].map((b) => C.bins[b].rule);
      if (t.chance(0.5)) return read(T, { form: 'thing', text, listen: false, ask: `Which one goes in the ${C.bins[bin].en}?`, right: show(x.right), wrong: x.wrong.map(show) });
      return read(T, { form: 'bin', text, listen: false, ask: `Where does the ${C.rubbish[x.right].en} go?`, right: 'In the ' + C.bins[bin].en, wrong: t.shuffle(Object.keys(C.bins).filter((b) => b !== bin)).map((b) => 'In the ' + C.bins[b].en) });
    },
  };
  C.choiceData = { REPLY, STORY };
})(typeof window !== 'undefined' ? window : globalThis);
