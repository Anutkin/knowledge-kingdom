// The sentences of every Math Town job in Thai and English. One entry per station:
//   ask(T) the job   hint(T) lines of help   work(T, step) the working, shown after the job   unit(T) of the number asked for
// The exam's four-choice questions (choices.js) use the same sentences. Sentence builders only, no game rules.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathTown = root.KK.content.mathTown || {});
  const L = (th, en) => ({ th, en });
  const both = (s) => L(s, s);
  const int = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const dec = (v) => { const [a, b] = String(v / 1000).split('.'); return int(a) + (b ? '.' + b : ''); }; // thousandths -> "1,250.5"
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const raw = ([n, d]) => (d === 1 ? String(n) : `${n}/${d}`);
  const mixed = ([n, d]) => { const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), r = n % d; return r ? `${w ? w + ' ' : ''}${r}/${d}` : String(w); };
  const card = ([w, n, d]) => `${w ? w + ' ' : ''}${n}/${d}`;
  const top = ([w, n, d]) => w * d + n;
  const deg = (n) => n + '°';
  C.f = { int, dec, gcd, raw, mixed, card, top, deg };
  const eq = (a, b) => (a === b ? a : `${a} = ${b}`);
  const chart = (T, sets) => sets[T.ds];
  const label = (D, T, i) => D.items[T.items[i]];
  const REL = { alt: L('มุมแย้ง', 'alternate angles'), inner: L('มุมภายในที่อยู่บนข้างเดียวกันของเส้นตัดขวาง', 'interior angles on the same side of the transversal') };
  C.rel = REL;
  const money = L('บาท', 'baht');

  const say = (C.say = {});
  say.rank = {
    ask: (T) => (T.dir === 'up' ? L('เรียงเศษส่วนจากน้อยไปมาก', 'Put the fractions in order, smallest first.') : L('เรียงเศษส่วนจากมากไปน้อย', 'Put the fractions in order, largest first.')),
    hint: () => [L('เทียบกับ 1/2 ก่อน: เศษส่วนใดมากกว่าหรือน้อยกว่าครึ่ง', 'Compare each one with 1/2 first: is it more or less than a half?'), L('หรือทำตัวส่วนให้เท่ากัน แล้วเทียบตัวเศษ', 'Or give them the same denominator and compare the numerators.')],
    work(T) { return both(T.want.map((i) => card(T.cards[i])).join(T.dir === 'up' ? ' < ' : ' > ')); },
  };
  say.juice = {
    ask(T) {
      const D = C.drinks[T.drink], a = card(T.a), b = card(T.b);
      const story = T.op === 'add' ? L(`ผสม${D.a.th} ${a} ลิตร กับ${D.b.th} ${b} ลิตร ได้ทั้งหมดกี่ลิตร`, `Mix ${a} litres of ${D.a.en} with ${b} litres of ${D.b.en}. How many litres is that?`)
        : L(`มี${D.a.th} ${a} ลิตร ขายไป ${b} ลิตร เหลือกี่ลิตร`, `There are ${a} litres of ${D.a.en}. The shop sells ${b} litres. How many litres are left?`);
      return story;
    },
    todo: (T) => (T.step === 'cut' ? L('ขั้นที่ 1: เลือกตัวส่วนที่แบ่งได้ลงตัวทั้งสองจำนวน', 'Step 1: choose a denominator that works for both fractions.') : L('ขั้นที่ 2: ใส่จำนวนช่องของคำตอบ', 'Step 2: set how many slices the answer has.')),
    hint: (T) => (T.step === 'cut' ? [L(`หาจำนวนที่หารด้วย ${T.a[2]} และ ${T.b[2]} ลงตัว`, `Find a number that both ${T.a[2]} and ${T.b[2]} divide exactly.`)]
      : [L(`เปลี่ยนตัวส่วนเป็น ${T.pick} ทั้งคู่ แล้ว${T.op === 'add' ? 'บวก' : 'ลบ'}เฉพาะตัวเศษ`, `Change both denominators to ${T.pick}, then ${T.op === 'add' ? 'add' : 'subtract'} only the numerators.`)]),
    work(T, step) {
      const D = T.pick, a = top(T.a) * D / T.a[2], b = top(T.b) * D / T.b[2], r = T.op === 'add' ? a + b : a - b;
      if (step === 'cut') return both(`${card(T.a)} = ${a}/${D}, ${card(T.b)} = ${b}/${D}`);
      return both(`${a}/${D} ${T.op === 'add' ? '+' : '−'} ${b}/${D} = ${eq(`${r}/${D}`, mixed([r, D]))}`);
    },
  };
  say.cup = {
    ask(T) {
      const a = T.a && raw(T.a), k = T.k;
      return {
        of: () => L(`มีส้ม ${T.N} ผล นำไปคั้นน้ำ ${a} ของทั้งหมด ใช้ส้มกี่ผล`, `There are ${T.N} oranges. The cook squeezes ${a} of them. How many oranges is that?`),
        times: () => L(`ปลูกผัก ${raw(T.b)} ของสวน และ ${a} ของแปลงผักเป็นผักบุ้ง ผักบุ้งเป็นเศษส่วนเท่าใดของสวน`, `Vegetables fill ${raw(T.b)} of a garden, and ${a} of that part is morning glory. What fraction of the garden is morning glory?`),
        divw: () => L(`มีนม ${a} ลิตร แบ่งใส่แก้ว ${k} ใบเท่า ๆ กัน ได้แก้วละกี่ลิตร`, `Share ${a} litre of milk equally among ${k} glasses. How many litres are in each glass?`),
        tmix: () => L(`ขนม 1 ถาดใช้แป้ง ${T.w} ${a} ถ้วย ทำขนม ${k} ถาด ใช้แป้งกี่ถ้วย`, `One tray of cakes needs ${T.w} ${a} cups of flour. How many cups do ${k} trays need?`),
        divf: () => L(`มีน้ำผลไม้ ${mixed(T.all)} ลิตร เทใส่ขวด ขวดละ ${a} ลิตร ได้กี่ขวด`, `A jug has ${mixed(T.all)} l of juice. Each bottle holds ${a} l. How many bottles can you fill?`),
        two: () => L(`มีแป้ง ${a} ถุง ซื้อเพิ่ม ${raw(T.b)} ถุง แล้วใช้ไป ${raw(T.c)} ของแป้งทั้งหมด ใช้แป้งไปกี่ถุง`, `The cook has ${a} bag of flour and buys ${raw(T.b)} bag more, then uses ${raw(T.c)} of all the flour. How many bags is that?`),
      }[T.mode]();
    },
    hint(T) {
      return {
        of: () => [L(`แบ่ง ${T.N} เป็น ${T.a[1]} ส่วนเท่า ๆ กัน แล้วนำมา ${T.a[0]} ส่วน`, `Split ${T.N} into ${T.a[1]} equal parts and take ${T.a[0]} of them.`)],
        times: () => [L('"ของ" หมายถึงคูณ: ตัวเศษคูณตัวเศษ ตัวส่วนคูณตัวส่วน', '"Of" means multiply: numerator × numerator, denominator × denominator.')],
        divw: () => [L(`หารด้วย ${T.k} เท่ากับคูณด้วย 1/${T.k}`, `Dividing by ${T.k} is the same as multiplying by 1/${T.k}.`)],
        tmix: () => [L(`เขียนจำนวนคละเป็นเศษเกินก่อน: ${T.w} ${raw(T.a)} = ${T.w * T.a[1] + T.a[0]}/${T.a[1]}`, `Write the mixed number as an improper fraction first: ${T.w} ${raw(T.a)} = ${T.w * T.a[1] + T.a[0]}/${T.a[1]}`)],
        divf: () => [L(`หารด้วย ${raw(T.a)} เท่ากับคูณด้วยส่วนกลับ ${T.a[1]}/${T.a[0]}`, `Dividing by ${raw(T.a)} is the same as multiplying by its reciprocal, ${T.a[1]}/${T.a[0]}.`)],
        two: () => [L('ทำในวงเล็บก่อน: รวมแป้งทั้งหมด แล้วจึงคูณ', 'Do the brackets first: add up the flour, then multiply.')],
      }[T.mode]();
    },
    work(T) {
      const g = mixed(T.goal), a = T.a, b = T.b;
      return both({
        of: () => `${raw(a)} × ${T.N} = ${T.N / a[1]} × ${a[0]} = ${g}`,
        times: () => `${raw(a)} × ${raw(b)} = ${eq(`${a[0] * b[0]}/${a[1] * b[1]}`, g)}`,
        divw: () => `${raw(a)} ÷ ${T.k} = ${raw(a)} × 1/${T.k} = ${eq(`${a[0]}/${a[1] * T.k}`, g)}`,
        tmix: () => { const n = T.w * a[1] + a[0]; return `${T.w} ${raw(a)} × ${T.k} = ${n}/${a[1]} × ${T.k} = ${eq(`${n * T.k}/${a[1]}`, g)}`; },
        divf: () => `${mixed(T.all)} ÷ ${raw(a)} = ${raw(T.all)} × ${a[1]}/${a[0]} = ${g}`,
        two: () => { const s = [a[0] * b[1] + b[0] * a[1], a[1] * b[1]]; return `(${raw(a)} + ${raw(b)}) × ${raw(T.c)} = ${mixed(s)} × ${raw(T.c)} = ${g}`; },
      }[T.mode]());
    },
    unit: (T) => ({ of: L('ผล', 'oranges'), times: L('ของสวน', 'of the garden'), divw: L('ลิตร', 'litres'), tmix: L('ถ้วย', 'cups'), divf: L('ขวด', 'bottles'), two: L('ถุง', 'bags') }[T.mode]),
  };
  const PLACE = [L('จำนวนเต็มหน่วย', 'whole number'), L('ทศนิยม 1 ตำแหน่ง', '1 decimal place'), L('ทศนิยม 2 ตำแหน่ง', '2 decimal places')];
  say.post = {
    ask: (T) => (T.mode === 'frac' ? L(`ขับรถไปจอดที่ ${T.n}/${T.d} กิโลเมตร ป้ายบอกระยะเป็นทศนิยม`, `Ride to ${T.n}/${T.d} of a kilometre. The sign shows decimals.`)
      : L(`บ้านอยู่ที่ ${dec(T.x)} กิโลเมตร ไปจอดที่ค่าประมาณเป็น${PLACE[T.places].th}`, `The house is at ${dec(T.x)} km. Park at that distance rounded to ${T.places ? PLACE[T.places].en : 'the nearest whole number'}.`)),
    hint(T) {
      if (T.mode === 'frac') { const m = [10, 100, 1000].find((x) => x % T.d === 0), k = m / T.d; return [L(`ทำตัวส่วนให้เป็น ${int(m)}: ${T.n}/${T.d} = ${T.n * k}/${m}`, `Make the denominator ${int(m)}: ${T.n}/${T.d} = ${T.n * k}/${m}`)]; }
      return [L(`ดูเลขโดดในตำแหน่งถัดไปทางขวา ถ้าเป็น 5 ขึ้นไปให้ปัดขึ้น ถ้าน้อยกว่า 5 ให้ปัดทิ้ง`, 'Look at the next digit to the right: 5 or more rounds up, less than 5 rounds down.')];
    },
    work(T) {
      if (T.mode === 'round') return both(`${dec(T.x)} ≈ ${(T.knobs[0].want / 1000).toFixed(T.places)}`);
      const m = [10, 100, 1000].find((x) => x % T.d === 0), k = m / T.d;
      return both(`${T.n}/${T.d} = ${k > 1 ? `${T.n * k}/${m} = ` : ''}${dec(T.knobs[0].want)}`);
    },
  };
  say.cloth = {
    ask(T) {
      const x = dec(T.x || 0), y = dec(T.y || 0);
      return {
        times: () => L(`ริบบิ้นเส้นละ ${x} เมตร จำนวน ${T.k} เส้น ยาวรวมกี่เมตร`, `One ribbon is ${x} metres long. How many metres are ${T.k} ribbons?`),
        times2: () => L(`ผ้ากว้าง ${x} เมตร ยาว ${y} เมตร มีพื้นที่กี่ตารางเมตร`, `A cloth is ${x} metres wide and ${y} metres long. What is its area in square metres?`),
        share: () => L(`ริบบิ้นยาว ${x} เมตร ตัดเป็น ${T.k} เส้นเท่า ๆ กัน ยาวเส้นละกี่เมตร`, `Cut ${x} metres of ribbon into ${T.k} equal pieces. How many metres is each piece?`),
        whole: () => L(`เชือกยาว ${x} เมตร ตัดเป็น ${T.k} เส้นเท่า ๆ กัน ยาวเส้นละกี่เมตร`, `Cut ${x} metres of rope into ${T.k} equal pieces. How many metres is each piece?`),
        ten: () => (T.up ? L(`กระดุมถุงละ ${x} กิโลกรัม จำนวน ${int(T.p)} ถุง หนักกี่กิโลกรัม`, `One bag of buttons weighs ${x} kg. How many kg are ${int(T.p)} bags?`)
          : L(`กระดุม ${int(T.p)} ถุง หนัก ${x} กิโลกรัม หนักถุงละกี่กิโลกรัม`, `${int(T.p)} bags of buttons weigh ${x} kg. How many kg is one bag?`)),
        two: () => L(`ซื้อผ้า ${y} เมตร ราคาเมตรละ ${T.p} บาท จ่ายเงิน ${int(T.pay)} บาท ได้เงินทอนกี่บาท`, `You buy ${y} metres of cloth at ${T.p} baht a metre and pay ${int(T.pay)} baht. How many baht do you get back?`),
      }[T.mode]();
    },
    hint(T) {
      return [{
        times: L('คูณเหมือนจำนวนนับก่อน แล้วใส่จุดให้มีตำแหน่งทศนิยมเท่ากับตัวตั้ง', 'Multiply as if they were whole numbers, then put back the same number of decimal places.'),
        times2: L('คูณเหมือนจำนวนนับก่อน จำนวนตำแหน่งทศนิยมของผลคูณเท่ากับของสองจำนวนรวมกัน', 'Multiply as whole numbers. The product has as many decimal places as both numbers together.'),
        share: L('ตั้งหารเหมือนจำนวนนับ ใส่จุดทศนิยมของผลหารให้ตรงกับตัวตั้ง', 'Divide as usual and keep the decimal point in line.'),
        whole: L('เมื่อหารแล้วเหลือเศษ ให้เติม 0 หลังจุดทศนิยมแล้วหารต่อ', 'When there is a remainder, write a 0 after the decimal point and go on dividing.'),
        ten: T.up ? L('คูณด้วย 10 100 1,000 เลื่อนจุดทศนิยมไปทางขวา 1 2 3 ตำแหน่ง', 'To multiply by 10, 100 or 1,000, move the point 1, 2 or 3 places right.') : L('หารด้วย 10 100 เลื่อนจุดทศนิยมไปทางซ้าย 1 2 ตำแหน่ง', 'To divide by 10 or 100, move the point 1 or 2 places left.'),
        two: L('หาราคาผ้าก่อน แล้วนำไปลบจากเงินที่จ่าย', 'Find the price of the cloth first, then take it from the money paid.'),
      }[T.mode]];
    },
    work(T) {
      const x = dec(T.x || 0), w = dec(T.want.a);
      return both({ times: `${x} × ${T.k} = ${w}`, times2: `${x} × ${dec(T.y || 0)} = ${w}`, share: `${x} ÷ ${T.k} = ${w}`, whole: `${x} ÷ ${T.k} = ${w}`, ten: `${x} ${T.up ? '×' : '÷'} ${int(T.p || 0)} = ${w}`,
        two: `${dec(T.y || 0)} × ${T.p} = ${dec((T.y || 0) * (T.p || 0))}, ${int(T.pay || 0)} − ${dec((T.y || 0) * (T.p || 0))} = ${w}` }[T.mode]);
    },
    unit: (T) => (T.mode === 'times2' ? L('ตารางเมตร', 'square metres') : T.mode === 'ten' ? L('กิโลกรัม', 'kg') : T.mode === 'two' ? money : L('เมตร', 'metres')),
  };
  say.parcel = {
    ask(T) {
      const U = C.units[T.unit], big = (v) => dec(v * 1000 / U.factor);
      if (T.mode === 'make') return L(`จัดของให้มี${U.what.th}รวม ${big(T.target)} ${U.big.th}พอดี`, `Make a total ${U.what.en} of exactly ${big(T.target)} ${U.big.en}.`);
      return T.mode === 'total' ? L(`ชิ้นแรก ${big(T.a)} ${U.big.th} ชิ้นที่สอง ${int(T.b)} ${U.small.th} รวมเป็นกี่${U.big.th}`, `The first is ${big(T.a)} ${U.big.en} and the second is ${int(T.b)} ${U.small.en}. What is the total in ${U.big.en}?`)
        : L(`มี ${big(T.a)} ${U.big.th} ใช้ไป ${int(T.b)} ${U.small.th} เหลือกี่${U.big.th}`, `There are ${big(T.a)} ${U.big.en}. ${int(T.b)} ${U.small.en} are used. How much is left in ${U.big.en}?`);
    },
    hint(T) { const U = C.units[T.unit]; return [L(`1 ${U.big.th} = ${int(U.factor)} ${U.small.th}`, `1 ${U.big.en} = ${int(U.factor)} ${U.small.en}`), T.mode === 'make' ? L(`เปลี่ยนเป็น${U.small.th}ก่อน โดยคูณด้วย ${int(U.factor)}`, `Change it to ${U.small.en} first: multiply by ${int(U.factor)}.`) : L(`เปลี่ยน ${int(T.b)} ${U.small.th} เป็น${U.big.th}ก่อน โดยหารด้วย ${int(U.factor)}`, `Change ${int(T.b)} ${U.small.en} to ${U.big.en} first: divide by ${int(U.factor)}.`)]; },
    work(T) {
      const U = C.units[T.unit], big = (v) => dec(v * 1000 / U.factor), f = (l) => (T.mode === 'make' ? `${big(T.target)} ${U.big[l]} = ${int(T.target)} ${U.small[l]}` : `${int(T.b)} ${U.small[l]} = ${big(T.b)} ${U.big[l]}, ${big(T.a)} ${T.mode === 'total' ? '+' : '−'} ${big(T.b)} = ${dec(T.want.a)}`);
      return L(f('th'), f('en'));
    },
    unit: (T) => C.units[T.unit].big,
  };
  function chartSay(sets, graph) {
    return {
      ask(T) {
        const D = chart(T, sets), n = (i) => label(D, T, i);
        if (T.step === 'draw') return graph ? L(`เขียนกราฟเส้น "${D.th}" จากตาราง`, `Draw the line graph "${D.en}" from the table.`) : L(`เขียนแผนภูมิแท่งเปรียบเทียบ "${D.th}" จากตาราง`, `Draw the bar chart "${D.en}" from the table.`);
        if (T.ask === 'change') return L(`จากกราฟ "${D.th}" ${n(T.q - 1).th} กับ ${n(T.q).th} ต่างกันกี่${D.unit.th}`, `Graph "${D.en}": what is the difference between ${n(T.q - 1).en} and ${n(T.q).en}, in ${D.unit.en}?`);
        if (T.ask === 'range') return L(`จากกราฟ "${D.th}" ค่ามากที่สุดกับค่าน้อยที่สุดต่างกันกี่${D.unit.th}`, `Graph "${D.en}": what is the difference between the highest and the lowest point, in ${D.unit.en}?`);
        if (T.ask === 'all') return L(`จากแผนภูมิ "${D.th}" รวมทุกแท่งได้กี่${D.unit.th}`, `Chart "${D.en}": how many ${D.unit.en} do all the bars show together?`);
        const [a, b] = D.groups;
        return T.ask === 'gap' ? L(`จากแผนภูมิ "${D.th}" ที่ "${n(T.q).th}" ${a.th}กับ${b.th}ต่างกันกี่${D.unit.th}`, `Chart "${D.en}", ${n(T.q).en}: what is the difference between ${a.en} and ${b.en}, in ${D.unit.en}?`)
          : L(`จากแผนภูมิ "${D.th}" ที่ "${n(T.q).th}" ${a.th}กับ${b.th}รวมกันกี่${D.unit.th}`, `Chart "${D.en}", ${n(T.q).en}: how many ${D.unit.en} are ${a.en} and ${b.en} together?`);
      },
      todo(T) {
        if (T.step !== 'draw') return null;
        const D = chart(T, sets), broken = T.base ? L(` แกนตั้งย่นระยะ เริ่มที่ ${int(T.base)}`, ` The axis is broken and starts at ${int(T.base)}.`) : L('', '');
        return L(`1 ช่องแทน ${int(T.scale)} ${D.unit.th}${broken.th}`, `One square stands for ${int(T.scale)} ${D.unit.en}.${broken.en}`);
      },
      hint(T) {
        if (T.step === 'draw') return [T.base ? L(`นับขึ้นจาก ${int(T.base)} ทีละ ${int(T.scale)}`, `Count up from ${int(T.base)} in steps of ${int(T.scale)}.`) : L(`นับขึ้นจาก 0 ทีละ ${int(T.scale)}`, `Count up from 0 in steps of ${int(T.scale)}.`)];
        return [T.ask === 'both' || T.ask === 'all' ? L('อ่านค่าแต่ละแท่ง แล้วนำมาบวกกัน', 'Read each bar, then add.') : L('อ่านค่าทั้งสองจุด แล้วนำมาลบกัน', 'Read both values, then subtract.')];
      },
      work(T, step) {
        if (step === 'draw') return L('จุดหรือแท่งตรงกับตารางแล้ว', 'It matches the table.');
        const v = T.vals, w = dec(T.want.read), diff = (a, b) => both(`${int(Math.max(a, b))} − ${int(Math.min(a, b))} = ${w}`);
        if (T.ask === 'change') return diff(v[0][T.q], v[0][T.q - 1]);
        if (T.ask === 'range') return diff(Math.max(...v[0]), Math.min(...v[0]));
        if (T.ask === 'gap') return diff(v[0][T.q], v[1][T.q]);
        return both(`${(T.ask === 'all' ? v.flat() : [v[0][T.q], v[1][T.q]]).map(int).join(' + ')} = ${w}`);
      },
      unit: (T) => chart(T, sets).unit,
    };
  }
  say.graph = chartSay(C.series, true);
  say.bars = chartSay(C.groups, false);
  say.ratio = {
    ask(T) { const R = C.ratios[T.r], a = R.say(T.a, dec(T.unit * T.a)), q = R.ask(T.step === 'one' ? 1 : T.b); return L(`${a.th} ${q.th}`, `${a.en}. ${q.en}`); },
    todo: (T) => (T.step === 'one' ? L('ขั้นที่ 1: หาของ 1 หน่วยก่อน', 'Step 1: find the amount for one.') : L('ขั้นที่ 2: คูณให้ได้จำนวนที่ถาม', 'Step 2: multiply to get the amount asked for.')),
    hint: (T) => [T.step === 'one' ? L(`หารด้วย ${T.a}: ${dec(T.unit * T.a)} ÷ ${T.a}`, `Divide by ${T.a}: ${dec(T.unit * T.a)} ÷ ${T.a}`) : L(`คูณด้วย ${T.b}: ${dec(T.unit)} × ${T.b}`, `Multiply by ${T.b}: ${dec(T.unit)} × ${T.b}`)],
    work: (T, step) => both(step === 'one' ? `${dec(T.unit * T.a)} ÷ ${T.a} = ${dec(T.unit)}` : `${dec(T.unit * T.a)} ÷ ${T.a} × ${T.b} = ${dec(T.unit)} × ${T.b} = ${dec(T.unit * T.b)}`),
    unit: (T) => C.ratios[T.r].unit,
  };
  say.tiles = {
    ask(T) {
      if (T.mode === 'part') { const X = C.crowds[T.crowd], a = X.all(int(T.d)), p = X.part(int(T.n)); return L(`${a.th} ${p.th} คิดเป็นกี่เปอร์เซ็นต์ ปูกระเบื้องสีให้ตรง`, `${a.en}, and ${p.en}. What percent is that? Colour the tiles to match.`); }
      const x = T.mode === 'dec' ? dec(T.pct * 10) : `${T.n}/${T.d}`;
      return L(`ปูกระเบื้องสี ${x} ของพื้น คิดเป็นกี่เปอร์เซ็นต์`, `Colour ${x} of the floor. What percent is that?`);
    },
    hint: (T) => [L('ร้อยละหรือเปอร์เซ็นต์ คือจำนวนส่วนจาก 100 ส่วน', 'Percent means "out of 100".'), T.mode === 'dec' ? L(`${dec(T.pct * 10)} = ${T.pct}/100`, `${dec(T.pct * 10)} = ${T.pct}/100`) : L(`ทำตัวส่วน ${T.d} ให้เป็น 100`, `Change the denominator from ${T.d} to 100.`)],
    work: (T) => both(T.mode === 'dec' ? `${dec(T.pct * 10)} = ${T.pct}/100 = ${T.pct}%` : `${T.n}/${T.d} = ${T.d === 100 ? '' : `${T.pct}/100 = `}${T.pct}%`),
  };
  const DEAL = { off: L('ส่วนลด', 'discount'), gain: L('กำไร', 'profit'), loss: L('ขาดทุน', 'loss') };
  say.sale = {
    ask(T) {
      if (T.mode === 'of') { const X = C.crowds[T.thing], a = X.all(int(T.all)), p = X.pct(T.pct); return L(`${a.th} ${p.th} ${X.ask.th}`, `${a.en}. ${p.en}. ${X.ask.en}`); }
      const G = C.goods[T.thing], first = T.step === 'amt', all = int(T.all);
      if (T.mode === 'off') return L(`${G.th}ติดราคา ${all} บาท ลดราคา ${T.pct}% ${first ? 'ลดราคากี่บาท' : 'ขายจริงกี่บาท'}`, `The price tag on a ${G.en} says ${all} baht. There is ${T.pct}% off. ${first ? 'How many baht is the discount?' : 'How many baht is the sale price?'}`);
      const w = DEAL[T.mode];
      return L(`ซื้อ${G.th}มา ${all} บาท ขายไป${T.mode === 'gain' ? 'ได้กำไร' : 'ขาดทุน'} ${T.pct}% ${first ? `${w.th}กี่บาท` : 'ขายไปราคากี่บาท'}`, `A shop buys a ${G.en} for ${all} baht and sells it at a ${w.en} of ${T.pct}%. ${first ? `How many baht is the ${w.en}?` : 'How many baht is the selling price?'}`);
    },
    todo: (T) => (T.mode === 'of' ? null : T.step === 'amt' ? L(`ขั้นที่ 1: หา${DEAL[T.mode].th}`, `Step 1: find the ${DEAL[T.mode].en}.`) : L('ขั้นที่ 2: หาราคาขาย', 'Step 2: find the selling price.')),
    hint: (T) => [T.step === 'price' ? (T.mode === 'gain' ? L('ราคาขาย = ทุน + กำไร', 'Selling price = cost + profit') : T.mode === 'loss' ? L('ราคาขาย = ทุน − ขาดทุน', 'Selling price = cost − loss') : L('ราคาขาย = ราคาที่ติดไว้ − ส่วนลด', 'Sale price = marked price − discount'))
      : L(`${T.pct}% ของ ${int(T.all)} คือ ${T.pct}/100 × ${int(T.all)}`, `${T.pct}% of ${int(T.all)} is ${T.pct}/100 × ${int(T.all)}`)],
    work(T, step) {
      const amt = T.all * T.pct / 100, s = `${T.pct}/100 × ${int(T.all)} = ${int(amt)}`;
      return both(step === 'price' ? `${s}, ${int(T.all)} ${T.mode === 'gain' ? '+' : '−'} ${int(amt)} = ${dec(T.want.price)}` : s);
    },
    unit: (T) => (T.mode === 'of' ? C.crowds[T.thing].unit : money),
  };
  say.cross = {
    ask(T) {
      if (T.mode === 'sort') return L('มุมแต่ละคู่เกิดจากเส้นตัดขวางตัดเส้นตรงสองเส้น คู่ใดทำให้เส้นตรงสองเส้นขนานกัน', 'A transversal cuts two lines. Which pairs of angles make the two lines parallel?');
      const a = T.name[T.from], b = T.name[T.to];
      if (T.mode === 'size') { const n = ['pl', 'qr'].includes(T.from) ? T.theta : 180 - T.theta; return L(`เส้นตรงสองเส้นขนานกัน มุม ${a} มีขนาด ${deg(n)} มุม ${b} มีขนาดกี่องศา`, `The two lines are parallel. Angle ${a} is ${deg(n)}. How many degrees is angle ${b}?`); }
      return T.rel === 'alt' ? L(`มุมใดเป็นมุมแย้งกับมุม ${a}`, `Which angle is the alternate angle of angle ${a}?`) : L(`มุมใดเป็นมุมภายในที่อยู่บนข้างเดียวกันของเส้นตัดขวางกับมุม ${a}`, `Which angle is an interior angle on the same side of the transversal as angle ${a}?`);
    },
    hint: (T) => (T.mode === 'sort' || T.mode === 'size' ? [L('เส้นตรงขนานกันเมื่อมุมแย้งมีขนาดเท่ากัน', 'Lines are parallel when alternate angles are equal.'), L('หรือเมื่อมุมภายในบนข้างเดียวกันรวมกันได้ 180°', 'Or when interior angles on the same side add up to 180°.')]
      : [L('มุมภายในอยู่ระหว่างเส้นตรงสองเส้น', 'Interior angles are between the two lines.'), T.rel === 'alt' ? L('มุมแย้งอยู่คนละข้างของเส้นตัดขวาง', 'Alternate angles are on opposite sides of the transversal.') : L('ให้มองหามุมที่อยู่ข้างเดียวกันของเส้นตัดขวาง', 'Look on the same side of the transversal.')]),
    work(T) {
      if (T.mode === 'sort') return L('มุมแย้งต้องเท่ากัน มุมภายในข้างเดียวกันต้องรวมกันได้ 180°', 'Alternate angles must be equal; interior angles on the same side must add up to 180°.');
      const a = T.name[T.from], b = T.name[T.to];
      if (T.mode === 'pair') return L(`มุม ${b} กับมุม ${a} เป็น${REL[T.rel].th}`, `Angles ${b} and ${a} are ${REL[T.rel].en}.`);
      const n = ['pl', 'qr'].includes(T.from) ? T.theta : 180 - T.theta;
      return T.rel === 'alt' ? L(`มุมแย้งมีขนาดเท่ากัน จึงเป็น ${deg(n)}`, `Alternate angles are equal, so it is ${deg(n)}.`) : both(`180° − ${deg(n)} = ${deg(180 - n)}`);
    },
    unit: () => L('องศา', 'degrees'),
  };
  say.rail = {
    ask: (T) => (T.mode === 'gap' ? L(`วางรางใหม่ให้ขนานกับรางเดิม โดยอยู่ห่างกัน ${T.d} เมตร`, `Lay a new rail parallel to the old one, ${T.d} metres away.`)
      : T.mode === 'alt' ? L(`มุมที่รางบนมีขนาด ${deg(T.g)} หมุนรางล่างให้มุมแย้ง (สีฟ้า) ทำให้รางขนานกัน`, `The angle at the top rail is ${deg(T.g)}. Turn the bottom rail so that the alternate angle (blue) makes the rails parallel.`)
        : L(`มุมที่รางบนมีขนาด ${deg(T.g)} หมุนรางล่างให้มุมภายในข้างเดียวกัน (สีฟ้า) ทำให้รางขนานกัน`, `The angle at the top rail is ${deg(T.g)}. Turn the bottom rail so that the interior angle on the same side (blue) makes the rails parallel.`)),
    hint: (T) => [T.mode === 'gap' ? L('เส้นขนานอยู่ห่างกันเท่ากันเสมอ วัดระยะตั้งฉากทั้งสองข้าง', 'Parallel lines are always the same distance apart. Check both ends.') : T.mode === 'alt' ? L('เส้นขนานกันเมื่อมุมแย้งมีขนาดเท่ากัน', 'The rails are parallel when alternate angles are equal.') : L('เส้นขนานกันเมื่อมุมภายในบนข้างเดียวกันรวมกันได้ 180°', 'The rails are parallel when the interior angles on one side add up to 180°.')],
    work: (T) => (T.mode === 'gap' ? L(`ระยะห่างทั้งสองข้างเท่ากัน คือ ${T.d} เมตร`, `Both ends are ${T.d} metres apart.`) : T.mode === 'alt' ? L(`มุมแย้งเท่ากัน: ${deg(T.g)} = ${deg(T.g)}`, `Alternate angles are equal: ${deg(T.g)} = ${deg(T.g)}`) : both(`${deg(T.g)} + ${deg(180 - T.g)} = 180°`)),
    knob: { l: L('ปลายซ้าย', 'Left end'), r: L('ปลายขวา', 'Right end'), x: L('มุมสีฟ้า', 'Blue angle') },
    unit: (T) => (T.mode === 'gap' ? L('ม.', 'm') : both('°')),
  };
  say.quad = {
    ask: (T) => L(`แตะทุกรูปที่มี "${C.props[T.prop].th}"`, `Tap every shape that has ${C.props[T.prop].en}.`),
    hint: (T) => [T.prop.startsWith('diag') ? L('เส้นทแยงมุมคือเส้นที่ลากเชื่อมมุมที่อยู่ตรงข้ามกัน ลองนึกภาพทั้งสองเส้น', 'A diagonal joins two opposite corners. Picture both of them.') : T.prop.startsWith('par') ? L('ด้านที่ขนานกันจะไม่ตัดกัน ถึงจะต่อให้ยาวออกไป', 'Parallel sides never meet, however far you extend them.') : L('ตรวจทีละรูปว่าตรงทั้งข้อความหรือไม่', 'Check each shape against the whole sentence.')],
    work: (T) => L(T.goal.map((s) => C.shapes[s].th).join(', '), T.goal.map((s) => C.shapes[s].en).join(', ')),
  };
  say.build = {
    ask(T) {
      const [p, q, d] = T.knobs.map((k) => k.want), S = C.shapes[T.shape];
      const th = { square: '', rectangle: '', rhombus: '', parallelogram: '' }, en = Object.assign({}, th);
      if (T.mode === 'sides') {
        Object.assign(th, { square: `ด้านยาว ${p} เซนติเมตร`, rectangle: `ฐานยาว ${p} เซนติเมตร ด้านข้างยาว ${q} เซนติเมตร`, rhombus: `ด้านยาว ${p} เซนติเมตร และมุมหนึ่งกาง ${deg(d)}`, parallelogram: `ฐานยาว ${p} เซนติเมตร ด้านข้างยาว ${q} เซนติเมตร และมุมที่ฐานกาง ${deg(d)}` });
        Object.assign(en, { square: `with ${p} cm sides`, rectangle: `with a ${p} cm base and ${q} cm sides`, rhombus: `with ${p} cm sides and an angle of ${deg(d)}`, parallelogram: `with a ${p} cm base, ${q} cm sides and a base angle of ${deg(d)}` });
      } else {
        Object.assign(th, { square: `เส้นทแยงมุมยาว ${p} เซนติเมตร`, rhombus: `เส้นทแยงมุมเส้นที่ 1 ยาว ${p} เซนติเมตร เส้นที่ 2 ยาว ${q} เซนติเมตร`, rectangle: `เส้นทแยงมุมยาว ${p} เซนติเมตร และตัดกันเป็นมุม ${deg(d)}`, parallelogram: `เส้นทแยงมุมเส้นที่ 1 ยาว ${p} เซนติเมตร เส้นที่ 2 ยาว ${q} เซนติเมตร และตัดกันเป็นมุม ${deg(d)}` });
        Object.assign(en, { square: `with ${p} cm diagonals`, rhombus: `with diagonal 1 of ${p} cm and diagonal 2 of ${q} cm`, rectangle: `with ${p} cm diagonals that cross at ${deg(d)}`, parallelogram: `with diagonal 1 of ${p} cm and diagonal 2 of ${q} cm, crossing at ${deg(d)}` });
      }
      return L(`สร้าง${S.th} ที่มี${th[T.shape]}`, `Build a ${S.en} ${en[T.shape]}.`);
    },
    hint: (T) => [T.mode === 'sides' ? L('ด้านตรงข้ามยาวเท่ากัน รูปที่มีมุมฉากต้องตั้งมุม 90° รูปที่ด้านเท่ากันทุกด้านต้องตั้งความยาวให้เท่ากัน', 'Opposite sides are equal. Right angles are 90°, and shapes with four equal sides need equal lengths.')
      : L('จัตุรัสและผืนผ้ามีเส้นทแยงมุมยาวเท่ากัน จัตุรัสและขนมเปียกปูนมีเส้นทแยงมุมตัดกัน 90°', 'Squares and rectangles have equal diagonals. In squares and rhombuses the diagonals cross at 90°.')],
    work(T) { const [p, q, d] = T.knobs.map((k) => k.want); return L(`${C.shapes[T.shape].th}: ${p} ซม. ${q} ซม. ${deg(d)}`, `${C.shapes[T.shape].en}: ${p} cm, ${q} cm, ${deg(d)}`); },
    knobs: (T) => (T.mode === 'sides' ? { p: L('ฐาน', 'Base'), q: L('ด้านข้าง', 'Side'), deg: L('มุม', 'Angle') } : { p: L('ทแยงมุมเส้นที่ 1', 'Diagonal 1'), q: L('ทแยงมุมเส้นที่ 2', 'Diagonal 2'), deg: L('มุมที่ตัดกัน', 'Crossing angle') }),
  };
  say.land = {
    ask(T) {
      const S = C.plots[T.plot], shape = C.shapes[T.rhombus ? 'rhombus' : 'parallelogram'];
      if (T.mode === 'poly') return L(`${S.th}ประกอบด้วยรูปสี่เหลี่ยมผืนผ้าฐาน ${T.b2} เมตร ต่อกับรูปสี่เหลี่ยมด้านขนานฐาน ${T.b} เมตร สูง ${T.h} เมตรทั้งสองรูป มีพื้นที่กี่ตารางเมตร`, `The ${S.en} is a rectangle with a base of ${T.b2} metres joined to a parallelogram with a base of ${T.b} metres. Both are ${T.h} metres high. What is the area in square metres?`);
      const is = L(`${S.th}เป็น${shape.th}`, `The ${S.en} is a ${shape.en}`);
      if (T.mode === 'area') return L(`${is.th} ฐานยาว ${T.b} เมตร สูง ${T.h} เมตร มีพื้นที่กี่ตารางเมตร`, `${is.en} with a base of ${T.b} metres and a height of ${T.h} metres. What is its area in square metres?`);
      if (T.mode === 'height') return L(`${is.th} มีพื้นที่ ${T.b * T.h} ตารางเมตร ฐานยาว ${T.b} เมตร สูงกี่เมตร`, `${is.en} with an area of ${T.b * T.h} square metres and a base of ${T.b} metres. How many metres high is it?`);
      return T.rhombus ? L(`${is.th} ด้านยาว ${T.b} เมตร ล้อมรั้วรอบยาวกี่เมตร`, `${is.en} with ${T.b} metre sides. How many metres of fence go around it?`) : L(`${is.th} ฐานยาว ${T.b} เมตร ด้านข้างยาว ${T.s} เมตร ล้อมรั้วรอบยาวกี่เมตร`, `${is.en} with a base of ${T.b} metres and sides of ${T.s} metres. How many metres of fence go around it?`);
    },
    hint: (T) => [T.mode === 'perim' ? L('ความยาวรอบรูปคือความยาวของด้านทั้งสี่รวมกัน', 'The perimeter is all four sides added together.') : L('พื้นที่รูปสี่เหลี่ยมด้านขนาน = ความสูง × ความยาวของฐาน (ความสูงต้องตั้งฉากกับฐาน)', 'Area of a parallelogram = height × base. The height is at right angles to the base.')]
      .concat(T.mode === 'height' ? [L('ความสูง = พื้นที่ ÷ ฐาน', 'Height = area ÷ base')] : T.mode === 'poly' ? [L('หาพื้นที่ทีละรูป แล้วนำมาบวกกัน', 'Find each area, then add.')] : []),
    work: (T) => both({ area: `${T.h} × ${T.b} = ${T.h * T.b}`, height: `${T.b * T.h} ÷ ${T.b} = ${T.h}`, perim: T.rhombus ? `4 × ${T.b} = ${4 * T.b}` : `2 × (${T.b} + ${T.s}) = ${2 * (T.b + T.s)}`, poly: `(${T.h} × ${T.b2}) + (${T.h} × ${T.b}) = ${T.h * T.b2} + ${T.h * T.b} = ${T.h * (T.b + T.b2)}` }[T.mode]),
    unit: (T) => (['area', 'poly'].includes(T.mode) ? L('ตารางเมตร', 'square metres') : L('เมตร', 'metres')),
  };
  say.prism = {
    ask: (T) => (T.mode === 'sort' ? L('แยกรูปทรงที่เป็นปริซึมออกจากรูปทรงอื่น', 'Sort the solids: which ones are prisms?') : L(`ปริซึมที่มีฐานเป็นรูป${C.polygons[T.n].th} มีกี่${C.parts[T.part].th}`, `A prism has a base that is a ${C.polygons[T.n].en}. How many ${C.parts[T.part].en} does it have?`)),
    hint: (T) => (T.mode === 'sort' ? [L('ปริซึมมีหน้าตัดหรือฐานสองหน้าเป็นรูปหลายเหลี่ยมที่เท่ากันทุกประการและขนานกัน', 'A prism has two identical, parallel bases that are polygons.'), L('หน้าข้างทุกหน้าของปริซึมเป็นรูปสี่เหลี่ยมด้านขนาน', 'Every side face of a prism is a parallelogram.')]
      : [T.part === 'faces' ? L('นับหน้าข้างก่อน แล้วบวกฐานอีก 2 หน้า', 'Count the side faces, then add the 2 bases.') : T.part === 'edges' ? L('นับขอบของฐานบน ฐานล่าง และขอบที่เชื่อมกัน', 'Count the edges of both bases and the edges that join them.') : L('จุดยอดอยู่ที่มุมของฐานทั้งสอง', 'The corners are the corners of the two bases.')]),
    work: (T) => (T.mode === 'sort' ? L('ปริซึมมีฐานเป็นรูปหลายเหลี่ยมที่เท่ากันและขนานกันสองหน้า', 'A prism has two equal, parallel bases that are polygons.') : both({ faces: `${T.n} + 2 = ${T.n + 2}`, edges: `3 × ${T.n} = ${3 * T.n}`, corners: `2 × ${T.n} = ${2 * T.n}` }[T.part])),
    knobs: (T) => ({ v: C.parts[T.part] }),
    unit: (T) => (T.mode === 'sort' ? null : C.parts[T.part]),
  };
  say.tank = {
    ask(T) {
      const box = L(`ตู้ปลาทรงสี่เหลี่ยมมุมฉาก ภายในยาว ${T.l} เซนติเมตร กว้าง ${T.w} เซนติเมตร`, `Inside, a fish tank is ${T.l} cm long and ${T.w} cm wide`);
      return {
        cubes: () => L(`ชั้นล่างวางลูกบาศก์ ${T.l} × ${T.w} ลูก ต้องวางกี่ชั้นจึงจะมีปริมาตร ${T.V} ลูกบาศก์หน่วย`, `The bottom layer has ${T.l} × ${T.w} cubes. How many layers make a volume of ${T.V} cubic units?`),
        vol: () => L(`กล่องทรงสี่เหลี่ยมมุมฉากยาว ${T.l} เซนติเมตร กว้าง ${T.w} เซนติเมตร สูง ${T.h} เซนติเมตร มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, `A box is ${T.l} cm long, ${T.w} cm wide and ${T.h} cm high. What is its volume in cubic centimetres?`),
        litre: () => L(`${box.th} สูง ${T.h} เซนติเมตร มีความจุกี่ลิตร`, `${box.en}, and ${T.h} cm high. How many litres does it hold?`),
        level: () => L(`${box.th} เทน้ำลงไป ${dec(T.ml)} ลิตร น้ำสูงกี่เซนติเมตร`, `${box.en}. Pour in ${dec(T.ml)} l of water. How many cm deep is it?`),
      }[T.mode]();
    },
    hint: (T) => ({
      cubes: [L(`หนึ่งชั้นมี ${T.l} × ${T.w} = ${T.l * T.w} ลูก`, `One layer has ${T.l} × ${T.w} = ${T.l * T.w} cubes.`)],
      vol: [L('ปริมาตร = ความกว้าง × ความยาว × ความสูง', 'Volume = width × length × height')],
      litre: [L('ความจุ = ความกว้าง × ความยาว × ความสูง (วัดภายใน)', 'Capacity = width × length × height, measured inside'), L('1 ลิตร = 1,000 ลูกบาศก์เซนติเมตร', '1 litre = 1,000 cubic centimetres')],
      level: [L('1 ลิตร = 1,000 ลูกบาศก์เซนติเมตร', '1 litre = 1,000 cubic centimetres'), L('ความสูงของน้ำ = ปริมาตรน้ำ ÷ พื้นที่ก้นตู้', 'Depth = volume of water ÷ area of the bottom')],
    }[T.mode]),
    work(T) {
      const { l, w } = T;
      if (T.mode === 'cubes') return both(`${T.V} ÷ (${l} × ${w}) = ${T.V / (l * w)}`);
      if (T.mode === 'level') return L(`${dec(T.ml)} ลิตร = ${int(T.ml)} ลบ.ซม., ${int(T.ml)} ÷ (${l} × ${w}) = ${T.h}`, `${dec(T.ml)} l = ${int(T.ml)} cubic cm, ${int(T.ml)} ÷ (${l} × ${w}) = ${T.h}`);
      const v = l * w * T.h, s = `${l} × ${w} × ${T.h} = ${int(v)}`;
      return T.mode === 'vol' ? both(s) : L(`${s} ลบ.ซม. = ${dec(v)} ลิตร`, `${s} cubic cm = ${dec(v)} l`);
    },
    knob: { h: L('จำนวนชั้น', 'Layers') },
    unit: (T) => ({ cubes: L('ชั้น', 'layers'), vol: L('ลูกบาศก์เซนติเมตร', 'cubic cm'), litre: L('ลิตร', 'litres'), level: L('เซนติเมตร', 'cm') }[T.mode]),
  };
})(typeof window !== 'undefined' ? window : globalThis);
