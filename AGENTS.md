- CTA trong mỗi section dùng tối đa hai nút. Nếu section đã có nút tư vấn Zalo, bỏ dòng hotline lặp bên cạnh hoặc bên dưới cụm nút.

- Quy trình xuất bản theo yêu cầu chủ website: sau khi hoàn tất và kiểm tra thay đổi, mặc định tạo bản xem trước và gửi liên kết để chủ website duyệt. Chỉ xuất bản lên nhánh triển khai Cloudflare Pages khi chủ website yêu cầu xuất bản. Sau khi xuất bản, kiểm tra bản live tại idecal.pages.dev.

- Footer mới nhất: bỏ toàn bộ nhóm menu điều hướng và tagline “Thiết kế · In ấn · Thi công Decal & film”. Chỉ logo/mô tả ngắn/social ở trái, hotline/Zalo/email ở phải, ba địa chỉ hiển thị bên dưới, copyright cuối; mobile xếp dọc. Chưa xuất bản.

- Footer thu gọn theo yêu cầu: bỏ nhóm Khám phá và danh sách vật liệu lặp header; ba cột Dịch vụ nổi bật (4 link), Hỗ trợ (3 link), Khu vực (3 địa bàn chính + xem tất cả). Giữ logo ngang tagline, hotline/Zalo/email, địa chỉ và 7 social; giảm khoảng cách dọc. Được xuất bản ngay.

- Footer: chỉ hiện biểu tượng logo, bỏ chữ iDecal bên cạnh; dòng “Thiết kế · In ấn · Thi công Decal & film” nằm ngang logo, căn giữa theo chiều dọc. Chưa xuất bản.

- Cập nhật mới: Công trình desktop3 cột/tablet2/mobile1; chi tiết compact với overview ảnh+hạng mục/vật liệu, so sánh trước–sau. Chủ website cho phép ảnh tạm: ghi rõ “Ảnh minh họa” nếu chưa có cặp thật, thay qua CMS beforeAfter. Footer theo mẫu navy: thương hiệu/liên hệ hai cột trên, bốn nhóm link dưới; giữ social7 và địa chỉ, mobile accordion. Chưa xuất bản.

- Hero dịch vụ mới theo ảnh tham chiếu: editorial-service-heroes.css, nội dung trái/ảnh lớn bên phải hòa vào nền sáng, bỏ khung và nền vàng cũ riêng cho data-service-hero; giữ giới hạn ảnh400px, mobile tối đa320px; lợi ích có phân cách nhẹ. Chọn ảnh nguồn lớn qua service-hero-photos.json, dùng picture/source WebP quality88, img nguồn cũ giữ fallback để bảo toàn kho nguồn. Không đổi hero trang chủ/Giới thiệu, nội dung/CTA/H1/URL. Chưa xuất bản.

- Ngoại lệ mẫu card trang văn phòng: nhóm bốn dịch vụ tư vấn/thiết kế/in-cắt/thi công dùng icon, desktop 4 cột, tablet 2/mobile 1; chỉ nhóm năm giải pháp dùng ảnh và accordion theo mẫu tham chiếu. Chưa xuất bản.

- Trang Decal kính văn phòng đã áp dụng mẫu card tham chiếu cho nhóm dịch vụ và năm giải pháp: ảnh cover 1.7:1, desktop 3 cột, tablet 2/mobile 1, nền trắng/viền mảnh/bo 20px; giải pháp có “Đặc điểm & ứng dụng” đóng mặc định, giữ toàn bộ nội dung trong disclosure; link → không nền. Không tự thêm accordion rỗng cho card chỉ có một đoạn mô tả. Chưa xuất bản.

- Mẫu card dịch vụ chủ website yêu cầu ghi nhớ (ảnh tham chiếu 15/11/2026): desktop ba cột đều nhau, ảnh cover lớn phía trên khoảng tỉ lệ 1.7:1, nền trắng, viền xanh xám rất mảnh, bo góc khoảng 18–22px, không bóng nặng. Nội dung có padding thoáng, tiêu đề xanh đậm theo font global, mô tả màu xám xanh; phần “Ứng dụng phổ biến” có đường phân cách và accordion dấu +; link cuối mô tả rõ trang đích, không nền/không viền, mũi tên ngang →. Các link cuối và đường phân cách căn đều giữa các card. Mobile xếp dọc, giữ vùng chạm tối thiểu 48px. Đây là mẫu tham chiếu cho thay đổi sau này, không tự áp dụng lại toàn website hoặc xuất bản chỉ từ yêu cầu ghi nhớ.

- Chủ website đã hủy bản footer masthead mới; giữ footer đã xuất bản trước đó. Phần giảm CTA dịch vụ vẫn là bản nháp riêng, chưa xuất bản.

- Rà soát CTA dịch vụ theo yêu cầu: giữ CTA liên hệ chính ở hero/cuối trang, đổi CTA lặp ở FAQ/quy trình/thẻ kiểu cắt sang vật liệu, dịch vụ hoặc Blog đúng chủ đề. Được đổi nhãn/link CTA trình bày, giữ nội dung nguồn, giá, ảnh, FAQ và URL trang. Guard nguồn chỉ ngoại lệ chính xác nhãn CTA được thay; chưa xuất bản.

