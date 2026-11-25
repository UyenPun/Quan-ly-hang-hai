# SeaPulse Maritime Design System (DESIGN.md)

Tài liệu quyết định giao diện tập trung của hệ thống theo chuẩn **evondevKit (luật D10 & D9)**.

> [!IMPORTANT]
> **PHONG CÁCH ĐÃ CHỐT CHÍNH THỨC (2026-11-18):**
> **Phương án B: Clean Maritime Enterprise (Scandinavian Marine / Paper)**
> - **Chế độ mặc định**: Giao diện Sáng (Light Theme).
> - **Màu chủ đạo (Primary)**: Cobalt Blue `#2563eb` (Độ tin cậy hàng hải quốc tế chuẩn Maersk/DNV).
> - **Bề mặt & Nền**: Nền trang xám sứ Scandinavian `#f8fafc`, card trắng sứ `#ffffff`.
> - **Viền & Bo góc**: Viền mềm `#e2e8f0`, viền đậm `#cbd5e1`, bo góc thân thiện `10px - 14px`.
> - **Bóng đổ**: Nổi khối tự nhiên `0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.04)`.
> - **Kiểu Header (Navigation)**: **Kiểu 3: Floating Island Dock (Đảo Nổi Bo Góc Chuẩn Tool /ui-ux)** — Lơ lửng cách đỉnh 14px, bo góc `rounded-2xl` (16px) hoặc `14px` (`--radius-lg`), kính mờ `blur(20px)`, menu bên trong `rounded-lg` (8px) tạo góc đồng tâm chuẩn M19 (16 = 8 + 8), nút CTA `rounded-xl` (10px) chuẩn `AppButton`, capsule nav thoáng đãng không che khuất canvas sóng biển.

## 1. Quyết định Nhận diện & Bộ mặt
- **Sản phẩm**: SeaPulse VTS — Hệ thống Quản lý & Giám sát Luồng Hàng hải Quốc gia.
- **Người dùng**: Sĩ quan trực ban VTS, hoa tiêu, cảng vụ hàng hải, đại lý logistics, quản lý vận đơn.
- **Màu nhấn (Primary)**:
  - Nền sáng (Mặc định): `#2563eb` (Cobalt Blue tin cậy)
  - Nền tối (Khi bật Dark Mode): `#3b82f6` (Sáng hơn 2 bậc, chữ trắng đạt chuẩn WCAG AAA)
- **Màu phụ & Cảnh báo**:
  - Nguy hiểm va chạm (CPA/TCPA): `#dc2626` (Rose-600) / Nền `#fef2f2`
  - Chậm giờ / Quá hạn ETA: `#d97706` (Amber-600) / Nền `#fffbeb`
  - An toàn / Đã cập bến: `#16a34a` (Emerald-600) / Nền `#f0fdf4`
- **Hệ thống Font (Sans & Mono chuẩn Luật T1–T28 & T17)**:
  - **`--font-sans` (`Inter`)**: Một họ chữ Sans duy nhất cho toàn bộ giao diện; phân vai nghiêm ngặt bằng weight và size:
    - Tiêu đề Hero: Extra Bold `800`, tracking `-0.035em`, line-height `1.1`
    - Tiêu đề Section (H1): Extra Bold `800`, `32px - 44px`, tracking `-0.03em`, line-height `1.18`
    - Tiêu đề Khối (H2): Bold `700`, `24px - 32px`, tracking `-0.025em`, line-height `1.25`
    - Tiêu đề Card / Tính năng: Bold `700`, `18px`, line-height `1.35`
    - Kicker Hero: Bold `700`, `14px` (`0.875rem`), badge pill nổi bật cân xứng với tiêu đề H1
    - Kicker Section: Bold `700`, `13px` (`0.8125rem`), tracking `0.075em`, in hoa định dạng `03 / HAY DÙNG NHẤT` (tối ưu tiếng Việt rõ dấu)
    - Thẻ đính kèm (Badge Pill): Bold `700`, `11px`, in hoa, viền 1px, nền mềm (`BETA`, `OFFICIAL`)
    - Nội dung mô tả (Body): Regular `400`, `15px` / `14px`, line-height `1.65` thoáng đãng dễ đọc
  - **`--font-mono` (`JetBrains Mono`)**: Họ chữ cố định (Monospace) độc quyền cho mã và định danh kỹ thuật (Luật T17):
    - Tọa độ GPS hải trình (kinh độ / vĩ độ), khoảng cách CPA/TCPA, tốc độ tàu (Knots), mớn nước.
    - Mã vận đơn, mã đơn hàng, mã cảng biển (UN/LOCODE), container ID.
    - Đồng hồ UTC thời gian thực và telemetry AIS.
    - Bắt buộc đi kèm `font-variant-numeric: tabular-nums` để số liệu không bị giật/nhảy vị trí khi cập nhật live.
