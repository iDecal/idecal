import {normalizeSearch} from '../lib/site-search';
for(const root of document.querySelectorAll<HTMLElement>('[data-thermal-catalogue]')){
 const form=root.querySelector<HTMLFormElement>('[data-thermal-filters]')!;
 const grid=root.querySelector<HTMLElement>('[data-film-products]')!;
 const items=Array.from(grid.querySelectorAll<HTMLElement>('[data-thermal-item]'));
 const filters=Array.from(form.querySelectorAll<HTMLSelectElement>('[data-thermal-filter]'));
 const search=form.querySelector<HTMLInputElement>('[data-thermal-search]')!;
 const sort=form.querySelector<HTMLSelectElement>('[data-thermal-sort]')!;
 const numeric=(item:HTMLElement,key:string)=>{const value=item.dataset[key];return value===undefined||value===''?null:Number(value);};
 function update(){
  const words=normalizeSearch(search.value).split(' ').filter(Boolean);let count=0;
  const sorted=[...items];if(sort.value)sorted.sort((a,b)=>{const ap=numeric(a,'price'),bp=numeric(b,'price');if(ap===null)return bp===null?0:1;if(bp===null)return -1;return sort.value==='asc'?ap-bp:bp-ap;});
  for(const item of sorted){let match=words.every(word=>normalizeSearch(item.dataset.search??'').includes(word));
   for(const filter of filters){const key=filter.dataset.thermalFilter!,value=filter.value;if(!value)continue;
    if(['brand','kind','color'].includes(key)){if(item.dataset[key]!==value)match=false;continue;}
    const number=numeric(item,key);
    if(key==='thickness'){if(value==='unknown'?number!==null:number!==Number(value))match=false;}
    else if(number===null)match=false;
    else if(key==='vlt'){if(value==='low'&&number>20||value==='medium'&&(number<=20||number>50)||value==='high'&&number<=50)match=false;}
    else if(number<Number(value))match=false;
   }
   item.hidden=!match;if(match)count++;grid.append(item);
  }
  root.querySelector('[data-thermal-status]')!.textContent=`${count} / ${items.length} sản phẩm`;
  (root.querySelector('[data-thermal-empty]') as HTMLElement).hidden=count>0;
 }
 const mobile=matchMedia('(max-width:767px)');
 function resetFilters(){search.value='';sort.value='';for(const filter of filters)filter.value='';update();}
 mobile.addEventListener('change',event=>{if(event.matches)resetFilters();});
 form.hidden=false;form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',update);form.addEventListener('reset',event=>{event.preventDefault();resetFilters();});update();
}
