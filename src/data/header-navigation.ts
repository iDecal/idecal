import { blogCategories } from './blog-categories';
import { blogCategoryPath, installationMenu, regionPath, serviceMenu } from './navigation-paths';
import { productGroupPath, productMenu, productTopicPath } from './product-navigation';
import { projectMenuCategories } from './project-types';

interface MenuItem { name: string; href: string; mobileName?: string }
interface MenuGroup { title?: string; href?: string; items: MenuItem[]; showItemsOnMobile?: boolean }
interface MenuLink extends MenuItem { id: string; groups: MenuGroup[] }

export const aboutHref = '/gioi-thieu-idecal/';
export const contactHref = '/lien-he-idecal/';

const mobileProductNames: Record<string, string> = {
  'decal-mo-van-phong': 'Decal mờ văn phòng',
  'decal-3d-van-song': '3D vân sóng',
  'film-trang-tri': 'Hoa văn / màu',
  'van-go': 'Vân gỗ',
  'van-da': 'Vân đá / bê tông',
  'kim-loai': 'Kim loại / màu trơn',
  'decal-sua-pvc': 'Decal sữa PVC',
  'decal-trong': 'Decal trong',
  'decal-luoi': 'Decal lưới',
  'tem-nhan-cat-be': 'Tem nhãn, sticker',
};

const thermalMenuItems: MenuItem[] = [
  { name: 'Phim cách nhiệt Rainier', href: '/thuong-hieu/rainier/' },
  { name: 'Phim cách nhiệt icetouch', href: '/thuong-hieu/icetouch/' },
  { name: 'Phim cách nhiệt - chống nắng iDecal', href: '/thuong-hieu/idecal/' },
];

export const navLinks: MenuLink[] = [
  { id: 'products', name: 'Sản phẩm', href: '/san-pham/', groups: productMenu.map(group => ({
    title: group.title,
    href: productGroupPath(group.slug),
    showItemsOnMobile: group.slug === 'phim-cach-nhiet',
    items: group.slug === 'phim-cach-nhiet' ? thermalMenuItems : group.items.map(item => ({ name: item.name, mobileName: mobileProductNames[item.slug], href: productTopicPath(group.slug, item.slug) })),
  })) },
  { id: 'services', name: 'Dịch vụ', href: '/dich-vu/', groups: [{ items: [...installationMenu, ...serviceMenu.filter(service => service.slug !== 'thi-cong-decal')] }, {
    title: 'Khu vực phục vụ', href: '/khu-vuc/', items: [
      { name: 'TP. Hồ Chí Minh', href: regionPath('tp-hcm') },
      { name: 'Bình Dương', href: regionPath('binh-duong') },
      { name: 'Đồng Nai', href: regionPath('dong-nai') },
      { name: 'Vũng Tàu', href: regionPath('vung-tau') },
      { name: 'Nha Trang', href: regionPath('nha-trang') },
      { name: 'Quy Nhơn', href: regionPath('quy-nhon') },
    ],
  }] },
  { id: 'pricing', name: 'Bảng giá', href: '/bang-gia/', groups: [{ items: [
    { name: 'Bảng giá dán phim cách nhiệt', href: '/bang-gia/#gia-phim-cach-nhiet' },
    { name: 'Bảng giá dán decal kính văn phòng', href: '/bang-gia/#gia-decal-mo' },
    { name: 'Bảng giá dán film nội thất', href: '/bang-gia/#gia-film-noi-that' },
    { name: 'Bảng giá in & thi công decal quảng cáo', href: '/decal-quang-cao/#bao-gia-quang-cao' },
  ] }] },
  { id: 'projects', name: 'Công trình', href: '/du-an/', groups: [{ items: projectMenuCategories.map(item => ({
    name: item.name,
    href: `/du-an/${item.slug}/`,
  })) }] },
  { id: 'advice', name: 'Góc tư vấn', href: '/blog/', groups: [{ items: blogCategories.map(category => ({
    name: category.name,
    href: blogCategoryPath(category.slug),
  })) }] },
];
