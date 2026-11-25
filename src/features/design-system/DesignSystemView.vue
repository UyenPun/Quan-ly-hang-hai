<script setup>
import { ref } from 'vue'
import {
  AppButton,
  AppBadge,
  AppInput,
  AppCard,
  AppListRow,
  AppEmptyState,
  AppModal
} from '@/components/ui'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()

const isModalOpen = ref(false)
const testSearch = ref('MV Pacific Star')
const testInput = ref('10°45\'N, 106°42\'E')

// D2: Bảng ánh xạ trạng thái duy nhất của hệ thống hàng hải
const MARITIME_STATUSES = [
  { id: 'underway', label: 'Đang hành trình', type: 'info', icon: '🚢', note: 'Vận tốc > 0.5 kn' },
  { id: 'berthed', label: 'Đã cập bến', type: 'success', icon: '⚓', note: 'Buộc dây cầu cảng' },
  { id: 'anchored', label: 'Neo chờ luồng', type: 'neutral', icon: '⚓', note: 'Thả neo vùng Vũng Tàu' },
  { id: 'warning', label: 'Cảnh báo CPA/Trễ', type: 'warning', icon: '⚠️', note: 'Cần can thiệp đài VTS' },
  { id: 'danger', label: 'Nguy cơ va chạm', type: 'danger', icon: '🚨', note: 'CPA < 0.5 NM, TCPA < 5m' }
]
</script>

