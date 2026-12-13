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
