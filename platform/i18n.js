// Tiny i18n: Thai is the default UI language; English is the second language.
// Strings live in i18n/<lang>.js as KK.strings[lang]. Missing English keys fall back to Thai.
(function (root) {
  const KK = (root.KK = root.KK || {});
  let lang = 'th';
  function t(key, vars = {}) {
    const table = (KK.strings && KK.strings[lang]) || {};
    let s = table[key];
    if (s === undefined) s = KK.strings?.th?.[key];
    if (s === undefined) return key;
    return String(s).replace(/\{(\w+)\}/g, (_, n) => (vars[n] === undefined ? `{${n}}` : String(vars[n])));
  }
  // A game's own wording when it has one ("ev.end.won"), otherwise the shared wording ("end.won").
  function scoped(prefix) {
    return (key, vars) => t(prefix && KK.strings.th[prefix + '.' + key] !== undefined ? prefix + '.' + key : key, vars);
  }
  function apply(scope) {
    const el = scope || root.document;
    el.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = t(e.dataset.i18n); });
    el.querySelectorAll('[data-i18n-label]').forEach((e) => { e.setAttribute('aria-label', t(e.dataset.i18nLabel)); });
    if (root.document) root.document.documentElement.lang = lang;
  }
  KK.i18n = {
    t, scoped, apply,
    get lang() { return lang; },
    set(l) { lang = l === 'en' ? 'en' : 'th'; },
  };
  // Number formats the whole kingdom shares.
  KK.fmt = {
    int: (n) => Number(n).toLocaleString('en-US'),
    baht(satang) {
      const neg = satang < 0; const v = Math.abs(satang);
      const s = Math.floor(v / 100).toLocaleString('en-US') + (v % 100 ? '.' + String(v % 100).padStart(2, '0') : '');
      return (neg ? '−' : '') + s;
    },
    kg: (g, places = 3) => (g / 1000).toFixed(places),
  };
})(typeof window !== 'undefined' ? window : globalThis);
