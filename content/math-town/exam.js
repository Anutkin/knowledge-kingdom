// Exam papers for Math Town. Data only; every field is explained in content/math-market/exam.js.
// Term 1 is IPST book 1 (chapters 1-3) and term 2 is book 2 (chapters 4-8).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathTown = root.KK.content.mathTown || {});
  C.exam = {
    curriculum: 'th-p5-math', // the grade shown on the paper
    papers: [
      { id: 'term1', minutes: 40, parts: { m1: 8, m2: 8, m3: 4 } },
      { id: 'term2', minutes: 40, parts: { m4: 4, m5: 4, m6: 4, m7: 4, m8: 4 } },
      { id: 'year', minutes: 60, parts: { m1: 6, m2: 6, m3: 3, m4: 3, m5: 3, m6: 3, m7: 3, m8: 3 } },
    ],
    test: { n: 10 },
    levels: { 1: 0.3, 2: 0.4, 3: 0.3 },
    passPercent: 50,
    weakBelow: 0.7,
    xpPerRight: 3,
  };
})(typeof window !== 'undefined' ? window : globalThis);
