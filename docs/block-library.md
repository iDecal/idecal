# iDecal Block Library

Chọn danh mục theo nội dung của trang, sau đó chọn biến thể theo bố cục. Mỗi biến thể là một component Astro hoặc một giá trị `variant` của component dùng chung. Các mẫu dùng CSS và font toàn cục của website.

| Danh mục | V1 | V2 | V3 |
| --- | --- | --- | --- |
| Hero | Đã gỡ mẫu khỏi thư viện | [Hero trang chủ](../src/components/homepage/HomeHero.astro) có nhóm điểm mạnh | [Header ảnh đại diện](../src/components/FeaturedPageHeader.astro) có điều hướng |
| Lợi ích | [Tại sao chọn iDecal](../src/components/WhyChooseIDecal.astro) với ảnh và liên hệ | [Lưới giải pháp](../src/components/SolutionOverview.astro) có icon | |
| Lưới sản phẩm | [ProductGrid](../src/components/blocks/ProductGrid.astro) dạng thẻ rộng | `ProductGrid` dạng lưới gọn | `ProductGrid` dạng dải cuộn ngang |
| Bảng giá | [PriceTable](../src/components/blocks/PriceTable.astro) dạng bảng cuộn ngang | Đã gỡ mẫu khỏi thư viện | [PricingPlans](../src/components/PricingPlans.astro) dạng thẻ giá nổi bật |
| Trước và sau | [BeforeAfter](../src/components/blocks/BeforeAfter.astro) với hai ảnh bằng nhau | Đã gỡ mẫu khỏi thư viện | |
| Thông số kỹ thuật | [TechnicalSpecs](../src/components/blocks/TechnicalSpecs.astro) dạng hàng | `TechnicalSpecs` dạng ô thông số | |
| Công trình | [ProjectShowcaseGrid](../src/components/ProjectShowcaseGrid.astro) có phân trang | [HomeRecentProjects](../src/components/homepage/HomeRecentProjects.astro) dạng dải công trình gần đây | Đã gỡ mẫu khỏi thư viện |
| Quy trình | Đã gỡ mẫu khỏi thư viện | [Process](../src/components/blocks/Process.astro) dạng lưới các bước | `Process` dạng thẻ so le có icon |
| Câu hỏi thường gặp | [AccordionFaq](../src/components/blocks/AccordionFaq.astro) một cột | `AccordionFaq` hai cột trên màn hình rộng | Đã gỡ mẫu khỏi thư viện |
| Kêu gọi hành động | Đã gỡ mẫu khỏi thư viện | [HomeConsultation](../src/components/homepage/HomeConsultation.astro) có hotline | [QuoteRequest](../src/components/QuoteRequest.astro) soạn email báo giá |

## Xem và chỉnh sửa

Mở `/component/` để xem các mẫu theo nhóm. Gọi mẫu theo tên nhóm và mã, chẳng hạn **Công trình V4**, hoặc dùng liên kết `/component/#cong-trinh-v4`. Trang ghi tên tệp nguồn ngay trên từng mẫu.

Sửa component trong `src/components` khi muốn áp dụng cho mọi trang đang import component đó. Sửa dữ liệu trong [BlockLibrary.astro](../src/previews/BlockLibrary.astro) khi muốn đổi ví dụ của thư viện. Astro cập nhật bản xem trước khi lưu. Website tĩnh nhận thay đổi sau lần build và xuất bản tiếp theo.

## Gắn vào một trang Astro

Import component cần dùng trong phần frontmatter của trang. Với component nhận `variant`, truyền chữ thường `v1`, `v2` hoặc `v3` như bảng trên. Bỏ prop này để dùng V1.

```astro
---
import AccordionFaq from '../components/blocks/AccordionFaq.astro';

const faqs = [
  {
    question: 'Cần chuẩn bị gì để nhận báo giá?',
    answer: 'Gửi kích thước, ảnh bề mặt và khu vực thi công để iDecal tư vấn.',
  },
];
---

<AccordionFaq title="Câu hỏi trước khi thi công" items={faqs} variant="v2" />
```

