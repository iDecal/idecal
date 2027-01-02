const get=(node,key)=>node.attrs?.find(attr=>attr.name===key)?.value??'';
const text=node=>node.nodeName==='#text'?node.value:['svg','style','script'].includes(node.tagName)?'':(node.childNodes??[]).map(text).join('');
const descendants=node=>[node,...(node.childNodes??[]).flatMap(descendants)];
const set=(node,name,value)=>{const attr=node.attrs.find(attr=>attr.name===name);if(attr)attr.value=value;else node.attrs.push({name,value});};
export function presentConsultationActions(nodes){
 let changed=false;
 for(const node of nodes){
  if(!['a','button'].includes(node.tagName))continue;
  const label=text(node).replace(/\s+/g,' ').trim();
  if(!/tư vấn/i.test(label)||label.length>150||descendants(node).some(n=>['img','h1','h2','h3','h4'].includes(n.tagName)))continue;
  const action=node.tagName==='button'||/btn|button|cta|action|primary|secondary|consultation|mobile-call-logo|tb-phone/.test(get(node,'class'));
  const directLabel=/^tư vấn/i.test(label)&&!/^#|\/blog\//.test(get(node,'href'));
  const contact=/^(?:https?:\/\/zalo\.me\/|tel:|\/lien-he-idecal(?:[/?#]|$))/.test(get(node,'href'));
  if(!action&&!contact&&!directLabel)continue;
  node.nodeName='a';node.tagName='a';node.attrs=node.attrs.filter(attr=>!['type','name','value','form','formaction','formmethod','onclick','aria-label'].includes(attr.name));
  set(node,'href','https://zalo.me/0866077040');set(node,'target','_blank');set(node,'rel','noopener noreferrer');set(node,'data-consultation-zalo','');
  node.childNodes=[{nodeName:'#text',value:'Tư vấn qua ZALO',parentNode:node}];changed=true;
 }
 return changed;
}