<template>
  <div class="design-system-container">
    <!-- Top Header Bar -->
    <header class="ds-header">
      <div class="ds-header-content">
        <div>
          <span class="ds-tag">HỆ THỐNG THIẾT KẾ · DESIGN SYSTEM D9</span>
          <h1 class="ds-title">SeaPulse Maritime Design System</h1>
          <p class="ds-desc">
            Quy chuẩn Design Tokens, Typography, Bảng trạng thái chuẩn D2 và 7 Nguyên tố Giao diện Hàng hải D1.
          </p>
        </div>

        <div class="ds-header-actions">
          <button type="button" class="btn-theme-toggle" @click="toggleTheme">
            <span>{{ isDark ? '☀️ Giao diện Sáng' : '🌙 Giao diện Tối' }}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="ds-body">
      <!-- 1. MÀU SẮC & TOKENS -->
      <section class="ds-section">
        <div class="section-head">
          <h2 class="section-title">1. Bảng Màu Thương hiệu & Trạng thái Hàng hải</h2>
          <p class="section-desc">Token CSS phân vai theo luật M14, M7 và quy ước ngành vận tải biển.</p>
        </div>

        <div class="color-grid">
          <div class="color-card">
            <div class="color-preview" style="background: var(--primary);"></div>
            <div class="color-meta">
              <span class="color-name">Primary (Xanh Hàng Hải)</span>
              <code class="color-token">--primary</code>
              <span class="color-role">Nút chính, mục đang chọn, radar</span>
            </div>
          </div>

          <div class="color-card">
            <div class="color-preview" style="background: var(--surface); border: 1px solid var(--border-strong);"></div>
            <div class="color-meta">
              <span class="color-name">Surface (Bề mặt Card)</span>
              <code class="color-token">--surface</code>
              <span class="color-role">Nền card, header, input</span>
            </div>
          </div>

          <div class="color-card">
            <div class="color-preview" style="background: var(--background); border: 1px solid var(--border-strong);"></div>
            <div class="color-meta">
              <span class="color-name">Background (Nền trang)</span>
              <code class="color-token">--background</code>
              <span class="color-role">Nền tổng thể ứng dụng</span>
            </div>
          </div>

          <div class="color-card">
            <div class="color-preview" style="background: var(--success);"></div>
            <div class="color-meta">
              <span class="color-name">Success (An toàn / Cập bến)</span>
              <code class="color-token">--success</code>
              <span class="color-role">Hải trình thông suốt, cập cảng</span>
            </div>
          </div>

          <div class="color-card">
            <div class="color-preview" style="background: var(--warning);"></div>
            <div class="color-meta">
              <span class="color-name">Warning (Chậm trễ / Quá hạn)</span>
              <code class="color-token">--warning</code>
              <span class="color-role">Trễ ETA, áp thấp, mớn nước sát</span>
            </div>
          </div>

          <div class="color-card">
            <div class="color-preview" style="background: var(--danger);"></div>
            <div class="color-meta">
              <span class="color-name">Danger (Nguy hiểm / Va chạm)</span>
              <code class="color-token">--danger</code>
              <span class="color-role">Báo động CPA/TCPA khẩn cấp</span>
            </div>
          </div>
        </div>

        <!-- Hai vai viền M14 -->
        <div class="border-roles-box">
          <div class="border-role">
            <div class="border-demo demo-border"></div>
            <div>
              <strong>Đường tóc trang trí (Hairline):</strong>
              <code>--border</code> (1px) — Dùng cho viền card, đường ngăn danh sách, dải phân cách.
            </div>
          </div>
          <div class="border-role">
            <div class="border-demo demo-border-strong"></div>
            <div>
              <strong>Viền đậm tương tác (Strong):</strong>
              <code>--border-strong</code> — Dùng cho viền ô nhập, nút viền (outline), đường kẻ khung app.
            </div>
          </div>
        </div>
      </section>

      <!-- 2. TYPOGRAPHY & CHỮ (CHUẨN EVONDEVKIT T1-T28) -->
      <section class="ds-section">
        <div class="section-head">
          <h2 class="section-title">2. Thang Cỡ Chữ & Phân Vai Typography Chuẩn evondevKit</h2>
          <p class="section-desc">Phân tầng thị giác bằng font-weight (800 cho Title, 700 cho Heading/Card, 400 cho Body), tracking âm cho chữ lớn và line-height 1.65 chuẩn đọc.</p>
        </div>

        <!-- Bảng Token Typography -->
        <div class="type-scale-table">
          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-display</span>
              <span class="type-specs">40–64px · 800 · -0.035em</span>
            </div>
            <div class="type-sample" style="font-size: var(--text-display); font-weight: 800; line-height: 1.1; letter-spacing: -0.035em;">
              SeaPulse Maritime VTS
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-h1 (Section Title)</span>
              <span class="type-specs">32–44px · 800 · -0.03em</span>
            </div>
            <div class="type-sample" style="font-size: var(--text-h1); font-weight: 800; line-height: 1.18; letter-spacing: -0.03em;">
              3 việc mọi người hay nhờ evon:ui-ux nhất
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-h2 (Block Headline)</span>
              <span class="type-specs">24–32px · 700 · -0.025em</span>
            </div>
            <div class="type-sample" style="font-size: var(--text-h2); font-weight: 700; line-height: 1.25; letter-spacing: -0.025em;">
              Một nền tảng, nhiều năng lực làm việc như một khối
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-card-title</span>
              <span class="type-specs">18px · 700 · line-height 1.35</span>
            </div>
            <div class="type-sample" style="font-size: var(--text-card-title); font-weight: 700; line-height: 1.35;">
              Làm như một designer <span class="badge-pill-tag ml-2">BETA</span>
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-body (Nội dung)</span>
              <span class="type-specs">15px · 400 · line-height 1.65</span>
            </div>
            <div class="type-sample" style="font-size: var(--text-body); font-weight: 400; line-height: 1.65; color: #475569; max-width: 600px;">
              Skill viết brief, đưa 2–3 wireframe có chữ thật để bạn chọn. Bạn ưng cái nào thì nó mới dựng cái đó.
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-body-sm / nav</span>
              <span class="type-specs">14px · 500 · line-height 1.4</span>
            </div>
            <div class="type-sample" style="font-size: var(--text-body-sm); font-weight: 500; color: #334155;">
              Skill · Cách dùng · Cách mình làm · Cài đặt · Hỏi đáp
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--text-kicker (Eyebrow)</span>
              <span class="type-specs">12px · 700 · tracking 0.1em</span>
            </div>
            <div class="type-sample">
              <div class="kicker-wrap">
                <span class="kicker-num">03</span>
                <span class="kicker-sep">/</span>
                <span class="kicker-text">HAY DÙNG NHẤT</span>
              </div>
            </div>
          </div>

          <div class="type-row">
            <div class="type-meta-col">
              <span class="type-token-name">--font-mono (Telemetry)</span>
              <span class="type-specs">13px · JetBrains Mono · Tabular</span>
            </div>
            <div class="type-sample font-mono" style="font-size: 0.8125rem; color: var(--foreground);">
              LAT: 10°45'22"N · LON: 106°42'15"E · SOG: 14.8 kn · COG: 182.5° · MMSI: 574001230
            </div>
          </div>
        </div>

        <!-- Mẫu UI thực tế đúng theo ảnh evondevKit -->
        <div class="evon-preview-card">
          <div class="evon-kicker">
            <span class="evon-num">03</span>
            <span class="evon-slash">/</span>
            <span class="evon-label">HAY DÙNG NHẤT</span>
          </div>

          <h2 class="evon-main-headline">
            3 việc mọi người hay<br />
            nhờ evon:ui-ux nhất
          </h2>

          <div class="evon-cards-grid">
            <!-- Card 1 -->
            <div class="evon-item-card">
              <h3 class="evon-card-title">Làm như một designer</h3>
              <p class="evon-card-desc">
                Skill viết brief, đưa 2–3 wireframe có chữ thật để bạn chọn. Bạn ưng cái nào thì nó mới dựng cái đó.
              </p>
              <div class="evon-inner-preview">
                <div class="mini-control-bar">
                  <span class="mini-label">Phương án</span>
                  <div class="mini-segmented">
                    <span class="seg-item">A</span>
                    <span class="seg-item active">B</span>
                    <span class="seg-item">C</span>
                  </div>
                  <span class="mini-label ml-auto">Màu</span>
                  <span class="color-dot-demo"></span>
                </div>
              </div>
            </div>

            <!-- Card 2 -->
            <div class="evon-item-card">
              <h3 class="evon-card-title">Soi lỗi UI đang có</h3>
              <p class="evon-card-desc">
                Đưa link localhost là skill tự mở trang, đo từ 375 tới 1920px rồi gửi bảng lỗi. Bạn trả lời “sửa 1, 3” thì nó mới sửa.
              </p>
              <div class="evon-inner-preview">
                <div class="mini-audit-table">
                  <div class="mini-tr mini-th">
                    <span>#</span>
                    <span>LỖI</span>
                    <span>MỨC</span>
                  </div>
                  <div class="mini-tr">
                    <span>1</span>
                    <span class="err-text">Chữ phụ 3,2 : 1 trên nền card</span>
                    <span class="status-bad">● Hỏng</span>
                  </div>
                  <div class="mini-tr">
                    <span>2</span>
                    <span class="err-text">Menu rớt dòng ở 860–1000px</span>
                    <span class="status-bad">● Hỏng</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Card 3 -->
            <div class="evon-item-card">
              <div class="evon-title-row">
                <h3 class="evon-card-title">App điện thoại</h3>
                <span class="badge-pill-tag">BETA</span>
              </div>
              <p class="evon-card-desc">
                Bản mẫu HTML nằm trong khung máy, bấm qua lại giữa các màn được. Phần này còn beta nha.
              </p>
              <div class="evon-inner-preview phone-mockup-inner">
                <div class="mini-phone-screen">
                  <div class="phone-bar">
                    <span class="phone-menu-title">Menu</span>
                    <span class="phone-bag">🛍️</span>
                  </div>
                  <div class="phone-item-row">
                    <div class="phone-thumb"></div>
                    <div class="phone-item-meta">
                      <span class="p-name">Bạc xỉu đá</span>
                      <span class="p-price">35.000đ</span>
                    </div>
                    <span class="phone-add-btn">+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. BẢNG ÁNH XẠ TRẠNG THÁI DUY NHẤT (LUẬT D2) -->
      <section class="ds-section">
        <div class="section-head">
          <h2 class="section-title">3. Bảng Ánh xạ Trạng thái Chuẩn D2</h2>
          <p class="section-desc">Khai báo một lần, áp dụng đồng nhất trên toàn bộ bảng, thẻ radar và bộ lọc.</p>
        </div>

        <div class="status-d2-table">
          <div v-for="st in MARITIME_STATUSES" :key="st.id" class="status-d2-row">
            <div class="status-col-badge">
              <AppBadge :variant="st.type" size="md">
                <span class="mr-1">{{ st.icon }}</span> {{ st.label }}
              </AppBadge>
            </div>
            <div class="status-col-key">
              <code>{{ st.id }}</code>
            </div>
            <div class="status-col-note">
              {{ st.note }}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. BẢY NGUYÊN TỐ GIAO DIỆN HÀNG HẢI (HỢP ĐỒNG D1) -->
      <section class="ds-section">
        <div class="section-head">
          <h2 class="section-title">4. Bảy Nguyên tố Giao diện Cơ bản (Hợp đồng D1)</h2>
          <p class="section-desc">Mọi màn hình sau này phải sử dụng nguyên tố từ danh sách chuẩn hóa này.</p>
        </div>

        <div class="components-showcase">
          <!-- Nguyên tố 1: Nút (Buttons) -->
          <div class="component-box">
            <h3 class="component-name">1. Nút bấm (AppButton — 4 dạng theo I1)</h3>
            <div class="component-samples">
              <div class="sample-group">
                <span class="sample-label">Thường (Primary)</span>
                <AppButton variant="primary">Thêm tàu vào luồng</AppButton>
              </div>
              <div class="sample-group">
                <span class="sample-label">Thứ cấp (Secondary)</span>
                <AppButton variant="secondary">Xuất nhật ký AIS</AppButton>
              </div>
              <div class="sample-group">
                <span class="sample-label">Viền (Outline)</span>
                <AppButton variant="outline">Bộ lọc hải đồ</AppButton>
              </div>
              <div class="sample-group">
                <span class="sample-label">Nguy hiểm (Danger)</span>
                <AppButton variant="danger">Phát lệnh báo động</AppButton>
              </div>
              <div class="sample-group">
                <span class="sample-label">Khoá (Disabled)</span>
                <AppButton variant="primary" disabled>Đang vô hiệu</AppButton>
              </div>
            </div>
          </div>

          <!-- Nguyên tố 2: Huy hiệu trạng thái (AppBadge) -->
          <div class="component-box">
            <h3 class="component-name">2. Huy hiệu trạng thái (AppBadge — M7)</h3>
            <div class="component-samples">
              <AppBadge variant="primary">AIS Trực tiếp</AppBadge>
              <AppBadge variant="success">Đã cập bến</AppBadge>
              <AppBadge variant="warning">Chậm trễ 2h</AppBadge>
              <AppBadge variant="danger">Nguy cơ va chạm</AppBadge>
              <AppBadge variant="neutral">Chờ hoa tiêu</AppBadge>
            </div>
          </div>

          <!-- Nguyên tố 3: Ô nhập (AppInput) -->
          <div class="component-box">
            <h3 class="component-name">3. Ô nhập dữ liệu (AppInput — H11/H10)</h3>
            <div class="grid-inputs">
              <AppInput
                v-model="testSearch"
                label="Tìm kiếm tàu hoặc số IMO"
                placeholder="Nhập tên tàu (VD: MV Pacific Star)..."
              />
              <AppInput
                v-model="testInput"
                label="Tọa độ trạm hoa tiêu"
                placeholder="10°45'N, 106°42'E"
              />
              <AppInput
                label="Mã định danh MMSI (Báo lỗi)"
                model-value="999-INVALID"
                error="Mã MMSI quốc tế không hợp lệ"
              />
            </div>
          </div>

          <!-- Nguyên tố 4: Thẻ dữ liệu (AppCard) -->
          <div class="component-box">
            <h3 class="component-name">4. Thẻ khối thông tin (AppCard)</h3>
            <div class="grid-cards">
              <AppCard title="Tàu đang trên luồng" subtitle="Cập nhật qua AIS vệ tinh">
                <div class="kpi-number">12 <span class="kpi-unit">/ 15 tàu</span></div>
                <div class="kpi-meta text-emerald-600 font-medium">↑ 80% công suất hoạt động</div>
              </AppCard>

              <AppCard title="Cảnh báo va chạm luồng" subtitle="Thuật toán CPA/TCPA">
                <div class="kpi-number text-amber-600">1 <span class="kpi-unit">mục tiêu</span></div>
                <div class="kpi-meta text-amber-600">MV Golden Wave (trễ ETA 2h)</div>
              </AppCard>
            </div>
          </div>

          <!-- Nguyên tố 5: Dòng danh sách (AppListRow) -->
          <div class="component-box">
            <h3 class="component-name">5. Dòng danh sách tàu (AppListRow)</h3>
            <div class="list-rows-stack">
              <AppListRow
                title="MV Pacific Star (IMO 9481231)"
                subtitle="Tàu Container 4.500 TEU · Vận tốc 14.8 Knots"
                meta="ETA 16:30"
                clickable
              >
                <template #leading>
                  <span class="text-xl">🚢</span>
                </template>
                <template #trailing>
                  <AppBadge variant="info">Đang hành trình</AppBadge>
                </template>
              </AppListRow>

              <AppListRow
                title="MV Golden Wave (IMO 9876546)"
                subtitle="Hàng rời Bulk Carrier · Vận tốc 12.8 Knots"
                meta="Quá hạn 2h"
                active
                clickable
              >
                <template #leading>
                  <span class="text-xl">⚠️</span>
                </template>
                <template #trailing>
                  <AppBadge variant="warning">Chậm giờ</AppBadge>
                </template>
              </AppListRow>
            </div>
          </div>

          <!-- Nguyên tố 6: Trạng thái rỗng (AppEmptyState) -->
          <div class="component-box">
            <h3 class="component-name">6. Trạng thái rỗng (AppEmptyState)</h3>
            <AppEmptyState
              icon="⚓"
              title="Không có mục tiêu nào trong bán kính radar"
              description="Chưa ghi nhận tín hiệu AIS phát sóng từ phương tiện thủy nào trong vùng nước cảng biển Vũng Tàu."
              action-text="Quét lại tần số 161.975 MHz"
              @action="() => {}"
            />
          </div>

          <!-- Nguyên tố 7: Hộp thoại (AppModal) -->
          <div class="component-box">
            <h3 class="component-name">7. Hộp thoại xác nhận (AppModal — Overlay)</h3>
            <div>
              <AppButton variant="secondary" @click="isModalOpen = true">
                Mở thử Hộp thoại Cấp phép rời cảng
              </AppButton>

              <AppModal
                v-model="isModalOpen"
                title="Xác nhận Cấp phép Tàu Rời Bến"
              >
                <p class="modal-body-text">
                  Bạn có chắc chắn muốn xác nhận lệnh rời cầu bến B2 Cát Lái cho tàu
                  <strong>MV Pacific Star</strong>? Hệ thống sẽ phát tín hiệu chấp thuận hoa tiêu sang Cảng vụ.
                </p>
                <template #footer>
                  <AppButton variant="outline" @click="isModalOpen = false">Huỷ lệnh</AppButton>
                  <AppButton variant="primary" @click="isModalOpen = false">Xác nhận rời cảng</AppButton>
                </template>
              </AppModal>
            </div>
          </div>

        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.design-system-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 6rem;
  color: var(--foreground);
}

