<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import LandingHeader from './components/LandingHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ChallengesSection from './components/ChallengesSection.vue'
import OrbitCapabilities from './components/OrbitCapabilities.vue'
import FeatureThreeCards from './components/FeatureThreeCards.vue'
import RoiMetricsSection from './components/RoiMetricsSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import FaqSection from './components/FaqSection.vue'
import WaypointNavigator from './components/WaypointNavigator.vue'
import { useI18n } from '@/composables/useI18n'

const emit = defineEmits(['open-dashboard'])
const { t } = useI18n()

const handleOpenDashboard = (target = 'workspace') => {
  emit('open-dashboard', typeof target === 'string' ? target : 'workspace')
}

// State theo dõi chặng hải trình đang active (Phương án 2)
const activeSectionId = ref('hero')

let observer = null

onMounted(() => {
  const sectionIds = [
    'hero',
    'challenges',
    'capabilities',
    'features',
    'metrics',
    'standards',
    'testimonials',
    'faq',
    'cta'
  ]
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSectionId.value = entry.target.id
        }
      })
    },
    {
      rootMargin: '-20% 0px -40% 0px',
      threshold: 0.1
    }
  )

  sections.forEach((s) => observer.observe(s))
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})

const handleNavigate = (id) => {
  activeSectionId.value = id
}
</script>

