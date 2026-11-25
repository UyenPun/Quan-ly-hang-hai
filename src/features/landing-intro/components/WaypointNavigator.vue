<script setup>
import { ref } from 'vue'

const props = defineProps({
  activeId: {
    type: String,
    default: 'capabilities'
  }
})

const emit = defineEmits(['navigate'])

// Danh sách các Waypoint đầy đủ cho toàn bộ Hải trình VTS PUN Project
const waypoints = [
  {
    id: 'hero',
    code: 'WP-01',
    telemetry: '0.0 NM',
    title: 'Tổng quan luồng AIS',
    sub: 'Đài chỉ huy Vũng Tàu'
  },
  {
    id: 'challenges',
    code: 'WP-02',
    telemetry: '1.8 NM',
    title: 'Thách thức & Giải pháp',
    sub: 'Tối ưu luồng & logistics'
  },
  {
    id: 'capabilities',
    code: 'WP-03',
    telemetry: '3.6 NM',
    title: 'Năng lực quỹ đạo Orbit',
    sub: 'Phao số 0 luồng Vũng Tàu'
  },
  {
    id: 'features',
    code: 'WP-04',
    telemetry: '5.4 NM',
    title: 'Công cụ điều phối VTS',
    sub: 'Trạm hoa tiêu Thị Vải'
  },
  {
    id: 'metrics',
    code: 'WP-05',
    telemetry: '7.2 NM',
    title: 'Hiệu quả & Số liệu',
    sub: 'Bằng chứng thực tế 450+ DN'
  },
  {
    id: 'standards',
    code: 'WP-06',
    telemetry: '9.0 NM',
    title: 'Chuẩn quốc tế IHO/IEC',
    sub: 'Hải đồ điện tử ECDIS'
  },
  {
    id: 'testimonials',
    code: 'WP-07',
    telemetry: '10.8 NM',
    title: 'Đánh giá từ đối tác',
    sub: 'Hoa tiêu & Lãnh đạo cảng'
  },
  {
    id: 'faq',
    code: 'WP-08',
    telemetry: '12.2 NM',
    title: 'Câu hỏi thường gặp',
    sub: 'Giải đáp tích hợp hệ thống'
  },
  {
    id: 'cta',
    code: 'WP-09',
    telemetry: 'Cập cảng',
    title: 'Khởi động ca trực VTS',
    sub: 'Cập cầu cảng an toàn'
  }
]

const justClickedId = ref(null)

const handleWaypointClick = (id) => {
  justClickedId.value = id
  emit('navigate', id)
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
  setTimeout(() => {
    justClickedId.value = null
  }, 1500)
}

const getIndex = (id) => waypoints.findIndex((w) => w.id === id)
</script>

<template>
  <nav class="waypoint-rail-opt2" aria-label="Hải trình trạm hoa tiêu AIS">
    <!-- Đường đứt đoạn nối các phao hoa tiêu (Nautical track line) -->
    <div class="nautical-track-line" aria-hidden="true"></div>

    <div
      v-for="(wp, index) in waypoints"
      :key="wp.id"
      :class="[
        'waypoint-node',
        {
          active: activeId === wp.id,
          passed: getIndex(activeId) > index,
          'just-clicked': justClickedId === wp.id
        }
      ]"
      @click="handleWaypointClick(wp.id)"
    >
      <!-- Phao luồng (Buoy Dot) phát tín hiệu Sonar Radar -->
      <div class="buoy-dot" aria-hidden="true">
        <div class="buoy-sonar-ring"></div>
        <div class="buoy-dot-inner"></div>
      </div>

      <!-- Header mã trạm & cự ly hải lý -->
      <div class="waypoint-header">
        <span class="waypoint-code">{{ wp.code }}</span>
        <span class="waypoint-telemetry">{{ wp.telemetry }}</span>
      </div>

      <!-- Tên trạm hải trình -->
      <span class="waypoint-title">{{ wp.title }}</span>
    </div>
  </nav>
