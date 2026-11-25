# 04. Mẫu Báo Cáo Nghiệm Thu Công Việc (Task Report Template)

> **Mục đích**: Đây là cấu trúc báo cáo chuẩn mực mà AI phải sử dụng mỗi khi hoàn thành việc tạo tính năng mới, tạo component hoặc fix bug trong dự án này.

---

## 🤖 Định Dạng Báo Cáo Chuẩn (AI Report Format)

Mỗi khi hoàn thành một yêu cầu, AI cần phản hồi lại người dùng theo khung 4 phần rõ ràng dưới đây:

---

### [Tên Công Việc / Tính Năng Đã Thực Hiện]

#### 1. Tóm tắt kết quả
- **Nghiệp vụ**: [Tên nghiệp vụ hoặc component được xử lý]
- **Kiến trúc áp dụng**: Feature-based (`src/features/...`) hoặc Reusable UI (`src/components/ui/...`)
- **Công nghệ**: Vue 3 + HTML/CSS thuần (Scoped CSS & `tokens.css`)

#### 2. Danh sách các file đã tạo / chỉnh sửa
- `[Đường dẫn file 1]`: [Mô tả ngắn gọn chức năng của file]
- `[Đường dẫn file 2]`: [Mô tả ngắn gọn chức năng của file]
- `[Đường dẫn file 3]`: [Mô tả ngắn gọn chức năng của file]

#### 3. Điểm nổi bật & Trạng thái hỗ trợ
- [x] Đầy đủ trạng thái: Default, Hover, Active, Focus, Loading, Empty State.
- [x] Đã hỗ trợ đồng bộ cả 2 chế độ Sáng (Light) và Tối (Dark).
- [x] Tách biệt hoàn toàn giữa UI và Business Logic (dễ viết Unit Test và bảo trì sau này).
- [x] Kiểm tra lệnh build (`npm run build`): **Thành công (0 lỗi)**.

#### 4. Hướng dẫn kiểm tra & Bước tiếp theo
- Hướng dẫn nhanh cho người dùng cách mở hoặc test tính năng vừa tạo trên trình duyệt.
- Gợi ý những việc có thể làm tiếp theo (ví dụ: gắn API thực tế, bổ sung phân trang...).

---

