import assert from 'node:assert/strict';
import {parse,parseFragment} from 'parse5';
import {readFile,readdir} from 'node:fs/promises';
import {presentConsultationActions} from './present-consultation-actions.mjs';
import {presentActionButtons} from './present-action-buttons.mjs';
const all=node=>[node,...(node.childNodes??[]).flatMap(all)],attr=(node,key)=>node.attrs?.find(a=>a.name===key)?.value;
const text=node=>node.nodeName==='#text'?node.value:(node.childNodes??[]).map(text).join('');
const fixture=parseFragment('<form><button type="submit" name="dich-vu" value="tu-van-san-pham" class="product-order-action">Tư vấn</button><button type="submit">Đặt thi công</button></form><a class="btn-primary-solid" href="/lien-he-idecal/">Nhận tư vấn &amp; báo giá</a><a href="/blog/tu-van/">Tư vấn chọn vật liệu</a><p>Tư vấn theo nhu cầu</p>');
const nodes=all(fixture);presentConsultationActions(nodes);presentActionButtons(nodes);
const consultations=all(fixture).filter(n=>attr(n,'data-consultation-zalo')!==undefined);assert.equal(consultations.length,2);
for(const node of consultations){assert.equal(node.tagName,'a');assert.equal(attr(node,'href'),'https://zalo.me/0866077040');assert.equal(text(node),'Tư vấn qua ZALO');assert.equal(attr(node,'target'),'_blank');assert.equal(attr(node,'type'),undefined);}
assert.ok(all(fixture).some(n=>n.tagName==='button'&&text(n)==='Đặt thi công'));
assert.ok(all(fixture).some(n=>n.tagName==='a'&&attr(n,'href')==='/blog/tu-van/'&&text(n)==='Tư vấn chọn vật liệu'));
const files=async dir=>(await Promise.all((await readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?files(dir+'/'+e.name):[dir+'/'+e.name]))).flat();let count=0;
for(const file of (await files('dist')).filter(f=>f.endsWith('.html'))){for(const node of all(parse(await readFile(file,'utf8'))).filter(n=>attr(n,'data-consultation-zalo')!==undefined)){assert.equal(node.tagName,'a',file);assert.equal(attr(node,'href'),'https://zalo.me/0866077040',file);assert.equal(text(node).trim(),'Tư vấn qua ZALO',file);count++;}}
assert.ok(count>100);console.log(`Consultation passed: ${count} Zalo links, direct product handoff, preserved booking button and editorial links.`);
