import type {Product,ProductCategory} from '../data/catalogue';
type Initial={products:Product[];categories:ProductCategory[]};
const initial:Initial=JSON.parse(document.querySelector('#product-manager-data')!.textContent!);
const get=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;
const form=get<HTMLFormElement>('product-form'),fields=get<HTMLFieldSetElement>('editor-fields');
const input=(name:string)=>form.elements.namedItem(name) as HTMLInputElement;
let products:Product[]=structuredClone(initial.products),original=structuredClone(products),selected:string|null=null,isNew=false,images:string[]=[],token='',sourceSha='',busy=false;
const uploads=new Map<string,{file:File;preview:string;published?:boolean}>();
const apiRoot='https://api.github.com/repos/iDecal/idecal';
const node=<K extends keyof HTMLElementTagNameMap>(tag:K,text?:string)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
const status=(text:string)=>{get('manager-status').textContent=text;};
const changed=()=>JSON.stringify(products)!==JSON.stringify(original);
const validImage=(src:string)=>/^\/images\/[\w\s./%()\-À-ỹ]+$/u.test(src)&&!src.includes('..')||/^https:\/\//i.test(src)&&(()=>{try{return !new URL(src).username&&!new URL(src).password;}catch{return false;}})();
const bytesBase64=(bytes:Uint8Array)=>{let value='';for(let i=0;i<bytes.length;i+=32768)value+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(value);};
async function api(path:string,method='GET',body?:unknown):Promise<any>{
 const response=await fetch(apiRoot+path,{method,headers:{Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 if(!response.ok){
  const detail=await response.json().catch(()=>({}));const reason=typeof detail.message==='string'?detail.message.slice(0,400):'';
  const step=path.startsWith('/git/refs/')?'cập nhật nhánh main':path.startsWith('/git/blobs')?'lưu ảnh hoặc dữ liệu':path.startsWith('/git/trees')?'chuẩn bị nội dung':path.startsWith('/git/commits')&&method==='POST'?'tạo lần lưu':'đọc dữ liệu GitHub';
  let advice='Vui lòng thử lại.';
  if(response.status===401)advice='GitHub token không hợp lệ hoặc đã hết hạn. Dùng token tạo tại GitHub, không dùng Cloudflare API Token.';
  else if(/protected|rules|signed|pull request/i.test(reason))advice='Quy tắc bảo vệ nhánh đang chặn việc lưu trực tiếp. Nhờ quản trị kho kiểm tra quy trình duyệt thay đổi của nhánh main.';
  else if(/rate limit/i.test(reason))advice='GitHub đang giới hạn số yêu cầu. Chờ một lúc rồi thử lại.';
  else if(response.status===403)advice='Token cần chọn Resource owner iDecal, kho idecal và Contents — Read and write. Nếu token Pending, cần được chủ sở hữu phê duyệt; tài khoản cũng phải có quyền ghi kho.';
  else if(response.status===409||response.status===422)advice='Kiểm tra thay đổi đồng thời hoặc quy tắc của kho trước khi thử lại.';
  else if(response.status===404)advice='Token chưa truy cập được kho hoặc nội dung được yêu cầu. Kiểm tra đúng chủ sở hữu và kho đã chọn.';
  throw Error(`Không thể ${step} (GitHub ${response.status}). ${advice}${reason?' GitHub trả về: '+reason:''}`);
 }return response.json();
}
function refresh(){
 const query=get<HTMLInputElement>('search-products').value.toLocaleLowerCase('vi');const category=get<HTMLSelectElement>('filter-category').value;
 const list=get('product-list');list.replaceChildren();
 const filtered=products.filter(p=>(!category||p.category===category)&&(`${p.name} ${p.code}`.toLocaleLowerCase('vi').includes(query)));
 get('product-count').textContent=`${filtered.length} / ${products.length} sản phẩm`;
 for(const product of filtered){const button=node('button');button.type='button';button.className='product-row';button.disabled=busy;button.setAttribute('aria-pressed',String(product.slug===selected));
 const image=node('img');image.src=uploads.get(product.images[0])?.preview??product.images[0]??'';image.alt='';image.loading='lazy';image.addEventListener('error',()=>{image.hidden=true;image.after(node('small','Chưa tải được ảnh'));});
 const label=node('span',product.name);label.append(node('small',`${product.code||'Chưa có mã'} · ${initial.categories.find(c=>c.slug===product.category)?.name??product.category}`));button.append(image,label);button.addEventListener('click',()=>openProduct(product));list.append(button);}
 const changes=get('change-list');changes.replaceChildren();
 for(const p of products){const before=original.find(o=>o.slug===p.slug);if(!before)changes.append(node('li',`Thêm — ${p.name}`));else if(JSON.stringify(before)!==JSON.stringify(p))changes.append(node('li',`Cập nhật — ${p.name}`));}
 for(const p of original)if(!products.some(o=>o.slug===p.slug))changes.append(node('li',`Xóa — ${p.name}`));
 if(!changes.children.length)changes.append(node('li','Chưa có thay đổi.'));
 get<HTMLButtonElement>('publish-products').disabled=!token||!changed()||busy;get<HTMLButtonElement>('discard-changes').disabled=!changed()||busy;get<HTMLButtonElement>('new-product').disabled=!token||busy;fields.disabled=!token||busy;
}
let editorSnapshot='';
const snapshot=()=>JSON.stringify([...new FormData(form)].map(([k,v])=>[k,typeof v==='string'?v:'']))+JSON.stringify(images);
const editorDirty=()=>!form.hidden&&snapshot()!==editorSnapshot;
function canLeave(){return !editorDirty()||confirm('Thông tin đang nhập chưa được lưu vào bản nháp. Bỏ phần đang nhập?');}
function openProduct(product:Product,newProduct=false){if(!canLeave())return;selected=product.slug;isNew=newProduct;form.hidden=false;get('editor-empty').hidden=true;
 for(const name of ['name','slug','category','subcategory','brand','code','description'])input(name).value=String(product[name as keyof Product]??'');
 input('price').value=product.price===null?'':String(product.price);input('paragraphs').value=product.paragraphs.join('\n\n');input('uses').value=product.uses.join('\n');input('attributes').value=JSON.stringify(product.attributes??{},null,2);input('inStock').checked=product.inStock!==false;input('slug').readOnly=!newProduct;
 images=[...product.images];get('editor-title').textContent=newProduct?'Sản phẩm mới':product.name;get<HTMLButtonElement>('delete-product').hidden=newProduct;renderImages();editorSnapshot=snapshot();refresh();
}
function renderImages(){const list=get('image-list');list.replaceChildren();images.forEach((src,index)=>{const row=node('div');row.className='image-row';const image=node('img');image.src=uploads.get(src)?.preview??src;image.alt=`Ảnh ${index+1}`;image.addEventListener('error',()=>{image.hidden=true;image.after(node('small','Chưa tải được ảnh'));});const detail=node('div');detail.append(node('p',index===0?'Ảnh đại diện':`Ảnh ${index+1}`),node('small',src));row.append(image,detail);for(const [label,action,disabled] of [['↑',()=>{[images[index-1],images[index]]=[images[index],images[index-1]];renderImages();},index===0],['↓',()=>{[images[index+1],images[index]]=[images[index],images[index+1]];renderImages();},index===images.length-1],['Bỏ ảnh',()=>{images.splice(index,1);renderImages();},false]] as const){const button=node('button',label);button.type='button';button.disabled=disabled||!token;button.setAttribute('aria-label',`${label==='↑'?'Đưa ảnh lên':label==='↓'?'Đưa ảnh xuống':'Bỏ ảnh'} ${index+1}`);button.onclick=action;row.append(button);}list.append(row);});}
get<HTMLFormElement>('connect-form').addEventListener('submit',async event=>{event.preventDefault();if(busy)return;const keepDraft=changed()||editorDirty();const previousToken=token;busy=true;token=get<HTMLInputElement>('github-token').value.trim();get<HTMLInputElement>('github-token').value='';refresh();try{
 const [repo,data]=await Promise.all([api(''),api('/contents/src/data/products.json?ref=main')]);if(!repo.permissions?.push)throw Error('Tài khoản này chưa có quyền ghi kho iDecal/idecal.');
 if(keepDraft){if(data.sha!==sourceSha)throw Error('Sản phẩm trên GitHub đã thay đổi. Bản nháp được giữ lại; cần đối chiếu trước khi xuất bản.');get('connection-status').textContent='Đã thay token. Các bản nháp và ảnh đang chọn được giữ nguyên.';status('Có thể thử xuất bản lại bằng token mới.');return;}
 const decoded=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(data.content.replace(/\s/g,'')),c=>c.charCodeAt(0))));if(!Array.isArray(decoded))throw Error('Dữ liệu sản phẩm không hợp lệ.');
 products=decoded.map(p=>({...p,price:p.price??null,paragraphs:p.paragraphs??[],uses:p.uses??[],images:p.images??[],attributes:p.attributes??{}}));original=structuredClone(products);sourceSha=data.sha;form.hidden=true;editorSnapshot='';selected=null;get('editor-empty').hidden=false;get('connection-status').textContent='Đã kết nối GitHub. Danh sách đã được tải mới từ nhánh main.';get<HTMLButtonElement>('disconnect').hidden=false;status('Bạn có thể chỉnh sửa và lưu bản nháp.');
 }catch(error){token=previousToken;get('connection-status').textContent=(error as Error).message;}finally{busy=false;refresh();}});
