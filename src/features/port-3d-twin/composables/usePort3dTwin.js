// src/features/port-3d-twin/composables/usePort3dTwin.js
// Manages 3D Digital Twin runtime state, camera views, lighting/render modes, and kinematic telemetry.

import { ref, computed } from 'vue'
import { createPort3dEngine } from '../three/sceneEngine'
import { port3dService, solveCraneAndAgvState } from '../services/port3d.service'
import { CRANE_PHASES } from '../constants/port3d.constant'

export function usePort3dTwin() {
  const isReady = ref(false)
  const webglError = ref('')
  const lightingMode = ref('dusk')
  const renderMode = ref('pbr')
  const activeView = ref('overview')
  const isPlaying = ref(
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true
  )
  const cycle = ref(0.22)
  const speed = ref(1.0)
  const swellEnabled = ref(true)
  const selectedId = ref(null)
  const liveCraneState = ref(solveCraneAndAgvState(0.22))

  let engine = null

  const inspectables = computed(() => port3dService.getAllInspectables())

  const selectedItem = computed(() => {
    if (!selectedId.value) return null
    return port3dService.getInspectableItem(selectedId.value)
  })

  const currentPhase = computed(() => {
    return liveCraneState.value?.phase || CRANE_PHASES[0]
  })

  function initEngine(canvasEl) {
    if (!canvasEl) return
    destroyEngine()
    isReady.value = false
    webglError.value = ''

    engine = createPort3dEngine(canvasEl, {
      onReady: () => {
        isReady.value = true
      },
      onError: (msg) => {
        webglError.value = msg
      },
      onSelect: (id) => {
        selectedId.value = id
      },
      onStateTick: (solved) => {
        cycle.value = solved.cycle
        liveCraneState.value = solved
      }
    })
  }

  function destroyEngine() {
    if (engine) {
      engine.dispose()
      engine = null
    }
  }

  function setLightingMode(modeId) {
    lightingMode.value = modeId
    engine?.setLightingMode(modeId)
  }

  function setRenderMode(modeId) {
    renderMode.value = modeId
    engine?.setRenderMode(modeId)
  }

  function setView(viewId) {
    activeView.value = viewId
    engine?.setView(viewId)
  }

  function togglePlay() {
    isPlaying.value = !isPlaying.value
    engine?.setPlaying(isPlaying.value)
  }

  function scrubCycle(nextCycle) {
    const val = Math.max(0, Math.min(0.9999, Number(nextCycle)))
    cycle.value = val
    engine?.setCycle(val)
  }

  function setSpeed(nextSpeed) {
    speed.value = Number(nextSpeed)
    engine?.setSpeed(speed.value)
  }

  function toggleSwell() {
    swellEnabled.value = !swellEnabled.value
    engine?.setSwell(swellEnabled.value)
  }

  function selectEntity(id) {
    selectedId.value = id
    engine?.selectObject(id)
  }

  function focusEntity(id) {
    selectedId.value = id
    const item = port3dService.getInspectableItem(id)
    if (item?.cameraView) activeView.value = item.cameraView
    engine?.focusObject(id)
  }

  function clearSelection() {
    selectedId.value = null
    engine?.selectObject(null)
  }

  function resetScene() {
    lightingMode.value = 'dusk'
    renderMode.value = 'pbr'
    activeView.value = 'overview'
    cycle.value = 0.22
    speed.value = 1.0
    swellEnabled.value = true
    selectedId.value = null
    engine?.resetAll()
  }

  return {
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
  }
}