</template>

<style scoped>
/* ========================================================
   PHƯƠNG ÁN 2: NAUTICAL WAYPOINT STEPPER (PHAO LUỒNG HẢI TRÌNH)
   Tuân thủ nghiêm ngặt chuẩn evondevKit & tokens.css
   ======================================================== */
.waypoint-rail-opt2 {
  position: relative;
  padding-left: 28px;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  user-select: none;
}

/* Đường hải trình đứt đoạn kết nối các phao hoa tiêu */
.nautical-track-line {
  position: absolute;
  top: 14px;
  bottom: 24px;
  left: 9px;
  width: 2px;
  background: repeating-linear-gradient(
    to bottom,
    color-mix(in srgb, var(--primary) 70%, transparent),
    color-mix(in srgb, var(--primary) 70%, transparent) 6px,
    transparent 6px,
    transparent 12px
  );
  z-index: 1;
}

/* Node Waypoint */
.waypoint-node {
  position: relative;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  padding: 3px 6px;
  border-radius: var(--radius-sm, 6px);
  transition: all 0.2s ease;
}

.waypoint-node:hover {
  background: color-mix(in srgb, var(--foreground) 4%, transparent);
}

/* Biểu tượng phao luồng (Buoy dot) */
.buoy-dot {
  position: absolute;
  left: -28px;
  top: 5px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--surface);
  border: 2px solid var(--border-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  z-index: 2;
}

/* Vòng quét sóng radar phát xung (Sonar radar ping) */
.buoy-sonar-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 2px solid var(--primary);
  opacity: 0;
  pointer-events: none;
}

.waypoint-node.active .buoy-sonar-ring,
.waypoint-node.just-clicked .buoy-sonar-ring {
  animation: sonar-radar-ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes sonar-radar-ping {
  0% { transform: scale(0.6); opacity: 0.9; }
  75% { transform: scale(2.4); opacity: 0; }
  100% { transform: scale(2.6); opacity: 0; }
}

.buoy-dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--muted);
  transition: all 0.2s ease;
}

.waypoint-header {
  display: flex;
  align-items: center;
  gap: 6px;
}

.waypoint-code {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: color-mix(in srgb, var(--foreground) 72%, var(--surface));
  letter-spacing: var(--tracking-wide);
  transition: color 0.2s ease;
}

.waypoint-telemetry {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xs);
  background: color-mix(in srgb, var(--foreground) 6%, transparent);
  padding: 1px 5px;
  border-radius: 4px;
  color: color-mix(in srgb, var(--foreground) 72%, var(--surface));
  border: 1px solid var(--border);
  transition: all 0.2s ease;
}

.waypoint-title {
  font-family: var(--font-sans);
  font-size: var(--text-caption);
  font-weight: var(--font-medium);
  color: var(--muted);
  margin-top: 2px;
  line-height: 1.25;
  transition: color 0.2s ease, font-weight 0.2s ease;
}

/* Trạng thái ACTIVE (Trạm hiện tại) */
.waypoint-node.active .buoy-dot {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary) 20%, transparent);
  transform: scale(1.15);
}

.waypoint-node.active .buoy-dot-inner {
  background: var(--primary);
}

.waypoint-node.active .waypoint-code {
  color: var(--primary-text, var(--primary));
  font-weight: var(--font-bold);
}

.waypoint-node.active .waypoint-telemetry {
  background: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary-text, var(--primary));
  border-color: color-mix(in srgb, var(--primary) 30%, transparent);
  font-weight: 700;
}

.waypoint-node.active .waypoint-title {
  color: var(--foreground);
  font-weight: 700;
}

/* Trạng thái PASSED (Đã đi qua trên hải trình) */
.waypoint-node.passed .buoy-dot {
  border-color: #10b981;
}

.waypoint-node.passed .buoy-dot-inner {
  background: #10b981;
}

.waypoint-node.passed .waypoint-code {
  color: #059669;
}
</style>
