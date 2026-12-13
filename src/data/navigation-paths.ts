export const thermalPath = '/phim-cach-nhiet-nha-kinh/';

export const installationMenu = [
  { slug: 'decal-dan-kinh-van-phong', name: 'Thi công decal dán kính', href: '/decal-dan-kinh-van-phong/',
    image: '/images/van-phong/office-glass-01.webp', description: 'Khảo sát và dán decal mờ, họa tiết hoặc logo cho cửa kính và vách kính.' },
  { slug: 'phim-cach-nhiet', name: 'Thi công phim cách nhiệt', href: thermalPath,
    image: '/images/Banner/Dich-vu-decal-dan-kinh-cach-nhiet.webp', description: 'Khảo sát loại kính và hướng nắng, tư vấn mẫu phim và thi công theo hiện trạng.' },
  { slug: 'film-noi-that', name: 'Dán film nội thất', href: '/dich-vu-film-dan-noi-that/',
    image: '/images/film-noi-that/dan-film-noi-that-mat-ban.webp', description: 'Dán film vân gỗ, vân đá hoặc màu trơn để làm mới tủ, cửa, quầy và các bề mặt nội thất phù hợp.' },
];

export const serviceMenu = [
  { slug: 'thi-cong-decal', name: 'Thi công dán kính & Phim cách nhiệt trọn gói', href: '/dich-vu/thi-cong-dan-kinh-tron-goi/' },
  { slug: 'cat-decal', name: 'Cắt decal theo yêu cầu', href: '/dich-vu/cat-decal-theo-yeu-cau/' },
  { slug: 'thiet-ke', name: 'Thiết kế mẫu decal độc quyền', href: '/dich-vu/thiet-ke-decal/' },
  { slug: 'in-decal', name: 'In ấn & Gia công decal khổ lớn', href: '/dich-vu/in-an-gia-cong-decal/' },
];

export const regionPath = (slug: string) => `/khu-vuc/${slug === 'tp-hcm' ? 'tp-ho-chi-minh' : slug}/`;
export const blogCategoryPath = (slug: string) => `/blog/${slug}/`;
export const catalogueCategoryPath = (slug: string) => `/san-pham/?danh-muc=${encodeURIComponent(slug)}#danh-muc`;