- Khôi phục dấu tia xanh gốc cạnh ảnh hero trang chủ; hero Giới thiệu có about-hero/data-hero-media để dùng cùng nền vàng rất nhạt xoay và giới hạn 400px. Chưa xuất bản.

- Hero mới nhất: nền vàng rất nhạt #fcf6df, lệch trái/dưới và xoay -2deg riêng lớp nền; ảnh không xoay, cao tối đa 400px (mobile nhỏ hơn), bóng trắng. Chưa xuất bản thay đổi này.

- Hero: theo yêu cầu mới, bỏ viền/bóng/hiệu ứng ảnh cũ; dùng nền vàng nhạt #f6e9af lệch trái và xuống dưới (16px desktop/9px mobile), bóng trắng mềm. Marker data-hero-image-treatment do build xác định từ ảnh trong hero và ảnh trang chủ; không thay ảnh/nội dung. Được phép xuất bản ngay đợt này.

- Yêu cầu mới nhất: cặp CTA có ↗ ở nút chính, → ở nút phụ. Nút có nền không viền. Link thẻ dịch vụ nhỏ/sản phẩm/bài viết không nền, không viền, mũi tên ngang →; dùng data-cta-text, giữ CTA chính có nền/vàng xen kẽ. Chưa xuất bản.

- Yêu cầu mới nhất: CTA mũi tên chéo lên phải ↗ (cả thẻ Blog); xen kẽ vàng ấm #e6c85b, hover sáng hơn #f2db83, chữ navy. Nhóm đúng hai CTA chỉ nút chính có mũi tên; không đổi icon điều khiển/lọc/menu. Chưa xuất bản.

- Yêu cầu mới: điều hướng section dịch vụ chữ đậm, không icon; mobile xuống dòng và không cuộn ngang/sticky chiếm màn hình. Bỏ gạch trang trí dưới heading ngoài Blog. CTA trong nền xanh nhạt dùng trắng chữ navy/viền xanh; CTA trên nền trắng tiếp tục navy chữ trắng. service-navigation.css là layer important đầu tiên. Chưa xuất bản.

- Cập nhật mới: ngoài Blog, nút CTA trên nền sáng/xanh nhạt dùng navy #102e57, viền cùng màu, chữ trắng. Mỗi CTA đúng một mũi tên; loại cả SVG cũ lồng trong wrapper nhập WordPress. Chữ đậm trong section sáng phải navy. action-contrast.css là layer important đầu tiên. Chưa xuất bản.

# Cập nhật giao diện mới nhất

- Theo yêu cầu mới: nền section ngoài Blog chuyển xanh nhạt thay navy/teal đậm; giữ footer navy và Blog như bản xuất bản. Nhãn trên heading 12px, chữ lợi ích hero 14px. CTA ngoài Blog có mũi tên chéo xuống phải 45°, xử lý trình bày bằng present-cta-arrows.mjs; không đổi điều khiển menu/lọc/form/điện thoại. Chưa xuất bản đợt này.

# Quy tắc giữ nội dung của chủ website

- Chủ website yêu cầu tăng tương phản theo section trên toàn site: section-contrast.css là lớp important đầu tiên; mở đầu/các khối lợi ích–quy trình dùng navy, CTA dùng teal đậm, giá/FAQ dùng xanh xám nhạt, phần đọc và thư viện ảnh nền trắng. Đây là ngoại lệ mới thay yêu cầu mọi hero luôn sáng. Tiêu đề nền tối trắng, đoạn/link sáng; thẻ trắng lồng trong nền tối đặt lại biến chữ navy/teal. Nút vàng ấm #e6c85b chữ navy. Giữ font, nội dung, ảnh, bố cục và trạng thái tương tác; thân bài Blog tiếp tục sáng. Chưa xuất bản.

- Chủ website yêu cầu áp dụng bảng màu Airify từ HTML mẫu: navy #102e57/#0d1b36, teal #2e9f94 (link dùng #18766d để đủ tương phản), vàng ấm dịu #e6c85b cho CTA chữ navy, nền #e4eef2/trắng. airify-colors.css là lớp important đầu tiên, chỉ đổi UI, giữ font/bố cục/nội dung/ảnh/logo/mẫu vật liệu. H1 chuyển navy phẳng theo bảng màu mới, tiêu đề trên nền tối vẫn trắng. Quy tắc này thay bảng gradient xanh–tím và việc loại màu cam trước đây. Chỉ là bản xem trước, chưa tự xuất bản.

- Bộ lọc trang /du-an dùng thanh pill gọn, đếm công trình theo nhóm, chỉ hiện nhóm có dữ liệu; nhóm mới tự xuất hiện khi có công trình. Giữ projectTypes đầy đủ cho CMS/validation, không xóa loại dự án khỏi dữ liệu. Mobile cuộn ngang một dòng, vùng chạm 48px; giữ aria-pressed, số kết quả aria-live, lọc bằng bàn phím và hiển thị mọi công trình khi tắt JavaScript.

