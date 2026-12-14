import { parseFragment, serialize, serializeOuter, type DefaultTreeAdapterTypes } from 'parse5';

type Node = DefaultTreeAdapterTypes.Node;
type Element = DefaultTreeAdapterTypes.Element;
const isElement = (node: Node | undefined): node is Element => Boolean(node && 'tagName' in node);
const attr = (node: Element, key: string) => node.attrs.find(({ name }) => name === key)?.value;
const children = (node: Node) => 'childNodes' in node ? node.childNodes : [];
const markup = (nodes: Node[]) => nodes.map(node => serializeOuter(node)).join('');

function elements(node: Node): Element[] {
  return children(node).flatMap(child => [...(isElement(child) ? [child] : []), ...elements(child)]);
}

function text(node: Node): string {
  return 'value' in node ? node.value : children(node).map(text).join('');
}

function heading(node: Element) {
  return { id: attr(node, 'id'), title: text(node).replace(/\s+/g, ' ').trim() };
}

export function archivedHeroCopy(html: string) {
  const fragment = parseFragment(html);
  const column = elements(fragment).find(node => attr(node, 'class')?.split(' ').includes('gspb_row__col--6'))!;
  return {
    headingId: attr(elements(column).find(({ tagName }) => tagName === 'h1')!, 'id')!,
    html: serialize(column),
  };
}

export function archivedSteps(headerHtml: string, items: string[]) {
  const header = parseFragment(headerHtml);
  const title = elements(header).find(({ tagName }) => tagName === 'h2')!;
  return {
    ...heading(title),
    anchors: markup(header.childNodes.filter(node => node !== title)),
    steps: items.map(html => {
      const fragment = parseFragment(html);
      const title = elements(fragment).find(({ tagName }) => tagName === 'h3')!;
      return {
        ...heading(title),
        descriptionHtml: markup(fragment.childNodes.filter(node => node !== title)),
      };
    }),
  };
}

export function archivedPriceTable(html: string) {
  const roots = parseFragment(html).childNodes;
  const index = roots.findIndex(node => elements(node).some(({ tagName }) => tagName === 'table'));
  if (index === -1) return;
  const table = elements(roots[index]).find(({ tagName }) => tagName === 'table')!;
  const rows = elements(table).filter(({ tagName }) => tagName === 'tr');
  const cellText = (row: Element) => row.childNodes.filter(isElement).map(cell => text(cell).trim());
  return {
    before: markup(roots.slice(0, index)),
    after: markup(roots.slice(index + 1)),
    columns: cellText(rows[0]),
    rows: rows.slice(1).map(cellText),
    rowLinks: rows.slice(1).map(row => {
      const link = elements(row.childNodes.filter(isElement)[0]).find(({ tagName }) => tagName === 'a');
      return link && attr(link, 'href');
    }),
  };
}

export function archivedCards(html: string) {
  const roots = parseFragment(html).childNodes.filter(node =>
    !isElement(node) || text(node).trim() !== 'Show more +Show less –');
  const intro: Node[] = [];
  const groups: { heading: Element; body: Node[] }[] = [];
  const firstHeading = roots.findIndex(node => isElement(node) && node.tagName === 'h3');
  const isPhoto = (node: Node) => isElement(node) && attr(node, 'class') === 'area-article-photos';
  const photosBeforeHeadings = firstHeading >= 0 && roots.slice(0, firstHeading).some(isPhoto);
  for (const node of roots) {
    const previous = groups.at(-1)?.body ?? intro;
    if (isElement(node) && node.tagName === 'h3') {
      const lastElement = previous.findLastIndex(isElement);
      const media = photosBeforeHeadings && lastElement >= 0 && isPhoto(previous[lastElement])
        ? previous.splice(lastElement, 1) : [];
      groups.push({ heading: node, body: media });
    } else previous.push(node);
  }
  if (!groups.length) {
    const criteria = roots.filter((node): node is Element => isElement(node) && node.tagName === 'p'
      && isElement(node.childNodes[0]) && node.childNodes[0].tagName === 'strong'
      && isElement(node.childNodes[1]) && node.childNodes[1].tagName === 'br');
    if (criteria.length >= 3 && criteria.every((node, index) => node === roots.filter(isElement).at(index - criteria.length))) {
      return {
        introHtml: markup(roots.filter(node => !isElement(node) || !criteria.includes(node))),
        items: criteria.map(node => ({
          ...heading(node.childNodes[0] as Element),
          bodyHtml: '<p>' + markup(node.childNodes.slice(2)) + '</p>',
        })),
      };
    }
  }
  return {
    introHtml: markup(intro),
    items: groups.map(({ heading: title, body }) => {
      const media = body.find(node => isPhoto(node)
        && elements(node).filter(({ tagName }) => tagName === 'img').length === 1);
      const img = media && elements(media).find(({ tagName }) => tagName === 'img');
      const link = media && elements(media).find(({ tagName }) => tagName === 'a');
      const caption = media && elements(media).find(({ tagName }) => tagName === 'figcaption');
      return {
        ...heading(title),
        bodyHtml: markup(body.filter(node => node !== media)),
        image: img && {
          src: attr(img, 'src')!,
          alt: attr(img, 'alt') ?? '',
          width: Number(attr(img, 'width')),
          height: Number(attr(img, 'height')),
        },
        imageHref: link && attr(link, 'href'),
        caption: caption && text(caption),
      };
    }),
  };
}

export function archivedNumberedList(html: string) {
  const roots = parseFragment(html).childNodes;
  const index = roots.findIndex(node => isElement(node) && node.tagName === 'ol');
  if (index === -1) return;
  return {
    before: markup(roots.slice(0, index)),
    after: markup(roots.slice(index + 1)),
    steps: children(roots[index]).filter(isElement).map(item => ({ title: text(item).trim() })),
  };
}

export function archivedNavigation(html: string) {
  return elements(parseFragment(html)).flatMap(node => {
    const href = node.tagName === 'a' && attr(node, 'href');
    return href ? [{ href, name: text(node).trim() }] : [];
  });
}
