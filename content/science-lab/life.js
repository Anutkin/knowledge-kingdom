// Living things: classification, vertebrate groups, plant parts and the starch test. Data only.
// tricky = often put in the wrong group; kept for later areas.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  const L = (th, en) => ({ th, en });
  const pl = (emoji, th, en, flower, tricky) => ({ emoji, th, en, kind: 'plant', flower, tricky: !!tricky });
  const an = (emoji, th, en, group, tricky) => ({ emoji, th, en, kind: 'animal', group, tricky: !!tricky }); // group null = no backbone
  const ot = (emoji, th, en, tricky) => ({ emoji, th, en, kind: 'other', tricky: !!tricky });
  C.living = {
    rose: pl('🌹', 'กุหลาบ', 'rose', true), rice: pl('🌾', 'ข้าว', 'rice', true, 1), mango: pl('🥭', 'มะม่วง', 'mango tree', true), sunflower: pl('🌻', 'ทานตะวัน', 'sunflower', true),
    hibiscus: pl('🌺', 'ชบา', 'hibiscus', true), coconut: pl('🥥', 'มะพร้าว', 'coconut tree', true, 1), banana: pl('🍌', 'กล้วย', 'banana plant', true), corn: pl('🌽', 'ข้าวโพด', 'maize', true, 1), cactus: pl('🌵', 'กระบองเพชร', 'cactus', true, 1),
    fern: pl('🌿', 'เฟิร์น', 'fern', false), moss: pl('🟩', 'มอส', 'moss', false), pine: pl('🌲', 'สน', 'pine tree', false), cycad: pl('🪴', 'ปรง', 'cycad', false, 1), clover: pl('🍀', 'ผักแว่น', 'water clover', false, 1),
    mushroom: ot('🍄', 'เห็ดฟาง', 'straw mushroom'), mould: ot('🍞', 'ราบนขนมปัง', 'bread mould'), bacteria: ot('🦠', 'แบคทีเรีย', 'bacteria'), yeast: ot('🧫', 'ยีสต์', 'yeast', 1),
    bee: an('🐝', 'ผึ้ง', 'bee', null), mosquito: an('🦟', 'ยุง', 'mosquito', null), spider: an('🕷️', 'แมงมุม', 'spider', null), worm: an('🪱', 'ไส้เดือนดิน', 'earthworm', null, 1), shrimp: an('🦐', 'กุ้ง', 'shrimp', null),
    crab: an('🦀', 'ปูนา', 'crab', null, 1), snail: an('🐌', 'หอยทาก', 'snail', null), squid: an('🦑', 'หมึก', 'squid', null, 1), butterfly: an('🦋', 'ผีเสื้อ', 'butterfly', null),
    tilapia: an('🐟', 'ปลานิล', 'tilapia', 'fish'), puffer: an('🐡', 'ปลาปักเป้า', 'pufferfish', 'fish'), shark: an('🦈', 'ฉลาม', 'shark', 'fish', 1), reeffish: an('🐠', 'ปลาการ์ตูน', 'clownfish', 'fish'),
    frog: an('🐸', 'กบ', 'frog', 'amphibian'), toad: an('🐸', 'คางคก', 'toad', 'amphibian'), bullfrog: an('🐸', 'อึ่งอ่าง', 'bullfrog', 'amphibian'), salamander: an('🐾', 'ซาลาแมนเดอร์', 'salamander', 'amphibian', 1),
    snake: an('🐍', 'งู', 'snake', 'reptile', 1), turtle: an('🐢', 'เต่า', 'turtle', 'reptile'), crocodile: an('🐊', 'จระเข้', 'crocodile', 'reptile'), gecko: an('🦎', 'จิ้งจก', 'house gecko', 'reptile'),
    chicken: an('🐔', 'ไก่', 'chicken', 'bird'), duck: an('🦆', 'เป็ด', 'duck', 'bird'), owl: an('🦉', 'นกฮูก', 'owl', 'bird'), penguin: an('🐧', 'เพนกวิน', 'penguin', 'bird', 1),
    dog: an('🐶', 'สุนัข', 'dog', 'mammal'), elephant: an('🐘', 'ช้าง', 'elephant', 'mammal'), buffalo: an('🐃', 'ควาย', 'buffalo', 'mammal'), bat: an('🦇', 'ค้างคาว', 'bat', 'mammal', 1), whale: an('🐋', 'วาฬ', 'whale', 'mammal', 1), dolphin: an('🐬', 'โลมา', 'dolphin', 'mammal', 1),
  };
  // One entry per way of grouping. of(x) in stations/living.js picks the group.
  C.livingBins = {
    kind: { plant: { emoji: '🌱', ...L('พืช', 'Plants') }, animal: { emoji: '🐾', ...L('สัตว์', 'Animals') }, other: { emoji: '🍄', ...L('ไม่ใช่พืชและสัตว์', 'Neither') } },
    flower: { yes: { emoji: '🌸', ...L('พืชดอก', 'Flowering') }, no: { emoji: '🌿', ...L('พืชไม่มีดอก', 'Non-flowering') } },
    spine: { yes: { emoji: '🦴', ...L('มีกระดูกสันหลัง', 'Backbone') }, no: { emoji: '🐛', ...L('ไม่มีกระดูกสันหลัง', 'No backbone') } },
  };

  C.scans = { skin: { emoji: '🔍', ...L('ผิวหนัง', 'Skin') }, breath: { emoji: '🫁', ...L('การหายใจ', 'Breathing') }, young: { emoji: '🥚', ...L('การออกลูก', 'Young') } };
  C.groups = {
    fish: { emoji: '🐟', ...L('ปลา', 'Fish'), skin: L('ส่วนใหญ่มีเกล็ดและเมือก มีครีบ', 'mostly scales with slime, and fins'), breath: L('หายใจด้วยเหงือก', 'breathes with gills'), young: L('ส่วนใหญ่ออกไข่ในน้ำ ไข่ไม่มีเปลือกแข็ง', 'mostly lays eggs in water, without a hard shell') },
    amphibian: { emoji: '🐸', ...L('สัตว์สะเทินน้ำสะเทินบก', 'Amphibians'), skin: L('ผิวหนังเปียกชื้น ไม่มีเกล็ด', 'moist skin without scales'), breath: L('ตัวอ่อนหายใจด้วยเหงือก ตัวเต็มวัยใช้ปอดและผิวหนัง', 'gills when young, lungs and skin when grown'), young: L('ออกไข่ในน้ำหรือที่ชื้น ไข่มีวุ้นหุ้ม ลูกอ่อนไม่เหมือนพ่อแม่', 'jelly-covered eggs in wet places; the young look different') },
    reptile: { emoji: '🦎', ...L('สัตว์เลื้อยคลาน', 'Reptiles'), skin: L('ผิวหนังแห้ง มีเกล็ดหรือแผ่นแข็งปกคลุม', 'dry skin with scales or hard plates'), breath: L('หายใจด้วยปอดตั้งแต่เกิด', 'breathes with lungs from birth'), young: L('ส่วนใหญ่ออกไข่บนบก ไข่มีเปลือกเหนียวหรือแข็งหุ้ม', 'mostly lays eggs on land, with a tough shell') },
    bird: { emoji: '🐔', ...L('นก', 'Birds'), skin: L('มีขนเป็นแผง (ขนนก) มีปีกและจะงอยปาก', 'feathers, wings and a beak'), breath: L('หายใจด้วยปอด', 'breathes with lungs'), young: L('ออกไข่มีเปลือกแข็ง และกกไข่', 'hard-shelled eggs, kept warm by the parents') },
    mammal: { emoji: '🐶', ...L('สัตว์เลี้ยงลูกด้วยน้ำนม', 'Mammals'), skin: L('มีขนเป็นเส้น บางชนิดมีน้อยมาก', 'hair, though some kinds have very little'), breath: L('หายใจด้วยปอด', 'breathes with lungs'), young: L('ส่วนใหญ่ออกลูกเป็นตัว และเลี้ยงลูกด้วยน้ำนม', 'mostly gives birth, and feeds its young milk') },
  };

  // Plant pictures: places in `order` are drawn and numbered by views/plant.js.
  C.plantParts = {
    whole: {
      flower: { ...L('ดอก', 'Flower'), job: L('สืบพันธุ์', 'makes seeds for new plants (reproduction)') },
      leaf: { ...L('ใบ', 'Leaf'), job: L('สร้างอาหาร', 'makes food') },
      stem: { ...L('ลำต้น', 'Stem'), job: L('ลำเลียงน้ำและธาตุอาหารไปส่วนต่าง ๆ ของพืช', 'carries water and minerals to every part') },
      root: { ...L('ราก', 'Root'), job: L('ดูดน้ำและธาตุอาหารจากดิน', 'takes in water and minerals from the soil') },
    },
    flower: {
      petal: { ...L('กลีบดอก', 'Petal'), job: L('มักมีสีสวย ล่อสัตว์ให้มาช่วยถ่ายเรณู', 'often bright, attracts animals that help pollinate') },
      stamen: { ...L('เกสรเพศผู้', 'Stamen'), job: L('สร้างเซลล์สืบพันธุ์เพศผู้ มีละอองเรณู', 'makes male cells, carries pollen') },
      pistil: { ...L('เกสรเพศเมีย', 'Pistil'), job: L('สร้างเซลล์สืบพันธุ์เพศเมีย มีรังไข่', 'makes female cells, has the ovary') },
      sepal: { ...L('กลีบเลี้ยง', 'Sepal'), job: L('ห่อหุ้มและป้องกันดอกขณะตูม', 'wraps and protects the bud') },
    },
  };
  // Order of a path. Each list has one order only.
  C.paths = [
    { id: 'water', emoji: '💧', th: 'น้ำเดินทางจากดินไปถึงใบอย่างไร', en: 'How does water get from the soil to the leaf?', steps: [L('น้ำอยู่ในดิน', 'water is in the soil'), L('รากดูดน้ำ', 'roots take in the water'), L('ลำต้นลำเลียงน้ำขึ้นไป', 'the stem carries it up'), L('ใบได้รับน้ำไปสร้างอาหาร', 'the leaf uses it to make food')] },
    { id: 'food', emoji: '🍬', th: 'แป้งในใบพืชมาจากไหน', en: 'Where does the starch in a leaf come from?', steps: [L('ใบได้รับน้ำและแสง', 'the leaf gets water and light'), L('ใบสร้างอาหารคือน้ำตาล', 'the leaf makes food: sugar'), L('น้ำตาลเปลี่ยนเป็นแป้งเก็บไว้', 'the sugar turns into stored starch'), L('หยดไอโอดีน พบสีน้ำเงินเข้ม', 'iodine on the leaf turns dark blue')] },
    { id: 'seed', emoji: '🐝', th: 'ดอกไม้กลายเป็นผลได้อย่างไร', en: 'How does a flower become a fruit?', steps: [L('ดอกตูมบาน', 'the bud opens'), L('ละอองเรณูไปตกบนยอดเกสรเพศเมีย', 'pollen lands on the pistil'), L('เซลล์เพศผู้ผสมกับเซลล์ไข่', 'the male cell joins the egg cell'), L('รังไข่เจริญเป็นผล มีเมล็ดข้างใน', 'the ovary grows into a fruit with seeds')] },
  ];

  // Iodine test: starch turns dark blue. Leaves are boiled and cleared with alcohol by the teacher first.
  const s = (emoji, th, en, starch, level = 1) => ({ emoji, th, en, starch, level });
  C.samples = {
    flour: s('🥣', 'แป้งมัน', 'tapioca starch', true), cooked: s('🍚', 'ข้าวสุก', 'cooked rice', true), potato: s('🥔', 'มันฝรั่ง', 'potato', true), sunleaf: s('🍃', 'ใบชบาที่ได้รับแสง', 'hibiscus leaf from the light', true), morning: s('🥬', 'ใบผักบุ้งที่ได้รับแสง', 'morning glory leaf from the light', true),
    bread: s('🍞', 'ขนมปัง', 'bread', true, 2), green: s('🌿', 'ส่วนสีเขียวของใบชบาด่างที่ได้รับแสง', 'green part of a two-coloured leaf from the light', true, 3),
    sugar: s('🍬', 'น้ำตาลทราย', 'sugar', false), water: s('💧', 'น้ำ', 'water', false), salt: s('🧂', 'เกลือ', 'salt', false), egg: s('🥚', 'ไข่ขาว', 'egg white', false), darkleaf: s('🍂', 'ใบชบาที่อยู่ในที่มืด 3 วัน', 'hibiscus leaf kept in the dark for 3 days', false, 2),
    oil: s('🫒', 'น้ำมันพืช', 'cooking oil', false, 2), white: s('🏳️', 'ส่วนสีขาวของใบชบาด่าง', 'white part of a two-coloured leaf', false, 3),
  };
  C.sampleBins = { yes: { emoji: '🔵', ...L('มีแป้ง', 'Starch') }, no: { emoji: '🟠', ...L('ไม่มีแป้ง', 'No starch') } };
})(typeof window !== 'undefined' ? window : globalThis);
