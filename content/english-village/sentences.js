// Sentences for English Village. Data plus tiny sentence builders; no game logic.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).englishVillage = root.KK.content.englishVillage || {});
  // Reception desk: a visitor speaks, the student builds the reply. b = village area (difficulty).
  // alt = other correct word orders. extra = one word that does not belong (used in area 3).
  C.talks = [
    { u: 'u1', b: 1, ask: "What's your name?", say: 'My name is Mali.', th: 'ฉันชื่อมะลิ' },
    { u: 'u1', b: 1, ask: 'How old are you?', say: 'I am ten years old.', th: 'ฉันอายุ 10 ปี' },
    { u: 'u1', b: 1, ask: 'Who is he?', say: 'He is my father.', th: 'เขาเป็นพ่อของฉัน' },
    { u: 'u1', b: 1, ask: 'Where are you from?', say: 'I am from Thailand.', th: 'ฉันมาจากประเทศไทย' },
    { u: 'u1', b: 2, ask: 'How many people are there in your family?', say: 'There are five people in my family.', th: 'มีคนห้าคนในครอบครัวของฉัน', alt: ['In my family there are five people.'] },
    { u: 'u1', b: 2, ask: 'What does your sister look like?', say: 'She has long black hair.', th: 'เธอมีผมยาวสีดำ' },
    { u: 'u1', b: 2, ask: 'What do you do at home?', say: 'I clean my room every day.', th: 'ฉันทำความสะอาดห้องของฉันทุกวัน', alt: ['Every day I clean my room.'] },
    { u: 'u1', b: 3, ask: 'Where does your father work?', say: 'My father works at the hospital.', th: 'พ่อของฉันทำงานที่โรงพยาบาล', extra: 'work' },
    { u: 'u1', b: 3, ask: 'How do you help at home?', say: 'I always help my mother wash the dishes.', th: 'ฉันช่วยแม่ล้างจานเสมอ', extra: 'washes' },
    { u: 'u1', b: 3, ask: 'Do you have any brothers or sisters?', say: 'I have one brother and two sisters.', th: 'ฉันมีพี่ชายหนึ่งคนและพี่สาวสองคน', alt: ['I have two sisters and one brother.'], extra: 'has' },

    { u: 'u2', b: 1, ask: "What's this?", say: 'It is a ruler.', th: 'มันคือไม้บรรทัด' },
    { u: 'u2', b: 1, ask: 'Where is the book?', say: 'It is on the desk.', th: 'มันอยู่บนโต๊ะ' },
    { u: 'u2', b: 1, ask: "What's your favourite subject?", say: 'My favourite subject is art.', th: 'วิชาโปรดของฉันคือศิลปะ' },
    { u: 'u2', b: 2, ask: 'What time do you have lunch?', say: 'I have lunch at eleven thirty.', th: 'ฉันกินอาหารกลางวันตอน 11 โมงครึ่ง', alt: ['At eleven thirty I have lunch.'] },
    { u: 'u2', b: 2, ask: 'What is the rule in the library?', say: 'Please do not run or shout.', th: 'กรุณาอย่าวิ่งหรือตะโกน', alt: ['Please do not shout or run.', 'Do not run or shout please.', 'Do not shout or run please.'] },
    { u: 'u2', b: 2, ask: 'How many chairs are there?', say: 'There are ten chairs in the classroom.', th: 'มีเก้าอี้ 10 ตัวในห้องเรียน', alt: ['In the classroom there are ten chairs.'] },
    { u: 'u2', b: 3, ask: 'How can I get to the English room?', say: 'Go straight ahead and turn left at the library.', th: 'เดินตรงไปแล้วเลี้ยวซ้ายที่ห้องสมุด', extra: 'right' },
    { u: 'u2', b: 3, ask: 'Where is the art room?', say: 'It is between the library and the gym.', th: 'มันอยู่ระหว่างห้องสมุดกับโรงยิม', alt: ['It is between the gym and the library.'], extra: 'under' },
    { u: 'u2', b: 3, ask: 'What are the students doing?', say: 'The students are reading books in the library.', th: 'นักเรียนกำลังอ่านหนังสือในห้องสมุด', alt: ['In the library the students are reading books.'], extra: 'is' },

    { u: 'u3', b: 1, ask: "What's the matter?", say: 'I have a headache.', th: 'ฉันปวดหัว' },
    { u: 'u3', b: 1, ask: 'What would you like?', say: 'I would like some water.', th: 'ฉันอยากได้น้ำ' },
    { u: 'u3', b: 1, ask: 'How do you feel?', say: 'I am very hungry.', th: 'ฉันหิวมาก' },
    { u: 'u3', b: 2, ask: 'Are you all right?', say: 'No, I have a fever and a cough.', th: 'ไม่ ฉันเป็นไข้และไอ', alt: ['No, I have a cough and a fever.'] },
    { u: 'u3', b: 2, ask: 'I have a toothache.', say: 'You should go to the dentist.', th: 'คุณควรไปหาหมอฟัน' },
    { u: 'u3', b: 2, ask: 'What did you have for dinner?', say: 'I had fried rice for dinner.', th: 'ฉันกินข้าวผัดเป็นอาหารเย็น', alt: ['For dinner I had fried rice.'] },
    { u: 'u3', b: 3, ask: "I'm tired every morning.", say: 'You should go to bed early.', th: 'คุณควรเข้านอนเร็ว', extra: 'late' },
    { u: 'u3', b: 3, ask: 'How can I stay healthy?', say: 'You should eat fruit and vegetables every day.', th: 'คุณควรกินผลไม้และผักทุกวัน', alt: ['You should eat vegetables and fruit every day.', 'Every day you should eat fruit and vegetables.', 'Every day you should eat vegetables and fruit.'], extra: 'eats' },
    { u: 'u3', b: 3, ask: 'What should I do first?', say: 'Wash your hands with soap before you eat.', th: 'ล้างมือด้วยสบู่ก่อนกินอาหาร', alt: ['Before you eat wash your hands with soap.'], extra: 'after' },

    { u: 'u4', b: 1, ask: 'Can you swim?', say: 'Yes, I can swim.', th: 'ใช่ ฉันว่ายน้ำได้' },
    { u: 'u4', b: 1, ask: 'What do you like?', say: 'I like playing football.', th: 'ฉันชอบเล่นฟุตบอล' },
    { u: 'u4', b: 1, ask: 'What can he do?', say: 'He can play the guitar.', th: 'เขาเล่นกีตาร์ได้' },
    { u: 'u4', b: 2, ask: 'What do you do in your free time?', say: 'I like to read comic books.', th: 'ฉันชอบอ่านหนังสือการ์ตูน' },
    { u: 'u4', b: 2, ask: 'What is she doing?', say: 'She is riding a bicycle in the park.', th: 'เธอกำลังขี่จักรยานในสวนสาธารณะ', alt: ['In the park she is riding a bicycle.'] },
    { u: 'u4', b: 2, ask: 'Can your brother dance?', say: 'No, but he can sing very well.', th: 'ไม่ได้ แต่เขาร้องเพลงเก่งมาก' },
    { u: 'u4', b: 3, ask: 'Where did you go last weekend?', say: 'I went to the beach with my family.', th: 'ฉันไปทะเลกับครอบครัว', alt: ['I went with my family to the beach.', 'With my family I went to the beach.'], extra: 'go' },
    { u: 'u4', b: 3, ask: 'What are you going to do tomorrow?', say: 'I am going to visit my grandmother.', th: 'ฉันจะไปเยี่ยมยาย', extra: 'went' },
    { u: 'u4', b: 3, ask: "What's on TV tonight?", say: 'There is a funny cartoon at seven thirty.', th: 'มีการ์ตูนตลกตอนหนึ่งทุ่มครึ่ง', alt: ['At seven thirty there is a funny cartoon.'], extra: 'are' },

    { u: 'u5', b: 1, ask: "What's the weather like?", say: 'It is sunny today.', th: 'วันนี้แดดจ้า', alt: ['Today it is sunny.'] },
    { u: 'u5', b: 1, ask: 'What animal is it?', say: 'It is a big elephant.', th: 'มันคือช้างตัวใหญ่' },
    { u: 'u5', b: 1, ask: 'What does a cow eat?', say: 'It eats green grass.', th: 'มันกินหญ้าสีเขียว' },
    { u: 'u5', b: 2, ask: "What's the weather like in winter?", say: 'It is cold and windy in winter.', th: 'อากาศหนาวและลมแรงในฤดูหนาว', alt: ['It is windy and cold in winter.', 'In winter it is cold and windy.', 'In winter it is windy and cold.'] },
    { u: 'u5', b: 2, ask: 'What is he wearing?', say: 'He is wearing a green jacket.', th: 'เขาสวมแจ็กเก็ตสีเขียว' },
    { u: 'u5', b: 2, ask: 'Can a penguin fly?', say: 'No, but it can swim very well.', th: 'ไม่ได้ แต่มันว่ายน้ำเก่งมาก' },
    { u: 'u5', b: 3, ask: 'How can we save energy?', say: 'We should turn off the lights before we go out.', th: 'เราควรปิดไฟก่อนออกไปข้างนอก', alt: ['Before we go out we should turn off the lights.', 'We should turn the lights off before we go out.', 'Before we go out we should turn the lights off.'], extra: 'on' },
    { u: 'u5', b: 3, ask: 'Why do you need an umbrella?', say: 'I need an umbrella because it is raining.', th: 'ฉันต้องใช้ร่มเพราะฝนกำลังตก', alt: ['Because it is raining I need an umbrella.'], extra: 'sunny' },
    { u: 'u5', b: 3, ask: 'What does an elephant look like?', say: 'It has big ears and a long nose.', th: 'มันมีหูใหญ่และจมูกยาว', alt: ['It has a long nose and big ears.'], extra: 'have' },

    { u: 'u5b', b: 1, ask: 'What is it?', say: 'It is a bamboo basket.', th: 'มันคือตะกร้าไม้ไผ่' },
    { u: 'u5b', b: 1, ask: 'What herb is this?', say: 'It is holy basil.', th: 'มันคือกะเพรา' },
    { u: 'u5b', b: 1, ask: 'Where does the can go?', say: 'It goes in the yellow bin.', th: 'มันต้องทิ้งในถังสีเหลือง' },
    { u: 'u5b', b: 2, ask: 'Is it handmade or machine-made?', say: 'It is handmade and very nice.', th: 'มันทำด้วยมือและสวยมาก', alt: ['It is very nice and handmade.'] },
    { u: 'u5b', b: 2, ask: 'How can we reuse a bottle?', say: 'We can put flowers in it.', th: 'เราใส่ดอกไม้ในขวดได้' },
    { u: 'u5b', b: 2, ask: 'Do you need a plastic bag?', say: 'No, I have a reed bag.', th: 'ไม่ ฉันมีกระเป๋ากก' },
    { u: 'u5b', b: 3, ask: 'What is this umbrella made of?', say: 'It is made of paper and bamboo.', th: 'มันทำจากกระดาษและไม้ไผ่', alt: ['It is made of bamboo and paper.'], extra: 'makes' },
    { u: 'u5b', b: 3, ask: 'What do you need for the soup?', say: 'I need some garlic and two limes.', th: 'ฉันต้องใช้กระเทียมและมะนาวสองลูก', alt: ['I need two limes and some garlic.'], extra: 'needs' },
    { u: 'u5b', b: 3, ask: 'Why should we recycle?', say: 'Because there is too much rubbish.', th: 'เพราะมีขยะมากเกินไป', extra: 'are' },

    { u: 'u6', b: 1, ask: 'What day is it today?', say: "Today is Children's Day.", th: 'วันนี้เป็นวันเด็ก' },
    { u: 'u6', b: 2, ask: 'What do you do on Visakha Bucha Day?', say: 'We give food to the monks.', th: 'เราถวายอาหารแด่พระสงฆ์' },
    { u: 'u6', b: 3, ask: 'When did the volunteer project start?', say: 'It started in twenty seventeen.', th: 'เริ่มในปี ค.ศ. 2017', alt: ['In twenty seventeen it started.'], extra: 'starts' },
    { u: 'u6', b: 1, ask: 'When is your birthday?', say: 'My birthday is in May.', th: 'วันเกิดของฉันอยู่ในเดือนพฤษภาคม' },
    { u: 'u6', b: 1, ask: 'Happy birthday! This is for you.', say: 'Thank you very much.', th: 'ขอบคุณมาก' },
    { u: 'u6', b: 1, ask: 'What do you want for your party?', say: 'I want a big cake.', th: 'ฉันอยากได้เค้กก้อนใหญ่' },
    { u: 'u6', b: 2, ask: 'When is Songkran Day?', say: 'It is on the thirteenth of April.', th: 'ตรงกับวันที่ 13 เมษายน' },
    { u: 'u6', b: 2, ask: 'What do people do on Loy Krathong?', say: 'They float krathongs on the river.', th: 'พวกเขาลอยกระทงในแม่น้ำ', alt: ['On the river they float krathongs.'] },
    { u: 'u6', b: 2, ask: 'What do you do on Songkran?', say: 'We splash water on our friends.', th: 'เราสาดน้ำใส่เพื่อน ๆ ของเรา' },
    { u: 'u6', b: 3, ask: 'What do children do on Halloween?', say: 'They wear costumes and ask for candy.', th: 'พวกเขาสวมชุดแฟนซีและขอลูกอม', alt: ['They ask for candy and wear costumes.'], extra: 'wears' },
    { u: 'u6', b: 3, ask: "What do you do on New Year's Day?", say: 'We give cards and presents to our friends.', th: 'เราให้การ์ดและของขวัญแก่เพื่อน ๆ', alt: ['We give presents and cards to our friends.'], extra: 'gives' },
    { u: 'u6', b: 3, ask: 'What do people do at Christmas?', say: 'They put a star on the tree.', th: 'พวกเขาติดดาวบนต้นไม้', alt: ['On the tree they put a star.'], extra: 'under' },
  ];

  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'];
  const list = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0]);
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  C.say = {
    list, cap,
    number: (n) => ONES[n],
    ordinal: (n) => (n <= 20 ? ORD[n] : n === 30 ? 'thirtieth' : `${n > 30 ? 'thirty' : 'twenty'}-${ORD[n % 10]}`),
    // 25 -> "25th" for the first area
    ordinalShort: (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'),
    // minutes after midnight -> "six o'clock", "six thirty p.m."
    time(m, ampm) {
      const hour = Math.floor(m / 60), min = m % 60;
      const w = ONES[hour % 12 || 12] + ' ' + (min ? { 15: 'fifteen', 30: 'thirty', 45: 'forty-five' }[min] : (ampm ? '' : "o'clock"));
      return w.trim() + (ampm ? (hour < 12 ? ' a.m.' : ' p.m.') : '');
    },
    amount: (item, n) => (n === 1 ? item.one : `${ONES[n]} ${item.many}`),
    a: (phrase) => (/^[aeiou]/i.test(phrase) ? 'an ' : 'a ') + phrase,
    colored(color, c) { return c.many ? `${color} ${c.en}` : this.a(`${color} ${c.en}`); },
  };
  C.turns = { left: 'Turn left.', right: 'Turn right.' };
  C.directionWords = [['go straight ahead', 'เดินตรงไป'], ['turn left', 'เลี้ยวซ้าย'], ['turn right', 'เลี้ยวขวา'], ['block', 'ช่วงตึก (1 ช่อง)']];
})(typeof window !== 'undefined' ? window : globalThis);
