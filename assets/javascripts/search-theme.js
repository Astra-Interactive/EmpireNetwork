// Окно поиска Zensical лежит в shadow DOM: из стилей темы туда доходят только переменные.
// Острые углы, пиксельную рамку и цвет фокуса добавляем таблицей стилей прямо в это дерево.
(() => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(`
    *, ::before, ::after { border-radius: 0 !important; }
    dialog > div:last-of-type {
      border: var(--es-px) solid var(--es-edge);
      background-color: var(--es-surface);
      box-shadow: 0 0 0 var(--es-px) var(--es-frame);
    }
    [role="option"] h2 { font-family: var(--es-font-heading); font-weight: 400; }
    :focus-visible { outline-color: var(--es-focus) !important; }
  `)
  const paint = (node) => {
    if (!node.shadowRoot || node.shadowRoot.adoptedStyleSheets.includes(sheet)) return
    node.shadowRoot.adoptedStyleSheets = [...node.shadowRoot.adoptedStyleSheets, sheet]
  }
  new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(paint)))
    .observe(document.body, { childList: true })
  Array.from(document.body.children).forEach(paint)
})()
