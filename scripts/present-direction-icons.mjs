import {parseFragment} from 'parse5';
const paths = {
  '→':'M5 12h14m-6-6 6 6-6 6', '←':'M19 12H5m6-6-6 6 6 6',
  '↓':'M12 5v14m-6-6 6 6 6-6', '↑':'M12 19V5m-6 6 6-6 6 6',
  '↗':'M5 19 19 5M5 5h14v14', '↘':'m5 5 14 14M5 19h14V5',
  '›':'m9 6 6 6-6 6', '‹':'m15 6-6 6 6 6',
};
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const walk=n=>[n,...(n.childNodes??[]).flatMap(walk)];
export function presentDirectionIcons(doc) {
  let changed=false;
  for(const node of walk(doc)) {
    if(node.nodeName!=='#text'||!/[→←↓↑↗↘›‹]/u.test(node.value))continue;
    let owner=node.parentNode;
    if(!owner||['script','style','textarea','title','option','code','pre'].includes(owner.tagName))continue;
    const iconOnly=/^\s*[→←↓↑↗↘›‹]\s*$/u.test(node.value);
    const inControl=['a','button'].includes(owner.tagName)||attr(owner,'aria-hidden')==='true';
    if(!inControl||(!iconOnly&&owner.tagName!=='a'))continue;
    const parts=node.value.split(/([→←↓↑↗↘›‹])/u).filter(Boolean).flatMap(part=>paths[part]
      ?parseFragment(`<svg class="site-direction-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[part]}"/></svg>`).childNodes
      :[{nodeName:'#text',value:part}]);
    const index=owner.childNodes.indexOf(node);owner.childNodes.splice(index,1,...parts);parts.forEach(n=>n.parentNode=owner);changed=true;
  }
  return changed;
}
