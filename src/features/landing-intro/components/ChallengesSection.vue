<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

const challenges = [
  {
    title: 'Theo dõi vị trí tàu realtime GPS/AIS toàn cầu',
    desc: 'Giám sát hải trình chuẩn xác từng giây, phát hiện ngay lập tức khi tàu lệch luồng hoặc giảm tốc độ bất thường.'
  },
  {
    title: 'Quản lý tồn kho & bến bãi đa địa điểm tự động',
    desc: 'Cảnh báo sớm công suất cầu bến, tự động đồng bộ trạng thái luồng lạch, phao tiêu và container xếp dỡ.'
  },
  {
    title: 'Tối ưu tuyến đường luồng lạch giảm 25% chi phí nhiên liệu',
    desc: 'Thuật toán dự báo thủy triều và luồng an toàn, giảm thiểu tối đa thời gian tàu phải thả neo chờ hoa tiêu.'
  },
  {
    title: 'Kết nối tự động với hệ thống cảng biển & hải quan',
    desc: 'Tích hợp một cửa điện tử quốc gia, rút ngắn thời gian chuẩn bị thủ tục và giải phóng tàu nhanh chóng.'
  }
]
</script>

<template>
  <section id="challenges" class="challenges-section">
    <div class="challenges-container">
      <!-- Section Header: Kicker chuẩn evondevKit -->
      <div class="section-header">
        <div class="kicker-wrap">
          <span class="kicker-num">02</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-text">THÁCH THỨC VẬN HÀNH & GIẢI PHÁP</span>
        </div>
        <h2 class="section-title">
          Thách Thức Logistics Hàng Hải <span class="title-highlight">Được Giải Quyết</span>
        </h2>
        <p class="section-desc">
          Quản lý giao thông luồng hàng hải đòi hỏi điều phối phức tạp giữa nhiều bên liên quan: đài VTS, hoa tiêu, cảng biển, hãng tàu và khách hàng. Chi phí nhiên liệu tăng cao, thời gian tàu cập bến khó dự đoán và dữ liệu rời rạc khiến nhiều doanh nghiệp chịu tổn thất lớn mỗi năm.
        </p>
      </div>

      <!-- 2-Column Content Layout -->
      <div class="challenges-grid">
        <!-- Cột Trái: Danh sách 4 giải pháp cốt lõi -->
        <div class="solutions-column">
          <div
            v-for="(item, idx) in challenges"
            :key="idx"
            class="solution-item-card"
          >
            <div class="solution-icon-box" aria-hidden="true">
              <svg
                class="check-icon"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="10" cy="10" r="10" fill="currentColor" fill-opacity="0.12" />
                <path
                  d="M6 10.2L8.7 13L14 7"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="solution-text">
              <h3 class="solution-title">{{ item.title }}</h3>
              <p class="solution-desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Cột Phải: Visual Dashboard / Realtime Telemetry Card -->
        <div class="telemetry-visual-card">
          <div class="telemetry-card-glass">
            <!-- Header visual card -->
            <div class="telemetry-top-bar">
              <div class="beacon-indicator">
                <span class="sonar-beacon-active"></span>
                <span class="telemetry-status-text">LIVE AIS TELEMETRY</span>
              </div>
              <span class="telemetry-badge-online">VTS 100% ONLINE</span>
            </div>

            <!-- Bản đồ luồng mô phỏng kỹ thuật số -->
            <div class="fairway-mini-display">
              <div class="fairway-radar-grid" aria-hidden="true">
                <div class="radar-line-h"></div>
                <div class="radar-line-v"></div>
                <div class="radar-circle circle-1"></div>
                <div class="radar-circle circle-2"></div>
              </div>

              <!-- Tàu container mô phỏng trên luồng -->
              <div class="fairway-vessel-track">
                <div class="track-path-line"></div>
                <div class="vessel-marker vessel-current">
                  <span class="vessel-pin">🚢</span>
                  <span class="vessel-label">VN-CONTAINER 08</span>
                </div>
                <div class="vessel-marker vessel-waypoint">
                  <span class="buoy-marker-dot"></span>
                  <span class="waypoint-label">Phao số 0 Vũng Tàu</span>
                </div>
              </div>

              <!-- Telemetry Data Overlay -->
              <div class="telemetry-data-overlay">
                <div class="telemetry-stat-pill">
                  <span class="pill-k">Độ trễ AIS:</span>
                  <span class="pill-v">1.8s (Tín hiệu tốt)</span>
                </div>
                <div class="telemetry-stat-pill">
                  <span class="pill-k">Dự báo cập cảng:</span>
                  <span class="pill-v">14:25 UTC (+07:00)</span>
                </div>
              </div>
            </div>

            <!-- 3 Chỉ số nổi bật bên dưới visual -->
            <div class="telemetry-bottom-metrics">
              <div class="tele-metric-box">
                <span class="tele-val">-25.3%</span>
                <span class="tele-lbl">Chi phí nhiên liệu</span>
              </div>
              <div class="tele-metric-box">
                <span class="tele-val">+40.7%</span>
                <span class="tele-lbl">Tốc độ thông quan</span>
              </div>
              <div class="tele-metric-box">
                <span class="tele-val">99.98%</span>
                <span class="tele-lbl">An toàn luồng lạch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.challenges-section {
  padding: 4.5rem 0 3rem;
  border-bottom: 1px solid var(--border);
}

