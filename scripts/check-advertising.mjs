import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parse} from 'parse5';
import {getServiceCta} from '../src/data/service-cta.ts';

const products=JSON.parse(await readFile('src/data/products.json','utf8'));
const expectedProducts=products.filter(product=>product.category==='decal-quang-cao-standee').map(product=>product.slug);
const attr=(node,key)=>node.attrs?.find(item=>item.name===key)?.value;
const all=node=>[node,...(node.childNodes??[]).flatMap(all)];
const text=node=>['script','style','svg'].includes(node.tagName)?'':node.nodeName==='#text'?node.value:(node.childNodes??[]).map(text).join(' ');
const normalize=value=>value.replace(/\s+/g,' ').trim();
const sections=['giai-phap-quang-cao','ung-dung-quang-cao','mau-san-pham','bao-gia-quang-cao','quy-trinh-quang-cao','cong-trinh-quang-cao','cau-hoi-quang-cao','advertising-contact-title'];
for(const route of ['/decal-quang-cao/']) {
  const nodes=all(parse(await readFile('dist'+route+'index.html','utf8')));
  const main=nodes.find(node=>node.tagName==='main');const content=all(main);
  assert.equal(content.filter(node=>node.tagName==='h1').length,1);
  assert.equal(normalize(text(content.find(node=>node.tagName==='h1'))),'Đưa thông điệp lên kính và không gian trưng bày');
  const ids=content.map(node=>attr(node,'id')).filter(Boolean);assert.equal(ids.length,new Set(ids).size,'Duplicate IDs');
  let position=-1;
  for(const id of sections){const next=content.findIndex(node=>attr(node,'id')===id);assert.ok(next>position,`Missing or misplaced component: ${id}`);position=next;}
  const grid=content.find(node=>attr(node,'id')==='giai-phap-quang-cao');
  const cards=all(grid).filter(node=>(attr(node,'class')??'').split(' ').includes('service-card-grid-card'));
  assert.equal(cards.length,4);
  assert.deepEqual(cards.map(node=>attr(node,'href')),['/dich-vu/in-decal/','/dich-vu/cat-decal/','/dan-decal-bang-hieu/','/dan-decal-thang-may/']);
  for(const id of ['signage-child-service-title','elevator-child-service-title'])assert.ok(ids.includes(id));
  assert.deepEqual(content.filter(node=>attr(node,'data-product-id')!==undefined).map(node=>attr(node,'data-product-id')),expectedProducts);
  const schemas=nodes.filter(node=>node.tagName==='script'&&attr(node,'type')==='application/ld+json').flatMap(node=>{const value=JSON.parse((node.childNodes??[]).map(child=>child.value??'').join(''));return value['@graph']??[value];});
  const faq=schemas.find(value=>value['@type']==='FAQPage');assert.equal(faq.mainEntity.length,8);
  const faqBlock=content.find(node=>attr(node,'id')==='cau-hoi-quang-cao');
  assert.equal(all(faqBlock).filter(node=>node.tagName==='summary').length,8);
  assert.ok(!all(faqBlock).some(node=>node.tagName==='details'&&attr(node,'open')!==undefined));
  for(const question of faq.mainEntity){assert.ok(normalize(text(faqBlock)).includes(normalize(question.name)));assert.ok(normalize(text(faqBlock)).includes(normalize(question.acceptedAnswer.text)));}
  assert.ok(content.some(node=>node.tagName==='a'&&attr(node,'href')===getServiceCta('decal-quang-cao').href));
  assert.ok(content.some(node=>node.tagName==='a'&&attr(node,'href')==='tel:0866077040'));
  assert.ok(!content.some(node=>attr(node,'data-page-outline')!==undefined));
}
console.log('Advertising passed: shared component order, 4 services, original catalogue, 8 closed FAQs and quote links on the advertising landing page.');
