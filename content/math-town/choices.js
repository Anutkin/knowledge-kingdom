// Four-choice questions for Math Town: the usual mistakes, one maker per station (see platform/choice.js).
// Question and working come from words.js, and the numbers from the station's own job, so every Prathom 5 limit still holds.
(function (root) {
  const KK = root.KK;
  const C = KK.content.mathTown;
  const { L, int, numbers } = KK.choice;
  const { dec, raw, mixed, card, top, gcd } = C.f;
  const say = C.say;
  const plain = (s, v) => ({ th: s, en: s, v });
  const both = (s) => L(s, s);
  const Q = (kind, T, form, more) => Object.assign({ form, q: say[kind].ask(T), why: say[kind].work(T, T.steps ? T.step : null), frac: true }, more);
  // fraction options are compared by value, so two ways of writing one fraction never meet
  const value = (n, d) => { const g = gcd(n, d); return `${n / g}/${d / g}`; };
  const fr = (n, d) => (n > 0 && d > 0 ? plain(mixed([n, d]), value(n, d)) : null);
  const list = (t, ...a) => t.shuffle(a).filter(Boolean);
  const thousandths = (unit) => (v) => (unit ? L(`${dec(v)} ${unit.th}`, `${dec(v)} ${unit.en}`) : both(dec(v)));
  const n3 = (v) => Math.round(v);
  const whole = { step: 1000, ok: (v) => v > 0 && v % 1000 === 0 };
  const unitOf = (kind, T) => say[kind].unit(T);

  C.choices = {
    rank(t, T, { station, cfg }) {
      const c = station.draw(t, cfg, 4), v = (x) => top(x) / x[2], big = t.chance(0.5), s = c.slice().sort((a, b) => (big ? v(b) - v(a) : v(a) - v(b)));
      const show = (x) => plain(card(x), v(x));
      return { form: 'compare', q: L(`เศษส่วนใด${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, `Which fraction is the ${big ? 'largest' : 'smallest'}?`), frac: true, right: show(s[0]), wrong: s.slice(1).map(show), why: both(s.map(card).join(big ? ' > ' : ' < ')) };
    },

    juice(t, T, { station }) {
      const [p, q] = [T.a[2], T.b[2]], m = station.common(T);
      if (T.step === 'cut') {
        if (t.chance(0.7)) return null; // mostly ask for the sum itself
        const wrong = [p, q, p + q, m + 1, m - 1, m + 2, m + 3, m + 5].filter((d) => d > 1 && (d % p || d % q));
        return { form: 'common', q: L(`จำนวนใดใช้เป็นตัวส่วนร่วมของ ${card(T.a)} และ ${card(T.b)} ได้`, `Which number can be a common denominator of ${card(T.a)} and ${card(T.b)}?`), frac: true, right: both(String(m)), wrong: t.shuffle(wrong).map((d) => both(String(d))), why: L(`${m} หารด้วย ${p} และ ${q} ลงตัว`, `Both ${p} and ${q} divide ${m} exactly.`) };
      }
      const a = top(T.a), b = top(T.b), add = T.op === 'add', r = station.slices(T, m), s = add ? a + b : a - b;
      return Q('juice', Object.assign({}, T, { pick: m }), T.op, { right: fr(r, m), wrong: list(t, fr(Math.abs(s), add ? p + q : Math.abs(p - q) || m * 2), fr(Math.abs(s), m), fr(r + 1, m)).concat(list(t, fr(r - 1, m), fr(r + 2, m)), fr(r + 3, m), fr(r + 4, m)) });
    },

    cup(t, T) {
      const [n, d] = T.goal, [p, q] = T.a, b = T.b || [1, 1], k = T.k;
      const near = {
        of: () => list(t, fr(T.N * (q - p), q), fr(T.N, q), fr(T.N, p), fr(n + 1, 1)),
        times: () => list(t, fr(p + b[0], q + b[1]), fr(p * b[1], q * b[0]), fr(p * b[0], q + b[1])),
        divw: () => list(t, fr(p * k, q), fr(p * k, q * k * k), fr(p + k, q * k), fr(q * k, p)),
        tmix: () => list(t, fr(T.w * k * q + p, q), fr((T.w * q + p) * k, q * k), fr(T.w * q + p + k, q)),
        divf: () => list(t, fr(T.all[0] * p, T.all[1] * q), fr(n + 1, 1), fr(n - 1, 1), fr(n * p, 1)),
        two: () => { const s = p * b[1] + b[0] * q, sd = q * b[1], c = T.c; return list(t, fr(p * sd * c[1] + b[0] * c[0] * q * q, q * sd * c[1]), fr(s, sd), fr((p + b[0]) * c[0], (q + b[1]) * c[1])); },
      }[T.mode]();
      const more = d === 1 ? [fr(n + 2, 1), fr(n + 3, 1), fr(n - 2, 1)] : [fr(n + 1, d), fr(n - 1, d), fr(n + 2, d), fr(n, d + 1)];
      const u = unitOf('cup', T), name = (o) => (o ? { th: `${o.th} ${u.th}`, en: `${o.en} ${u.en}`, v: o.v } : null);
      return Q('cup', T, T.mode, { right: name(fr(n, d)), wrong: near.concat(more).filter(Boolean).map(name) });
    },

    post(t, T) {
      const v = T.knobs[0].want;
      if (T.mode === 'round') {
        const u = 10 ** (3 - T.places), low = Math.floor(T.x / u) * u, show = (x) => both((x / 1000).toFixed(T.places));
        return { form: 'round', q: L(`${dec(T.x)} มีค่าประมาณเป็น${['จำนวนเต็มหน่วย', 'ทศนิยม 1 ตำแหน่ง', 'ทศนิยม 2 ตำแหน่ง'][T.places]}เท่าใด`, `Round ${dec(T.x)} to ${['the nearest whole number', '1 decimal place', '2 decimal places'][T.places]}.`), ...numbers(t, v, [low, low + u, low - u], show, { step: u, ok: (x) => x > 0 && x % u === 0 }), why: say.post.work(T) };
      }
      const wrong = [n3(v / 10), v * 10 < 10000 ? v * 10 : 0, T.n * 100 + (T.d < 10 ? T.d * 10 : 0), T.n * 10, 1000 - v].filter((x) => x > 0 && x % 1 === 0);
      return { form: 'frac', q: L(`${T.n}/${T.d} เขียนเป็นทศนิยมได้อย่างไร`, `Write ${T.n}/${T.d} as a decimal.`), frac: true, ...numbers(t, v, wrong, thousandths(), { step: v % 10 ? 25 : v % 100 ? 50 : 100 }), why: say.post.work(T) };
    },

    cloth(t, T) {
      const w = T.want.a, u = w % 1000 === 0 ? 1000 : w % 100 === 0 ? 100 : w % 10 === 0 ? 10 : 1, ok = { step: u, ok: (x) => x > 0 && Number.isInteger(x) };
      const near = [w * 10, w / 10, w + 1000, w - 1000, w + u];
      if (T.mode === 'times2') near.push(T.x + T.y, 2 * (T.x + T.y));
      if (T.mode === 'two') near.push(T.y * T.p, w + 10000, w - 10000);
      if (T.mode === 'ten') near.splice(0, 5, w * 10, w / 10, w * 100, w / 100);
      return Q('cloth', T, T.mode, numbers(t, w, near, thousandths(unitOf('cloth', T)), ok));
    },

    parcel(t, T) {
      const U = C.units[T.unit], F = U.factor;
      if (T.mode === 'make') {
        const v = T.target, show = (x) => L(`${int(x)} ${U.small.th}`, `${int(x)} ${U.small.en}`), s = dec(v * 1000 / F);
        return { form: 'change', q: L(`${s} ${U.big.th} เท่ากับกี่${U.small.th}`, `How many ${U.small.en} are ${s} ${U.big.en}?`), ...numbers(t, v, [v * 10, v / 10, Math.floor(v / F) * F + (v % F) / 10, v + F], show, { step: F / 20 }), why: L(`${s} × ${int(F)} = ${int(v)}`, `${s} × ${int(F)} = ${int(v)}`) };
      }
      const k = 1000 / F, w = T.want.a, a = T.a * k, b = T.b * k, s = T.mode === 'total' ? 1 : -1;
      return Q('parcel', T, T.mode, numbers(t, w, [a + s * b / 10, a + s * b * 10, a - s * b, w + 1000, w - 1000], thousandths(U.big), { step: 100, ok: (x) => x > 0 && Number.isInteger(x) }));
    },

    graph: (t, T, x) => chart(t, T, x, C.series, 'graph'),
    bars: (t, T, x) => chart(t, T, x, C.groups, 'bars'),

    ratio(t, T) {
      const one = T.unit, w = T.want[T.step], all = one * T.a;
      const near = T.step === 'one' ? [all - T.a * 1000, one + 1000, one - 1000, all] : [all + (T.b - T.a) * 1000, w + one, w - one, all * T.b];
      return Q('ratio', T, T.step, numbers(t, w, near.filter((x) => x % 10 === 0), thousandths(unitOf('ratio', T)), { step: one % 1000 ? 500 : 1000, ok: (x) => x > 0 && (C.ratios[T.r].parts || x % 1000 === 0) }));
    },

    tiles(t, T) {
      const v = T.pct, X = T.mode === 'part' && C.crowds[T.crowd], what = T.mode === 'dec' ? dec(v * 10) : `${T.n}/${T.d}`;
      const q = X ? L(`${X.all(int(T.d)).th} ${X.part(int(T.n)).th} คิดเป็นกี่เปอร์เซ็นต์`, `${X.all(int(T.d)).en}, and ${X.part(int(T.n)).en}. What percent is that?`) : L(`${what} เท่ากับกี่เปอร์เซ็นต์`, `What percent is ${what}?`);
      return { form: T.mode, q, frac: true, ...numbers(t, v, [T.n || v / 10, 100 - v, v * 10, v + 10, v - 10, (T.d || 0) - (T.n || 0)].filter((x) => x <= 100), (x) => both(x + '%'), { step: 5, ok: (x) => x > 0 && x <= 100 }), why: say.tiles.work(T) };
    },

    sale(t, T) {
      const step = T.step || 'a', w = T.want[step] / 1000, amt = T.all * T.pct / 100;
      const near = step === 'price' ? [T.mode === 'gain' ? T.all - amt : T.all + amt, T.all - T.pct, T.all + T.pct, amt, w + 10] : [T.all - amt, T.pct, w * 10, w / 10, w + 10];
      const u = unitOf('sale', T);
      return Q('sale', T, `${T.mode} ${step}`, numbers(t, w, near.filter((x) => x !== T.all), (x) => L(`${int(x)} ${u.th}`, `${int(x)} ${u.en}`), { step: 5 }));
    },

    cross(t, T, { station, cfg }) {
      const deg = (n) => both(n + '°');
      if (T.mode === 'sort') {
        const show = (p) => L(`${C.rel[p.rel].th} ${p.a}° และ ${p.b}°`, `${C.rel[p.rel].en}: ${p.a}° and ${p.b}°`);
        return { form: 'parallel', q: L('ข้อใดทำให้เส้นตรงสองเส้นขนานกัน', 'Which pair makes the two lines parallel?'), right: show(station.pair(t, cfg, true)), wrong: Array.from({ length: 8 }, () => show(station.pair(t, cfg, false))), why: say.cross.work(T) };
      }
      const fig = Object.assign({}, T);
      if (T.mode === 'pair') { const name = (n) => L(`มุม ${n}`, `Angle ${n}`), other = (T.rel === 'alt' ? station.INNER : station.ALT)[T.from]; return Q('cross', T, T.rel, { fig, right: name(T.name[T.to]), wrong: [name(T.name[other]), ...t.shuffle(Object.entries(T.name).filter(([p]) => p !== T.from).map(([, n]) => name(n)))] }); }
      const w = T.want.a / 1000;
      return Q('cross', T, 'size', { fig, ...numbers(t, w, [180 - w, Math.abs(90 - w), w + 10, w - 10, 360 - w], deg, { step: 5, ok: (x) => x > 0 && x < 360 }) });
    },

    rail(t, T) {
      if (T.mode === 'gap') return { form: 'gap', q: L(`เส้นตรงสองเส้นขนานกัน ที่จุดหนึ่งวัดระยะตั้งฉากได้ ${T.d} เซนติเมตร ที่อีกจุดหนึ่งจะวัดได้เท่าใด`, `Two lines are parallel. At one point they are ${T.d} cm apart. How far apart are they at another point?`), ...numbers(t, T.d, [2 * T.d, T.d + 1, T.d - 1], (x) => L(`${x} เซนติเมตร`, `${x} cm`)), why: L('เส้นขนานมีระยะห่างเท่ากันเสมอ', 'Parallel lines are always the same distance apart.') };
      const w = T.knobs[0].want, r = C.rel[T.mode];
      return { form: T.mode, q: L(`ต้องการสร้างเส้นตรงให้ขนานกัน มุมที่เส้นแรกมีขนาด ${T.g}° ${r.th}ที่เส้นที่สองต้องมีขนาดกี่องศา`, `You want to draw a parallel line. The angle at the first line is ${T.g}°. How big must the ${T.mode === 'alt' ? 'alternate angle' : 'interior angle on the same side'} at the second line be?`),
        ...numbers(t, w, [180 - w, w + 10, w - 10, Math.abs(90 - w)], (x) => both(x + '°'), { step: 5, ok: (x) => x > 0 && x < 180 }), why: say.rail.work(T) };
    },

    quad(t, T, { station }) {
      const all = Object.keys(C.shapes), yes = all.filter((s) => station.HAS[s].includes(T.prop)), no = all.filter((s) => !yes.includes(s)), P = C.props[T.prop], name = (s) => C.shapes[s];
      const why = L(`รูปที่มีสมบัตินี้: ${yes.map((s) => name(s).th).join(', ')}`, `Shapes with this property: ${yes.map((s) => name(s).en).join(', ')}`);
      if (no.length >= 3) return { form: 'has', q: L(`รูปสี่เหลี่ยมชนิดใดมี "${P.th}"`, `Which quadrilateral has ${P.en}?`), right: name(t.pick(yes)), wrong: t.shuffle(no).map(name), why };
      return { form: 'has not', q: L(`รูปสี่เหลี่ยมชนิดใดไม่มีสมบัติว่า "${P.th}"`, `Which quadrilateral does not have ${P.en}?`), right: name(t.pick(no)), wrong: t.shuffle(yes).map(name), why };
    },

    build(t, T, { station }) {
      const [p, q, d] = T.knobs.map((k) => k.want), shape = station.nameOf(T.mode, p, q, d);
      const text = T.mode === 'sides' ? L(`รูปสี่เหลี่ยมมีด้านตรงข้ามขนานกันสองคู่ ด้านประชิดยาว ${p} เซนติเมตร และ ${q} เซนติเมตร มุมระหว่างด้านทั้งสองกาง ${d}° ชื่อใดตรงที่สุด`, `A quadrilateral has two pairs of parallel sides. Two sides that meet are ${p} cm and ${q} cm, with an angle of ${d}° between them. Which name fits best?`)
        : L(`เส้นทแยงมุมยาว ${p} เซนติเมตร และ ${q} เซนติเมตร แบ่งครึ่งซึ่งกันและกัน และตัดกันเป็นมุม ${d}° ได้รูปสี่เหลี่ยมใด ชื่อใดตรงที่สุด`, `Two diagonals of ${p} cm and ${q} cm cut each other in half and cross at ${d}°. Which name fits the shape best?`);
      return { form: T.mode, q: text, right: C.shapes[shape], wrong: ['square', 'rectangle', 'rhombus', 'parallelogram'].filter((s) => s !== shape).map((s) => C.shapes[s]), why: L(`ด้านหรือเส้นทแยงมุม${p === q ? 'ยาวเท่ากัน' : 'ยาวไม่เท่ากัน'} และมุม${d === 90 ? 'เป็นมุมฉาก' : 'ไม่เป็นมุมฉาก'}`, `The lengths are ${p === q ? 'equal' : 'different'} and the angle is ${d === 90 ? 'a right angle' : 'not a right angle'}.`) };
    },

    land(t, T) {
      const w = T.want.a / 1000, { b, h, s, b2 } = T, u = unitOf('land', T);
      const near = { area: [b * s, 2 * (b + h), b * h / 2, b + h], height: [b * h - b, h + 1, h - 1, 2 * h], perim: [b + s, b * h, b * s, w + 2], poly: [b * h + b2, b * b2 * h, b * h, b2 * h, 2 * (b + b2 + h)] }[T.mode];
      return Q('land', T, T.mode, { fig: Object.assign({}, T), ...numbers(t, w, near, (x) => L(`${int(x)} ${u.th}`, `${int(x)} ${u.en}`), { step: T.mode === 'height' ? 1 : 2, ok: (x) => x > 1 }) });
    },

    prism(t, T, { station }) {
      if (T.mode === 'parts') { const w = T.knobs[0].want, n = T.n, u = C.parts[T.part]; return Q('prism', T, T.part, numbers(t, w, [n, n + 1, n + 2, 2 * n, 3 * n], (x) => L(`${x} ${u.th}`, `${x} ${u.en}`))); }
      const name = (x) => C.solids[x], yes = t.chance(0.6), [a, b] = yes ? [station.PRISMS, station.OTHERS] : [station.OTHERS, station.PRISMS];
      return { form: yes ? 'is' : 'is not', q: yes ? L('ข้อใดเป็นปริซึม', 'Which of these is a prism?') : L('ข้อใดไม่เป็นปริซึม', 'Which of these is not a prism?'), right: name(t.pick(a)), wrong: t.shuffle(b).map(name), why: say.prism.work(T) };
    },

    tank(t, T) {
      const u = unitOf('tank', T), { l, w } = T;
      if (T.mode === 'cubes') { const h = T.knobs[0].want; return Q('tank', T, 'cubes', numbers(t, h, [T.V / l, T.V / w, h + 1, h - 1, l * w], (x) => L(`${x} ${u.th}`, `${x} ${x === 1 ? 'layer' : u.en}`))); }
      const v = T.want.a, h = T.h, show = thousandths(u);
      const near = { vol: [(l * w + h) * 1000, (l + w + h) * 1000, 2 * (l * w + w * h + l * h) * 1000, v + 10000], litre: [v * 10, v / 10, v * 100, v + 1000], level: [v * 10, v / 10, v + 5000, v - 1000, v * 2] }[T.mode];
      return Q('tank', T, T.mode, { ...numbers(t, v, near, show, T.mode === 'litre' ? { step: 500, ok: (x) => x > 0 && Number.isInteger(x) } : whole), fig: Object.assign({}, T) });
    },
  };

  // Read a finished chart.
  function chart(t, T, { station, lib }, sets, kind) {
    const J = JSON.parse(JSON.stringify(T)), D = sets[T.ds], v = T.vals, s = T.scale, u = D.unit;
    J.step = 'draw'; station.reveal(J, lib); J.step = 'read'; J.entries.read = '';
    const show = (n) => L(`${int(n)} ${u.th}`, `${int(n)} ${u.en}`), name = (i) => D.items[T.items[i]];
    if (t.chance(0.35)) { // read one value
      const g = t.int(0, v.length - 1), i = t.int(0, T.items.length - 1), w = v[g][i], G = D.groups && D.groups[g];
      return { form: 'value', fig: J, q: G ? L(`จากแผนภูมิ "${D.th}" ที่ "${name(i).th}" ${G.th}มีกี่${u.th}`, `Chart "${D.en}", ${name(i).en}: how many ${u.en} for ${G.en}?`) : L(`จากกราฟ "${D.th}" ${name(i).th} มีกี่${u.th}`, `Graph "${D.en}": how many ${u.en} for ${name(i).en}?`),
        ...numbers(t, w, [w + s, w - s, (w - T.base) / s, w + 2 * s, w - T.base], show, { step: s }), why: L(`อ่านได้ ${int(w)}`, `It shows ${int(w)}.`) };
    }
    const w = T.want.read / 1000;
    return Q(kind, J, T.ask, { fig: J, ...numbers(t, w, [w + s, w - s, w / s, w + 2 * s, T.ask === 'both' || T.ask === 'all' ? w - T.base : w + T.base], show, { step: s }) });
  }
})(typeof window !== 'undefined' ? window : globalThis);
