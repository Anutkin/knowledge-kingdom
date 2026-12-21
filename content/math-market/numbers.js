// Number words for reading tasks: Thai (primary) and English. Pure helpers, no game logic.
(function (root) {
  const C = (((root.KK = root.KK || {}).content = root.KK.content || {}).mathMarket = root.KK.content.mathMarket || {});
  const TH_DIGIT = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
  const TH_PLACE = ['แสน', 'หมื่น', 'พัน', 'ร้อย', 'สิบ', ''];
  function thUnder(n) { // 0 < n < 1,000,000
    const d = String(n).padStart(6, '0').split('').map(Number);
    let s = '';
    d.forEach((x, i) => {
      if (!x) return;
      if (i === 4) s += x === 1 ? 'สิบ' : x === 2 ? 'ยี่สิบ' : TH_DIGIT[x] + 'สิบ';
      else if (i === 5) s += x === 1 && n > 10 && d[4] ? 'เอ็ด' : TH_DIGIT[x];
      else s += TH_DIGIT[x] + TH_PLACE[i];
    });
    return s;
  }
  function thai(n) {
    if (n === 0) return 'ศูนย์';
    if (n >= 1e6) return thai(Math.floor(n / 1e6)) + 'ล้าน' + (n % 1e6 ? thUnder(n % 1e6) : '');
    return thUnder(n);
  }
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function en999(n) {
    const out = [];
    if (n >= 100) { out.push(ONES[Math.floor(n / 100)] + ' hundred'); n %= 100; }
    if (n >= 20) out.push(TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''));
    else if (n) out.push(ONES[n]);
    return out.join(' ');
  }
  function english(n) {
    if (n === 0) return 'zero';
    const parts = [];
    for (const [v, w] of [[1e6, 'million'], [1e3, 'thousand']]) if (n >= v) { parts.push(en999(Math.floor(n / v)) + ' ' + w); n %= v; }
    if (n) parts.push(en999(n));
    return parts.join(' ');
  }
  C.words = { thai, english };
})(typeof window !== 'undefined' ? window : globalThis);
