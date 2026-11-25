<script setup>
import { ref } from 'vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
const activeScenario = ref('A')

const setScenario = (scenario) => {
  activeScenario.value = scenario
}
</script>

<template>
  <section id="features" class="feature-three-section">
    <div class="feature-container">
      <!-- KICKER & HEADINGS CHUẨN EVONDEVKIT (GIỐNG HỆT ẢNH MẪU) -->
      <div class="section-header">
        <div class="kicker-wrap">
          <span class="kicker-num">{{ t('features.kickerNum') }}</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-text">{{ t('features.kickerText') }}</span>
        </div>
        <h2 class="section-title">{{ t('features.title') }}</h2>
        <p class="section-desc">
          {{ t('features.desc') }}
        </p>
      </div>

      <!-- BỘ 3 FEATURE CARDS -->
      <div class="feature-cards-grid">
        <!-- CARD 1: Điều phối luồng (Phỏng theo "Làm như một designer") -->
        <div class="feature-card">
          <div class="card-top">
            <h3 class="card-title">{{ t('features.card1.title') }}</h3>
            <p class="card-desc">
              {{ t('features.card1.desc') }}
            </p>
          </div>

          <div class="card-preview-box">
            <div class="segmented-pill-row">
              <span class="segmented-label">{{ t('features.card1.planLabel') }}</span>
              <button
                type="button"
                class="seg-btn"
                :class="{ active: activeScenario === 'A' }"
                @click="setScenario('A')"
              >
                A
              </button>
              <button
                type="button"
                class="seg-btn"
                :class="{ active: activeScenario === 'B' }"
                @click="setScenario('B')"
              >
                B
              </button>
              <button
                type="button"
                class="seg-btn"
                :class="{ active: activeScenario === 'Bão' }"
                @click="setScenario('Bão')"
              >
                {{ t('features.card1.scenarioStorm') }}
              </button>
              <span class="color-dot-indicator" :class="activeScenario" title="Màu nhận diện luồng"></span>
            </div>

            <div class="wireframe-visual-mini">
              <div v-if="activeScenario === 'A'">
                <div class="mock-bar accent w-70"></div>
                <div class="mock-bar w-40"></div>
                <span class="scenario-note text-primary">
                  {{ t('features.card1.noteA') }}
                </span>
              </div>
              <div v-else-if="activeScenario === 'B'">
                <div class="mock-bar accent w-40"></div>
                <div class="mock-bar w-70"></div>
                <span class="scenario-note text-primary">
                  {{ t('features.card1.noteB') }}
                </span>
              </div>
              <div v-else>
                <div class="mock-bar danger w-80"></div>
                <div class="mock-bar w-60"></div>
                <span class="scenario-note text-danger">
                  {{ t('features.card1.noteStorm') }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- CARD 2: Soi xung đột CPA (Phỏng theo "Soi lỗi UI đang có") -->
        <div class="feature-card">
          <div class="card-top">
            <h3 class="card-title">{{ t('features.card2.title') }}</h3>
            <p class="card-desc">
              {{ t('features.card2.desc') }}
            </p>
          </div>

          <div class="card-preview-box">
            <div class="audit-table-scroll">
              <table class="audit-table-mini">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{{ t('features.card2.colWarning') }}</th>
                  <th>{{ t('features.card2.colLevel') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="font-mono">1</td>
                  <td>{{ t('features.card2.cpaWarning') }}</td>
                  <td>
                    <span class="level-pill danger">
                      <span class="pulse-dot"></span> {{ t('features.card2.urgent') }}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="font-mono">2</td>
                  <td>{{ t('features.card2.speedWarning') }}</td>
                  <td>
                    <span class="level-pill warning">
                      <span class="pulse-dot"></span> {{ t('features.card2.warning') }}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="font-mono">3</td>
                  <td>{{ t('features.card2.pilotLate') }}</td>
                  <td>
                    <span class="level-pill warning">
                      <span class="pulse-dot"></span> {{ t('features.card2.waiting') }}
                    </span>
                  </td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- CARD 3: App điện thoại Hoa tiêu (Phỏng theo "App điện thoại [BETA]") -->
        <div class="feature-card">
          <div class="card-top">
            <div class="card-title-row">
              <h3 class="card-title">{{ t('features.card3.title') }}</h3>
              <span class="card-badge-beta">{{ t('features.card3.badge') }}</span>
            </div>
            <p class="card-desc">
              {{ t('features.card3.desc') }}
            </p>
          </div>

          <!-- KHUNG MÁY ĐIỆN THOẠI MOCKUP CHUẨN SKILL -->
          <div class="phone-frame-mockup">
            <div class="phone-screen">
              <div class="phone-header-row">
                <span>{{ t('features.card3.pilotVoyage') }}</span>
                <span class="phone-signal">📶 98%</span>
              </div>
              <div class="phone-item">
                <div>
                  <div class="vessel-label">Ever Given</div>
                  <div class="vessel-sub">{{ t('features.card3.vessel1Sub') }}</div>
                </div>
                <div class="phone-btn-action">+</div>
              </div>
              <div class="phone-item">
                <div>
                  <div class="vessel-label">One Modern</div>
                  <div class="vessel-sub">{{ t('features.card3.vessel2Sub') }}</div>
                </div>
                <div class="phone-btn-action check">✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.feature-three-section {
  padding: 1rem 0;
  background: transparent;
}

.feature-container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  margin-bottom: 2.5rem;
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
  margin-bottom: 0.75rem;
}

.section-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 72%, var(--background));
  max-width: 680px;
}

