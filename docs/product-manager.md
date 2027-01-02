# Quản lý sản phẩm

Mở `/quan-ly-san-pham/`. Trang không được đưa vào sitemap hay kết quả tìm kiếm. Việc ghi dữ liệu được GitHub xác thực, không dựa vào việc giấu đường dẫn.

1. Tạo GitHub fine-grained personal access token với chủ sở hữu `iDecal`, chỉ kho `idecal` và quyền `Contents — Read and write`. Tài khoản phải có quyền ghi kho. Nếu tổ chức yêu cầu phê duyệt token, chờ phê duyệt trước khi kết nối.
2. Nhập token trong trang quản lý. Token chỉ nằm trong bộ nhớ của tab, không lưu vào localStorage, sessionStorage, kho mã hay máy chủ website. Đóng tab hoặc ngắt kết nối để bỏ token.
3. Chọn sản phẩm, chỉnh thông tin hoặc thêm sản phẩm mới. Ảnh hỗ trợ JPG, PNG, WebP, AVIF, tối đa 5 MB/ảnh. Có thể thay ảnh, bỏ ảnh khỏi sản phẩm và sắp xếp ảnh đại diện. Các tệp ảnh cũ không bị xóa khỏi kho vì có thể được dùng ở nơi khác.
4. Lưu bản nháp và xem lại danh sách thay đổi. Bản nháp chỉ tồn tại trong tab hiện tại. Đường dẫn sản phẩm cũ được khóa để giữ liên kết. Xóa sản phẩm khiến URL đó không còn được tạo ở lần triển khai tiếp theo.
5. Xuất bản để lưu dữ liệu và ảnh mới trong cùng một commit vào `main`. Cloudflare Pages tự triển khai theo cấu hình Git hiện có. Liên kết commit giúp kiểm tra hoặc khôi phục qua lịch sử GitHub. Trang không báo website đã triển khai xong chỉ vì commit đã lưu.

Trước khi ghi, trình quản lý so sánh blob sản phẩm với phiên bản tải khi kết nối. Nếu có thay đổi khác, yêu cầu tải lại để tránh ghi đè. Tree mới dùng commit hiện tại làm gốc và cập nhật ref không ép ghi, nên thay đổi đồng thời sau đó cũng bị GitHub từ chối.

Dữ liệu hiện có ngoài các trường trong biểu mẫu được giữ khi sửa. Không có token hay tài khoản quản trị được nhúng trong bản build.

## Khi lỗi quyền truy cập

Không tải lại tab đang có bản nháp. Có thể nhập token mới vào mục kết nối và bấm “Kết nối / thay token”; trang giữ bản nháp nếu dữ liệu gốc chưa thay đổi. Lỗi hiển thị bước bị chặn, mã HTTP và thông báo GitHub để phân biệt token hết hạn, thiếu quyền, chờ phê duyệt, giới hạn yêu cầu hoặc quy tắc nhánh. Token Cloudflare không dùng để quản lý sản phẩm.
