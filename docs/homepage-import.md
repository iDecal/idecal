# Trang chủ và trang giới thiệu từ HTML đã lưu

Nguồn người dùng cung cấp:

- `Dịch vụ Decal dán kính cách nhiệt & Decal mờ trang trí _ iDecal©.html`
- `Giới thiệu iDecal _ Dịch vụ Decal uy tín và chuyên nghiệp.html`

## Trang chủ

Route `/` ghép các khối Astro trong [src/components/homepage](../src/components/homepage) tại [index.astro](../src/pages/index.astro). `source-audit.json` lưu văn bản, tiêu đề và ID đã duyệt để đối chiếu khi chạy `npm test`.

`HomeSections.astro` nạp CSS nguồn, CSS tương thích và xử lý ảnh dự phòng. Trang chủ truyền `as="main"`. Khi đặt một khối bên trong `Layout.astro`, dùng `HomeSections` mặc định để giữ một landmark `main` trên trang.

Hai HTML nguồn được lưu khi người dùng đang đăng nhập WordPress. Phần công khai dùng các component Astro và tương tác trình duyệt, không tải runtime WordPress.

CSS nền công khai còn thiếu được bổ sung từ:

- WordPress Core: `https://raw.githubusercontent.com/WordPress/WordPress/master/wp-includes/blocks/navigation/style.min.css`
- WordPress Core: `https://raw.githubusercontent.com/WordPress/WordPress/master/wp-includes/css/dist/block-library/common.min.css`
- Bản mirror theme Greenshift: `https://raw.githubusercontent.com/WordPressBugBounty/themes-greenshift/main/greenshift/assets/style.min.css`

Các stylesheet WordPress/Greenshift được phân phối theo GPL-2.0-or-later; phần CSS sao chép giữ ghi chú nguồn trong file. Greenshift: tác giả Wpsoul, `https://greenshiftwp.com/`. Không chạy PHP hoặc JavaScript từ theme hay file lưu gốc.

## Mẫu trang chủ lưu để dùng lại

Các component có nội dung mặc định của trang chủ. Truyền nội dung phù hợp với trang đích khi dùng lại.

| Component | Tùy chỉnh |
| --- | --- |
| `HomeHero` | Props `title`, `eyebrow`, `image`; slot `description`, `actions`, `benefits`, `stat`. |
| `HomePartnerStrip` | Prop `logos` với đường dẫn, alt và kích thước từng ảnh. |
| `HomeServiceGrid` | Prop `items`; slot `title` và `description`. Mỗi mục dùng `HomeServiceCard`. |
| `HomeServiceProcess` | Prop `title` và slot `items`. |
| `HomeBenefits` | Slot `eyebrow`, `title`, `description`, `items`, `image`. |
| `HomeRecentProjects` | Prop `projects` nhận các mục từ collection công trình theo thứ tự hiển thị. |
| `HomeConsultation` | Props `title`, `description`; slot `actions`, `image`. |
| `HomeFAQ` | Props `firstTitle`, `secondTitle`; slot `eyebrow`, `heading`, `description`, `image`, `first`, `second`. |

Dùng mỗi khối tối đa một lần trên một trang vì các ID hiện có là đích của liên kết và selector bố cục. Khi dùng hero mà không có lưới dịch vụ cùng trang, cung cấp slot `actions` với đích phù hợp.

## Component thiết kế để dùng khi cần

Lưu các thiết kế component mới trong `src/components`. Chỉ gắn vào trang khi chủ website yêu cầu và chỉ gắn vào vị trí được chỉ định.
Tra cứu 24 biến thể theo danh mục trong [iDecal Block Library](block-library.md).
Đặt `data-link-tone="light"` cho liên kết trên nền sáng và `data-link-tone="dark"` cho liên kết trên nền xanh đậm hoặc ảnh phủ tối.

[`WhyChooseIDecal.astro`](../src/components/WhyChooseIDecal.astro) là bản hai cột với ảnh thi công và thanh liên hệ. Component nhận `id`, `phone`, `email` và các slot `eyebrow`, `title`, `description`, `items`, `image`.