<template>
  <div class="landing-page-root">
    <!-- Header -->
    <LandingHeader
      :active-section="activeSectionId"
      @open-dashboard="handleOpenDashboard"
    />

    <!-- Main Content -->
    <main>
      <!-- Hero Section (Phong cách Hình 3) -->
      <HeroSection @open-dashboard="handleOpenDashboard" />

      <!-- Layout Hải trình Hàng hải (Phương án 2: Waypoint Stepper bên trái bám theo) -->
      <div class="journey-main-layout">
        <!-- Cột Trái: Waypoint Stepper bám theo cuộn (Sticky Rail) -->
        <aside class="journey-nav-aside" aria-label="Mục lục hải trình hoa tiêu VTS">
          <div class="journey-nav-sticky-box">
            <div class="journey-rail-header">
              <span class="sonar-beacon-mini" aria-hidden="true"></span>
              <span class="rail-title-text">HẢI TRÌNH VTS</span>
            </div>
            <WaypointNavigator :active-id="activeSectionId" @navigate="handleNavigate" />
          </div>
        </aside>

        <!-- Cột Phải: Dòng nội dung các chặng -->
        <div class="journey-sections-column">
          <!-- Chặng 2: Thách thức & Giải pháp (#challenges) -->
          <ChallengesSection />

          <!-- Chặng 3: Capabilities Orbit Diagram (#capabilities) -->
          <OrbitCapabilities />

          <!-- Chặng 4: Section: Bộ 3 Năng Lực Hay Dùng Nhất (#features) -->
          <FeatureThreeCards />

          <!-- Chặng 5: Bằng chứng hiệu quả & Số liệu thực tế (#metrics) -->
          <RoiMetricsSection />

          <!-- Chặng 6: Section: Chuẩn Hàng hải Quốc tế (#standards) -->
          <section id="standards" class="standards-section">
            <div class="standards-container">
              <div class="standards-header">
                <!-- Kicker chuẩn evondevKit: 06 / CHUẨN KỸ THUẬT QUỐC TẾ -->
                <div class="kicker-wrap">
                  <span class="kicker-num">{{ t('standards.kickerNum') }}</span>
                  <span class="kicker-sep">/</span>
                  <span class="kicker-text">{{ t('standards.kickerText') }}</span>
                </div>
                <h2 class="standards-title">{{ t('standards.title') }}</h2>
                <p class="standards-desc">
                  {{ t('standards.desc') }}
                </p>
              </div>

              <div class="standards-grid">
                <div class="standard-card">
                  <div class="card-head-row">
                    <div class="standard-icon-box">🗺️</div>
                    <span class="badge-pill-tag">OFFICIAL</span>
                  </div>
                  <div class="standard-tag">IHO S-57 Edition 3.1</div>
                  <h3 class="standard-name">{{ t('standards.s57.name') }}</h3>
                  <p class="standard-info">
                    {{ t('standards.s57.info') }}
                  </p>
                </div>

                <div class="standard-card">
                  <div class="card-head-row">
                    <div class="standard-icon-box">🔒</div>
                    <span class="badge-pill-tag">SECURITY</span>
                  </div>
                  <div class="standard-tag">IHO S-63 Security</div>
                  <h3 class="standard-name">{{ t('standards.s63.name') }}</h3>
                  <p class="standard-info">
                    {{ t('standards.s63.info') }}
                  </p>
                </div>

                <div class="standard-card">
                  <div class="card-head-row">
                    <div class="standard-icon-box">🖥️</div>
                    <span class="badge-pill-tag">STANDARD</span>
                  </div>
                  <div class="standard-tag">IEC 62288 / IEC 61174</div>
                  <h3 class="standard-name">{{ t('standards.iec.name') }}</h3>
                  <p class="standard-info">
                    {{ t('standards.iec.info') }}
                  </p>
                </div>

                <div class="standard-card">
                  <div class="card-head-row">
                    <div class="standard-icon-box">📡</div>
                    <span class="badge-pill-tag">RECOMMENDED</span>
                  </div>
                  <div class="standard-tag">IALA Guideline V-128</div>
                  <h3 class="standard-name">{{ t('standards.iala.name') }}</h3>
                  <p class="standard-info">
                    {{ t('standards.iala.info') }}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <!-- Chặng 7: Đánh giá từ đối tác (#testimonials) -->
          <TestimonialsSection />

          <!-- Chặng 8: Câu hỏi thường gặp FAQ (#faq) -->
          <FaqSection />

          <!-- Chặng 9: Bottom Call-to-Action Section (#cta) -->
          <section id="cta" class="cta-section">
            <div class="cta-card">
              <div class="cta-text">
                <span class="cta-badge">{{ t('cta.badge') }}</span>
                <h2 class="cta-title">{{ t('cta.title') }}</h2>
                <p class="cta-desc">
                  {{ t('cta.desc') }}
                </p>
              </div>
              <button type="button" class="btn-cta" @click="handleOpenDashboard('workspace')">
                <span>{{ t('cta.btn') }}</span>
                <span class="cta-arrow">→</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="landing-footer">
      <div class="footer-container">
        <div class="footer-brand">
          <img src="/images/logo.png" alt="PUN Project Logo" class="footer-logo-img" />
          <span class="brand-logo">PUN Project</span>
          <span class="brand-copy">{{ t('footer.brandCopy') }}</span>
        </div>
        <div class="footer-meta">
          <span>{{ t('footer.version') }}</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.landing-page-root {
  min-height: 100vh;
  background: 
    radial-gradient(circle at 12% 16%, color-mix(in srgb, var(--primary) 3%, transparent) 0%, transparent 45%),
    radial-gradient(circle at 88% 30%, rgba(6, 182, 212, 0.04) 0%, transparent 50%),
    radial-gradient(circle at 20% 55%, color-mix(in srgb, var(--primary) 4%, transparent) 0%, transparent 45%),
    radial-gradient(circle at 82% 75%, rgba(13, 148, 136, 0.035) 0%, transparent 50%),
    radial-gradient(circle at 50% 92%, color-mix(in srgb, var(--primary) 4%, transparent) 0%, transparent 55%),
    linear-gradient(180deg, var(--background) 0%, color-mix(in srgb, var(--primary) 1%, var(--background)) 50%, var(--background) 100%);
  background-attachment: fixed;
  color: var(--foreground);
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

/* ========================================================
   HẢI TRÌNH VTS (PHƯƠNG ÁN 2 - LAYOUT 2 CỘT: STICKY RAIL + CONTENT)
   ======================================================== */
.journey-main-layout {
  position: relative;
  max-width: 1360px;
  margin: 0 auto;
  padding: 3.5rem 1.5rem 7rem;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 3.5rem;
  align-items: start;
}

/* Cột trái: Sticky Waypoint Rail */
.journey-nav-aside {
  position: sticky;
  top: 96px;
  align-self: start;
  height: fit-content;
  z-index: 20;
}

.journey-nav-sticky-box {
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  border: 1px solid var(--border);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-radius: var(--radius-lg, 14px);
  padding: 1.15rem 0.85rem 1.35rem 0.65rem;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  max-height: calc(100vh - 116px);
  overflow-y: auto;
  scrollbar-width: none;
}

.journey-nav-sticky-box::-webkit-scrollbar {
  display: none;
}

.journey-rail-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.5rem 0.75rem 1.65rem;
  margin-bottom: 0.85rem;
  border-bottom: 1px solid var(--border);
}

.sonar-beacon-mini {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent);
  animation: pulse-beacon 2s infinite ease-in-out;
}

@keyframes pulse-beacon {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.85); }
}

.rail-title-text {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  color: var(--muted);
  text-transform: uppercase;
}

/* Cột phải: Các section nối tiếp nhau */
.journey-sections-column {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5rem;
}

.standards-section {
  padding: 1rem 0;
  width: 100%;
}

.standards-header {
  max-width: 720px;
  margin-bottom: 3rem;
}

/* Kicker Typography chuẩn evondevKit (03 / CHUẨN KỸ THUẬT) */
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

.standards-title {
  font-family: var(--font-sans);
  font-size: var(--text-h1);
  font-weight: var(--font-extrabold);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  color: var(--foreground);
  margin-bottom: 1rem;
}

.standards-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 72%, var(--background));
}

.standards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.standard-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  padding: 1.75rem;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
  display: flex;
  flex-direction: column;
}

.card-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.standard-card:hover {
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  border-color: color-mix(in srgb, var(--primary) 40%, var(--border));
}

.standard-icon-box {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md, 10px);
  background: color-mix(in srgb, var(--primary) 10%, var(--surface));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-h3);
}