- **Bộ mặt (P13)**: **Clean Maritime Enterprise** — Tinh tế, sáng sủa, sang trọng, tối ưu hiệu suất đọc báo cáo vận đơn và giám sát hải trình ban ngày.

## 2. Hợp đồng Typography Chuẩn evondevKit (Luật T1 - T28)
| Token | Kích thước | Weight | Line Height | Letter Spacing | Vai trò & Ứng dụng |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-display` | `clamp(2.5rem, 5vw, 4rem)` | 800 (Extrabold) | 1.1 | `-0.035em` | Hero Title trang chủ |
| `--text-h1` | `clamp(2rem, 3.5vw, 2.75rem)` | 800 (Extrabold) | 1.18 | `-0.03em` | Tiêu đề chính phân mục (VD: `3 việc mọi người hay nhờ...`) |
| `--text-h2` | `clamp(1.5rem, 2.5vw, 2rem)` | 700 (Bold) | 1.25 | `-0.025em` | Tiêu đề khối năng lực, phân đoạn lớn |
| `--text-h3` | `1.25rem` (20px) | 700 (Bold) | 1.35 | `-0.015em` | Phân nhóm con |
| `--text-card-title` | `1.125rem` (18px) | 700 (Bold) | 1.35 | `-0.01em` | Tên thẻ card tính năng (VD: `Làm như một designer`) |
| `--text-body` | `0.9375rem` (15px) | 400 (Regular) | 1.65 | `0` | Đoạn văn mô tả chính, giải thích chi tiết |
| `--text-body-sm` | `0.875rem` (14px) | 400 / 500 | 1.6 / 1.4 | `0` | Nội dung thẻ ngắn, menu thanh điều hướng (Nav links) |
| `--text-caption` | `0.8125rem` (13px) | 500 (Medium) | 1.4 | `0.02em` | Ghi chú chân trang, nhãn phụ, telemetry radar |
| `--text-kicker-hero` | `0.875rem` (14px) | 700 (Bold) | 1.0 | `0.075em` | Kicker Hero Badge Pill (`01 / HỆ THỐNG VTS HÀNG HẢI`) |
| `--text-kicker` | `0.8125rem` (13px) | 700 (Bold) | 1.0 | `0.075em` | Eyebrow định dạng `<Số thứ tự> / <TIÊU ĐỀ>` |
| `--text-badge` | `0.6875rem` (11px) | 700 (Bold) | 1.0 | `0.05em` | Nhãn pill nhỏ (`BETA`, `NEW`, `STANDARD`) |

## 3. Hợp đồng Bảy Nguyên tố Cơ bản (Luật D1)
Mọi màn hình trong dự án bắt buộc sử dụng 7 nguyên tố chuẩn hóa từ `src/components/ui/`:
1. **Nút (`AppButton`)**: 4 biến thể (`primary`, `secondary`, `outline`, `danger`), chiều cao 36px/40px, bo góc `rounded-lg` / `rounded-xl`.
2. **Huy hiệu (`AppBadge`)**: Nền nhạt 10% + chữ đậm cùng sắc (`primary`, `success`, `warning`, `danger`, `neutral`).
3. **Ô nhập (`AppInput`)**: Chiều cao 40px/44px, viền `--border-strong`, viền focus `--border-focus` + ring mờ `--ring-focus`.
4. **Thẻ (`AppCard`)**: Bo góc `rounded-xl` (12px), nền `--surface`, viền `--border`, có biến thể KPI và Radar card.
5. **Dòng danh sách (`AppListRow`)**: Cao 48px/56px, hover đổi sang `--surface-hover`, icon đầu dòng và badge trạng thái cuối dòng.
6. **Hộp thoại (`AppModal`)**: Chiều rộng tối đa 500px, nền `--surface` + shadow-modal, đóng bằng ESC hoặc bấm ngoài.
7. **Trạng thái rỗng (`AppEmptyState`)**: Icon tròn 48px, tiêu đề 15px, câu phụ xám và nút hành động khắc phục.

## 4. Bảng Ánh xạ Trạng thái Hàng hải (Luật D2)
Dùng chung một bộ quy tắc cho toàn bộ bảng, thẻ radar và bộ lọc:
- `underway`: "Đang hành trình" · Xanh dương · Icon `ship` · SOG > 0.5 kn
- `berthed`: "Đã cập bến" · Xanh lá · Icon `anchor` · Cầu cảng B1-B5
- `anchored`: "Neo chờ luồng" · Trung tính (Xám) · Icon `circle-dot` · Vịnh Gành Rái
- `warning`: "Cảnh báo CPA/Trễ" · Hổ phách (Vàng cam) · Icon `alert-triangle` · Quá ETA
- `danger`: "Nguy cơ va chạm" · Đỏ · Icon `siren` · CPA < 0.5 NM, TCPA < 5 phút

## 5. Cấu trúc Thư mục Tính năng (Feature-based)
- `src/features/landing-intro/`: Trang giới thiệu & năng lực hệ thống (Hero + Sơ đồ Quỹ đạo).
- `src/features/maritime-dashboard/`: Màn hình điều hành hải đồ ECDIS & radar AIS.
- `src/features/design-system/`: Trang tra cứu & nghiệm thu Design System D9.
- `src/features/orders/`: Phân hệ quản lý hàng hóa & vận đơn.
- `src/components/common/`: Shell khung app dùng chung (`TheHeader`, `TheSidebar`, `TheFooter`, `AppLayout`).
- `src/components/ui/`: Thư viện 7 nguyên tố nguyên tử theo hợp đồng D1.

## 6. Hướng dẫn & Quy tắc Bắt buộc Khi Dựng Trang / Màn hình Mới

Để đảm bảo khi thiết kế bất kỳ trang mới nào cũng **áp dụng đúng 100% font chữ, font size và layout chung** của hệ thống (theo hình mẫu chuẩn `evondevKit`), mọi lập trình viên và agent AI cần tuân thủ 5 nguyên tắc cốt lõi sau:

### Quy tắc 1: Cấm tuyệt đối Hardcode cỡ chữ `px` và mã màu Hex
- **Tuyệt đối không viết**: `style="font-size: 15px"` hoặc các class tùy biến không nằm trong token scale.
- **Bắt buộc dùng token CSS**:
  - Tiêu đề Hero: `var(--text-display)` (`clamp(2.5rem, 5vw, 4rem)`, Extrabold 800)
  - Tiêu đề Trang / Section (H1): `var(--text-h1)` (`clamp(2rem, 3.5vw, 2.75rem)`, Extrabold 800, line-height 1.18)
  - Tiêu đề Khối (H2): `var(--text-h2)` (`clamp(1.5rem, 2.5vw, 2rem)`, Bold 700, line-height 1.25)
  - Tiêu đề Card: `var(--text-card-title)` (`1.125rem` / 18px, Bold 700, line-height 1.35)
  - Đoạn văn mô tả (Body): `var(--text-body)` (`0.9375rem` / 15px, Regular 400, line-height 1.65)
  - Chữ ngắn / Nav / Meta: `var(--text-body-sm)` (`0.875rem` / 14px) hoặc `var(--text-caption)` (`0.8125rem` / 13px)
  - Kicker Hero: `var(--text-kicker-hero)` (`0.875rem` / 14px, Bold 700, tracking 0.075em)
  - Kicker Section: `var(--text-kicker)` (`0.8125rem` / 13px, Bold 700, tracking 0.075em, in hoa dạng `03 / HAY DÙNG NHẤT`)
  - Tag / Badge Pill: `var(--text-badge)` (`0.6875rem` / 11px, Bold 700, tracking 0.05em, in hoa)

### Quy tắc 2: Tôn trọng Luật Hiển thị Dấu Tiếng Việt (Luật T2 & T4)
- **Tracking âm (`letter-spacing: -0.025em` đến `-0.035em`)**: CHỈ áp dụng cho tiêu đề lớn từ 24px trở lên (H1, H2, Hero).
- **Tuyệt đối không đặt tracking âm cho chữ dưới 24px**: Văn bản tiếng Việt có dấu mũ, dấu thanh (sắc, huyền, hỏi, ngã, nặng) nếu bị co ký tự ở cỡ chữ nhỏ sẽ dính dấu và giảm độ đọc nghiêm trọng.
- **Kicker tiếng Việt**: Phải có tracking giãn `0.075em` (`--tracking-widest`) để chữ in hoa thoáng đãng, sắc nét.

### Quy tắc 3: Tái sử dụng 7 Nguyên tố Cơ bản (Luật D1)
- Không tự dựng thẻ card, nút bấm, input, badge trần trụi.
- Luôn import từ `@/components/ui/`: `<AppButton>`, `<AppBadge>`, `<AppInput>`, `<AppCard>`, `<AppModal>`, `<AppListRow>`, `<AppEmptyState>`.

### Quy tắc 4: Mẫu Code Chuẩn (Template Boilerplate) cho Section Mới
Khi tạo Section hoặc Trang mới, copy khung cấu trúc chuẩn sau:
```vue
<template>
  <section class="section-wrap">
    <div class="section-container">
      <!-- 1. Kicker Eyebrow chuẩn evondevKit -->
      <div class="kicker-wrap">
        <span class="kicker-num">03</span>
        <span class="kicker-sep">/</span>
        <span class="kicker-text">HAY DÙNG NHẤT</span>
      </div>

      <!-- 2. Main Title (H1 hoặc H2) -->
      <h2 class="section-title">3 việc mọi người hay nhờ nhất</h2>

      <!-- 3. Subtitle / Description -->
      <p class="section-desc">Mô tả ngắn gọn, thoáng đãng với line-height 1.65.</p>

      <!-- 4. Card Grid -->
      <div class="cards-grid">
        <div class="feature-card">
          <div class="card-header">
            <h3 class="card-title">Tên tính năng</h3>
            <span class="badge-pill">BETA</span>
          </div>
          <p class="card-desc">Nội dung chi tiết tuân thủ var(--text-body)...</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono, monospace);
  font-size: var(--text-kicker);
  font-weight: 700;
  color: var(--muted);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}
