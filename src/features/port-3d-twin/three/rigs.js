// src/features/port-3d-twin/three/rigs.js
// Camera orbit/follow rig (0.9s smoothstep tween), procedural sky dome, and 3-mode lighting rig
// adapted from 3dviz-pro-max templates (`camera-orbit-follow.js`, `lighting-sun.js`, `lighting-night-lantern.js`).

import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { LIGHTING_PROFILES } from '../constants/port3d.constant.js'

const TWEEN_SECONDS = 0.9

export function createCameraRig({ camera, canvas, limits, views, invalidate = () => {} }) {
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.enablePan = true
  controls.screenSpacePanning = false
  controls.minDistance = limits.minDist
  controls.maxDistance = limits.maxDist
  controls.minPolarAngle = THREE.MathUtils.degToRad(limits.minPolarDeg)
  controls.maxPolarAngle = THREE.MathUtils.degToRad(limits.maxPolarDeg)

  const home = Object.keys(views)[0]
  let tween = null
  let follow = null

  // Any direct user input yields control immediately to the user
  const cancel = () => {
    tween = null
    follow = null
    invalidate()
  }
  const wake = () => invalidate()
  controls.addEventListener('start', cancel)
  controls.addEventListener('change', wake)
  controls.addEventListener('end', wake)

  function setView(name, instant = false) {
    const view = views[name]
    if (!view) return false
    follow = null
    if (instant) {
      tween = null
      camera.position.set(...view.position)
      controls.target.set(...view.target)
      controls.update()
      invalidate()
      return true
    }
    tween = {
      elapsed: 0,
      from: camera.position.clone(),
      targetFrom: controls.target.clone(),
      to: new THREE.Vector3(...view.position),
      target: new THREE.Vector3(...view.target)
    }
    invalidate()
    return true
  }

  function focus(position, distance = 20, viewDirection = null, followFn = null) {
    follow = followFn
    const target = new THREE.Vector3(...position)
    const dir = viewDirection
      ? new THREE.Vector3(...viewDirection).normalize()
      : camera.position.clone().sub(controls.target).normalize()
    if (dir.lengthSq() < 0.001) dir.set(0.6, 0.4, 0.7).normalize()
    tween = {
      elapsed: 0,
      from: camera.position.clone(),
      targetFrom: controls.target.clone(),
      to: target.clone().addScaledVector(dir, distance),
      target
    }
    invalidate()
  }

  return {
    controls,
    setView,
    focus,
    reset: (instant = false) => setView(home, instant),
    update(dt) {
      if (tween) {
        if (follow) {
          const next = new THREE.Vector3(...follow())
          tween.to.add(next.clone().sub(tween.target))
          tween.target.copy(next)
        }
        tween.elapsed += dt
        const p = Math.min(1, tween.elapsed / TWEEN_SECONDS)
        const ease = p * p * (3 - 2 * p)
        camera.position.lerpVectors(tween.from, tween.to, ease)
        controls.target.lerpVectors(tween.targetFrom, tween.target, ease)
        if (p >= 1) tween = null
      } else if (follow) {
        const target = new THREE.Vector3(...follow())
        camera.position.add(target.clone().sub(controls.target))
        controls.target.copy(target)
      }
      return controls.update() || Boolean(tween || follow)
    },
    dispose() {
      tween = null
      follow = null
      controls.removeEventListener('start', cancel)
      controls.removeEventListener('change', wake)
      controls.removeEventListener('end', wake)
      controls.dispose()
    }
  }
}