.challenges-container {
  width: 100%;
}

.section-header {
  margin-bottom: 2.75rem;
}

.kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-sans);
  font-size: var(--text-kicker);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--primary-text, var(--primary));
  margin-bottom: 0.75rem;
}

.kicker-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-bold);
  color: var(--primary-text, var(--primary));
}

.kicker-sep {
  color: color-mix(in srgb, var(--foreground) 68%, var(--background));
}

.section-title {
  font-family: var(--font-sans);
  font-size: var(--text-h1);
  font-weight: var(--font-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 0.85rem;
}

.title-highlight {
  color: var(--primary);
  position: relative;
  display: inline-block;
}

.section-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 72%, var(--background));
  max-width: 760px;
}

/* 2-Column Grid */
.challenges-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 2.5rem;
  align-items: center;
}

@media (max-width: 960px) {
  .challenges-grid {
    grid-template-columns: 1fr;
  }
}

/* Solutions Column */
.solutions-column {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.solution-item-card {
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
  padding: 1.15rem 1.35rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  transition: all 0.2s ease;
}

.solution-item-card:hover {
  border-color: color-mix(in srgb, var(--primary) 40%, var(--border));
  background: color-mix(in srgb, var(--primary) 3%, var(--surface));
}

.solution-icon-box {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  color: var(--primary);
  margin-top: 2px;
}

.check-icon {
  width: 100%;
  height: 100%;
}

.solution-text {
  flex: 1;
}

.solution-title {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  line-height: var(--leading-normal);
  color: var(--foreground);
  margin-bottom: 0.35rem;
}

.solution-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: var(--muted);
  margin: 0;
}

/* Visual Telemetry Card */
.telemetry-visual-card {
  height: 100%;
  display: flex;
}

.telemetry-card-glass {
  width: 100%;
  background: linear-gradient(145deg, color-mix(in srgb, var(--surface) 95%, transparent), color-mix(in srgb, var(--primary) 8%, var(--surface)));
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 16px);
  padding: 1.5rem;
  box-shadow: var(--elevation-card);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.telemetry-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border);
}

.beacon-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sonar-beacon-active {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: beacon-pulse 2s infinite ease-in-out;
}

@keyframes beacon-pulse {
  0% { transform: scale(0.9); opacity: 0.8; }
  50% { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(0.9); opacity: 0.8; }
}

.telemetry-status-text {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-wide);
  color: var(--foreground);
}

.telemetry-badge-online {
  font-family: var(--font-mono);
  font-size: var(--text-badge);
  font-weight: var(--font-bold);
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  background: var(--primary-light);
  color: var(--primary-text, var(--primary));
  border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
  white-space: nowrap;
}

/* Fairway Display Visual */
.fairway-mini-display {
  position: relative;
  height: 200px;
  background: color-mix(in srgb, var(--primary) 6%, #030a16);
  border-radius: var(--radius-md, 10px);
  border: 1px solid color-mix(in srgb, var(--primary) 25%, transparent);
  overflow: hidden;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fairway-radar-grid {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radar-line-h {
  position: absolute;
  width: 100%;
  height: 1px;
  background: color-mix(in srgb, var(--primary) 20%, transparent);
}

.radar-line-v {
  position: absolute;
  height: 100%;
  width: 1px;
  background: color-mix(in srgb, var(--primary) 20%, transparent);
}

.radar-circle {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--primary) 25%, transparent);
}

.circle-1 {
  width: 100px;
  height: 100px;
}

.circle-2 {
  width: 180px;
  height: 180px;
}

/* Vessel Marker Track */
.fairway-vessel-track {
  position: relative;
  z-index: 2;
  width: 80%;
  height: 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.track-path-line {
  position: absolute;
  left: 10%;
  right: 10%;
  height: 2px;
  background: repeating-linear-gradient(
    90deg,
    var(--primary),
    var(--primary) 6px,
    transparent 6px,
    transparent 12px
  );
}

.vessel-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  position: relative;
  z-index: 3;
}

.vessel-pin {
  font-size: var(--text-h2);
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.4));
  animation: ship-bob 3s ease-in-out infinite;
}

@keyframes ship-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.vessel-label {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: #ffffff;
  background: rgba(0, 0, 0, 0.7);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  border: 1px solid var(--primary);
  white-space: nowrap;
}

.buoy-marker-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 10px #f59e0b;
}

.waypoint-label {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: #94a3b8;
  white-space: nowrap;
}

.telemetry-data-overlay {
  position: absolute;
  bottom: 8px;
  left: 8px;
  right: 8px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.4rem;
  z-index: 4;
}

.telemetry-stat-pill {
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  gap: 0.35rem;
  align-items: center;
}

.pill-k {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: #94a3b8;
}

.pill-v {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: #38bdf8;
}

/* Bottom Metrics */
.telemetry-bottom-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.tele-metric-box {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md, 10px);
  padding: 0.75rem 0.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.tele-val {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-h3);
  font-weight: var(--font-bold);
  color: var(--primary);
  line-height: 1;
}

.tele-lbl {
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  color: var(--muted);
}

@media (max-width: 640px) {
  .solution-item-card,
  .telemetry-card-glass {
    padding: 1.15rem;
  }
}

@media (max-width: 480px) {
  .telemetry-bottom-metrics {
    grid-template-columns: 1fr;
  }
}
</style>

