// Thai Basic Education Core Curriculum B.E. 2551, Science indicators revised B.E. 2560, Prathom 4.
// Indicator codes and wording, plus the chapter list of the IPST (สสวท.) Prathom 4 science books.
// This file is data only. verified: false means no teacher has compared the game with the printed pages yet.
(function (root) {
  const KK = (root.KK = root.KK || {});
  KK.curriculum = KK.curriculum || {};
  KK.curriculum['th-p4-science'] = {
    source: 'ตัวชี้วัดและสาระการเรียนรู้แกนกลาง กลุ่มสาระการเรียนรู้วิทยาศาสตร์ (ฉบับปรับปรุง พ.ศ. 2560) ตามหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551',
    grade: 'ป.4',
    verified: false,
    // Titles from proj14.ipst.ac.th/p4/p4-sci-book1/ and .../p4-sci-book2/ (checked 2026-12-23).
    // Keys are ours: b<book>-<unit>.<chapter>.<running number in the chapter>.
    textbook: {
      publisher: 'สสวท.',
      lessons: {
        'b1-1.1.1': 'การสืบเสาะหาความรู้ทางวิทยาศาสตร์ · ถั่วเต้นระบำได้อย่างไร', 'b1-1.1.2': 'การวัดทำได้อย่างไร', 'b1-1.1.3': 'การใช้จำนวนทำได้อย่างไร', 'b1-1.1.4': 'การทดลองทำได้อย่างไร',
        'b1-2.1.1': 'เราจำแนกสิ่งมีชีวิตได้อย่างไร', 'b1-2.1.2': 'เราจำแนกสัตว์ได้อย่างไร', 'b1-2.1.3': 'เราจำแนกสัตว์มีกระดูกสันหลังได้อย่างไร', 'b1-2.1.4': 'เราจำแนกพืชได้อย่างไร',
        'b1-2.2.1': 'รากและลำต้นของพืชทำหน้าที่อะไร', 'b1-2.2.2': 'ใบของพืชทำหน้าที่อะไร', 'b1-2.2.3': 'ดอกของพืชทำหน้าที่อะไร',
        'b1-3.1.1': 'วัตถุเคลื่อนที่อย่างไรเมื่อถูกปล่อยจากมือ', 'b1-3.1.2': 'มวลและน้ำหนักสัมพันธ์กันอย่างไร', 'b1-3.1.3': 'มวลมีผลต่อการเปลี่ยนแปลงการเคลื่อนที่ของวัตถุอย่างไร',
        'b1-3.2.1': 'ลักษณะการมองเห็นต่างกันอย่างไรเมื่อมีวัตถุมากั้นแสง',
        'b2-4.1.1': 'วัสดุแต่ละชนิดมีความแข็งเป็นอย่างไร', 'b2-4.1.2': 'วัสดุแต่ละชนิดมีสภาพยืดหยุ่นเป็นอย่างไร', 'b2-4.1.3': 'วัสดุแต่ละชนิดมีการนำความร้อนเป็นอย่างไร', 'b2-4.1.4': 'วัสดุแต่ละชนิดมีการนำไฟฟ้าเป็นอย่างไร',
        'b2-4.2.1': 'ของแข็ง: มวล ที่อยู่ รูปร่าง และปริมาตร', 'b2-4.2.2': 'ของเหลว: มวล ที่อยู่ ปริมาตร รูปร่าง และระดับผิวหน้า', 'b2-4.2.3': 'แก๊ส: มวล ที่อยู่ ปริมาตร และรูปร่าง',
        'b2-5.1.1': 'ดวงจันทร์มีการขึ้นและตกหรือไม่ อย่างไร', 'b2-5.1.2': 'ในแต่ละวันมองเห็นดวงจันทร์มีรูปร่างอย่างไร',
        'b2-5.2.1': 'ระบบสุริยะมีลักษณะอย่างไร',
      },
    },
    indicators: {
      'ว1.2-ป4/1': { th: 'บรรยายหน้าที่ของราก ลำต้น ใบ และดอกของพืชดอก โดยใช้ข้อมูลที่รวบรวมได้', en: 'Describe what roots, stems, leaves and flowers do' },
      'ว1.3-ป4/1': { th: 'จำแนกสิ่งมีชีวิตโดยใช้ความเหมือนและความแตกต่างของลักษณะ ออกเป็นกลุ่มพืช กลุ่มสัตว์ และกลุ่มที่ไม่ใช่พืชและสัตว์', en: 'Group living things into plants, animals, and neither plants nor animals' },
      'ว1.3-ป4/2': { th: 'จำแนกพืชออกเป็นพืชดอกและพืชไม่มีดอก โดยใช้การมีดอกเป็นเกณฑ์', en: 'Group plants into flowering and non-flowering plants' },
      'ว1.3-ป4/3': { th: 'จำแนกสัตว์ออกเป็นสัตว์มีกระดูกสันหลังและสัตว์ไม่มีกระดูกสันหลัง โดยใช้การมีกระดูกสันหลังเป็นเกณฑ์', en: 'Group animals by whether they have a backbone' },
      'ว1.3-ป4/4': { th: 'บรรยายลักษณะเฉพาะที่สังเกตได้ของปลา สัตว์สะเทินน้ำสะเทินบก สัตว์เลื้อยคลาน นก และสัตว์เลี้ยงลูกด้วยน้ำนม และยกตัวอย่างสิ่งมีชีวิตในแต่ละกลุ่ม', en: 'Describe the five groups of vertebrates and give examples' },
      'ว2.1-ป4/1': { th: 'เปรียบเทียบความแข็ง สภาพยืดหยุ่น การนำความร้อน และการนำไฟฟ้าของวัสดุจากการทดลอง และระบุการนำไปใช้ในชีวิตประจำวัน', en: 'Compare hardness, elasticity, heat and electrical conduction of materials, and how they are used' },
      'ว2.1-ป4/2': { th: 'แลกเปลี่ยนความคิดกับผู้อื่นโดยการอภิปรายเกี่ยวกับสมบัติทางกายภาพของวัสดุอย่างมีเหตุผลจากการทดลอง (เกมนี้ฝึกเฉพาะการให้เหตุผลจากผลการทดลอง การอภิปรายให้ทำในห้องเรียน)', en: 'Discuss properties of materials with others, with reasons from experiments (the game practises only the reasoning)' },
      'ว2.1-ป4/3': { th: 'เปรียบเทียบสมบัติของสสารทั้ง 3 สถานะ จากมวล การต้องการที่อยู่ รูปร่าง และปริมาตร', en: 'Compare solids, liquids and gases by mass, space, shape and volume' },
      'ว2.1-ป4/4': { th: 'ใช้เครื่องมือเพื่อวัดมวลและปริมาตรของสสารทั้ง 3 สถานะ', en: 'Use tools to measure mass and volume' },
      'ว2.2-ป4/1': { th: 'ระบุผลของแรงโน้มถ่วงที่มีต่อวัตถุจากหลักฐานเชิงประจักษ์', en: "Tell what the Earth's gravity does to objects" },
      'ว2.2-ป4/2': { th: 'ใช้เครื่องชั่งสปริงในการวัดน้ำหนักของวัตถุ', en: 'Use a spring scale to measure weight' },
      'ว2.2-ป4/3': { th: 'บรรยายมวลของวัตถุที่มีผลต่อการเปลี่ยนแปลงการเคลื่อนที่ของวัตถุจากหลักฐานเชิงประจักษ์', en: 'Describe how mass affects changes in motion' },
      'ว2.3-ป4/1': { th: 'จำแนกวัตถุเป็นตัวกลางโปร่งใส ตัวกลางโปร่งแสง และวัตถุทึบแสง จากลักษณะการมองเห็นสิ่งต่าง ๆ ผ่านวัตถุนั้น', en: 'Group objects as transparent, translucent or opaque' },
      'ว3.1-ป4/1': { th: 'อธิบายแบบรูปเส้นทางการขึ้นและตกของดวงจันทร์ โดยใช้หลักฐานเชิงประจักษ์', en: 'Explain the pattern of moonrise and moonset' },
      'ว3.1-ป4/2': { th: 'สร้างแบบจำลองที่อธิบายแบบรูปการเปลี่ยนแปลงรูปร่างปรากฏของดวงจันทร์ และพยากรณ์รูปร่างปรากฏของดวงจันทร์', en: "Model and predict the Moon's changing shape" },
      'ว3.1-ป4/3': { th: 'สร้างแบบจำลองแสดงองค์ประกอบของระบบสุริยะ และอธิบายเปรียบเทียบคาบการโคจรของดาวเคราะห์ต่าง ๆ จากแบบจำลอง', en: "Model the solar system and compare the planets' orbital periods" },
    },
    // Guard rails the content must respect. Tests read these.
    limits: {
      maxDecimals: 1,        // readings use at most one decimal place
      maxNumber: 100000,     // numbers over 100,000 are a maths topic, not needed here
      newtonsPer100g: 1,     // the game rounds 0.98 N to 1 N and says "about"
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
