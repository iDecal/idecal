import layouts from './faq-layouts.json';
export function faqLayoutForPath(pathname:string):'split'|'cards'{
 const path='/'+pathname.split(/[?#]/)[0].replace(/^\/+|\/+$/g,'')+'/';
 if(['//','/component/','/mau-component/'].includes(path))return 'split';
 const known=(layouts as Record<string,'split'|'cards'>)[path];if(known)return known;
 let value=0;for(const letter of path)value=(value+letter.charCodeAt(0))%2;return value===0?'split':'cards';
}
