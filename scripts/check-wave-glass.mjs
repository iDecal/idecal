import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {parse} from 'parse5';
import {getImageSeo} from '../src/data/image-seo.ts';
const source=JSON.parse(await readFile('src/data/wave-glass-original.json','utf8'));
const proof=JSON.parse(await readFile('docs/wave-glass-source.json','utf8'));
const html=await readFile('dist/decal-dan-kinh-3d-van-song/index.html','utf8');
const nodes=[];
function walk(node){nodes.push(node);for(const child of node.childNodes??[])walk(child);}
walk(parse(html));
const attr=(node,key)=>node.attrs?.find(item=>item.name===key)?.value;
const text=node=>['script','style'].includes(node.tagName)?'':node.nodeName==='#text'?node.value:(node.childNodes??[]).map(text).join('');
const normalize=value=>value.replace(/\s+/g,'');
const main=nodes.find(node=>node.tagName==='main');
const mainNodes=nodes.filter(node=>{for(let parent=node;parent;parent=parent.parentNode)if(parent===main)return true;return false;});
const rendered=normalize(text(main));
assert.equal(source.sourceSha256,proof.sourceSha256);
assert.equal(nodes.filter(node=>node.tagName==='h1').length,1);
assert.equal(text(nodes.find(node=>node.tagName==='h1')),proof.title);
const priceLabels=proof.prices.map(price=>price.replace(/^Giá từ /,'Chỉ từ '));
for(const leaf of proof.sourceTextNodes){
 const index=proof.prices.indexOf(leaf);
 const expected=leaf==='Tư vấn sản phẩm & dịch vụ'?'Tư vấn qua ZALO':index===-1?leaf:priceLabels[index];
 assert.ok(rendered.includes(normalize(expected)),'Missing source text: '+expected);
}
assert.equal(source.cards.length,3);
const prices=nodes.filter(node=>(attr(node,'class')??'').split(' ').includes('wave-price')).map(text);
assert.deepEqual(prices,priceLabels,'Preserve all three price amounts with the updated prefix');
const sampleImages=new Set(source.gallery.images.map(image=>image.src));
const retainedImages=proof.images.filter(image=>!sampleImages.has(image.src));
const images=nodes.filter(node=>node.tagName==='img'&&retainedImages.some(image=>image.src===attr(node,'src')));
assert.equal(images.length,retainedImages.length);
const installationImages=mainNodes.filter(node=>node.tagName==='img'&&attr(node.parentNode,'data-upload-photo')!==undefined);
assert.equal(installationImages.length,6);
for(const image of installationImages) assert.match(attr(image,'src'),/^\/images\/cong-trinh-thuc-te\/(25|26|27|28|29|30)-film-van-song-vach-kinh-/);
assert.equal(proof.images.filter(image=>image.source==='background').length,3);
for(const image of retainedImages){
 const actual=images.find(node=>attr(node,'src')===image.src);
 assert.ok(actual,'Missing source image, including CSS/lazy image: '+image.src);
 const metadata=getImageSeo(image.src,image.alt);
 assert.equal(attr(actual,'alt'),metadata.alt);
 assert.equal(attr(actual,'title'),metadata.title);
}
// The page outline is navigation. Count the five FAQ summaries independently.
assert.equal(mainNodes.filter(node=>node.tagName==='summary'&&attr(node.parentNode,'data-page-outline')===undefined).length,5);
assert.ok(!mainNodes.some(node=>node.tagName==='details'&&attr(node,'open')!==undefined));
for(const question of proof.questions)assert.ok(mainNodes.some(node=>node.tagName==='summary'&&text(node).includes(question)));
assert.ok(nodes.some(node=>node.tagName==='link'&&attr(node,'rel')==='canonical'&&attr(node,'href')===proof.sourceCanonical));
const schemas=nodes.filter(node=>node.tagName==='script'&&attr(node,'type')==='application/ld+json').flatMap(node=>{const data=JSON.parse((node.childNodes??[]).map(child=>child.value??'').join(''));return data['@graph']??[data];});
const faq=schemas.find(item=>item['@type']==='FAQPage');
assert.equal(faq.mainEntity.length,5);
for(const item of faq.mainEntity){assert.ok(rendered.includes(normalize(item.name)));assert.ok(rendered.includes(normalize(item.acceptedAnswer.text)));}
assert.ok(!/greenshift|gs-accordion-item__title|wp-admin/i.test(html),'Do not import saved scripts or admin forms');
assert.ok(!mainNodes.some(node=>node.tagName==='form'),'Do not import forms into the page content');
for(const link of source.linkMap){
 const path=new URL(link.resolved,'https://idecal.vn').pathname.replace(/\/$/,'');
 assert.ok((await stat('dist'+path+'/index.html')).isFile(),'Imported link must resolve: '+link.resolved);
}
const redirects=await readFile('public/_redirects','utf8');
assert.ok(redirects.includes('/dich-vu/decal-mo-3d-van-song/ /decal-dan-kinh-3d-van-song/ 301'));
assert.ok(redirects.includes('/decal-mo-3d-van-song /san-pham/decal-mo-3d-van-song/ 301'),'Keep the separate product route');
assert.match(await readFile('dist/san-pham/index.html','utf8'), /data-product-id="decal-mo-3d-van-song"[^>]*data-category="decal-dan-kinh-octki"/);
assert.ok((await readFile('dist/sitemap.xml','utf8')).includes('<loc>'+proof.sourceCanonical+'</loc>'));
console.log('Wave glass passed: '+proof.sourceTextNodes.length+' original text nodes, 3 models/prices, retained product images and 6 installation photos, 5 closed FAQs, canonical, sitemap and working internal links.');