/* Feature Cards Grid */
.feature-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

@media (max-width: 1200px) {
  .feature-cards-grid {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}

.feature-card:hover {
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  border-color: color-mix(in srgb, var(--primary) 35%, var(--border));
}

@media (max-width: 640px) {
  .feature-card {
    padding: 1.25rem;
  }
}

.card-top {
  margin-bottom: 1.5rem;
}

.card-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.card-title {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  color: var(--foreground);
  line-height: var(--leading-normal);
  margin-bottom: 0.5rem;
}

.card-badge-beta {
  font-family: var(--font-mono);
  font-size: var(--text-badge);
  font-weight: var(--font-bold);
  padding: 2px 6px;
  border-radius: var(--radius-sm, 6px);
  background: color-mix(in srgb, var(--foreground) 7%, transparent);
  color: color-mix(in srgb, var(--foreground) 74%, var(--surface));
  border: 1px solid var(--border);
  letter-spacing: var(--tracking-wide);
  margin-bottom: 0.5rem;
}

.card-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 72%, var(--surface));
}

/* Card Previews */
.card-preview-box {
  background: color-mix(in srgb, var(--background) 70%, var(--surface));
  border: 1px solid var(--border);
  border-radius: var(--radius-md, 10px);
  padding: 0.875rem;
}

.segmented-pill-row {
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 2px;
  max-width: 100%;
  background: color-mix(in srgb, var(--foreground) 5%, transparent);
  padding: 2px 6px 2px 2px;
  border-radius: var(--radius-md, 8px);
  border: 1px solid var(--border);
  margin-bottom: 0.85rem;
}

.segmented-label {
  color: color-mix(in srgb, var(--foreground) 74%, var(--surface));
  font-size: var(--text-xs);
  padding: 0 3px 0 4px;
  white-space: nowrap;
}

.seg-btn {
  padding: 0 8px;
  min-width: 32px;
  min-height: 32px;
  height: 32px;
  border-radius: 6px;
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  background: transparent;
  color: color-mix(in srgb, var(--foreground) 74%, var(--surface));
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
}

@media (max-width: 400px), (min-width: 1201px) and (max-width: 1480px) {
  .segmented-label {
    display: none;
  }
}

.seg-btn.active {
  background: var(--surface);
  color: var(--foreground);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.seg-btn:not(.active):hover {
  color: var(--foreground);
}

.color-dot-indicator {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--primary);
  display: inline-block;
  margin-left: 4px;
  flex-shrink: 0;
  transition: background 0.2s ease;
}

.color-dot-indicator.B {
  background: #0284c7;
}

.color-dot-indicator.Bão {
  background: var(--danger);
}

.wireframe-visual-mini {
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-sm, 6px);
  padding: 0.75rem;
  background: var(--surface);
}

.mock-bar {
  height: 6px;
  background: var(--border);
  border-radius: 9999px;
  margin-bottom: 6px;
}

.mock-bar.w-70 { width: 70%; }
.mock-bar.w-40 { width: 40%; }
.mock-bar.w-60 { width: 60%; }
.mock-bar.w-80 { width: 80%; }
.mock-bar.accent { background: var(--primary); }
.mock-bar.danger { background: var(--danger); }

.scenario-note {
  display: block;
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  margin-top: 0.4rem;
  line-height: 1.35;
}

.text-primary { color: var(--primary); }
.text-danger { color: var(--danger); }

/* Audit Table Mini */
.audit-table-scroll {
  width: 100%;
  overflow-x: auto;
}

.audit-table-mini {
  width: 100%;
  min-width: 0;
  border-collapse: collapse;
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
}

.audit-table-mini th {
  text-align: left;
  padding: 0.35rem 0.3rem;
  color: color-mix(in srgb, var(--foreground) 72%, var(--surface));
  font-weight: var(--font-semibold);
  border-bottom: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.audit-table-mini td {
  padding: 0.45rem 0.3rem;
  border-bottom: 1px solid var(--border);
  color: var(--foreground);
}

.audit-table-mini tr:last-child td {
  border-bottom: none;
}

.level-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-weight: var(--font-semibold);
  font-size: var(--text-xs);
  white-space: nowrap;
}

.level-pill.danger { color: var(--danger); }
.level-pill.warning { color: var(--warning); }

.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: currentColor;
}

/* Phone Frame Mockup */
.phone-frame-mockup {
  width: 204px;
  max-width: 100%;
  margin: 0 auto;
  background: #0f172a;
  padding: 8px 6px;
  border-radius: 22px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
  border: 2px solid #334155;
}

.phone-screen {
  background: var(--surface);
  border-radius: 16px;
  padding: 8px;
  font-size: var(--text-xs);
}

.phone-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: var(--font-bold);
  margin-bottom: 6px;
  color: var(--foreground);
}

.phone-signal {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  color: var(--muted);
}

.phone-item {
  background: color-mix(in srgb, var(--background) 70%, var(--surface));
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 6px;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.vessel-label {
  font-weight: var(--font-bold);
  font-size: var(--text-xs);
  color: var(--foreground);
}

.vessel-sub {
  color: var(--muted);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

.phone-btn-action {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--primary-btn-bg, var(--primary));
  color: var(--primary-foreground);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  flex-shrink: 0;
}

.phone-btn-action.check {
  background: var(--success-bg);
  color: var(--success);
  border: 1px solid color-mix(in srgb, var(--success) 35%, transparent);
}
</style>