.standard-tag {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--primary-text, var(--primary));
  margin-bottom: 0.4rem;
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}

.standard-name {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  line-height: var(--leading-normal);
  color: var(--foreground);
  margin-bottom: 0.65rem;
}

.standard-info {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: var(--muted);
}

.cta-section {
  padding: 4rem 1.5rem 6rem;
  max-width: 1280px;
  margin: 0 auto;
  width: 100%;
}

.cta-card {
  padding: 3.5rem 3rem;
  border-radius: 28px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--primary) 5%, var(--surface)) 0%, var(--surface) 100%);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  box-shadow: var(--elevation-card);
}

.cta-badge {
  display: inline-block;
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
  color: var(--primary-text, var(--primary));
  margin-bottom: 0.75rem;
}

.cta-title {
  font-family: var(--font-sans);
  font-size: var(--text-h2);
  font-weight: var(--font-bold);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 0.5rem;
}

.cta-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 76%, var(--surface));
  max-width: 540px;
  margin: 0;
}

/* Nút CTA cuối trang chuẩn evondevKit:
   - min-h-10 (40px)
   - rounded-xl (10px) thay vì viên thuốc 9999px
   - Không shadow xanh tím AI glow, không translateY nhấc lên
*/
.btn-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 40px;
  min-height: 40px;
  padding: 0 1.35rem;
  border-radius: var(--radius-md, 10px);
  border: 1px solid transparent;
  background: var(--primary-btn-bg, var(--primary));
  color: var(--primary-foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.btn-cta:hover {
  background: var(--primary-btn-hover, var(--primary-hover));
  border-color: transparent;
}

.cta-arrow {
  font-size: var(--text-body-sm);
}

.landing-footer {
  border-top: 1px solid var(--border);
  background: var(--surface);
  padding: 2rem 1.5rem;
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  font-size: var(--text-caption);
  color: var(--muted);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.footer-logo-img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.brand-logo {
  font-weight: 700;
  color: var(--foreground);
  white-space: nowrap;
}

@media (max-width: 1024px) {
  .journey-main-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1rem 4rem;
  }
  .journey-nav-aside {
    display: none;
  }
  .cta-section {
    padding: 2.5rem 0 3.5rem;
  }
}

@media (max-width: 860px) {
  .cta-card {
    flex-direction: column;
    align-items: flex-start;
    padding: 2.5rem 1.75rem;
  }

  .footer-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
}

@media (max-width: 640px) {
  .standards-grid {
    grid-template-columns: 1fr;
  }

  .standard-card {
    padding: 1.25rem;
  }

  .cta-card {
    padding: 1.5rem 1.25rem;
    border-radius: 18px;
    gap: 1.25rem;
  }

  .footer-brand {
    flex-wrap: wrap;
    gap: 0.5rem 0.75rem;
  }
}

@media (max-width: 480px) {
  .btn-cta {
    width: 100%;
  }
}
</style>
