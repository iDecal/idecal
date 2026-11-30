// Shared categories for content validation and the portfolio filters.
export const projectTypes = [
  'Văn phòng',
  'Nhà ở dân dụng',
  'Bệnh viện',
  'Trung tâm thương mại',
  'Showroom',
  'Phòng khám',
  'Khách sạn & nhà hàng',
  'Trường học',
  'Sự kiện',
  'Khác',
] as const;

type ProjectType = (typeof projectTypes)[number];

export const projectMenuCategories: {
  slug: string;
  legacySlug: string;
  name: string;
  categories: readonly ProjectType[];
}[] = [
  { slug: 'van-phong', legacySlug: 'van-phong', name: 'Văn phòng', categories: ['Văn phòng'] },
  { slug: 'nha-o', legacySlug: 'nha-o-chung-cu', name: 'Nhà ở & Chung cư', categories: ['Nhà ở dân dụng'] },
  { slug: 'showroom', legacySlug: 'showroom-cua-hang', name: 'Cơ sở thương mại', categories: ['Showroom', 'Trung tâm thương mại', 'Bệnh viện', 'Phòng khám', 'Khách sạn & nhà hàng', 'Trường học'] },
  { slug: 'trang-tri-su-kien', legacySlug: 'su-kien', name: 'Trang trí & sự kiện', categories: ['Sự kiện', 'Khác'] },
];

export function projectGroupForCategory(category: ProjectType) {
  return projectMenuCategories.find(group => group.categories.includes(category))?.slug;
}
