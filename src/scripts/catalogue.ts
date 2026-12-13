import { normalizeSearch } from '../lib/site-search';

const batch = 12;
for (const root of document.querySelectorAll<HTMLElement>('[data-catalog]')) {
  const filters = root.querySelector<HTMLElement>('[data-catalog-filters]');
  const grid = root.querySelector<HTMLElement>('[data-catalog-grid]');
  if (!grid) continue;

  const search = filters?.querySelector<HTMLInputElement>('[data-catalog-search]');
  const category = filters?.querySelector<HTMLSelectElement>('[data-catalog-category]');
  const brand = filters?.querySelector<HTMLSelectElement>('[data-catalog-brand]');
  const price = filters?.querySelector<HTMLSelectElement>('[data-catalog-price]');
  const sort = filters?.querySelector<HTMLSelectElement>('[data-catalog-sort]');
  const more = root.querySelector<HTMLButtonElement>('[data-catalog-more]');
  const empty = root.querySelector<HTMLElement>('[data-catalog-empty]');
  const status = root.querySelector<HTMLElement>('[data-catalog-status]');
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-product-id]')).map(element => ({
    element,
    text: filters ? normalizeSearch(element.dataset.search ?? '') : '',
    price: Number(element.dataset.price) || null,
    installation: element.dataset.installation === 'yes',
  }));
  let limit = batch;

  function updateCategoryUrl() {
    if (!category) return;
    const url = new URL(location.href);
    if (category.value) url.searchParams.set('danh-muc', category.value);
    else url.searchParams.delete('danh-muc');
    history.replaceState(history.state, '', url);
  }

  function update() {
    const words = normalizeSearch(search?.value ?? '').split(' ').filter(Boolean);
    const matches = cards.filter(card => {
      const { dataset } = card.element;
      if (category?.value && category.value !== dataset.category) return false;
      if (brand?.value && brand.value !== dataset.brand) return false;
      if ((price?.value === 'sale' || price?.value === 'both') && card.price === null) return false;
      if ((price?.value === 'installation' || price?.value === 'both') && !card.installation) return false;
      return words.every(word => card.text.includes(word));
    });
    if (sort?.value) matches.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return sort.value === 'asc' ? a.price - b.price : b.price - a.price;
    });

    const shown = new Set(matches.slice(0, limit));
    for (const card of cards) card.element.hidden = !shown.has(card);
    grid?.append(...Array.from(shown, card => card.element));

    if (status) status.textContent = `${shown.size} / ${matches.length} sản phẩm`;
    if (empty) empty.hidden = matches.length !== 0;
    if (more) more.hidden = shown.size === matches.length;
  }

  function resetLimit() {
    limit = batch;
    update();
  }

  if (filters) {
    const requestedCategory = new URLSearchParams(location.search).get('danh-muc');
    if (category && Array.from(category.options).some(option => option.value === requestedCategory)) {
      category.value = requestedCategory ?? '';
    }
    category?.addEventListener('change', updateCategoryUrl);
    filters.addEventListener('input', resetLimit);
    filters.querySelector('[data-catalog-reset]')?.addEventListener('click', () => {
      for (const control of filters.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select')) {
        control.value = '';
      }
      updateCategoryUrl();
      resetLimit();
      search?.focus();
    });
    filters.hidden = false;
  }
  more?.addEventListener('click', () => {
    const previous = limit;
    limit += batch;
    update();
    grid.querySelectorAll<HTMLElement>('[data-product-id]:not([hidden])')[previous]?.querySelector('a')?.focus();
  });
  update();
}
