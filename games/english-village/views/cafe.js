// Restaurant view: a picture menu and the tray.
(function (root) {
  const KK = (root.KK = root.KK || {}); KK.evViews = KK.evViews || {};
  KK.evViews.cafe = ({ h, btn, t, C, speech, words, submitRow, name }) => ({
    bubble: (S, T) => speech(T, t('cafe.do')),
    panels(S, T) {
      const label = (id) => name({ en: C.menu[id].one.replace(/^an? /, ''), th: C.menu[id].th });
      return [h('div', { class: 'panel wide' },
        h('div', { class: 'menu' }, T.menu.map((id) => h('div', { class: 'dish' + (T.tray[id] ? ' on' : '') },
          h('span', { class: 'em', 'aria-hidden': 'true' }, C.menu[id].emoji), T.live ? h('small', {}, label(id)) : null,
          h('div', { class: 'qty' }, btn('-' + id, '−', '', { 'aria-label': '− ' + C.menu[id].th }), h('b', {}, String(T.tray[id] || 0)), btn('+' + id, '+', '', { 'aria-label': '+ ' + C.menu[id].th }))))),
        h('div', { class: 'traybar' }, h('b', {}, t('cafe.tray')), ' ', h('span', { class: 'em' }, Object.entries(T.tray).map(([id, n]) => C.menu[id].emoji.repeat(n)).join(' ') || '…')),
        submitRow())];
    },
    hint: (S, T) => words(T.gloss),
  });
})(typeof window !== 'undefined' ? window : globalThis);
