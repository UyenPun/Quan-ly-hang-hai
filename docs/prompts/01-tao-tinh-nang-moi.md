# 01. Prompt Chuẩn: Dựng Tính Năng / Nghiệp Vụ Mới

> **Mục đích**: Dùng prompt này khi bạn muốn AI tạo một module tính năng mới (ví dụ: Quản lý khách hàng, Quản lý kho, Sản phẩm, Báo cáo...) đảm bảo chuẩn kiến trúc nghiệp vụ, dễ bảo trì và không làm rác dự án.

---

## 🤖 Phần AI Bắt Buộc Phải Tuân Thủ (AI System Rules)

Khi nhận yêu cầu tạo tính năng mới, AI phải thực hiện đúng 5 bước sau:

1. **Khởi tạo thư mục tính năng** theo kiến trúc Feature-based:
   ```
   src/features/<tên-nghiệp-vụ>/
   ├── components/       # Các UI component con (bảng, form, filter, stats...)
   ├── composables/      # Composable use<TênNghiệpVụ>.js (toàn bộ state, computed, actions)
   ├── constants/        # <tên>.constant.js (enum trạng thái, options lọc, map nhãn)
   └── services/         # <tên>.service.js (tầng mock data hoặc API fetch)
   ```
2. **Tạo trang View tương ứng** tại: `src/views/<TênNghiệpVụ>View.vue`.
3. **Sử dụng lại UI Component có sẵn** từ `@/components/ui` (`AppButton`, `AppCard`, `AppBadge`, `AppInput`, `AppModal`) thay vì tự code lại nút hay ô input mới.
4. **Viết CSS thuần** trong thẻ `<style scoped>`, sử dụng 100% biến CSS từ `src/assets/tokens.css` (`var(--primary)`, `var(--surface)`, `var(--border)`...). Không dùng Tailwind hay thư viện UI khác.
5. **Hỗ trợ đầy đủ trạng thái**: Default, Hover, Loading, Empty State, Error State và Dark/Light mode.

---

## 📋 Mẫu Prompt Dành Cho Bạn (Copy & Dán)

```markdown
Hãy đọc file docs/prompts/01-tao-tinh-nang-moi.md và tạo giúp tôi tính năng mới theo thông tin sau:

1. Tên nghiệp vụ: [Ví dụ: Quản lý khách hàng (customers)]
2. Mục đích màn hình: [Ví dụ: Xem danh sách khách hàng, theo dõi chi tiêu và thêm khách hàng mới]
3. Các trường dữ liệu chính:
   - [Tên trường 1: Tên khách hàng (Họ tên, email, sđt)]
   - [Tên trường 2: Hạng thành viên (Kim cương, Vàng, Bạc, Đồng)]
   - [Tên trường 3: Tổng chi tiêu (VNĐ)]
   - [Tên trường 4: Trạng thái (Hoạt động, Đang khóa)]
4. Hành động chính:
   - Thống kê (Tổng khách hàng, Khách VIP, Doanh thu trung bình)
   - Tìm kiếm theo tên/email, lọc theo hạng thành viên
   - Modal thêm mới khách hàng
5. Yêu cầu công nghệ:
   - Vue 3 (<script setup>), HTML & CSS thuần (Scoped CSS) dùng biến từ tokens.css.
   - Chia tách đầy đủ 4 tầng trong src/features/[tên-nghiệp-vụ]/.
   - Tạo View tại src/views/[TênNghiệpVụ]View.vue.
```

