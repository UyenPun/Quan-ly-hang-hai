<script setup>
import NetworkCanvas from './NetworkCanvas.vue'
import ScatterText from './ScatterText.vue'
import { useI18n } from '@/composables/useI18n'

const emit = defineEmits(['explore', 'open-dashboard'])
const { t } = useI18n()

const scrollToChallenges = () => {
  const el = document.getElementById('challenges') || document.getElementById('capabilities')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
  emit('explore')
}
</script>

<template>
  <section id="hero" class="hero-section">
    <!-- Canvas Mạng Lưới Hạt & Tia Chuyển Động Động 60FPS (Theo ảnh mẫu) -->
    <NetworkCanvas />

    <!-- Nội dung chính Hero -->
    <div class="hero-container">
      <div class="hero-content">
        <!-- Kicker với hiệu ứng chữ Scatter tinh tế khi load trang -->
        <p class="hero-kicker">
          <ScatterText :text="t('hero.kicker')" :intensity="0.6" :delay-base="0" />
        </p>

        <!-- Big Headline với hiệu ứng chữ Scatter phân rã hạt radar ấn tượng khi load trang -->
        <h1 class="hero-title">
          <ScatterText :text="t('hero.titleLine1')" :intensity="1.1" :delay-base="60" /><br />
          <span><ScatterText :text="t('hero.titleLine2')" :intensity="1.1" :delay-base="100" /></span>
        </h1>

        <!-- Subtitle với hiệu ứng chữ Scatter khi load trang -->
        <p class="hero-desc">
          <ScatterText :text="t('hero.desc')" :intensity="0.4" :delay-base="140" />
        </p>
      </div>
    </div>

    <!-- Nút cuộn khám phá hải trình: Cuộn mượt xuống Mục 02 (Thách thức & Giải pháp) -->
    <button
      type="button"
      class="scroll-journey-trigger"
      @click="scrollToChallenges"
      title="Bấm để cuộn xuống Mục 02: Thách thức & Giải pháp"
    >
      <span class="mouse-scroll-icon" aria-hidden="true"></span>
      <span>Khám phá hành trình kiểm soát luồng hàng hải</span>
      <span class="trigger-arrow" aria-hidden="true">↓</span>
    </button>

    <!-- Dải sóng biển loang chuyển tiếp hữu cơ (Xóa bỏ đường ranh giới thẳng giữa Hero và Capabilities) -->
    <div class="hero-wave-transition" aria-hidden="true">
      <div class="transition-ambient-bloom"></div>
      <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" class="transition-wave-svg">
        <defs>
          <linearGradient id="heroWaveGradDeep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="rgba(14, 165, 233, 0.28)" />
            <stop offset="60%" stop-color="color-mix(in srgb, var(--primary) 12%, var(--background))" />
            <stop offset="100%" stop-color="var(--background)" stop-opacity="0.95" />
          </linearGradient>
          <linearGradient id="heroWaveGradSurface" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="color-mix(in srgb, var(--primary) 8%, var(--background))" stop-opacity="0.8" />
            <stop offset="50%" stop-color="var(--background)" stop-opacity="0.95" />
            <stop offset="100%" stop-color="var(--background)" />
          </linearGradient>
        </defs>

        <!-- Lớp sóng ngầm 1: Mềm mại & trong suốt -->
        <path
          d="M0,38 C260,82 520,12 780,48 C1040,84 1260,20 1440,50 L1440,120 L0,120 Z"
          fill="url(#heroWaveGradDeep)"
        />

        <!-- Đường viền bọt sóng phát sáng lấp lánh (Foam Crest Glow) -->
        <path
          d="M0,58 C320,24 640,78 960,34 C1200,72 1360,44 1440,60"
          stroke="rgba(255, 255, 255, 0.75)"
          stroke-width="2"
          stroke-linecap="round"
          fill="none"
        />

        <!-- Lớp sóng bề mặt 2: Lượn sóng tiệp 100% vào nền OrbitCapabilities -->
        <path
          d="M0,60 C320,24 640,78 960,34 C1200,72 1360,44 1440,60 L1440,120 L0,120 Z"
          fill="url(#heroWaveGradSurface)"
        />
      </svg>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: calc(100vh - 80px);
  max-height: 900px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: transparent;
  padding: 2.75rem 1.5rem 6.5rem;
}

.hero-container {
  position: relative;
  z-index: 2;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  pointer-events: none; /* Cho phép sự kiện chuột xuyên qua vùng trống tới canvas */
  transform: translateY(-32px); /* Nâng khối nội dung lên trên để thoáng luồng sóng biển */
}

.hero-content {
  max-width: 820px;
  pointer-events: auto; /* Bật lại sự kiện chuột cho text và buttons */
}

/* Kicker Typography chuẩn evondevKit: font-mono, font-weight 700, var(--text-kicker-hero) 14px */
.hero-kicker {
  font-family: var(--font-sans);
  font-size: var(--text-kicker-hero);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--primary-text, var(--primary));
  margin-bottom: 1rem;
}

/* Big Headline chuẩn evondevKit:
   - font-weight: 800 (Extrabold) theo chuẩn display H1
   - line-height: var(--leading-tight, 1.12)
   - tracking: var(--tracking-tight, -0.025em)
   - max-width: 28ch (cân bằng 2 dòng hoàn hảo)
   - text-wrap: balance
*/
.hero-title {
  font-family: var(--font-sans);
  font-size: var(--text-display);
  font-weight: var(--font-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tighter);
  color: var(--foreground);
  max-width: 28ch;
  text-wrap: balance;
  margin-bottom: 1.25rem;
}

