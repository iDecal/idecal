export type FilmUseIcon = 'cabinet' | 'door' | 'table' | 'wall';
interface FilmIntro {
  uses: { title: string; text: string; icon: FilmUseIcon }[];
  installationIds?: string[];
  name: string;
  description: string;
  photo: { src: string; width: number; height: number; alt: string };
}

export const interiorFilmProductIntros: Record<string, FilmIntro | undefined> = {
  'film-dan-noi-that-van-go': {
    uses: [
      { title: 'Tủ bếp và tủ quần áo', text: 'Phối vân gỗ cho cánh tủ cũ, chọn hướng vân thống nhất giữa các cánh liền nhau.', icon: 'cabinet' },
      { title: 'Cửa và khung cửa', text: 'Làm mới cửa phòng hoặc khung cửa đã phai màu.', icon: 'door' },
      { title: 'Bàn làm việc và kệ sách', text: 'Chọn vân gỗ ấm để phối với bàn và kệ trong góc làm việc.', icon: 'table' },
      { title: 'Trần nan gỗ', text: 'Tham khảo dán trên các thanh lam phù hợp sau khi kiểm tra nền.', icon: 'wall' },
    ],
    installationIds: ['cua-van-go', 'quay-sau-thi-cong', 'tran-van-go'],
    name: 'film vân gỗ',
    description: 'Film dán nội thất vân gỗ tại iDecal tạo sắc ấm cho cánh tủ, cửa và kệ. Đặt mẫu cạnh đồ gỗ sẵn có để chọn tông màu và hướng vân cho các mảng liền nhau.',
    photo: { src: '/images/film-noi-that/cong-trinh/vach-van-go-khu-vuc-cau-thang.webp', width: 1280, height: 720, alt: 'Vách khu vực cầu thang phối film vân gỗ' },
  },
  'film-dan-noi-that-van-kim-loai': {
    uses: [
      { title: 'Thiết bị gia dụng', text: 'Làm mới mặt ngoài tủ lạnh hoặc máy giặt ở vị trí phù hợp.', icon: 'cabinet' },
      { title: 'Cửa và cabin thang máy', text: 'Phối hiệu ứng kim loại cho cửa hoặc vách cabin sau khi khảo sát nền.', icon: 'door' },
      { title: 'Chân bàn và khung gương', text: 'Tạo điểm nhấn xước bạc hoặc ánh kim trên các chi tiết nhỏ.', icon: 'wall' },
      { title: 'Quầy lễ tân', text: 'Phối film vân kim loại cho mặt đứng quầy ở văn phòng hoặc showroom.', icon: 'table' },
    ],
    name: 'film vân kim loại',
    description: 'Film dán nội thất vân kim loại tại iDecal tạo điểm nhấn ánh kim cho cửa, cánh tủ và vách. Xem mẫu dưới ánh sáng tại chỗ để chọn độ ánh và hướng vân.',
    photo: { src: '/images/film-noi-that/Inox-xuoc-bac.webp', width: 1280, height: 854, alt: 'Bề mặt minh họa vân inox xước bạc' },
  },
  'film-dan-noi-that-van-vai': {
    uses: [
      { title: 'Tủ quần áo', text: 'Dùng hiệu ứng sợi dệt trên cánh tủ để phối với màu rèm và sàn.', icon: 'cabinet' },
      { title: 'Vách ngăn', text: 'Chọn vân vải làm nền cho vách, đối chiếu mẫu dưới ánh sáng tại chỗ.', icon: 'wall' },
      { title: 'Đầu giường', text: 'Phối hiệu ứng vải dệt làm điểm nhấn sau giường ngủ.', icon: 'table' },
    ],
    name: 'film vân vải',
    description: 'Film dán nội thất vân vải tại iDecal tạo hiệu ứng sợi dệt cho cánh tủ, kệ hoặc vách. So sánh mẫu thật với màu rèm, gỗ và ánh sáng trong phòng.',
    photo: { src: '/images/film-noi-that/Van-vai-CAN034-CUON.webp', width: 1168, height: 779, alt: 'Cuộn film nội thất minh họa bề mặt vân vải' },
  },
  'film-dan-noi-that-van-xi-mang': {
    uses: [
      { title: 'Tường trang trí', text: 'Tạo nền xám kiểu bê tông cho một mảng tường ở quán cà phê hoặc căn hộ.', icon: 'wall' },
      { title: 'Mặt bàn studio', text: 'Dùng tông xám trung tính làm nền chụp sản phẩm.', icon: 'table' },
      { title: 'Cột và dầm', text: 'Phối hiệu ứng bê tông cho các mảng cột hoặc dầm phù hợp.', icon: 'wall' },
      { title: 'Quầy pha chế', text: 'Chọn vân xi măng cho mảng đứng quầy để đồng bộ với nội thất.', icon: 'cabinet' },
    ],
    name: 'film vân xi măng',
    description: 'Film dán nội thất vân xi măng tại iDecal mang tông xám trung tính cho vách, tủ và quầy. Ướm mẫu cạnh sàn và xác định đường ghép trước khi dán.',
    photo: { src: '/images/film-noi-that/dan-film-noi-that-nha-pho-hien-dai-mau-be-tong.webp', width: 500, height: 500, alt: 'Không gian nội thất minh họa tông bê tông' },
  },
  'film-dan-noi-that-van-da-cam-thach': {
    uses: [
      { title: 'Mặt bàn ăn và bàn trà', text: 'Chọn tông đá và tỷ lệ vân theo kích thước mặt bàn.', icon: 'table' },
      { title: 'Kệ và vách TV', text: 'Tạo mảng nhấn vân cẩm thạch cho khu vực TV.', icon: 'wall' },
      { title: 'Bàn bếp và quầy bar', text: 'Ướm mẫu cạnh tủ và kiểm tra mức tiếp xúc với nước, nhiệt trước khi chọn.', icon: 'cabinet' },
      { title: 'Mặt thang máy', text: 'Đối chiếu sắc đá với ánh đèn và nền cabin trước khi thi công.', icon: 'door' },
    ],
    name: 'film vân đá cẩm thạch',
    description: 'Khám phá film dán nội thất vân đá cẩm thạch TODA tại iDecal. Xem 5 mẫu vân đen, xám, trắng và kem để phối tủ, cửa, mặt bàn hoặc quầy bar.',
    photo: { src: '/images/film-noi-that/cong-trinh/mau-film-van-da.webp', width: 941, height: 1280, alt: 'Tấm mẫu film vân đá xám trong khu trưng bày' },
  },
  'film-dan-noi-that-van-don-sac': {
    uses: [
      { title: 'Nội thất trẻ em', text: 'Phối màu pastel cho tủ, kệ hoặc các mảng nội thất.', icon: 'cabinet' },
      { title: 'Tủ hồ sơ và vách văn phòng', text: 'Chọn màu theo bộ nhận diện hoặc bảng màu nội thất sẵn có.', icon: 'wall' },
      { title: 'Trường học và trung tâm ngoại ngữ', text: 'Dùng màu để phân biệt từng khu vực hoặc tạo điểm nhấn.', icon: 'wall' },
      { title: 'Làm mới cửa và đồ cũ', text: 'Đồng bộ màu bề mặt sau khi kiểm tra hiện trạng và xử lý nền.', icon: 'door' },
    ],
    installationIds: ['cua-don-sac'],
    name: 'film đơn sắc',
    description: 'Film dán nội thất đơn sắc tại iDecal giúp phối màu đồng đều cho cửa, tủ và vách. Đối chiếu mẫu thật với màu sơn và ánh sáng ở vị trí dán.',
    photo: { src: '/images/film-noi-that/cong-trinh/cua-don-sac-truoc-va-sau.webp', width: 1199, height: 1280, alt: 'Cửa trước và sau khi cải tạo bằng film đơn sắc' },
  },
};
