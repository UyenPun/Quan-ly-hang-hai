# HƯỚNG DẪN & NGUYÊN TẮC BẮT BUỘC DÀNH CHO AI AGENT (AGENTS.md)

> **LƯU Ý QUAN TRỌNG DÀNH CHO TẤT CẢ CÁC AI (Antigravity, Cursor, Claude Code, Copilot...):**
> Mỗi khi tiếp nhận yêu cầu liên quan đến việc tạo mới, chỉnh sửa, tái cấu trúc giao diện hoặc phát triển tính năng trong dự án này, **BẮT BUỘC PHẢI ĐỌC VÀ TUÂN THỦ** các tài liệu trong thư mục:
> 📁 `docs/prompts/` và file `DESIGN.md`.

---

## 1. Bản Đồ Hướng Dẫn Bắt Buộc Đọc (Theo Mục Đích)

| Loại công việc cần làm | File hướng dẫn & Prompt template AI bắt buộc phải đọc |
| :--- | :--- |
| **Phát triển nghiệp vụ / feature mới** (ví dụ: customers, products...) | [docs/prompts/01-tao-tinh-nang-moi.md](file:///home/uyentvp/Desktop/evondevKit/docs/prompts/01-tao-tinh-nang-moi.md) |
| **Tạo component UI nguyên tử mới** (ví dụ: dropdown, toggle, tabs...) | [docs/prompts/02-tao-component-ui.md](file:///home/uyentvp/Desktop/evondevKit/docs/prompts/02-tao-component-ui.md) |
| **Sửa lỗi / Debug / Refactor mã nguồn** | [docs/prompts/03-fix-bug-refactor.md](file:///home/uyentvp/Desktop/evondevKit/docs/prompts/03-fix-bug-refactor.md) |
| **Viết báo cáo bàn giao & nghiệm thu tính năng** | [docs/prompts/04-mau-bao-cao.md](file:///home/uyentvp/Desktop/evondevKit/docs/prompts/04-mau-bao-cao.md) |

---

## 2. Các Luật Bất Di Bất Dịch Của Dự Án

1. **Kiến trúc Feature-based**: Mọi tính năng nghiệp vụ phải đặt trong `src/features/<tên-nghiệp-vụ>/` với đầy đủ 4 tầng: `components/`, `composables/`, `constants/`, `services/`. Tuyệt đối không nhồi nhét logic vào file `App.vue` hay viết một file khổng lồ.
2. **HTML & CSS thuần**: Sử dụng Scoped CSS (`<style scoped>`) và biến CSS trong `src/assets/tokens.css`. Tuyệt đối không tự ý cài Tailwind, Bootstrap hoặc thư viện UI bên ngoài.
3. **Audit trước khi code**: Kiểm tra `src/components/ui/` xem component cần dùng đã có chưa trước khi viết mới (tránh trùng lặp).
4. **Báo cáo chuẩn mẫu**: Khi hoàn thành công việc, phản hồi theo đúng cấu trúc tại `docs/prompts/04-mau-bao-cao.md`.

