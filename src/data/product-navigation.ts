import { catalogueCategoryPath, thermalPath } from './navigation-paths';

export const productMenu = [
  { slug: 'phim-cach-nhiet', title: 'Phim cách nhiệt nhà kính', description: 'Chọn phim theo không gian, hướng nắng và yêu cầu bảo vệ kính. Xem các dòng phim 3M, LLumar và các mẫu phù hợp với từng bề mặt.', items: [
    { slug: 'van-phong', name: 'Phim cách nhiệt văn phòng', description: 'Phim dán kính cho phòng họp, khu làm việc và mặt dựng. Chọn độ truyền sáng theo hướng nắng và mức chói trên màn hình.', guide: '/phim-cach-nhiet-nha-kinh/#ung-dung', links: [{ name: 'Phim cách nhiệt 3M', href: '/thuong-hieu/3m/' }, { name: 'Phim cách nhiệt LLumar', href: '/thuong-hieu/llumar/' }] },
    { slug: 'nha-kinh', name: 'Phim chống nóng nhà kính', description: 'Giải pháp giảm nhiệt và chói cho cửa sổ, vách kính và cửa ban công. Chọn mã phim theo loại kính, hướng nắng và nhu cầu giữ sáng.', guide: '/phim-cach-nhiet-nha-kinh/' },
    { slug: 'bao-ve-kinh', name: 'Phim bảo vệ an toàn kính', description: 'Phim an toàn hỗ trợ giữ mảnh kính khi kính vỡ. Chọn cấu hình phim phù hợp với loại kính và yêu cầu của công trình.', guide: '/san-pham/phim-bao-ve-kinh-safety-4ml/' },
  ] },
  { slug: 'decal-dan-kinh', title: 'Decal & Film dán kính', description: 'Các nhóm decal và film dành cho vách kính, cửa kính và mặt tiền. Chọn theo nhu cầu che tầm nhìn, giữ sáng hoặc trang trí.', items: [
    { slug: 'decal-mo-van-phong', name: 'Decal mờ dán kính văn phòng', description: 'Decal mờ tạo riêng tư cho phòng họp và vách ngăn. Có thể phối mờ trơn, kẻ chỉ hoặc cắt logo theo kích thước ô kính.', guide: '/decal-dan-kinh-van-phong/' },
    { slug: 'decal-3d-van-song', name: 'Decal dán kính 3D vân sóng', description: 'Bề mặt vân sóng tạo hiệu ứng chiều sâu trên cửa và vách kính. Xem mẫu dưới ánh sáng thực tế để chọn chiều vân và độ che phù hợp.', guide: '/decal-dan-kinh-3d-van-song/' },
    { slug: 'film-trang-tri', name: 'Film trang trí kính (hoa văn/màu)', description: 'Film hoa văn và màu dùng để tạo điểm nhấn trên kính. Cân nhắc kích thước họa tiết, ánh sáng và vị trí nối giữa các ô kính.', guide: catalogueCategoryPath('film-trang-tri-kinh') },
  ] },
  { slug: 'film-dan-noi-that', title: 'Film dán nội thất', description: 'Film hoàn thiện bề mặt tủ, bàn, cửa và vách theo màu sắc hoặc vân chất liệu.', items: [
    { slug: 'van-go', name: 'Film vân gỗ', description: 'Film vân gỗ cho tủ bếp, cánh cửa và vách. Đối chiếu màu mẫu và thống nhất chiều vân giữa các tấm trước khi dán.', guide: '/dich-vu-film-dan-noi-that/#film-van-go' },
    { slug: 'van-da', name: 'Film vân đá / bê tông', description: 'Film vân đá và bê tông cho quầy, vách hoặc bề mặt nội thất phù hợp. Chọn tỷ lệ vân theo kích thước bề mặt và vị trí ghép nối.', guide: '/dich-vu-film-dan-noi-that/#film-van-da', links: [{ name: 'Xem mẫu film vân bê tông', href: '/dich-vu-film-dan-noi-that/#film-be-tong' }] },
    { slug: 'kim-loai', name: 'Film kim loại / màu trơn', description: 'Film hiệu ứng kim loại và film đơn sắc cho vách, cánh tủ và các bề mặt nội thất phù hợp. Kiểm tra màu và độ bóng trên mẫu thật.', guide: '/dich-vu-film-dan-noi-that/#film-kim-loai', links: [{ name: 'Xem mẫu film màu trơn', href: '/dich-vu-film-dan-noi-that/#film-don-sac' }] },
  ] },
  { slug: 'decal-quang-cao', title: 'Decal quảng cáo & PVC', description: 'Vật liệu in và gia công cho mặt kính, biển quảng cáo, tem nhãn và sticker.', items: [
    { slug: 'decal-sua-pvc', name: 'Decal sữa / Decal nhựa PVC', description: 'Decal sữa PVC có nền trắng, phù hợp khi cần hình in rõ trên nhiều màu nền. Chọn loại bề mặt và lớp cán theo vị trí dán.', guide: '/blog/so-sanh-decal-sua-trong-va-luoi/', links: [{ name: 'Xem danh mục Decal PVC', href: '/decal-pvc/' }] },
    { slug: 'decal-trong', name: 'Decal trong suốt PVC', description: 'Decal trong dùng cho kính hoặc bao bì khi cần thấy phần nền qua thiết kế. Xác nhận nhu cầu in mực trắng và hướng nhìn trước khi in.', guide: '/san-pham/decal-trong-dan-kinh-quang-cao/' },
    { slug: 'decal-luoi', name: 'Decal lưới dán kính', description: 'Decal đục lỗ dùng để in quảng cáo trên mặt tiền kính. Hiệu ứng nhìn qua kính phụ thuộc ánh sáng và điều kiện quan sát hai phía.', guide: '/blog/decal-luoi/' },
    { slug: 'tem-nhan-cat-be', name: 'Decal tem nhãn & Sticker cắt bế', description: 'Tem nhãn in theo kích thước và cắt bế theo đường viền thiết kế. Chuẩn bị file in, đường bế, số lượng và thông tin bề mặt dán.', guide: '/dich-vu/cat-decal-theo-yeu-cau/' },
  ] },
];

export const productGroupPath = (slug: string) => slug==='phim-cach-nhiet'?thermalPath:`/${slug}/`;
export const productTopicPath = (group: string, slug: string) => `/${group}/${slug}/`;
