<script setup>
import { ref, computed } from 'vue'
import { AppCard, AppBadge, AppButton } from '@/components/ui'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  portalMode: {
    type: String,
    default: 'vts'
  }
})

const emit = defineEmits(['switch-mode'])
const { currentLocale } = useI18n()

const isPilotMode = computed(() => props.portalMode === 'pilot')
const modeTitle = computed(() => {
  if (isPilotMode.value) {
    return currentLocale.value === 'en' ? 'PILOTAGE WORKSPACE' : 'CỔNG HOA TIÊU DẪN TÀU'
  }
  return currentLocale.value === 'en' ? 'VTS COMMAND CENTER' : 'ĐÀI CHỈ HUY VTS'
})
const modeSubtext = computed(() => {
  if (isPilotMode.value) {
    return currentLocale.value === 'en'
      ? 'Fairway Phao 0 – Cai Mep · Draft 11.4m'
      : 'Luồng Phao 0 – Cái Mép · Mớn nước 11.4m'
  }
  return currentLocale.value === 'en'
    ? 'Full-sector radar & CPA monitoring'
    : 'Giám sát radar & CPA toàn vùng'
})
const switchModeLabel = computed(() => {
  if (isPilotMode.value) {
    return currentLocale.value === 'en' ? 'Switch to Full VTS Radar' : 'Xem toàn vùng VTS'
  }
  return currentLocale.value === 'en' ? 'Switch to Pilot Desk' : 'Mở góc nhìn Hoa tiêu'
})

const vessels = ref([
  {
    id: 'VNS-PACIFIC',
    name: 'VNS PACIFIC',
    imo: '9481231',
    flag: '🇻🇳 Việt Nam',
    type: 'Tàu Container (4.500 TEU)',
    speed: '14.8 kts',
    course: '182° (Nam)',
    lat: '10°15\'N',
    lng: '107°05\'E',
    status: 'underway',
    statusLabel: 'Đang hành trình',
    eta: 'Cái Mép (19/11 - 14:00)',
    top: '38%',
    left: '46%'
  },
  {
    id: 'HAI-AN-EAST',
    name: 'HAI AN EAST',
    imo: '9214456',
    flag: '🇻🇳 Việt Nam',
    type: 'Hàng rời Bulk Carrier',
    speed: '0.0 kts',
    course: '0°',
    lat: '10°45\'N',
    lng: '106°48\'E',
    status: 'berthed',
    statusLabel: 'Đã cập bến',
    eta: 'Cát Lái (Đã đến)',
    top: '25%',
    left: '35%'
  },
  {
    id: 'SAIGON-TANKER',
    name: 'SAIGON TANKER',
    imo: '9651098',
    flag: '🇻🇳 Việt Nam',
    type: 'Tàu dầu Hóa chất',
    speed: '11.2 kts',
    course: '045° (Đông Bắc)',
    lat: '09°50\'N',
    lng: '107°20\'E',
    status: 'warning',
    statusLabel: 'Tránh bão',
    eta: 'Hải Phòng (22/11 - 08:30)',
    top: '65%',
    left: '60%'
  },
  {
    id: 'OCEAN-LEADER',
    name: 'OCEAN LEADER',
    imo: '9782104',
    flag: '🇵🇦 Panama',
    type: 'Container Mega (12.000 TEU)',
    speed: '17.5 kts',
    course: '210°',
    lat: '09°20\'N',
    lng: '106°40\'E',
    status: 'underway',
    statusLabel: 'Đang hành trình',
    eta: 'Singapore (21/11 - 19:00)',
    top: '78%',
    left: '30%'
  }
])

const selectedVessel = ref(vessels.value[0])

const selectVessel = (vessel) => {
  selectedVessel.value = vessel
}

// Bộ lọc lớp bản đồ
const showBuoys = ref(true)
const showFairway = ref(true)
const showStorm = ref(true)

const alertLog = () => {
  alert(`Đang mở nhật ký hải trình của tàu ${selectedVessel.value?.name}`)
}

const alertVhf = () => {
  alert(`Đang phát tín hiệu VHF Kênh 16 kết nối với tàu ${selectedVessel.value?.name}...`)
}
</script>

