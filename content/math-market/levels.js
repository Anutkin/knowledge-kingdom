// Stations, lessons (topics) and shop branches (difficulty). Data only.
// Every range stays inside the Prathom 4 limits in curriculum/th-p4-math.js and follows the order
// of the IPST (สสวท.) Prathom 4 books. `textbook` = IPST lesson numbers (b1 = book 1, b2 = book 2).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathMarket = root.KK.content.mathMarket || {});
  C.stations = {
    bank:     { emoji: '🏦', indicators: ['ค1.1-ป4/1', 'ค1.1-ป4/2', 'ค1.1-ป4/7', 'ค1.1-ป4/8', 'ค1.1-ป4/11'], textbook: ['b1-001', 'b1-002', 'b1-006', 'b1-008', 'b1-010', 'b1-011', 'b1-016', 'b1-019'] },
    checkout: { emoji: '🧾', indicators: ['ค1.1-ป4/9', 'ค1.1-ป4/10', 'ค1.1-ป4/11', 'ค2.1-ป3/1'], textbook: ['b1-024', 'b1-026', 'b1-043', 'b1-050', 'b1-052', 'b2-024', 'b2-025', 'b2-027', 'b2-028'] },
    tray:     { emoji: '📦', indicators: ['ค1.1-ป4/7', 'ค1.1-ป4/9'], textbook: ['b1-031', 'b1-032', 'b1-038', 'b1-040'] },
    tag:      { emoji: '🏷️', indicators: ['ค1.1-ป4/9'], textbook: ['b1-035', 'b1-037', 'b1-041'] },
    clock:    { emoji: '⏰', indicators: ['ค2.1-ป4/1'], textbook: ['b1-058', 'b1-060', 'b1-062', 'b1-063', 'b1-064'] },
    bakery:   { emoji: '🍰', indicators: ['ค1.1-ป4/3', 'ค1.1-ป4/4', 'ค1.1-ป4/13', 'ค1.1-ป4/14'], textbook: ['b2-001', 'b2-005', 'b2-006', 'b2-007', 'b2-013', 'b2-015', 'b2-017', 'b2-018'] },
    scale:    { emoji: '⚖️', indicators: ['ค1.1-ป4/5', 'ค1.1-ป4/6', 'ค1.1-ป4/15'], textbook: ['b2-019', 'b2-020', 'b2-021', 'b2-023', 'b2-026', 'b2-029'] },
    angle:    { emoji: '📐', indicators: ['ค2.1-ป4/2', 'ค2.2-ป4/1'], textbook: ['b2-036', 'b2-037', 'b2-038', 'b2-039', 'b2-040', 'b2-041'] },
    floor:    { emoji: '🧱', indicators: ['ค2.1-ป4/3', 'ค2.2-ป4/2'], textbook: ['b2-042', 'b2-045', 'b2-050', 'b2-051', 'b2-053'] },
    chart:    { emoji: '📊', indicators: ['ค3.1-ป4/1'], textbook: ['b2-056', 'b2-057', 'b2-058', 'b2-059', 'b2-060'] },
  };
  // Lessons a student or teacher can pick in the hub, in textbook order. `null` = a mixed day.
  C.topics = [
    { id: 'mixed', stations: null },
    { id: 'numbers', chapter: 'b1-1-2', stations: ['bank'] },
    { id: 'muldiv', chapter: 'b1-3-4', stations: ['checkout', 'tray', 'tag'] },
    { id: 'time', chapter: 'b1-5', stations: ['clock'] },
    { id: 'fractions', chapter: 'b2-6', stations: ['bakery'] },
    { id: 'decimals', chapter: 'b2-7', stations: ['scale', 'checkout'] },
    { id: 'angles', chapter: 'b2-8', stations: ['angle'] },
    { id: 'rectangles', chapter: 'b2-9', stations: ['floor'] },
    { id: 'data', chapter: 'b2-10', stations: ['chart'] },
  ];
  C.topicTasks = 6;        // jobs in a one-lesson day
  C.passShare = 0.55;      // share of all stars needed to pass a day
  C.branches = {
    1: {
      emoji: '🏡', unlockLevel: 1,
      live: true, // registers, trays, scales and floors show running totals
      mix: 7,
      englishChance: 0.3,
      bank: { digits: 6, modes: ['read', 'add'] },
      checkout: { lines: [1, 2], qty: [2, 9], satangLine: false },
      tray: { n: [20, 99], sizes: [3, 9], steps: [1, 10] },
      tag: { k: [2, 9], unit: [5, 30] },
      clock: { modes: ['end', 'duration'], unit: 5, maxDur: 120, start: [7 * 60, 11 * 60], steps: [60, 10, 5] },
      bakery: { modes: ['same'], families: [[2, 4, 8], [3, 6, 12]] },
      scale: { places: 1, portions: [100, 200, 500, 1000], maxTarget: 2000 },  // 0.1, 0.2, 0.5 kg
      angle: { modes: ['build', 'kind'], unit: 10, max: 180, kinds: ['acute', 'right', 'obtuse'], steps: [10] },
      floor: { modes: ['area-side', 'perim-side'], maxSide: 9 },
      chart: { n: 3, scales: [1], maxVal: 10, read: false, twoWay: false },
    },
    2: {
      emoji: '🏪', unlockLevel: 3,
      live: false, // running totals are hidden: the student works them out
      mix: 8,
      englishChance: 0.4,
      bank: { digits: 6, modes: ['read', 'add', 'sub', 'round'] },
      checkout: { lines: [2, 3], qty: [2, 15], satangLine: false },
      tray: { n: [100, 999], sizes: [6, 15], steps: [1, 10] },
      tag: { k: [6, 15], unit: [12, 99] },
      clock: { modes: ['end', 'start', 'duration'], unit: 1, maxDur: 240, start: [6 * 60, 20 * 60], steps: [60, 10, 1] },
      bakery: { modes: ['add', 'same'], families: [[2, 4, 8], [3, 6, 12]] },
      scale: { places: 2, portions: [50, 250, 500, 1000], maxTarget: 2500 },   // 0.05, 0.25, 0.5 kg
      angle: { modes: ['build', 'build', 'kind'], unit: 5, max: 180, kinds: ['acute', 'right', 'obtuse', 'straight'], steps: [10, 1] },
      floor: { modes: ['area-perim', 'area-side', 'perim-side'], maxSide: 12 },
      chart: { n: 4, scales: [2, 5], maxVal: 50, read: true, twoWay: false },
    },
    3: {
      emoji: '🏬', unlockLevel: 5,
      live: false,
      mix: 8,
      englishChance: 0.5,
      bank: { digits: 7, modes: ['read', 'add', 'sub', 'round'] },
      checkout: { lines: [2, 3], qty: [10, 36], satangLine: true },
      tray: { n: [1000, 9999], sizes: [12, 30], steps: [1, 10, 100] },
      tag: { k: [12, 48], unit: [25, 250] },
      clock: { modes: ['end', 'start', 'duration'], unit: 1, maxDur: 600, start: [5 * 60, 21 * 60], steps: [60, 10, 1], minutesOnly: true },
      bakery: { modes: ['mixed', 'improper', 'sub', 'add'], families: [[2, 4, 8], [3, 6, 12]] },
      scale: { places: 3, portions: [50, 125, 250, 500, 1000], maxTarget: 3000 },
      angle: { modes: ['build', 'build', 'kind'], unit: 1, max: 359, kinds: ['acute', 'obtuse', 'reflex'], steps: [10, 1] },
      floor: { modes: ['area-perim', 'square'], maxSide: 15 },
      chart: { n: 4, scales: [10, 20, 50], maxVal: 400, read: true, twoWay: true },
    },
  };
  // English-speaking customers only use quantities the player can read as words.
  C.englishMaxQty = 12;
})(typeof window !== 'undefined' ? window : globalThis);
