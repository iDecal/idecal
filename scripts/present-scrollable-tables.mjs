import { parseFragment } from 'parse5';

const tableWrappers = new Set([
  'service-price-scroll', 'sign-table-scroll', 'office-price-table', 'glass-guide-table',
  'film-price-scroll', 'overflow-x-auto', 'cut-pricing-table', 'regional-price-scroll', 'wp-block-table',
]);
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;

export function presentScrollableTables(nodes) {
  let changed = false;
  for (const table of nodes) {
    if (table.tagName !== 'table' || !table.parentNode) continue;
    const parent = table.parentNode;
    if (attr(parent, 'data-table-scroll') !== undefined) continue;

    const rows = (table.childNodes ?? []).flatMap(node =>
      node.tagName === 'tr' ? [node] : (node.childNodes ?? []).filter(child => child.tagName === 'tr')
    );
    const columns = Math.max(1, ...rows.map(row => row.childNodes.reduce((count, cell) =>
      count + (['th', 'td'].includes(cell.tagName) ? Number(attr(cell, 'colspan')) || 1 : 0), 0
    )));
    const classes = (attr(parent, 'class') ?? '').split(/\s+/);
    const reuseParent = classes.some(name => tableWrappers.has(name));
    const wrapper = reuseParent ? parent : parseFragment('<div class="site-table-wrapper"></div>').childNodes[0];
    if (!reuseParent) {
      parent.childNodes[parent.childNodes.indexOf(table)] = wrapper;
      wrapper.parentNode = parent;
      wrapper.childNodes = [table];
      table.parentNode = wrapper;
    }
    wrapper.attrs.push({name:'data-table-scroll', value: String(columns)});
    const style = wrapper.attrs.find(item => item.name === 'style');
    const width = `--table-mobile-width:${Math.max(400, columns * 145)}px`;
    if (style) style.value += `;${width}`;
    else wrapper.attrs.push({name:'style', value:width});
    if (attr(wrapper, 'tabindex') === undefined) wrapper.attrs.push({name:'tabindex', value:'0'});
    if (attr(wrapper, 'role') === undefined && wrapper.tagName !== 'figure') wrapper.attrs.push({name:'role', value:'region'});
    if (attr(wrapper, 'aria-label') === undefined && attr(wrapper, 'aria-labelledby') === undefined) {
      wrapper.attrs.push({name:'aria-label', value:'Bảng dữ liệu · có thể cuộn ngang'});
    }
    changed = true;
  }
  return changed;
}
