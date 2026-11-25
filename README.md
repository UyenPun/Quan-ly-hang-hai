# EvondevKit - Dự Án Mẫu Vue 3 (Feature-Based Architecture)

Dự án mẫu Vue 3 được tái cấu trúc theo **Feature-based / Domain-driven Architecture** (cấu trúc theo từng phân hệ nghiệp vụ), giúp code dễ đọc, dễ fix bug, dễ bảo trì và dễ mở rộng khi dự án lớn dần.

---

## 📁 Cấu Trúc Mã Nguồn Chuẩn Nghiệp Vụ (`src/`)

```
src/
├── assets/                          # Design system & CSS tokens
│   ├── base.css                     # Reset & typography nền tảng
│   └── tokens.css                   # CSS Variables (Màu, font, spacing, theme)
│
├── components/                      # Shared Components (Dùng chung cho toàn app)
│   ├── common/                      # Thành phần layout chung
│   │   └── TheNavbar.vue            # Thanh điều hướng trên cùng, theme toggle
│   └── ui/                          # Thư viện UI nguyên tử (Atomic / Primitives)
│       ├── AppBadge.vue             # Huy hiệu trạng thái
│       ├── AppButton.vue            # Nút bấm (primary, secondary, danger...)
│       ├── AppCard.vue              # Thẻ container
│       ├── AppInput.vue             # Ô nhập liệu có validation & label
│       ├── AppModal.vue             # Hộp thoại Modal
│       └── index.js                 # Export tập trung
│
├── composables/                     # Global State & Hooks dùng chung
│   ├── useTheme.js                  # Quản lý giao diện Sáng / Tối (Dark/Light mode)
│   └── useI18n.js                   # Quản lý đa ngôn ngữ (VI / EN), reactivity & localStorage
│
├── locales/                         # Từ điển đa ngôn ngữ (i18n)
│   ├── vi.js                        # Ngôn ngữ Tiếng Việt
│   ├── en.js                        # Ngôn ngữ Tiếng Anh
│   └── index.js                     # Export messages tập trung
│
├── features/                        # 🌟 BÓC TÁCH THEO NGHIỆP VỤ (Feature-based)
│   └── orders/                      # Phân hệ: Quản lý đơn hàng
│       ├── components/              # Các UI component riêng của nghiệp vụ Order
│       │   ├── OrderStats.vue       # Thẻ thống kê KPI
│       │   ├── OrderFilterBar.vue   # Bộ lọc trạng thái & tìm kiếm
│       │   ├── OrderTable.vue       # Bảng hiển thị danh sách đơn hàng
│       │   └── OrderCreateModal.vue # Modal nhập liệu tạo đơn hàng mới
│       ├── composables/             # Logic nghiệp vụ, state & computed
│       │   └── useOrders.js         # Toàn bộ logic lọc, tìm kiếm, tạo đơn
│       ├── constants/               # Hằng số, enum trạng thái
│       │   └── order.constant.js    # STATUS_MAP, FILTER_OPTIONS
│       └── services/                # Tầng giao tiếp dữ liệu (API Layer)
│           └── order.service.js     # Mock API hoặc gọi Axios/Fetch
│
├── utils/                           # Hàm tiện ích thuần túy (Pure Functions)
│   └── formatters.js                # formatCurrency (VNĐ), generateId...
│
├── views/                           # Màn hình lớn tập hợp các feature
│   └── OrderManagementView.vue      # View chính của trang Quản lý đơn hàng
│
├── App.vue                          # Root Component tinh gọn (Shell layout)
└── main.js                          # Khởi tạo Vue Application
```

---

## 💡 Vì Sao Cấu Trúc Này Dễ Bảo Trì & Dễ Phát Triển?

1. **Dễ Fix Bug (Tách biệt UI và Business Logic)**:
   - UI (`OrderTable.vue`, `OrderStats.vue`) chỉ lo phần hiển thị.
   - Logic tính toán, lọc dữ liệu nằm trọn trong `useOrders.js`.
   - Dữ liệu và API nằm ở `order.service.js`. Khi API backend đổi endpoint hoặc format JSON, bạn chỉ cần sửa ở `order.service.js` mà không phải đụng vào bất kỳ component giao diện nào.

2. **Dễ Mở Rộng (Feature-Driven)**:
   - Khi sau này có nghiệp vụ mới như Quản lý khách hàng (`customers`) hay Sản phẩm (`products`), chỉ cần tạo thêm thư mục `features/customers/` với cấu trúc tương tự.
   - Các feature hoàn toàn độc lập, không bị code đan chéo (spaghetti code).

3. **Tái sử dụng cao (Reusability)**:
   - Toàn bộ các UI component nền tảng trong `components/ui/` (`AppButton`, `AppInput`, `AppCard`...) là độc lập, dùng lại được cho mọi feature.

4. **Tương thích 100% với evondevKit**:
   - Vẫn tuân thủ `DESIGN.md` và `tokens.css`.
   - Lệnh audit `npm run audit` quét và nhận diện chính xác từng component.

---

## 🚀 Khởi Chạy Dự Án

```bash
cd /home/uyentvp/Desktop/evondevKit
npm run dev
```
Mở trình duyệt: `http://localhost:5173`
# Quan-ly-hang-hai
