export const serviceMenu = [
  { slug: 'thi-cong-decal', name: 'Thi công dán kính & Phim cách nhiệt trọn gói', href: '/dich-vu/thi-cong-dan-kinh-tron-goi/' },
  { slug: 'cat-decal', name: 'Cắt decal theo yêu cầu', href: '/dich-vu/cat-decal-theo-yeu-cau/' },
  { slug: 'thiet-ke', name: 'Thiết kế mẫu decal độc quyền', href: '/dich-vu/thiet-ke-decal/' },
  { slug: 'in-decal', name: 'In ấn & Gia công decal khổ lớn', href: '/dich-vu/in-an-gia-cong-decal/' },
];

export const regionPath = (slug: string) => `/khu-vuc/${slug === 'tp-hcm' ? 'tp-ho-chi-minh' : slug}/`;
export const blogCategoryPath = (slug: string) => `/blog/${slug}/`;