export function createSkyDome() {
  const uniforms = {
    uZenith: { value: new THREE.Color('#2e4172') },
    uHorizon: { value: new THREE.Color('#f2a55c') },
    uSunDir: { value: new THREE.Vector3(-0.6, 0.16, -0.78).normalize() },
    uSunColor: { value: new THREE.Color('#ffd499') },
    uSunGlow: { value: 0.65 }
  }

  const geometry = new THREE.SphereGeometry(240, 32, 20)
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPos = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.35 + 0.05, 0.0, 1.0);
        vec3 col = mix(uHorizon, uZenith, pow(h, 0.68));
        float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunAmt, 24.0) * 0.45 * uSunGlow;
        col += uSunColor * pow(sunAmt, 320.0) * 1.15 * uSunGlow;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = -1

  return {
    mesh,
    setProfile(profile, keyPosition) {
      uniforms.uZenith.value.set(profile.sky.zenith)
      uniforms.uHorizon.value.set(profile.sky.horizon)
      uniforms.uSunColor.value.set(profile.sky.sunGlow)
      uniforms.uSunDir.value.copy(keyPosition).normalize()
      uniforms.uSunGlow.value = profile.sunVisible ? 1.0 : 0.18
    },
    dispose() {
      geometry.dispose()
      material.dispose()
    }
  }
}

export function createLightingRig(scene, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = envTarget.texture

  const skyDome = createSkyDome()
  scene.add(skyDome.mesh)

  const key = new THREE.DirectionalLight('#ffb46b', 3.1)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.bias = -0.0003
  key.shadow.normalBias = 0.04
  key.shadow.camera.left = -58
  key.shadow.camera.right = 58
  key.shadow.camera.top = 48
  key.shadow.camera.bottom = -48
  key.shadow.camera.near = 10
  key.shadow.camera.far = 175
  key.shadow.camera.updateProjectionMatrix()
  scene.add(key)

  const fill = new THREE.HemisphereLight('#7698d4', '#4a3a2a', 0.58)
  scene.add(fill)

  const rim = new THREE.DirectionalLight('#ffd9a8', 0.85)
  rim.castShadow = false
  scene.add(rim)

  const practicals = []

  function placeLight(light, elevationDeg, azimuthDeg, distance = 85) {
    light.position.setFromSphericalCoords(
      distance,
      THREE.MathUtils.degToRad(90 - elevationDeg),
      THREE.MathUtils.degToRad(azimuthDeg)
    )
  }

  /**
   * Registers an owned practical light + its aligned emissive emitter mesh so
   * day/dusk/night switching updates both emitter brightness and real illumination together.
   */
  function registerPractical({ light, emitterMaterial, baseIntensity = 240, baseEmissive = 3.2 }) {
    practicals.push({ light, emitterMaterial, baseIntensity, baseEmissive })
  }

  function applyMode(modeId) {
    const profile = LIGHTING_PROFILES[modeId] || LIGHTING_PROFILES.dusk

    renderer.toneMapping = THREE[profile.toneMapping] || THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = profile.exposure
    scene.environmentIntensity = profile.environmentIntensity
    scene.fog = new THREE.FogExp2(profile.fog.color, profile.fog.density)
    scene.background = new THREE.Color(profile.sky.horizon)

    key.color.set(profile.key.color)
    key.intensity = profile.key.intensity
    key.castShadow = profile.key.castShadow
    placeLight(key, profile.key.elevationDeg, profile.key.azimuthDeg, 88)

    fill.color.set(profile.fill.skyColor)
    fill.groundColor.set(profile.fill.groundColor)
    fill.intensity = profile.fill.intensity

    rim.color.set(profile.rim.color)
    rim.intensity = profile.rim.intensity
    placeLight(rim, profile.rim.elevationDeg, profile.rim.azimuthDeg, 82)

    skyDome.setProfile(profile, key.position)

    for (const p of practicals) {
      const mult = profile.practicalsIntensity
      if (p.light) {
        p.light.intensity = p.baseIntensity * mult
        p.light.visible = mult > 0.01
      }
      if (p.emitterMaterial) {
        p.emitterMaterial.emissiveIntensity =
          mult > 0.5 ? p.baseEmissive : mult > 0.05 ? p.baseEmissive * 0.55 : 0.25
      }
    }
  }

  applyMode('dusk')

  return {
    key,
    fill,
    rim,
    registerPractical,
    applyMode,
    dispose() {
      skyDome.mesh.parent?.remove(skyDome.mesh)
      skyDome.dispose()
      for (const l of [key, fill, rim]) {
        l.parent?.remove(l)
        l.shadow?.map?.dispose()
        l.dispose?.()
      }
      scene.environment = null
      envTarget.dispose()
      pmrem.dispose()
    }
  }
}

