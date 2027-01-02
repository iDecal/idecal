import {products,formatPrice} from './catalogue';
import specifications from './film-specifications.json';
import {catalogueFilms} from './thermal-catalogue';
const curated=new Map(catalogueFilms.map(film=>[film.productSlug,film]));
const colors:Record<string,string>={
 'phim-cach-nhiet-mau-khoi-trung-tinh':'Khói / đen','phim-cach-nhiet-mau-khoi-sang-p-k18':'Khói / đen','phim-cach-nhiet-mau-khoi-den-smoke-black':'Khói / đen',
 'phim-cach-nhiet-xanh-duong-phan-guong':'Xanh dương','phim-cach-nhiet-mau-bac-phan-guong':'Bạc','phim-cach-nhiet-xanh-nhat':'Xanh nhạt','phim-cach-nhiet-rsbd':'Xanh',
};
const number=(value:unknown)=>{if(typeof value==='number')return value;if(typeof value==='string'){const n=parseFloat(value.replace(',','.'));if(Number.isFinite(n))return n;}return null;};
export const thermalProducts=products.filter(p=>p.category==='phim-cach-nhiet'||p.slug.startsWith('phim-cach-nhiet-')).sort((a,b)=>{
 const ai=catalogueFilms.findIndex(f=>f.productSlug===a.slug),bi=catalogueFilms.findIndex(f=>f.productSlug===b.slug);return (ai<0?999:ai)-(bi<0?999:bi);
}).map(product=>{
 const existing=curated.get(product.slug);const specs=(specifications as Record<string,Record<string,number|string|null>>)[product.slug]??{};
 const vlt=number(specs.vlt??existing?.vlt),irr=number(specs.irr??existing?.ir),uvr=number(specs.uvr??existing?.uv),tser=number(specs.tser);
 const kind=product.slug.startsWith('bo-dung-cu')?'Dụng cụ':product.slug.startsWith('phim-bao-ve')?'Phim an toàn':'Phim cách nhiệt';
 const color=product.attributes['mau-sac']?.join(', ')||colors[product.slug]||'Chưa cập nhật';
 const src=product.images.find(src=>src.startsWith('/images/'))??product.images[0];
 return {product,kind,color,vlt,irr,uvr,tser,brand:product.brand.toLowerCase()==='icetouch'?'IceTouch':product.brand,
  film:{...existing,name:existing?.name??product.name,group:existing?.group??'other',vlt:vlt===null?'Chưa cập nhật':`${vlt}%`,ir:irr===null?'Chưa cập nhật':`${irr}%`,uv:uvr===null?'Chưa cập nhật':`${uvr}%`,description:existing?.description??product.description,price:product.price?`${formatPrice(product.price)}${kind==='Dụng cụ'?'':'/m²'}`:'Liên hệ báo giá',productSlug:product.slug,image:src,alt:product.imageMetadata?.find(i=>i.src===src)?.alt??product.name,href:`/san-pham/${product.slug}/`},thickness:specs.thicknessMil??null};
});
