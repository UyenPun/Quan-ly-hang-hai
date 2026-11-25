<!-- src/views/Port3dTwinView.vue -->
<script setup>
import { usePort3dTwin } from '@/features/port-3d-twin/composables/usePort3dTwin'
import Port3dCanvas from '@/features/port-3d-twin/components/Port3dCanvas.vue'
import Port3dControlsPanel from '@/features/port-3d-twin/components/Port3dControlsPanel.vue'
import Port3dInspectorCard from '@/features/port-3d-twin/components/Port3dInspectorCard.vue'

const {
  isReady,
  webglError,
  lightingMode,
  renderMode,
  activeView,
  isPlaying,
  cycle,
  speed,
  swellEnabled,
  selectedId,
  selectedItem,
  inspectables,
  liveCraneState,
  currentPhase,
  initEngine,
  destroyEngine,
  setLightingMode,
  setRenderMode,
  setView,
  togglePlay,
  scrubCycle,
  setSpeed,
  toggleSwell,
  selectEntity,
  focusEntity,
  clearSelection,
  resetScene
} = usePort3dTwin()
</script>

<template>
  <section class="port3d-workspace" aria-label="SeaPulse 3D Port Digital Twin">
    <div class="port3d-canvas-col">
      <Port3dCanvas
        :is-ready="isReady"
        :webgl-error="webglError"
        :active-view="activeView"
        :lighting-mode="lightingMode"
        :render-mode="renderMode"
        :is-playing="isPlaying"
        :selected-item="selectedItem"
        :current-phase="currentPhase"
        :cycle="cycle"
        @mount-canvas="initEngine"
        @unmount-canvas="destroyEngine"
        @select-view="setView"
        @reset="resetScene"
      />
    </div>

    <aside class="port3d-sidebar-col">
      <Port3dControlsPanel
        :lighting-mode="lightingMode"
        :render-mode="renderMode"
        :is-playing="isPlaying"
        :cycle="cycle"
        :speed="speed"
        :swell-enabled="swellEnabled"
        :crane-state="liveCraneState"
        @update:lighting-mode="setLightingMode"
        @update:render-mode="setRenderMode"
        @toggle-play="togglePlay"
        @scrub-cycle="scrubCycle"
        @update:speed="setSpeed"
        @toggle-swell="toggleSwell"
        @reset="resetScene"
      />

      <Port3dInspectorCard
        :selected-item="selectedItem"
        :inspectables="inspectables"
        :selected-id="selectedId"
        :crane-state="liveCraneState"
        @focus-entity="focusEntity"
        @select-entity="selectEntity"
        @clear-selection="clearSelection"
      />
    </aside>
  </section>
</template>

<style scoped>
.port3d-workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 1rem;
  padding: 1rem;
  width: 100%;
  flex: 1;
  min-height: 0;
  background-color: var(--background);
}

.port3d-canvas-col {
  min-width: 0;
  min-height: 540px;
  height: 100%;
}

.port3d-sidebar-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-y: auto;
  padding-right: 0.15rem;
}

@media (max-width: 1120px) {
  .port3d-workspace {
    grid-template-columns: 1fr;
    height: auto;
  }

  .port3d-canvas-col {
    height: 62vh;
    min-height: 440px;
  }
}
</style>

