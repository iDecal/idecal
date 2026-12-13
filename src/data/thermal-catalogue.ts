import { products } from './catalogue';
import films from './thermal-landing-films.json';

const catalogueBySlug = new Map(products.map(product => [product.slug, product]));
export const catalogueFilms = films.flatMap(film => {
  const product = catalogueBySlug.get(film.productSlug);
  if (!product) return [];
  const image = product.images.find(src => src.startsWith('/images/')) ?? product.images[0];
  const alt = product.imageMetadata?.find(item => item.src === image)?.alt ?? product.name;
  return [{ ...film, image, alt, href: `/san-pham/${product.slug}` }];
});

const comparisonFilms = catalogueFilms.filter(film => [
  'phim-cach-nhiet-xanh-duong-phan-guong',
  'phim-cach-nhiet-icetouch',
  'phim-cach-nhiet-xanh-nhat',
].includes(film.productSlug));

export const thermalComparison = {
  models: comparisonFilms.map(({ name, href }) => ({ name, href })),
  rows: [
    { label: 'Độ truyền sáng (VLT)', values: comparisonFilms.map(film => film.vlt) },
    { label: 'Cản tia UV', values: comparisonFilms.map(film => film.uv.replace('.', ',')) },
    { label: 'Cản tia hồng ngoại (IR)', values: comparisonFilms.map(film => film.ir) },
    { label: 'Đặc điểm', values: comparisonFilms.map(film => film.description) },
  ],
};