.kicker-num { color: var(--foreground); }
.kicker-sep { color: var(--border-strong); }
.section-title {
  font-family: var(--font-sans);
  font-size: var(--text-h1);
  font-weight: 800;
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 1rem;
}
.section-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--muted);
  max-width: 620px;
}
.feature-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--card-shadow);
}
.card-title {
  font-size: var(--text-card-title);
  font-weight: 700;
  line-height: var(--leading-normal);
  color: var(--foreground);
}
</style>
```

### Quy tắc 5: Chạy Kiểm tra Tự động Trước khi Bàn giao (CLI Verification)
Trước khi hoàn tất bất kỳ tính năng hoặc màn hình mới, bắt buộc chạy lệnh:
```bash
npm run audit:type
```
Lệnh này tự động rà soát toàn bộ source code `src/` nhằm phát hiện:
1. Hardcoded font-size (ví dụ `13px`, `15px` lọt vào style inline).
2. Lỗi tracking âm vi phạm luật hiển thị dấu Tiếng Việt.
3. Mã màu hex hardcode thay vì dùng biến token.
4. Lệch chuẩn kích thước nút bấm hoặc thẻ card.

---

## evon:ui-ux

### Màn đã dựng
- `/login` Trang đăng nhập hệ thống ([LoginView.vue](file:///c:/Users/Admin/Desktop/evondevKit/src/views/LoginView.vue)): Phương án **C · Hải đồ nền + Chọn trạm** (`gon=1` gọn chữ, `bolap=1` bỏ lặp UTC trên thanh đầu trang, `mau=mau`, `kieu=flat`). Bộ chọn 3 cổng (`Đài VTS`, `Hoa tiêu`, `Đại lý`) định tuyến tương ứng sang `map` hoặc `cargo`.
- Tái sử dụng & mở rộng chuẩn `D1`: `AppInput` (thêm `size="lg"`, nút mắt ẩn/hiện mật khẩu `I27`, vùng chừa câu lỗi `N1`, slot `after-input` cho `Quên mật khẩu?` giữ thứ tự Tab) và `AppButton` (thêm `size="xl"` 48px, `block`, loading giữ nguyên bề rộng).


