// Four-choice questions for Math Market: wording and the usual mistakes, one maker per station (see platform/choice.js).
// The numbers come from the station's own job, so every Prathom 4 limit still holds.
(function (root) {
  const KK = root.KK;
  const C = KK.content.mathMarket;
  const { L, int, numbers } = KK.choice;
  const baht = (v) => (v % 100 ? int(Math.floor(v / 100)) + '.' + String(v % 100).padStart(2, '0') : int(v / 100)); // satang -> baht
  const kg = (g) => String(g / 1000);
  const m2 = (n) => L(`${n} ตารางเมตร`, `${n} square metre${n === 1 ? '' : 's'}`), m = (n) => L(`${n} เมตร`, `${n} metre${n === 1 ? '' : 's'}`);
  const digits = (n) => [...String(n)].map(Number);
  const swap = (n, i) => { const d = digits(n); [d[i], d[i + 1]] = [d[i + 1], d[i]]; return d[0] ? Number(d.join('')) : NaN; };
  const swaps = (n) => digits(n).slice(1).map((_, i) => swap(n, i)).filter((x) => x && x !== n);
  const PLACE = { 1000: L('พัน', 'thousand'), 10000: L('หมื่น', 'ten thousand'), 100000: L('แสน', 'hundred thousand'), 1000000: L('ล้าน', 'million') };
  const KINDS = { acute: L('มุมแหลม', 'Acute angle'), right: L('มุมฉาก', 'Right angle'), obtuse: L('มุมป้าน', 'Obtuse angle'), straight: L('มุมตรง', 'Straight angle'), reflex: L('มุมกลับ', 'Reflex angle') };
  const biggest = (t, form, list, show, th, en) => { // which of these is the most / the least?
    const max = t.chance(0.6), s = list.slice().sort((a, b) => (max ? b.v - a.v : a.v - b.v));
    return { form, q: L(`${th}ใด${max ? 'มากที่สุด' : 'น้อยที่สุด'}`, `Which ${en} is the ${max ? 'largest' : 'smallest'}?`), right: show(s[0]), wrong: s.slice(1).map(show),
      why: L('เรียงจาก' + (max ? 'มากไปน้อย: ' : 'น้อยไปมาก: ') + s.map((x) => show(x).th).join(', '), 'In order: ' + s.map((x) => show(x).en).join(', ')) };
  };
  const plain = (s, v) => ({ th: String(s), en: String(s), v });

  // ---- fractions: value kept as a whole number of 1/d parts
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function mixed(n, d) { const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), r = n % d; return r ? (w ? w + ' ' : '') + `${r}/${d}` : String(w); }
  const value = (n, d) => { const g = gcd(n, d); return `${n / g}/${d / g}`; };
  const fr = (n, d, text) => (n > 0 ? plain(text || mixed(n, d), value(n, d)) : null);

  C.choices = {
    bank(t, T) {
      if (T.mode === 'read') {
        const n = T.target, form = t.pick(['digits', 'words', 'place', 'compare']);
        if (form === 'digits') return { form, q: L(`"${C.words.thai(n)}" ตรงกับจำนวนใด`, `Which number is "${C.words.english(n)}"?`), ...numbers(t, n, swaps(n).concat(n * 10), int, { step: 100 }) };
        if (form === 'words') return { form, q: L(`${int(n)} อ่านว่าอย่างไร`, `How do you read ${int(n)}?`), ...numbers(t, n, swaps(n).filter((x) => String(x).slice(-2) !== '01'), (x) => L(C.words.thai(x), C.words.english(x)), { step: 1000 }) };
        if (form === 'place') {
          const d = digits(n), spots = d.map((x, i) => i).filter((i) => d[i] && d.indexOf(d[i]) === d.lastIndexOf(d[i]) && i < d.length - 1);
          if (!spots.length) return null;
          const i = t.pick(spots), p = d.length - 1 - i;
          return { form, q: L(`เลขโดด ${d[i]} ในจำนวน ${int(n)} มีค่าเท่าใด`, `What is the value of the digit ${d[i]} in ${int(n)}?`), ...numbers(t, d[i] * 10 ** p, [p + 1, p - 1, p - 2, p + 2, 0].filter((k) => k >= 0 && k < d.length).map((k) => d[i] * 10 ** k), int) };
        }
        const list = [...new Set([n, ...t.shuffle(swaps(n)), n + 900, n - 90])].slice(0, 4).map((v) => ({ v }));
        return list.length < 4 ? null : biggest(t, form, list, (x) => plain(int(x.v), x.v), 'จำนวน', 'number');
      }
      const [pa, pb] = T.places.map((i) => L(C.bankPlaces.th[i], C.bankPlaces.en[i]));
      if (T.mode === 'round') {
        const { n, place: p } = T, low = Math.floor(n / p) * p, near = (q) => Math.floor((n + q / 2) / q) * q;
        return { form: 'round', q: L(`ค่าประมาณเป็นจำนวนเต็ม${PLACE[p].th}ของ ${int(n)} คือจำนวนใด`, `Round ${int(n)} to the nearest ${PLACE[p].en}.`),
          ...numbers(t, T.target, [low, low + p, near(p / 10), near(p * 10)], int, { step: p }) };
      }
      const A = digits(T.a).reverse(), B = digits(T.b).reverse(), col = (f) => Number(A.map((x, i) => f(x, B[i] || 0)).reverse().join(''));
      const slips = [100, 1000, 10000].flatMap((k) => [T.target + k, T.target - k]);
      if (T.mode === 'add') return { form: 'add', q: L(`${pa.th}ส่งเงิน ${int(T.a)} บาท ${pb.th}ส่งเงิน ${int(T.b)} บาท รวมเป็นเงินกี่บาท`, `${pa.en} sends ${int(T.a)} baht. ${pb.en} sends ${int(T.b)} baht. How much is that in all?`),
        ...numbers(t, T.target, slips.concat(col((x, y) => (x + y) % 10)), int, { step: 10 }), why: L(`${int(T.a)} + ${int(T.b)} = ${int(T.target)}`, `${int(T.a)} + ${int(T.b)} = ${int(T.target)}`) };
      return { form: 'sub', q: T.variant === 'goal' ? L(`เป้าหมายยอดขาย ${int(T.a)} บาท ขายได้แล้ว ${int(T.b)} บาท ยังขาดอีกกี่บาท`, `The sales goal is ${int(T.a)} baht. The shop has sold ${int(T.b)} baht. How much is missing?`)
        : L(`${pa.th}ขายได้ ${int(T.a)} บาท ${pb.th}ขายได้ ${int(T.b)} บาท ${pa.th}ขายได้มากกว่ากี่บาท`, `${pa.en} sold ${int(T.a)} baht. ${pb.en} sold ${int(T.b)} baht. How much more did ${pa.en} sell?`),
        ...numbers(t, T.target, slips.concat(col((x, y) => Math.abs(x - y))), int, { step: 10 }), why: L(`${int(T.a)} − ${int(T.b)} = ${int(T.target)}`, `${int(T.a)} − ${int(T.b)} = ${int(T.target)}`) };
    },

    checkout(t, T, { station }) {
      const total = station.totalOf(T);
      if (T.step === 'change') {
        const c = T.paid - total;
        return { form: 'change', q: L(`ซื้อของราคารวม ${baht(total)} บาท จ่ายเงิน ${baht(T.paid)} บาท ได้เงินทอนกี่บาท`, `The shopping costs ${baht(total)} baht. You pay ${baht(T.paid)} baht. How much change do you get?`),
          ...numbers(t, c, [c + 100, c + 1000, c - 1000, c - 100, Math.ceil(T.paid / 100) * 100 - Math.floor(total / 100) * 100 + total % 100], baht, { step: 25 }), why: L(`${baht(T.paid)} − ${baht(total)} = ${baht(c)}`, `${baht(T.paid)} − ${baht(total)} = ${baht(c)}`) };
      }
      const say = (l) => { const I = C.items[l.item], p = baht(l.price); return L(`${I.th} ${l.qty} ${I.unitTh} ${I.unitTh}ละ ${p} บาท`, `${l.qty} ${I.en[l.qty === 1 ? 0 : 1]} at ${p} baht each`); };
      const S = T.lines.map(say), list = (k, and) => (S.length > 1 ? S.slice(0, -1).map((x) => x[k]).join(', ') + and + S[S.length - 1][k] : S[0][k]);
      const costs = T.lines.map((l) => l.qty * l.price), prices = T.lines.map((l) => l.price);
      const near = [total + 1000, total - 1000, total + prices[0], total - prices[0]].concat(S.length > 1 ? [total - costs[0], prices.reduce((a, b) => a + b, 0), costs[0] + prices.slice(1).reduce((a, b) => a + b, 0)] : [prices[0] + T.lines[0].qty * 100]);
      const work = T.lines.map((l) => (l.qty > 1 ? (S.length > 1 ? `(${l.qty} × ${baht(l.price)})` : `${l.qty} × ${baht(l.price)}`) : baht(l.price))).join(' + ') + ' = ' + baht(total);
      return { form: S.length > 1 ? 'basket' : 'times', q: L(`ซื้อ${list('th', ' และ')} ต้องจ่ายเงินกี่บาท`, `You buy ${list('en', ' and ')}. How many baht do you pay?`), ...numbers(t, total, near, baht, { step: 200 }), why: L(work, work) };
    },

    tray(t, T) {
      const P = C.packing[T.pack], { n, k } = T, q = Math.floor(n / k), r = n % k;
      const show = (a, b) => ({ th: `ได้ ${int(a)} ${P.boxTh} เหลือ ${b} ${P.unitTh}`, en: `${int(a)}, with ${b} left over`, v: a + '/' + b });
      const wrong = [[q - 1, r + k], [q + 1, r], [q, r + 1 < k ? r + 1 : r - 1], [q + 10, r], [q - 10, r], [q - 1, r]].filter(([a, b]) => a > 0 && b >= 0);
      return { form: 'share', q: L(`มี${P.th} ${int(n)} ${P.unitTh} บรรจุ${P.boxTh}ละ ${k} ${P.unitTh} ให้ได้มากที่สุด จะได้กี่${P.boxTh} และเหลือกี่${P.unitTh}`, `Pack ${int(n)} ${P.en}, ${k} in each ${P.boxEn}. How many full ones do you get, and how many ${P.en} are left?`),
        right: show(q, r), wrong: [show(...wrong[0]), ...t.shuffle(wrong.slice(1)).map((x) => show(...x))], why: L(`${int(n)} ÷ ${k} = ${int(q)} เศษ ${r}`, `${int(n)} ÷ ${k} = ${int(q)} remainder ${r}`) };
    },

    tag(t, T) {
      const I = C.items[T.item], u = T.unit;
      return { form: 'each', q: L(`${I.th} ${T.k} ${I.unitTh} ราคา ${int(T.price)} บาท ราคา${I.unitTh}ละกี่บาท`, `${T.k} ${I.en[1]} cost ${int(T.price)} baht. How much is one?`),
        ...numbers(t, u, [u + 1, u - 1, u + 10, u - 10, u * 10, ...swaps(u)], int, { step: 2 }), why: L(`${int(T.price)} ÷ ${T.k} = ${int(u)}`, `${int(T.price)} ÷ ${T.k} = ${int(u)}`) };
    },

    clock(t, T) {
      const J = C.jobs[T.job], two = (n) => String(n).padStart(2, '0');
      const at = (x) => L(`${two(Math.floor(x / 60))}.${two(x % 60)} น.`, `${two(Math.floor(x / 60))}:${two(x % 60)}`);
      const h = (x) => Math.floor(x / 60), mins = (x) => (x === 1 ? '1 minute' : x + ' minutes'), min = (x) => L(`${x} นาที`, mins(x)), hours = (n) => (n === 1 ? '1 hour' : n + ' hours');
      const long = (x) => (x < 60 ? min(x) : x % 60 ? L(`${h(x)} ชั่วโมง ${x % 60} นาที`, `${hours(h(x))} ${mins(x % 60)}`) : L(`${h(x)} ชั่วโมง`, hours(h(x))));
      const near = (x) => [x + 60, x - 60, x + 10, x - 10, x + 40];
      const day = { step: 5, ok: (x) => x > 0 && x < 1440 };
      if (T.mode === 'duration') {
        if (T.dur > 60 && T.dur % 60 && t.chance(0.4)) return { form: 'units', q: L(`${T.dur} นาที เท่ากับกี่ชั่วโมง กี่นาที`, `How many hours and minutes are ${T.dur} minutes?`),
          ...numbers(t, T.dur, [Math.floor(T.dur / 100) * 60 + T.dur % 100, ...near(T.dur)], long, { step: 5, ok: (x) => x > 60 }), why: L(`1 ชั่วโมง = 60 นาที ดังนั้น ${T.dur} = ${h(T.dur)} × 60 + ${T.dur % 60}`, `1 hour = 60 minutes, so ${T.dur} = ${h(T.dur)} × 60 + ${T.dur % 60}`) };
        return { form: 'table', q: L(`จากตาราง งาน "${J.th}" ใช้เวลานานเท่าใด`, `How long does the job "${J.en}" take in the timetable?`), fig: T,
          ...numbers(t, T.dur, near(T.dur), long, { step: 5 }), why: L(`${at(T.start).th} ถึง ${at(T.end).th} = ${long(T.dur).th}`, `${at(T.start).en} to ${at(T.end).en} = ${long(T.dur).en}`) };
      }
      const d = T.minutesOnly ? min(T.dur) : long(T.dur), end = T.mode === 'end';
      const [a, b] = end ? [T.start, T.end] : [T.end, T.start];
      return { form: T.mode, q: end ? L(`งาน "${J.th}" เริ่มเวลา ${at(a).th} ใช้เวลา ${d.th} จะเสร็จเวลาใด`, `The job "${J.en}" starts at ${at(a).en} and takes ${d.en}. When does it end?`)
        : L(`งาน "${J.th}" ใช้เวลา ${d.th} ต้องเสร็จเวลา ${at(a).th} ต้องเริ่มเวลาใด`, `The job "${J.en}" takes ${d.en} and must end at ${at(a).en}. When must it start?`),
        ...numbers(t, b, near(b).concat(2 * a - b), at, day), why: L(`${at(T.start).th} + ${long(T.dur).th} = ${at(T.end).th}`, `${at(T.start).en} + ${long(T.dur).en} = ${at(T.end).en}`) };
    },

    bakery(t, T) {
      const cake = C.cakes[T.cake];
      const Q = (o) => Object.assign(o, { frac: true, wrong: o.wrong.filter(Boolean) });
      const some = (...a) => t.shuffle(a);
      if (T.mode === 'same') {
        const { n, d } = T.parts[0], fam = [2, 4, 8].includes(d) ? [2, 4, 8] : [3, 6, 12], raw = (a, b) => fr(a, b, `${a}/${b}`);
        if (t.chance(0.5)) {
          const k = t.pick([2, 3]);
          return Q({ form: 'equal', q: L(`เศษส่วนใดเท่ากับ ${n}/${d}`, `Which fraction is equal to ${n}/${d}?`), right: raw(n * k, d * k), wrong: some(raw(n + k, d + k), raw(n, d * k), raw(n * k, d), raw(n * k + 1, d * k), raw(n * k - 1, d * k)),
            why: L(`${n}/${d} = (${n} × ${k}) / (${d} × ${k}) = ${n * k}/${d * k}`, `${n}/${d} = (${n} × ${k}) / (${d} × ${k}) = ${n * k}/${d * k}`) });
        }
        const all = t.shuffle(fam.flatMap((b) => Array.from({ length: b - 1 }, (_, i) => ({ s: `${i + 1}/${b}`, v: (i + 1) / b }))));
        const list = all.filter((x, i) => all.findIndex((y) => y.v === x.v) === i).slice(0, 4);
        return Q(biggest(t, 'compare', list, (x) => plain(x.s, x.v), 'เศษส่วน', 'fraction'));
      }
      if (T.mode === 'add') {
        const [a, b] = T.parts, hi = Math.max(a.d, b.d), lo = Math.min(a.d, b.d), sum = a.n + b.n, R = T.target * hi / 24;
        return Q({ form: 'add', q: L(`ทำ${cake.th}ใช้แป้ง ${a.n}/${a.d} ถุง และใช้ตกแต่งอีก ${b.n}/${b.d} ถุง ใช้แป้งทั้งหมดกี่ถุง`, `A ${cake.en} needs ${a.n}/${a.d} bag of flour, and ${b.n}/${b.d} bag more. How many bags is that in all?`),
          right: fr(R, hi), wrong: some(fr(sum, a.d + b.d), fr(sum, hi), fr(sum, lo), fr(R + 1, hi), fr(R - 1, hi)), why: L(`${a.n}/${a.d} + ${b.n}/${b.d} = ${a.n * hi / a.d}/${hi} + ${b.n * hi / b.d}/${hi} = ${R}/${hi}`, `${a.n}/${a.d} + ${b.n}/${b.d} = ${a.n * hi / a.d}/${hi} + ${b.n * hi / b.d}/${hi} = ${R}/${hi}`) });
      }
      if (T.mode === 'sub') {
        const { w, n, d } = T.sold, R = T.target * d / 24, sold = w ? `${w} ${n}/${d}` : `${n}/${d}`;
        return Q({ form: 'sub', q: L(`มี${cake.th} ${T.have} ก้อน ขายไป ${sold} ก้อน เหลือกี่ก้อน`, `The shop has ${T.have} ${cake.en}${T.have > 1 ? 's' : ''}. It sells ${sold}. How much cake is left?`), right: fr(R, d), wrong: some(fr(R + d, d), fr((T.have - w) * d - d + n, d), fr((T.have - w) * d + n, d), fr(R + 1, d), fr(R - 1, d)).concat(fr(R + 2, d), fr(R + 3, d)),
          why: L(`${T.have} − ${sold} = ${mixed(R, d)}`, `${T.have} − ${sold} = ${mixed(R, d)}`) });
      }
      const { w, n, d } = T.parts[0], N = w * d + n, mix = `${w} ${n}/${d}`, imp = `${N}/${d}`, why = L(`${mix} = (${w} × ${d} + ${n}) / ${d} = ${imp}`, `${mix} = (${w} × ${d} + ${n}) / ${d} = ${imp}`);
      const top = (x) => fr(x, d, `${x}/${d}`), both = (a, b) => (a > 0 && b > 0 && b < d ? fr(a * d + b, d, `${a} ${b}/${d}`) : null);
      if (T.mode === 'mixed') return Q({ form: 'mixed', q: L(`${mix} เขียนเป็นเศษเกินได้อย่างไร`, `Write ${mix} as an improper fraction.`), right: top(N), wrong: some(top(w + n), top(w * n + d), top(N + 1), top(w * 10 + n)).concat(top(N - 1), top(N + 2)), why });
      return Q({ form: 'improper', q: L(`${imp} เขียนเป็นจำนวนคละได้อย่างไร`, `Write ${imp} as a mixed number.`), right: both(w, n), wrong: some(both(w, d - n), both(n, w), both(w + 1, n), both(w, n + 1), both(w, n - 1)).concat(both(w + 2, n), both(w + 3, n)), why });
    },

    scale(t, T, { lib, level }) {
      const P = C.produce[T.produce], g = T.target, unit = [0, 100, 10, 1][level], show = (x) => plain(kg(x), x);
      const mess = (a, b, f) => { const fa = String(a % 1000 / 1000).slice(2), fb = String(b % 1000 / 1000).slice(2); const n = f(Number(fa), Number(fb)); return n > 0 && n < 1000 ? f(Math.floor(a / 1000), Math.floor(b / 1000)) * 1000 + Math.round(Number('0.' + n) * 1000) : NaN; }; // decimals lined up from the right
      const form = t.pick(['add', 'sub', 'compare', 'place']);
      if (form === 'add') {
        const parts = lib.split(g, T.portions), sum = parts.map(kg).join(' + '), list = (and) => parts.slice(0, -1).map(kg).join(', ') + and + kg(parts[parts.length - 1]);
        return { form, q: L(`ชั่ง${P.th} ${parts.length} ถุง ได้ ${list(' และ ')} กิโลกรัม รวมหนักกี่กิโลกรัม`, `${parts.length} bags of ${P.en} weigh ${list(' and ')} kg. What is the total in kg?`),
          ...numbers(t, g, [g + 1000, g - 1000, g + 100, g - 100, parts.length === 2 ? mess(parts[0], parts[1], (a, b) => a + b) : NaN], show, { step: unit }), why: L(`${sum} = ${kg(g)}`, `${sum} = ${kg(g)}`) };
      }
      if (form === 'sub') {
        const b = t.pick(T.portions.filter((p) => p < g)), r = g - b;
        return { form, q: L(`มี${P.th} ${kg(g)} กิโลกรัม ขายไป ${kg(b)} กิโลกรัม เหลือกี่กิโลกรัม`, `There are ${kg(g)} kg of ${P.en}. The shop sells ${kg(b)} kg. How many kg are left?`),
          ...numbers(t, r, [r + 1000, r - 1000, r + 100, r - 100, g + b, mess(g, b, (x, y) => x - y)], show, { step: unit }), why: L(`${kg(g)} − ${kg(b)} = ${kg(r)}`, `${kg(g)} − ${kg(b)} = ${kg(r)}`) };
      }
      if (form === 'compare') {
        const w = t.int(0, 3) * 1000, set = new Set();
        while (set.size < 4) set.add(w + (level === 1 ? 100 * t.int(1, 29) : t.pick(level === 2 ? [100, 10] : [100, 10, 1]) * t.int(1, 9) + (level > 1 && t.chance(0.5) ? 100 * t.int(1, 9) : 0)));
        return biggest(t, form, [...set].map((v) => ({ v })), (x) => show(x.v), 'จำนวน', 'number');
      }
      const d = t.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2 + level), i = t.int(1, level), n = `${d[0]}${d[1]}.${d.slice(2).join('')}`, x = d[1 + i], v = (k) => plain(k > 0 ? '0.' + '0'.repeat(k - 1) + x : String(x * 10 ** -k), k);
      return { form, q: L(`เลขโดด ${x} ในจำนวน ${n} มีค่าเท่าใด`, `What is the value of the digit ${x} in ${n}?`), right: v(i), wrong: t.shuffle([-1, 0, 1, 2, 3].filter((k) => k !== i)).map(v) };
    },

    angle(t, T, { station, cfg }) {
      const kindOf = station.kindOf, deg = (n) => plain(n + '°', n), all = Object.keys(KINDS);
      const any = (k) => { const [lo, hi] = { acute: [15, 75], right: [90, 90], obtuse: [105, 165], straight: [180, 180], reflex: [200, 340] }[k]; return t.int(lo / 5, hi / 5) * 5; };
      if (T.mode === 'build') {
        const x = T.target;
        return { form: 'read', q: L('มุมในรูปมีขนาดกี่องศา', 'How big is the angle in the picture?'), fig: Object.assign({}, T, { deg: x }), ...numbers(t, x, [x < 180 ? 180 - x : 360 - x, x + 10, x - 10, x + 20, x - 20, x + 30], deg, { step: 10, ok: (n) => n > 0 && n < 360 }) };
      }
      const kinds = all.filter((k) => k !== 'reflex' || cfg.kinds.includes('reflex')), form = t.pick(['kind', 'size', 'picture']), k = t.pick(kinds), x = any(k);
      const why = L(`${KINDS[k].th} เช่น ${x}°`, `${KINDS[k].en}, for example ${x}°`);
      if (form === 'size') return { form, q: L(`ข้อใดเป็นขนาดของ${KINDS[k].th}`, `Which size is ${/^[AO]/.test(KINDS[k].en) ? 'an' : 'a'} ${KINDS[k].en.toLowerCase()}?`), right: deg(x), wrong: t.shuffle(all.filter((o) => o !== k)).map((o) => deg(any(o))), why };
      return { form, q: form === 'kind' ? L(`มุมขนาด ${x}° เป็นมุมชนิดใด`, `What kind of angle is ${x}°?`) : L('มุมในรูปเป็นมุมชนิดใด', 'What kind of angle is in the picture?'), fig: form === 'picture' ? Object.assign({}, T, { deg: x }) : null,
        right: KINDS[k], wrong: t.shuffle(kinds.filter((o) => o !== k)).map((o) => KINDS[o]), why: kindOf(x) === k ? L(`${x}° เป็น${KINDS[k].th}`, `${x}°: ${KINDS[k].en.toLowerCase()}`) : null };
    },

    floor(t, T) {
      const S = C.stalls[T.stall], { w, l, A, P, g } = T, eq = (s) => L(s, s);
      if (T.mode === 'square') {
        if (T.sq === 'area') return { form: 'square-area', q: L(`${S.th}เป็นรูปสี่เหลี่ยมจัตุรัส มีพื้นที่ ${A} ตารางเมตร มีความยาวรอบรูปกี่เมตร`, `The ${S.en} is a square with an area of ${A} square metres. What is its perimeter?`), ...numbers(t, P, [w, 2 * w, P + 4, P - 4, A], m, { step: 4 }), why: eq(`${w} × ${w} = ${A}, 4 × ${w} = ${P}`) };
        return { form: 'square-perim', q: L(`${S.th}เป็นรูปสี่เหลี่ยมจัตุรัส มีความยาวรอบรูป ${P} เมตร มีพื้นที่กี่ตารางเมตร`, `The ${S.en} is a square with a perimeter of ${P} metres. What is its area?`), ...numbers(t, A, [w, P, 2 * P, (w + 1) ** 2, (w - 1) ** 2], m2, { step: 2 }), why: eq(`${P} ÷ 4 = ${w}, ${w} × ${w} = ${A}`) };
      }
      const other = g === w ? l : w;
      if (T.mode === 'area-side') {
        if (t.chance(0.4)) return { form: 'grid', q: L('รูปสี่เหลี่ยมสีเขียวมีพื้นที่เท่าใด', 'What is the area of the green rectangle?'), fig: Object.assign({}, T, { setW: w, setL: l }), ...numbers(t, A, [P, w + l, A + w, A - w, A + l], m2), why: eq(`${w} × ${l} = ${A}`) };
        return { form: 'area-side', q: L(`${S.th}เป็นรูปสี่เหลี่ยมผืนผ้า มีพื้นที่ ${A} ตารางเมตร ด้านหนึ่งยาว ${g} เมตร อีกด้านยาวกี่เมตร`, `The ${S.en} is a rectangle with an area of ${A} square metres. One side is ${g} metres. How long is the other side?`),
          ...numbers(t, other, [other + 1, other - 1, other + 2, A - g, A - 2 * g], m), why: eq(`${A} ÷ ${g} = ${other}`) };
      }
      if (T.mode === 'perim-side') return { form: 'perim-side', q: L(`${S.th}เป็นรูปสี่เหลี่ยมผืนผ้า มีความยาวรอบรูป ${P} เมตร ด้านหนึ่งยาว ${g} เมตร อีกด้านยาวกี่เมตร`, `The ${S.en} is a rectangle with a perimeter of ${P} metres. One side is ${g} metres. How long is the other side?`),
        ...numbers(t, other, [P - g, P / 2, P - 2 * g, other + 1, other - 1], m), why: eq(`${P} ÷ 2 = ${P / 2}, ${P / 2} − ${g} = ${other}`) };
      const area = t.chance(0.5), size = L(`${S.th}เป็นรูปสี่เหลี่ยมผืนผ้า กว้าง ${w} เมตร ยาว ${l} เมตร`, `The ${S.en} is a rectangle, ${w} metres wide and ${l} metres long.`);
      if (area) return { form: 'area', q: L(size.th + ' มีพื้นที่เท่าใด', size.en + ' What is its area?'), ...numbers(t, A, [P, w + l, A + w, A - l, A + 10], m2), why: eq(`${w} × ${l} = ${A}`) };
      return { form: 'perim', q: L(size.th + ' ต้องล้อมรั้วรอบยาวกี่เมตร', size.en + ' How long is the fence around it?'), ...numbers(t, P, [A, w + l, P + 2, P - 2, 2 * w + l], m, { step: 2 }), why: eq(`2 × (${w} + ${l}) = ${P}`) };
    },

    chart(t, T, { station, lib }) {
      const J = JSON.parse(JSON.stringify(T)), D = C.datasets[T.ds], v = T.values;
      J.step = 'draw'; station.reveal(J, lib); J.step = 'read'; J.entry = '';
      const name = T.items.map((i) => ({ th: `${D.items[i][0]} ${D.items[i][1]}`, en: `${D.items[i][0]} ${D.items[i][2]}` }));
      const N = (n) => L(`${int(n)} ${D.unitTh}`, `${int(n)} ${D.unitEn}`), s = T.scale;
      const forms = ['value', 'diff', 'total'].concat(v.length > 3 ? ['which'] : []), form = t.pick(forms), i = t.int(0, v.length - 1);
      const base = { form, fig: J };
      if (form === 'value') return { ...base, q: L(`จากแผนภูมิ "${D.th}" ${name[i].th} มีกี่${D.unitTh}`, `Chart "${D.en}": how many ${D.unitEn} for ${name[i].en}?`), ...numbers(t, v[i], [v[i] + s, v[i] - s, v[i] / s, ...v.filter((x) => x !== v[i])], N, { step: s }) };
      if (form === 'which') {
        const max = t.chance(0.5), best = max ? Math.max(...v) : Math.min(...v);
        if (v.filter((x) => x === best).length > 1) return null;
        return { ...base, q: L(`จากแผนภูมิ "${D.th}" ข้อใด${max ? 'มากที่สุด' : 'น้อยที่สุด'}`, `Chart "${D.en}": which one has the ${max ? 'most' : 'fewest'}?`), right: name[v.indexOf(best)], wrong: t.shuffle(name.filter((_, j) => j !== v.indexOf(best))) };
      }
      const sum = v.reduce((a, b) => a + b, 0);
      if (form === 'total') return { ...base, q: L(`จากแผนภูมิ "${D.th}" รวมทั้งหมดกี่${D.unitTh}`, `Chart "${D.en}": how many ${D.unitEn} in all?`), ...numbers(t, sum, [sum + s, sum - s, sum - v[0], sum + 2 * s, sum - v[v.length - 1]], N, { step: s }), why: L(`${v.map(int).join(' + ')} = ${int(sum)}`, `${v.map(int).join(' + ')} = ${int(sum)}`) };
      const [a, b] = t.shuffle(v.map((_, j) => j)).slice(0, 2).sort((x, y) => v[y] - v[x]), d = v[a] - v[b];
      if (!d) return null;
      return { ...base, q: L(`จากแผนภูมิ "${D.th}" ${name[a].th} มากกว่า ${name[b].th} กี่${D.unitTh}`, `Chart "${D.en}": how many more ${D.unitEn} for ${name[a].en} than for ${name[b].en}?`), ...numbers(t, d, [d + s, d - s, v[a], v[b], d / s, d + 2 * s], N, { step: s }), why: L(`${int(v[a])} − ${int(v[b])} = ${int(d)}`, `${int(v[a])} − ${int(v[b])} = ${int(d)}`) };
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
