import { blogCategories } from './blog-categories';
import { blogCategoryPath, installationMenu, regionPath, serviceMenu } from './navigation-paths';
import { productGroupPath, productMenu, productTopicPath } from './product-navigation';
import { projectMenuCategories } from './project-types';

interface MenuItem { name: string; href: string }
interface MenuGroup { title?: string; href?: string; items: MenuItem[] }
interface MenuLink extends MenuItem { id: string; groups: MenuGroup[] }

export const aboutHref = '/gioi-thieu-idecal/';
export const contactHref = '/lien-he-idecal/';

const thermalMenuItems: MenuItem[] = [
  { name: 'Phim cách nhiệt Rainnier', href: '/thuong-hieu/rainier/' },
  { name: 'Phim cách nhiệt icetouch', href: '/thuong-hieu/icetouch/' },
  { name: 'Phim cách nhiệt - chống nắng iDecal', href: '/thuong-hieu/idecal/' },
];

const interiorFilmMenuItems: MenuItem[] = [
  { name: 'Film vân gỗ', href: '/san-pham/film-dan-noi-that-van-go/' },
  { name: 'Film vân đá cẩm thạch', href: '/san-pham/film-dan-noi-that-van-da-cam-thach/' },
  { name: 'Film vân xi măng', href: '/san-pham/film-dan-noi-that-van-xi-mang/' },
  { name: 'Film vân kim loại', href: '/san-pham/film-dan-noi-that-van-kim-loai/' },
  { name: 'Film vân đơn sắc', href: '/san-pham/film-dan-noi-that-van-don-sac/' },
];

const directProductMenuItems: Record<string, MenuItem[] | undefined> = {
  'phim-cach-nhiet': thermalMenuItems,
  'film-dan-noi-that': interiorFilmMenuItems,
};

export const navLinks: MenuLink[] = [
  { id: 'products', name: 'Sản phẩm', href: '/san-pham/', groups: productMenu.map(group => ({
    title: group.title,
    href: productGroupPath(group.slug),
    items: directProductMenuItems[group.slug] ?? group.items.map(item => ({ name: item.name, href: productTopicPath(group.slug, item.slug) })),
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
    { name: 'Dán phim cách nhiệt', href: '/bang-gia/#gia-phim-cach-nhiet' },
    { name: 'Dán decal kính văn phòng', href: '/bang-gia/#gia-decal-mo' },
    { name: 'Dán film nội thất', href: '/bang-gia/#gia-film-noi-that' },
    { name: 'In & thi công decal quảng cáo', href: '/decal-quang-cao/#bao-gia-quang-cao' },
  ] }] },
  { id: 'projects', name: 'Công trình hoàn thành', href: '/cong-trinh-hoan-thanh/', groups: [{ items: projectMenuCategories.map(item => ({
    name: item.name,
    href: `/cong-trinh-hoan-thanh/${item.slug}/`,
  })) }] },
  { id: 'advice', name: 'Blog', href: '/blog/', groups: [{ items: blogCategories.map(category => ({
    name: category.name,
    href: blogCategoryPath(category.slug),
  })) }] },
];
