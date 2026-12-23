// XP, player levels, missions and rewards for Science Lab. Data only; platform/progress.js runs it.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  C.xp = { perStar: 5, perTask: 2, english: 0, dayWon: 20 };
  C.levels = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];
  C.titles = {
    th: ['นักสงสัย', 'นักสังเกต', 'ผู้ช่วยห้องทดลอง', 'นักทดลองน้อย', 'นักสำรวจ', 'นักวิจัยน้อย', 'นักวิจัยมือโปร', 'หัวหน้าห้องทดลอง', 'นักวิทยาศาสตร์', 'ราชาแห่งการค้นพบ'],
    en: ['Wonderer', 'Observer', 'Lab Helper', 'Junior Tester', 'Explorer', 'Junior Researcher', 'Pro Researcher', 'Head of the Lab', 'Scientist', 'Monarch of Discovery'],
  };
  const m = (id, kind, goal, reward, th, en, xp = 30) => ({ id, event: kind, goal, xp, reward, th, en });
  C.missions = [
    m('measure3', 'measure-ok', 3, 'ruler', 'เลือกเครื่องมือและอ่านค่าถูกต้อง 3 ครั้ง', 'Measure 3 things with the right tool'),
    m('fair3', 'fair-ok', 3, 'flask', 'ออกแบบการทดลองที่ยุติธรรม 3 ครั้ง', 'Design 3 fair tests', 40),
    m('notes3', 'notes-ok', 3, 'notebook', 'แยกการสังเกตกับการลงความเห็น 3 ครั้ง', 'Sort observations and inferences 3 times'),
    m('living3', 'living-ok', 3, 'magnifier', 'จำแนกสิ่งมีชีวิตถูกต้อง 3 ครั้ง', 'Classify living things 3 times'),
    m('mystery3', 'mystery-ok', 3, 'pawprint', 'ไขปริศนาสัตว์ 3 ตัว', 'Solve 3 mystery animals', 40),
    m('plant3', 'plant-ok', 3, 'sunflower', 'จัดส่วนต่าง ๆ ของพืชถูกต้อง 3 ครั้ง', 'Complete 3 plant diagrams'),
    m('leaf3', 'leaf-ok', 3, 'leafpot', 'ตรวจหาแป้งถูกต้อง 3 ครั้ง', 'Test for starch 3 times'),
    m('weigh3', 'weigh-ok', 3, 'scale', 'ใช้เครื่องชั่งสปริงถูกต้อง 3 ครั้ง', 'Use the spring scale 3 times'),
    m('fall3', 'fall-ok', 3, 'apple', 'บอกทิศที่ของตกถูกต้อง 3 ครั้ง', 'Show which way things fall 3 times'),
    m('cart3', 'cart-ok', 3, 'racecar', 'เรียงรถตามมวลถูกต้อง 3 ครั้ง', 'Order the carts 3 times'),
    m('light3', 'light-ok', 3, 'torch', 'ทดสอบแสงผ่านวัตถุถูกต้อง 3 ครั้ง', 'Finish 3 light tests'),
    m('bench3', 'bench-ok', 3, 'magnet', 'ทดสอบวัสดุถูกต้อง 3 ครั้ง', 'Finish 3 material tests'),
    m('product3', 'product-ok', 3, 'toolbox', 'เลือกวัสดุทำของใช้ 3 ชิ้น', 'Choose materials for 3 products'),
    m('matter3', 'matter-ok', 3, 'icecube', 'แยกสถานะของสสารถูกต้อง 3 ครั้ง', 'Sort states of matter 3 times'),
    m('pour3', 'pour-ok', 3, 'beaker', 'หาปริมาตรถูกต้อง 3 ครั้ง', 'Find 3 volumes'),
    m('moon3', 'moon-ok', 3, 'moonlamp', 'บอกรูปร่างดวงจันทร์ถูกต้อง 3 ครั้ง', "Get the Moon's shape right 3 times"),
    m('sky3', 'sky-ok', 3, 'telescope', 'บอกเส้นทางดวงจันทร์ถูกต้อง 3 ครั้ง', "Trace the Moon's path 3 times"),
    m('planets3', 'planets-ok', 3, 'saturn', 'สร้างแบบจำลองระบบสุริยะ 3 ครั้ง', 'Model the solar system 3 times'),
    m('space3', 'space-ok', 3, 'rocket', 'จัดกลุ่มวัตถุในระบบสุริยะ 3 ครั้ง', 'Sort the solar system 3 times'),
    m('perfect1', 'day-perfect', 1, 'trophy', 'ทำงานหนึ่งวันโดยได้ดาวเต็มทุกงาน', 'Finish a day with full stars on every task', 60),
    m('days5', 'day-won', 5, 'observatory', 'ผ่านวันทำงาน 5 วัน', 'Pass 5 work days', 80),
  ];
  const r = (emoji, th, en) => ({ emoji, th, en });
  C.rewards = {
    ruler: r('📐', 'ชุดเครื่องมือวัด', 'Measuring set'), flask: r('🧪', 'หลอดทดลองสีรุ้ง', 'Rainbow test tube'), notebook: r('📓', 'สมุดบันทึกนักวิทย์', "Scientist's notebook"),
    magnifier: r('🔎', 'แว่นขยาย', 'Magnifying glass'), pawprint: r('🐾', 'รอยเท้าปริศนา', 'Mystery pawprint'), sunflower: r('🌻', 'ทานตะวันยักษ์', 'Giant sunflower'),
    leafpot: r('🌿', 'กระถางต้นไม้', 'Potted plant'), scale: r('⚖️', 'เครื่องชั่งทองคำ', 'Golden scale'), apple: r('🍎', 'แอปเปิลของนิวตัน', "Newton's apple"),
    racecar: r('🏎️', 'รถทดลองความเร็ว', 'Test car'), torch: r('🔦', 'ไฟฉายส่องสว่าง', 'Bright torch'), magnet: r('🧲', 'แม่เหล็กเกือกม้า', 'Horseshoe magnet'),
    toolbox: r('🧰', 'กล่องเครื่องมือ', 'Toolbox'), icecube: r('🧊', 'น้ำแข็งไม่มีวันละลาย', 'Ice that never melts'), beaker: r('⚗️', 'เครื่องแก้ววิเศษ', 'Magic glassware'),
    moonlamp: r('🌙', 'โคมไฟดวงจันทร์', 'Moon lamp'), telescope: r('🔭', 'กล้องโทรทรรศน์', 'Telescope'), saturn: r('🪐', 'โมเดลดาวเสาร์', 'Model of Saturn'),
    rocket: r('🚀', 'จรวดจิ๋ว', 'Mini rocket'), trophy: r('🏆', 'ถ้วยนักวิทย์ดีเด่น', 'Star scientist trophy'), observatory: r('🏛️', 'หอดูดาว', 'Observatory'),
  };
})(typeof window !== 'undefined' ? window : globalThis);