.ds-header {
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-strong);
  margin-bottom: 3rem;
}

.ds-header-content {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.ds-tag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--primary);
}

.ds-title {
  font-size: 2.25rem;
  font-weight: 700;
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin: 0.35rem 0 0.5rem;
}

.ds-desc {
  font-size: 1rem;
  color: var(--muted);
  max-width: 640px;
  margin: 0;
}

.btn-theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 40px;
  padding: 0 1rem;
  border-radius: 9999px;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
  font-size: 0.825rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.btn-theme-toggle:hover {
  background: var(--secondary);
}

.ds-body {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.ds-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--foreground);
  margin: 0 0 0.25rem;
}

.section-desc {
  font-size: 0.875rem;
  color: var(--muted);
  margin: 0;
}

/* Color grid */
.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

.color-card {
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  overflow: hidden;
}

.color-preview {
  height: 64px;
  width: 100%;
}

.color-meta {
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.color-name {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--foreground);
}

.color-token {
  font-size: 0.7rem;
  font-family: var(--font-mono);
  color: var(--primary);
}

.color-role {
  font-size: 0.7rem;
  color: var(--muted);
}

.border-roles-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 0.5rem;
}

.border-role {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 0.825rem;
}

.border-demo {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: var(--background);
}

.demo-border {
  border: 1px solid var(--border);
}

