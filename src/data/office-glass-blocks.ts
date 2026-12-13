import { catalogueCategoryPath } from './navigation-paths';
import source from './office-glass-original.json';
import copy from './office-glass-copy.json';

const tokens = source.tokens;
const headings = tokens.flatMap((token,index) => token.type === 'h2' ? [index] : []);
export const sections = headings.map((index,n) => ({ heading:tokens[index], blocks:tokens.slice(index+1,headings[n+1] ?? tokens.length) }));
const [, , benefits, , faq] = sections;
export const content = (blocks:typeof tokens) => blocks.filter(block => ['p','ul','ol','table'].includes(block.type) && !['Our Features','Content Creation','Learn More'].includes(block.text ?? '')).map(block=>block.html ?? '').join('').replace(/nhanh<\/p>\s*<p>theo diện tích thực tế\?<\/p>/g, 'nhanh theo diện tích thực tế?</p>').replace(/Llumar\.Đội/g, 'Llumar. Đội')
  .replaceAll('href="/film-trang-tri-kinh/"', `href="${catalogueCategoryPath('decal-dan-kinh-octki')}"`);

export const officeBenefits = {
  title: copy.headings.benefits,
  image: source.images[7],
  descriptionHtml: content(benefits.blocks.filter(block => block.type !== 'h3')),
  items: benefits.blocks.flatMap(block =>
    block.type === 'h3' && block.title ? [{ title: block.title, descriptionHtml: block.subtitle ?? '' }] : []
  ),
};

export const officeFaq = {
  title: copy.headings.faq,
  eyebrow: 'Giải đáp trước khi thi công',
  descriptionHtml: content(faq.blocks.filter(block => block.type !== 'faq')),
  items: faq.blocks.flatMap(block =>
    block.type === 'faq' && block.question ? [{ question: block.question, answerHtml: block.html ?? '' }] : []
  ),
};