<template>
  <div class="maritime-map-view">
    <!-- Hải đồ mô phỏng GIS AIS Map (Phương án B) -->
    <div class="radar-map-canvas">
      <!-- Vòng tròn Radar & Grid -->
      <div class="radar-circle circle-1"></div>
      <div class="radar-circle circle-2"></div>
      <div class="radar-circle circle-3"></div>
      <div class="radar-axis-x"></div>
      <div class="radar-axis-y"></div>

      <!-- Vùng bão nguy hiểm (Warning zone) -->
      <div v-if="showStorm" class="storm-zone" style="top: 50%; left: 62%;">
        <div class="storm-pulse"></div>
        <span class="storm-label">⚠️ Vùng bão cấp 7 (Gió 58 kts)</span>
      </div>

      <!-- Luồng hàng hải (Fairway channel) -->
      <div v-if="showFairway" class="fairway-line"></div>

      <!-- Phao tiêu hàng hải (Buoys) -->
      <div v-if="showBuoys" class="buoy buoy-1" style="top: 30%; left: 42%;" title="Phao số 0 Vũng Tàu">
        <span class="buoy-icon">🟢</span>
        <span class="buoy-label">Phao 0 (VT)</span>
      </div>
      <div v-if="showBuoys" class="buoy buoy-2" style="top: 45%; left: 52%;" title="Phao luồng Cái Mép">
        <span class="buoy-icon">🔴</span>
        <span class="buoy-label">Phao Luồng CM-1</span>
      </div>

      <!-- Các tàu đang di chuyển trên hải đồ -->
      <div
        v-for="v in vessels"
        :key="v.id"
        :class="['vessel-marker', v.status, { selected: selectedVessel?.id === v.id }]"
        :style="{ top: v.top, left: v.left }"
        @click="selectVessel(v)"
      >
        <div class="vessel-heading-vector"></div>
        <div class="vessel-icon">🚢</div>
        <div class="vessel-tag">
          <span class="vessel-tag-name">{{ v.name }}</span>
          <span class="vessel-tag-speed">{{ v.speed }}</span>
        </div>
      </div>
    </div>

    <!-- Panel điều khiển nổi (Floating Map Controls) -->
    <div class="map-floating-panel">
      <div class="portal-mode-strip" :class="{ 'is-pilot': isPilotMode }">
        <div class="portal-mode-head">
          <AppBadge :variant="isPilotMode ? 'warning' : 'info'" dot>{{ modeTitle }}</AppBadge>
        </div>
        <p class="portal-mode-sub">{{ modeSubtext }}</p>
        <button
          type="button"
          class="portal-switch-link"
          @click="emit('switch-mode', isPilotMode ? 'map' : 'pilot')"
        >
          {{ switchModeLabel }} →
        </button>
      </div>

      <div class="panel-header">
        <span class="panel-title">Lớp Hải Đồ (GIS Layers)</span>
        <AppBadge variant="success" dot>AIS Live</AppBadge>
      </div>

      <div class="panel-toggles">
        <label class="toggle-row">
          <input type="checkbox" v-model="showBuoys" />
          <span>Phao tiêu luồng</span>
        </label>
        <label class="toggle-row">
          <input type="checkbox" v-model="showFairway" />
          <span>Luồng hàng hải chính</span>
        </label>
        <label class="toggle-row">
          <input type="checkbox" v-model="showStorm" />
          <span>Vùng cảnh báo bão</span>
        </label>
      </div>
    </div>

    <!-- Stepper Tiến trình Hải trình Nổi (Interactive Port Stepper chuẩn Timeline.md) -->
    <div v-if="selectedVessel" class="route-stepper-banner">
      <div class="stepper-title-row">
        <div class="stepper-title-left">
          <span class="stepper-tag">
            {{ isPilotMode ? 'LỘ TRÌNH HOA TIÊU' : 'TIẾN TRÌNH LUỒNG HÀNG HẢI' }}
          </span>
          <span class="stepper-vessel-name">{{ selectedVessel.name }}</span>
        </div>
        <span class="stepper-coords font-mono">{{ selectedVessel.lat }} {{ selectedVessel.lng }} · {{ selectedVessel.speed }}</span>
      </div>
      <div class="stepper-steps-track">
        <div class="step-node completed">
          <span class="step-bullet">✓</span>
          <span class="step-label">Phao 0 (Vũng Tàu)</span>
        </div>
        <div class="step-connector completed"></div>
        <div class="step-node completed">
          <span class="step-bullet">✓</span>
          <span class="step-label">Vịnh Gành Rái</span>
        </div>
        <div class="step-connector active"></div>
        <div class="step-node active">
          <span class="step-bullet">3</span>
          <span class="step-label">Eo luồng Sài Gòn</span>
        </div>
        <div class="step-connector"></div>
        <div class="step-node">
          <span class="step-bullet">4</span>
          <span class="step-label">Cập Cát Lái B5</span>
        </div>
      </div>
    </div>

    <!-- Card chi tiết tàu đang chọn (Vessel Telemetry Inspector) -->
    <aside v-if="selectedVessel" class="vessel-inspector-card">
      <div class="inspector-header">
        <div>
          <span class="inspector-sub">Chi tiết phương tiện</span>
          <h3 class="inspector-title">{{ selectedVessel.name }}</h3>
        </div>
        <AppBadge :variant="selectedVessel.status === 'underway' ? 'success' : selectedVessel.status === 'warning' ? 'warning' : 'neutral'">
          {{ selectedVessel.statusLabel }}
        </AppBadge>
      </div>

      <!-- Radar Mini Visual Sweep -->
      <div class="mini-radar-widget">
        <div class="mini-radar-sweep"></div>
        <div class="mini-radar-blip"></div>
        <span class="mini-radar-caption font-mono">AIS RADAR TRACK · TCPA: 4m18s</span>
      </div>

      <div class="inspector-specs-grid">
        <div class="spec-item">
          <span class="spec-label">Số IMO</span>
          <span class="spec-val font-mono">{{ selectedVessel.imo }}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Quốc tịch</span>
          <span class="spec-val">{{ selectedVessel.flag }}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Vận tốc</span>
          <span class="spec-val text-primary">{{ selectedVessel.speed }}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Hướng đi</span>
          <span class="spec-val">{{ selectedVessel.course }}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Khoảng cách CPA</span>
          <span class="spec-val font-mono" style="color: var(--danger);">0.28 NM (Khẩn)</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Dự kiến đến</span>
          <span class="spec-val">{{ selectedVessel.eta }}</span>
        </div>
      </div>

      <div class="inspector-actions">
        <AppButton variant="secondary" size="sm" @click="alertLog">Nhật ký</AppButton>
        <AppButton variant="primary" size="sm" @click="alertVhf">📻 Gọi VHF Kênh 16</AppButton>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.maritime-map-view {
  position: relative;
  width: 100%;
  height: 100%;
  background-color: #060b14;
  overflow: hidden;
}

