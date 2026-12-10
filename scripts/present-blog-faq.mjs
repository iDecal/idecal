import { defaultTreeAdapter as tree } from 'parse5';

const html = 'http://www.w3.org/1999/xhtml';
const text = node => node.value ?? (node.childNodes ?? []).map(text).join('');

function wrapQuestion(question, answer, before) {
  const parent = before.parentNode;
  const details = tree.createElement('details', html, [{ name: 'data-faq-item', value: '' }]);
  const summary = tree.createElement('summary', html, []);
  tree.insertBefore(parent, details, before);
  tree.detachNode(question);
  tree.detachNode(answer);
  tree.appendChild(summary, question);
  tree.appendChild(details, summary);
  tree.appendChild(details, answer);
}

export function presentBlogFaq(nodes) {
  let changed = false;
  for (const heading of nodes.filter(node => node.tagName === 'h2' && /câu hỏi thường gặp|\bfaqs?\b/i.test(text(node)))) {
    const parent = heading.parentNode;
    if (!parent.attrs?.some(({ name, value }) => name === 'class' && value.split(/\s+/).includes('blog-article-body'))) continue;

    const siblings = parent.childNodes.slice(parent.childNodes.indexOf(heading) + 1);
    for (const node of siblings) {
      if (['h2', 'hr'].includes(node.tagName)) break;
      if (node.tagName === 'h3') {
        const answer = siblings.slice(siblings.indexOf(node) + 1).find(sibling => sibling.tagName);
        if (answer?.tagName !== 'p') continue;
        wrapQuestion(node, answer, node);
        changed = true;
      } else if (node.tagName === 'p') {
        const [question, breakLine] = node.childNodes;
        if (question?.tagName !== 'strong' || breakLine?.tagName !== 'br' || !text(question).trim().endsWith('?')) continue;
        tree.detachNode(breakLine);
        wrapQuestion(question, node, node);
        changed = true;
      }
    }
  }
  return changed;
}
