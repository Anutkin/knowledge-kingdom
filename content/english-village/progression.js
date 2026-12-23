// XP, player levels, missions and rewards for English Village. Data only; platform/progress.js runs it.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).englishVillage = root.KK.content.englishVillage || {});
  C.xp = { perStar: 5, perTask: 2, english: 0, dayWon: 20 };
  C.levels = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];
  C.titles = {
    th: ['ผู้มาเยือน', 'เพื่อนบ้านใหม่', 'ผู้ช่วยหมู่บ้าน', 'มัคคุเทศก์น้อย', 'ไกด์มือโปร', 'นักเล่าเรื่อง', 'ผู้ใหญ่บ้านน้อย', 'ทูตน้อย', 'ทูตวัฒนธรรม', 'ราชาแห่งภาษา'],
    en: ['Visitor', 'New Neighbour', 'Village Helper', 'Junior Guide', 'Pro Guide', 'Storyteller', 'Village Leader', 'Young Ambassador', 'Culture Ambassador', 'Language Monarch'],
  };
  C.missions = [
    { id: 'talk5', event: 'talk-ok', goal: 5, xp: 30, reward: 'parrot', th: 'เรียงประโยคตอบผู้มาเยือน 5 ครั้ง', en: 'Answer 5 visitors in full sentences' },
    { id: 'spell5', event: 'spell-ok', goal: 5, xp: 30, reward: 'sign', th: 'สะกดคำบนป้ายถูกต้อง 5 คำ', en: 'Spell 5 signs correctly' },
    { id: 'listen3', event: 'listen-ok', goal: 3, xp: 50, reward: 'headphones', th: 'ฟังภาษาอังกฤษแล้วทำถูกต้องโดยไม่ใช้คำใบ้ 3 ครั้ง', en: 'Finish 3 listening jobs without a hint' },
    { id: 'family3', event: 'family-ok', goal: 3, xp: 30, reward: 'photo', th: 'จัดแผนผังครอบครัวถูกต้อง 3 ครั้ง', en: 'Complete 3 family trees' },
    { id: 'room3', event: 'room-ok', goal: 3, xp: 30, reward: 'bookcase', th: 'จัดห้องเรียนตามคำสั่ง 3 ครั้ง', en: 'Set up the classroom 3 times' },
    { id: 'walk3', event: 'walk-ok', goal: 3, xp: 30, reward: 'compass', th: 'เดินตามเส้นทางถูกต้อง 3 ครั้ง', en: 'Follow directions 3 times' },
    { id: 'day3', event: 'day-ok', goal: 3, xp: 30, reward: 'clock', th: 'จัดตารางชีวิตประจำวันถูกต้อง 3 ครั้ง', en: 'Plan 3 daily routines' },
    { id: 'cafe3', event: 'cafe-ok', goal: 3, xp: 30, reward: 'teapot', th: 'เสิร์ฟอาหารตามสั่ง 3 ครั้ง', en: 'Serve 3 orders' },
    { id: 'clinic3', event: 'clinic-ok', goal: 3, xp: 30, reward: 'medal', th: 'ช่วยคุณหมอดูแลคนไข้ 3 คน', en: 'Help the doctor with 3 patients' },
    { id: 'club3', event: 'club-ok', goal: 3, xp: 30, reward: 'guitar', th: 'จัดชมรมให้เพื่อน ๆ ถูกต้อง 3 ครั้ง', en: 'Match friends to clubs 3 times' },
    { id: 'dress3', event: 'dress-ok', goal: 3, xp: 30, reward: 'umbrella', th: 'แต่งตัวเหมาะกับอากาศ 3 ครั้ง', en: 'Dress for the weather 3 times' },
    { id: 'zoo3', event: 'zoo-ok', goal: 3, xp: 30, reward: 'elephant', th: 'ให้อาหารสัตว์ถูกตัว 3 ครั้ง', en: 'Feed the right animals 3 times' },
    { id: 'festival3', event: 'festival-ok', goal: 3, xp: 30, reward: 'lantern', th: 'เตรียมงานเทศกาล 3 งาน', en: 'Prepare 3 celebrations' },
    { id: 'story3', event: 'story-ok', goal: 3, xp: 40, reward: 'storybook', th: 'อ่านนิทานและตอบคำถามถูกต้อง 3 เรื่อง', en: 'Read 3 stories and answer the questions' },
    { id: 'craft3', event: 'craft-ok', goal: 3, xp: 30, reward: 'basket', th: 'จัดร้านหัตถกรรมถูกต้อง 3 ครั้ง', en: 'Set up the craft shop 3 times' },
    { id: 'herb3', event: 'herb-ok', goal: 3, xp: 30, reward: 'herbpot', th: 'เก็บสมุนไพรให้พ่อครัว 3 ครั้ง', en: 'Pick herbs for the cook 3 times' },
    { id: 'recycle3', event: 'recycle-ok', goal: 3, xp: 30, reward: 'globe', th: 'แยกขยะถูกต้อง 3 ครั้ง', en: 'Sort for recycling 3 times' },
    { id: 'perfect1', event: 'day-perfect', goal: 1, xp: 60, reward: 'trophy', th: 'ทำงานหนึ่งวันโดยได้ดาวเต็มทุกงาน', en: 'Finish a day with full stars on every task' },
    { id: 'days5', event: 'day-won', goal: 5, xp: 80, reward: 'castle', th: 'ผ่านวันทำงาน 5 วัน', en: 'Pass 5 work days' },
  ];
  C.rewards = {
    parrot: { emoji: '🦜', th: 'นกแก้วช่างพูด', en: 'Talking parrot' },
    sign: { emoji: '🪧', th: 'ป้ายหมู่บ้าน', en: 'Village sign' },
    headphones: { emoji: '🎧', th: 'หูฟังวิเศษ', en: 'Magic headphones' },
    photo: { emoji: '🖼️', th: 'ภาพครอบครัว', en: 'Family picture' },
    bookcase: { emoji: '📚', th: 'กองหนังสือ', en: 'Pile of books' },
    compass: { emoji: '🧭', th: 'เข็มทิศ', en: 'Compass' },
    clock: { emoji: '🕰️', th: 'นาฬิกาหมู่บ้าน', en: 'Village clock' },
    teapot: { emoji: '🫖', th: 'กาน้ำชา', en: 'Teapot' },
    medal: { emoji: '🏅', th: 'เหรียญผู้ช่วยหมอ', en: "Doctor's helper medal" },
    guitar: { emoji: '🎸', th: 'กีตาร์', en: 'Guitar' },
    umbrella: { emoji: '☂️', th: 'ร่มสีสวย', en: 'Bright umbrella' },
    elephant: { emoji: '🐘', th: 'ช้างน้อย', en: 'Little elephant' },
    lantern: { emoji: '🏮', th: 'โคมไฟเทศกาล', en: 'Festival lantern' },
    storybook: { emoji: '📖', th: 'หนังสือนิทาน', en: 'Storybook' },
    basket: { emoji: '🧺', th: 'ตะกร้าสาน', en: 'Woven basket' },
    herbpot: { emoji: '🌿', th: 'กระถางสมุนไพร', en: 'Herb pot' },
    globe: { emoji: '🌏', th: 'โลกสีเขียว', en: 'Green Earth' },
    trophy: { emoji: '🏆', th: 'ถ้วยผู้ช่วยดีเด่น', en: 'Star helper trophy' },
    castle: { emoji: '🏰', th: 'หอคอยหมู่บ้าน', en: 'Village tower' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
