import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parse} from 'parse5';
import products from '../src/data/products.json' with {type:'json'};
import specs from '../src/data/film-specifications.json' with {type:'json'};
const all=n=>[n,...(n.childNodes??[]).flatMap(all)],attr=(n,key)=>n.attrs?.find(a=>a.name===key)?.value;
const path='/phim-cach-nhiet-nha-kinh/';
const nodes=all(parse(await readFile('dist'+path+'index.html','utf8')));
const catalogue=products.filter(p=>p.category==='phim-cach-nhiet'||p.slug.startsWith('phim-cach-nhiet-'));
const rows=nodes.filter(n=>attr(n,'data-thermal-item')!==undefined);assert.equal(rows.length,catalogue.length);
for(const p of catalogue)assert.ok(nodes.some(n=>n.tagName==='a'&&attr(n,'href')===`/san-pham/${p.slug}/`),p.slug);
for(const key of ['brand','kind','color','vlt','irr','uvr','tser','thickness'])assert.ok(nodes.some(n=>attr(n,'data-thermal-filter')===key),key);
for(const p of products.filter(p=>p.slug.startsWith('phim-cach-nhiet-'))){assert.equal(specs[p.slug].thicknessMil,2,p.slug);const page=await readFile(`dist/san-pham/${p.slug}/index.html`,'utf8');assert.ok(page.includes('2 mil'),p.slug);}
const redirects=await readFile('public/_redirects','utf8');for(const suffix of ['','/'])assert.ok(redirects.split('\n').includes(`/phim-cach-nhiet${suffix} ${path} 301`));
const legacy=await readFile('dist/phim-cach-nhiet/index.html','utf8');assert.ok(legacy.includes('noindex'));assert.ok(legacy.includes('rel="canonical" href="https://idecal.vn'+path+'"'));
assert.ok(!(await readFile('dist/sitemap.xml','utf8')).includes('<loc>https://idecal.vn/phim-cach-nhiet/</loc>'));
assert.ok(!nodes.some(n=>n.tagName==='a'&&attr(n,'href')==='/phim-cach-nhiet/'));
console.log(`Thermal catalogue passed: ${catalogue.length} products, eight filter dimensions, 2 mil heat films, canonical links and permanent legacy redirect.`);
