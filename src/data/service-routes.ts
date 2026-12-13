import { catalogueCategoryPath, serviceMenu, thermalPath } from './navigation-paths';
import { productCategories } from './catalogue';
export { thermalPath };
export const thermalCanonical='https://idecal.vn'+thermalPath;
export const getServicePath=(slug:string)=>slug==='phim-cach-nhiet'?thermalPath:serviceMenu.find(service=>service.slug===slug)?.href ?? '/dich-vu/'+slug;
export const getMaterialPath = (slug: string) => {
  if (['phim-cach-nhiet', 'phim-cach-nhiet-nha-kinh'].includes(slug)) return thermalPath;
  if (productCategories.some(category => category.slug === slug && category.catalogueOnly)) return catalogueCategoryPath(slug);
  return '/' + slug;
};