/* Radar Canvas Simulation */
.radar-map-canvas {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(14, 165, 233, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(14, 165, 233, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}

.radar-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1px dashed rgba(14, 165, 233, 0.15);
  pointer-events: none;
}
.circle-1 { width: 300px; height: 300px; }
.circle-2 { width: 600px; height: 600px; }
.circle-3 { width: 900px; height: 900px; }

.radar-axis-x {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(14, 165, 233, 0.1);
}
.radar-axis-y {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  background: rgba(14, 165, 233, 0.1);
}

/* Fairway Channel */
.fairway-line {
  position: absolute;
  top: 15%;
  left: 30%;
  width: 500px;
  height: 400px;
  border-left: 2px dashed rgba(16, 185, 129, 0.3);
  border-right: 2px dashed rgba(16, 185, 129, 0.3);
  transform: rotate(25deg);
  pointer-events: none;
}

/* Storm Zone */
.storm-zone {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
}
.storm-pulse {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(239, 68, 68, 0.25) 0%, rgba(239, 68, 68, 0) 70%);
  animation: pulse-storm 2s infinite ease-out;
}
@keyframes pulse-storm {
  0% { transform: scale(0.8); opacity: 0.8; }
  100% { transform: scale(1.3); opacity: 0; }
}
.storm-label {
  font-size: 0.6875rem;
  font-weight: 700;
  color: #ef4444;
  background-color: rgba(15, 23, 42, 0.85);
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid rgba(239, 68, 68, 0.4);
}

/* Buoys */
.buoy {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.75rem;
  pointer-events: none;
}
.buoy-label {
  font-size: var(--text-badge);
  color: #94a3b8;
  background: rgba(15, 23, 42, 0.7);
  padding: 1px 4px;
  border-radius: 2px;
}

