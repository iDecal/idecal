import {parseFragment} from 'parse5';

const get = (node, key) => node.attrs?.find(attr => attr.name === key)?.value ?? '';
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
const actionClass = /(?:^|\s)(?:[\w-]*(?:btn|button|cta)[\w-]*|[\w-]*-(?:primary|secondary)|consult-quote|footer-zalo|mobile-menu-quote|booking-reset)(?:\s|$)/;
const quoteLabel = /^(?:nhận\s+(?:tư vấn\s*&\s*)?báo giá|tư vấn(?: mẫu)?\s*&\s*báo giá|gửi kích thước báo giá|báo giá miễn phí)/i;
const quoteArrow = '<span class="site-quote-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>';

export function presentActionButtons(nodes) {
  let changed = false;
  for (const node of nodes) {
    if (!['a', 'button'].includes(node.tagName)) continue;
    const label = text(node).replace(/\s+/g, ' ').trim();
    const href = get(node, 'href');
    const classes = get(node, 'class');
    const isAction = node.tagName === 'button' || actionClass.test(classes);
    if (!node.attrs.some(attr => attr.name === 'data-consultation-zalo') && node.parentNode && /\bzalo\b/i.test(label) && (isAction || /^https?:\/\/zalo\.me\//i.test(href) && /^(nhắn|mở|tư vấn|nhận tư vấn)\s+(?:qua\s+)?zalo/i.test(label))) {
      node.parentNode.childNodes = node.parentNode.childNodes.filter(child => child !== node);
      changed = true;
      continue;
    }
    if (!isAction || node.attrs.some(attr => attr.name === 'data-cta-custom')) continue;
    node.attrs.push({name: 'data-pill-action', value: ''});
    changed = true;
    if (!quoteLabel.test(label) || !/^\/lien-he-idecal(?:[/?#]|$)/.test(href)) continue;

    const caption = parseFragment('<span class="site-quote-label"></span>').childNodes[0];
    caption.childNodes.push({nodeName: '#text', value: label.replace(/[→↗↘]+$/u, '').trim(), parentNode: caption});
    node.childNodes = [caption, parseFragment(quoteArrow).childNodes[0]];
    for (const child of node.childNodes) child.parentNode = node;
    node.attrs.push({name: 'data-site-quote', value: ''}, {name: 'data-site-cta', value: ''});
  }
  return changed;
}
