# Bố cục các trang dịch vụ

Các trang dịch vụ dùng lại các component trong thư viện, giữ dữ liệu riêng, ảnh, bảng giá và ID liên kết của từng trang.

Luồng đọc được sắp xếp theo các nhóm nội dung sau, chỉ dùng những nhóm có nội dung thật trên trang.

1. Hero và thông tin giới thiệu.
2. Lợi ích, giải pháp và phạm vi dịch vụ.
3. Vật liệu, mẫu và thương hiệu.
4. Ứng dụng theo không gian.
5. Bảng giá và các yếu tố ảnh hưởng chi phí.
6. Quy trình thực hiện.
7. Ảnh thi công và kết quả thực tế.
8. FAQ.
9. Bài liên quan và liên hệ/báo giá.

Đã rà soát các template OfficeGlassLanding, CuttingLanding, PrintingLanding, InteriorFilmLanding, ThermalServiceLanding, AdvertisingLanding, WaveGlassLanding, SignageLanding, ElevatorLanding, ServiceLanding và LegacyServiceLanding. Template vốn đúng thứ tự được giữ nguyên. Các ID cũ đi cùng section tương ứng khi chuyển vị trí.

Trang kính văn phòng sử dụng ServicePhotoGrid cho năm giải pháp và PriceTable cho bảng giá. Thuộc tính actionLabel của ServicePhotoGrid giữ lời gọi hành động riêng của từng thẻ. Những trang khác tiếp tục dùng các component đã có như MaterialCardGrid, FeatureMatrix, Process, SplitFaq và SplitServiceCta.

## Màu nút báo giá

Nút đã được xử lý thành data-site-quote dùng một cặp màu từ hai biến --quote-fill và --quote-ink. Quy tắc nền, chữ và nhãn của nút cùng nằm trong layer component-link-tone để không bị lớp màu chữ của section ghi đè. Nút trắng trên nền tối có chữ xanh. Nút xanh có chữ trắng. Nút báo giá phụ trong Hero dùng nền trắng, chữ và viền xanh. Trạng thái focus có viền xanh rõ ràng.

Kiểm tra trực tiếp bản build gồm trạng thái thường, hover và focus tại các chiều rộng 390, 1024 và 1440px. Việc kiểm tra này đánh giá các nút báo giá được đo, không thay thế một đợt đánh giá WCAG toàn website.
