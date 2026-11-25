<script setup>
import { ref } from 'vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const activeCard = ref(null)

const setActive = (cardId) => {
  activeCard.value = cardId
}

const clearActive = () => {
  activeCard.value = null
}
</script>

<template>
  <section id="capabilities" class="capabilities-section">
    <!-- Quầng sáng loang chuyển tiếp từ đáy đại dương Hero xuống -->
    <div class="capabilities-ambient-bloom" aria-hidden="true"></div>

    <!-- Trục nối dẫn hướng từ sóng Hero xuống tiêu đề (như ảnh son môi mẫu) -->
    <div class="vertical-bridge-connector" aria-hidden="true"></div>

    <div class="capabilities-container">
      
      <!-- CỘT TRÁI: TIÊU ĐỀ & TRÍCH DẪN (Chuẩn typography evondevKit) -->
      <div class="info-column">
        <!-- Kicker chuẩn evondevKit: 02 / NĂNG LỰC CỐT LÕI -->
        <div class="kicker-wrap">
          <span class="kicker-num">{{ t('capabilities.kickerNum') }}</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-text">{{ t('capabilities.kickerText') }}</span>
        </div>

        <!-- Headline chuẩn evondevKit: font-weight 800, line-height 1.18, tracking -0.03em -->
        <h2 class="section-title">
          {{ t('capabilities.title') }}
        </h2>

        <!-- Subtitle paragraph chuẩn evondevKit -->
        <p class="section-desc">
          {{ t('capabilities.desc') }}
        </p>

        <!-- Quote Card trích dẫn giống Hình 2 -->
        <div class="quote-card">
          <blockquote class="quote-text">
            {{ t('capabilities.quoteText') }}
          </blockquote>
          <cite class="quote-author">{{ t('capabilities.quoteAuthor') }}</cite>
        </div>
      </div>

      <!-- CỘT PHẢI: SƠ ĐỒ QUỸ ĐẠO ORBIT HỆ THỐNG (Chính xác theo Hình 2) -->
      <div class="diagram-column">
        <div class="orbit-stage">
          
          <!-- Vòng tròn quỹ đạo đứt nét & vạch nối (Dashed Orbit Rings) -->
          <div class="orbit-ring-outer" aria-hidden="true"></div>
          <div class="orbit-ring-middle" aria-hidden="true"></div>

          <!-- Điểm vệ tinh xoay trên quỹ đạo (Satellite Orbit Dots) -->
          <div class="orbit-dot dot-right" aria-hidden="true"></div>
          <div class="orbit-dot dot-bottom" aria-hidden="true"></div>

          <!-- LÕI TRUNG TÂM (Center Hub giống "Thiết bị hoàn chỉnh" trong Hình 2) -->
          <div class="center-hub" :class="{ 'highlight': activeCard !== null }">
            <div class="hub-inner-ring">
              <div class="hub-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="hub-svg">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m16.2 7.8-2 6.4-6.4 2 2-6.4z" />
                </svg>
              </div>
              <span class="hub-tag">{{ t('capabilities.hubTag') }}</span>
              <span class="hub-label">{{ t('capabilities.hubLabel') }}</span>
            </div>
          </div>

          <!-- BỐN CARD NĂNG LỰC BAO QUANH (Floating Orbit Cards giống Hình 2) -->
          
          <!-- Card 1: Top Left - Phần mềm web VTS -->
          <div
            class="capability-card card-tl"
            :class="{ 'is-hovered': activeCard === 'web' }"
            @mouseenter="setActive('web')"
            @mouseleave="clearActive"
          >
            <div class="card-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-svg">
                <rect width="20" height="14" x="2" y="3" rx="2" />
                <line x1="8" x2="16" y1="21" y2="21" />
                <line x1="12" x2="12" y1="17" y2="21" />
              </svg>
            </div>
            <h3 class="card-title">{{ t('capabilities.cards.web.title') }}</h3>
            <p class="card-desc">
              {{ t('capabilities.cards.web.desc') }}
            </p>
          </div>

          <!-- Card 2: Top Right - Thu phát AIS & Radar -->
          <div
            class="capability-card card-tr"
            :class="{ 'is-hovered': activeCard === 'ais' }"
            @mouseenter="setActive('ais')"
            @mouseleave="clearActive"
          >
            <div class="card-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-svg">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <h3 class="card-title">{{ t('capabilities.cards.ais.title') }}</h3>
            <p class="card-desc">
              {{ t('capabilities.cards.ais.desc') }}
            </p>
          </div>

          <!-- Card 3: Bottom Left - Cầu bến & Cơ sở hạ tầng -->
          <div
            class="capability-card card-bl"
            :class="{ 'is-hovered': activeCard === 'port' }"
            @mouseenter="setActive('port')"
            @mouseleave="clearActive"
          >
            <div class="card-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-svg">
                <circle cx="12" cy="5" r="3" />
                <line x1="12" x2="12" y1="22" y2="8" />
                <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
              </svg>
            </div>
            <h3 class="card-title">{{ t('capabilities.cards.port.title') }}</h3>
            <p class="card-desc">
              {{ t('capabilities.cards.port.desc') }}
            </p>
          </div>

          <!-- Card 4: Bottom Right - Thử nghiệm & An toàn luồng -->
          <div
            class="capability-card card-br"
            :class="{ 'is-hovered': activeCard === 'safety' }"
            @mouseenter="setActive('safety')"
            @mouseleave="clearActive"
          >
            <div class="card-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-svg">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <h3 class="card-title">{{ t('capabilities.cards.safety.title') }}</h3>
            <p class="card-desc">
              {{ t('capabilities.cards.safety.desc') }}
            </p>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.capabilities-section {
  position: relative;
  padding: 1rem 0 3rem;
  background: transparent;
  overflow: hidden;
}