- `ProductGrid` nhận `products` đã chọn từ [catalogue](../src/data/catalogue.ts). Thẻ dùng cùng giá bán và giá thi công với danh mục hiện tại.
- `PriceTable` nhận `rows` có `title`, `salePrice`, `installationPrice`, `note`. Chỉ truyền các mức giá đã duyệt cho trang đó.
- `BeforeAfter` nhận `before` và `after`. Mỗi ảnh có `src`, `alt`, `width`, `height`. Dùng hai ảnh của cùng công trình.
- `TechnicalSpecs` nhận `specs` gồm `label` và `value`. `Process` nhận `steps` gồm `title` và `description`.
- Với `HomeHero` và `HomeConsultation`, bọc trong [HomeSections](../src/components/homepage/HomeSections.astro) để nạp CSS trang chủ. Khi dùng `HomeHero` tại trang khác, truyền slot `actions` trỏ tới đích có trên trang. Chỉ đặt một bản của từng khối này trên mỗi trang vì chúng dùng ID cố định.
- Dùng một hero có H1 trên mỗi trang. Những khối nội dung còn lại dùng H2. Đặt liên kết xanh trên nền sáng và chữ trắng trên nền xanh đậm hoặc ảnh phủ tối qua `data-link-tone="light"` hoặc `data-link-tone="dark"`.

Các mẫu bổ sung như bài viết gần đây, lưới ảnh giải pháp và khối ảnh xen kẽ nằm trong [danh sách component đã lưu](homepage-import.md#component-thiết-kế-để-dùng-khi-cần).

[CompanyServices](../src/components/CompanyServices.astro) bổ sung V3 cho nhóm Lợi ích. [ContactBanner](../src/components/ContactBanner.astro) bổ sung V4 cho nhóm Kêu gọi hành động. Cả hai có trên trang mẫu `/mau-component/`.

[PricingPlans](../src/components/PricingPlans.astro) là V3 của nhóm Bảng giá. [ClientReviews](../src/components/ClientReviews.astro) hiển thị đánh giá với ảnh tròn và nút chuyển. Trang mẫu dùng bảng giá hiện có và ghi rõ nội dung đánh giá minh họa.

[SolutionOverview](../src/components/SolutionOverview.astro) là V2 của nhóm Lợi ích và được dùng trên trang Decal dán kính văn phòng. Mẫu hỗ trợ nội dung giới thiệu và mô tả có liên kết.

[CompanyCollage](../src/components/blocks/CompanyCollage.astro) là V5 của nhóm Lợi ích, có hai ảnh xếp lớp và ô số liệu. Truyền `primaryImage`, `secondaryImage`, `stat` và `attribution`; slot `signature` dùng khi có chữ ký đã duyệt.

[ServiceStandards](../src/components/blocks/ServiceStandards.astro) là V6 của nhóm Lợi ích, gồm ảnh, tiêu chuẩn dịch vụ và nút điều hướng. Component dùng chung ở trang Giới thiệu và trang mẫu.

[MaterialCardGrid](../src/components/blocks/MaterialCardGrid.astro) là V4 của nhóm Lưới sản phẩm, dành cho mẫu vật liệu có mô tả, ứng dụng và liên kết chọn mẫu. Trang mẫu hiển thị ba thẻ qua `limit`; trang dịch vụ hiển thị đủ sáu thẻ.

[ContactHero](../src/components/blocks/ContactHero.astro) là V4 của nhóm Hero, gồm hai nút điều hướng, ảnh và thẻ hotline có thể gọi. Truyền `heading="h2"` khi dùng bên dưới H1 của trang.

[DirectoryHero](../src/components/DirectoryHero.astro) là Hero V5. Mẫu Công trình V4 đã được gỡ khỏi thư viện. Công trình V5 dùng `HomeRecentProjects` với `variant="cards"`. [GlassMeasurementGuide](../src/components/GlassMeasurementGuide.astro) là Đo kính V1.

[FeatureMatrix](../src/components/blocks/FeatureMatrix.astro) là mẫu So sánh tính năng V1, nhận `models` và các `rows` theo thứ tự cột. Mẫu phim lấy VLT, UV và IR từ dữ liệu có sẵn của iDecal.

Nhóm Header, Navigation và Footer trong `/component/` dùng Header và Footer đang chạy, cùng [NavigationLinks](../src/components/blocks/NavigationLinks.astro) lấy liên kết từ dữ liệu menu chính.

[ThermalProductCard](../src/components/blocks/ThermalProductCard.astro) là V5 của nhóm Lưới sản phẩm, dùng chung với trang dịch vụ phim cách nhiệt. Truyền một mục `film` đã có ảnh, VLT, UV, IR, giá tham khảo và đường dẫn sản phẩm.
