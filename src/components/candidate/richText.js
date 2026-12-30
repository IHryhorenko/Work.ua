const ALLOWED = ['B', 'STRONG', 'I', 'EM', 'U', 'UL', 'OL', 'LI', 'BR', 'DIV', 'P'];

// Залишає тільки безпечні теги форматування без атрибутів
export function sanitize(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html');

  function walk(node) {
    return [...node.childNodes]
      .map((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          return child.textContent
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        }
        if (child.nodeType !== Node.ELEMENT_NODE) return '';
        if (['SCRIPT', 'STYLE'].includes(child.tagName)) return '';
        const inner = walk(child);
        if (!ALLOWED.includes(child.tagName)) return inner;
        const tag = child.tagName.toLowerCase();
        return tag === 'br' ? '<br>' : `<${tag}>${inner}</${tag}>`;
      })
      .join('');
  }

  const result = walk(doc.body);
  return toText(result) ? result : '';
}

export function toText(html = '') {
  const withBreaks = html.replace(/<(br|\/div|\/p|\/li)>/g, '\n$&');
  return new DOMParser().parseFromString(withBreaks, 'text/html').body.textContent.trim();
}
