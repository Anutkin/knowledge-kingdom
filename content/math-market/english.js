// English-learning content for Math Market: customers who order in English.
// The student reads (or listens to) the order and must understand number words and item
// names to serve them. Data plus tiny sentence builders; no game logic.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathMarket = root.KK.content.mathMarket || {});
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  C.english = {
    numbers: ONES,
    numberTh: ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า', 'สิบ', 'สิบเอ็ด', 'สิบสอง'],
    // "Hi! Can I have four cartons of milk and two loaves of bread, please?"
    order(lines, items) {
      const parts = lines.map((l) => `${ONES[l.qty]} ${items[l.item].en[l.qty === 1 ? 0 : 1]}`);
      const list = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
      return `Hi! Can I have ${list}, please?`;
    },
    // 1250 g -> "one point two five kilograms" (decimals are read digit by digit)
    weight(g) {
      const s = (g / 1000).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
      const [a, b] = s.split('.');
      const whole = ONES[Number(a)];
      return b ? `${whole} point ${[...b].map((d) => ONES[Number(d)]).join(' ')}` : whole;
    },
    weightOrder(g, produce) {
      const w = this.weight(g);
      return `Hello! I'd like ${w} ${g === 1000 ? 'kilogram' : 'kilograms'} of ${produce}, please.`;
    },
    thanks: ['Thank you!', 'Thanks a lot!', 'Great, thank you!'],
    vocab: [
      ['please', 'ได้โปรด / ขอ...หน่อย'], ['Can I have ...?', 'ขอ...ได้ไหม'], ["I'd like ...", 'ฉันต้องการ...'],
      ['kilogram(s)', 'กิโลกรัม'], ['point', 'จุด (ทศนิยม)'], ['and', 'และ'],
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
