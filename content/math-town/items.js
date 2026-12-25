// Things and places the Math Town jobs talk about. Data only: names, tables and contexts.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathTown = root.KK.content.mathTown || {});
  const L = (th, en) => ({ th, en });
  C.drinks = [
    { emoji: '🧃', a: L('น้ำส้ม', 'orange juice'), b: L('น้ำแอปเปิล', 'apple juice') },
    { emoji: '🍹', a: L('น้ำแตงโม', 'watermelon juice'), b: L('น้ำมะนาว', 'lime juice') },
    { emoji: '🥤', a: L('น้ำสับปะรด', 'pineapple juice'), b: L('น้ำมะม่วง', 'mango juice') },
  ];
  // Big unit, small unit and how many small ones make a big one
  C.units = {
    kg: { factor: 1000, emoji: '⚖️', big: L('กิโลกรัม', 'kg'), small: L('กรัม', 'g'), what: L('น้ำหนัก', 'weight') },
    m: { factor: 100, emoji: '📏', big: L('เมตร', 'm'), small: L('เซนติเมตร', 'cm'), what: L('ความยาว', 'length') },
    km: { factor: 1000, emoji: '🛣️', big: L('กิโลเมตร', 'km'), small: L('เมตร', 'm'), what: L('ระยะทาง', 'distance') },
    l: { factor: 1000, emoji: '🫙', big: L('ลิตร', 'l'), small: L('มิลลิลิตร', 'ml'), what: L('ปริมาตร', 'volume') },
  };
  // Line graphs: one thing measured again and again
  C.series = [
    { ...L('จำนวนผู้มาสวนสาธารณะ', 'Visitors to the park'), unit: L('คน', 'people'), items: [L('จ.', 'Mon'), L('อ.', 'Tue'), L('พ.', 'Wed'), L('พฤ.', 'Thu'), L('ศ.', 'Fri'), L('ส.', 'Sat'), L('อา.', 'Sun')] },
    { ...L('จำนวนหนังสือที่ยืมจากห้องสมุด', 'Books borrowed from the library'), unit: L('เล่ม', 'books'), items: [L('ม.ค.', 'Jan'), L('ก.พ.', 'Feb'), L('มี.ค.', 'Mar'), L('เม.ย.', 'Apr'), L('พ.ค.', 'May'), L('มิ.ย.', 'Jun')] },
    { ...L('จำนวนขยะรีไซเคิลที่เก็บได้', 'Recycling collected'), unit: L('กิโลกรัม', 'kg'), items: [L('สัปดาห์ 1', 'Week 1'), L('สัปดาห์ 2', 'Week 2'), L('สัปดาห์ 3', 'Week 3'), L('สัปดาห์ 4', 'Week 4'), L('สัปดาห์ 5', 'Week 5')] },
    { ...L('จำนวนรถที่ผ่านสะพาน', 'Cars crossing the bridge'), unit: L('คัน', 'cars'), items: [L('7.00 น.', '7:00'), L('8.00 น.', '8:00'), L('9.00 น.', '9:00'), L('10.00 น.', '10:00'), L('11.00 น.', '11:00')] },
  ];
  // Bar charts that compare two groups
  C.groups = [
    { ...L('นักเรียนที่มาว่ายน้ำ', 'Pupils who came swimming'), unit: L('คน', 'pupils'), groups: [L('ชาย', 'boys'), L('หญิง', 'girls')], items: [L('ป.4', 'P4'), L('ป.5', 'P5'), L('ป.6', 'P6')] },
    { ...L('ต้นไม้ที่ปลูกในเมือง', 'Trees planted in town'), unit: L('ต้น', 'trees'), groups: [L('ปีก่อน', 'last year'), L('ปีนี้', 'this year')], items: [L('ริมถนน', 'Roads'), L('โรงเรียน', 'School'), L('สวน', 'Park')] },
    { ...L('ของที่ขายได้ในตลาด', 'Things sold at the market'), unit: L('ชิ้น', 'items'), groups: [L('วันเสาร์', 'Saturday'), L('วันอาทิตย์', 'Sunday')], items: [L('ขนม', 'Snacks'), L('ของเล่น', 'Toys'), L('เสื้อผ้า', 'Clothes')] },
  ];
  // Rule of three. say(n, v) = the sentence, ask(n) = the question, parts = the answer may be a decimal.
  const s = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  C.ratios = [
    { emoji: '📓', parts: true, unit: L('บาท', 'baht'), say: (n, v) => L(`สมุด ${n} เล่ม ราคา ${v} บาท`, `${s(n, 'notebook costs', 'notebooks cost')} ${v} baht`), ask: (n) => L(`สมุด ${n} เล่ม ราคากี่บาท`, `How many baht ${n === 1 ? 'does' : 'do'} ${s(n, 'notebook', 'notebooks')} cost?`) },
    { emoji: '🥭', parts: true, unit: L('บาท', 'baht'), say: (n, v) => L(`มะม่วง ${n} กิโลกรัม ราคา ${v} บาท`, `${n} kg of mangoes ${n === 1 ? 'costs' : 'cost'} ${v} baht`), ask: (n) => L(`มะม่วง ${n} กิโลกรัม ราคากี่บาท`, `How many baht ${n === 1 ? 'does' : 'do'} ${n} kg of mangoes cost?`) },
    { emoji: '🚗', parts: true, unit: L('กิโลเมตร', 'km'), say: (n, v) => L(`น้ำมัน ${n} ลิตร รถแล่นได้ ${v} กิโลเมตร`, `The car goes ${v} km on ${s(n, 'litre', 'litres')} of petrol`), ask: (n) => L(`น้ำมัน ${n} ลิตร รถแล่นได้กี่กิโลเมตร`, `How many km does the car go on ${s(n, 'litre', 'litres')} of petrol?`) },
    { emoji: '🧱', parts: false, unit: L('ก้อน', 'bricks'), say: (n, v) => L(`เครื่องจักรทำงาน ${n} ชั่วโมง ทำอิฐได้ ${v} ก้อน`, `The machine makes ${v} bricks in ${s(n, 'hour', 'hours')}`), ask: (n) => L(`เครื่องจักรทำงาน ${n} ชั่วโมง ทำอิฐได้กี่ก้อน`, `How many bricks does the machine make in ${s(n, 'hour', 'hours')}?`) },
    { emoji: '🚌', parts: false, unit: L('คน', 'people'), say: (n, v) => L(`รถบัส ${n} คัน นั่งได้ ${v} คน`, `${s(n, 'bus carries', 'buses carry')} ${v} people`), ask: (n) => L(`รถบัส ${n} คัน นั่งได้กี่คน`, `How many people ${n === 1 ? 'does' : 'do'} ${s(n, 'bus', 'buses')} carry?`) },
  ];
  // "part" of a crowd, for percentages. all(n) / part(n) / ask
  C.crowds = [
    { emoji: '🧑‍🎓', unit: L('คน', 'pupils'), all: (n) => L(`โรงเรียนมีนักเรียน ${n} คน`, `A school has ${n} pupils`), part: (n) => L(`เดินมาโรงเรียน ${n} คน`, `${n} of them walk to school`), pct: (p) => L(`เดินมาโรงเรียน ${p}%`, `${p}% of them walk to school`), ask: L('เดินมาโรงเรียนกี่คน', 'How many pupils walk to school?') },
    { emoji: '🌳', unit: L('ต้น', 'trees'), all: (n) => L(`สวนมีต้นไม้ ${n} ต้น`, `A park has ${n} trees`), part: (n) => L(`เป็นไม้ผล ${n} ต้น`, `${n} of them are fruit trees`), pct: (p) => L(`เป็นไม้ผล ${p}%`, `${p}% of them are fruit trees`), ask: L('เป็นไม้ผลกี่ต้น', 'How many trees are fruit trees?') },
    { emoji: '📚', unit: L('เล่ม', 'books'), all: (n) => L(`ห้องสมุดมีหนังสือ ${n} เล่ม`, `A library has ${n} books`), part: (n) => L(`เป็นนิทาน ${n} เล่ม`, `${n} of them are story books`), pct: (p) => L(`เป็นนิทาน ${p}%`, `${p}% of them are story books`), ask: L('เป็นนิทานกี่เล่ม', 'How many are story books?') },
  ];
  C.goods = [
    { emoji: '🚲', ...L('จักรยาน', 'bicycle') }, { emoji: '🎒', ...L('กระเป๋า', 'school bag') }, { emoji: '👟', ...L('รองเท้า', 'pair of shoes') },
    { emoji: '🪑', ...L('เก้าอี้', 'chair') }, { emoji: '🧸', ...L('ตุ๊กตา', 'teddy bear') }, { emoji: '⌚', ...L('นาฬิกา', 'watch') },
  ];
  C.plots = [{ emoji: '🌾', ...L('แปลงนา', 'rice field') }, { emoji: '🌷', ...L('แปลงดอกไม้', 'flower bed') }, { emoji: '🛝', ...L('สนามเด็กเล่น', 'playground') }, { emoji: '🅿️', ...L('ลานจอดรถ', 'car park') }];
  C.shapes = {
    square: L('รูปสี่เหลี่ยมจัตุรัส', 'square'), rectangle: L('รูปสี่เหลี่ยมผืนผ้า', 'rectangle'), rhombus: L('รูปสี่เหลี่ยมขนมเปียกปูน', 'rhombus'),
    parallelogram: L('รูปสี่เหลี่ยมด้านขนาน', 'parallelogram'), trapezoid: L('รูปสี่เหลี่ยมคางหมู', 'trapezoid'), kite: L('รูปสี่เหลี่ยมรูปว่าว', 'kite'),
  };
  C.props = {
    right4: L('มุมทุกมุมเป็นมุมฉาก', 'four right angles'), equal4: L('ด้านทั้งสี่ยาวเท่ากัน', 'four equal sides'),
    opp: L('ด้านตรงข้ามยาวเท่ากันทั้งสองคู่', 'both pairs of opposite sides equal'), par2: L('ด้านตรงข้ามขนานกันสองคู่', 'two pairs of parallel sides'),
    par1: L('ด้านขนานกันเพียงหนึ่งคู่', 'only one pair of parallel sides'), oppAngles: L('มุมตรงข้ามมีขนาดเท่ากันทั้งสองคู่', 'both pairs of opposite angles equal'),
    diagEqual: L('เส้นทแยงมุมยาวเท่ากัน', 'diagonals of equal length'), diagPerp: L('เส้นทแยงมุมตัดกันเป็นมุมฉาก', 'diagonals that cross at right angles'),
    diagBisect: L('เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน', 'diagonals that cut each other in half'),
  };
  C.solids = {
    cube: L('ลูกบาศก์', 'cube'), cuboid: L('ทรงสี่เหลี่ยมมุมฉาก', 'cuboid'), prism3: L('ปริซึมสามเหลี่ยม', 'triangular prism'), prism5: L('ปริซึมห้าเหลี่ยม', 'pentagonal prism'), prism6: L('ปริซึมหกเหลี่ยม', 'hexagonal prism'),
    pyramid3: L('พีระมิดฐานสามเหลี่ยม', 'triangular pyramid'), pyramid4: L('พีระมิดฐานสี่เหลี่ยม', 'square pyramid'), cylinder: L('ทรงกระบอก', 'cylinder'), cone: L('กรวย', 'cone'), sphere: L('ทรงกลม', 'sphere'),
  };
  C.polygons = { 3: L('สามเหลี่ยม', 'triangle'), 4: L('สี่เหลี่ยม', 'quadrilateral'), 5: L('ห้าเหลี่ยม', 'pentagon'), 6: L('หกเหลี่ยม', 'hexagon'), 7: L('เจ็ดเหลี่ยม', 'heptagon'), 8: L('แปดเหลี่ยม', 'octagon'), 9: L('เก้าเหลี่ยม', 'nonagon'), 10: L('สิบเหลี่ยม', 'decagon') };
  C.parts = { faces: L('หน้า', 'faces'), edges: L('ขอบ', 'edges'), corners: L('จุดยอด', 'corners') };
})(typeof window !== 'undefined' ? window : globalThis);
