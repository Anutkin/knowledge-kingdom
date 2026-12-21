// Math Market goods. Data only: names, units, prices. Prices are whole baht (`prices`) or
// satang amounts for baht-and-satang prices (`satang`, e.g. 1250 = 12.50 baht).
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathMarket = root.KK.content.mathMarket || {});
  C.items = {
    milk:     { emoji: '🥛', th: 'นมกล่อง', unitTh: 'กล่อง', en: ['carton of milk', 'cartons of milk'], prices: [12, 14, 15, 18], satang: [1250, 1475] },
    bread:    { emoji: '🍞', th: 'ขนมปัง', unitTh: 'แถว', en: ['loaf of bread', 'loaves of bread'], prices: [23, 25, 32, 35], satang: [2350, 2875] },
    juice:    { emoji: '🧃', th: 'น้ำผลไม้', unitTh: 'กล่อง', en: ['box of juice', 'boxes of juice'], prices: [10, 15, 20], satang: [1050] },
    apple:    { emoji: '🍎', th: 'แอปเปิล', unitTh: 'ผล', en: ['apple', 'apples'], prices: [8, 12, 15], satang: [875] },
    banana:   { emoji: '🍌', th: 'กล้วยหอม', unitTh: 'หวี', en: ['bunch of bananas', 'bunches of bananas'], prices: [25, 30, 35], satang: [3250] },
    rice:     { emoji: '🍚', th: 'ข้าวสาร', unitTh: 'ถุง', en: ['bag of rice', 'bags of rice'], prices: [45, 58, 65, 89], satang: [5950] },
    noodles:  { emoji: '🍜', th: 'บะหมี่กึ่งสำเร็จรูป', unitTh: 'ซอง', en: ['pack of noodles', 'packs of noodles'], prices: [6, 7], satang: [650] },
    soap:     { emoji: '🧼', th: 'สบู่', unitTh: 'ก้อน', en: ['bar of soap', 'bars of soap'], prices: [12, 19, 25], satang: [1925] },
    pencil:   { emoji: '✏️', th: 'ดินสอ', unitTh: 'แท่ง', en: ['pencil', 'pencils'], prices: [5, 6, 8], satang: [575] },
    notebook: { emoji: '📒', th: 'สมุด', unitTh: 'เล่ม', en: ['notebook', 'notebooks'], prices: [15, 18, 22], satang: [1850] },
    icecream: { emoji: '🍦', th: 'ไอศกรีม', unitTh: 'แท่ง', en: ['ice cream', 'ice creams'], prices: [10, 15, 20, 25], satang: [1250] },
    cookie:   { emoji: '🍪', th: 'คุกกี้', unitTh: 'ห่อ', en: ['pack of cookies', 'packs of cookies'], prices: [20, 29, 35], satang: [2975] },
    orange:   { emoji: '🍊', th: 'ส้ม', unitTh: 'ผล', en: ['orange', 'oranges'], prices: [6, 9, 11], satang: [725] },
  };
  // Goods packed into containers in the stock room (division with remainder).
  C.packing = [
    { item: 'egg', emoji: '🥚', th: 'ไข่ไก่', en: 'eggs', unitTh: 'ฟอง', box: '🧺', boxTh: 'แผง', boxEn: 'egg tray', sizes: [6, 10, 12, 30] },
    { item: 'orange', emoji: '🍊', th: 'ส้ม', en: 'oranges', unitTh: 'ผล', box: '🛍️', boxTh: 'ถุง', boxEn: 'bag', sizes: [4, 5, 6, 8, 12, 15, 20] },
    { item: 'juice', emoji: '🧃', th: 'น้ำผลไม้', en: 'juice boxes', unitTh: 'กล่อง', box: '📦', boxTh: 'ลัง', boxEn: 'crate', sizes: [6, 8, 12, 24] },
    { item: 'pencil', emoji: '✏️', th: 'ดินสอ', en: 'pencils', unitTh: 'แท่ง', box: '🗃️', boxTh: 'กล่อง', boxEn: 'box', sizes: [3, 4, 5, 6, 9, 10, 12, 25] },
    { item: 'apple', emoji: '🍎', th: 'แอปเปิล', en: 'apples', unitTh: 'ผล', box: '🧺', boxTh: 'ตะกร้า', boxEn: 'basket', sizes: [3, 5, 7, 9, 12, 16, 18] },
  ];
  // Produce sold by weight at the scale (decimals up to 3 places, in grams internally).
  C.produce = [
    { item: 'grapes', emoji: '🍇', th: 'องุ่น', en: 'grapes' },
    { item: 'tomato', emoji: '🍅', th: 'มะเขือเทศ', en: 'tomatoes' },
    { item: 'carrot', emoji: '🥕', th: 'แครอท', en: 'carrots' },
    { item: 'mango', emoji: '🥭', th: 'มะม่วง', en: 'mangoes' },
    { item: 'shrimp', emoji: '🦐', th: 'กุ้ง', en: 'shrimp' },
    { item: 'potato', emoji: '🥔', th: 'มันฝรั่ง', en: 'potatoes' },
  ];
  // Thai money in satang. Coins: 25 and 50 satang, 1, 2, 5, 10 baht. Notes: 20, 50, 100, 500, 1000 baht.
  C.money = [
    { v: 100000, kind: 'note', color: '#a89c8a' },
    { v: 50000, kind: 'note', color: '#a07bc4' },
    { v: 10000, kind: 'note', color: '#e0645c' },
    { v: 5000, kind: 'note', color: '#5b8fd6' },
    { v: 2000, kind: 'note', color: '#5cae73' },
    { v: 1000, kind: 'coin', color: '#d9b44a' },
    { v: 500, kind: 'coin', color: '#c9cdd2' },
    { v: 200, kind: 'coin', color: '#d9b44a' },
    { v: 100, kind: 'coin', color: '#c9cdd2' },
    { v: 50, kind: 'coin', color: '#d99a4a' },
    { v: 25, kind: 'coin', color: '#d99a4a' },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
// Contexts for the newer stations (data only).
(function (root) {
  const C = root.KK.content.mathMarket;
  // Bank: where the shop's money comes from.
  C.bankPlaces = { th: ['สาขาหมู่บ้าน', 'สาขาตลาดสด', 'สาขาห้างใหญ่', 'ร้านออนไลน์'], en: ['Village shop', 'Fresh market', 'Big mall', 'Online shop'] };
  // Bakery cakes.
  C.cakes = [
    { emoji: '🎂', th: 'เค้กวันเกิด', en: 'birthday cake', color: '#f7a8c4' },
    { emoji: '🍫', th: 'เค้กช็อกโกแลต', en: 'chocolate cake', color: '#8b5a3c' },
    { emoji: '🍰', th: 'เค้กสตรอว์เบอร์รี', en: 'strawberry cake', color: '#f27d8c' },
    { emoji: '🥥', th: 'เค้กมะพร้าว', en: 'coconut cake', color: '#efe6d2' },
    { emoji: '🍵', th: 'เค้กชาเขียว', en: 'green tea cake', color: '#9cc77a' },
  ];
  // Clock: jobs that take time around the market.
  C.jobs = [
    { emoji: '🍞', th: 'อบขนมปัง', en: 'bake bread' },
    { emoji: '🚚', th: 'รถส่งของไปโรงเรียน', en: 'delivery truck to the school' },
    { emoji: '🧊', th: 'ทำไอศกรีม', en: 'make ice cream' },
    { emoji: '🧹', th: 'ทำความสะอาดร้าน', en: 'clean the shop' },
    { emoji: '📦', th: 'รับสินค้าเข้าคลัง', en: 'unload new stock' },
    { emoji: '🎈', th: 'จัดงานลดราคา', en: 'run the sale' },
  ];
  // Sign workshop.
  C.signs = [
    { emoji: '🪧', th: 'แขนป้ายร้าน', en: 'shop sign arm' },
    { emoji: '🛝', th: 'ทางลาดรถเข็น', en: 'trolley ramp' },
    { emoji: '☂️', th: 'ร่มหน้าร้าน', en: 'shop umbrella' },
    { emoji: '🪟', th: 'บานหน้าต่าง', en: 'window flap' },
  ];
  // Floor plans.
  C.stalls = [
    { emoji: '🍉', th: 'แผงผลไม้', en: 'fruit stall' },
    { emoji: '🧸', th: 'มุมของเล่น', en: 'toy corner' },
    { emoji: '📚', th: 'มุมหนังสือ', en: 'book corner' },
    { emoji: '🌷', th: 'แผงดอกไม้', en: 'flower stall' },
  ];
  // Sales report: what was counted.
  C.datasets = [
    { th: 'ไอศกรีมที่ขายได้', en: 'Ice creams sold', unitTh: 'ถ้วย', unitEn: 'cups', items: [['🍫', 'ช็อกโกแลต', 'chocolate'], ['🍓', 'สตรอว์เบอร์รี', 'strawberry'], ['🥥', 'มะพร้าว', 'coconut'], ['🍵', 'ชาเขียว', 'green tea'], ['🥭', 'มะม่วง', 'mango']] },
    { th: 'ผลไม้ที่ขายได้', en: 'Fruit sold', unitTh: 'ผล', unitEn: 'pieces', items: [['🍎', 'แอปเปิล', 'apples'], ['🍊', 'ส้ม', 'oranges'], ['🍌', 'กล้วย', 'bananas'], ['🥭', 'มะม่วง', 'mangoes'], ['🍉', 'แตงโม', 'watermelons']] },
    { th: 'ลูกค้าที่มาซื้อของ', en: 'Customers who came', unitTh: 'คน', unitEn: 'people', items: [['🌅', 'วันจันทร์', 'Monday'], ['🌤️', 'วันอังคาร', 'Tuesday'], ['⛅', 'วันพุธ', 'Wednesday'], ['🌦️', 'วันพฤหัสบดี', 'Thursday'], ['☀️', 'วันศุกร์', 'Friday']] },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
