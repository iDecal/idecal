import { catalogueCategoryPath } from '../../data/navigation-paths';

export interface HomeServiceItem {
  title: string;
  description: string;
  href: string;
  label: string;
  image: string;
  fallback?: string;
}

export const homeServiceItems: HomeServiceItem[] = [
  {
    "title": "Decal mờ 3D",
    "description": "Thiết kế vân nổi sống động. Tạo chiều sâu, nét độc đáo sang trọng cho kính.",
    "href": catalogueCategoryPath('decal-dan-kinh-octki'),
    "label": "Xem Decal mờ 3D",
    "image": "/images/decal-song-3d/Decal-dan-kinh-song-trong-suot-co-nho-3D.webp"
  },
  {
    "title": "Phim cách nhiệt",
    "description": "3M, Llumar: Cách nhiệt 80%, chống 99% UV. Giải pháp làm giảm ánh sáng, chống chói, là lựa chọn hàng đầu giúp bảo vệ kính tối ưu.",
    "href": "/phim-cach-nhiet-nha-kinh",
    "label": "Xem Phim cách nhiệt",
    "image": "/images/phim-cach-nhiet/Thi-cong-dan-phim-cach-nhiet-van-phong-cong-ty.webp"
  },
  {
    "title": "Decal cắt chữ",
    "description": "Sticker, nhãn dán, Cắt decal theo yêu cầu – Sắc nét, bền màu, bám dính tốt trên mọi bề mặt.",
    "href": "/dich-vu/cat-decal",
    "label": "Xem Decal cắt chữ",
    "image": "/images/Banner/decal-cat-chu-trang-tri-quang-cao.webp"
  },
  {
    "title": "Phim dán nội thất",
    "description": "Tái tạo không gian. Mẫu film Đa dạng từ: vân gỗ, đá, kim loại. Làm mới đồ nội thất nhanh chóng và tiết kiệm chi phí.",
    "href": "/dich-vu-film-dan-noi-that/",
    "label": "Xem Phim dán nội thất",
    "image": "/images/film-noi-that/Phim-dan-noi-that-cao-cap.webp"
  },
  {
    "title": "Decal quảng cáo",
    "description": "Giải pháp in ấn Decal khổ lớn cho mọi chiến dịch  quảng cáo. Phù hợp dán tường, dán kính, dán xe. Chất liệu PP, Vinyl bền màu, thu hút khách hàng.",
    "href": "/decal-quang-cao",
    "label": "Xem Decal quảng cáo",
    "image": "/images/decal-quang-cao/Decal-quang-cao.webp"
  },
  {
    "title": "Decal dán kính văn phòng",
    "description": "Tạo sự riêng tư cho văn phòng, chuyên nghiệp. Che mờ kính, chống lóa và nổi bật Logo công ty.",
    "href": "/decal-dan-kinh-van-phong",
    "label": "Xem Decal dán kính văn phòng",
    "image": "/images/Banner/iDecal-don-vi-dan-phim-cach-nhiet-nha-kinh-tphcm.webp"
  }
];
