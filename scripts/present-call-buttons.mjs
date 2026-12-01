import {parseFragment} from 'parse5';

const phoneIcon = '<span class="site-call-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1z"/></svg></span>';
const attribute = (node, name) => node.attrs?.find(attr => attr.name === name)?.value;
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');

export function presentCallButtons(nodes) {
  let changed = false;
  for (const link of nodes) {
    if (link.tagName !== 'a' || !/^tel:/i.test(attribute(link, 'href') ?? '')) continue;
    // Keep phone numbers in running text as ordinary links.
    const classes = attribute(link, 'class') ?? '';
    if (!/(?:^|\s)(?:[\w-]*(?:btn|button)[\w-]*|mobile-call-logo|footer-phone|consult-phone|tb-phone)(?:\s|$)/.test(classes)) continue;
    if (attribute(link, 'data-site-call') !== undefined) continue;

    const label = text(link).trim() || 'Gọi ngay';
    const icon = parseFragment(phoneIcon).childNodes[0];
    const caption = parseFragment('<span class="site-call-label"></span>').childNodes[0];
    caption.childNodes.push({nodeName: '#text', value: label, parentNode: caption});
    link.childNodes = [icon, caption];
    for (const child of link.childNodes) child.parentNode = link;
    link.attrs.push({name: 'data-site-call', value: ''});
    changed = true;
  }
  return changed;
}