.demo-border-strong {
  border: 1px solid var(--border-strong);
}

/* Typography scale table */
.type-scale-table {
  border-radius: var(--radius-lg, 14px);
  border: 1px solid var(--border);
  background: var(--surface);
  overflow: hidden;
  box-shadow: var(--card-shadow);
}

.type-row {
  display: grid;
  grid-template-columns: 240px 1fr;
  padding: 1.15rem 1.5rem;
  border-bottom: 1px solid var(--border);
  align-items: center;
  gap: 1.5rem;
}

.type-row:last-child {
  border-bottom: none;
}

.type-meta-col {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.type-token-name {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--primary);
}

.type-specs {
  font-size: var(--text-xs);
  color: var(--muted);
}

/* EvondevKit Typography Live Preview Mockup */
.evon-preview-card {
  margin-top: 1.5rem;
  padding: 3rem 2.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  box-shadow: var(--card-shadow);
}

.evon-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-sans);
  font-size: var(--text-kicker);
  font-weight: 700;
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 1.25rem;
}

.evon-num {
  font-variant-numeric: tabular-nums;
  color: var(--muted);
}

.evon-slash {
  color: color-mix(in srgb, var(--muted) 45%, transparent);
}

.evon-label {
  color: var(--muted);
}

.evon-main-headline {
  font-family: var(--font-sans);
  font-size: var(--text-h1);
  font-weight: var(--font-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 2.5rem;
}

.evon-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.evon-item-card {
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius-md, 10px);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.evon-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.evon-card-title {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: 700;
  line-height: 1.35;
  color: var(--foreground);
  margin-bottom: 0.5rem;
}

.evon-title-row .evon-card-title {
  margin-bottom: 0;
}

.evon-card-desc {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  line-height: 1.65;
  color: #475569;
  margin-bottom: 1.5rem;
}

.evon-inner-preview {
  margin-top: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
}

.mini-control-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
}

