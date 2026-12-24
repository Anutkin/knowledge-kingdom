// Exam papers for Math Market. Data only; platform/exam.js builds the questions from the game's stations.
//   papers      mock exams: minutes on the timer and questions per chapter (topic ids from levels.js)
//   test        chapter tests: n questions, no timer (size = another number for one chapter)
//   levels      share of questions from each shop branch (1 = easiest)      passPercent, weakBelow  see the result page
//   only        a chapter may use one step or one level of a station        override  other settings of a station in exams
//   area        other settings of a whole branch in exams                   xpPerRight  XP per right answer
// Term 1 is IPST book 1 and term 2 is book 2.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathMarket = root.KK.content.mathMarket || {});
  C.exam = {
    curriculum: 'th-p4-math', // the grade shown on the paper
    papers: [
      { id: 'term1', minutes: 40, parts: { numbers: 7, muldiv: 8, time: 5 } },
      { id: 'term2', minutes: 40, parts: { fractions: 5, decimals: 4, angles: 4, rectangles: 4, data: 3 } },
      { id: 'year', minutes: 60, parts: { numbers: 5, muldiv: 6, time: 3, fractions: 4, decimals: 3, angles: 3, rectangles: 3, data: 3 } },
    ],
    test: { n: 10 },
    levels: { 1: 0.3, 2: 0.4, 3: 0.3 },
    passPercent: 50,
    weakBelow: 0.7,
    xpPerRight: 3,
    // The checkout has two steps: the total is multiplication, the change from a satang price is decimals.
    only: { muldiv: { checkout: { step: 'ring' } }, decimals: { checkout: { step: 'change', level: 3 } } },
  };
})(typeof window !== 'undefined' ? window : globalThis);