get('disconnect').onclick=()=>{if(busy||!canLeave()||changed()&&!confirm('Ngắt kết nối và hủy các bản nháp?'))return;token='';products=structuredClone(original);form.hidden=true;selected=null;editorSnapshot='';get('editor-empty').hidden=false;get('connection-status').textContent='Đã ngắt kết nối.';get('disconnect').hidden=true;clearUploads();refresh();};
for(const id of ['search-products','filter-category'])get(id).addEventListener('input',refresh);
get('new-product').onclick=()=>{openProduct({slug:'',name:'',category:initial.categories[0].slug,subcategory:'',brand:'iDecal',code:'',description:'',price:null,paragraphs:[],images:[],attributes:{},uses:[]},true);input('name').focus();};
input('name').addEventListener('input',()=>{if(isNew)input('slug').value=input('name').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');});
form.addEventListener('submit',event=>{event.preventDefault();if(!token||busy||!form.reportValidity())return;try{const slug=input('slug').value.trim();if(!input('name').value.trim()||!input('description').value.trim())throw Error('Tên và mô tả sản phẩm không được để trống.');if(isNew&&products.some(p=>p.slug===slug))throw Error('Đường dẫn này đã có sản phẩm. Hãy chọn tên khác.');if(!images.length)throw Error('Vui lòng thêm ít nhất một ảnh sản phẩm.');if(images.some(src=>!validImage(src)))throw Error('Ảnh phải dùng HTTPS hoặc đường dẫn /images/.');
 const attributes=JSON.parse(input('attributes').value||'{}');if(!attributes||Array.isArray(attributes)||typeof attributes!=='object'||Object.values(attributes).some(v=>!Array.isArray(v)||v.some(t=>typeof t!=='string')))throw Error('Thuộc tính cần là đối tượng JSON, mỗi thuộc tính là một danh sách chữ.');
 const before=isNew?{}:products.find(p=>p.slug===selected)!;const product={...before,slug,name:input('name').value.trim(),category:input('category').value,subcategory:input('subcategory').value.trim(),brand:input('brand').value.trim(),code:input('code').value.trim(),price:input('price').value===''?null:Number(input('price').value),inStock:input('inStock').checked,description:input('description').value.trim(),paragraphs:input('paragraphs').value.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean),uses:input('uses').value.split('\n').map(s=>s.trim()).filter(Boolean),images:[...images],attributes} as Product;
 if(product.imageMetadata)product.imageMetadata=product.imageMetadata.filter(i=>images.includes(i.src));if(isNew)products.push(product);else products[products.findIndex(p=>p.slug===selected)]=product;editorSnapshot=snapshot();openProduct(product);status('Đã lưu vào bản nháp. Xem lại thay đổi bên dưới rồi xuất bản.');}catch(error){status((error as Error).message);}});
get('delete-product').onclick=()=>{if(!token||busy)return;const p=products.find(p=>p.slug===selected);if(!p||!confirm(`Xóa “${p.name}”? Sau khi xuất bản, đường dẫn sản phẩm sẽ không còn hoạt động.`))return;products=products.filter(p=>p.slug!==selected);form.hidden=true;selected=null;editorSnapshot='';get('editor-empty').hidden=false;status('Đã đánh dấu xóa trong bản nháp.');refresh();};
get<HTMLInputElement>('image-upload').onchange=async event=>{const files=Array.from((event.target as HTMLInputElement).files??[]);for(const file of files){if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)||file.size>5*1024*1024){status('Chỉ nhận JPG, PNG, WebP, AVIF và tối đa 5 MB mỗi ảnh.');continue;}try{const bitmap=await createImageBitmap(file);bitmap.close();const ext=({'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/avif':'avif'} as Record<string,string>)[file.type];const path=`/images/uploads/product-${crypto.randomUUID()}.${ext}`;uploads.set(path,{file,preview:URL.createObjectURL(file)});images.push(path);}catch{status('Không đọc được ảnh đã chọn. Vui lòng chọn ảnh khác.');}}get<HTMLInputElement>('image-upload').value='';renderImages();};
get('add-image-url').onclick=()=>{const value=get<HTMLInputElement>('image-url').value.trim();if(!validImage(value)){status('Dùng đường dẫn /images/ hoặc địa chỉ HTTPS hợp lệ.');return;}images.push(value);get<HTMLInputElement>('image-url').value='';renderImages();};
function clearUploads(){for(const u of uploads.values())URL.revokeObjectURL(u.preview);uploads.clear();}
get('discard-changes').onclick=()=>{if(busy||!confirm('Hủy tất cả thay đổi chưa xuất bản?'))return;products=structuredClone(original);form.hidden=true;selected=null;editorSnapshot='';get('editor-empty').hidden=false;clearUploads();refresh();status('Đã hủy bản nháp.');};
get('publish-products').onclick=async()=>{if(!token||busy||!changed())return;if(editorDirty()){status('Hãy lưu thông tin đang nhập vào bản nháp trước khi xuất bản.');return;}if(!confirm('Xuất bản các thay đổi trong danh sách vào website iDecal?'))return;busy=true;refresh();get('commit-link').hidden=true;try{
 status('Đang kiểm tra phiên bản mới nhất…');const ref=await api('/git/ref/heads/main');const current=await api('/contents/src/data/products.json?ref='+ref.object.sha);if(current.sha!==sourceSha)throw Error('Sản phẩm trên GitHub đã thay đổi. Hãy ghi lại bản nháp, hủy bản nháp và kết nối lại để tránh ghi đè dữ liệu mới.');
 const parent=await api('/git/commits/'+ref.object.sha);const tree:{path:string;mode:string;type:string;sha:string}[]=[];
 const used=new Set(products.flatMap(p=>p.images));for(const [path,upload] of uploads){if(!used.has(path)||upload.published)continue;status('Đang tải ảnh '+(tree.length+1)+'…');const blob=await api('/git/blobs','POST',{content:bytesBase64(new Uint8Array(await upload.file.arrayBuffer())),encoding:'base64'});tree.push({path:'public'+path,mode:'100644',type:'blob',sha:blob.sha});}
 const blob=await api('/git/blobs','POST',{content:JSON.stringify(products,null,2)+'\n',encoding:'utf-8'});tree.push({path:'src/data/products.json',mode:'100644',type:'blob',sha:blob.sha});const newTree=await api('/git/trees','POST',{base_tree:parent.tree.sha,tree});const commit=await api('/git/commits','POST',{message:'Update products and photos from iDecal manager',tree:newTree.sha,parents:[ref.object.sha]});
 await api('/git/refs/heads/main','PATCH',{sha:commit.sha,force:false});original=structuredClone(products);sourceSha=blob.sha;for(const [path,upload] of uploads)if(used.has(path))upload.published=true;renderImages();const link=get<HTMLAnchorElement>('commit-link');link.href='https://github.com/iDecal/idecal/commit/'+commit.sha;link.hidden=false;status('Đã lưu sản phẩm và ảnh lên GitHub. Cloudflare Pages sẽ triển khai tự động trong vài phút. Bạn có thể xem lần lưu bên dưới.');
 }catch(error){status((error as Error).message+' Bản nháp vẫn còn trong tab này.');}finally{busy=false;refresh();}};
window.addEventListener('beforeunload',event=>{if(changed()||editorDirty()||busy){event.preventDefault();event.returnValue='';}});
refresh();
