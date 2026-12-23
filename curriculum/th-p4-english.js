// Thai Basic Education Core Curriculum B.E. 2551, Foreign Languages (English), Prathom 4.
// Indicator codes and wording, plus the lesson list of the national distance-learning course (DLTV).
// This file is data only. verified: false means no school textbook has been checked yet.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.curriculum = KK.curriculum || {};
  KK.curriculum['th-p4-english'] = {
    source: 'หลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 กลุ่มสาระการเรียนรู้ภาษาต่างประเทศ (ภาษาอังกฤษ)',
    grade: 'ป.4',
    verified: false,
    // DLTV course อ14101, school year 2567, lesson titles from dltv.ac.th (checked 2026-12-23; worksheets read for u5-04, u5-05, u5-12, u6-03 and u6-04).
    textbook: {
      publisher: 'DLTV (อ14101)',
      books: { u1: 'Me and My Family', u2: 'School Life', u3: 'Healthy Living', u4: 'Recreation and Free Time', u5: 'Around Me', u6: 'Festivals & Celebrations' },
      lessons: {
        'u1-01': 'Let Me Introduce Myself', 'u1-04': 'He Is My Father', 'u1-05': 'Family Members', 'u1-06': 'Things You Should Know About Me', 'u1-09': 'I Clean My Room', 'u1-10': 'Things I Always Do at Home', 'u1-11': 'Jobs', 'u1-12': 'Goldilocks and the Three Bears',
        'u2-03': 'Things In My Classroom', 'u2-05': 'Class Rules', 'u2-06': "Let's Go Camping!", 'u2-08': 'My Day at School', 'u2-11': 'Where Is the Art Room?', 'u2-12': 'How Can I Get to the English Room?', 'u2-13': 'Around My School',
        'u3-01': 'Knowing Your Feeling', 'u3-03': 'Giving Advice', 'u3-05': 'Health Problems', 'u3-07': 'Healthy Food', 'u3-08': 'What Did You Have for Dinner?', 'u3-09': "Let's Go Shopping!", 'u3-10': 'At The Restaurant',
        'u4-01': 'Free Time Activities', 'u4-02': 'Fun Activities', 'u4-04': 'Exciting Sports', 'u4-06': "Let's Go to an Amusement Park", 'u4-07': "What's on TV", 'u4-08': 'Going on Vacation',
        'u5-01': 'Weather & Seasons', 'u5-02': 'Weather Forecast', 'u5-03': 'Clothing', 'u5-04': 'Handicrafts', 'u5-05': 'Herbs (1)', 'u5-06': 'Herbs (2)', 'u5-07': 'Animals', 'u5-08': "Animal's Body Parts", 'u5-09': 'Animals and Their Food', 'u5-10': 'Animals and Their Abilities', 'u5-12': 'Reduce/Reuse/Recycle', 'u5-13': 'Energy & Environment', 'u5-14': "Let's Stop Pollution!",
        'u6-01': 'Birthday', 'u6-02': "New Year's Day", 'u6-03': 'Visakha Bucha Day', 'u6-04': 'Our King', 'u6-05': "Children's Day", 'u6-06': 'Easter Day', 'u6-07': 'Loy Krathong Festival', 'u6-08': 'Songkran Festival', 'u6-09': 'Christmas Day', 'u6-11': "Valentine's Day", 'u6-12': 'Halloween',
      },
    },
    indicators: {
      'ต1.1-ป4/1': { th: 'ปฏิบัติตามคำสั่ง คำขอร้อง และคำแนะนำ (instructions) ง่าย ๆ ที่ฟังหรืออ่าน', en: 'Follow simple commands, requests and instructions heard or read' },
      'ต1.1-ป4/2': { th: 'อ่านออกเสียงคำ สะกดคำ อ่านกลุ่มคำ ประโยค ข้อความง่าย ๆ และบทพูดเข้าจังหวะ (เกมนี้ฝึกเฉพาะการสะกดคำ)', en: 'Read aloud and spell words, phrases and sentences (the game practises spelling only)' },
      'ต1.1-ป4/3': { th: 'เลือก/ระบุภาพ หรือสัญลักษณ์ หรือเครื่องหมายตรงตามความหมายของประโยคและข้อความสั้น ๆ ที่ฟังหรืออ่าน', en: 'Match pictures and signs to sentences and short texts heard or read' },
      'ต1.1-ป4/4': { th: 'ตอบคำถามจากการฟังและอ่านประโยค บทสนทนา และนิทานง่าย ๆ', en: 'Answer questions about sentences, dialogues and simple stories' },
      'ต1.2-ป4/1': { th: 'พูด/เขียนโต้ตอบในการสื่อสารระหว่างบุคคล', en: 'Take part in simple spoken or written exchanges' },
      'ต1.2-ป4/3': { th: 'พูด/เขียนแสดงความต้องการของตนเอง และขอความช่วยเหลือในสถานการณ์ง่าย ๆ', en: 'Say what you need and ask for help in simple situations' },
      'ต1.2-ป4/4': { th: 'พูด/เขียนเพื่อขอและให้ข้อมูลเกี่ยวกับตนเอง เพื่อน และครอบครัว', en: 'Ask for and give information about yourself, friends and family' },
      'ต1.3-ป4/2': { th: 'พูด/วาดภาพแสดงความสัมพันธ์ของสิ่งต่าง ๆ ใกล้ตัวตามที่ฟังหรืออ่าน', en: 'Show how familiar things relate to each other from what is heard or read' },
      'ต2.1-ป4/2': { th: 'ตอบคำถามเกี่ยวกับเทศกาล วันสำคัญ งานฉลอง และชีวิตความเป็นอยู่ง่าย ๆ ของเจ้าของภาษา', en: 'Answer questions about festivals, special days and daily life' },
      'ต2.2-ป4/1': { th: 'บอกความแตกต่างของเสียงตัวอักษร คำ กลุ่มคำ ประโยค และข้อความของภาษาต่างประเทศและภาษาไทย', en: 'Tell how English and Thai sounds, words and sentences differ' },
      'ต3.1-ป4/1': { th: 'ค้นคว้า รวบรวมคำศัพท์ที่เกี่ยวข้องกับกลุ่มสาระการเรียนรู้อื่น และนำเสนอด้วยการพูด/การเขียน', en: 'Collect and use vocabulary from other subjects' },
    },
    // Guard rails the content must respect. Tests read these.
    limits: {
      maxVocabulary: 700,       // the curriculum expects about 550-700 words by the end of Prathom 4
      maxSentenceWords: 18,     // our own limit, so every sentence stays short enough to read in one go
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
