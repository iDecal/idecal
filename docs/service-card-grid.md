# Dịch vụ V2

Component `src/components/blocks/ServiceCardGrid.astro` được giới thiệu tại `/component/#dich-vu-v2`. Mẫu giữ bố cục ảnh phía trên, nội dung thẻ màu trắng và nút xem toàn bộ ở giữa. Màu và font lấy từ hệ thống của iDecal, với nội dung 16px và chú thích 14px.

Các props gồm `title`, `items`, cùng các trường tùy chọn `id`, `eyebrow`, `description`, `action`. Mỗi item gồm `title`, `description`, `href` và `image` có src/alt/width/height. `meta` và `price` là hai nhãn tùy chọn ở cuối thẻ. Không tự động thêm giá hoặc thời lượng khi không có dữ liệu.

Lưới hiển thị 1, 2 hoặc 4 cột theo chiều rộng container. Mỗi thẻ là một liên kết duy nhất, có trạng thái focus. Hiệu ứng dịch chuyển được tắt khi người dùng chọn giảm chuyển động.

Mẫu thư viện dùng bốn dịch vụ thật và ảnh đang có trong website. Nhãn “Theo báo giá” không phải một mức giá cố định. Component mới được thêm vào thư viện, chưa thay thế các section đang dùng ở trang chủ hoặc trang dịch vụ.
