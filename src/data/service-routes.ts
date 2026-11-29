import { serviceMenu, thermalPath } from './navigation-paths';
export { thermalPath };
export const thermalCanonical='https://idecal.vn'+thermalPath;
export const getServicePath=(slug:string)=>slug==='phim-cach-nhiet'?thermalPath:serviceMenu.find(service=>service.slug===slug)?.href ?? '/dich-vu/'+slug;
export const getMaterialPath=(slug:string)=>['phim-cach-nhiet','phim-cach-nhiet-nha-kinh'].includes(slug)?thermalPath:'/'+slug;
