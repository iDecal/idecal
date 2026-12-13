import pricing from '../data/service-pricing.json';

const illustrations: Record<string, { image: string; unit: string }> = {
  'decal-mo': { image: '/images/van-phong/giai-phap-decal-mo.webp', unit: 'm²' },
  'film-noi-that': { image: '/images/Banner/film-dan-noi-that-van-go.webp', unit: 'm' },
  'phim-cach-nhiet': { image: '/images/van-phong/giai-phap-cach-nhiet.webp', unit: 'm²' },
};

export const samplePlans = pricing.groups.flatMap(group => {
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
    href: '/bang-gia/',
    featured: group.id === 'film-noi-that',
  }];
});

export const samplePricingDescription = pricing.intro;

export const sampleReviews = [
  {
    quote: 'Mẫu decal mờ tạo thêm riêng tư cho phòng họp mà vẫn giữ được ánh sáng tự nhiên.',
    name: 'Ví dụ cho văn phòng',
    image: { src: '/images/van-phong/office-glass-01.webp', alt: 'Vách kính văn phòng dán decal mờ', width: 881, height: 768 },
  },
  {
    quote: 'Phim được chọn theo hướng nắng và mức độ giữ sáng phù hợp với không gian.',
    name: 'Ví dụ cho cửa kính',
    image: { src: '/images/van-phong/giai-phap-cach-nhiet.webp', alt: 'Kính công trình sử dụng phim cách nhiệt', width: 640, height: 400 },
  },
  {
    quote: 'Mẫu vân sóng phù hợp với vách kính cần tạo điểm nhấn cho không gian.',
    name: 'Ví dụ cho vách kính trang trí',
    image: { src: '/images/van-phong/giai-phap-film-van-song.webp', alt: 'Kính sử dụng film trang trí vân sóng', width: 640, height: 400 },
  },
  {
    quote: 'Decal in giúp đưa hình ảnh và thông điệp lên kính một cách liền mạch.',
    name: 'Ví dụ cho showroom',
    image: { src: '/images/van-phong/giai-phap-in-quang-cao.webp', alt: 'Decal in trên kính showroom', width: 640, height: 400 },
  },
  {
    quote: 'Film vân gỗ giúp đồng bộ bề mặt nội thất với màu sắc của căn phòng.',
    name: 'Ví dụ cho nội thất',
    image: { src: '/images/film-noi-that/cong-trinh/sanh-noi-that-van-go.webp', alt: 'Film nội thất vân gỗ', width: 960, height: 1280 },
  },
];

export const sampleReviewNote = 'Nội dung minh họa bố cục, không phải đánh giá của khách hàng.';