.hero-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 76%, var(--background));
  margin-bottom: 2rem;
  max-width: 60ch;
  text-wrap: pretty;
}

/* Hero Actions chuẩn evondevKit:
   - Chiều cao cố định 40px (min-h-10) cho tất cả các nút và command snippet
   - Bo góc rounded-xl (10px) đồng nhất
   - Không shadow lòe loẹt, không hiệu ứng nhảy giật translateY khi hover (Luật F22 & M15)
   - Outline button hover chỉ đổi nền sang --button-hover, viền giữ nguyên (Luật I1)
*/
.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2.25rem;
}

/* 1. Nút chính (Primary CTA): Duy nhất trong khu vực, nền xanh primary, viền primary */
.btn-hero-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 40px;
  min-height: 40px;
  padding: 0 1.25rem;
  border-radius: var(--radius-md, 10px);
  border: 1px solid var(--primary);
  background: var(--primary);
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  white-space: nowrap;
}

.btn-hero-primary:hover {
  background: var(--primary-hover);
  border-color: var(--primary-hover);
}

.btn-hero-primary .btn-arrow {
  font-size: var(--text-body-sm);
  line-height: 1;
}

/* 2. Nút phụ (Outline / Secondary): Chuẩn evondevKit I1, viền border-strong, nền surface, hover chỉ đổi nền */
.btn-hero-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 40px;
  min-height: 40px;
  padding: 0 1.25rem;
  border-radius: var(--radius-md, 10px);
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: background-color 0.15s ease;
  white-space: nowrap;
}

.btn-hero-secondary:hover {
  background: var(--button-hover, #f1f1f3);
}

.btn-hero-secondary .btn-arrow {
  font-size: var(--text-caption);
  line-height: 1;
}

/* 3. Monospace Command Box: Chuẩn đặc trưng evondev-uiux, cao bằng 40px, viền border, nền surface */
.hero-cmd-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 40px;
  min-height: 40px;
  padding: 0 0.875rem;
  border-radius: var(--radius-md, 10px);
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  color: var(--foreground);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.hero-cmd-pill:hover {
  background: var(--button-hover, #f1f1f3);
  border-color: var(--border-strong);
}

.cmd-prompt {
  color: var(--muted);
  font-weight: 600;
}

.cmd-text {
  font-family: var(--font-mono);
}

.cmd-copy-icon {
  font-size: var(--text-caption);
  opacity: 0.6;
  margin-left: 0.25rem;
}

/* Metric highlights */
.hero-metrics {
  display: inline-flex;
  align-items: center;
  gap: 1.75rem;
  padding: 0.875rem 1.5rem;
  border-radius: var(--radius-lg, 12px);
  background: var(--surface);
  border: 1px solid var(--border);
}

.metric-item {
  display: flex;
  flex-direction: column;
}

.metric-val {
  font-size: var(--text-h3);
  font-weight: var(--font-bold);
  font-variant-numeric: tabular-nums;
  color: var(--foreground);
  line-height: 1.2;
}

.metric-label {
  font-size: var(--text-xs);
  color: var(--muted);
  font-weight: var(--font-medium);
}

.metric-separator {
  width: 1px;
  height: 28px;
  background: var(--border);
}

@media (max-width: 640px) {
  .hero-section {
    align-items: flex-start;
    min-height: 620px;
    max-height: none;
    padding: 6.25rem 1rem 13.5rem;
  }

  .hero-container {
    transform: none;
  }

  .hero-title {
    font-size: var(--text-h1);
  }

  .hero-metrics {
    display: none;
  }
}

/* Nút cuộn khám phá hành trình chuẩn evondevKit (AppButton outline variant) */
.scroll-journey-trigger {
  position: absolute;
  bottom: 1.75rem;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md, 10px);
  padding: 0.45rem 0.95rem;
  min-height: 36px;
  height: auto;
  max-width: calc(100vw - 2rem);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  line-height: 1.3;
  text-align: center;
  color: var(--foreground);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  z-index: 5;
}

.scroll-journey-trigger:hover {
  background: var(--button-hover, #f1f1f3);
  border-color: var(--border-strong);
  color: var(--foreground);
}

.mouse-scroll-icon {
  width: 12px;
  height: 18px;
  border: 1.5px solid currentColor;
  border-radius: 9999px;
  position: relative;
  display: inline-block;
  flex-shrink: 0;
}

.mouse-scroll-icon::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 4px;
  background: currentColor;
  border-radius: 1px;
}

.trigger-arrow {
  font-size: var(--text-caption);
  color: var(--muted);
  flex-shrink: 0;
}

/* Dải sóng biển loang chuyển tiếp hữu cơ (Xóa bỏ đường cắt ngang thẳng) */
.hero-wave-transition {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 120px;
  pointer-events: none;
  z-index: 2;
  overflow: visible;
}

.transition-wave-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.transition-ambient-bloom {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 85%;
  max-width: 1000px;
  height: 160px;
  background: radial-gradient(ellipse at center bottom, rgba(6, 182, 212, 0.22) 0%, rgba(37, 99, 235, 0.10) 45%, transparent 75%);
  filter: blur(45px);
  pointer-events: none;
}
</style>
