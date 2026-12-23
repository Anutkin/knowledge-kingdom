// Vocabulary for English Village: spelling words, people, places, food, animals and so on. Data only.
// Every record has English, Thai and a picture. Facts about animals are true, false or null
// (null = not clear-cut for a Prathom 4 student, so the game never asks about it).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).englishVillage = root.KK.content.englishVillage || {});
  // unit: [word, Thai, picture]
  C.spelling = {
    u1: [['boy', 'เด็กผู้ชาย', '👦'], ['girl', 'เด็กผู้หญิง', '👧'], ['baby', 'ทารก', '👶'], ['nurse', 'พยาบาล', '👩‍⚕️'], ['house', 'บ้าน', '🏠'],
      ['father', 'พ่อ', '👨'], ['mother', 'แม่', '👩'], ['family', 'ครอบครัว', '👨‍👩‍👧'], ['farmer', 'ชาวนา', '👨‍🌾'], ['teacher', 'ครู', '👩‍🏫'],
      ['brother', 'พี่ชาย / น้องชาย', '👦'], ['grandmother', 'ย่า / ยาย', '👵'], ['grandfather', 'ปู่ / ตา', '👴'], ['firefighter', 'นักดับเพลิง', '👨‍🚒']],
    u2: [['book', 'หนังสือ', '📕'], ['ruler', 'ไม้บรรทัด', '📏'], ['chair', 'เก้าอี้', '🪑'], ['music', 'ดนตรี', '🎵'], ['bag', 'กระเป๋า', '🎒'],
      ['pencil', 'ดินสอ', '✏️'], ['school', 'โรงเรียน', '🏫'], ['library', 'ห้องสมุด', '📚'], ['science', 'วิทยาศาสตร์', '🔬'],
      ['computer', 'คอมพิวเตอร์', '💻'], ['scissors', 'กรรไกร', '✂️'], ['classroom', 'ห้องเรียน', '🏫'], ['notebook', 'สมุด', '📓']],
    u3: [['egg', 'ไข่', '🥚'], ['rice', 'ข้าว', '🍚'], ['milk', 'นม', '🥛'], ['fish', 'ปลา', '🐟'], ['bread', 'ขนมปัง', '🍞'],
      ['banana', 'กล้วย', '🍌'], ['orange', 'ส้ม', '🍊'], ['carrot', 'แครอท', '🥕'], ['doctor', 'หมอ', '👨‍⚕️'], ['noodles', 'ก๋วยเตี๋ยว', '🍜'],
      ['medicine', 'ยา', '💊'], ['hospital', 'โรงพยาบาล', '🏥'], ['vegetable', 'ผัก', '🥦'], ['headache', 'ปวดหัว', '🤕'], ['sandwich', 'แซนด์วิช', '🥪']],
    u4: [['ball', 'ลูกบอล', '⚽'], ['swim', 'ว่ายน้ำ', '🏊'], ['sing', 'ร้องเพลง', '🎤'], ['dance', 'เต้นรำ', '💃'], ['read', 'อ่าน', '📖'],
      ['guitar', 'กีตาร์', '🎸'], ['tennis', 'เทนนิส', '🎾'], ['fishing', 'ตกปลา', '🎣'], ['cycling', 'ปั่นจักรยาน', '🚴'], ['cartoon', 'การ์ตูน', '📺'],
      ['swimming', 'การว่ายน้ำ', '🏊'], ['football', 'ฟุตบอล', '⚽'], ['badminton', 'แบดมินตัน', '🏸'], ['basketball', 'บาสเกตบอล', '🏀']],
    u5: [['rain', 'ฝน', '🌧️'], ['cloud', 'เมฆ', '☁️'], ['sunny', 'แดดจ้า', '☀️'], ['tiger', 'เสือ', '🐅'], ['snake', 'งู', '🐍'], ['shoes', 'รองเท้า', '👟'],
      ['rabbit', 'กระต่าย', '🐇'], ['monkey', 'ลิง', '🐒'], ['jacket', 'แจ็กเก็ต', '🧥'], ['penguin', 'เพนกวิน', '🐧'], ['giraffe', 'ยีราฟ', '🦒'],
      ['umbrella', 'ร่ม', '☂️'], ['elephant', 'ช้าง', '🐘'], ['crocodile', 'จระเข้', '🐊'], ['butterfly', 'ผีเสื้อ', '🦋'], ['dolphin', 'โลมา', '🐬']],
    u5b: [['can', 'กระป๋อง', '🥫'], ['bin', 'ถังขยะ', '🗑️'], ['paper', 'กระดาษ', '📄'], ['plant', 'ต้นไม้ / พืช', '🌱'], ['mint', 'สะระแหน่', '🌿'],
      ['basket', 'ตะกร้า', '🧺'], ['garlic', 'กระเทียม', '🧄'], ['bottle', 'ขวด', '🧴'], ['recycle', 'รีไซเคิล', '♻️'], ['rubbish', 'ขยะ', '🗑️'],
      ['handmade', 'ทำด้วยมือ', '🖐️'], ['newspaper', 'หนังสือพิมพ์', '📰']],
    u6: [['cake', 'เค้ก', '🎂'], ['star', 'ดาว', '⭐'], ['card', 'การ์ด', '💌'], ['party', 'งานเลี้ยง', '🥳'], ['heart', 'หัวใจ', '❤️'],
      ['candle', 'เทียน', '🕯️'], ['balloon', 'ลูกโป่ง', '🎈'], ['present', 'ของขวัญ', '🎁'], ['lantern', 'โคมไฟ', '🏮'], ['pumpkin', 'ฟักทอง', '🎃'],
      ['birthday', 'วันเกิด', '🎂'], ['fireworks', 'ดอกไม้ไฟ', '🎆'], ['chocolate', 'ช็อกโกแลต', '🍫'], ['festival', 'เทศกาล', '🎉'], ['temple', 'วัด', '🛕'], ['volunteer', 'จิตอาสา', '🤝']],
  };

  C.names = { f: ['Anna', 'Lily', 'Kate', 'Sue', 'Mali', 'Nida', 'Rose'], m: ['Tom', 'Ben', 'Jack', 'Sam', 'Peter', 'Krit', 'Chai'] };

  // Family tree around the speaker, Mary. easy / hard are clue sentences; {x} is the person's name.
  C.family = {
    grandfather: { th: 'ปู่', g: 'm', face: '👴', easy: '{x} is my grandfather.', hard: "{x} is my father's father." },
    grandmother: { th: 'ย่า', g: 'f', face: '👵', easy: '{x} is my grandmother.', hard: "{x} is my father's mother." },
    father: { th: 'พ่อ', g: 'm', face: '👨', easy: "My father's name is {x}.", hard: "{x} is my mother's husband." },
    mother: { th: 'แม่', g: 'f', face: '👩', easy: "My mother's name is {x}.", hard: "{x} is my father's wife." },
    aunt: { th: 'ป้า / อา', g: 'f', face: '👩‍🦱', easy: '{x} is my aunt.', hard: "{x} is my father's sister." },
    brother: { th: 'พี่ชาย / น้องชาย', g: 'm', face: '👦', easy: '{x} is my brother.', hard: "{x} is my mother's son." },
    sister: { th: 'พี่สาว / น้องสาว', g: 'f', face: '👱‍♀️', easy: '{x} is my sister.', hard: "{x} is my parents' daughter." },
  };
  C.familyWords = [['husband', 'สามี'], ['wife', 'ภรรยา'], ['son', 'ลูกชาย'], ['daughter', 'ลูกสาว'], ['parents', 'พ่อแม่']];

  C.things = {
    book: { en: 'book', th: 'หนังสือ', emoji: '📕' }, ball: { en: 'ball', th: 'ลูกบอล', emoji: '⚽' }, pencil: { en: 'pencil', th: 'ดินสอ', emoji: '✏️' },
    ruler: { en: 'ruler', th: 'ไม้บรรทัด', emoji: '📏' }, bag: { en: 'school bag', th: 'กระเป๋านักเรียน', emoji: '🎒' }, scissors: { en: 'scissors', th: 'กรรไกร', emoji: '✂️' },
    clock: { en: 'clock', th: 'นาฬิกา', emoji: '⏰' }, crayon: { en: 'crayon', th: 'สีเทียน', emoji: '🖍️' }, apple: { en: 'apple', th: 'แอปเปิล', emoji: '🍎' }, guitar: { en: 'guitar', th: 'กีตาร์', emoji: '🎸' },
  };
  // Places in the classroom picture. prep / where build "Put the ball under the desk."
  C.spots = {
    deskOn: { where: 'on the desk', th: 'บนโต๊ะ' }, deskUnder: { where: 'under the desk', th: 'ใต้โต๊ะ' },
    chairOn: { where: 'on the chair', th: 'บนเก้าอี้' }, chairUnder: { where: 'under the chair', th: 'ใต้เก้าอี้' },
    boxIn: { where: 'in the box', th: 'ในกล่อง' }, boxFront: { where: 'in front of the box', th: 'หน้ากล่อง' },
    boxNext: { where: 'next to the box', th: 'ข้างกล่อง' }, boxBehind: { where: 'behind the box', th: 'หลังกล่อง' },
    between: { where: 'between the desk and the chair', th: 'ระหว่างโต๊ะกับเก้าอี้' },
  };

  C.places = {
    school: { en: 'school', th: 'โรงเรียน', emoji: '🏫' }, hospital: { en: 'hospital', th: 'โรงพยาบาล', emoji: '🏥' }, bank: { en: 'bank', th: 'ธนาคาร', emoji: '🏦' },
    post: { en: 'post office', th: 'ไปรษณีย์', emoji: '📮' }, hotel: { en: 'hotel', th: 'โรงแรม', emoji: '🏨' }, zoo: { en: 'zoo', th: 'สวนสัตว์', emoji: '🦁' },
    park: { en: 'park', th: 'สวนสาธารณะ', emoji: '🌳' }, market: { en: 'market', th: 'ตลาด', emoji: '🥬' }, police: { en: 'police station', th: 'สถานีตำรวจ', emoji: '🚓' },
    fire: { en: 'fire station', th: 'สถานีดับเพลิง', emoji: '🚒' }, train: { en: 'railway station', th: 'สถานีรถไฟ', emoji: '🚆' }, temple: { en: 'temple', th: 'วัด', emoji: '🛕' },
    bookstore: { en: 'bookstore', th: 'ร้านหนังสือ', emoji: '📚' }, pharmacy: { en: 'pharmacy', th: 'ร้านขายยา', emoji: '💊' }, restaurant: { en: 'restaurant', th: 'ร้านอาหาร', emoji: '🍜' },
    cinema: { en: 'cinema', th: 'โรงภาพยนตร์', emoji: '🎬' }, airport: { en: 'airport', th: 'สนามบิน', emoji: '✈️' },
  };

  // Daily routine: when = earliest and latest hour it can happen.
  C.routine = [
    { id: 'getup', i: 'I get up', he: 'gets up', th: 'ตื่นนอน', emoji: '🥱', when: [5, 6] },
    { id: 'breakfast', i: 'I have breakfast', he: 'has breakfast', th: 'กินอาหารเช้า', emoji: '🍳', when: [6, 7] },
    { id: 'school', i: 'I go to school', he: 'goes to school', th: 'ไปโรงเรียน', emoji: '🚌', when: [7, 8] },
    { id: 'study', i: 'I study English', he: 'studies English', th: 'เรียนภาษาอังกฤษ', emoji: '🔤', when: [9, 10] },
    { id: 'lunch', i: 'I have lunch', he: 'has lunch', th: 'กินอาหารกลางวัน', emoji: '🍱', when: [11, 12] },
    { id: 'football', i: 'I play football', he: 'plays football', th: 'เล่นฟุตบอล', emoji: '⚽', when: [15, 16] },
    { id: 'home', i: 'I go home', he: 'goes home', th: 'กลับบ้าน', emoji: '🏠', when: [16, 17] },
    { id: 'homework', i: 'I do my homework', he: 'does homework', th: 'ทำการบ้าน', emoji: '📝', when: [17, 18] },
    { id: 'tv', i: 'I watch TV', he: 'watches TV', th: 'ดูโทรทัศน์', emoji: '📺', when: [19, 19] },
    { id: 'bed', i: 'I go to bed', he: 'goes to bed', th: 'เข้านอน', emoji: '😴', when: [20, 21] },
  ];

  // one / many are complete noun phrases, so "a glass of milk" becomes "two glasses of milk".
  C.menu = {
    sandwich: { one: 'a sandwich', many: 'sandwiches', th: 'แซนด์วิช', emoji: '🥪' }, egg: { one: 'an egg', many: 'eggs', th: 'ไข่', emoji: '🥚' },
    banana: { one: 'a banana', many: 'bananas', th: 'กล้วย', emoji: '🍌' }, apple: { one: 'an apple', many: 'apples', th: 'แอปเปิล', emoji: '🍎' },
    burger: { one: 'a hamburger', many: 'hamburgers', th: 'แฮมเบอร์เกอร์', emoji: '🍔' }, salad: { one: 'a salad', many: 'salads', th: 'สลัด', emoji: '🥗' },
    noodles: { one: 'a bowl of noodles', many: 'bowls of noodles', th: 'ก๋วยเตี๋ยว (ชาม)', emoji: '🍜' }, curry: { one: 'a plate of curry', many: 'plates of curry', th: 'ข้าวแกง (จาน)', emoji: '🍛' },
    milk: { one: 'a glass of milk', many: 'glasses of milk', th: 'นม (แก้ว)', emoji: '🥛' }, juice: { one: 'a box of orange juice', many: 'boxes of orange juice', th: 'น้ำส้ม (กล่อง)', emoji: '🧃' },
    tea: { one: 'a cup of tea', many: 'cups of tea', th: 'ชา (ถ้วย)', emoji: '🍵' }, cake: { one: 'a piece of cake', many: 'pieces of cake', th: 'เค้ก (ชิ้น)', emoji: '🍰' },
    pizza: { one: 'a slice of pizza', many: 'slices of pizza', th: 'พิซซ่า (ชิ้น)', emoji: '🍕' }, icecream: { one: 'an ice cream', many: 'ice creams', th: 'ไอศกรีม', emoji: '🍨' },
  };

  // Health problems with everyday advice a P.4 health lesson gives. yes / no list ids in C.advice.
  C.symptoms = {
    headache: { en: 'a headache', th: 'ปวดหัว', emoji: '🤕', yes: ['rest', 'water'], no: ['late', 'tv'] },
    fever: { en: 'a fever', th: 'เป็นไข้', emoji: '🤒', yes: ['doctor', 'rest', 'water'], no: ['play', 'late'] },
    cold: { en: 'a cold', th: 'เป็นหวัด', emoji: '🤧', yes: ['rest', 'water', 'wash'], no: ['icecream', 'play'] },
    stomachache: { en: 'a stomachache', th: 'ปวดท้อง', emoji: '🤢', yes: ['doctor', 'water', 'wash'], no: ['spicy', 'sweets'] },
    toothache: { en: 'a toothache', th: 'ปวดฟัน', emoji: '🦷', yes: ['dentist', 'brush'], no: ['sweets', 'icecream'] },
    earache: { en: 'an earache', th: 'ปวดหู', emoji: '👂', yes: ['doctor', 'rest'], no: ['swim', 'late'] },
    sorethroat: { en: 'a sore throat', th: 'เจ็บคอ', emoji: '🗣️', yes: ['water', 'rest'], no: ['spicy', 'icecream'] },
  };
  C.advice = {
    rest: { en: 'get some rest', th: 'พักผ่อน', emoji: '🛌' }, water: { en: 'drink a lot of water', th: 'ดื่มน้ำมาก ๆ', emoji: '💧' },
    doctor: { en: 'see a doctor', th: 'ไปหาหมอ', emoji: '👩‍⚕️' }, dentist: { en: 'see a dentist', th: 'ไปหาหมอฟัน', emoji: '🦷' },
    wash: { en: 'wash your hands', th: 'ล้างมือ', emoji: '🧼' }, brush: { en: 'brush your teeth', th: 'แปรงฟัน', emoji: '🪥' },
    late: { en: 'stay up late', th: 'นอนดึก', emoji: '🌙' }, tv: { en: 'watch TV', th: 'ดูโทรทัศน์', emoji: '📺' },
    play: { en: 'play outside', th: 'เล่นนอกบ้าน', emoji: '🛝' }, swim: { en: 'go swimming', th: 'ไปว่ายน้ำ', emoji: '🏊' },
    icecream: { en: 'eat ice cream', th: 'กินไอศกรีม', emoji: '🍨' }, sweets: { en: 'eat sweets', th: 'กินของหวาน', emoji: '🍬' }, spicy: { en: 'eat spicy food', th: 'กินอาหารเผ็ด', emoji: '🌶️' },
  };

  C.hobbies = {
    football: { en: 'playing football', th: 'เล่นฟุตบอล', emoji: '⚽' }, swimming: { en: 'swimming', th: 'ว่ายน้ำ', emoji: '🏊' }, dancing: { en: 'dancing', th: 'เต้นรำ', emoji: '💃' },
    singing: { en: 'singing', th: 'ร้องเพลง', emoji: '🎤' }, drawing: { en: 'drawing pictures', th: 'วาดรูป', emoji: '🎨' }, reading: { en: 'reading books', th: 'อ่านหนังสือ', emoji: '📚' },
    cooking: { en: 'cooking', th: 'ทำอาหาร', emoji: '🍳' }, fishing: { en: 'fishing', th: 'ตกปลา', emoji: '🎣' }, cycling: { en: 'riding a bicycle', th: 'ปั่นจักรยาน', emoji: '🚴' },
    chess: { en: 'playing chess', th: 'เล่นหมากรุก', emoji: '♟️' }, photos: { en: 'taking photos', th: 'ถ่ายรูป', emoji: '📷' }, guitar: { en: 'playing the guitar', th: 'เล่นกีตาร์', emoji: '🎸' },
  };

  C.colors = {
    red: { th: 'สีแดง', hex: '#d93a3a' }, blue: { th: 'สีน้ำเงิน', hex: '#2f6fd6' }, yellow: { th: 'สีเหลือง', hex: '#f7cf2d' }, green: { th: 'สีเขียว', hex: '#33a357' },
    pink: { th: 'สีชมพู', hex: '#f48fb8' }, orange: { th: 'สีส้ม', hex: '#f28c28' }, purple: { th: 'สีม่วง', hex: '#8a55c7' }, black: { th: 'สีดำ', hex: '#33323a' },
  };
  // on = body part (two things on one part replace each other). many = plural noun without a/an.
  C.clothes = {
    hat: { en: 'hat', th: 'หมวก', on: 'head' }, scarf: { en: 'scarf', th: 'ผ้าพันคอ', on: 'neck' },
    tshirt: { en: 'T-shirt', th: 'เสื้อยืด', on: 'top' }, jacket: { en: 'jacket', th: 'แจ็กเก็ต', on: 'top' }, raincoat: { en: 'raincoat', th: 'เสื้อกันฝน', on: 'top' },
    shorts: { en: 'shorts', th: 'กางเกงขาสั้น', on: 'legs', many: true }, trousers: { en: 'trousers', th: 'กางเกงขายาว', on: 'legs', many: true }, skirt: { en: 'skirt', th: 'กระโปรง', on: 'legs' },
    shoes: { en: 'shoes', th: 'รองเท้า', on: 'feet', many: true }, boots: { en: 'boots', th: 'รองเท้าบูต', on: 'feet', many: true }, umbrella: { en: 'umbrella', th: 'ร่ม', on: 'hand' },
  };
  C.weather = {
    sunny: { en: "It's sunny and hot today.", th: 'แดดจ้าและร้อน', emoji: '☀️', wear: [['hat'], ['tshirt'], ['shorts', 'skirt'], ['shoes']] },
    rainy: { en: "It's rainy today.", th: 'ฝนตก', emoji: '🌧️', wear: [['raincoat'], ['boots'], ['umbrella'], ['trousers']] },
    cold: { en: "It's cold and windy today.", th: 'หนาวและลมแรง', emoji: '🌬️', wear: [['jacket'], ['scarf'], ['trousers'], ['hat'], ['boots']] },
  };

  // fly, swim, legs, wings, meat (eats other animals), grass (eats grass)
  C.animals = {
    elephant: { en: 'elephant', th: 'ช้าง', emoji: '🐘', fly: false, swim: null, legs: 4, wings: false, meat: false, grass: true },
    monkey: { en: 'monkey', th: 'ลิง', emoji: '🐒', fly: false, swim: null, legs: null, wings: false, meat: null, grass: null },
    lion: { en: 'lion', th: 'สิงโต', emoji: '🦁', fly: false, swim: null, legs: 4, wings: false, meat: true, grass: false },
    tiger: { en: 'tiger', th: 'เสือ', emoji: '🐅', fly: false, swim: null, legs: 4, wings: false, meat: true, grass: false },
    giraffe: { en: 'giraffe', th: 'ยีราฟ', emoji: '🦒', fly: false, swim: false, legs: 4, wings: false, meat: false, grass: null },
    rabbit: { en: 'rabbit', th: 'กระต่าย', emoji: '🐇', fly: false, swim: null, legs: 4, wings: false, meat: false, grass: true },
    cow: { en: 'cow', th: 'วัว', emoji: '🐄', fly: false, swim: null, legs: 4, wings: false, meat: false, grass: true },
    horse: { en: 'horse', th: 'ม้า', emoji: '🐎', fly: false, swim: null, legs: 4, wings: false, meat: false, grass: true },
    duck: { en: 'duck', th: 'เป็ด', emoji: '🦆', fly: true, swim: true, legs: 2, wings: true, meat: null, grass: null },
    penguin: { en: 'penguin', th: 'เพนกวิน', emoji: '🐧', fly: false, swim: true, legs: 2, wings: null, meat: null, grass: false },
    parrot: { en: 'parrot', th: 'นกแก้ว', emoji: '🦜', fly: true, swim: false, legs: 2, wings: true, meat: null, grass: null },
    eagle: { en: 'eagle', th: 'นกอินทรี', emoji: '🦅', fly: true, swim: null, legs: 2, wings: true, meat: true, grass: false },
    butterfly: { en: 'butterfly', th: 'ผีเสื้อ', emoji: '🦋', fly: true, swim: false, legs: 6, wings: true, meat: false, grass: false },
    fish: { en: 'fish', th: 'ปลา', emoji: '🐟', fly: false, swim: true, legs: 0, wings: false, meat: null, grass: null },
    dolphin: { en: 'dolphin', th: 'โลมา', emoji: '🐬', fly: false, swim: true, legs: 0, wings: false, meat: null, grass: false },
    snake: { en: 'snake', th: 'งู', emoji: '🐍', fly: false, swim: null, legs: 0, wings: false, meat: true, grass: false },
    frog: { en: 'frog', th: 'กบ', emoji: '🐸', fly: false, swim: true, legs: 4, wings: false, meat: null, grass: false },
    crocodile: { en: 'crocodile', th: 'จระเข้', emoji: '🐊', fly: false, swim: true, legs: 4, wings: false, meat: true, grass: false },
  };
  // Things the zoo keeper can say about animals: a property, the value it must have, and the words.
  C.facts = {
    fly: { prop: 'fly', is: true, en: 'can fly', th: 'บินได้' }, noFly: { prop: 'fly', is: false, neg: true, en: "can't fly", th: 'บินไม่ได้' },
    swim: { prop: 'swim', is: true, en: 'can swim', th: 'ว่ายน้ำได้' },
    legs4: { prop: 'legs', is: 4, en: 'have four legs', th: 'มี 4 ขา' }, legs2: { prop: 'legs', is: 2, en: 'have two legs', th: 'มี 2 ขา' }, legs0: { prop: 'legs', is: 0, en: 'have no legs', th: 'ไม่มีขา' },
    wings: { prop: 'wings', is: true, en: 'have wings', th: 'มีปีก' },
    meat: { prop: 'meat', is: true, en: 'eat meat', th: 'กินเนื้อ' }, noMeat: { prop: 'meat', is: false, neg: true, en: "don't eat meat", th: 'ไม่กินเนื้อ' },
    grass: { prop: 'grass', is: true, en: 'eat grass', th: 'กินหญ้า' },
  };
  C.factSets = [['fly'], ['swim'], ['legs4'], ['legs2'], ['legs0'], ['wings'], ['meat'], ['grass'],
    ['legs4', 'grass'], ['legs4', 'meat'], ['legs4', 'swim'], ['legs2', 'swim'], ['swim', 'noFly'], ['legs2', 'fly'], ['wings', 'swim'], ['legs4', 'noMeat'], ['legs0', 'swim']];

  C.months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  C.monthsTh = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  C.monthDays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  // date = [month, day]; null when the date moves every year (Easter, Loy Krathong);
  // fact replaces the date sentence. quiet = a religious or royal day: the other things in the box are plain ones (C.quietOffer).
  C.festivals = {
    newyear: { en: "New Year's Day", th: 'วันขึ้นปีใหม่', date: [1, 1], items: ['fireworks', 'card', 'present', 'cake'] },
    valentine: { en: "Valentine's Day", th: 'วันวาเลนไทน์', date: [2, 14], items: ['rose', 'chocolate', 'card', 'heart'] },
    songkran: { en: 'Songkran Day', th: 'วันสงกรานต์', date: [4, 13], items: ['bucket', 'flower', 'shirt'] },
    halloween: { en: 'Halloween', th: 'วันฮาโลวีน', date: [10, 31], items: ['pumpkin', 'candy', 'ghost'] },
    christmas: { en: 'Christmas Day', th: 'วันคริสต์มาส', date: [12, 25], items: ['tree', 'bell', 'star', 'present'] },
    loykrathong: { en: 'Loy Krathong', th: 'วันลอยกระทง', date: null, items: ['krathong', 'candle', 'lantern'] },
    easter: { en: 'Easter Day', th: 'วันอีสเตอร์', date: null, items: ['easteregg', 'bunny', 'chocolate', 'basket'] },
  };
  Object.assign(C.festivals, {
    visakha: { en: 'Visakha Bucha Day', th: 'วันวิสาขบูชา', date: null, quiet: true, fact: 'Visakha Bucha Day is an important day for Buddhists.', items: ['candle', 'flower', 'monkfood'] },
    king: { en: "The King's Birthday", th: 'วันเฉลิมพระชนมพรรษา', date: [7, 28], quiet: true, items: ['flag', 'flower', 'candle'] },
    children: { en: "Children's Day", th: 'วันเด็กแห่งชาติ', date: null, fact: "Children's Day is on the second Saturday of January.", items: ['balloon', 'icecream', 'toy', 'present'] },
  });
  C.quietOffer = ['basket', 'bucket', 'card', 'present', 'balloon', 'cake', 'bell', 'heart'];
  C.birthdayItems = ['cake', 'balloon', 'candle', 'present', 'card', 'icecream'];
  // en is a complete noun phrase; clue describes the thing without naming it.
  C.party = {
    fireworks: { en: 'fireworks', th: 'ดอกไม้ไฟ', emoji: '🎆', clue: 'You see them in the sky at night.' },
    card: { en: 'a card', th: 'การ์ด', emoji: '💌', clue: 'You write a message in it.' },
    present: { en: 'a present', th: 'ของขวัญ', emoji: '🎁', clue: 'You open the box and find something nice.' },
    cake: { en: 'a cake', th: 'เค้ก', emoji: '🎂', clue: 'It is sweet, and we cut it with a knife.' },
    rose: { en: 'a red rose', th: 'ดอกกุหลาบแดง', emoji: '🌹', clue: 'It is a red flower.' },
    chocolate: { en: 'some chocolate', th: 'ช็อกโกแลต', emoji: '🍫', clue: 'It is brown, sweet food.' },
    heart: { en: 'a paper heart', th: 'หัวใจกระดาษ', emoji: '❤️', clue: 'It is red and it means "I love you".' },
    bucket: { en: 'a bucket of water', th: 'ถังน้ำ', emoji: '🪣', clue: 'You put water in it.' },
    flower: { en: 'some yellow flowers', th: 'ดอกไม้สีเหลือง', emoji: '🌼', clue: 'They are yellow and they smell good.' },
    shirt: { en: 'a flower shirt', th: 'เสื้อลายดอก', emoji: '👕', clue: 'You wear it on your body.' },
    pumpkin: { en: 'a pumpkin', th: 'ฟักทอง', emoji: '🎃', clue: 'It is big and orange, and it has a face.' },
    candy: { en: 'some candy', th: 'ลูกอม', emoji: '🍬', clue: 'Children say "Trick or treat!" and get it.' },
    ghost: { en: 'a ghost costume', th: 'ชุดผี', emoji: '👻', clue: 'You wear it and say "Boo!"' },
    tree: { en: 'a Christmas tree', th: 'ต้นคริสต์มาส', emoji: '🎄', clue: 'It is tall and green.' },
    bell: { en: 'a bell', th: 'กระดิ่ง', emoji: '🔔', clue: 'It rings: ding dong!' },
    star: { en: 'a star', th: 'ดาว', emoji: '⭐', clue: 'We put it on top of the tree.' },
    krathong: { en: 'a krathong', th: 'กระทง', emoji: '🪷', clue: 'It floats on the river.' },
    candle: { en: 'a candle', th: 'เทียน', emoji: '🕯️', clue: 'It gives a small light.' },
    lantern: { en: 'a paper lantern', th: 'โคมไฟกระดาษ', emoji: '🏮', clue: 'It is a red lamp made of paper.' },
    easteregg: { en: 'an egg', th: 'ไข่', emoji: '🥚', clue: 'It comes from a chicken.' },
    bunny: { en: 'a toy rabbit', th: 'ตุ๊กตากระต่าย', emoji: '🐰', clue: 'It has long ears.' },
    basket: { en: 'a basket', th: 'ตะกร้า', emoji: '🧺', clue: 'You carry things in it.' },
    balloon: { en: 'a balloon', th: 'ลูกโป่ง', emoji: '🎈', clue: 'It is full of air and it can fly away.' },
    icecream: { en: 'an ice cream', th: 'ไอศกรีม', emoji: '🍨', clue: 'It is cold and sweet.' },
    toy: { en: 'a toy car', th: 'รถของเล่น', emoji: '🚗', clue: 'It is small, and children play with it.' },
    // quiet things are never spare things for other days
    flag: { en: 'a Thai flag', th: 'ธงชาติไทย', emoji: '🇹🇭', quiet: true, clue: 'It is red, white and blue.' },
    monkfood: { en: 'some food for the monks', th: 'อาหารสำหรับพระสงฆ์', emoji: '🍱', quiet: true, clue: 'We give it to the monks in the morning.' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