.mini-label {
  color: var(--muted);
  font-weight: 500;
}

.mini-segmented {
  display: inline-flex;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 2px;
}

.seg-item {
  padding: 2px 8px;
  font-size: var(--text-xs);
  font-weight: 600;
  border-radius: 4px;
  color: var(--muted);
}

.seg-item.active {
  background: var(--surface);
  color: var(--foreground);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.color-dot-demo {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: #ea580c;
  display: inline-block;
}

.mini-audit-table {
  font-size: 0.75rem;
}

.mini-tr {
  display: grid;
  grid-template-columns: 20px 1fr 60px;
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--border);
  align-items: center;
  gap: 0.5rem;
}

.mini-th {
  font-weight: 600;
  color: var(--muted);
  font-size: 0.7rem;
  border-bottom: 1px solid var(--border-strong);
}

.err-text {
  color: var(--foreground);
  font-size: 0.75rem;
}

.status-bad {
  color: #dc2626;
  font-weight: 600;
  font-size: 0.7rem;
}

.mini-phone-screen {
  background: var(--background);
  border-radius: 8px;
  padding: 0.75rem;
}

.phone-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.6rem;
  font-weight: 700;
  font-size: 0.8rem;
}

.phone-item-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--surface);
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid var(--border);
}

.phone-thumb {
  width: 28px;
  height: 28px;
  background: #e2e8f0;
  border-radius: 4px;
}

