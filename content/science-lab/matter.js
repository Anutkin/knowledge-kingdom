// Forces, light, materials and states of matter. Data only.
// level = first area where the thing appears (1 = clear cases, 3 = cases many students get wrong).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  const L = (th, en) => ({ th, en });
  C.hang = [ // things for the spring scale; lo and hi in tenths of a newton
    { emoji: '🍎', th: 'ถุงแอปเปิล', en: 'bag of apples', lo: 40, hi: 90 }, { emoji: '📚', th: 'กองหนังสือ', en: 'pile of books', lo: 40, hi: 95 }, { emoji: '🧸', th: 'ตุ๊กตาหมี', en: 'teddy bear', lo: 10, hi: 50 },
    { emoji: '🥭', th: 'ถุงมะม่วง', en: 'bag of mangoes', lo: 30, hi: 90 }, { emoji: '👟', th: 'รองเท้า', en: 'shoe', lo: 20, hi: 60 }, { emoji: '🎒', th: 'กระเป๋าใบเล็ก', en: 'small bag', lo: 30, hi: 90 },
  ];
  C.bags = [10, 10, 20, 20, 50]; // sandbags for the load job, in tenths of a newton
  C.drops = [{ emoji: '🍎', th: 'แอปเปิล', en: 'an apple' }, { emoji: '⚽', th: 'ลูกบอล', en: 'a ball' }, { emoji: '🔑', th: 'กุญแจ', en: 'a key' }, { emoji: '🪨', th: 'ก้อนหิน', en: 'a stone' }];

  const g = (emoji, th, en, see, level = 1) => ({ emoji, th, en, see, level });
  C.panes = {
    glass: g('🪟', 'กระจกใส', 'clear glass', 'clear'), plastic: g('📄', 'แผ่นพลาสติกใส', 'clear plastic sheet', 'clear'), cellophane: g('🟥', 'กระดาษแก้วใสสีแดง', 'red cellophane', 'clear', 2), cleanwater: g('🥛', 'น้ำสะอาดในแก้วใส', 'clean water in a clear glass', 'clear', 2), air: g('💨', 'อากาศ', 'air', 'clear', 3),
    wax: g('📜', 'กระดาษไข', 'tracing paper', 'blur'), frosted: g('🚿', 'กระจกฝ้า', 'frosted glass', 'blur'), cloudy: g('🥡', 'แผ่นพลาสติกขุ่น', 'cloudy plastic sheet', 'blur'), fog: g('🌫️', 'หมอก', 'fog', 'blur', 3),
    wood: g('🪵', 'แผ่นไม้', 'wooden board', 'none'), card: g('📦', 'กระดาษแข็ง', 'cardboard', 'none'), book: g('📕', 'หนังสือ', 'book', 'none'), foil: g('🍫', 'แผ่นอะลูมิเนียม', 'aluminium sheet', 'none', 2), mirror: g('🪞', 'กระจกเงา', 'mirror', 'none', 3),
  };
  C.paneBins = {
    clear: { emoji: '👁️', ...L('โปร่งใส', 'Transparent'), about: L('แสงผ่านได้หมด มองเห็นชัดเจน', 'light passes, you see clearly') },
    blur: { emoji: '🌫️', ...L('โปร่งแสง', 'Translucent'), about: L('แสงผ่านได้บางส่วน มองเห็นไม่ชัด', 'some light passes, you see a blur') },
    none: { emoji: '⬛', ...L('ทึบแสง', 'Opaque'), about: L('แสงผ่านไม่ได้ มองไม่เห็น', 'no light passes, you see nothing') },
  };
  C.paneJobs = [
    { see: 'clear', ...L('ตู้ปลา ต้องมองเห็นปลาชัดเจน', 'A fish tank: see the fish clearly') }, { see: 'clear', ...L('หน้าต่างรถ คนขับต้องเห็นถนนชัด', 'A car window: see the road clearly') }, { see: 'clear', ...L('ตู้ขนม ลูกค้าต้องเห็นขนมชัด', 'A cake case: see the cakes clearly') },
    { see: 'blur', ...L('หน้าต่างห้องน้ำ ให้แสงเข้าแต่มองไม่ชัด', 'A bathroom window: light in, but no clear view') }, { see: 'blur', ...L('โคมไฟ ให้แสงนวล มองไม่เห็นหลอดไฟชัด', 'A lampshade: soft light, no clear view of the bulb') },
    { see: 'none', ...L('ป้ายบังแดด ต้องกันแสงไม่ให้ผ่าน', 'A sun screen: no light gets through') }, { see: 'none', ...L('กล่องเก็บของขวัญ ต้องมองไม่เห็นข้างใน', 'A gift box: nobody can see inside') }, { see: 'none', ...L('แผ่นปิดหน้าต่างห้องฉายหนัง ต้องกันแสงทั้งหมด', 'A cover for a cinema window: no light gets in') },
  ];

  // Test bench: things that pass (yes) or fail (no) each test.
  const b = (emoji, th, en, yes, level = 1) => ({ emoji, th, en, yes, level });
  C.bench = {
    heat: {
      spoon: b('🥄', 'ช้อนเหล็ก', 'steel spoon', true), copper: b('🟤', 'แท่งทองแดง', 'copper rod', true), alu: b('🥫', 'แท่งอะลูมิเนียม', 'aluminium rod', true), nail: b('🔩', 'ตะปูเหล็ก', 'iron nail', true, 2), coin: b('🥇', 'แท่งทองเหลือง', 'brass rod', true, 3),
      wood: b('🪵', 'แท่งไม้', 'wooden rod', false), plastic: b('🥢', 'ช้อนพลาสติก', 'plastic spoon', false), glass: b('🧪', 'แท่งแก้ว', 'glass rod', false, 2), rubber: b('🩴', 'แผ่นยาง', 'rubber sheet', false), cloth: b('🧤', 'ถุงมือผ้าหนา', 'thick cloth glove', false, 2),
    },
    electric: {
      nail: b('🔩', 'ตะปูเหล็ก', 'iron nail', true), copper: b('🟤', 'ลวดทองแดง', 'copper wire', true), foil: b('🍫', 'แผ่นอะลูมิเนียม', 'aluminium sheet', true), key: b('🔑', 'กุญแจทองเหลือง', 'brass key', true, 2), lead: b('✏️', 'ไส้ดินสอดำ', 'pencil lead (graphite)', true, 3),
      ruler: b('📏', 'ไม้บรรทัดพลาสติก', 'plastic ruler', false), wood: b('🥢', 'ตะเกียบไม้', 'wooden chopstick', false), eraser: b('🧽', 'ยางลบ', 'eraser', false), glass: b('🧪', 'แท่งแก้ว', 'glass rod', false, 2), paper: b('📄', 'กระดาษ', 'paper', false, 2),
    },
    elastic: {
      band: b('➰', 'หนังยาง', 'rubber band', true), sponge: b('🧽', 'ฟองน้ำ', 'sponge', true), balloon: b('🎈', 'ลูกโป่ง', 'balloon', true), spring: b('🌀', 'สปริง', 'spring', true, 2), glove: b('🧤', 'ถุงมือยาง', 'rubber glove', true, 2),
      clay: b('🟫', 'ดินน้ำมัน', 'modelling clay', false), paper: b('📄', 'กระดาษ', 'paper', false), foil: b('🍫', 'แผ่นฟอยล์', 'foil', false), mud: b('🏺', 'ดินเหนียว', 'wet clay', false, 2), wrap: b('🛍️', 'ถุงพลาสติก', 'plastic bag', false, 3),
    },
  };
  C.benchBins = {
    heat: { yes: { emoji: '🔥', ...L('นำความร้อนได้ดี', 'Conducts heat well') }, no: { emoji: '🧤', ...L('นำความร้อนไม่ดี', 'Poor heat conductor') } },
    electric: { yes: { emoji: '💡', ...L('นำไฟฟ้า', 'Conducts electricity') }, no: { emoji: '🚫', ...L('ไม่นำไฟฟ้า', 'Does not conduct') } },
    elastic: { yes: { emoji: '↩️', ...L('มีสภาพยืดหยุ่น', 'Elastic') }, no: { emoji: '➡️', ...L('ไม่มีสภาพยืดหยุ่น', 'Not elastic') } },
  };
  // From hardest to softest. The game always shows scratch results, so students never guess.
  C.hardness = [{ emoji: '🪟', ...L('แก้ว', 'glass') }, { emoji: '🔩', ...L('เหล็ก', 'steel') }, { emoji: '🥫', ...L('อะลูมิเนียม', 'aluminium') }, { emoji: '🥢', ...L('พลาสติก', 'plastic') }, { emoji: '🕯️', ...L('เทียนไข', 'candle wax') }];

  // Properties: heat, electric, elastic, strong (keeps its shape under use).
  const mat = (emoji, th, en, heat, electric, elastic, strong) => ({ emoji, th, en, heat, electric, elastic, strong });
  C.materials = {
    aluminium: mat('🥫', 'อะลูมิเนียม', 'aluminium', true, true, false, true), copper: mat('🟤', 'ทองแดง', 'copper', true, true, false, true), steel: mat('🔩', 'เหล็ก', 'steel', true, true, false, true),
    wood: mat('🪵', 'ไม้', 'wood', false, false, false, true), plastic: mat('🧴', 'พลาสติกแข็ง', 'hard plastic', false, false, false, true),
    rubber: mat('➰', 'ยาง', 'rubber', false, false, true, false), sponge: mat('🧽', 'ฟองน้ำ', 'sponge', false, false, true, false), paper: mat('📄', 'กระดาษ', 'paper', false, false, false, false),
  };
  C.props = {
    heat: { emoji: '🔥', yes: L('นำความร้อนได้ดี', 'conducts heat well'), no: L('นำความร้อนไม่ดี', 'poor heat conductor') },
    electric: { emoji: '⚡', yes: L('นำไฟฟ้า', 'conducts electricity'), no: L('ไม่นำไฟฟ้า', 'does not conduct electricity') },
    elastic: { emoji: '↩️', yes: L('ยืดหยุ่น', 'elastic'), no: L('ไม่ยืดหยุ่น', 'not elastic') },
    strong: { emoji: '💪', yes: L('แข็งแรง คงรูป', 'strong, keeps its shape'), no: L('ไม่แข็งแรง', 'not strong') },
  };
  // Each part lists what it needs and the materials really used for it (`use`).
  // Spare cards are only dealt when they fit no part, so one card fits each part.
  const part = (th, en, use, needs, whyTh, whyEn) => ({ th, en, use, needs, why: L(whyTh, whyEn) });
  C.products = [
    { id: 'pan', emoji: '🍳', ...L('กระทะ', 'Frying pan'), parts: [part('ตัวกระทะ', 'Pan', ['aluminium', 'steel'], { heat: true }, 'ความร้อนต้องผ่านไปถึงอาหาร', 'heat must reach the food'), part('ด้ามจับ', 'Handle', ['wood', 'plastic'], { heat: false, strong: true }, 'มือจะได้ไม่ร้อน และจับได้มั่นคง', 'your hand stays cool and the grip is firm')] },
    { id: 'cable', emoji: '🔌', ...L('สายไฟ', 'Electric cable'), parts: [part('แกนข้างใน', 'Inside', ['copper', 'aluminium'], { electric: true }, 'ไฟฟ้าต้องผ่านได้', 'electricity must pass'), part('ฉนวนหุ้มที่โค้งงอได้', 'Bendy cover', ['rubber'], { electric: false, elastic: true }, 'กันไฟดูด และงอตามสายได้', 'it stops shocks and bends with the cable')] },
    { id: 'driver', emoji: '🪛', ...L('ไขควงช่างไฟ', "Electrician's screwdriver"), parts: [part('ก้านขันสกรู', 'Shaft', ['steel'], { strong: true, electric: true }, 'ต้องแข็ง ไม่บิดงอ ส่วนใหญ่ทำจากโลหะ จึงนำไฟฟ้าได้', 'it must not bend; it is metal, so it conducts'), part('ด้ามจับ', 'Handle', ['plastic'], { electric: false, strong: true }, 'กันไฟฟ้าผ่านมาถึงมือ', 'it keeps electricity from the hand')] },
    { id: 'sling', emoji: '🏹', ...L('หนังสติ๊กของเล่น', 'Toy slingshot'), parts: [part('ง่าม', 'Frame', ['wood', 'plastic'], { strong: true, heat: false }, 'ต้องแข็งแรง และจับแล้วไม่ร้อนเมื่ออยู่กลางแดด', 'strong, and not hot to hold in the sun'), part('สายยืด', 'Band', ['rubber'], { elastic: true }, 'ยืดแล้วกลับสู่รูปร่างเดิมได้', 'it stretches and springs back')] },
    { id: 'stool', emoji: '🪑', ...L('เก้าอี้นั่งนุ่ม', 'Soft stool'), parts: [part('ขาเก้าอี้', 'Legs', ['wood', 'steel', 'plastic'], { strong: true }, 'รับน้ำหนักได้ ไม่บิดงอ', 'they hold your weight'), part('เบาะ', 'Cushion', ['sponge'], { elastic: true }, 'กดแล้วคืนรูปเดิม', 'it springs back after you sit')] },
  ];

  const st = (emoji, th, en, state, level = 1) => ({ emoji, th, en, state, level });
  C.things = {
    stone: st('🪨', 'ก้อนหิน', 'stone', 'solid'), ice: st('🧊', 'น้ำแข็ง', 'ice', 'solid'), wood: st('🪵', 'ท่อนไม้', 'log', 'solid'), key: st('🔑', 'กุญแจ', 'key', 'solid'), salt: st('🧂', 'เม็ดเกลือ', 'grain of salt', 'solid', 2), sand: st('🏖️', 'เม็ดทราย', 'grain of sand', 'solid', 2),
    water: st('💧', 'น้ำ', 'water', 'liquid'), milk: st('🥛', 'นม', 'milk', 'liquid'), oil: st('🫒', 'น้ำมันพืช', 'cooking oil', 'liquid'), honey: st('🍯', 'น้ำผึ้ง', 'honey', 'liquid', 2), shampoo: st('🧴', 'น้ำยาล้างจาน', 'dish soap', 'liquid', 2),
    air: st('🎈', 'อากาศในลูกโป่ง', 'air in a balloon', 'gas'), tyre: st('🛞', 'อากาศในล้อรถ', 'air in a tyre', 'gas'), oxygen: st('🤿', 'แก๊สออกซิเจน', 'oxygen gas', 'gas'), fizz: st('🫧', 'แก๊สในฟองโซดา', 'gas in soda bubbles', 'gas', 2), steam: st('♨️', 'ไอน้ำ', 'water vapour', 'gas', 2),
  };
  C.states = { solid: { emoji: '🧊', ...L('ของแข็ง', 'Solid') }, liquid: { emoji: '💧', ...L('ของเหลว', 'Liquid') }, gas: { emoji: '💨', ...L('แก๊ส', 'Gas') } };
  C.stateFacts = {
    mass: { ...L('มีมวล', 'has mass'), of: ['solid', 'liquid', 'gas'] }, space: { ...L('ต้องการที่อยู่', 'takes up space'), of: ['solid', 'liquid', 'gas'] },
    volume: { ...L('ปริมาตรคงที่', 'fixed volume'), of: ['solid', 'liquid'] }, shape: { ...L('รูปร่างคงที่', 'fixed shape'), of: ['solid'] },
  };
  C.sinkers = [{ emoji: '🪨', th: 'ก้อนหิน', en: 'stone' }, { emoji: '🔩', th: 'นอตเหล็ก', en: 'steel bolt' }, { emoji: '🔑', th: 'กุญแจ', en: 'key' }, { emoji: '🔮', th: 'ลูกแก้ว', en: 'glass marble' }];
  C.liquids = [{ th: 'น้ำแดง', en: 'red drink', hex: '#e2544f' }, { th: 'น้ำส้ม', en: 'orange juice', hex: '#f5a33a' }, { th: 'นม', en: 'milk', hex: '#e9eef5' }];
  C.flasks = [250, 500, 1000]; // closed containers for the gas job, in cm³
})(typeof window !== 'undefined' ? window : globalThis);
