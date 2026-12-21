// XP, player levels, missions and rewards for Math Market. Data only; platform/progress.js runs it.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathMarket = root.KK.content.mathMarket || {});
  C.xp = { perStar: 5, perTask: 2, english: 5, dayWon: 20 };
  // Total XP needed to reach each player level (index 0 = level 1).
  C.levels = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];
  C.titles = {
    th: ['เด็กฝึกงาน', 'พนักงานจัดของ', 'แคชเชียร์มือใหม่', 'แคชเชียร์มือโปร', 'หัวหน้าแผนก', 'ผู้ช่วยผู้จัดการ', 'ผู้จัดการร้าน', 'ผู้จัดการสาขา', 'ผู้อำนวยการห้าง', 'ราชาแห่งตลาด'],
    en: ['Trainee', 'Shelf Stocker', 'New Cashier', 'Pro Cashier', 'Section Head', 'Assistant Manager', 'Shop Manager', 'Branch Manager', 'Store Director', 'Market Monarch'],
  };
  // A mission counts events the rules emit. `reward` names an item in C.rewards.
  C.missions = [
    { id: 'change5', event: 'change-ok', goal: 5, xp: 30, reward: 'coinjar', th: 'ทอนเงินให้ลูกค้าถูกต้อง 5 ครั้ง', en: 'Give correct change 5 times' },
    { id: 'fewcoins3', event: 'change-fewest', goal: 3, xp: 40, reward: 'cat', th: 'ทอนเงินด้วยจำนวนเหรียญและธนบัตรน้อยที่สุด 3 ครั้ง', en: 'Give change with the fewest coins and notes 3 times' },
    { id: 'tray3', event: 'tray-ok', goal: 3, xp: 30, reward: 'plant', th: 'บรรจุสินค้าลงภาชนะให้ครบ 3 ครั้ง', en: 'Pack goods into containers 3 times' },
    { id: 'tag3', event: 'tag-ok', goal: 3, xp: 30, reward: 'balloon', th: 'ติดป้ายราคาต่อชิ้นถูกต้อง 3 ครั้ง', en: 'Write 3 correct unit-price tags' },
    { id: 'scale4', event: 'scale-ok', goal: 4, xp: 30, reward: 'lantern', th: 'ชั่งน้ำหนักได้พอดี 4 ครั้ง', en: 'Weigh exactly the right amount 4 times' },
    { id: 'english3', event: 'english-ok', goal: 3, xp: 40, reward: 'flag', th: 'ช่วยลูกค้าที่พูดภาษาอังกฤษ 3 คน', en: 'Help 3 English-speaking customers' },
    { id: 'bank3', event: 'bank-ok', goal: 3, xp: 30, reward: 'vault', th: 'ทำงานที่ธนาคารถูกต้อง 3 ครั้ง', en: 'Finish 3 bank jobs' },
    { id: 'bakery3', event: 'bakery-ok', goal: 3, xp: 30, reward: 'cupcake', th: 'จัดเค้กใส่กล่องได้พอดี 3 ครั้ง', en: 'Box exactly the right cake 3 times' },
    { id: 'clock3', event: 'clock-ok', goal: 3, xp: 30, reward: 'wallclock', th: 'ตั้งเวลาถูกต้อง 3 ครั้ง', en: 'Set the right time 3 times' },
    { id: 'angle3', event: 'angle-ok', goal: 3, xp: 30, reward: 'neon', th: 'ทำมุมป้ายได้ถูกต้อง 3 ครั้ง', en: 'Set 3 sign angles right' },
    { id: 'floor3', event: 'floor-ok', goal: 3, xp: 30, reward: 'rug', th: 'ออกแบบแผงขายของได้ถูกต้อง 3 ครั้ง', en: 'Plan 3 stalls right' },
    { id: 'chart3', event: 'chart-ok', goal: 3, xp: 30, reward: 'board', th: 'ทำรายงานแผนภูมิแท่งได้ถูกต้อง 3 ครั้ง', en: 'Make 3 correct bar-chart reports' },
    { id: 'perfect1', event: 'day-perfect', goal: 1, xp: 60, reward: 'trophy', th: 'ทำงานหนึ่งวันโดยได้ดาวเต็มทุกงาน', en: 'Finish a day with full stars on every task' },
    { id: 'days5', event: 'day-won', goal: 5, xp: 80, reward: 'sign', th: 'ผ่านวันทำงาน 5 วัน', en: 'Pass 5 work days' },
  ];
  C.rewards = {
    coinjar: { emoji: '🫙', th: 'โหลออมสิน', en: 'Coin jar' },
    cat: { emoji: '🐱', th: 'แมวกวัก', en: 'Lucky cat' },
    plant: { emoji: '🪴', th: 'กระถางต้นไม้', en: 'Potted plant' },
    balloon: { emoji: '🎈', th: 'ลูกโป่ง', en: 'Balloon' },
    lantern: { emoji: '🏮', th: 'โคมไฟ', en: 'Lantern' },
    flag: { emoji: '🇬🇧', th: 'ธงมุมภาษาอังกฤษ', en: 'English corner flag' },
    trophy: { emoji: '🏆', th: 'ถ้วยพนักงานดีเด่น', en: 'Star employee trophy' },
    sign: { emoji: '🪧', th: 'ป้ายร้านใหม่', en: 'New shop sign' },
    vault: { emoji: '💰', th: 'ตู้เซฟ', en: 'Safe' },
    cupcake: { emoji: '🧁', th: 'คัพเค้กโชว์', en: 'Display cupcake' },
    wallclock: { emoji: '🕰️', th: 'นาฬิกาแขวน', en: 'Wall clock' },
    neon: { emoji: '✨', th: 'ไฟประดับป้าย', en: 'Sign lights' },
    rug: { emoji: '🧺', th: 'ตะกร้าหวาย', en: 'Woven basket' },
    board: { emoji: '📋', th: 'กระดานรายงาน', en: 'Report board' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