[`ProjectShowcaseGrid.astro`](../src/components/ProjectShowcaseGrid.astro) hiển thị collection công trình theo thứ tự truyền qua prop `projects`. Có thể đặt `title` và `id`. Mỗi trang hiển thị tối đa bảy thẻ, thẻ thứ năm trải hai cột trên màn hình rộng.

[`CompanyHighlights.astro`](../src/components/CompanyHighlights.astro) là mẫu giới thiệu nền trắng với ảnh tròn và số liệu. Truyền `image`, `eyebrow`, `title`, `description` và `highlights` theo nội dung trang đích.

[`ServiceStrengths.astro`](../src/components/ServiceStrengths.astro) là dải ba điểm mạnh nền trắng với icon tròn. Prop `items` nhận tiêu đề, mô tả và một trong các icon `advice`, `pricing`, `installation`. Có thể đặt `id` và `title` cho từng khối.

[`BlogPostShowcase.astro`](../src/components/BlogPostShowcase.astro) hiển thị tối đa ba bài mới theo ngày đăng. Truyền `currentPost` để chọn bài liên quan hoặc `posts` để chọn danh sách riêng. Các prop `id`, `title`, `eyebrow` và `allHref` tùy chỉnh tiêu đề, điểm neo và liên kết xem tất cả.

[`SolutionMosaic.astro`](../src/components/SolutionMosaic.astro) gồm ba ô ảnh nhỏ bên trái và một ô nổi bật bên phải. Truyền `tiles` gồm ba mục và `featured` gồm ảnh, mô tả, liên kết và nhãn nút.

[`SolutionOverview.astro`](../src/components/SolutionOverview.astro) hiển thị lưới giải pháp với icon tròn. Truyền `items` gồm tiêu đề, mô tả và mã icon.

[`AlternatingSolutions.astro`](../src/components/AlternatingSolutions.astro) hiển thị các hàng ảnh và nội dung xen kẽ. Truyền `items` gồm tiêu đề, mô tả, mã icon và thông tin ảnh cho từng hàng.

[`FeaturedPageHeader.astro`](../src/components/FeaturedPageHeader.astro) dùng làm phần đầu trang. Truyền `title`, `description`, URL ảnh đại diện qua `featuredImage` và các cấp trung gian qua `breadcrumbs`. Dùng `imagePosition` để chỉnh vùng ảnh hiển thị. Nếu trang chưa có ảnh đại diện, component dùng nền màu của website.

[`QuoteRequest.astro`](../src/components/QuoteRequest.astro) gồm phần giới thiệu và form soạn email báo giá. Có thể truyền `title`, `description` và `email` để tùy chỉnh theo trang đích.

## Tài nguyên ảnh

Hai HTML không kèm các thư mục `_files`. Ảnh có `srcset` hoặc URL trong CSS giữ nguồn gốc từ `idecal.vn`; khi nguồn đó không tải được, dùng ảnh tương ứng hiện có trong repository. Riêng ảnh `img.jpg` của phần giải pháp không còn URL gốc trong file, đang dùng ảnh iDecal sẵn có. Danh sách xử lý từng ảnh nằm ở `source-audit.json`.

Do thiếu thư mục tài nguyên, chưa thể khẳng định khớp tuyệt đối từng ảnh với bản lưu. Có thể thay ảnh dự phòng bằng đúng file gốc mà không thay đổi nội dung hoặc bố cục. Kiểm thử trong môi trường này chặn ảnh ngoài để xác nhận đường dẫn dự phòng hoạt động; không coi đó là xác minh ảnh từ website cũ.

## Trang giới thiệu

`src/data/about-page.json` chứa toàn bộ phần giới thiệu, ba năng lực, bốn tiêu chuẩn, ba nhân sự và sáu hình ảnh thi công trích từ nội dung công khai. `src/pages/gioi-thieu-idecal.astro` thiết kế lại theo hệ màu xanh–tím và Lexend của website. Ảnh đội ngũ sử dụng các ảnh iDecal sẵn có; ảnh thư viện giữ URL nguồn và có giao diện dự phòng khi không tải được.

Trang chủ hiển thị năm công trình gần đây theo ngày đăng và liên kết tới từng trang chi tiết trong `/du-an`.
