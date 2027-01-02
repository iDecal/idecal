# Phân bố FAQ

Các trang có FAQ dùng xen kẽ hai mẫu có sẵn trong thư viện. V4 dùng `SplitFaq` (tiêu đề, ảnh minh họa và câu hỏi bên cạnh); V5 dùng `AccordionFaq` với `variant="v3"` (các thẻ bo góc).

`AdaptiveFaq` chọn mẫu theo `src/data/faq-layouts.json`. Danh sách được phân bố xen kẽ theo đường dẫn canonical; các URL alias của cùng trang dùng cùng mẫu. Trang chủ và các trang thư viện được loại trừ. Trang mới chưa có trong danh sách dùng phép chọn cố định theo đường dẫn; khi bổ sung trang, cập nhật danh sách nếu cần giữ thứ tự xen kẽ của toàn bộ nhóm.

Câu hỏi, nội dung HTML, nhóm, ID heading, anchor, mô tả và liên kết đều được chuyển nguyên sang component tương ứng. Accordion trên trang nội dung bắt đầu đóng. FAQ được trích từ bài blog dùng cùng danh sách và cùng kiểu thẻ; bài gốc và dữ liệu schema không bị sửa.

`check-faq-layouts.mjs` kiểm tra phân bố, alias, ảnh minh họa theo mẫu, ID, trạng thái đóng và việc giữ nguyên trang chủ. Các kiểm thử FAQ theo dịch vụ/khu vực tiếp tục đối chiếu câu trả lời với schema.
