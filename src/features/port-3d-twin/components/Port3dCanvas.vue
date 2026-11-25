<!-- src/features/port-3d-twin/components/Port3dCanvas.vue -->
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { CAMERA_VIEWS } from '../constants/port3d.constant'
import { AppBadge, AppButton, AppEmptyState } from '@/components/ui'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  isReady: { type: Boolean, default: false },
  webglError: { type: String, default: '' },
  activeView: { type: String, default: 'overview' },
  lightingMode: { type: String, default: 'dusk' },
  renderMode: { type: String, default: 'pbr' },
  isPlaying: { type: Boolean, default: true },
  selectedItem: { type: Object, default: null },
  currentPhase: { type: Object, default: null },
  cycle: { type: Number, default: 0 }
})

const emit = defineEmits(['mount-canvas', 'unmount-canvas', 'select-view', 'reset'])
const { currentLocale, t } = useI18n()
const canvasRef = ref(null)

const viewsList = Object.values(CAMERA_VIEWS)

onMounted(() => {
  if (canvasRef.value) {
    emit('mount-canvas', canvasRef.value)
  }
})

onUnmounted(() => {
  emit('unmount-canvas')
})

const phaseText = () => {
  if (!props.currentPhase) return ''
  return currentLocale.value === 'en' ? props.currentPhase.labelEn : props.currentPhase.labelVi
}
</script>

<template>
  <div class="port3d-stage" :aria-busy="!isReady && !webglError">
    <canvas
      ref="canvasRef"
      class="port3d-webgl-canvas"
      :aria-label="t('port3d.canvasAria')"
    ></canvas>

    <!-- Loading Overlay -->
    <div v-if="!isReady && !webglError" class="stage-overlay-state">
      <div class="loading-pill">
        <span class="pulse-dot" aria-hidden="true"></span>
        <span>{{ t('port3d.loading') }}</span>
      </div>
    </div>

    <!-- WebGL Fallback Error State -->
    <div v-if="webglError" class="stage-overlay-state is-error">
      <AppEmptyState
        icon="⚠️"
        :title="t('port3d.errorTitle')"
        :description="webglError"
        :action-label="t('port3d.actions.reset')"
        @action="emit('reset')"
      />
    </div>

    <!-- Top-left Compact Title & Live Phase Pill -->
    <div class="hud-top-strip">
      <div class="hud-title-card">
        <div class="hud-kicker-row">
          <span class="kicker-num">03D</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-label">{{ t('port3d.kicker') }}</span>
          <AppBadge :variant="isPlaying ? 'success' : 'neutral'" dot>
            {{ isPlaying ? t('port3d.status.running') : t('port3d.status.paused') }}
          </AppBadge>
        </div>
        <h2 class="hud-title">{{ t('port3d.title') }}</h2>
        <p class="hud-phase-line">
          <span class="phase-pct">{{ Math.round(cycle * 100) }}%</span>
          <span class="phase-sep">·</span>
          <span>{{ phaseText() }}</span>
        </p>
      </div>

      <div class="hud-top-right">
        <AppButton variant="outline" size="sm" @click="emit('reset')">
          ↺ {{ t('port3d.actions.resetView') }}
        </AppButton>
      </div>
    </div>

    <!-- Bottom Camera Preset Dock -->
    <div class="hud-bottom-dock">
      <div class="camera-views-bar" role="group" :aria-label="t('port3d.viewsAria')">
        <button
          v-for="v in viewsList"
          :key="v.id"
          type="button"
          :class="['view-pill-btn', { active: activeView === v.id }]"
          @click="emit('select-view', v.id)"
        >
          {{ t(v.labelKey) }}
        </button>
      </div>

      <p class="interaction-hint">
        {{ t('port3d.hint') }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.port3d-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 480px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--border);
  background-color: var(--surface);
  box-shadow: var(--card-shadow);
}

.port3d-webgl-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: grab;
  outline: none;
}

.port3d-webgl-canvas:active {
  cursor: grabbing;
}

.stage-overlay-state {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--background) 80%, transparent);
  z-index: 20;
}

.loading-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.65rem 1.15rem;
  border-radius: 9999px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  font-size: var(--text-body-sm);
  font-weight: 600;
  color: var(--foreground);
  box-shadow: var(--elevation-popover);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  animation: pulse-dot 1.2s infinite ease-in-out;
}

@keyframes pulse-dot {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.4); opacity: 0.45; }
}

.hud-top-strip {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  right: 0.85rem;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  pointer-events: none;
  z-index: 10;
}

.hud-title-card {
  pointer-events: auto;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 0.75rem 1rem;
  box-shadow: var(--elevation-popover);
  max-width: 460px;
}

.hud-kicker-row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: var(--text-kicker);
  font-weight: 700;
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--primary);
  margin-bottom: 0.3rem;
  flex-wrap: wrap;
}

.kicker-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

.kicker-sep {
  color: var(--border-strong);
}

.hud-title {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: 700;
  line-height: var(--leading-normal);
  color: var(--foreground);
}

.hud-phase-line {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: var(--text-caption);
  color: var(--muted);
  margin-top: 0.2rem;
}

.phase-pct {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  color: var(--primary);
}

.phase-sep {
  color: var(--border-strong);
}

.hud-top-right {
  pointer-events: auto;
}

.hud-bottom-dock {
  position: absolute;
  bottom: 0.85rem;
  left: 0.85rem;
  right: 0.85rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  pointer-events: none;
  z-index: 10;
}

.camera-views-bar {
  pointer-events: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.3rem;
  border-radius: var(--radius-lg);
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  box-shadow: var(--elevation-popover);
}

.view-pill-btn {
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: var(--text-caption);
  font-weight: 600;
  padding: 0.4rem 0.72rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.view-pill-btn:hover {
  background: var(--item-hover);
  color: var(--foreground);
}

.view-pill-btn.active {
  background: var(--primary);
  color: var(--primary-foreground);
}

.view-pill-btn:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

.interaction-hint {
  pointer-events: none;
  padding: 0.22rem 0.7rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--surface) 78%, transparent);
  border: 1px solid var(--border);
  font-size: var(--text-badge);
  font-weight: 500;
  color: var(--muted);
  letter-spacing: 0.01em;
}
</style>

