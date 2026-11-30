interface FilmIntro {
  name: string;
  description: string;
  photo: { src: string; width: number; height: number; alt: string };
}

export const interiorFilmProductIntros: Record<string, FilmIntro | undefined> = {
  'film-dan-noi-that-van-go': {
    name: 'film vân gỗ',
    description: 'Film dán nội thất vân gỗ tại iDecal tạo sắc ấm cho cánh tủ, cửa và kệ. Đặt mẫu cạnh đồ gỗ sẵn có để chọn tông màu và hướng vân cho các mảng liền nhau.',
    photo: { src: '/images/film-noi-that/cong-trinh/vach-van-go-khu-vuc-cau-thang.jpg', width: 1280, height: 720, alt: 'Vách khu vực cầu thang phối film vân gỗ' },
  },
  'film-dan-noi-that-van-kim-loai': {
    name: 'film vân kim loại',
    description: 'Film dán nội thất vân kim loại tại iDecal tạo điểm nhấn ánh kim cho cửa, cánh tủ và vách. Xem mẫu dưới ánh sáng tại chỗ để chọn độ ánh và hướng vân.',
    photo: { src: '/images/film-noi-that/Inox-xuoc-bac.jpg', width: 1280, height: 854, alt: 'Bề mặt minh họa vân inox xước bạc' },
  },
  'film-dan-noi-that-van-vai': {
    name: 'film vân vải',
    description: 'Film dán nội thất vân vải tại iDecal tạo hiệu ứng sợi dệt cho cánh tủ, kệ hoặc vách. So sánh mẫu thật với màu rèm, gỗ và ánh sáng trong phòng.',
    photo: { src: '/images/film-noi-that/Van-vai-CAN034-CUON.jpg', width: 1168, height: 779, alt: 'Cuộn film nội thất minh họa bề mặt vân vải' },
  },
  'film-dan-noi-that-van-xi-mang': {
    name: 'film vân xi măng',
    description: 'Film dán nội thất vân xi măng tại iDecal mang tông xám trung tính cho vách, tủ và quầy. Ướm mẫu cạnh sàn và xác định đường ghép trước khi dán.',
    photo: { src: '/images/film-noi-that/dan-film-noi-that-nha-pho-hien-dai-mau-be-tong.webp', width: 500, height: 500, alt: 'Không gian nội thất minh họa tông bê tông' },
  },
  'film-dan-noi-that-van-da-cam-thach': {
    name: 'film vân đá cẩm thạch',
    description: 'Khám phá film dán nội thất vân đá cẩm thạch TODA tại iDecal. Xem 5 mẫu vân đen, xám, trắng và kem để phối tủ, cửa, mặt bàn hoặc quầy bar.',
    photo: { src: '/images/film-noi-that/cong-trinh/mau-film-van-da.jpg', width: 941, height: 1280, alt: 'Tấm mẫu film vân đá xám trong khu trưng bày' },
  },
  'film-dan-noi-that-van-don-sac': {
    name: 'film đơn sắc',
    description: 'Film dán nội thất đơn sắc tại iDecal giúp phối màu đồng đều cho cửa, tủ và vách. Đối chiếu mẫu thật với màu sơn và ánh sáng ở vị trí dán.',
    photo: { src: '/images/film-noi-that/cong-trinh/cua-don-sac-truoc-va-sau.jpg', width: 1199, height: 1280, alt: 'Cửa trước và sau khi cải tạo bằng film đơn sắc' },
  },
};
