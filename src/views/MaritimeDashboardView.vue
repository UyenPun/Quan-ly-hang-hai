<script setup>
import { ref } from 'vue'
import { AppCard, AppBadge, AppButton } from '@/components/ui'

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
          <span class="spec-label">Tọa độ</span>
          <span class="spec-val font-mono">{{ selectedVessel.lat }} {{ selectedVessel.lng }}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Dự kiến đến</span>
          <span class="spec-val">{{ selectedVessel.eta }}</span>
        </div>
      </div>

      <div class="inspector-actions">
        <AppButton variant="secondary" size="sm">Nhật ký hải trình</AppButton>
        <AppButton variant="primary" size="sm">Liên lạc vô tuyến</AppButton>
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
  background-color: rgba(19, 28, 46, 0.92);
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
  background-color: rgba(19, 28, 46, 0.94);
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
  color: #38bdf8;
}
.inspector-actions {
  display: flex;
  gap: 0.5rem;
}
</style>

