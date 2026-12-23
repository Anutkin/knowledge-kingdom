// Stations, lessons (units) and village areas (difficulty) for English Village. Data only.
// `textbook` = DLTV unit-lesson numbers, listed in curriculum/th-p4-english.js.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).englishVillage = root.KK.content.englishVillage || {});
  C.stations = {
    talk:     { emoji: '💬', indicators: ['ต1.2-ป4/1', 'ต1.2-ป4/3', 'ต1.2-ป4/4', 'ต2.2-ป4/1'], textbook: ['u1-01', 'u1-06', 'u1-10', 'u2-05', 'u3-01', 'u3-08', 'u4-07', 'u4-08', 'u5-13'] },
    spell:    { emoji: '🪧', indicators: ['ต1.1-ป4/2'], textbook: ['u1-11', 'u2-03', 'u3-07', 'u4-04', 'u5-07', 'u6-01'] },
    family:   { emoji: '🌳', indicators: ['ต1.1-ป4/4', 'ต1.3-ป4/2'], textbook: ['u1-04', 'u1-05'] },
    room:     { emoji: '🏫', indicators: ['ต1.1-ป4/1', 'ต1.3-ป4/2'], textbook: ['u2-03'] },
    walk:     { emoji: '🗺️', indicators: ['ต1.1-ป4/1'], textbook: ['u2-11', 'u2-12', 'u2-13'] },
    day:      { emoji: '⏰', indicators: ['ต1.1-ป4/4'], textbook: ['u2-08'] },
    cafe:     { emoji: '🍽️', indicators: ['ต1.1-ป4/1', 'ต1.1-ป4/3'], textbook: ['u3-07', 'u3-10'] },
    clinic:   { emoji: '🏥', indicators: ['ต1.1-ป4/1', 'ต1.1-ป4/3'], textbook: ['u3-03', 'u3-05'] },
    club:     { emoji: '🎨', indicators: ['ต1.1-ป4/4', 'ต1.3-ป4/2'], textbook: ['u4-01', 'u4-02', 'u4-04'] },
    dress:    { emoji: '👕', indicators: ['ต1.1-ป4/3'], textbook: ['u5-01', 'u5-02', 'u5-03'] },
    zoo:      { emoji: '🦁', indicators: ['ต1.1-ป4/1', 'ต3.1-ป4/1'], textbook: ['u5-07', 'u5-08', 'u5-09', 'u5-10'] },
    festival: { emoji: '🎉', indicators: ['ต1.1-ป4/3', 'ต2.1-ป4/2'], textbook: ['u6-01', 'u6-02', 'u6-03', 'u6-04', 'u6-05', 'u6-06', 'u6-07', 'u6-08', 'u6-09', 'u6-11', 'u6-12'] },
    story:    { emoji: '📖', indicators: ['ต1.1-ป4/4', 'ต2.1-ป4/2'], textbook: ['u1-09', 'u1-12', 'u2-03', 'u2-06', 'u3-05', 'u3-09', 'u4-04', 'u4-06', 'u5-10', 'u5-14', 'u6-03', 'u6-04', 'u6-05'] },
    craft:    { emoji: '🧺', indicators: ['ต1.1-ป4/3', 'ต1.1-ป4/4'], textbook: ['u5-04'] },
    herb:     { emoji: '🌿', indicators: ['ต1.1-ป4/1', 'ต3.1-ป4/1'], textbook: ['u5-05', 'u5-06'] },
    recycle:  { emoji: '♻️', indicators: ['ต1.1-ป4/1', 'ต3.1-ป4/1'], textbook: ['u5-12', 'u5-13'] },
  };
  // Lessons a student or teacher can pick in the hub, in course order. `null` = a mixed day.
  C.topics = [
    { id: 'mixed', stations: null },
    { id: 'u1', stations: ['family', 'talk', 'spell', 'story', 'family', 'talk'] },
    { id: 'u2', stations: ['room', 'walk', 'day', 'talk', 'spell', 'story'] },
    { id: 'u3', stations: ['cafe', 'clinic', 'talk', 'story', 'spell', 'clinic'] },
    { id: 'u4', stations: ['club', 'talk', 'spell', 'story', 'club', 'talk'] },
    { id: 'u5', stations: ['dress', 'zoo', 'talk', 'story', 'spell', 'dress'] },
    { id: 'u5b', stations: ['craft', 'herb', 'recycle', 'talk', 'spell', 'story'] }, // second half of DLTV unit 5
    { id: 'u6', stations: ['festival', 'talk', 'festival', 'story', 'spell', 'festival'] },
    { id: 'stories', stations: ['story'], tasks: 4 },
  ];
  C.topicTasks = 6;        // jobs in a one-unit day (a lesson can set its own number with `tasks`)
  C.passShare = 0.55;      // share of all stars needed to pass a day
  // live = Thai labels under the pictures. listen = share of jobs where the English text is spoken
  // and hidden (it is always shown when the device has no English voice).
  C.branches = {
    1: {
      emoji: '🏡', unlockLevel: 1, live: true, mix: 7, listen: 0,
      talk: { extra: 0 }, spell: { len: [3, 5], extra: 0 },
      family: { slots: ['father', 'mother', 'brother', 'sister'], hard: 0 },
      room: { slots: ['deskOn', 'deskUnder', 'chairOn', 'chairUnder', 'boxIn'], things: 3 },
      walk: { cols: 4, rows: 3, modes: ['go', 'follow'], turns: 1 },
      day: { n: 3, spare: 0, minutes: [0], third: false, ampm: false },
      cafe: { kinds: 2, max: 3, menu: 6, twist: null },
      clinic: { symptoms: 1, yes: 1, no: 1, advice: 4 },
      club: { n: 3, spare: 1, style: 'likes' },
      dress: { n: 2, split: false },
      zoo: { conds: 1, animals: 6 },
      festival: { modes: ['birthday', 'day'], items: 2, offer: 6, ordinal: false, clues: 0 },
      story: { extra: 0 }, craft: { n: 3, style: 'plain' }, herb: { need: 2, clues: 0, not: false, offer: 6 }, recycle: { modes: ['bins'], bins: 2, n: 3 },
    },
    2: {
      emoji: '🏘️', unlockLevel: 3, live: false, mix: 8, listen: 0.25,
      talk: { extra: 0 }, spell: { len: [6, 7], extra: 1 },
      family: { slots: ['grandfather', 'grandmother', 'father', 'mother', 'brother', 'sister'], hard: 0.4 },
      room: { slots: ['deskOn', 'deskUnder', 'chairOn', 'chairUnder', 'boxIn', 'boxFront', 'boxNext'], things: 4 },
      walk: { cols: 4, rows: 4, modes: ['follow', 'between'], turns: 2 },
      day: { n: 4, spare: 1, minutes: [0, 30], third: false, ampm: false },
      cafe: { kinds: 3, max: 4, menu: 8, twist: 'no' },
      clinic: { symptoms: 2, yes: 2, no: 1, advice: 5 },
      club: { n: 4, spare: 0, style: 'contrast' },
      dress: { n: 3, split: false },
      zoo: { conds: 2, animals: 8 },
      festival: { modes: ['birthday', 'day'], items: 3, offer: 8, ordinal: true, clues: 0 },
      story: { extra: 0 }, craft: { n: 4, style: 'made' }, herb: { need: 3, clues: 0, not: true, offer: 8 }, recycle: { modes: ['bins', 'three'], bins: 3, n: 5 },
    },
    3: {
      emoji: '⛵', unlockLevel: 5, live: false, mix: 8, listen: 0.5,
      talk: { extra: 1 }, spell: { len: [7, 11], extra: 2 },
      family: { slots: ['grandfather', 'grandmother', 'father', 'mother', 'aunt', 'brother', 'sister'], hard: 0.8 },
      room: { slots: ['deskOn', 'deskUnder', 'chairOn', 'chairUnder', 'boxIn', 'boxFront', 'boxNext', 'boxBehind', 'between'], things: 5 },
      walk: { cols: 4, rows: 4, modes: ['follow', 'follow', 'between'], turns: 3 },
      day: { n: 5, spare: 1, minutes: [0, 15, 30, 45], third: true, ampm: true },
      cafe: { kinds: 3, max: 6, menu: 10, twist: 'change' },
      clinic: { symptoms: 2, yes: 2, no: 2, advice: 6 },
      club: { n: 5, spare: 0, style: 'deduce' },
      dress: { n: 4, split: true },
      zoo: { conds: 2, animals: 10 },
      festival: { modes: ['birthday', 'day', 'day'], items: 3, offer: 9, ordinal: true, clues: 1 },
      story: { extra: 1 }, craft: { n: 5, style: 'not' }, herb: { need: 4, clues: 1, not: true, offer: 10 }, recycle: { modes: ['rule', 'three'], bins: 4, n: 6 },
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