/* Quầng sáng loang kết nối phần nền giữa Hero và Capabilities */
.capabilities-ambient-bloom {
  position: absolute;
  top: -80px;
  left: 50%;
  transform: translateX(-50%);
  width: min(600px, 100%);
  height: 260px;
  background: radial-gradient(ellipse at center, rgba(6, 182, 212, 0.16) 0%, rgba(37, 99, 235, 0.08) 45%, transparent 70%);
  filter: blur(60px);
  pointer-events: none;
  z-index: 0;
}

/* Đường dẫn hướng dọc từ mép sóng xuống Section 2 (Vertical visual spine) */
.vertical-bridge-connector {
  position: absolute;
  top: 0;
  left: calc(50% - 600px + 1.5rem);
  width: 2px;
  height: 60px;
  background: linear-gradient(to bottom, var(--primary) 0%, transparent 100%);
  opacity: 0.45;
  pointer-events: none;
}

@media (max-width: 1280px) {
  .vertical-bridge-connector {
    left: 2.5rem;
  }
}

.capabilities-container {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.75rem;
}

/* KHỐI THÔNG TIN PHÍA TRÊN */
.info-column {
  max-width: 760px;
}

/* Kicker Typography chuẩn evondevKit */
.kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 1.25rem;
  font-family: var(--font-sans);
  font-size: var(--text-kicker);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--primary-text, var(--primary));
}

.kicker-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  color: var(--primary-text, var(--primary));
  font-weight: var(--font-bold);
}

.kicker-sep {
  color: color-mix(in srgb, var(--foreground) 68%, var(--background));
  font-weight: 400;
}

.kicker-text {
  color: var(--primary-text, var(--primary));
  font-weight: var(--font-bold);
}

.section-title {
  font-family: var(--font-sans);
  font-size: var(--text-h1);
  font-weight: var(--font-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 1.5rem;
}

.section-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 76%, var(--background));
  margin-bottom: 2.25rem;
}

/* Quote Card giống Hình 2 */
.quote-card {
  padding-left: 1.25rem;
  border-left: 2px solid var(--primary);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.quote-text {
  margin: 0;
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--foreground);
  font-style: italic;
}

