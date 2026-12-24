// Exam papers for English Village. Data only; every field is explained in content/math-market/exam.js.
// Term 1 is units 1-3 and term 2 is units 4-6 of the DLTV course.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).englishVillage = root.KK.content.englishVillage || {});
  C.exam = {
    curriculum: 'th-p4-english', // the grade shown on the paper
    papers: [
      { id: 'term1', minutes: 40, parts: { u1: 6, u2: 7, u3: 7 } },
      { id: 'term2', minutes: 40, parts: { u4: 5, u5: 5, u5b: 5, u6: 5 } },
      { id: 'year', minutes: 60, parts: { u1: 4, u2: 5, u3: 5, u4: 4, u5: 4, u5b: 4, u6: 4 } },
    ],
    test: { n: 10, size: { stories: 6 } },
    levels: { 1: 0.3, 2: 0.4, 3: 0.3 },
    passPercent: 50,
    weakBelow: 0.7,
    xpPerRight: 3,
    area: { listen: 0.2 }, // about one listening question in five (the text is shown when the device has no English voice)
  };
})(typeof window !== 'undefined' ? window : globalThis);
