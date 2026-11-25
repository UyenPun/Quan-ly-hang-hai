<!-- src/features/port-3d-twin/components/Port3dControlsPanel.vue -->
<script setup>
import { LIGHTING_MODES, RENDER_MODES } from '../constants/port3d.constant'
import { AppCard, AppButton, AppBadge } from '@/components/ui'
import { useI18n } from '@/composables/useI18n'

defineProps({
  lightingMode: { type: String, required: true },
  renderMode: { type: String, required: true },
  isPlaying: { type: Boolean, required: true },
  cycle: { type: Number, required: true },
  speed: { type: Number, required: true },
  swellEnabled: { type: Boolean, required: true },
  craneState: { type: Object, required: true }
})

const emit = defineEmits([
  'update:lightingMode',
  'update:renderMode',
  'toggle-play',
  'scrub-cycle',
  'update:speed',
  'toggle-swell',
  'reset'
])

const { t } = useI18n()
const speedOptions = [0.5, 1.0, 2.0]
</script>

<template>
  <AppCard :title="t('port3d.controls.title')" :subtitle="t('port3d.controls.subtitle')">
    <template #header>
      <AppBadge :variant="craneState?.twistlockLocked ? 'success' : 'warning'" dot>
        {{ craneState?.twistlockLocked ? t('port3d.controls.locked') : t('port3d.controls.unlocked') }}
      </AppBadge>
    </template>

    <div class="controls-stack">
      <!-- 1. Time of Day / Lighting Rig -->
      <div class="control-block">
        <span class="control-label">{{ t('port3d.controls.lightingLabel') }}</span>
        <div class="segmented-grid three-cols" role="group" :aria-label="t('port3d.controls.lightingLabel')">
          <button
            v-for="mode in LIGHTING_MODES"
            :key="mode.id"
            type="button"
            :class="['seg-btn', { active: lightingMode === mode.id }]"
            @click="emit('update:lightingMode', mode.id)"
          >
            <span aria-hidden="true">{{ mode.icon }}</span>
            <span>{{ t(mode.labelKey) }}</span>
          </button>
        </div>
      </div>

      <!-- 2. Inspection Render Mode -->
      <div class="control-block">
        <span class="control-label">{{ t('port3d.controls.renderLabel') }}</span>
        <div class="segmented-grid three-cols" role="group" :aria-label="t('port3d.controls.renderLabel')">
          <button
            v-for="mode in RENDER_MODES"
            :key="mode.id"
            type="button"
            :class="['seg-btn', { active: renderMode === mode.id }]"
            @click="emit('update:renderMode', mode.id)"
          >
            <span aria-hidden="true">{{ mode.icon }}</span>
            <span>{{ t(mode.labelKey) }}</span>
          </button>
        </div>
      </div>

      <!-- 3. Kinematic Cycle Playback & Scrubber -->
      <div class="control-block">
        <div class="label-row">
          <span class="control-label">{{ t('port3d.controls.cycleLabel') }}</span>
          <span class="mono-readout">{{ Math.round(cycle * 100) }}%</span>
        </div>

        <input
          type="range"
          min="0"
          max="0.999"
          step="0.005"
          :value="cycle"
          class="cycle-slider"
          :aria-label="t('port3d.controls.cycleLabel')"
          @input="emit('scrub-cycle', Number($event.target.value))"
        />

        <div class="playback-row">
          <AppButton
            :variant="isPlaying ? 'secondary' : 'primary'"
            size="sm"
            @click="emit('toggle-play')"
          >
            {{ isPlaying ? '⏸ ' + t('port3d.actions.pause') : '▶ ' + t('port3d.actions.play') }}
          </AppButton>

          <div class="speed-group" role="group" :aria-label="t('port3d.controls.speedLabel')">
            <button
              v-for="s in speedOptions"
              :key="s"
              type="button"
              :class="['speed-chip', { active: speed === s }]"
              @click="emit('update:speed', s)"
            >
              {{ s }}×
            </button>
          </div>
        </div>
      </div>

      <!-- 4. Environment & Full Reset -->
      <div class="footer-toggles">
        <button
          type="button"
          :class="['swell-toggle-btn', { active: swellEnabled }]"
          @click="emit('toggle-swell')"
        >
          <span>🌊 {{ t('port3d.controls.swell') }}</span>
          <span class="swell-state">{{ swellEnabled ? 'ON' : 'OFF' }}</span>
        </button>

        <AppButton variant="outline" size="sm" @click="emit('reset')">
          {{ t('port3d.actions.reset') }}
        </AppButton>
      </div>
    </div>
  </AppCard>
</template>

<style scoped>
.controls-stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.control-block {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.control-label {
  font-size: var(--text-caption);
  font-weight: 600;
  color: var(--foreground);
}

.mono-readout {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-caption);
  font-weight: 700;
  color: var(--primary);
}

.segmented-grid {
  display: grid;
  gap: 0.35rem;
  padding: 0.25rem;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.three-cols {
  grid-template-columns: repeat(3, 1fr);
}

.seg-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  padding: 0.45rem 0.25rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: var(--text-badge);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.seg-btn:hover {
  background: var(--surface-hover);
  color: var(--foreground);
}

.seg-btn.active {
  background: var(--surface);
  color: var(--primary);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-segment-thumb);
}

.seg-btn:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 1px;
}

.cycle-slider {
  width: 100%;
  accent-color: var(--primary);
  cursor: pointer;
}

.playback-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.speed-group {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 0.2rem;
}

.speed-chip {
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-badge);
  font-weight: 700;
  padding: 0.28rem 0.48rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.speed-chip.active {
  background: var(--primary);
  color: var(--primary-foreground);
}

.footer-toggles {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border);
}

.swell-toggle-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.7rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-caption);
  font-weight: 600;
  cursor: pointer;
}

.swell-toggle-btn.active {
  background: var(--primary-light);
  border-color: var(--primary);
  color: var(--primary);
}

.swell-state {
  font-family: var(--font-mono);
  font-size: var(--text-badge);
  font-weight: 700;
}
</style>

