// XP, player levels, missions and rewards for Math Town. Data only; platform/progress.js runs it.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathTown = root.KK.content.mathTown || {});
  C.xp = { perStar: 5, perTask: 2, english: 0, dayWon: 20 };
  // Total XP needed to reach each player level (index 0 = level 1).
  C.levels = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];
  C.titles = {
    th: ['ผู้ช่วยช่าง', 'ช่างฝึกหัด', 'ช่างประจำเมือง', 'ช่างฝีมือ', 'หัวหน้าช่าง', 'นักออกแบบ', 'วิศวกร', 'หัวหน้าวิศวกร', 'ผู้วางผังเมือง', 'นายกเทศมนตรี'],
    en: ['Helper', 'Apprentice', 'Town Builder', 'Craftsperson', 'Head Builder', 'Designer', 'Engineer', 'Chief Engineer', 'Town Planner', 'Mayor'],
  };
  // A mission counts events the rules emit. `reward` names an item in C.rewards.
  C.missions = [
    { id: 'rank3', event: 'rank-ok', goal: 3, xp: 30, reward: 'medal', th: 'เรียงเศษส่วนถูกต้อง 3 ครั้ง', en: 'Put fractions in order 3 times' },
    { id: 'juice3', event: 'juice-ok', goal: 3, xp: 30, reward: 'jug', th: 'ผสมน้ำผลไม้ได้พอดี 3 ครั้ง', en: 'Mix the right amount of juice 3 times' },
    { id: 'cup4', event: 'cup-ok', goal: 4, xp: 40, reward: 'pan', th: 'คิดสูตรอาหารถูกต้อง 4 ครั้ง', en: 'Work out 4 recipes' },
    { id: 'post3', event: 'post-ok', goal: 3, xp: 30, reward: 'scooter', th: 'จอดรถถูกตำแหน่ง 3 ครั้ง', en: 'Stop at the right place 3 times' },
    { id: 'cloth4', event: 'cloth-ok', goal: 4, xp: 40, reward: 'ribbon', th: 'คิดงานร้านริบบิ้นถูกต้อง 4 ครั้ง', en: 'Finish 4 ribbon shop jobs' },
    { id: 'parcel3', event: 'parcel-ok', goal: 3, xp: 30, reward: 'box', th: 'จัดพัสดุถูกต้อง 3 ครั้ง', en: 'Get 3 parcels right' },
    { id: 'graph3', event: 'graph-ok', goal: 3, xp: 30, reward: 'sun', th: 'ทำกราฟเส้นถูกต้อง 3 ครั้ง', en: 'Make 3 correct line graphs' },
    { id: 'ratio4', event: 'ratio-ok', goal: 4, xp: 40, reward: 'gear', th: 'ใช้บัญญัติไตรยางศ์ถูกต้อง 4 ครั้ง', en: 'Use the rule of three 4 times' },
    { id: 'sale4', event: 'sale-ok', goal: 4, xp: 40, reward: 'shop', th: 'คิดส่วนลด กำไร ขาดทุนถูกต้อง 4 ครั้ง', en: 'Work out 4 discounts, profits or losses' },
    { id: 'rail3', event: 'rail-ok', goal: 3, xp: 30, reward: 'train', th: 'สร้างรางขนานกันได้ 3 ครั้ง', en: 'Lay 3 parallel rails' },
    { id: 'build3', event: 'build-ok', goal: 3, xp: 30, reward: 'crane', th: 'สร้างรูปสี่เหลี่ยมถูกต้อง 3 ครั้ง', en: 'Build 3 quadrilaterals' },
    { id: 'land3', event: 'land-ok', goal: 3, xp: 30, reward: 'tree', th: 'คิดพื้นที่และความยาวรอบรูปถูกต้อง 3 ครั้ง', en: 'Measure 3 plots of land' },
    { id: 'tank3', event: 'tank-ok', goal: 3, xp: 30, reward: 'fish', th: 'คิดปริมาตรถูกต้อง 3 ครั้ง', en: 'Work out 3 volumes' },
    { id: 'perfect1', event: 'day-perfect', goal: 1, xp: 60, reward: 'trophy', th: 'ทำงานหนึ่งวันโดยได้ดาวเต็มทุกงาน', en: 'Finish a day with full stars on every job' },
    { id: 'days5', event: 'day-won', goal: 5, xp: 80, reward: 'hall', th: 'ผ่านวันทำงาน 5 วัน', en: 'Pass 5 work days' },
  ];
  C.rewards = {
    medal: { emoji: '🏅', th: 'เหรียญรางวัล', en: 'Medal' },
    jug: { emoji: '🫖', th: 'เหยือกน้ำ', en: 'Jug' },
    pan: { emoji: '🍳', th: 'กระทะทอง', en: 'Golden pan' },
    scooter: { emoji: '🛵', th: 'รถส่งของ', en: 'Delivery scooter' },
    ribbon: { emoji: '🎀', th: 'โบสวย', en: 'Ribbon bow' },
    box: { emoji: '📦', th: 'กล่องพัสดุ', en: 'Parcel box' },
    sun: { emoji: '🌤️', th: 'สถานีอากาศ', en: 'Weather station' },
    gear: { emoji: '⚙️', th: 'เฟืองทอง', en: 'Golden gear' },
    shop: { emoji: '🏪', th: 'ร้านค้าใหม่', en: 'New shop' },
    train: { emoji: '🚆', th: 'รถไฟ', en: 'Train' },
    crane: { emoji: '🏗️', th: 'ปั้นจั่น', en: 'Crane' },
    tree: { emoji: '🌳', th: 'สวนสาธารณะ', en: 'Town park' },
    fish: { emoji: '🐠', th: 'ตู้ปลา', en: 'Aquarium' },
    trophy: { emoji: '🏆', th: 'ถ้วยช่างดีเด่น', en: 'Star builder trophy' },
    hall: { emoji: '🏛️', th: 'ศาลากลาง', en: 'Town hall' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
