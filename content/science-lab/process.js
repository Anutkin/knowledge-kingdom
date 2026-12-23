// Chapter 1, learning like a scientist: measuring, fair tests, observing and inferring. Data only.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).scienceLab = root.KK.content.scienceLab || {});
  const L = (th, en) => ({ th, en });
  // Scales are whole numbers; `div` turns them into the shown value (ruler 125 -> 12.5 cm). units = smallest step by area.
  C.tools = {
    ruler:       { emoji: '📏', th: 'ไม้บรรทัด', en: 'Ruler', unit: L('ซม.', 'cm'), draw: 'ruler', max: 150, major: 10, div: 10, units: [10, 5, 5] },
    balance:     { emoji: '⚖️', th: 'เครื่องชั่ง', en: 'Kitchen scale', unit: L('กรัม', 'g'), draw: 'dial', max: 1000, major: 100, div: 1, units: [100, 50, 20] },
    cylinder:    { emoji: '🧪', th: 'กระบอกตวง', en: 'Measuring cylinder', unit: L('มล.', 'mL'), draw: 'column', max: 100, major: 10, div: 1, units: [10, 5, 2] },
    thermometer: { emoji: '🌡️', th: 'เทอร์มอมิเตอร์', en: 'Thermometer', unit: L('°C', '°C'), draw: 'column', max: 100, major: 10, div: 1, units: [10, 5, 2] },
    stopwatch:   { emoji: '⏱️', th: 'นาฬิกาจับเวลา', en: 'Stopwatch', unit: L('วินาที', 's'), draw: 'dial', max: 60, major: 5, div: 1, units: [5, 1, 1] },
  };
  // lo and hi use the tool's own whole-number scale.
  C.measures = [
    { tool: 'ruler', emoji: '✏️', lo: 50, hi: 120, th: 'ดินสอแท่งนี้ยาวเท่าไร', en: 'How long is this pencil?' },
    { tool: 'ruler', emoji: '🍃', lo: 40, hi: 110, th: 'ใบไม้ใบนี้ยาวเท่าไร', en: 'How long is this leaf?' },
    { tool: 'ruler', emoji: '🔑', lo: 40, hi: 80, th: 'กุญแจดอกนี้ยาวเท่าไร', en: 'How long is this key?' },
    { tool: 'balance', emoji: '🪨', lo: 200, hi: 900, th: 'ก้อนหินก้อนนี้มีมวลเท่าไร', en: 'What is the mass of this stone?' },
    { tool: 'balance', emoji: '📕', lo: 200, hi: 700, th: 'หนังสือเล่มนี้มีมวลเท่าไร', en: 'What is the mass of this book?' },
    { tool: 'balance', emoji: '🥭', lo: 200, hi: 500, th: 'มะม่วงผลนี้มีมวลเท่าไร', en: 'What is the mass of this mango?' },
    { tool: 'cylinder', emoji: '🥛', lo: 20, hi: 90, th: 'นมในแก้วนี้มีปริมาตรเท่าไร', en: 'What is the volume of the milk in this glass?' },
    { tool: 'cylinder', emoji: '🧃', lo: 20, hi: 90, th: 'น้ำผลไม้นี้มีปริมาตรเท่าไร', en: 'What is the volume of this juice?' },
    { tool: 'thermometer', emoji: '♨️', lo: 40, hi: 70, th: 'น้ำอุ่นนี้มีอุณหภูมิเท่าไร', en: 'What is the temperature of this warm water?' },
    { tool: 'thermometer', emoji: '🥤', lo: 6, hi: 20, th: 'น้ำเย็นแก้วนี้มีอุณหภูมิเท่าไร', en: 'What is the temperature of this cold water?' },
    { tool: 'stopwatch', emoji: '🚗', lo: 5, hi: 15, th: 'รถของเล่นไหลลงทางลาดใช้เวลาเท่าไร', en: 'How long does the toy car take to roll down the ramp?' },
    { tool: 'stopwatch', emoji: '🍬', lo: 20, hi: 55, th: 'น้ำตาลใช้เวลาละลายหมดเท่าไร', en: 'How long does the sugar take to dissolve?' },
  ];

  // A fair test: only `test` may differ between set A and set B. `result` = measured value for each option of `test`.
  // The first three variables are used in the first area; the fourth is added later. All numbers are realistic examples.
  const v = (id, emoji, th, en, options) => ({ id, emoji, th, en, options });
  const o = (th, en) => ({ th, en });
  C.experiments = [
    { id: 'water', emoji: '🌱', test: 'water', th: 'การให้น้ำมีผลต่อความสูงของต้นถั่วหรือไม่', en: 'Does watering affect how tall a bean plant grows?',
      vars: [v('water', '💧', 'การให้น้ำ', 'Watering', [o('ทุกวัน', 'every day'), o('ไม่ให้น้ำ', 'none')]), v('soil', '🟤', 'ชนิดของดิน', 'Soil', [o('ดินร่วน', 'loam'), o('ดินทราย', 'sandy soil')]), v('pot', '🪴', 'ขนาดกระถาง', 'Pot size', [o('เล็ก', 'small'), o('ใหญ่', 'large')]), v('seed', '🫘', 'ชนิดของเมล็ด', 'Seed', [o('ถั่วเขียว', 'mung bean'), o('ถั่วแดง', 'red bean')])],
      measure: o('ความสูงของต้นถั่ว', 'height of the plant'), unit: o('ซม.', 'cm'), result: [15, 4], not: [o('สีของกระถาง', 'colour of the pot'), o('ชื่อคนปลูก', "gardener's name")],
      more: o('ต้นถั่วสูงกว่า', 'the plant is taller') },
    { id: 'potcolour', emoji: '🪴', test: 'colour', th: 'สีของกระถางมีผลต่อความสูงของต้นถั่วหรือไม่', en: 'Does the colour of the pot affect how tall a bean plant grows?',
      vars: [v('colour', '🎨', 'สีของกระถาง', 'Pot colour', [o('สีแดง', 'red'), o('สีน้ำเงิน', 'blue')]), v('water', '💧', 'ปริมาณน้ำ', 'Water', [o('วันละ 50 มล.', '50 mL a day'), o('วันละ 100 มล.', '100 mL a day')]), v('light', '☀️', 'ที่วาง', 'Place', [o('กลางแดด', 'in the sun'), o('ในร่ม', 'in the shade')]), v('soil', '🟤', 'ชนิดของดิน', 'Soil', [o('ดินร่วน', 'loam'), o('ดินทราย', 'sandy soil')])],
      measure: o('ความสูงของต้นถั่ว', 'height of the plant'), unit: o('ซม.', 'cm'), result: [12, 12], not: [o('จำนวนกระถางในร้าน', 'number of pots in the shop'), o('ราคากระถาง', 'price of the pot')],
      more: o('ต้นถั่วสูงกว่า', 'the plant is taller') },
    { id: 'ice', emoji: '🧊', test: 'place', th: 'ที่วางมีผลต่อเวลาที่น้ำแข็งละลายหมดหรือไม่', en: 'Does the place affect how long ice takes to melt?',
      vars: [v('place', '☀️', 'ที่วาง', 'Place', [o('กลางแดด', 'in the sun'), o('ในร่ม', 'in the shade')]), v('size', '🧊', 'ขนาดน้ำแข็ง', 'Ice size', [o('ก้อนเล็ก', 'small'), o('ก้อนใหญ่', 'large')]), v('dish', '🍽️', 'ภาชนะ', 'Dish', [o('จานพลาสติก', 'plastic'), o('จานโลหะ', 'metal')]), v('count', '🔢', 'จำนวนก้อน', 'Number of cubes', [o('1 ก้อน', '1'), o('3 ก้อน', '3')])],
      measure: o('เวลาที่น้ำแข็งละลายหมด', 'time for the ice to melt'), unit: o('นาที', 'min'), result: [9, 25], not: [o('สีของจาน', 'colour of the dish'), o('ราคาน้ำแข็ง', 'price of the ice')],
      more: o('น้ำแข็งใช้เวลาละลายนานกว่า', 'the ice takes longer to melt') },
    { id: 'sugar', emoji: '🍬', test: 'heat', th: 'อุณหภูมิของน้ำมีผลต่อเวลาที่น้ำตาลละลายหรือไม่', en: 'Does water temperature affect how long sugar takes to dissolve?',
      vars: [v('heat', '🌡️', 'อุณหภูมิของน้ำ', 'Water temperature', [o('น้ำร้อน', 'hot'), o('น้ำเย็น', 'cold')]), v('amount', '💧', 'ปริมาณน้ำ', 'Amount of water', [o('100 มล.', '100 mL'), o('200 มล.', '200 mL')]), v('sugar', '🥄', 'น้ำตาล', 'Sugar', [o('1 ช้อน', '1 spoon'), o('3 ช้อน', '3 spoons')]), v('stir', '🌀', 'การคน', 'Stirring', [o('คน', 'stirred'), o('ไม่คน', 'not stirred')])],
      measure: o('เวลาที่น้ำตาลละลายหมด', 'time for the sugar to dissolve'), unit: o('วินาที', 's'), result: [20, 90], not: [o('รสชาติของน้ำ', 'taste of the water'), o('สีของช้อน', 'colour of the spoon')],
      more: o('น้ำตาลใช้เวลาละลายนานกว่า', 'the sugar takes longer to dissolve') },
    { id: 'trolley', emoji: '🚗', test: 'mass', th: 'มวลของรถมีผลต่อระยะทางที่รถไปได้หรือไม่ เมื่อผลักด้วยแรงเท่ากัน', en: 'Does the mass of a toy cart affect how far it goes after the same push?',
      vars: [v('mass', '⚖️', 'มวลของรถ', 'Mass of the cart', [o('200 กรัม', '200 g'), o('800 กรัม', '800 g')]), v('push', '👉', 'แรงที่ผลัก', 'Push', [o('ผลักเบา', 'gentle'), o('ผลักแรง', 'strong')]), v('floor', '🟫', 'พื้น', 'Floor', [o('พื้นเรียบ', 'smooth'), o('พรม', 'carpet')]), v('wheel', '⚙️', 'ล้อ', 'Wheels', [o('ล้อเล็ก', 'small'), o('ล้อใหญ่', 'large')])],
      measure: o('ระยะทางที่รถไปได้', 'distance the cart goes'), unit: o('ซม.', 'cm'), result: [90, 25], not: [o('สีของรถ', 'colour of the cart'), o('ชื่อของรถ', 'name of the cart')],
      more: o('รถไปได้ไกลกว่า', 'the cart goes further') },
    { id: 'bounce', emoji: '🏀', test: 'floor', th: 'ชนิดของพื้นมีผลต่อความสูงที่ลูกบอลกระดอนหรือไม่', en: 'Does the floor affect how high a ball bounces?',
      vars: [v('floor', '🟫', 'ชนิดของพื้น', 'Kind of floor', [o('พื้นปูน', 'concrete'), o('พรม', 'carpet')]), v('height', '📏', 'ความสูงที่ปล่อย', 'Drop height', [o('50 ซม.', '50 cm'), o('100 ซม.', '100 cm')]), v('ball', '🎾', 'ลูกบอล', 'Ball', [o('ลูกเทนนิส', 'tennis ball'), o('ลูกปิงปอง', 'ping-pong ball')]), v('how', '✋', 'วิธีปล่อย', 'Release', [o('ปล่อยมือ', 'let go'), o('ขว้างลง', 'thrown down')])],
      measure: o('ความสูงที่ลูกบอลกระดอน', 'height of the bounce'), unit: o('ซม.', 'cm'), result: [55, 30], not: [o('อายุของคนปล่อย', 'age of the person'), o('ราคาของลูกบอล', 'price of the ball')],
      more: o('ลูกบอลกระดอนสูงกว่า', 'the ball bounces higher') },
    { id: 'ballcolour', emoji: '🔴', test: 'colour', th: 'สีของลูกบอลมีผลต่อความสูงที่กระดอนหรือไม่', en: 'Does the colour of a ball affect how high it bounces?',
      vars: [v('colour', '🎨', 'สีของลูกบอล', 'Ball colour', [o('สีแดง', 'red'), o('สีน้ำเงิน', 'blue')]), v('height', '📏', 'ความสูงที่ปล่อย', 'Drop height', [o('50 ซม.', '50 cm'), o('100 ซม.', '100 cm')]), v('floor', '🟫', 'พื้น', 'Floor', [o('พื้นปูน', 'concrete'), o('พรม', 'carpet')]), v('size', '⚽', 'ขนาดลูกบอล', 'Ball size', [o('เล็ก', 'small'), o('ใหญ่', 'large')])],
      measure: o('ความสูงที่ลูกบอลกระดอน', 'height of the bounce'), unit: o('ซม.', 'cm'), result: [40, 40], not: [o('จำนวนคนดู', 'number of people watching'), o('ราคาของลูกบอล', 'price of the ball')],
      more: o('ลูกบอลกระดอนสูงกว่า', 'the ball bounces higher') },
    { id: 'cup', emoji: '☕', test: 'cup', th: 'วัสดุของแก้วมีผลต่ออุณหภูมิของน้ำร้อนหรือไม่ เมื่อเวลาผ่านไป 10 นาที', en: 'Does the cup material affect the temperature of hot water after 10 minutes?',
      vars: [v('cup', '☕', 'วัสดุของแก้ว', 'Cup material', [o('แก้วโลหะ', 'metal'), o('แก้วโฟม', 'foam')]), v('amount', '💧', 'ปริมาณน้ำ', 'Amount of water', [o('100 มล.', '100 mL'), o('200 มล.', '200 mL')]), v('start', '🌡️', 'อุณหภูมิเริ่มต้น', 'Starting temperature', [o('70 °C', '70 °C'), o('80 °C', '80 °C')]), v('lid', '🎩', 'ฝาปิด', 'Lid', [o('มีฝา', 'lid on'), o('ไม่มีฝา', 'no lid')])],
      measure: o('อุณหภูมิของน้ำ', 'temperature of the water'), unit: o('°C', '°C'), result: [45, 60], not: [o('สีของน้ำ', 'colour of the water'), o('ราคาของแก้ว', 'price of the cup')],
      more: o('น้ำร้อนกว่า', 'the water is hotter') },
  ];

  C.noteBins = {
    observe: { emoji: '👀', th: 'สังเกต', en: 'Observation', about: L('ข้อมูลที่ได้จากประสาทสัมผัสหรือเครื่องมือ ไม่ใส่ความคิดเห็น', 'facts from the senses or a tool, no opinion') },
    infer:   { emoji: '💭', th: 'ลงความเห็น', en: 'Inference', about: L('อธิบายสิ่งที่สังเกตโดยเพิ่มความคิดหรือความรู้เดิม', 'explaining what you see with your own ideas') },
    predict: { emoji: '🔮', th: 'พยากรณ์', en: 'Prediction', about: L('คาดว่าจะเกิดอะไรต่อไปโดยใช้ข้อมูลที่มี', 'using data to say what will happen next') },
  };
  const n = (bin, th, en) => ({ bin, th, en });
  C.notes = {
    bean1: n('observe', 'เมล็ดถั่วลอยขึ้นและจมลงในน้ำโซดา', 'The beans rise and sink in the soda water'),
    bean2: n('observe', 'มีฟองเกาะอยู่ที่เมล็ดถั่ว', 'There are bubbles on the beans'),
    bean3: n('infer', 'เมล็ดถั่วลอยขึ้น คงเป็นเพราะฟองช่วยพยุง', 'The beans probably rise because the bubbles lift them'),
    bean4: n('predict', 'ถ้าฟองหมด เมล็ดถั่วน่าจะหยุดเต้นและจมลง', 'When the bubbles run out, the beans will stop and sink'),
    mango1: n('observe', 'มะม่วงผลนี้มีสีเหลือง', 'This mango is yellow'),
    mango2: n('infer', 'มะม่วงผลนี้คงสุกแล้ว เพราะมีสีเหลือง', 'This mango must be ripe because it is yellow'),
    mango3: n('observe', 'มะม่วงผลนี้มีมวล 300 กรัม', 'This mango has a mass of 300 g'),
    wet1: n('observe', 'พื้นสนามเปียก', 'The playground is wet'),
    wet2: n('infer', 'เมื่อคืนฝนคงตก เพราะพื้นสนามเปียก', 'It must have rained last night because the ground is wet'),
    leaf1: n('observe', 'ใบไม้มีรู 5 รู', 'The leaf has 5 holes'),
    leaf2: n('infer', 'ใบไม้มีรู คงถูกหนอนกิน', 'The leaf has holes, so a caterpillar must have eaten it'),
    dog1: n('observe', 'สุนัขเห่า 3 ครั้ง', 'The dog barked 3 times'),
    dog2: n('infer', 'สุนัขเห่า คงเพราะมีคนแปลกหน้ามา', 'The dog barked, so a stranger must be here'),
    water1: n('observe', 'น้ำในแก้วมีอุณหภูมิ 40 °C', 'The water in the glass is 40 °C'),
    plant1: n('observe', 'ต้นถั่วสูง 12 เซนติเมตร', 'The bean plant is 12 cm tall'),
    plant2: n('predict', 'ต้นถั่วสูงขึ้นวันละ 1 ซม. พรุ่งนี้น่าจะสูง 13 ซม.', 'The bean grows 1 cm a day, so tomorrow it will be 13 cm tall'),
    plant3: n('infer', 'ต้นถั่วใบเหี่ยว คงขาดน้ำ', 'The bean leaves droop, so it must lack water'),
    ice1: n('predict', 'น้ำแข็งละลายไปครึ่งก้อนใน 5 นาที อีก 5 นาทีน่าจะละลายหมด', 'Half the ice melted in 5 minutes, so it will all melt in 5 more'),
    ice2: n('observe', 'น้ำแข็งละลายหมดในเวลา 10 นาที', 'The ice melted in 10 minutes'),
    moon1: n('predict', 'คืนนี้ดวงจันทร์เกือบเต็มดวง อีก 2 คืนน่าจะเต็มดวง', 'The Moon is almost full, so it will be full in 2 nights'),
  };
})(typeof window !== 'undefined' ? window : globalThis);
