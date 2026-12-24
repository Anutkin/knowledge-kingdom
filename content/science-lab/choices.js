// Four-choice questions for Science Lab: wording and wrong answers, one maker per station (see platform/choice.js).
// Facts come from the same content as the lab jobs. Things that are easy to mix up follow the job's level.
(function (root) {
  const KK = root.KK;
  const C = KK.content.scienceLab;
  const { L, int, numbers, odd } = KK.choice;
  const eq = (s) => L(s, s);
  const face = (o) => L(`${o.emoji} ${o.th}`, `${o.emoji} ${o.en}`);
  const text = (o) => L(o.th, o.en);
  const some = (t, list) => t.shuffle(list);
  const near = (n, u, more = []) => [n + u, n - u, n + 2 * u, n - 2 * u].concat(more);

  // "Which one is ...?" from a list of records: one of group g, three of other groups.
  function which(t, all, group, g, q, show = face) {
    const x = odd(t, Object.keys(all), (id) => group(all[id]) === g);
    return x && { form: String(g), q, right: show(all[x.right]), wrong: x.wrong.map((id) => show(all[id])) };
  }
  const level = (all, n) => Object.fromEntries(Object.entries(all).filter(([, x]) => !x.level || x.level <= n));

  const LIVING = {
    kind: { plant: L('ข้อใดเป็นพืช', 'Which one is a plant?'), animal: L('ข้อใดเป็นสัตว์', 'Which one is an animal?'), other: L('ข้อใดไม่ใช่ทั้งพืชและสัตว์', 'Which one is neither a plant nor an animal?') },
    flower: { yes: L('ข้อใดเป็นพืชดอก', 'Which one is a flowering plant?'), no: L('ข้อใดเป็นพืชไม่มีดอก', 'Which one is a plant without flowers?') },
    spine: { yes: L('ข้อใดเป็นสัตว์มีกระดูกสันหลัง', 'Which animal has a backbone?'), no: L('ข้อใดเป็นสัตว์ไม่มีกระดูกสันหลัง', 'Which animal has no backbone?') },
  };
  const NOTES = { observe: L('ข้อใดเป็นการสังเกต', 'Which one is an observation?'), infer: L('ข้อใดเป็นการลงความเห็นจากข้อมูล', 'Which one is an inference?'), predict: L('ข้อใดเป็นการพยากรณ์', 'Which one is a prediction?') };
  const BENCH = {
    heat: { yes: L('ข้อใดนำความร้อนได้ดี', 'Which one conducts heat well?'), no: L('ข้อใดนำความร้อนไม่ดี', 'Which one is a poor heat conductor?') },
    electric: { yes: L('เมื่อต่อเข้ากับวงจรไฟฟ้า ข้อใดทำให้หลอดไฟสว่าง', 'Which one makes the lamp light up in a circuit?'), no: L('ข้อใดไม่นำไฟฟ้า', 'Which one does not conduct electricity?') },
    elastic: { yes: L('ข้อใดมีสภาพยืดหยุ่น', 'Which one is elastic?'), no: L('เมื่อออกแรงกดแล้วปล่อย ข้อใดไม่กลับสู่รูปร่างเดิม', 'Which one does not go back to its shape after you press it?') },
  };
  // Each fact about a state of matter, and its opposite.
  const FACTS = { mass: [L('มีมวล', 'has mass'), L('ไม่มีมวล', 'has no mass')], space: [L('ต้องการที่อยู่', 'takes up space'), L('ไม่ต้องการที่อยู่', 'does not take up space')],
    volume: [L('มีปริมาตรคงที่', 'has a fixed volume'), L('มีปริมาตรไม่คงที่', 'has no fixed volume')], shape: [L('มีรูปร่างคงที่', 'has a fixed shape'), L('มีรูปร่างไม่คงที่', 'has no fixed shape')] };

  C.choices = {
    measure(t, T) {
      const M = C.measures[T.item], D = C.tools[T.tool];
      if (T.step === 'tool') return { form: 'tool', q: L(`${M.emoji} "${M.th}" ต้องใช้เครื่องมือใดวัด`, `${M.emoji} "${M.en}" Which tool do you need?`), right: face(D), wrong: some(t, T.tools.filter((x) => x !== T.tool)).map((x) => face(C.tools[x])) };
      const u = T.steps[0];
      return { form: 'read', q: L(`${M.th} (อ่านจากเครื่องมือในรูป)`, `${M.en} Read the tool in the picture.`), fig: T,
        ...numbers(t, T.want, near(T.want, u, T.from ? [T.want + T.from, T.want + T.from] : [T.want + D.major, T.want - D.major]), (n) => L(`${n / D.div} ${D.unit.th}`, `${n / D.div} ${D.unit.en}`), { step: u }),
        why: T.from ? eq(`${(T.from + T.want) / D.div} − ${T.from / D.div} = ${T.want / D.div}`) : null };
    },

    fair(t, T) {
      const X = C.experiments[T.x], test = X.vars.find((v) => v.id === X.test), rest = some(t, X.vars.filter((v) => v !== test));
      const about = L(`การทดลอง: ${X.th}`, `Experiment: ${X.en}`);
      if (T.step === 'set') return { form: 'change', q: L(`${about.th} สิ่งใดต้องจัดให้ต่างกัน`, `${about.en} Which one thing must be different?`), right: face(test), wrong: rest.map(face), why: L(`ให้ต่างกันแค่ "${test.th}" อย่างเดียว`, `Only "${test.en}" should differ`) };
      if (T.step === 'what') {
        const more = some(t, C.experiments.filter((x) => x !== X)).flatMap((x) => x.not);
        return { form: 'measure', q: L(`${about.th} ต้องวัดสิ่งใด`, `${about.en} What must you measure?`), right: text(X.measure), wrong: some(t, X.not).concat(more).map(text) };
      }
      const [a, b] = X.result, [oa, ob] = test.options, unit = X.unit, c = rest[0];
      const more = (o) => L(`${test.th}แบบ "${o.th}" ${X.more.th}`, `With "${o.en}", ${X.more.en}`), none = L(`${test.th}ไม่มีผลต่อ${X.measure.th}`, `${test.en} does not affect the ${X.measure.en}`);
      const control = L(`${c.th}มีผลต่อ${X.measure.th}`, `${c.en} affects the ${X.measure.en}`); // it was kept the same, so the data says nothing about it
      const list = [more(oa), more(ob), none], best = a > b ? 0 : a < b ? 1 : 2;
      return { form: 'result', q: L(`${about.th} ผลที่วัดได้: ${oa.th} = ${a} ${unit.th}, ${ob.th} = ${b} ${unit.th} (สิ่งอื่นเหมือนกัน) ข้อใดสรุปถูกต้อง`, `${about.en} Results: ${oa.en} = ${a} ${unit.en}, ${ob.en} = ${b} ${unit.en} (all else the same). Which conclusion is right?`),
        right: list[best], wrong: some(t, list.filter((_, i) => i !== best).concat(control)) };
    },

    notes(t, T, x) {
      const all = Object.fromEntries(Object.entries(C.notes).filter(([, n]) => x.level > 2 || n.bin !== 'predict')), g = t.pick(x.level > 2 ? ['observe', 'infer', 'predict'] : ['observe', 'infer']);
      const Q = which(t, all, (n) => n.bin, g, NOTES[g], text);
      return Object.assign(Q, { why: text(C.noteBins[g].about) });
    },

    living(t, T, x) {
      const g = t.pick(T.bins), all = Object.fromEntries(Object.entries(C.living).filter(([id, o]) => x.station.of(id, T.mode) && (x.level > 1 || !o.tricky)));
      const ids = odd(t, Object.keys(all), (id) => x.station.of(id, T.mode) === g);
      return ids && { form: T.mode + g, q: LIVING[T.mode][g], right: face(all[ids.right]), wrong: ids.wrong.map((id) => face(all[id])) };
    },

    mystery(t, T, x) {
      const G = C.groups[T.group], ids = Object.keys(C.groups);
      if (T.step === 'group') {
        const clues = ['skin'].concat(some(t, ['breath', 'young']).slice(0, x.level === 1 ? 2 : 1));
        return { form: 'clues', q: L(`สัตว์ชนิดหนึ่งมีลักษณะดังนี้: ${clues.map((s) => G[s].th).join(' / ')} จัดอยู่ในกลุ่มใด`, `An animal has these features: ${clues.map((s) => G[s].en).join('; ')}. Which group is it in?`), right: face(G), wrong: some(t, ids.filter((g) => g !== T.group)).map((g) => face(C.groups[g])) };
      }
      const all = Object.fromEntries(Object.entries(C.living).filter(([id, o]) => o.group && id !== T.animal && (x.level > 2 || !o.tricky)));
      const mine = C.living[T.animal], same = t.chance(0.5);
      const Q = which(t, all, (o) => o.group, T.group, same ? L(`สัตว์ใดอยู่ในกลุ่มเดียวกับ${mine.th}`, `Which animal is in the same group as the ${mine.en}?`) : L(`ข้อใดเป็นสัตว์ในกลุ่ม${G.th}`, `Which animal belongs to the group "${G.en}"?`));
      return Object.assign(Q, { form: same ? 'same' : 'member', why: L(`${G.th}: ${G.skin.th}`, `${G.en}: ${G.skin.en}`) });
    },

    plant(t, T) {
      if (T.mode === 'path') {
        const P = C.paths[T.path], n = P.steps.length, last = t.chance(0.5), i = last ? n - 1 : 0;
        return { form: last ? 'last' : 'first', q: L(`${P.th} ขั้นตอนใดเกิดขึ้น${last ? 'หลังสุด' : 'ก่อน'}`, `${P.en} Which step comes ${last ? 'last' : 'first'}?`), right: text(P.steps[i]), wrong: some(t, P.steps.filter((_, j) => j !== i)).map(text), why: L(P.steps.map((s) => s.th).join(' ➜ '), P.steps.map((s) => s.en).join(' ➜ ')) };
      }
      const parts = C.plantParts[T.pic], ids = Object.keys(parts), id = t.pick(ids), rest = some(t, ids.filter((x) => x !== id)), whole = T.pic === 'flower' ? L('ดอกไม้', 'flower') : L('พืช', 'plant');
      const why = L(`${parts[id].th}: ${parts[id].job.th}`, `${parts[id].en}: ${parts[id].job.en}`);
      if (!T.jobs) return { form: 'number', q: L(`หมายเลข ${ids.indexOf(id) + 1} ในรูปคือส่วนใดของ${whole.th}`, `Which part of the ${whole.en} is number ${ids.indexOf(id) + 1}?`), fig: T, right: text(parts[id]), wrong: rest.map((x) => text(parts[x])), why };
      if (t.chance(0.5)) return { form: 'part', q: L(`ส่วนใดของ${whole.th}มีหน้าที่ "${parts[id].job.th}"`, `Which part of the ${whole.en} does this job: "${parts[id].job.en}"?`), right: text(parts[id]), wrong: rest.map((x) => text(parts[x])) };
      return { form: 'job', q: L(`${parts[id].th}ของ${whole.th}มีหน้าที่ใด`, `What is the job of the ${parts[id].en.toLowerCase()} of a ${whole.en}?`), right: text(parts[id].job), wrong: rest.map((x) => text(parts[x].job)) };
    },

    leaf(t, T, x) {
      const yes = t.chance(0.6);
      return Object.assign(which(t, level(C.samples, x.level), (s) => s.starch, yes, yes ? L('หยดสารละลายไอโอดีนลงบนข้อใด แล้วจะเปลี่ยนเป็นสีน้ำเงินเข้ม', 'Which one turns dark blue when you add iodine?') : L('หยดสารละลายไอโอดีนลงบนข้อใด แล้วจะไม่เปลี่ยนเป็นสีน้ำเงินเข้ม', 'Which one does not turn dark blue when you add iodine?')),
        { why: L('ไอโอดีนเปลี่ยนเป็นสีน้ำเงินเข้มเมื่อพบแป้ง', 'Iodine turns dark blue when it meets starch') });
    },

    weigh(t, T) {
      const N = (n) => L(`${n / 10} นิวตัน`, `${n / 10} N`);
      if (T.mode === 'load') {
        const sums = {};
        for (let m = 1; m < 1 << C.bags.length; m++) { const on = C.bags.filter((_, i) => m & (1 << i)); if (on.length > 1) sums[on.slice().sort((a, b) => b - a).join()] = on.reduce((a, b) => a + b, 0); }
        const x = odd(t, Object.keys(sums), (k) => sums[k] === T.target), show = (k) => { const s = k.split(',').map((n) => n / 10).join(' + '); return L(`ถุงทราย ${s} นิวตัน`, `Sandbags: ${s} N`); };
        return x && { form: 'load', q: L(`ต้องแขวนถุงทรายชุดใด เครื่องชั่งสปริงจึงจะอ่านได้ ${T.target / 10} นิวตัน`, `Which sandbags make the spring scale show ${T.target / 10} N?`), right: show(x.right), wrong: x.wrong.map(show) };
      }
      const H = C.hang[T.item];
      if (T.mode === 'mass') return { form: 'mass', q: L(`บนโลก มวล 100 กรัม มีน้ำหนักประมาณ 1 นิวตัน ${H.th}มีมวล ${int(T.grams)} กรัม มีน้ำหนักประมาณเท่าใด`, `On Earth a mass of 100 g weighs about 1 N. A ${H.en} has a mass of ${int(T.grams)} g. What does it weigh?`), ...numbers(t, T.want, [T.want * 10, T.want * 100, T.want + 10, T.want - 10], N, { step: 10 }) };
      return { form: 'read', q: L(`${H.emoji} ${H.th}มีน้ำหนักเท่าใด`, `${H.emoji} What is the weight of the ${H.en}?`), fig: T, ...numbers(t, T.want, near(T.want, T.unit, [T.want + 10, T.want - 10]), N, { step: T.unit }) };
    },

    fall(t, T, { station }) {
      if (t.chance(0.25)) return { form: 'what', q: L('แรงโน้มถ่วงของโลกคือแรงแบบใด', "What does the Earth's gravity do?"), right: L('แรงดึงดูดวัตถุเข้าหาศูนย์กลางของโลก', 'It pulls things towards the centre of the Earth'),
        wrong: [L('แรงผลักวัตถุออกจากโลก', 'It pushes things away from the Earth'), L('แรงดึงดูดเฉพาะวัตถุที่มีมวลมาก', 'It pulls heavy things only'), L('แรงดึงดูดเฉพาะวัตถุที่อยู่บนพื้น', 'It pulls only things that are on the ground')] };
      const D = C.drops[T.drop], p = T.at[0], down = station.down(p), pic = (d) => L(L_DIR[d].th, L_DIR[d].en);
      const dirs = [p, 4, 0].concat(some(t, [1, 2, 3, 5, 6, 7])).filter((d) => d !== down);
      return { form: 'arrow', q: L(`เด็กในรูปปล่อย${D.th}จากมือ จะตกไปทางลูกศรใด`, `The child in the picture lets go of ${D.en}. Which arrow shows where it falls?`), fig: Object.assign({}, T, { at: [p], dir: [down] }),
        right: Object.assign(pic(down), { pic: down }), wrong: [...new Set(dirs)].map((d) => Object.assign(pic(d), { pic: d })), why: L('ของตกเข้าหาศูนย์กลางของโลก ไม่ว่าจะยืนอยู่ตรงไหน', 'Things fall towards the centre of the Earth, wherever you stand') };
    },

    cart(t, T, { cfg }) {
      const carts = new Map();
      while (carts.size < 4) { const bags = cfg.mix ? Array.from({ length: t.int(1, 3) }, () => t.pick([100, 200, 500])) : Array(t.int(1, 6)).fill(500), sum = bags.reduce((a, b) => a + b, 0); if (!carts.has(sum)) carts.set(sum, bags); }
      const s = [...carts.keys()].sort((a, b) => a - b), easy = t.chance(0.5), x = easy ? s[0] : s[3];
      const show = (n) => (cfg.mix ? L(`🛒 รถที่บรรทุก ${carts.get(n).join(' + ')} กรัม`, `🛒 The cart with ${carts.get(n).join(' + ')} g`) : L(`🛒 รถที่บรรทุก ${int(n)} กรัม`, `🛒 The cart with ${int(n)} g`));
      const q = T.mode === 'start' ? L(`รถเข็น 4 คันเหมือนกันและจอดนิ่ง คันใดผลักให้เคลื่อนที่ได้${easy ? 'ง่าย' : 'ยาก'}ที่สุด`, `Four carts of the same kind stand still. Which is the ${easy ? 'easiest' : 'hardest'} to push?`)
        : L(`รถเข็น 4 คันเหมือนกันและแล่นเร็วเท่ากัน คันใดทำให้หยุดได้${easy ? 'ง่าย' : 'ยาก'}ที่สุด`, `Four carts of the same kind move equally fast. Which is the ${easy ? 'easiest' : 'hardest'} to stop?`);
      return { form: T.mode + easy, q, right: show(x), wrong: some(t, s.filter((n) => n !== x)).map(show), why: L('มวลมากเปลี่ยนการเคลื่อนที่ได้ยากกว่า', 'The bigger the mass, the harder it is to start or stop') };
    },

    light(t, T, x) {
      const all = level(C.panes, x.level), about = (s) => L(`${C.paneBins[s].th}: ${C.paneBins[s].about.th}`, `${C.paneBins[s].en}: ${C.paneBins[s].about.en}`);
      if (T.mode === 'sort') {
        const g = t.pick(T.bins), B = C.paneBins[g];
        const q = t.chance(0.5) ? L(`ข้อใดเป็นวัตถุ${B.th}`, `Which one is ${B.en.toLowerCase()}?`) : L(`เมื่อนำมากั้นหน้าเทียนไข ข้อใด "${B.about.th}"`, `Hold it in front of a candle. For which one is this true: "${B.about.en}"?`);
        return Object.assign(which(t, all, (p) => p.see, g, q), { why: about(g) });
      }
      const J = C.paneJobs[t.pick(T.jobs)], sheets = Object.fromEntries(['glass', 'plastic', 'wax', 'frosted', 'cloudy', 'wood', 'card', 'foil'].filter((id) => all[id]).map((id) => [id, all[id]]));
      return Object.assign(which(t, sheets, (p) => p.see, J.see, L(`ควรเลือกวัสดุใดสำหรับงานนี้: ${J.th}`, `Which material suits this job? ${J.en}`)), { form: 'job', why: about(J.see) });
    },

    bench(t, T, x) {
      if (T.mode === 'hard') {
        const list = some(t, C.hardness.map((_, i) => i)).slice(0, 4).sort((a, b) => a - b), top = t.chance(0.5), i = top ? list[0] : list[3], H = (n) => C.hardness[n];
        const marks = some(t, [0, 1, 2].map((j) => [H(list[j]), H(list[j + 1])]));
        return { form: top ? 'hardest' : 'softest', q: L(`ผลการขูด: ${marks.map(([a, b]) => `${a.th}ขูด${b.th}เป็นรอย`).join(', ')} วัสดุใดแข็ง${top ? 'ที่สุด' : 'น้อยที่สุด'}`, `Scratch test: ${marks.map(([a, b]) => `${a.en} marks ${b.en}`).join(', ')}. Which material is the ${top ? 'hardest' : 'softest'}?`),
          right: face(H(i)), wrong: some(t, list.filter((n) => n !== i)).map((n) => face(H(n))), why: L('วัสดุที่เกิดรอยมีความแข็งน้อยกว่า', 'The material that gets the mark is softer') };
      }
      const g = t.pick(['yes', 'no']), Q = which(t, level(C.bench[T.mode], x.level), (o) => (o.yes ? 'yes' : 'no'), g, BENCH[T.mode][g]);
      return Object.assign(Q, { form: T.mode + g });
    },

    product(t, T, { station }) {
      const P = C.products[T.product], part = t.pick(P.parts), mats = Object.keys(C.materials), show = (m) => face(C.materials[m]);
      return { form: 'material', q: L(`ควรใช้วัสดุใดทำ${part.th}ของ${P.th} (${part.why.th})`, `${P.en}: which material suits this part: ${part.en.toLowerCase()}? (${part.why.en})`), right: show(t.pick(part.use)), wrong: some(t, mats.filter((m) => !station.fits(m, part) && !part.use.includes(m))).map(show) };
    },

    matter(t, T, x) {
      if (T.mode === 'sort') {
        const g = t.pick(T.bins), S = C.states[g];
        return which(t, level(C.things, x.level), (o) => o.state, g, L(`ข้อใดเป็น${S.th}`, `Which one is a ${S.en.toLowerCase()}?`));
      }
      const all = Object.keys(C.states).flatMap((s) => Object.keys(FACTS).flatMap((f) => [0, 1].map((no) => ({ s, no, ok: C.stateFacts[f].of.includes(s) === !no, say: L(C.states[s].th + FACTS[f][no].th, `A ${C.states[s].en.toLowerCase()} ${FACTS[f][no].en}`) }))));
      const good = t.chance(0.6), y = odd(t, all.map((_, i) => i), (i) => all[i].ok === good);
      return { form: good ? 'true' : 'false', q: good ? L('ข้อใดกล่าวถูกต้อง', 'Which sentence is true?') : L('ข้อใดกล่าวไม่ถูกต้อง', 'Which sentence is not true?'), right: all[y.right].say, wrong: y.wrong.map((i) => all[i].say) };
    },

    pour(t, T) {
      const ml = (n) => L(`${int(n)} มล.`, `${int(n)} mL`), w = T.want;
      if (T.mode === 'pour') { const A = C.liquids[T.liquid]; return { form: 'pour', q: L(`เท${A.th} ${w} มล. จากกระบอกแคบลงกระบอกกว้างจนหมด ${A.th}จะมีปริมาตรเท่าใด`, `You pour ${w} mL of ${A.en} from a narrow cylinder into a wide one. What is its volume now?`), ...numbers(t, w, [w - 10, w + 10, w / 2, w * 2], ml, { step: 5 }), why: L('ของเหลวมีปริมาตรคงที่ แต่รูปร่างเปลี่ยนตามภาชนะ', 'A liquid keeps its volume. Only its shape changes') }; }
      if (T.mode === 'gas') return { form: 'gas', q: L(`ปล่อยอากาศ ${T.air} มล. เข้าไปในขวดปิดความจุ ${int(w)} มล. ที่ข้างในว่างเปล่า ไม่มีอากาศเลย อากาศจะมีปริมาตรเท่าใด`, `${T.air} mL of air goes into a closed, completely empty ${int(w)} mL flask with no air inside. What is the volume of the air now?`), ...numbers(t, w, [T.air, w + T.air, w - T.air], ml, { step: 50 }), why: L('แก๊สฟุ้งเต็มภาชนะเสมอ', 'A gas always fills its container') };
      const n = T.levels.length, hi = T.levels[n - 1], lo = T.levels[n - 2], S = C.sinkers[T.things[n - 2]];
      return { form: T.mode, q: L(`ดูระดับน้ำในรูป ${S.th}มีปริมาตรเท่าใด`, `Look at the water levels. What is the volume of the ${S.en}?`), fig: T, ...numbers(t, w, [hi, lo, hi + lo, hi - T.levels[0], w + 10, w - 10], ml, { step: T.steps[0] }), why: eq(`${hi} − ${lo} = ${w}`) };
    },

    moon(t, T, { cfg }) {
      const all = cfg.main ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6, 7], i = t.pick(all), P = C.phases, show = (k) => Object.assign(text(P[k].look), { pic: k }), mirror = (8 - i) % 8;
      const rest = [mirror].concat(some(t, all)).filter((k) => k !== i), why = L(`${P[i].th}: ${P[i].look.th}`, `${P[i].en}: ${P[i].look.en}`);
      const forms = ['shape', 'night'].concat(cfg.main ? [] : ['next']), form = t.pick(forms);
      const south = L('(ขวามือคือทิศตะวันตก)', '(West is on the right)');
      if (form === 'shape') return { form, q: L(`คืน${P[i].th} เห็นดวงจันทร์เป็นรูปใด ${south.th}`, `What does the Moon look like on ${P[i].en}? ${south.en}`), right: show(i), wrong: rest.map(show), why };
      if (form === 'night') return { form, q: L(`ดวงจันทร์ในรูปคือคืนใด ${south.th}`, `Which night does this Moon show? ${south.en}`), fig: { mode: 'night', phase: i }, right: text(P[i]), wrong: rest.map((k) => text(P[k])), why };
      const from = (i + 8 - t.int(1, 4)) % 8, n = (P[i].day - P[from].day + 30) % 30;
      return { form, q: L(`คืนนี้${P[from].th} อีก ${n} คืน จะเห็นดวงจันทร์เป็นรูปใด ${south.th}`, `Tonight is ${P[from].en}. What will the Moon look like in ${n} nights? ${south.en}`), right: show(i), wrong: rest.map(show), why };
    },

    sky(t, T, { cfg }) {
      const M = C.moonPaths[T.phase], day = C.phases[M.phase], at = (m) => { const x = (m + 1440) % 1440, s = `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; return { th: s + ' น.', en: s, v: x }; };
      const form = t.pick(['side', 'set', 'top', 'move'].concat(cfg.phases.length > 1 ? ['set', 'top'] : []));
      const E = L('ทิศตะวันออก', 'east'), W = L('ทิศตะวันตก', 'west'), N = L('ทิศเหนือ', 'north'), S = L('ทิศใต้', 'south'), go = (a, b) => L(`ขึ้นทาง${a.th} ตกทาง${b.th}`, `It rises in the ${a.en} and sets in the ${b.en}`);
      if (form === 'side') return { form, q: L('ดวงจันทร์ขึ้นและตกทางทิศใด', 'Where does the Moon rise and set?'), right: go(E, W), wrong: some(t, [go(W, E), go(N, S), go(S, N)]) };
      if (form === 'move') { // facing south the east is on the left
        const south = t.chance(0.5), move = [L('จากซ้ายไปขวา', 'From left to right'), L('จากขวาไปซ้าย', 'From right to left')], F = south ? S : N;
        return { form, q: L(`ถ้าหันหน้าไปทาง${F.th} จะเห็นดวงจันทร์เคลื่อนที่จากขึ้นไปตกอย่างไร`, `You face ${F.en}. How does the Moon move from rising to setting?`), right: move[south ? 0 : 1], wrong: [move[south ? 1 : 0], L('อยู่ที่เดิม ไม่เคลื่อนที่', 'It stays in one place'), L('ขึ้นแล้วตกที่จุดเดิม', 'It rises and sets at the same point')], why: L(`หันหน้าไปทาง${F.th} ทิศตะวันออกอยู่ทาง${south ? 'ซ้าย' : 'ขวา'}มือ`, `Facing ${F.en}, the east is on your ${south ? 'left' : 'right'}`) };
      }
      const x = M.rise + (form === 'set' ? 720 : 360);
      return { form, q: form === 'set' ? L(`คืน${day.th} ดวงจันทร์ขึ้นประมาณ ${at(M.rise).th} จะตกประมาณเวลาใด`, `On ${day.en} the Moon rises at about ${at(M.rise).en}. When does it set?`) : L(`คืน${day.th} ดวงจันทร์ขึ้นประมาณ ${at(M.rise).th} จะอยู่สูงที่สุดบนท้องฟ้าประมาณเวลาใด`, `On ${day.en} the Moon rises at about ${at(M.rise).en}. When is it highest in the sky?`),
        right: at(x), wrong: some(t, [x + 360, x + 720, x + 180, x - 180, x - 360]).map(at), why: L('ดวงจันทร์อยู่บนท้องฟ้าประมาณ 12 ชั่วโมง และอยู่สูงที่สุดเมื่อผ่านไปครึ่งทาง', 'The Moon is up for about 12 hours and is highest halfway') };
    },

    planets(t, T) {
      const all = Object.keys(C.planets), show = (i) => text(C.planets[all[i]]);
      if (T.mode === 'race') {
        const r = C.races[T.race], P = C.planets[r.planet];
        return { form: 'race', q: L(`โลกโคจรรอบดวงอาทิตย์ 1 รอบใช้เวลา 365 วัน ${P.th}ใช้ ${int(P.days)} วัน เมื่อโลกโคจรครบ ${r.earth} รอบ ${P.th}จะโคจรได้ประมาณกี่รอบ`, `The Earth goes round the Sun in 365 days, ${P.en} in ${int(P.days)} days. When the Earth has gone round ${r.earth === 1 ? 'once' : r.earth + ' times'}, about how many times has ${P.en}?`),
          ...numbers(t, r.laps, [r.earth, r.laps * 2, r.laps + 1, r.laps + 2, r.earth * 2], (n) => L(`${n} รอบ`, n === 1 ? '1 time' : `${n} times`)) };
      }
      const why = L('จากใกล้ดวงอาทิตย์ไปไกล: ' + all.map((p) => C.planets[p].th).join(', '), 'From the Sun outwards: ' + all.map((p) => C.planets[p].en).join(', '));
      if (T.mode === 'order' && t.chance(0.5)) {
        const i = t.int(1, 6), out = t.chance(0.5), P = C.planets[all[i]], j = out ? i + 1 : i - 1;
        return { form: 'next', q: out ? L(`ถ้านับจากดวงอาทิตย์ออกไป ดาวเคราะห์ดวงแรกที่อยู่ถัดจาก${P.th}คือดวงใด`, `Which planet comes next after ${P.en}, going away from the Sun?`) : L(`ถ้านับจากดวงอาทิตย์ออกไป ดาวเคราะห์ที่อยู่ก่อน${P.th} 1 ลำดับคือดวงใด`, `Going out from the Sun, which planet comes just before ${P.en}?`), right: show(j), wrong: some(t, all.map((_, k) => k).filter((k) => k !== j && k !== i)).map(show), why };
      }
      const list = some(t, all.map((_, i) => i)).slice(0, 4).sort((a, b) => a - b), far = t.chance(0.5), x = far ? list[3] : list[0], period = T.mode === 'period';
      const q = period ? L(`ดาวเคราะห์ใดใช้เวลาโคจรรอบดวงอาทิตย์ 1 รอบ${far ? 'นาน' : 'สั้น'}ที่สุด`, `Which planet has the ${far ? 'longest' : 'shortest'} trip round the Sun?`) : L(`ดาวเคราะห์ใดอยู่${far ? 'ไกล' : 'ใกล้'}ดวงอาทิตย์ที่สุด`, `Which planet is the ${far ? 'farthest from' : 'nearest to'} the Sun?`);
      return { form: T.mode + far, q, right: show(x), wrong: some(t, list.filter((i) => i !== x)).map(show), why: period ? L('ยิ่งไกลดวงอาทิตย์ ยิ่งใช้เวลาโคจรนาน', 'The farther from the Sun, the longer the trip') : why };
    },

    space(t, T) {
      const g = t.pick(T.bins), all = Object.fromEntries(Object.entries(C.bodies).filter(([, x]) => T.bins.includes(x.bin))), B = C.bodyBins[g];
      const show = (x) => L(`${x.emoji} ${x.th}`, `${x.emoji} ${x.en[0].toUpperCase()}${x.en.slice(1)}`);
      const q = g === 'small' ? L('ข้อใดเป็นดาวเคราะห์น้อยหรือดาวหาง', 'Which one is an asteroid or a comet?') : g === 'satellite' ? L('ข้อใดเป็นดวงจันทร์บริวาร', 'Which one is a moon of a planet?') : L(`ข้อใดเป็น${B.th}`, `Which one is a ${B.en.toLowerCase()}?`);
      return Object.assign(which(t, all, (x) => x.bin, g, q, show), { why: L(`${B.th}: ${B.about.th}`, `${B.en}: ${B.about.en}`) });
    },
  };
  const L_DIR = [L('ขึ้น', 'Up'), L('เฉียงขวาบน', 'Up and to the right'), L('ขวา', 'Right'), L('เฉียงขวาล่าง', 'Down and to the right'), L('ลง', 'Down'), L('เฉียงซ้ายล่าง', 'Down and to the left'), L('ซ้าย', 'Left'), L('เฉียงซ้ายบน', 'Up and to the left')];
})(typeof window !== 'undefined' ? window : globalThis);
