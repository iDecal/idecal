import { defaultTreeAdapter as tree } from 'parse5';
import illustration from '../src/data/faq-illustration.json' with {type:'json'};
import layouts from '../src/data/faq-layouts.json' with {type:'json'};

const html = 'http://www.w3.org/1999/xhtml';
const text = node => node.value ?? (node.childNodes ?? []).map(text).join('');
const element = (name, attrs = {}) => tree.createElement(name, html,
  Object.entries(attrs).map(([name, value]) => ({ name, value: String(value) })));

function wrapQuestion(question, answer, before) {
  const parent = before.parentNode;
  const details = element('details', { 'data-faq-item': '' });
  const summary = element('summary');
  const body = element('div', { class: 'split-faq-answer' });
  tree.insertBefore(parent, details, before);
  tree.detachNode(question);
  tree.detachNode(answer);
  tree.appendChild(summary, question);
  tree.appendChild(details, summary);
  tree.appendChild(body, answer);
  tree.appendChild(details, body);
  return details;
}

function wrapSection(heading, lastQuestion, layout) {
  const parent = heading.parentNode;
  const rows = parent.childNodes.slice(parent.childNodes.indexOf(heading) + 1,
    parent.childNodes.indexOf(lastQuestion) + 1);
  const headingId = heading.attrs.find(attr => attr.name === 'id')?.value;
  const section = element('section', {
    class: layout==='cards'?'faq-block faq-cards':'split-faq',
    'data-faq-layout':layout,
    'data-service-faq': '',
    ...(headingId ? { 'aria-labelledby': headingId } : { 'aria-label': text(heading).trim() }),
  });
  const header = element('header', { 'data-service-faq-heading': '' });
  const list = element('div', { 'data-service-faq-list': '',...(layout==='cards'?{class:'questions v3'}:{}) });
  tree.insertBefore(parent, section, heading);
  tree.detachNode(heading);
  tree.appendChild(header, heading);
  if(layout==='split')tree.appendChild(header, element('img', { ...illustration, class: 'split-faq-image', loading: 'lazy', decoding: 'async' }));
  for (const row of rows) {
    tree.detachNode(row);
    tree.appendChild(list, row);
  }
  tree.appendChild(section, header);
  tree.appendChild(section, list);
}

export function presentBlogFaq(nodes,pathname) {
  const path='/'+pathname.replace(/^\/+|\/+$/g,'')+'/';
  const fallback=[...path].reduce((sum,c)=>(sum+c.charCodeAt(0))%2,0)===0?'split':'cards';
  const layout=layouts[path]??fallback;
  let changed = false;
  for (const heading of nodes.filter(node => node.tagName === 'h2' && /câu hỏi thường gặp|\bfaqs?\b/i.test(text(node)))) {
    const parent = heading.parentNode;
    if (!parent.attrs?.some(({ name, value }) => name === 'class' && value.split(/\s+/).includes('blog-article-body'))) continue;

    const siblings = parent.childNodes.slice(parent.childNodes.indexOf(heading) + 1);
    let lastQuestion;
    for (const node of siblings) {
      if (['h2', 'hr'].includes(node.tagName)) break;
      if (node.tagName === 'h3') {
        const answer = siblings.slice(siblings.indexOf(node) + 1).find(sibling => sibling.tagName);
        if (answer?.tagName !== 'p') continue;
        lastQuestion = wrapQuestion(node, answer, node);
      } else if (node.tagName === 'p') {
        const [question, breakLine] = node.childNodes;
        if (question?.tagName !== 'strong' || breakLine?.tagName !== 'br' || !text(question).trim().endsWith('?')) continue;
        tree.detachNode(breakLine);
        lastQuestion = wrapQuestion(question, node, node);
      }
    }
    if (lastQuestion) {
      wrapSection(heading, lastQuestion, layout);
      changed = true;
    }
  }
  return changed;
}
