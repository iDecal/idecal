# Component nội dung trên các trang

Giữ nguyên trang chủ, giới thiệu, liên hệ, blog và chi tiết công trình.

Các trang dịch vụ, sản phẩm, thương hiệu, bảng giá, hướng dẫn, danh sách công trình và khu vực dùng component theo phần nội dung. Các component đã có như ContactHero, ServicePhotoGrid, PriceTable, Process, ImageBenefits và SplitFaq tiếp tục được dùng. Nội dung riêng không thuộc các cấu trúc đó được giữ trong ContentSection và RichContent, gồm cả nội dung khu vực nhập từ website cũ.

Mẫu mới được tra cứu tại /component/#noi-dung-v1 và /component/#noi-dung-v2. Không đổi ID hoặc liên kết của các mẫu cũ.

Việc chuyển đổi giữ nguyên nội dung văn bản, ảnh, ID và liên kết của trang. Không thay nội dung thật bằng nội dung minh họa của thư viện.

## Các template chuyển đổi section

- `src/components/AdvertisingLanding.astro` — 5 section
- `src/components/BlogPostShowcase.astro` — 1 section
- `src/components/ContactBanner.astro` — 1 section
- `src/components/CuttingLanding.astro` — 6 section
- `src/components/DesignServiceContent.astro` — 2 section
- `src/components/DirectoryHero.astro` — 1 section
- `src/components/DistrictDirectory.astro` — 1 section
- `src/components/DistrictZipArticle.astro` — 1 section
- `src/components/DistrictZipLanding.astro` — 1 section
- `src/components/ElevatorLanding.astro` — 5 section
- `src/components/ElevatorServiceCard.astro` — 1 section
- `src/components/HcmLanding.astro` — 5 section
- `src/components/HcmWardDirectory.astro` — 1 section
- `src/components/InstallationEvidence.astro` — 3 section
- `src/components/InstallationPhotoGallery.astro` — 1 section
- `src/components/InstallationServiceContent.astro` — 2 section
- `src/components/InteriorFilmLanding.astro` — 4 section
- `src/components/InteriorFilmProductIntro.astro` — 5 section
- `src/components/LegacyServiceLanding.astro` — 2 section
- `src/components/LocalInstallationPhotos.astro` — 1 section
- `src/components/OfficeGlassLanding.astro` — 7 section
- `src/components/PVCColorChart.astro` — 1 section
- `src/components/PageBanner.astro` — 1 section
- `src/components/PricingPlans.astro` — 1 section
- `src/components/PrintingLanding.astro` — 5 section
- `src/components/PrintingServiceContent.astro` — 3 section
- `src/components/ProductBrands.astro` — 1 section
- `src/components/ProductCatalog.astro` — 1 section
- `src/components/ProductLanding.astro` — 3 section
- `src/components/ProductTopicLinks.astro` — 1 section
- `src/components/ProjectShowcaseGrid.astro` — 1 section
- `src/components/ProtectionGuide.astro` — 1 section
- `src/components/Quan12Landing.astro` — 3 section
- `src/components/Quan1Landing.astro` — 1 section
- `src/components/Quan3Landing.astro` — 5 section
- `src/components/Quan4Landing.astro` — 5 section
- `src/components/QuoteRequest.astro` — 1 section
- `src/components/QuyNhonMap.astro` — 1 section
- `src/components/RegionalLanding.astro` — 5 section
- `src/components/ServiceHero.astro` — 1 section
- `src/components/ServiceLanding.astro` — 1 section
- `src/components/ServicePricing.astro` — 2 section
- `src/components/ServiceSupport.astro` — 1 section
- `src/components/SignageLanding.astro` — 9 section
- `src/components/SignageServiceCard.astro` — 1 section
- `src/components/SolutionOverview.astro` — 1 section
- `src/components/SplitServiceCta.astro` — 1 section
- `src/components/ThermalServiceLanding.astro` — 9 section
- `src/components/WaveGlassLanding.astro` — 4 section
- `src/pages/404.astro` — 1 section
- `src/pages/chinh-sach-bao-hanh.astro` — 2 section
- `src/pages/cong-trinh-hoan-thanh/index.astro` — 2 section
- `src/pages/dat-dich-vu.astro` — 1 section
- `src/pages/dich-vu/index.astro` — 6 section
- `src/pages/huong-dan-do-kinh.astro` — 4 section
- `src/pages/khu-vuc/[slug].astro` — 7 section
- `src/pages/khu-vuc/index.astro` — 4 section
- `src/pages/khu-vuc/tp-hcm/[district].astro` — 5 section
- `src/pages/thuong-hieu/[slug].astro` — 1 section
- `src/pages/tim-kiem.astro` — 1 section

## Rà soát UX và kiến trúc thông tin

Ảnh đánh giá ghi nhận Information Architecture 66/100 và các mức confidence 50–60%. Không dùng ảnh đó để tuyên bố điểm mới hoặc chứng nhận WCAG.

Các trang trong phạm vi có thêm PageOrientation. Breadcrumb giúp xác định nhóm trang và vị trí hiện tại. Trang đã có breadcrumb tiếp tục dùng breadcrumb sẵn có. Trang có ít nhất ba tiêu đề H2 có thêm mục lục đóng/mở, tạo liên kết tới đúng tiêu đề và hỗ trợ focus bàn phím. Không tạo mục lục rỗng hoặc thêm vào các trang được loại trừ.

Mẫu mới có tại /component/#noi-dung-v3. Chi tiết công trình và blog giữ nội dung và template cũ. Trang chủ, giới thiệu và liên hệ cũng nằm ngoài phạm vi thay đổi.

Kiểm tra trước khi xuất bản gồm Astro check, toàn bộ npm test, so sánh văn bản của 351 trang build, bố cục desktop/mobile và thao tác mục lục trên các trang đại diện.