/* Vessel Markers */
.vessel-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.15s ease;
  z-index: 20;
}
.vessel-marker:hover {
  transform: translate(-50%, -50%) scale(1.15);
  z-index: 50;
}
.vessel-marker.selected {
  transform: translate(-50%, -50%) scale(1.2);
  z-index: 60;
}
.vessel-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #0f172a;
  border: 2px solid #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  box-shadow: 0 0 12px rgba(2, 132, 199, 0.4);
}
.vessel-marker.underway .vessel-icon { border-color: #10b981; box-shadow: 0 0 10px rgba(16, 185, 129, 0.5); }
.vessel-marker.warning .vessel-icon { border-color: #f59e0b; box-shadow: 0 0 10px rgba(245, 158, 11, 0.5); }
.vessel-marker.berthed .vessel-icon { border-color: #64748b; box-shadow: none; }

.vessel-tag {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 0.25rem;
  background-color: rgba(15, 23, 42, 0.85);
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid #334155;
  white-space: nowrap;
}
.vessel-tag-name {
  font-size: 0.6875rem;
  font-weight: 700;
  color: #f8fafc;
}
.vessel-tag-speed {
  font-size: var(--text-badge);
  color: #38bdf8;
}

/* Floating Controls */
.map-floating-panel {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  background-color: color-mix(in srgb, var(--surface) 92%, transparent);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 12px);
  padding: 1rem;
  width: 220px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
  z-index: 40;
}
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}
.portal-mode-strip {
  padding-bottom: 0.75rem;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.portal-mode-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.portal-mode-sub {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--muted);
  line-height: 1.35;
}
.portal-switch-link {
  align-self: flex-start;
  background: transparent;
  border: none;
  padding: 0;
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--primary-text, var(--primary));
  cursor: pointer;
}
.portal-switch-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.panel-title {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--foreground);
}
.panel-toggles {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.toggle-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: var(--muted);
  cursor: pointer;
}

/* Vessel Inspector Card */
.vessel-inspector-card {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  width: 320px;
  background-color: color-mix(in srgb, var(--surface) 94%, transparent);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 12px);
  padding: 1.25rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4);
  z-index: 40;
}
.inspector-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border);
}
.inspector-sub {
  font-size: 0.6875rem;
  color: var(--muted);
  text-transform: uppercase;
  font-weight: 600;
}
.inspector-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--foreground);
  margin-top: 0.125rem;
}
.inspector-specs-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}
.spec-item {
  display: flex;
  flex-direction: column;
}
.spec-label {
  font-size: 0.6875rem;
  color: var(--muted);
}
.spec-val {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--foreground);
  margin-top: 0.125rem;
}
.font-mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}
.text-primary {
  color: var(--primary-text, var(--primary));
}
.inspector-actions {
  display: flex;
  gap: 0.5rem;
}

/* Route Stepper Banner ở đỉnh Hải đồ */
.route-stepper-banner {
  position: absolute;
  top: 1.25rem;
  left: calc(1.25rem + 220px + 1rem);
  right: calc(1.25rem + 320px + 1rem);
  z-index: 20;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 0.65rem 1rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  min-width: 0;
  overflow-x: auto;
}

.stepper-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  gap: 1rem;
}

.stepper-title-left {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stepper-tag {
  font-family: var(--font-mono);
  font-size: var(--text-badge);
  font-weight: 700;
  color: var(--primary);
  background: var(--primary-light);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  letter-spacing: 0.05em;
}

.stepper-vessel-name {
  font-weight: 700;
  font-size: 0.8125rem;
  color: var(--foreground);
}

.stepper-coords {
  font-size: 0.6875rem;
  color: var(--muted);
}

.stepper-steps-track {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.step-node {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.step-bullet {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--surface);
  border: 1.5px solid var(--border-strong);
  color: var(--muted);
  font-size: 0.6875rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
}

.step-node.completed .step-bullet {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.step-node.active .step-bullet {
  background: var(--surface);
  border-color: var(--primary);
  color: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);
}

.step-label {
  font-size: 0.6875rem;
  color: var(--muted);
  white-space: nowrap;
}

.step-node.active .step-label {
  color: var(--foreground);
  font-weight: 700;
}

.step-connector {
  flex: 1;
  height: 2px;
  background: var(--border);
  margin: 0 0.4rem;
}

.step-connector.completed {
  background: var(--primary);
}

.step-connector.active {
  background: linear-gradient(90deg, var(--primary) 0%, var(--border) 100%);
}

/* Radar Mini Widget inside Inspector */
.mini-radar-widget {
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: var(--radius-md);
  height: 72px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.mini-radar-sweep {
  position: absolute;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 1px dashed rgba(56, 189, 248, 0.4);
}

.mini-radar-blip {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 8px #38bdf8;
  position: absolute;
}

.mini-radar-caption {
  position: absolute;
  bottom: 4px;
  left: 8px;
  font-size: var(--text-badge);
  color: #38bdf8;
  letter-spacing: 0.05em;
}

@media (max-width: 1419px) {
  .route-stepper-banner {
    top: auto;
    bottom: 1rem;
    left: 1.25rem;
    right: 1.25rem;
  }
}

@media (max-width: 860px) {
  .route-stepper-banner {
    display: none;
  }
}
</style>

