// The Moon and the solar system. Data only. Planet years: spaceplace.nasa.gov/years-on-other-planets (checked 2026-12-23);
// distances from the Sun are rounded to whole millions of km.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  const L = (th, en) => ({ th, en });
  // Eight Moon shapes in order. day = nights after the dark Moon (ขึ้น 1 ค่ำ = 1, ขึ้น 15 ค่ำ = 15, แรม 1 ค่ำ = 16, แรม 15 ค่ำ = 30 = 0).
  C.phases = [
    { day: 0, ...L('แรม 15 ค่ำ', 'waning day 15'), look: L('จันทร์ดับ มองไม่เห็นดวงจันทร์', 'new moon, not visible') },
    { day: 4, ...L('ขึ้น 4 ค่ำ', 'waxing day 4'), look: L('เสี้ยวบาง สว่างด้านทิศตะวันตก', 'thin crescent, lit on the west side') },
    { day: 8, ...L('ขึ้น 8 ค่ำ', 'waxing day 8'), look: L('ครึ่งดวง สว่างด้านทิศตะวันตก', 'half, lit on the west side') },
    { day: 11, ...L('ขึ้น 11 ค่ำ', 'waxing day 11'), look: L('ค่อนดวง มืดด้านทิศตะวันออกเล็กน้อย', 'mostly lit, a little dark on the east side') },
    { day: 15, ...L('ขึ้น 15 ค่ำ', 'waxing day 15'), look: L('เต็มดวง', 'full moon') },
    { day: 19, ...L('แรม 4 ค่ำ', 'waning day 4'), look: L('ค่อนดวง มืดด้านทิศตะวันตกเล็กน้อย', 'mostly lit, a little dark on the west side') },
    { day: 23, ...L('แรม 8 ค่ำ', 'waning day 8'), look: L('ครึ่งดวง สว่างด้านทิศตะวันออก', 'half, lit on the east side') },
    { day: 26, ...L('แรม 11 ค่ำ', 'waning day 11'), look: L('เสี้ยวบาง สว่างด้านทิศตะวันออก', 'thin crescent, lit on the east side') },
  ];
  // Moonrise and moonset in minutes after midnight; about 12 hours apart. Real times shift with the season and place.
  C.moonPaths = {
    full: { phase: 4, rise: 18 * 60 }, first: { phase: 2, rise: 12 * 60 }, last: { phase: 6, rise: 0 },
  };
  const p = (th, en, km, days, color, r) => ({ th, en, km, days, color, r }); // km = million km from the Sun, r = drawing size only
  C.planets = {
    mercury: p('ดาวพุธ', 'Mercury', 58, 88, '#a9a29a', 9), venus: p('ดาวศุกร์', 'Venus', 108, 225, '#e8c67a', 13), earth: p('โลก', 'Earth', 150, 365, '#4a90d9', 13), mars: p('ดาวอังคาร', 'Mars', 228, 687, '#d0603a', 11),
    jupiter: p('ดาวพฤหัสบดี', 'Jupiter', 778, 4333, '#d8a878', 24), saturn: p('ดาวเสาร์', 'Saturn', 1432, 10756, '#e6cf8f', 20), uranus: p('ดาวยูเรนัส', 'Uranus', 2867, 30687, '#9fdde0', 17), neptune: p('ดาวเนปจูน', 'Neptune', 4515, 60190, '#4668d8', 17),
  };
  // Race job: while the Earth goes round `earth` times, the planet goes round about `laps` times.
  C.races = [
    { planet: 'mercury', earth: 1, laps: 4 }, { planet: 'mercury', earth: 2, laps: 8 }, { planet: 'venus', earth: 5, laps: 8 }, { planet: 'venus', earth: 10, laps: 16 },
    { planet: 'mars', earth: 2, laps: 1 }, { planet: 'mars', earth: 4, laps: 2 }, { planet: 'jupiter', earth: 12, laps: 1 }, { planet: 'jupiter', earth: 24, laps: 2 }, { planet: 'jupiter', earth: 36, laps: 3 }, { planet: 'saturn', earth: 30, laps: 1 }, { planet: 'saturn', earth: 59, laps: 2 },
  ];
  C.bodyBins = {
    star: { emoji: '☀️', ...L('ดาวฤกษ์', 'Star'), about: L('มีแสงสว่างในตัวเอง', 'makes its own light') },
    planet: { emoji: '🪐', ...L('ดาวเคราะห์', 'Planet'), about: L('โคจรรอบดวงอาทิตย์ มี 8 ดวง', 'orbits the Sun; there are 8') },
    dwarf: { emoji: '⚪', ...L('ดาวเคราะห์แคระ', 'Dwarf planet'), about: L('โคจรรอบดวงอาทิตย์ ค่อนข้างกลม แต่มีวัตถุอื่นอยู่ในวงโคจรด้วย', 'orbits the Sun, nearly round, but shares its orbit') },
    satellite: { emoji: '🌙', ...L('ดวงจันทร์บริวาร', 'Moon'), about: L('โคจรรอบดาวเคราะห์', 'orbits a planet') },
    small: { emoji: '☄️', ...L('ดาวเคราะห์น้อยและดาวหาง', 'Asteroid or comet'), about: L('วัตถุขนาดเล็ก โคจรรอบดวงอาทิตย์', 'small bodies that orbit the Sun') },
  };
  const x = (emoji, th, en, bin, fTh, fEn) => ({ emoji, th, en, bin, fact: L(fTh, fEn) });
  C.bodies = {
    sun: x('☀️', 'ดวงอาทิตย์', 'the Sun', 'star', 'มีแสงในตัวเอง อยู่ตรงกลาง', 'makes its own light, in the centre'),
    venus: x('🟡', 'ดาวศุกร์', 'Venus', 'planet', 'อยู่ถัดจากดาวพุธ', 'next after Mercury'), earth: x('🌍', 'โลก', 'the Earth', 'planet', 'โคจรรอบดวงอาทิตย์ 365 วัน', 'orbits the Sun in 365 days'), mars: x('🔴', 'ดาวอังคาร', 'Mars', 'planet', 'พื้นผิวสีแดง', 'has a red surface'), jupiter: x('🟠', 'ดาวพฤหัสบดี', 'Jupiter', 'planet', 'ดาวเคราะห์ที่ใหญ่ที่สุด', 'the biggest of its kind'), saturn: x('🪐', 'ดาวเสาร์', 'Saturn', 'planet', 'มีวงแหวนเห็นชัด', 'has bright rings'),
    pluto: x('⚪', 'พลูโต', 'Pluto', 'dwarf', 'ค่อนข้างกลม อยู่ร่วมวงโคจรกับวัตถุอื่น', 'nearly round, shares its orbit'), ceres: x('⚪', 'ซีรีส', 'Ceres', 'dwarf', 'ค่อนข้างกลม อยู่ในแถบดาวเคราะห์น้อย', 'nearly round, in the asteroid belt'), eris: x('⚪', 'อีริส', 'Eris', 'dwarf', 'ค่อนข้างกลม อยู่ไกลกว่าเนปจูน', 'nearly round, beyond Neptune'),
    moon: x('🌕', 'ดวงจันทร์ของเรา', 'our Moon', 'satellite', 'โคจรรอบโลก', 'orbits the Earth'), ganymede: x('🌑', 'แกนีมีด', 'Ganymede', 'satellite', 'โคจรรอบดาวพฤหัสบดี', 'orbits Jupiter'), titan: x('🌑', 'ไททัน', 'Titan', 'satellite', 'โคจรรอบดาวเสาร์', 'orbits Saturn'),
    vesta: x('🪨', 'เวสตา', 'Vesta', 'small', 'ก้อนหินขนาดเล็ก รูปร่างไม่กลม', 'a small rocky body, not round'), halley: x('☄️', 'ดาวหางฮัลเลย์', "Halley's Comet", 'small', 'มีหางเมื่อเข้าใกล้ดวงอาทิตย์', 'grows a tail near the Sun'),
  };
})(typeof window !== 'undefined' ? window : globalThis);
