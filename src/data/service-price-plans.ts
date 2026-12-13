import pricing from './service-pricing.json';

const illustrations: Record<string, { image: string; unit: string }> = {
  'decal-mo': { image: '/images/van-phong/giai-phap-decal-mo.webp', unit: 'm²' },
  'film-noi-that': { image: '/images/Banner/film-dan-noi-that-van-go.webp', unit: 'm' },
  'phim-cach-nhiet': { image: '/images/van-phong/giai-phap-cach-nhiet.webp', unit: 'm²' },
};

export const servicePricePlans = pricing.groups.flatMap(group => {
  const illustration = illustrations[group.id];
  if (!illustration) return [];

  const pricedRows = group.rows.filter(([, price]) => price !== 'Chưa cập nhật');
  const firstPrice = pricedRows[0]?.[1];
  if (!firstPrice) return [];

  return [{
    title: group.title,
    price: firstPrice,
    ...illustration,
    items: pricedRows.slice(0, 3).map(([label, detail]) => ({ label, detail })),
    href: `/bang-gia/#gia-${group.id}`,
    featured: group.id === 'film-noi-that',
  }];
});

export const servicePricingDescription = pricing.intro;
