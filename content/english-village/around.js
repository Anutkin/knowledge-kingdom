// Handicrafts, herbs and recycling for English Village. Data only.
// Word lists follow the DLTV worksheets for unit 5, lessons 4, 5 and 12 (checked 2026-12-23).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).englishVillage = root.KK.content.englishVillage || {});
  // hand: true = made by hand, false = made by a machine, null = can be either, so the text decides.
  C.crafts = {
    bamboo: { en: 'bamboo basket', th: 'ตะกร้าไม้ไผ่', emoji: '🧺', hand: true }, wooden: { en: 'wooden basket', th: 'ตะกร้าไม้', emoji: '🧺', hand: true },
    plastic: { en: 'plastic basket', th: 'ตะกร้าพลาสติก', emoji: '🧺', hand: false }, vase: { en: 'glass vase', th: 'แจกันแก้ว', emoji: '🏺', hand: null },
    silver: { en: 'silver ring', th: 'แหวนเงิน', emoji: '💍', hand: null }, gold: { en: 'gold ring', th: 'แหวนทอง', emoji: '💍', hand: null },
    mat: { en: 'reed mat', th: 'เสื่อกก', emoji: '🟫', hand: true }, reedbag: { en: 'reed bag', th: 'กระเป๋ากก', emoji: '👜', hand: true },
    umbrella: { en: 'paper umbrella', th: 'ร่มกระดาษ', emoji: '☂️', hand: true }, plasticbag: { en: 'plastic bag', th: 'ถุงพลาสติก', emoji: '🛍️', hand: false },
  };
  C.craftTables = { hand: { en: 'handmade', th: 'ทำด้วยมือ', emoji: '🖐️' }, machine: { en: 'machine-made', th: 'ทำด้วยเครื่องจักร', emoji: '⚙️' } };

  // en is used after "I need". clue describes the herb without naming it; herbs that look alike have none.
  // The pictures are drawn in views/herb.js. "lime leaves" are the worksheet's kaffir lime leaves.
  C.herbs = {
    chilli: { en: 'chillies', th: 'พริก', clue: 'They are small, red and very hot.' }, ginger: { en: 'ginger', th: 'ขิง', clue: 'It is yellow and brown.' },
    garlic: { en: 'garlic', th: 'กระเทียม', clue: 'It is small and white.' }, lime: { en: 'limes', th: 'มะนาว', clue: 'They are round, green and sour.' },
    pepper: { en: 'pepper', th: 'พริกไทย', clue: 'It is small, round and black.' }, shallot: { en: 'shallots', th: 'หอมแดง', clue: 'They are small and purple.' },
    holybasil: { en: 'holy basil', th: 'กะเพรา' }, sweetbasil: { en: 'sweet basil', th: 'โหระพา' }, mint: { en: 'mint', th: 'สะระแหน่' }, limeleaf: { en: 'lime leaves', th: 'ใบมะกรูด' },
  };
  C.dishes = ['soup', 'curry', 'fried rice', 'noodles'];

  // The four bin colours used in Thailand. rule = the sentence for area 3, where the student decides what fits.
  C.bins = {
    yellow: { en: 'yellow bin', th: 'ขยะรีไซเคิล', hex: '#f7cf2d', rule: 'Bottles, cans and paper go in the yellow bin.' },
    green: { en: 'green bin', th: 'เศษอาหาร', hex: '#33a357', rule: 'Old food goes in the green bin.' },
    red: { en: 'red bin', th: 'ขยะอันตราย', hex: '#d93a3a', rule: 'Dangerous things go in the red bin.' },
    blue: { en: 'blue bin', th: 'ขยะทั่วไป', hex: '#2f6fd6', rule: 'Other rubbish goes in the blue bin.' },
  };
  C.rubbish = {
    bottle: { en: 'plastic bottle', th: 'ขวดพลาสติก', emoji: '🧴', bin: 'yellow' }, can: { en: 'can', th: 'กระป๋อง', emoji: '🥫', bin: 'yellow' }, newspaper: { en: 'newspaper', th: 'หนังสือพิมพ์', emoji: '📰', bin: 'yellow' },
    banana: { en: 'banana skin', th: 'เปลือกกล้วย', emoji: '🍌', bin: 'green' }, bread: { en: 'old bread', th: 'ขนมปังเก่า', emoji: '🍞', bin: 'green' }, leaves: { en: 'old vegetables', th: 'ผักเก่า', emoji: '🥬', bin: 'green' },
    battery: { en: 'old battery', th: 'ถ่านเก่า', emoji: '🔋', bin: 'red' }, bulb: { en: 'light bulb', th: 'หลอดไฟ', emoji: '💡', bin: 'red' },
    snack: { en: 'snack bag', th: 'ถุงขนม', emoji: '🍿', bin: 'blue' }, shoe: { en: 'old shoe', th: 'รองเท้าเก่า', emoji: '👟', bin: 'blue' },
  };
  C.threeR = {
    reduce: { en: 'Reduce', th: 'ลดการใช้', emoji: '⬇️', means: 'Reduce means "use less".' },
    reuse: { en: 'Reuse', th: 'ใช้ซ้ำ', emoji: '🔁', means: 'Reuse means "use it again".' },
    recycle: { en: 'Recycle', th: 'นำไปผลิตใหม่', emoji: '♻️', means: 'Recycle means "make new things from old things".' },
  };
  C.greenActs = {
    water: { en: 'Use less water.', th: 'ใช้น้ำให้น้อยลง', r: 'reduce' }, lights: { en: 'Turn off the lights.', th: 'ปิดไฟ', r: 'reduce' },
    nobag: { en: 'Say no to a plastic bag.', th: 'ไม่รับถุงพลาสติก', r: 'reduce' }, food: { en: 'Buy less food.', th: 'ซื้ออาหารให้น้อยลง', r: 'reduce' },
    pot: { en: 'Put flowers in an old bottle.', th: 'ใส่ดอกไม้ในขวดเก่า', r: 'reuse' }, pencils: { en: 'Put your pencil in an old can.', th: 'ใส่ดินสอในกระป๋องเก่า', r: 'reuse' },
    books: { en: 'Give old books to your friends.', th: 'ให้หนังสือเก่าแก่เพื่อน', r: 'reuse' }, shirt: { en: 'Wear your old shirt again.', th: 'ใส่เสื้อเก่าอีกครั้ง', r: 'reuse' },
    paper: { en: 'Make new paper from old paper.', th: 'ผลิตกระดาษใหม่จากกระดาษเก่า', r: 'recycle' }, cans: { en: 'Make new cans from old cans.', th: 'ผลิตกระป๋องใหม่จากกระป๋องเก่า', r: 'recycle' },
    glass: { en: 'Make new bottles from old glass.', th: 'ผลิตขวดใหม่จากแก้วเก่า', r: 'recycle' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
