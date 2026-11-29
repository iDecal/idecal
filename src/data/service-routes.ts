import { serviceMenu } from './navigation-paths';
export const thermalPath='/phim-cach-nhiet-nha-kinh/';
export const thermalCanonical='https://idecal.vn'+thermalPath;
export const getServicePath=(slug:string)=>slug==='phim-cach-nhiet'?thermalPath:serviceMenu.find(service=>service.slug===slug)?.href ?? '/dich-vu/'+slug;
export const getMaterialPath=(slug:string)=>['phim-cach-nhiet','phim-cach-nhiet-nha-kinh'].includes(slug)?thermalPath:'/'+slug;