- Nhãn nhỏ phía trên tiêu đề: theo yêu cầu mới nhất, lấy gradient xanh nhạt–tím nhạt đang xuất bản làm gốc, tăng sắc độ vừa phải (#d9edff–#e9dcff), giữ chữ xanh #1b4f7a và bo góc/cỡ chữ gốc. Không dùng hai bản phối đậm/chữ trắng đã bị hủy.

- Chủ website yêu cầu riêng khối home-process gọn hơn: tiêu đề “Dịch vụ theo nhu cầu”, ba liên kết Thiết kế/In Decal/Thi công với mỗi mục một câu ngắn, không nhãn phụ/icon trang trí ở tiêu đề/số thứ tự/thẻ viền; mỗi liên kết tư vấn/báo giá có mũi tên SVG nhỏ 18px theo yêu cầu mới. Dùng home-process-compact và service-summary; desktop ba cột, mobile danh sách có phân cách mảnh. Đã cập nhật source-audit.mainText theo đúng phần chữ được phép thay; giữ mọi section/ảnh/nội dung trang chủ khác như bản đã khôi phục.

- Menu Dịch vụ theo yêu cầu mới: không có ảnh hoặc icon minh họa trong các mục desktop/mobile; MenuOffering chỉ hiện tên/mô tả ngắn, mobile giấu mô tả. Hai cột giải pháp/vật liệu và kỹ thuật/gia công, nền trắng/xanh rất nhạt, đường phân cách nét đứt nhẹ, CTA xanh–tím. Giữ đầy đủ mười URL, điều khiển menu/bàn phím, bộ chọn khu vực và các menu khác.

- Thẻ Blog theo ảnh mẫu mới: dùng BlogPostCard cho /blog, chuyên mục và Bài cùng chủ đề. Lưới 3 cột desktop/2 tablet/1 mobile, ảnh cover 2:1, nền xanh xám nhạt #f3f8ff không viền, tiêu đề → giới thiệu ngắn 15 từ → link Đọc thêm kèm mũi tên chéo xuống phải 45° luôn hiển thị. Không có chuyên mục/ngày trong thẻ; giữ metadata header bài chi tiết. Giới thiệu dùng blog-card-excerpts.ts, chỉ thay trình bày, không đổi description SEO. Bỏ khối featured riêng; giữ nguyên tiêu đề/ảnh/nội dung bài chi tiết và URL. Giữ Google Sans Flex cho heading, Inter cho body, màu heading/link hiện hành và link không gạch dưới. Không đổi Blog trang chủ trong đợt này. Bài đầu danh sách eager/high; các ảnh sau lazy. Metadata của header bài chi tiết giữ cách bố trí cũ.

- Chủ website đã hủy mẫu hero ảnh nền/CTA-review nổi: giữ lại kiểu nền sáng, chữ trái/ảnh phải. Không đưa lại overlay hoặc ô review trong hero nếu chưa có yêu cầu mới.

- Hero dịch vụ dùng các marker data-service-hero/data-hero-layout/data-hero-copy/data-hero-actions/data-hero-media và lớp service-heroes.css riêng: nền sáng, giữ bố cục chữ trái/ảnh phải trên desktop; ảnh chiếm phần lớn hơn (khoảng 56% vùng cột), khung 6:5 và bóng nhẹ. Mobile đặt ảnh ngay sau H1 rồi đến giới thiệu/CTA/lợi ích, giữ nguyên H1/nội dung/ảnh/CTA nguồn. PageBanner chỉ nhận bố cục mới khi serviceHero=true; không áp dụng sang trang chủ, Blog hoặc catalogue. Giữ H1 gradient đang xuất bản; bản phối chữ navy ở worktree khác chưa được duyệt xuất bản.

- Trang Liên hệ /lien-he-idecal/ ưu tiên biểu mẫu đặt hàng ở đầu trang, trước địa chỉ và thông tin phụ. Có lựa chọn mua sản phẩm/vật liệu, trường nhu cầu và số lượng hiển thị trực tiếp; giữ tham số sản phẩm, dịch vụ, khu vực/phường và lựa chọn PVC. Luồng đặt hàng hiện là soạn nội dung → sao chép → gửi Zalo để iDecal xác nhận, không hiển thị thông báo đã gửi/đã tạo đơn tự động.

- Trang /decal-quang-cao/ dùng AdvertisingLanding/advertising-landing.ts theo yêu cầu làm lại UX: giữ H1, mô tả, ba ứng dụng, hướng dẫn chọn và sáu sản phẩm hiện có; bố trí bốn dịch vụ in/cắt/bảng hiệu/thang máy, ảnh thi công có nguồn, quy trình và tám FAQ đóng mặc định khớp FAQPage. Giữ liên kết hai dịch vụ con cùng các ID signage-child-service-title/elevator-child-service-title. CTA báo giá chọn thi-cong-decal; không tự đặt giá trọn gói hoặc đổi URL các trang liên quan.

- Các bài nhập từ XML WordPress phải giữ nguyên tiêu đề và toàn bộ nội dung gốc. Chỉ chỉnh nội dung khi chủ website yêu cầu cụ thể; không tự viết lại để đạt điểm SEO.
- Với nội dung chủ website cung cấp và cho biết đã lên TOP Google, giữ đầy đủ nội dung, tiêu đề và URL hiện có. Có thể bổ sung theo yêu cầu và cải thiện bố cục/trình bày; không tự cắt bớt, tóm tắt thay thế hoặc đổi URL.
- Trước khi nhập, kiểm tra tệp thực tế có đúng nội dung được nhắc đến. Nếu tệp không khớp, báo rõ và yêu cầu đúng nguồn; không tự suy diễn nội dung thay thế.

- Trang Quận 12 dùng nội dung gốc từ HTML của chủ website: `src/data/quan-12-original.json`. Giữ toàn bộ 47 khối chữ gốc, đề mục, giá và ảnh; kiểm tra với `docs/quan-12-original-content.json`. URL chính là `/vi-tri/decal-dan-kinh-quan-12/`; không đổi URL hoặc viết lại nội dung chỉ để tối ưu SEO.

- Các trang khu vực có thư viện ảnh thi công lẻ riêng, không hiển thị phần hồ sơ công trình lớn trong nội dung khu vực. Ảnh quản lý qua `/quan-ly-anh-khu-vuc` và thư mục `public/images/khu-vuc/<slug>/`; chỉ hiển thị ảnh thực tế đúng địa bàn, không thay bằng ảnh stock hoặc tự tạo hồ sơ dự án cho mỗi ảnh.

- Cập nhật yêu cầu: trên trang khu vực chỉ giữ thư viện ảnh thi công; không hiển thị thẻ bài Blog liên quan, hồ sơ công trình hoặc CTA dẫn công trình trong nội dung khu vực. Giữ FAQ và liên kết địa bàn.

- Quận 1 và Quận 2 dùng hai bố cục riêng (`Quan1Landing`, `Quan2Landing`), giữ toàn bộ nội dung biên tập, ảnh, đề mục và canonical từ HTML nguồn trong `quan-1-original.json` / `quan-2-original.json`. Không rút gọn thành mẫu trang khu vực chung; không đưa lại thẻ Blog/hồ sơ công trình.

- Quận 3, Quận 4 và Tân Bình dùng các bố cục riêng (`Quan3Landing`, `Quan4Landing`, `TanBinhLanding`) và dữ liệu HTML gốc trong các tệp `*-original.json`. Giữ nguyên nội dung biên tập, ảnh, đề mục, URL theo `district-routes.json`; chỉ bổ sung ghi chú hiện tại bên ngoài đoạn gốc. Mục lục Tân Bình đóng mặc định. Ảnh minh họa không được gán thành ảnh thi công thực tế của địa bàn.

- Thiết kế trang quận/huyện: ưu tiên nền trắng, ít viền/khối màu và nhãn trang trí, chữ phân cấp rõ, ảnh cân đối. Dùng `district-clean.css` để thống nhất nhịp trình bày; vẫn giữ bố cục riêng của các bài nhập gốc, không cắt nội dung hoặc ép về cùng mẫu.

- Không hiển thị thông tin tồn kho, hết hàng, ngừng mẫu hoặc yêu cầu xác nhận tình trạng cung ứng trên trang sản phẩm; giữ các ghi chú quản lý hàng ở tài liệu nội bộ.

- Trang `/decal-dan-kinh-van-phong/` dùng nội dung chủ website gửi từ HTML, lưu tại `src/data/office-glass-original.json`, bố cục `OfficeGlassLanding`. Giữ 8 ảnh nguồn, bảng giá và 7 FAQ. Người dùng đã yêu cầu viết lại tiêu đề giữ từ khóa và thêm ứng dụng phòng ban/công ty vận tải/du lịch trong `office-glass-copy.json`; giữ H1 và meta theo tệp này. Bản nguồn 69 khối được lưu nguyên vẹn; người dùng đã cho phép rút gọn 5 nhóm giải pháp trong `office-glass-presentation.json`, bỏ emoji bàn tay và chuyển link dài thành nút. Các phần còn lại giữ nội dung gốc. Kiểm tra bằng `node scripts/check-office-glass.mjs`.

- Trang /dich-vu-film-dan-noi-that/ dùng HTML film nội thất do chủ website gửi, lưu tại src/data/interior-film-original.json; đối chiếu docs/interior-film-source.json. Giữ 82 khối chữ gốc, 17 ảnh nguồn, 6 nhóm mẫu, 4 lợi ích, 4 ứng dụng và 5 FAQ; chỉ đổi liên kết tới trang đang có khi cần. /dich-vu/film-noi-that/ chuyển về URL gốc này. Kiểm tra bằng node scripts/check-interior-film.mjs.

- Trang /decal-dan-kinh-3d-van-song/ dùng HTML Decal 3D vân sóng do chủ website gửi: src/data/wave-glass-original.json và bản đối chiếu docs/wave-glass-source.json. Giữ 118 nút chữ nguồn, 3 mẫu và giá, 6 ảnh nguồn (gồm 3 ảnh nền CSS và 1 ảnh data-src), 5 ưu điểm, 5 FAQ; giữ H1 và canonical gốc. /dich-vu/decal-mo-3d-van-song/ chuyển về trang dịch vụ này; giữ riêng đường dẫn sản phẩm /san-pham/decal-mo-3d-van-song/. Kiểm tra bằng node scripts/check-wave-glass.mjs.

- Trang /dan-decal-bang-hieu/ là dịch vụ con của Decal quảng cáo (/decal-quang-cao/), nhập từ HTML chủ website gửi: src/data/signage-original.json và docs/signage-source.json. Giữ 67 khối chữ (125 nút chữ nguồn), 6 ảnh, 5 nhóm vật liệu, 4 lợi ích, 5 bước thi công, hai bảng giá đầy đủ (5 và 8 dòng), H1 và canonical gốc. Hai trang Decal quảng cáo có thẻ dẫn dịch vụ con. Không đưa lại chuyển hướng từ URL canonical sang cắt decal. Kiểm tra bằng node scripts/check-signage.mjs.

- Cập nhật trang bảng hiệu theo yêu cầu chủ website: làm lại UX và bỏ/thay nội dung tiếng Anh. Giữ bản nhập và bản đối chiếu nguyên vẹn; lớp hiển thị src/data/signage-presentation.ts áp dụng các thay thế trong signage-copy.json. Cho phép Việt hóa nhãn tiếng Anh, tên vật liệu và từ mô tả theo tệp này; giữ H1, URL, 6 ảnh và toàn bộ giá/đơn vị. Bảng giá đặt sau vật liệu, điện thoại hiển thị từng dòng giá thành thẻ đủ ba cột; menu mục ngắn có trạng thái hiện tại. Nút báo giá chọn đúng dịch vụ thi công trong biểu mẫu.

- Cập nhật quy trình bảng hiệu theo yêu cầu: được rút gọn tiêu đề và 5 bước trong signage-copy.json, thay 11 khối quy trình gốc bằng 5 mô tả ngắn. Giữ nội dung gốc ở hai tệp lưu nguồn; ảnh quy trình bên trái, bước 01–05 bên phải trên desktop, xếp dọc dưới 901px. Chữ bước và mô tả nhỏ hơn; giữ điều kiện bảo hành 6–12 tháng và liên kết in decal. Các phần khác tiếp tục đối chiếu nguồn như trước.

- Trang bảng hiệu có thư viện ảnh thực tế theo signage-gallery.json: lấy ảnh bài Hoa Đạt từ dữ liệu Blog và các ảnh installation số 36, 39, 41, 24, 37 của installation-photo-library.json. Giữ nguồn ảnh, chỉ dùng chú thích đã có căn cứ, không gán thêm địa chỉ hoặc ngày thi công. Có xem ảnh lớn; không thay sáu ảnh của nội dung gốc bằng ảnh thư viện.

- /dan-decal-thang-may/ là dịch vụ con của Decal quảng cáo, dữ liệu tại elevator-service.json. Giữ hai nhóm: film nội thất và decal in quảng cáo; liên kết ở cả hai trang cha Decal quảng cáo, breadcrumb về /decal-quang-cao/. Dùng ảnh thang máy có sẵn, chú thích theo nội dung ảnh; không gán ảnh tham khảo thành công trình mới của iDecal. Không thay bài Blog thang máy hiện có. Kiểm tra bằng node scripts/check-elevator.mjs và scripts/test-elevator.py.
- Cập nhật bố cục văn phòng theo landing HTML mới: hero nền sáng và CTA nền đậm, thẻ dịch vụ có ảnh, lưới giải pháp 3+2, bảng giá rộng. Người dùng cho phép đổi ảnh dịch vụ/giải pháp; ảnh chọn tại `office-glass-visuals.json`, giữ tệp nguồn cũ để đối chiếu.

- Footer dùng nền navy đậm như web cũ kèm gradient nhẹ, khối liên hệ có viền mờ, chữ sáng và nhóm link có gạch nhấn xanh nhạt; giữ 7 social cùng các địa chỉ. Trên mobile các nhóm điều hướng footer đóng mặc định, mở dạng accordion.

- Header giữ nền trắng/chữ xanh đậm, bỏ nút gọi điện và mục Khu vực riêng trong menu chính. Bộ chọn khu vực ở bên phải, mặc định TP. Hồ Chí Minh; khi đang ở trang khu vực thì hiển thị đúng khu vực đó. Mobile chỉ có logo và nút ba gạch; bộ chọn khu vực nằm bên trong menu, không hiển thị cạnh nút ba gạch.

- Toàn bộ màu nhấn vàng cát của giao diện đã được thay bằng xanh dương/xanh nhạt; dùng token `ui-accent` trong Tailwind, không dùng lại `sand` hoặc các màu beige/gold cho nền, nút, viền. Giữ nguyên màu vật liệu thật trong ảnh/bảng màu và logo thương hiệu. Footer dùng gradient navy rất đậm cùng tông thanh bản quyền.

- Quy tắc tiêu đề toàn site, kể cả Blog và tài liệu nhập HTML/XML/DOCX/PDF/CMS: dùng `heading-policy.css`. H1–H6 dùng Lexend Variable từ @fontsource-variable/lexend (Latin, Latin mở rộng, tiếng Việt; giấy phép SIL OFL). Áp dụng qua --heading-font trong heading-policy.css, kể cả chữ/link lồng trong tiêu đề và nội dung nhập mới. H1 gradient xanh–tím, 34–38px; H2 xanh đậm #1b4f7a, không gradient/không ép hoa, thang chung 24–34px và cỡ gọn riêng cho thẻ/sidebar. H3 19px; H4–H6 17px ở mọi màn hình. Body tiếp tục dùng Inter; toàn bộ header/menu desktop/mobile và footer dùng Google Sans Flex, kể cả nút và chữ lồng bên trong. Giữ nguyên font của chữ trong SVG logo/icon. Mọi tiêu đề trên nền tối luôn trắng #fff, bỏ gradient; dùng data-heading-theme="dark" cho khối mới, data-heading-theme="light" cho thẻ sáng bên trong. Không mang font/cỡ/màu từ tài liệu vào giao diện, không dùng inline !important; ánh xạ đề mục thành h1–h6, đoạn thường thành p/li. Giữ nguyên chữ/tiêu đề nguồn. Chạy `node scripts/check-heading-policy.mjs` sau build (đã nằm trong npm test).

- Tất cả Hero đầu trang dùng nền sáng theo `hero-surfaces.css`, giữ ảnh minh họa và H1 gradient. Footer và CTA cuối trang vẫn giữ thiết kế riêng.

- Nhãn nhỏ trên H1/H2 dùng pill gradient nhạt như trang chủ theo `heading-labels.css` (không giả tương tác); nhãn mới dùng data-heading-label. Lợi ích hero dùng BannerBenefits với icon theo nghĩa, chữ không có nền/viền/bo tròn. Giữ nhãn lợi ích nguồn và chọn icon tương ứng, không cắt chữ để ép bố cục.

- CTA cuối trang văn phòng được chủ website cho phép rút gọn: nền sáng, một tiêu đề và một đoạn ngắn, nút tư vấn cùng Hotline/Zalo; bỏ khối nội dung chào bán dài, hộp liên hệ phụ và ba link phụ trong CTA. Giữ bản nguồn office-glass-original.json/docs nguyên vẹn.

- Header dùng nhãn ngắn “Dịch vụ” cho mega menu. Chuyên mục Blog “Vật liệu Decal” thay tên “So sánh vật liệu”, giới thiệu đặc điểm/ứng dụng/cách chọn; giữ slug so-sanh-vat-lieu để bảo toàn liên kết. CMS và trình nhập Blog dùng cùng tên chuyên mục.

- Chủ website đã cho phép đổi tiêu đề cả 16 bài thuộc Vật liệu Decal theo hướng giới thiệu đặc điểm/ứng dụng/cách chọn. Danh sách tiêu đề cũ/mới và hash nội dung giữ nguyên ở docs/material-blog-title-changes.json; title và seoTitle dùng tiêu đề được duyệt này. Đây là ngoại lệ cụ thể cho quy tắc giữ tiêu đề XML; không đổi URL, nội dung, ảnh hoặc các bài ngoài danh sách.

- Nút khu vực header desktop dùng gradient xanh–tím, chữ/icon trắng. Footer bỏ uppercase, giữ kiểu chữ tự nhiên. H2 mobile dưới 768px tăng đúng 2px so với thang hiện tại, gồm cả H2 thẻ/sidebar/Blog; dùng token --heading-h2-bump và --heading-h2-local, không làm tăng desktop.

- Link không gạch dưới trên toàn site; link trong nội dung dùng xanh nổi #006edc, hover tím #6d28d9 và chữ nhấn vừa theo content-links.css. Trên nền tối dùng xanh sáng; giữ giao diện nút/CTA và focus bàn phím. Không đổi nội dung hoặc href chỉ để chỉnh kiểu link.

- Chú thích ảnh Blog: 14px, canh giữa theo ảnh, cách ảnh 6px; dùng figure/figcaption. blog-image-presentation.ts khôi phục cặp ảnh/chú thích khớp dữ liệu figcaption WordPress tại blog-image-captions.json, không nhận nhầm mọi đoạn sau ảnh và không sửa Markdown nguồn. Không khôi phục ảnh thiếu hoặc gán chú thích của bảng thành ảnh. Chữ đoạn thường giữ nguyên; link trong chú thích là inline, không áp vùng chạm 48px của nút độc lập.

- Mục lục Blog: các liên kết H2 có icon tài liệu nét mảnh xanh nhạt (aria-hidden), H3 trong mục lục không icon, cỡ 14px (H2 giữ 16px), thụt vào 40px để phân biệt cấp nội dung; giữ vùng chạm 48px. Không đổi cỡ H3 trong nội dung bài. Giữ tiêu đề, anchor, mục lục đóng mặc định và vị trí sau ảnh/đoạn mở đầu.

- Blog chi tiết: header tiêu đề không có nền màu; giữ H1 gradient. Mục lục nằm trong bài sau ảnh cover và đoạn mở đầu, trước đề mục đầu tiên, đóng mặc định trên mọi màn hình; không đặt lại trên đầu mobile/sidebar. Giữ nguyên đoạn mở đầu và phần nội dung còn lại; nếu bài mở thẳng bằng đề mục thì dùng description sẵn có làm giới thiệu trước mục lục.

- Trong menu mobile: nút khu vực dùng gradient xanh–tím/chữ trắng như desktop. Bên dưới có số 0866.077.040 kèm icon Zalo dẫn https://zalo.me/0866077040 và nút Gọi ngay tel:0866077040; giữ bộ chọn khu vực bên trong menu và các vùng cuộn trên màn hình thấp.

- Trang 404 nằm ở src/pages/404.astro, build ra dist/404.html để Cloudflare Pages trả đúng HTTP 404 khi không có URL. Form dẫn tới /tim-kiem/?q=...; cả hai trang noindex và không vào sitemap. Chỉ mục search-index.json được tạo sau sitemap từ các trang canonical công khai, cập nhật theo mỗi build; loại trang quản trị/noindex. Tìm không dấu và mã mẫu được hỗ trợ. Kiểm tra bằng check-search.mjs và test-search.py (Astro preview cổng 4322).

- Giao diện 404 đã được chủ website yêu cầu thêm ảnh và nhiều màu: dùng recovery-404.css riêng với nền trắng, điểm nhấn xanh/tím và xanh nhạt, hai ảnh có sẵn dẫn đến film trang trí kính và film nội thất. Ô tìm kiếm vẫn là thao tác chính; giữ mã 404, noindex và luồng /tim-kiem/.

- Chủ website xác nhận thiết kế lại trang dịch vụ /dich-vu-film-dan-noi-that/ từ HTML gửi lại: chỉ lấy chữ và ảnh, giữ 82 khối chữ/17 ảnh nguồn; không thay trang vật liệu /film-dan-noi-that/. Bố cục InteriorFilmLanding dùng menu neo bám dưới header, sáu nhóm mẫu có danh sách ứng dụng mở rộng, bốn tab ứng dụng có bàn phím và hiển thị đầy đủ khi tắt JavaScript, năm FAQ đóng mặc định. Giữ H1/canonical/ảnh và các quy tắc màu/tiêu đề toàn site. Kiểm tra check-interior-film.mjs và test-interior-film.py qua Astro preview 4322.

- Khi xuất bản trang film nội thất, chủ website yêu cầu thay liên kết nội thất hiện tại bằng /dich-vu-film-dan-noi-that/: menu desktop/mobile, hai liên kết thẻ dịch vụ trang chủ, thẻ dịch vụ, liên kết tư vấn thi công và gợi ý trang 404 dẫn thẳng tới trang dịch vụ mới. Catalogue vật liệu /film-dan-noi-that/ vẫn truy cập riêng từ các liên kết chọn mẫu sản phẩm.

- Bổ sung được duyệt trên trang dịch vụ film nội thất: ứng dụng Thang máy đặt đầu tiên, mở mặc định và nhấn xanh–tím. Dùng interior-film-applications.ts để thêm nội dung/ảnh từ elevator-service.json, liên kết /dan-decal-thang-may/; giữ bốn ứng dụng nguồn trong JSON gốc. Tổng hiển thị năm ứng dụng, 18 ảnh (17 ảnh nguồn + một ảnh thang máy có sẵn); không gán ảnh tham khảo thành công trình mới.

- H2 riêng trang dịch vụ film nội thất được yêu cầu nhấn rõ hơn: dùng --heading-h2-local cỡ 28–36px (giữ mức cộng 2px mobile của toàn site), chữ xanh đậm và vạch gradient xanh–tím 64 × 4px. Giữ H1 và các tiêu đề nguồn; không áp dụng thay đổi này ra toàn site.

- Ngoại lệ ảnh film nội thất theo yêu cầu mới: thêm 12 JPEG từ New folder (2).rar, lưu nguyên byte tại public/images/film-noi-that/cong-trinh/. interior-film-photos.json ghi nguồn/hash và bảy ảnh thay cho hero, lợi ích, vân gỗ, vân đá, trần, cửa, quầy; resolver trong interior-film-visuals.ts giữ JSON/HTML nguồn và toàn bộ chữ gốc. Cho phép gỡ bảy ảnh cũ khỏi giao diện theo ánh xạ này, không bắt buộc hiển thị chúng lại để đủ 17 ảnh. Thư viện 12 ảnh có xem lớn và giữ trọn khung cho ảnh trước–sau; không gán thêm khách hàng/địa chỉ/ngày thi công. Mục Thang máy tiếp tục dùng ảnh phù hợp đã duyệt.

- Duyệt cuối trang film nội thất: bỏ hai đoạn source.faq.intro khỏi giao diện theo ảnh chỉ định, giữ 80 khối còn lại và đủ năm FAQ. Nguồn/đối chiếu vẫn lưu nguyên 82 khối. Thumbnail thư viện 12 ảnh dùng cover để đầy khung (thay quy tắc contain trước đó); ảnh mở lớn vẫn giữ nguyên ảnh gốc.

- Gộp phim cách nhiệt theo yêu cầu chủ website: trang chính /phim-cach-nhiet-nha-kinh/ dùng ThermalServiceLanding và thermal-service.ts, là dịch vụ có sản phẩm. /phim-cach-nhiet/ và /dich-vu/phim-cach-nhiet/ chuyển 301 trực tiếp về trang chính; fallback render cùng canonical, không tạo thêm bản SEO riêng. Giữ tám sản phẩm phim + hai sản phẩm hỗ trợ, giá/đơn vị và nguồn ảnh; bỏ giới thiệu/catalogue/thương hiệu/CTA trùng. Không đổi URL sản phẩm hoặc bài Blog. Nguồn trước gộp lưu docs/thermal-merge-source.json. Kiểm tra check-thermal-service.mjs và test-thermal-service.py.

- Chủ website yêu cầu quay lại trang chủ cũ: phục hồi trang chủ trước lần thay bộ logo Downloads.rar, nền sáng–tối và khối công trình HomeProjects. Không thêm lại các thay đổi này nếu chưa có yêu cầu mới. Giữ nguyên các cập nhật trang khác và bản sửa footer mobile: social flex-wrap, min-width:0, grid minmax(0,1fr), không tràn ở 320px.

- Dịch vụ in Decal /dich-vu/in-decal/ dùng nội dung HTML chủ website gửi, lưu tại printing-original.json và docs/printing-source.json; bố cục PrintingLanding, CSS printing-landing.css. Giữ H1, hai đoạn giới thiệu, hai công nghệ, năm lợi ích, bốn FAQ và bốn bài cẩm nang/ảnh nguồn; không nhập phần quản trị/scripts hay các section trống. Sáu ảnh nguồn gồm hai ảnh tải gốc về public/images/in-decal và bốn ảnh Blog đã có. Giữ anchor vat-lieu-in/cong-nghe-in/vi-sao-chon-idecal/lp-cau-hoi; URL cũ in-decal-theo-yeu-cau chuyển 301 về route dịch vụ hiện có. Bổ sung phần chọn vật liệu, quy trình và thư viện ảnh từ dữ liệu website; CTA chọn sẵn dịch vụ in-decal.

- Dịch vụ cắt Decal /dich-vu/cat-decal/ nhập từ HTML chủ website gửi: cutting-original.json/docs/cutting-source.json, CuttingLanding và cutting-landing.css. Giữ hai đoạn giới thiệu, bốn loại cắt, bảng giá nguồn năm 2025 đủ năm dòng, bốn bước, bốn lợi ích và bốn FAQ/hai ảnh nguồn. H1 gộp đề mục và phụ đề “theo yêu cầu.”; các mục vật liệu/nhãn ứng dụng lặp được gộp ở cutting-presentation.ts, không nhân bản khối lặp. Nhãn giảm nhiệt dẫn sang giải pháp phim cách nhiệt, không gán lợi ích này cho việc cắt Decal. Bổ sung vật liệu giấy và giải thích bế demi từ dữ liệu trang cũ; giữ câu trả lời nguồn, schema khớp toàn bộ phần hiển thị. Nút Zalo chuẩn hóa 0866077040, CTA chọn cat-decal, URL nguồn chuyển 301 và giữ anchor bảng giá cũ.

- Nội dung bổ sung được yêu cầu cho /dich-vu-film-dan-noi-that/: thêm các từ ngữ nghĩa theo ngữ cảnh chọn vật liệu, báo giá HCM và bảo quản; CTA H2 dùng “Thi công dán film nội thất tại TP.HCM”, phần báo giá có “dán film nội thất HCM”. Giữ nguyên H1/nội dung nguồn. interior-film-presentation.ts giữ năm FAQ gốc, bổ sung hướng dẫn vào câu báo giá và hai FAQ về khác biệt với giấy dán tường/cách bảo quản; tổng bảy FAQ đóng mặc định, dùng chung cho giao diện và schema. Không khẳng định mọi film đều nhập khẩu hoặc giá thấp nhất.

- Chuẩn UX bổ sung theo audit 12/11/2026: ux-policy.css là lớp important đầu tiên, CTA dùng gradient #0878bd–#4f46e5–#7d12f7 và hover đậm, nội dung mobile tối thiểu 16px, controls/nút độc lập và summary có vùng chạm tối thiểu 48px. Giữ link không gạch dưới, nhấn chữ 650 và focus rõ. Chữ phụ dùng #52677c trên nền sáng; chữ/heading trên nền tối giữ màu sáng. Font body Inter được preload Latin/Vietnamese/Latin-ext, heading/menu/footer tiếp tục Google Sans Flex. Hero trang chủ dùng bản ảnh nội bộ cùng hình, eager/high; không đổi bố cục trang chủ.
- Pipeline build chạy optimize-built-pages.mjs sau Astro: dùng Sharp để bổ sung width/height từ ảnh thật khi HTML thiếu, thêm srcset WebP cho ảnh lớn có tiết kiệm >=15%, giữ nguyên img.src/ALT/title và mọi byte ảnh gốc, ảnh xem lớn tiếp tục dẫn gốc. Ảnh dẫn xuất nằm trong dist/images/optimized, không ghi đè public hay tài liệu nguồn. BreadcrumbList chỉ được thêm từ breadcrumb đang hiển thị, không tự tạo phân cấp hoặc số liệu Review/LocalBusiness. Bộ kiểm tra nội dung nguồn vẫn phải chạy qua.

- Mẫu trang chủ đã lưu để dùng lại gồm card sản phẩm và giải pháp, câu hỏi thường gặp và hero. Xem [mốc tham chiếu và vị trí mã nguồn](docs/homepage-import.md#mẫu-trang-chủ-lưu-để-dùng-lại).
