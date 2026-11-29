export const blockLabels = { hero: 'Hero', cards: 'Card sản phẩm', faq: 'Câu hỏi thường gặp', text: 'Đoạn văn' };
const text = (value, limit) => typeof value === 'string' && value.trim() && value.length <= limit;
export const validPageSlug = slug => typeof slug === 'string' && slug.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
const url = value => text(value, 500) && (/^\/(?!\/)[^\\\s]*$/.test(value) || /^https:\/\/[^\\\s]+$/i.test(value));
export function validPage(page) {
  return page && validPageSlug(page.slug) && text(page.title, 140) && text(page.description, 320)
    && Array.isArray(page.blocks) && page.blocks.length > 0 && page.blocks.length <= 24
    && page.blocks.every(block => {
      if (!block || !text(block.heading, 140)) return false;
      switch (block.type) {
        case 'hero':
          return text(block.body, 2000) && url(block.image) && text(block.imageAlt, 200)
            && ((!block.link && !block.linkLabel) || (url(block.link) && text(block.linkLabel, 80)));
        case 'text':
          return text(block.body, 10000);
        case 'cards':
          return Array.isArray(block.items) && block.items.length > 0 && block.items.length <= 12
            && block.items.every(item => item && text(item.title, 140) && text(item.body, 800) && url(item.image) && text(item.imageAlt, 200) && url(item.link));
        case 'faq':
          return Array.isArray(block.items) && block.items.length > 0 && block.items.length <= 16
            && block.items.every(item => item && text(item.title, 200) && text(item.body, 3000));
        default:
          return false;
      }
    });
}
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const safeUrl = value => url(value) ? escape(value) : '';
const photo = (item, eager = false) => safeUrl(item.image)
  ? `<img src="${safeUrl(item.image)}" alt="${escape(item.imageAlt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">` : '';
const paragraphs = value => String(value ?? '').split(/\n\s*\n/).filter(Boolean).map(line => `<p>${escape(line)}</p>`).join('');

export function renderPage(page) {
  const blocks = Array.isArray(page.blocks) ? page.blocks : [];
  const title = escape(page.title);
  const promoteHero = blocks[0]?.type === 'hero' && blocks[0].heading === page.title;
  const result = blocks.map((block, index) => {
    const heading = escape(block.heading);
    switch (block.type) {
      case 'hero': {
        const tag = index === 0 && promoteHero ? 'h1' : 'h2';
        return `<section class="builder-hero"><div class="builder-inner builder-hero-grid"><div><${tag}>${heading}</${tag}>${paragraphs(block.body)}${safeUrl(block.link) && block.linkLabel ? `<a class="builder-cta" href="${safeUrl(block.link)}">${escape(block.linkLabel)}</a>` : ''}</div><figure>${photo(block, index === 0)}</figure></div></section>`;
      }
      case 'cards':
        return `<section class="builder-inner builder-section"><h2>${heading}</h2><div class="builder-card-grid">${(block.items ?? []).map(item => `<article class="builder-product">${photo(item)}<div><h3>${escape(item.title)}</h3>${paragraphs(item.body)}${safeUrl(item.link) ? `<a href="${safeUrl(item.link)}" aria-label="Xem chi tiết ${escape(item.title)}">Xem chi tiết →</a>` : ''}</div></article>`).join('')}</div></section>`;
      case 'faq':
        return `<section class="builder-inner builder-section builder-faq"><h2>${heading}</h2>${(block.items ?? []).map(item => `<details name="builder-faq-${index}"><summary>${escape(item.title)}</summary>${paragraphs(item.body)}</details>`).join('')}</section>`;
      case 'text':
        return `<section class="builder-inner builder-section builder-copy"><h2>${heading}</h2>${paragraphs(block.body)}</section>`;
      default:
        return '';
    }
  });
  return `<div class="builder-page">${promoteHero ? '' : `<div class="builder-inner builder-page-title"><h1>${title}</h1></div>`}${result.join('')}</div>`;
}
