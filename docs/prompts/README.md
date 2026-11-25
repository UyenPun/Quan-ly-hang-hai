# 📚 Thư Viện Prompt & Mẫu Báo Cáo Nghiệp Vụ (docs/prompts/)

Thư mục này chứa các **lệnh Prompt chuẩn hóa** và **Mẫu báo cáo** được thiết kế riêng cho dự án Vue 3 HTML/CSS thuần (theo tiêu chuẩn evondevKit).

Mục đích:
1. **Dành cho lập trình viên**: Mỗi khi bạn muốn giao việc cho AI (tạo tính năng mới, tạo component, sửa bug, tối ưu code), bạn chỉ cần sao chép nội dung file tương ứng và gửi cho AI.
2. **Dành cho AI Agent**: Mọi AI (Antigravity, Cursor, Claude Code, Copilot) khi đọc file `AGENTS.md` hoặc `DESIGN.md` đều bị ép buộc phải tham chiếu thư mục này trước khi viết code.

---

## 📑 Danh Mục Tài Liệu & Prompt Mẫu

| STT | Tên Tài Liệu | Mục Đích Sử Dụng | Khi Nào Dùng |
| :---: | :--- | :--- | :--- |
| **01** | [01-tao-tinh-nang-moi.md](./01-tao-tinh-nang-moi.md) | Prompt tạo module tính năng nghiệp vụ mới | Khi cần dựng tính năng mới (ví dụ: Quản lý khách hàng, Sản phẩm, Báo cáo thống kê...) |
| **02** | [02-tao-component-ui.md](./02-tao-component-ui.md) | Prompt tạo UI Component nguyên tử | Khi cần thêm component dùng chung (ví dụ: Dropdown, Tabs, Switch, Tooltip...) |
| **03** | [03-fix-bug-refactor.md](./03-fix-bug-refactor.md) | Prompt rà soát lỗi & tối ưu mã nguồn | Khi gặp bug, màn hình bị giật lag, CSS vỡ, hoặc cần dọn dẹp code |
| **04** | [04-mau-bao-cao.md](./04-mau-bao-cao.md) | Mẫu báo cáo hoàn thành công việc | Cấu trúc chuẩn để AI báo cáo sau mỗi lần hoàn thành nhiệm vụ |

---

## 🎯 Cách Dùng Đơn Giản Nhất

### Cách 1: Nói trực tiếp với AI trong khung Chat
Bạn chỉ cần nhắn một câu ngắn gọn như:
> *"Hãy đọc file `docs/prompts/01-tao-tinh-nang-moi.md` và tạo giúp tôi module `products` (Quản lý sản phẩm) nhé."*

AI sẽ tự động đọc file prompt đó, áp dụng toàn bộ kiến trúc Feature-based, HTML/CSS thuần và xuất code hoàn chỉnh.

### Cách 2: Copy template trong file và điền thông tin của bạn
Mỗi file đều có phần **"Khung Prompt Điền Sẵn"** (User Prompt Template), bạn chỉ cần copy, thay đổi các thông số (tên màn hình, các trường dữ liệu) và nhấn gửi.

