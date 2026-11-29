# Trang chủ và trang giới thiệu từ HTML đã lưu

Nguồn người dùng cung cấp:

- `Dịch vụ Decal dán kính cách nhiệt & Decal mờ trang trí _ iDecal©.html`
- `Giới thiệu iDecal _ Dịch vụ Decal uy tín và chuyên nghiệp.html`

## Trang chủ

`src/content/homepage/public.html` giữ nguyên phần giao diện công khai: header, các khối nội dung và footer. `source-audit.json` lưu văn bản, tiêu đề và ID của các khối để kiểm tra tính toàn vẹn nội dung. Mọi câu chữ trong `main` được kiểm tra đối chiếu với bản nguồn khi chạy `npm test`.

Toàn bộ CSS inline liên quan đến giao diện nằm ở `src/styles/homepage/source.css`, chỉ tải trên trang chủ. Không dùng `Layout.astro` cho route này để tránh CSS Tailwind của các trang khác thay đổi thiết kế nguồn. Font Lexend được phục vụ cục bộ; `compat.css` chỉ bổ sung tương tác/menu và ngữ cảnh font.

Hai HTML được lưu khi người dùng đang đăng nhập WordPress. Thanh quản trị, thống kê quản trị, thông tin tài khoản, script theo dõi và runtime WordPress không được đưa vào trang công khai. `src/scripts/homepage.ts` thay thế các tương tác menu/accordion cần thiết. Nội dung và nhãn liên kết được giữ, URL được nối tới các route đang có trong website Astro.

CSS nền công khai còn thiếu được bổ sung từ:

- WordPress Core: `https://raw.githubusercontent.com/WordPress/WordPress/master/wp-includes/blocks/navigation/style.min.css`
- WordPress Core: `https://raw.githubusercontent.com/WordPress/WordPress/master/wp-includes/css/dist/block-library/common.min.css`
- Bản mirror theme Greenshift: `https://raw.githubusercontent.com/WordPressBugBounty/themes-greenshift/main/greenshift/assets/style.min.css`

Các stylesheet WordPress/Greenshift được phân phối theo GPL-2.0-or-later; phần CSS sao chép giữ ghi chú nguồn trong file. Greenshift: tác giả Wpsoul, `https://greenshiftwp.com/`. Không chạy PHP hoặc JavaScript từ theme hay file lưu gốc.

## Mẫu trang chủ lưu để dùng lại

Mốc tham chiếu là commit `7f8a1fe`. Route `/` nạp [HTML trang chủ](../src/content/homepage/public.html) qua [index.astro](../src/pages/index.astro), cùng [CSS nguồn](../src/styles/homepage/source.css) và [CSS tuỳ chỉnh](../src/styles/homepage/compat.css). Khi cần dùng lại, lấy đúng phần tương ứng ở mốc này và thay nội dung, ảnh, liên kết theo trang đích.

| Mẫu | Vị trí trong HTML | Đặc điểm cần giữ khi dùng lại |
| --- | --- | --- |
| Card sản phẩm và giải pháp | `.home-services-overview` → `.home-services-grid` → `.home-service-card` | Sáu thẻ, lưới 3 cột trên máy tính, 2 trên máy tính bảng, 1 trên điện thoại. Ảnh cover 3:2 ở trên, tên và mô tả ở dưới. Liên kết chi tiết đặt cuối thẻ. |
| Câu hỏi thường gặp | `.home-faq-intro` và hàng `#gspb_row-id-gsbp-d95ffc5` | Phần mở đầu có chữ và ảnh, theo sau là hai nhóm Thi công Decal và Thiết kế & in ấn. Mỗi nhóm mở tối đa một câu hỏi. Giữ thao tác chuột, Enter và Space cùng trạng thái `aria-expanded` theo [homepage.ts](../src/scripts/homepage.ts). |
| Hero trang chủ | `#gspb_row-id-gsbp-2ad1bfb` và ảnh `.gsbp-6d50174` | Nội dung bên trái, ảnh bên phải, hai cột căn giữa theo chiều dọc từ 768 px. Điện thoại xếp nội dung trước ảnh. Thẻ thống kê nằm vắt qua mép dưới bên phải ảnh, chữ số lớn màu xanh. Kiểu số nằm trong [ux-policy.css](../src/styles/ux-policy.css), vị trí thẻ nằm trong CSS tuỳ chỉnh. |

Số liệu và nội dung của trang chủ thuộc bản tham chiếu. Khi áp dụng mẫu sang trang khác, dùng số liệu và nội dung phù hợp với trang đích.

## Tài nguyên ảnh

Hai HTML không kèm các thư mục `_files`. Ảnh có `srcset` hoặc URL trong CSS giữ nguồn gốc từ `idecal.vn`; khi nguồn đó không tải được, dùng ảnh tương ứng hiện có trong repository. Riêng ảnh `img.jpg` của phần giải pháp không còn URL gốc trong file, đang dùng ảnh iDecal sẵn có. Danh sách xử lý từng ảnh nằm ở `source-audit.json`.

Do thiếu thư mục tài nguyên, chưa thể khẳng định khớp tuyệt đối từng ảnh với bản lưu. Có thể thay ảnh dự phòng bằng đúng file gốc mà không thay đổi nội dung hoặc bố cục. Kiểm thử trong môi trường này chặn ảnh ngoài để xác nhận đường dẫn dự phòng hoạt động; không coi đó là xác minh ảnh từ website cũ.

## Trang giới thiệu

`src/data/about-page.json` chứa toàn bộ phần giới thiệu, ba năng lực, bốn tiêu chuẩn, ba nhân sự và sáu hình ảnh thi công trích từ nội dung công khai. `src/pages/gioi-thieu-idecal.astro` thiết kế lại theo hệ màu xanh–tím và Lexend của website. Ảnh đội ngũ sử dụng các ảnh iDecal sẵn có; ảnh thư viện giữ URL nguồn và có giao diện dự phòng khi không tải được.

Yêu cầu trang chủ mới thay thế bố cục trước đó, bao gồm phần ba công trình từng được thêm vào trang chủ. Trang `/du-an` và toàn bộ catalogue/khu vực vẫn được giữ và liên kết từ menu.
