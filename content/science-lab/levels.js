// Stations, lessons (IPST chapters) and lab areas (difficulty) for Science Lab. Data only.
// `textbook` = lesson keys listed in curriculum/th-p4-science.js. `words` = English science words shown after a job.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  C.stations = {
    measure: { emoji: '📏', indicators: ['ว2.1-ป4/4'], textbook: ['b1-1.1.2'], words: [['measure', 'วัด'], ['unit', 'หน่วย']] },
    fair:    { emoji: '🧪', indicators: ['ว2.1-ป4/2'], textbook: ['b1-1.1.4'], words: [['experiment', 'การทดลอง'], ['variable', 'ตัวแปร']] },
    notes:   { emoji: '📓', indicators: ['ว2.1-ป4/2'], textbook: ['b1-1.1.1', 'b1-1.1.3'], words: [['observe', 'สังเกต'], ['predict', 'พยากรณ์']] },
    living:  { emoji: '🔎', indicators: ['ว1.3-ป4/1', 'ว1.3-ป4/2', 'ว1.3-ป4/3'], textbook: ['b1-2.1.1', 'b1-2.1.2', 'b1-2.1.4'], words: [['plant', 'พืช'], ['animal', 'สัตว์'], ['backbone', 'กระดูกสันหลัง']] },
    mystery: { emoji: '🐾', indicators: ['ว1.3-ป4/4'], textbook: ['b1-2.1.3'], words: [['fish', 'ปลา'], ['bird', 'นก'], ['mammal', 'สัตว์เลี้ยงลูกด้วยน้ำนม']] },
    plant:   { emoji: '🌻', indicators: ['ว1.2-ป4/1'], textbook: ['b1-2.2.1', 'b1-2.2.3'], words: [['root', 'ราก'], ['stem', 'ลำต้น'], ['flower', 'ดอก']] },
    leaf:    { emoji: '🍃', indicators: ['ว1.2-ป4/1'], textbook: ['b1-2.2.2'], words: [['leaf', 'ใบไม้'], ['starch', 'แป้ง'], ['sugar', 'น้ำตาล']] },
    weigh:   { emoji: '⚖️', indicators: ['ว2.2-ป4/2'], textbook: ['b1-3.1.2'], words: [['weight', 'น้ำหนัก'], ['mass', 'มวล']] },
    fall:    { emoji: '🍎', indicators: ['ว2.2-ป4/1'], textbook: ['b1-3.1.1'], words: [['gravity', 'แรงโน้มถ่วง'], ['Earth', 'โลก']] },
    cart:    { emoji: '🛒', indicators: ['ว2.2-ป4/3'], textbook: ['b1-3.1.3'], words: [['push', 'ผลัก'], ['stop', 'หยุด']] },
    light:   { emoji: '🕯️', indicators: ['ว2.3-ป4/1'], textbook: ['b1-3.2.1'], words: [['transparent', 'โปร่งใส'], ['translucent', 'โปร่งแสง'], ['opaque', 'ทึบแสง']] },
    bench:   { emoji: '🔩', indicators: ['ว2.1-ป4/1', 'ว2.1-ป4/2'], textbook: ['b2-4.1.1', 'b2-4.1.2', 'b2-4.1.3', 'b2-4.1.4'], words: [['hard', 'แข็ง'], ['elastic', 'ยืดหยุ่น'], ['heat', 'ความร้อน'], ['electricity', 'ไฟฟ้า']] },
    product: { emoji: '🛠️', indicators: ['ว2.1-ป4/1'], textbook: ['b2-4.1.1', 'b2-4.1.2', 'b2-4.1.3', 'b2-4.1.4'], words: [['material', 'วัสดุ'], ['metal', 'โลหะ'], ['rubber', 'ยาง']] },
    matter:  { emoji: '🧊', indicators: ['ว2.1-ป4/3'], textbook: ['b2-4.2.1', 'b2-4.2.2', 'b2-4.2.3'], words: [['solid', 'ของแข็ง'], ['liquid', 'ของเหลว'], ['gas', 'แก๊ส']] },
    pour:    { emoji: '🧴', indicators: ['ว2.1-ป4/3', 'ว2.1-ป4/4'], textbook: ['b2-4.2.1', 'b2-4.2.2', 'b2-4.2.3'], words: [['volume', 'ปริมาตร'], ['shape', 'รูปร่าง']] },
    moon:    { emoji: '🌙', indicators: ['ว3.1-ป4/2'], textbook: ['b2-5.1.2'], words: [['full moon', 'จันทร์เต็มดวง'], ['new moon', 'จันทร์ดับ']] },
    sky:     { emoji: '🌄', indicators: ['ว3.1-ป4/1'], textbook: ['b2-5.1.1'], words: [['east', 'ทิศตะวันออก'], ['west', 'ทิศตะวันตก']] },
    planets: { emoji: '🪐', indicators: ['ว3.1-ป4/3'], textbook: ['b2-5.2.1'], words: [['planet', 'ดาวเคราะห์'], ['orbit', 'โคจร']] },
    space:   { emoji: '🚀', indicators: ['ว3.1-ป4/3'], textbook: ['b2-5.2.1'], words: [['star', 'ดาวฤกษ์'], ['Sun', 'ดวงอาทิตย์'], ['Moon', 'ดวงจันทร์']] },
  };
  // One lesson per IPST chapter, in book order. `null` = a mixed day.
  C.topics = [
    { id: 'mixed', stations: null },
    { id: 's1', stations: ['measure', 'fair', 'notes'] },
    { id: 's2', stations: ['living', 'mystery'] },
    { id: 's3', stations: ['plant', 'leaf', 'plant'] },
    { id: 's4', stations: ['fall', 'weigh', 'cart'] },
    { id: 's5', stations: ['light'], tasks: 4 },
    { id: 's6', stations: ['bench', 'bench', 'product'] },
    { id: 's7', stations: ['matter', 'pour'] },
    { id: 's8', stations: ['sky', 'moon', 'moon'] },
    { id: 's9', stations: ['planets', 'space'] },
  ];
  C.topicTasks = 6;
  C.passShare = 0.55; // share of all stars needed to pass a day
  // live = extra help on screen (totals, names, results). tests = how many cards the lab machine can test in one job ('all' = every card).
  C.branches = {
    1: {
      emoji: '🏫', unlockLevel: 1, live: true, mix: 7,
      measure: { fine: 0, offset: false }, fair: { vars: 3, ask: false }, notes: { bins: ['observe', 'infer'], n: 4 },
      living: { modes: ['kind', 'flower', 'spine'], n: 4, tricky: 0 }, mystery: { scans: 3, tricky: false, offer: 4 },
      plant: { modes: ['parts', 'path'] }, leaf: { n: 4, tests: 'all', level: 1 },
      weigh: { modes: ['read'], unit: 10 }, fall: { people: 1, diagonal: false }, cart: { n: 3, mix: false },
      light: { modes: ['sort', 'job'], n: 4, tests: 'all', spare: 0, level: 1 },
      bench: { modes: ['heat', 'electric', 'elastic', 'hard'], n: 4, tests: 'all', level: 1, hard: 3 }, product: { slots: 2, spare: 0 },
      matter: { modes: ['sort'], n: 5, level: 1 }, pour: { modes: ['pour', 'stone'], unit: 10 },
      moon: { modes: ['shape', 'order'], main: true, n: 4 }, sky: { n: 3, facing: ['south'], phases: ['full'] },
      planets: { modes: ['order'], n: 4 }, space: { n: 4, bins: ['star', 'planet', 'satellite'] },
    },
    2: {
      emoji: '🔬', unlockLevel: 3, live: false, mix: 8,
      measure: { fine: 1, offset: false }, fair: { vars: 4, ask: true }, notes: { bins: ['observe', 'infer'], n: 6 },
      living: { modes: ['kind', 'flower', 'spine'], n: 6, tricky: 1 }, mystery: { scans: 2, tricky: false, offer: 5 },
      plant: { modes: ['jobs', 'flower', 'path'] }, leaf: { n: 5, tests: 3, level: 2 },
      weigh: { modes: ['read', 'load'], unit: 5 }, fall: { people: 3, diagonal: false }, cart: { n: 4, mix: false },
      light: { modes: ['sort', 'job'], n: 5, tests: 3, spare: 1, level: 2 },
      bench: { modes: ['heat', 'electric', 'elastic', 'hard'], n: 5, tests: 3, level: 2, hard: 4 }, product: { slots: 2, spare: 1 },
      matter: { modes: ['sort', 'facts'], n: 6, level: 2 }, pour: { modes: ['stone', 'gas'], unit: 5 },
      moon: { modes: ['shape', 'next', 'order', 'model'], main: false, n: 5 }, sky: { n: 5, facing: ['south', 'north'], phases: ['full'] },
      planets: { modes: ['order', 'period'], n: 6 }, space: { n: 5, bins: ['star', 'planet', 'dwarf', 'satellite'] },
    },
    3: {
      emoji: '🛰️', unlockLevel: 5, live: false, mix: 8,
      measure: { fine: 2, offset: true }, fair: { vars: 4, ask: true, both: true }, notes: { bins: ['observe', 'infer', 'predict'], n: 7 },
      living: { modes: ['kind', 'flower', 'spine'], n: 7, tricky: 3 }, mystery: { scans: 2, tricky: true, offer: 6 },
      plant: { modes: ['jobs', 'flowerJobs', 'path'] }, leaf: { n: 6, tests: 2, level: 3 },
      weigh: { modes: ['read', 'load', 'mass'], unit: 2 }, fall: { people: 4, diagonal: true }, cart: { n: 4, mix: true },
      light: { modes: ['sort', 'job'], n: 6, tests: 2, spare: 2, level: 3 },
      bench: { modes: ['heat', 'electric', 'elastic', 'hard'], n: 6, tests: 2, level: 3, hard: 5 }, product: { slots: 2, spare: 2 },
      matter: { modes: ['sort', 'facts'], n: 7, level: 3 }, pour: { modes: ['stone', 'gas', 'two'], unit: 2 },
      moon: { modes: ['next', 'order', 'model'], main: false, n: 6 }, sky: { n: 5, facing: ['south', 'north'], phases: ['full', 'first', 'last'] },
      planets: { modes: ['order', 'period', 'race'], n: 8 }, space: { n: 7, bins: ['star', 'planet', 'dwarf', 'satellite', 'small'] },
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
