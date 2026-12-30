import en from './en';

const STORAGE_KEY = 'jellyjob-language';
const ATTRIBUTES = ['placeholder', 'aria-label', 'title', 'alt'];
const SKIP = 'script, style, [contenteditable], [data-no-translate]';

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// фрази з підставленими значеннями: "Крок {} з 2"
const patterns = Object.entries(en)
  .filter(([uk]) => uk.includes('{}'))
  .map(([uk, value]) => [
    new RegExp(`^${uk.split('{}').map(escape).join('(.*?)')}$`),
    value,
  ]);

function readLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'uk';
  } catch {
    return 'uk';
  }
}

let language = readLanguage();

export const getLanguage = () => language;

export function translate(text) {
  if (language === 'uk' || !text) return text;

  const key = text.replace(/\s+/g, ' ').trim();
  let result = Object.hasOwn(en, key) ? en[key] : null;

  if (result === null) {
    for (const [regex, value] of patterns) {
      const match = key.match(regex);
      if (match) {
        let index = 1;
        result = value.replace(/\{\}/g, () => translate(match[index++]));
        break;
      }
    }
  }

  if (result === null) return text;

  return text.match(/^\s*/)[0] + result + text.match(/\s*$/)[0];
}

// пам'ятаємо оригінал, щоб можна було повернути українську
const originals = new WeakMap();

function apply(node, key, current, write) {
  let entries = originals.get(node);
  if (!entries) originals.set(node, (entries = {}));

  let entry = entries[key];
  // якщо React записав новий текст — це новий оригінал
  if (!entry || entry.shown !== current) entry = entries[key] = { source: current };

  entry.shown = translate(entry.source);
  if (entry.shown !== current) write(entry.shown);
}

function translateText(node) {
  const parent = node.parentElement;
  if (!parent || parent.closest(SKIP) || parent.tagName === 'TEXTAREA') return;
  apply(node, 'text', node.nodeValue, (value) => { node.nodeValue = value; });
}

function translateAttributes(element) {
  if (element.closest(SKIP)) return;
  for (const name of ATTRIBUTES) {
    const current = element.getAttribute(name);
    if (current) apply(element, name, current, (value) => element.setAttribute(name, value));
  }
}

function translateTree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateText(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;

  translateAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeType === Node.TEXT_NODE) translateText(node);
    else translateAttributes(node);
  }
}

export function setLanguage(next) {
  language = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // без localStorage мова діє до перезавантаження
  }
  document.documentElement.lang = next;
  translateTree(document.body);
}

// стежить за всім, що React домальовує на сторінці
export function startTranslator() {
  document.documentElement.lang = language;

  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'childList') mutation.addedNodes.forEach(translateTree);
      else if (mutation.type === 'characterData') translateText(mutation.target);
      else translateAttributes(mutation.target);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRIBUTES,
  });

  translateTree(document.body);
}
