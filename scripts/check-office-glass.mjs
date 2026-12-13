import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
const source=JSON.parse(fs.readFileSync('src/data/office-glass-original.json','utf8'));
const copy=JSON.parse(fs.readFileSync('src/data/office-glass-copy.json','utf8'));
const visuals=JSON.parse(fs.readFileSync('src/data/office-glass-visuals.json','utf8'));
const presentation=JSON.parse(fs.readFileSync('src/data/office-glass-presentation.json','utf8'));
const snapshot=JSON.parse(fs.readFileSync('docs/office-glass-source.json','utf8'));
const html=fs.readFileSync('dist/decal-dan-kinh-van-phong/index.html','utf8');
const document=parse(html);const nodes=[];function walk(n){nodes.push(n);for(const c of n.childNodes??[])walk(c)}walk(document);
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes??[]).filter(c=>!['script','style'].includes(c.tagName)).map(text).join('');
const normalize=value=>value.replace(/\s+/g,'');const main=nodes.find(n=>n.tagName==='main');const rendered=normalize(text(main));
assert.equal(source.sourceSha256,snapshot.sourceSha256);
assert.equal(text(nodes.find(n=>n.tagName==='h1')),copy.h1);
const sectionStart=source.tokens.findIndex(token=>token.type==='h2');
const sectionEnd=source.tokens.findIndex((token,index)=>index>sectionStart&&token.type==='h2');
const editedBlocks=new Set([...source.tokens.slice(sectionStart+1,sectionEnd).map(token=>token.text), ...source.tokens.filter(token=>['h1','h2'].includes(token.type)).map(token=>token.text)]);
// Owner authorized replacing only the long closing sales copy with a concise light CTA.
const sectionStarts=source.tokens.flatMap((token,index)=>token.type==='h2'?[index]:[]);
const whyBlocks=source.tokens.slice(sectionStarts[1]+1,sectionStarts[2]);
const contactStart=whyBlocks.findIndex(token=>token.text?.startsWith('Bạn cần báo giá'));
const closingBlocks=source.tokens.slice(sectionStarts[5]+1);
for(const token of [...whyBlocks.slice(contactStart),...closingBlocks])editedBlocks.add(token.text);
for(const block of snapshot.blocks)if(!editedBlocks.has(block))assert.ok(rendered.includes(normalize(block)),`Missing retained editorial block: ${block}`);
for(const heading of Object.values(copy.headings))assert.ok(nodes.some(node=>node.tagName==='h2'&&text(node)===heading),`Missing edited heading: ${heading}`);
for(const item of copy.audiences)assert.ok(rendered.includes(normalize(item.title))&&rendered.includes(normalize(item.text)),`Missing audience: ${item.title}`);
for(const item of presentation){
  assert.ok(rendered.includes(normalize(item.title))&&rendered.includes(normalize(item.intro)),`Missing solution: ${item.title}`);
  for(const point of item.points)assert.ok(rendered.includes(normalize(`${point.label}: ${point.text}`)),`Missing solution point: ${point.label}`);
  assert.ok(nodes.some(node=>node.tagName==='a'&&attr(node,'href')===item.href&&text(node).includes(item.action)),`Missing action: ${item.action}`);
}
assert.ok(!text(main).includes('👉'),'Remove hand emoji from public content');
for(const image of source.images)assert.ok(fs.existsSync('public'+image.src),'Keep original image archive');
for(const image of [...visuals.solutions,source.images[0],source.images[6]]){assert.ok(nodes.some(n=>n.tagName==='img'&&attr(n,'src')===image.src),`Missing selected image: ${image.src}`);assert.ok(fs.existsSync('public'+image.src));}
const benefitGrid = nodes.find(node => attr(node, 'id') === 'loi-ich-van-phong');
assert.ok(benefitGrid && attr(benefitGrid, 'class')?.split(' ').includes('solution-overview'), 'Office benefits use the V2 solutions grid');
const benefitList = benefitGrid.childNodes.find(node => node.tagName === 'ul');
assert.equal(benefitList?.childNodes.filter(node => node.tagName === 'li').length, 6);
for(const name of ['consultation','design','print-cut','installation'])assert.ok(nodes.some(n=>attr(n,'data-service-icon')===name&&n.childNodes.some(c=>c.tagName==='svg')),`Missing service icon: ${name}`);
const cardDetails=nodes.filter(n=>n.tagName==='details'&&(attr(n,'class')??'').split(' ').includes('office-card-details'));assert.equal(cardDetails.length,5);for(const item of cardDetails)assert.equal(attr(item,'open'),undefined);
assert.ok(!nodes.some(n=>n.tagName==='img'&&(attr(n,'class')??'').includes('office-service-photo')),'Service cards use vectors instead of photos');
const faqs=source.tokens.filter(t=>t.type==='faq');assert.equal(faqs.length,7);
for(const faq of faqs)assert.ok(nodes.some(n=>n.tagName==='summary'&&text(n).includes(faq.question)),`Missing question: ${faq.question}`);
const mainNodes=[];const collectMain=node=>{mainNodes.push(node);for(const child of node.childNodes??[])collectMain(child);};collectMain(main);
assert.ok(!mainNodes.some(n=>n.tagName==='details'&&attr(n,'open')!==undefined),'Main content FAQs and price notes must start closed');
assert.ok(nodes.some(n=>n.tagName==='table'),'Source price table is required');
assert.ok(nodes.some(n=>n.tagName==='link'&&attr(n,'rel')==='canonical'&&attr(n,'href')===source.sourceCanonical));
assert.ok(!html.includes('google.com/search?q=link-subpage-logo'),'Replace source placeholder with the real cutting service');
console.log(`Office glass passed: ${snapshot.blocks.length} archived source blocks, 5 concise solutions, ${source.images.length} archived source images, 5 solution photos and 4 service icons, keyword H1, edited headings, application contexts, original canonical, source table and ${faqs.length} closed FAQs.`);

const closing=nodes.find(node=>node.tagName==='section'&&attr(node,'aria-labelledby')==='office-cta-title');
assert.ok(closing,'Concise closing CTA is required');
const closingNodes=[];const collectClosing=node=>{closingNodes.push(node);for(const child of node.childNodes??[])collectClosing(child)};collectClosing(closing);
assert.equal(closingNodes.filter(node=>node.tagName==='p').length,1,'CTA keeps one concise paragraph');
assert.ok(closingNodes.some(node=>node.tagName==='a'&&attr(node,'href')==='/lien-he-idecal?dich-vu=thi-cong-decal'));
assert.ok(!closingNodes.some(node=>node.tagName==='a'&&attr(node,'href')==='https://zalo.me/0866077040'),'Closing CTA omits the Zalo button');
