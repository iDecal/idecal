import { parseFragment, type DefaultTreeAdapterTypes } from 'parse5';

type Node = DefaultTreeAdapterTypes.Node;
type Element = DefaultTreeAdapterTypes.Element;

export interface BlogHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface BlogTocItem extends BlogHeading {
  children: BlogTocItem[];
}

function textContent(node: Node): string {
  if ('value' in node) return node.value;
  return 'childNodes' in node ? node.childNodes.map(textContent).join('') : '';
}

export function prepareBlogArticle(html: string) {
  const fragment = parseFragment(html, { sourceCodeLocationInfo: true });
  const elements: Element[] = [];
  function collect(node: Node) {
    if ('tagName' in node) elements.push(node);
    if ('childNodes' in node) node.childNodes.forEach(collect);
  }
  collect(fragment);

  const idOf = (element: Element) => element.attrs.find(attr => attr.name === 'id')?.value;
  const usedIds = new Set(elements.map(idOf).filter(Boolean));
  const headings: BlogHeading[] = [];
  const edits: { start: number; end: number; value: string }[] = [];
  for (const element of elements) {
    if (!/^h[1-6]$/.test(element.tagName)) continue;
    const text = textContent(element).replace(/\s+/g, ' ').trim();
    if (!text) continue;

    let slug = idOf(element);
    if (!slug) {
      const location = element.sourceCodeLocation?.startTag;
      if (!location) continue;
      const stem = `muc-${headings.length + 1}`;
      slug = stem;
      for (let suffix = 2; usedIds.has(slug); suffix++) slug = `${stem}-${suffix}`;
      usedIds.add(slug);
      const emptyId = element.sourceCodeLocation?.attrs?.id;
      const start = emptyId?.startOffset ?? location.startOffset + element.tagName.length + 1;
      edits.push({ start, end: emptyId?.endOffset ?? start, value: ` id="${slug}"` });
    }
    headings.push({ depth: Number(element.tagName[1]), slug, text });
  }

  let introEnd = 0;
  for (const node of fragment.childNodes) {
    if (!('tagName' in node)) continue;
    if (/^h[1-6]$/.test(node.tagName)) break;
    if (node.tagName === 'p' && node.sourceCodeLocation && textContent(node).trim()) {
      introEnd = node.sourceCodeLocation.endOffset;
      break;
    }
  }

  for (const { start, end, value } of edits.reverse()) {
    html = html.slice(0, start) + value + html.slice(end);
    if (start < introEnd) introEnd += value.length - (end - start);
  }
  return { headings, introHtml: html.slice(0, introEnd), remainingHtml: html.slice(introEnd) };
}

export function buildBlogToc(headings: BlogHeading[]): BlogTocItem[] {
  const roots: BlogTocItem[] = [];
  const ancestors: BlogTocItem[] = [];
  for (const heading of headings) {
    while (ancestors.length && ancestors.at(-1)!.depth >= heading.depth) ancestors.pop();
    const item = { ...heading, children: [] };
    (ancestors.at(-1)?.children ?? roots).push(item);
    ancestors.push(item);
  }
  return roots;
}
