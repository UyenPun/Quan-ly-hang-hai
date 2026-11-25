// src/features/port-3d-twin/three/sceneEngine.js
// Orchestrates Three.js WebGLRenderer, demand-driven render loop, raycasting selection,
// lighting/render modes, and authoritative crane/AGV kinematics.

import * as THREE from 'three'
import { CAMERA_LIMITS, CAMERA_VIEWS } from '../constants/port3d.constant.js'
import { solveCraneAndAgvState } from '../services/port3d.service.js'
import { createPortTextures } from './textures.js'
import { createCameraRig, createLightingRig } from './rigs.js'
import { createOceanSurface } from './waterBuilder.js'
import { createContainerVessel } from './vesselBuilder.js'
import { createPortAndCrane } from './portCraneBuilder.js'

export function createPort3dEngine(canvas, callbacks = {}) {
  const { onReady, onError, onSelect, onStateTick } = callbacks

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  } catch (err) {
    onError?.(err?.message || 'WebGL is unavailable on this browser.')
    return null
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.94
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(CAMERA_LIMITS.fovDeg, 1, 0.5, 420)

  const textures = createPortTextures()
  const lightingRig = createLightingRig(scene, renderer)
  const ocean = createOceanSurface(textures)
  const vessel = createContainerVessel({ textures, lightingRig })
  const portAndCrane = createPortAndCrane({ textures, lightingRig })

  scene.add(ocean.group)
  scene.add(vessel.group)
  scene.add(portAndCrane.group)

  // Subtle selection indicator ring projected horizontally under/around inspected objects
  const ringGeo = new THREE.RingGeometry(4.2, 4.75, 48)
  ringGeo.rotateX(-Math.PI / 2)
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  })
  const selectionRing = new THREE.Mesh(ringGeo, ringMat)
  selectionRing.visible = false
  scene.add(selectionRing)

  const state = {
    lightingMode: 'dusk',
    renderMode: 'pbr',
    isPlaying: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    cycle: 0.22,
    speed: 1.0,
    swellEnabled: true,
    selectedId: null,
    readyMarked: false
  }

  // Demand-driven render loop (adapted from 3dviz-pro-max scaffold)
  let pendingRaf = null
  let prevTimestamp = null
  let lastRender = null
  let active = true
  let drawing = false
  let dirty = false
  let ringPulse = 0

  const invalidate = () => {
    dirty = true
    if (active && !drawing && pendingRaf === null) {
      pendingRaf = requestAnimationFrame(frame)
    }
  }

  const cameraRig = createCameraRig({
    camera,
    canvas,
    limits: CAMERA_LIMITS,
    views: CAMERA_VIEWS,
    invalidate
  })

  function syncKinematics() {
    const solved = solveCraneAndAgvState(state.cycle)
    portAndCrane.applyKinematicState(solved)
    updateSelectionRing(solved)
    onStateTick?.(solved)
  }

  function updateSelectionRing(solved) {
    if (!state.selectedId) {
      selectionRing.visible = false
      return
    }
    selectionRing.visible = true
    if (state.selectedId === 'vessel') {
      selectionRing.position.set(-2, 0.25, 1.6)
      selectionRing.scale.set(7.6, 1, 2.2)
    } else if (state.selectedId === 'crane') {
      selectionRing.position.set(4, 3.26, -15)
      selectionRing.scale.set(1.9, 1, 2.1)
    } else if (state.selectedId === 'container') {
      const [cx, cy, cz] = solved.containerPos
      selectionRing.position.set(cx, cy + 0.08, cz)
      selectionRing.scale.set(0.95, 1, 0.55)
    } else if (state.selectedId === 'agv') {
      selectionRing.position.set(solved.agvX, 3.26, -15)
      selectionRing.scale.set(1.15, 1, 0.65)
    } else if (state.selectedId === 'vts') {
      selectionRing.position.set(-52, 3.65, 22)
      selectionRing.scale.set(1.5, 1, 1.5)
    } else if (state.selectedId === 'buoys') {
      selectionRing.position.set(38, 0.25, 25)
      selectionRing.scale.set(0.65, 1, 0.65)
    } else {
      selectionRing.position.set(0, 3.26, -15)
      selectionRing.scale.set(3.2, 1, 2.2)
    }
  }

  function frame(timestamp) {
    pendingRaf = null
    if (!active) return

    const step = 1000 / 60
    const elapsed = prevTimestamp === null ? step : timestamp - prevTimestamp
    if (lastRender !== null && timestamp - lastRender < step * 0.9) {
      pendingRaf = requestAnimationFrame(frame)
      return
    }
    prevTimestamp = timestamp
    lastRender = timestamp
    dirty = false
    drawing = true

    let moving = false
    try {
      const dt = Math.min(elapsed / 1000, 0.05)
      const simDt = state.isPlaying ? dt * state.speed : 0

      if (simDt > 0) {
        state.cycle = (state.cycle + simDt / 16.0) % 1.0 // 16 s full STS crane transfer cycle at 1.0x
        moving = true
      }

      syncKinematics()
      const waterMoved = ocean.update(simDt, state.swellEnabled)
      const vesselMoved = vessel.update(simDt, state.swellEnabled)
      const portMoved = portAndCrane.update(simDt, state.swellEnabled, state.lightingMode)
      const camMoved = cameraRig.update(dt)

      if (selectionRing.visible) {
        ringPulse += dt * 3.0
        ringMat.opacity = 0.48 + Math.sin(ringPulse) * 0.28
        if (state.isPlaying) moving = true
      }

      renderer.render(scene, camera)

      if (!state.readyMarked) {
        state.readyMarked = true
        window.__sceneReady = true
        onReady?.()
      }

      moving = moving || waterMoved || vesselMoved || portMoved || camMoved
    } finally {
      drawing = false
    }

    if (active && (moving || dirty)) {
      pendingRaf = requestAnimationFrame(frame)
    } else {
      prevTimestamp = null
    }
  }

  // Raycast click selection (ignores orbit camera drags >= 5px)
  const raycaster = new THREE.Raycaster()
  const pointerDown = { x: 0, y: 0 }

  const onPointerDown = (e) => {
    pointerDown.x = e.clientX
    pointerDown.y = e.clientY
  }

  const onPointerUp = (e) => {
    const dist = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y)
    if (dist > 5) return
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    )
    raycaster.setFromCamera(ndc, camera)
    const hits = raycaster.intersectObjects([vessel.group, portAndCrane.group], true)
    const hit = hits.find((h) => h.object?.userData?.inspectId)
    if (hit) {
      const id = hit.object.userData.inspectId
      state.selectedId = id
      onSelect?.(id)
      invalidate()
    } else if (state.selectedId) {
      state.selectedId = null
      onSelect?.(null)
      invalidate()
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointerup', onPointerUp)

  // ResizeObserver keeps WebGL framebuffer matched cleanly to container dimensions
  const parentEl = canvas.parentElement
  const resize = () => {
    if (!parentEl) return
    const { width, height } = parentEl.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    invalidate()
  }
  const resizeObserver = new ResizeObserver(resize)
  if (parentEl) resizeObserver.observe(parentEl)

  const onVisibilityChange = () => {
    active = !document.hidden
    if (active) invalidate()
    else if (pendingRaf !== null) {
      cancelAnimationFrame(pendingRaf)
      pendingRaf = null
      prevTimestamp = null
      lastRender = null
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  // Initialize home view & initial render
  resize()
  cameraRig.reset(true)
  lightingRig.applyMode(state.lightingMode)
  ocean.setLightingMode(state.lightingMode)
  syncKinematics()
  invalidate()

  // Expose viewer contract aligned with 3dviz-pro-max conventions
  window.__viewer = {
    views: Object.keys(CAMERA_VIEWS),
    setView: (name) => cameraRig.setView(name, false)
  }

  return {
    setLightingMode(modeId) {
      state.lightingMode = modeId
      lightingRig.applyMode(modeId)
      ocean.setLightingMode(modeId)
      portAndCrane.update(0.001, state.swellEnabled, modeId)
      invalidate()
    },
    setRenderMode(modeId) {
      state.renderMode = modeId
      vessel.setRenderMode(modeId)
      portAndCrane.setRenderMode(modeId)
      ocean.setWireframe(modeId === 'wireframe')
      invalidate()
    },
    setPlaying(playing) {
      state.isPlaying = Boolean(playing)
      invalidate()
    },
    setCycle(u) {
      state.cycle = Math.max(0, Math.min(0.9999, Number(u) || 0))
      syncKinematics()
      invalidate()
    },
    setSpeed(speed) {
      state.speed = Number(speed) || 1.0
      invalidate()
    },
    setSwell(enabled) {
      state.swellEnabled = Boolean(enabled)
      if (!state.swellEnabled) {
        vessel.update(0.001, false)
        portAndCrane.update(0.001, false, state.lightingMode)
      }
      invalidate()
    },
    setView(viewId) {
      cameraRig.setView(viewId, false)
    },
    selectObject(id) {
      state.selectedId = id
      syncKinematics()
      invalidate()
    },
    focusObject(id) {
      state.selectedId = id
      const solved = solveCraneAndAgvState(state.cycle)
      if (id === 'container') {
        const [x, y, z] = solved.containerPos
        cameraRig.focus([x, y + 1.2, z], 15, [0.7, 0.45, 0.75])
      } else if (id === 'agv') {
        cameraRig.focus([solved.agvX, 4.2, -15.0], 15, [-0.6, 0.42, -0.75])
      } else if (id === 'buoys') {
        cameraRig.focus([38, 1.4, 25], 13, [0.55, 0.35, 0.75])
      } else {
        const view = CAMERA_VIEWS[id] || CAMERA_VIEWS.overview
        cameraRig.setView(view.id, false)
      }
      syncKinematics()
      invalidate()
    },
    resetAll() {
      state.cycle = 0.22
      state.speed = 1.0
      state.swellEnabled = true
      state.lightingMode = 'dusk'
      state.renderMode = 'pbr'
      state.selectedId = null
      lightingRig.applyMode('dusk')
      ocean.setLightingMode('dusk')
      ocean.setWireframe(false)
      vessel.setRenderMode('pbr')
      portAndCrane.setRenderMode('pbr')
      cameraRig.reset(false)
      syncKinematics()
      invalidate()
    },
    dispose() {
      active = false
      if (pendingRaf !== null) cancelAnimationFrame(pendingRaf)
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointerup', onPointerUp)
      cameraRig.dispose()
      ocean.dispose()
      vessel.dispose()
      portAndCrane.dispose()
      lightingRig.dispose()
      textures.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
      delete window.__viewer
      delete window.__sceneReady
    }
  }
}
