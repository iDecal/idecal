import imageSeo from '../src/data/image-seo.json' with {type:'json'};
import districtArticles from '../src/data/district-zip-articles.json' with {type:'json'};
const expectedImageAlt=src=>imageSeo.find(image=>image.src===decodeURIComponent(src))?.alt;
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const decode=value=>value.replace(/&#x([0-9a-f]+);/gi,(_,v)=>String.fromCodePoint(parseInt(v,16))).replace(/&#(\d+);/g,(_,v)=>String.fromCodePoint(Number(v))).replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&nbsp;',' ');
const normalize=value=>decode(value).replace(/\s+/g,' ').trim();
const redirects=await readFile('public/_redirects','utf8');const sitemap=await readFile('dist/sitemap.xml','utf8');
for(const number of [1,3,4,'tan-binh']){
 const proof=JSON.parse(await readFile(`docs/quan-${number}-original-content.json`,'utf8'));
 const html=await readFile(`dist${new URL(proof.originalUrl).pathname}index.html`,'utf8');
 const className=number==='tan-binh'?'tb':`q${number}`;
 const body=html.match(new RegExp(`<article class="${className}-page">([\\s\\S]*?)<\\/article>`))?.[1];assert.ok(body);
 const normalizeSource = value => number === 'tan-binh' ? normalize(value).replaceAll(' – ', ' - ') : normalize(value);
 // The migrated Markdown uses HTML list markers instead of literal step numbers.
 const numberedBody = number === 'tan-binh' ? body.replace(/<ol(?: start="(\d+)")?>([\s\S]*?)<\/ol>/g, (_, start, items) => {
  let step = Number(start ?? 1);
  return items.replace(/<li>/g, () => `<li>${step++}. `);
 }) : body;
 const visible=normalizeSource(numberedBody.replace(/<[^>]*>/g,' '));let cursor=0;
 for (const node of proof.textNodes) {
  const consultationLabels = {'Tư vấn ngay':'Tư vấn qua ZALO','Tư vấn Zalo':'Tư vấn qua ZALO'};
  const expected = normalizeSource(consultationLabels[node] ?? node);
  // The merged Quận 1 hero groups its quote button with the other actions.
  if (number === 1 && node === 'Xem báo giá ngay!') {
   assert.ok(visible.includes(expected));
   continue;
  }
  const index = visible.indexOf(expected, cursor);
  assert.ok(index >= cursor, `Q${number}: missing/reordered original text: ${expected}`);
  cursor = index + expected.length;
 }
 for(const id of proof.headingIds)assert.ok(body.includes(`id="${id}"`),`Q${number} heading ${id}`);
 for(const image of proof.images){assert.ok(body.includes(`src="${image.src}"`));assert.ok(body.includes((expectedImageAlt(image.src)??image.alt).replaceAll('&','&amp;').replaceAll('"','&quot;')));}
 assert.ok(normalize(html.match(/<title>(.*?)<\/title>/s)[1]).includes(proof.title));assert.ok(html.includes(`<link rel="canonical" href="${proof.originalUrl}"`));assert.ok(sitemap.includes(`<loc>${proof.originalUrl}</loc>`));
 const originalPath=new URL(proof.originalUrl).pathname;assert.ok(!redirects.split('\n').some(line=>line.startsWith(originalPath+' ')||line.startsWith(originalPath.replace(/\/$/,'')+' ')));
 assert.ok(!body.includes('wp-admin'));assert.ok(!body.includes('fluent_form_ff_form'));assert.ok(!body.includes('local-related-posts'));assert.ok(!body.includes('class="local-photo-projects"'));
 console.log(`Quận ${number} passed: ${proof.textNodes.length} original editorial text blocks, ${proof.images.length} images, original headings/title/canonical and distinct q${number} layout.`);
}

const districtArticleRoutes = {
 'quan-2': '/vi-tri/decal-dan-kinh-quan-2/',
 'quan-7': '/khu-vuc/tp-hcm/quan-7/',
 'quan-9': '/khu-vuc/tp-hcm/thanh-pho-thu-duc/',
 'quan-10': '/khu-vuc/tp-hcm/quan-10/',
 'quan-binh-thanh': '/khu-vuc/tp-hcm/quan-binh-thanh/',
};
for (const [area, article] of Object.entries(districtArticles)) {
 const route = districtArticleRoutes[area];
 const html = await readFile(`dist${route}index.html`, 'utf8');
 const imported = html.match(/<article class="area-article"[^>]*>[\s\S]*?<\/article>/)?.[0];
 assert.ok(imported, `Missing ZIP article ${area}`);
 const visible = normalize(imported.replace(/<[^>]*>/g,' '));
 assert.ok(visible.includes(article.title), `Missing title ${area}`);
 if (article.hero) {
  for (const line of article.introHtml.matchAll(/<p>(.*?)<\/p>/g)) {
   const original = normalize(line[1].replace(/<[^>]*>/g, ' ')).replace(/^Tư vấn:\s*0866[-.\s]*077[-.\s]*040$/, 'Tư vấn qua ZALO');
   assert.ok(visible.includes(original), `Missing original hero copy ${area}: ${original}`);
  }
 }
 for (const section of article.sections) {
  assert.ok(imported.includes(`id="${section.id}"`), `Missing ZIP heading ${area}: ${section.title}`);
  assert.ok(visible.includes(section.title));
 }
 const photos = [article.image.src, ...article.sections.flatMap(({html = '', benefits}) =>
  benefits ? [benefits.image.src] : [...html.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]))];
 for (const photo of photos) {
  assert.ok(imported.includes(`src="${photo}"`), `Missing photo ${photo}`);
  await readFile(`dist${photo}`);
 }
 assert.ok(html.includes(`rel="canonical" href="https://idecal.vn${route}"`), `Canonical ${area}`);
 assert.ok(sitemap.includes(`<loc>https://idecal.vn${route}</loc>`));
 const sourcePath = new URL(article.source).pathname;
 const target = area === 'quan-9' ? `${route}#quan-9` : route;
 assert.ok(redirects.split('\n').includes(`${sourcePath} ${target} 301`), `Redirect for ${area}`);
}
console.log('ZIP district articles passed: content, photos, canonical routes and legacy URL redirects.');

const rules=new Map(redirects.split('\n').filter(line=>line&&!line.startsWith('#')).map(line=>line.split(/\s+/)).map(([source,target])=>[source,target]));
const imported=JSON.parse(await readFile('docs/wordpress-blog-import.json','utf8'));
for (const post of imported.posts) {
 const route = `/blog/${post.slug}/`;
 const amp = route + 'amp';
 if (rules.has(amp)) assert.equal(rules.get(amp), rules.get(route) ?? route, `Preserve canonical WordPress AMP destination: ${post.slug}`);
}