.quote-author {
  font-size: var(--text-caption);
  color: color-mix(in srgb, var(--foreground) 72%, var(--background));
  font-style: normal;
  font-weight: var(--font-medium);
}

/* SƠ ĐỒ QUỸ ĐẠO 4 GÓC QUANH LÕI TRUNG TÂM */
.diagram-column {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 520px;
}

.orbit-stage {
  position: relative;
  width: 100%;
  max-width: 680px;
  height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Vòng tròn quỹ đạo đứt nét mờ */
.orbit-ring-outer {
  position: absolute;
  width: 480px;
  height: 480px;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--primary) 20%, transparent);
  pointer-events: none;
}

.orbit-ring-middle {
  position: absolute;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
  pointer-events: none;
}

/* Điểm quỹ đạo giống Hình 2 (blue dot tại 3h và 6h) */
.orbit-dot {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  box-shadow: 0 0 10px var(--primary);
}

.dot-right {
  top: 50%;
  right: calc(50% - 140px);
  transform: translate(50%, -50%);
}

.dot-bottom {
  bottom: calc(50% - 240px);
  left: 50%;
  transform: translate(-50%, 50%);
}

/* LÕI TRUNG TÂM (Center Circle giống "Thiết bị hoàn chỉnh" trong Hình 2) */
.center-hub {
  position: relative;
  z-index: 10;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background: var(--surface);
  border: 2px solid color-mix(in srgb, var(--primary) 65%, transparent);
  box-shadow: var(--card-shadow, 0 4px 16px rgba(0, 0, 0, 0.06)), 0 0 0 10px color-mix(in srgb, var(--primary) 6%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.center-hub.highlight {
  border-color: var(--primary);
  box-shadow: 0 12px 36px rgba(37, 99, 235, 0.2), 0 0 0 12px color-mix(in srgb, var(--primary) 12%, transparent);
}

.hub-inner-ring {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 1rem;
}

.hub-icon-box {
  color: var(--primary);
  margin-bottom: 0.35rem;
}

.hub-svg {
  width: 28px;
  height: 28px;
}

.hub-tag {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-wide);
  color: var(--primary-text, var(--primary));
  text-transform: uppercase;
}

.hub-label {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-bold);
  color: var(--foreground);
  line-height: 1.25;
  margin-top: 0.15rem;
}

/* BỐN CARD NĂNG LỰC BAO QUANH (Floating cards giống Hình 2) */
.capability-card {
  position: absolute;
  width: 210px;
  padding: 1.15rem 1rem;
  border-radius: var(--radius-lg, 14px);
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--card-shadow, 0 8px 24px rgba(0, 0, 0, 0.04));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  z-index: 5;
}

.capability-card:hover,
.capability-card.is-hovered {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary) 3%, var(--surface));
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.07), 0 0 0 1px color-mix(in srgb, var(--primary) 35%, transparent);
  z-index: 15;
}

/* Định vị 4 góc theo Hình 2 */
.card-tl {
  top: 8px;
  left: 0;
}

.card-tr {
  top: 8px;
  right: 0;
}

.card-bl {
  bottom: 8px;
  left: 0;
}

.card-br {
  bottom: 8px;
  right: 0;
}

.card-icon-box {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--primary) 10%, transparent);
  color: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.75rem;
}

.card-svg {
  width: 18px;
  height: 18px;
}

.card-title {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  line-height: var(--leading-normal);
  color: var(--foreground);
  margin-bottom: 0.4rem;
}

.card-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: 1.5;
  color: var(--muted);
  margin: 0;
}

/* Responsive */
@media (max-width: 1080px) {
  .capabilities-container {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }

  .info-column {
    max-width: 100%;
  }
}

@media (max-width: 680px) {
  .orbit-stage {
    height: auto;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .orbit-ring-outer,
  .orbit-ring-middle,
  .orbit-dot {
    display: none;
  }

  .capability-card {
    position: static;
    width: 100%;
    padding: 1.15rem;
  }

  .center-hub {
    margin: 1.5rem auto;
  }
}
</style>
