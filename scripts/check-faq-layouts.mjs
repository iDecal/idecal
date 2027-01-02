import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parse} from 'parse5';
import layouts from '../src/data/faq-layouts.json' with {type:'json'};
const all=n=>[n,...(n.childNodes??[]).flatMap(all)],attr=(n,key)=>n.attrs?.find(a=>a.name===key)?.value;
const canonicals=new Map();
for(const [route,layout] of Object.entries(layouts)){
 const nodes=all(parse(await readFile('dist'+route+'index.html','utf8')));
 const sections=nodes.filter(n=>attr(n,'data-service-faq')!==undefined);
 assert.ok(sections.length>0,route);
 for(const section of sections){
  assert.equal(attr(section,'data-faq-layout'),layout,route);
  assert.ok(all(section).some(n=>n.tagName==='details'),route);
  assert.ok(!all(section).some(n=>n.tagName==='details'&&attr(n,'open')!==undefined),`FAQ starts closed: ${route}`);
  const illustration=all(section).filter(n=>(attr(n,'class')??'').split(' ').includes('split-faq-image'));
  assert.equal(illustration.length,layout==='split'?1:0,route);
 }
 const canonical=attr(nodes.find(n=>n.tagName==='link'&&attr(n,'rel')==='canonical'),'href');
 if(canonicals.has(canonical))assert.equal(canonicals.get(canonical),layout,'Aliases share a layout');
 canonicals.set(canonical,layout);
 const ids=nodes.map(n=>attr(n,'id')).filter(Boolean);assert.equal(ids.length,new Set(ids).size,`Unique IDs ${route}`);
}
// Registry order uses lexical URL paths, independent of the filesystem/build order.
const lexical=[...canonicals.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0);
for(let i=0;i<lexical.length;i++)assert.equal(lexical[i][1],i%2?'cards':'split',lexical[i][0]);
const home=all(parse(await readFile('dist/index.html','utf8')));assert.ok(!home.some(n=>attr(n,'data-faq-layout')!==undefined),'Homepage FAQ remains unchanged');
const interior=all(parse(await readFile('dist/dich-vu-film-dan-noi-that/index.html','utf8')));
const benefits=interior.find(n=>attr(n,'id')==='loi-ich-film-noi-that');assert.ok(benefits);
assert.equal(all(benefits).filter(n=>n.tagName==='li').length,4);assert.ok(all(benefits).some(n=>(attr(n,'class')??'').includes('feature-photo')));
console.log(`FAQ layouts passed: ${canonicals.size} alternating canonical pages, consistent aliases, closed accordions, unchanged homepage and four V8 benefit cards.`);