.phone-item-meta {
  display: flex;
  flex-direction: column;
}

.p-name {
  font-size: 0.75rem;
  font-weight: 600;
}

.p-price {
  font-size: 0.7rem;
  color: var(--muted);
}

.phone-add-btn {
  margin-left: auto;
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  background: #ea580c;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
}

@media (max-width: 900px) {
  .type-row {
    grid-template-columns: 1fr;
  }

  .evon-cards-grid {
    grid-template-columns: 1fr;
  }
}

/* D2 status table */
.status-d2-table {
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  overflow: hidden;
}

.status-d2-row {
  display: grid;
  grid-template-columns: 200px 160px 1fr;
  padding: 0.875rem 1.25rem;
  border-bottom: 1px solid var(--border);
  align-items: center;
  gap: 1rem;
}

.status-d2-row:last-child {
  border-bottom: none;
}

.status-col-key code {
  font-size: 0.75rem;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  background: var(--secondary);
}

.status-col-note {
  font-size: 0.8125rem;
  color: var(--muted);
}

/* Components Showcase */
.components-showcase {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.component-box {
  padding: 1.5rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
}

.component-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--foreground);
  margin: 0 0 1.25rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.component-samples {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
}

.sample-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.sample-label {
  font-size: 0.7rem;
  color: var(--muted);
  font-weight: 500;
}

.grid-inputs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}

.grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.kpi-number {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.2;
}

.kpi-unit {
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--muted);
}

.kpi-meta {
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.list-rows-stack {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.modal-body-text {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--muted);
  margin: 0;
}

@media (max-width: 768px) {
  .border-roles-box {
    grid-template-columns: 1fr;
  }
  .type-row {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }
  .status-d2-row {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }
}
</style>

