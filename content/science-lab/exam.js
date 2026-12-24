// Exam papers for Science Lab. Data only; every field is explained in content/math-market/exam.js.
// Term 1 is IPST book 1 (chapters 1-5) and term 2 is book 2 (chapters 6-9).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  C.exam = {
    curriculum: 'th-p4-science', // the grade shown on the paper
    papers: [
      { id: 'term1', minutes: 40, parts: { s1: 5, s2: 4, s3: 4, s4: 4, s5: 3 } },
      { id: 'term2', minutes: 40, parts: { s6: 6, s7: 5, s8: 5, s9: 4 } },
      { id: 'year', minutes: 60, parts: { s1: 4, s2: 3, s3: 3, s4: 3, s5: 3, s6: 4, s7: 4, s8: 3, s9: 3 } },
    ],
    test: { n: 10 },
    levels: { 1: 0.3, 2: 0.4, 3: 0.3 },
    passPercent: 50,
    weakBelow: 0.7,
    xpPerRight: 3,
    // A machine that tests every card would answer the question, so an exam allows one test.
    override: { leaf: { tests: 1 }, light: { tests: 1 }, bench: { tests: 1 } },
  };
})(typeof window !== 'undefined' ? window : globalThis);
