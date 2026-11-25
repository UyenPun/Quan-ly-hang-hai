// src/features/port-3d-twin/three/waterBuilder.js
// Persistent ocean plane with dual scrolling procedural normal maps and hull wake/berth foam cues.

import * as THREE from 'three'

export function createOceanSurface(textures) {
  const group = new THREE.Group()
  group.name = 'ocean-surface'

  const oceanGeo = new THREE.PlaneGeometry(380, 380, 48, 48)
  oceanGeo.rotateX(-Math.PI / 2)

  // Subtle vertex wave relief for shallow coastal swell without fighting shadows
  const pos = oceanGeo.attributes.position
  const baseY = new Float32Array(pos.count)
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const h = Math.sin(x * 0.08) * 0.08 + Math.cos(z * 0.11) * 0.06
    pos.setY(i, h)
    baseY[i] = h
  }
  oceanGeo.computeVertexNormals()

  const oceanMat = new THREE.MeshStandardMaterial({
    color: '#134e6f',
    roughness: 0.18,
    metalness: 0.12,
    normalMap: textures.waterNormalA,
    normalScale: new THREE.Vector2(0.45, 0.45)
  })

  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat)
  oceanMesh.receiveShadow = true
  oceanMesh.position.y = 0
  group.add(oceanMesh)

  // Secondary micro-ripple translucent overlay to avoid static texture drift
  const shimmerGeo = new THREE.PlaneGeometry(340, 340, 1, 1)
  shimmerGeo.rotateX(-Math.PI / 2)
  const shimmerMat = new THREE.MeshStandardMaterial({
    color: '#1b6b93',
    roughness: 0.14,
    metalness: 0.18,
    transparent: true,
    opacity: 0.28,
    normalMap: textures.waterNormalB,
    normalScale: new THREE.Vector2(0.35, 0.35),
    depthWrite: false
  })
  const shimmerMesh = new THREE.Mesh(shimmerGeo, shimmerMat)
  shimmerMesh.position.y = 0.05
  group.add(shimmerMesh)

  // Subtle berth shoreline foam band along the concrete quay wall (z = -6.0)
  const quayFoamGeo = new THREE.PlaneGeometry(98, 1.8)
  quayFoamGeo.rotateX(-Math.PI / 2)
  const foamMat = new THREE.MeshBasicMaterial({
    color: '#bae6fd',
    transparent: true,
    opacity: 0.18,
    depthWrite: false
  })
  const quayFoam = new THREE.Mesh(quayFoamGeo, foamMat)
  quayFoam.position.set(-5, 0.07, -5.2)
  group.add(quayFoam)

  // Subtle ship waterline collar foam around VNS PACIFIC (-2, 0, 1.6)
  const hullFoamShape = new THREE.Shape()
  hullFoamShape.moveTo(-30, -6.7)
  hullFoamShape.lineTo(18, -6.7)
  hullFoamShape.quadraticCurveTo(29, -5.8, 33.5, 0)
  hullFoamShape.quadraticCurveTo(29, 5.8, 18, 6.7)
  hullFoamShape.lineTo(-30, 6.7)
  hullFoamShape.quadraticCurveTo(-32.5, 0, -30, -6.7)

  const innerHole = new THREE.Path()
  innerHole.moveTo(-29, -5.9)
  innerHole.lineTo(17.5, -5.9)
  innerHole.quadraticCurveTo(27.5, -5.0, 31.8, 0)
  innerHole.quadraticCurveTo(27.5, 5.0, 17.5, 5.9)
  innerHole.lineTo(-29, 5.9)
  innerHole.quadraticCurveTo(-31.2, 0, -29, -5.9)
  hullFoamShape.holes.push(innerHole)

  const hullFoamGeo = new THREE.ShapeGeometry(hullFoamShape, 20)
  hullFoamGeo.rotateX(-Math.PI / 2)
  const hullFoamMat = new THREE.MeshBasicMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  })
  const hullFoam = new THREE.Mesh(hullFoamGeo, hullFoamMat)
  hullFoam.position.set(-2, 0.08, 1.6)
  group.add(hullFoam)

  let waveTime = 0

  function setLightingMode(modeId) {
    if (modeId === 'night') {
      oceanMat.color.set('#0b253c')
      shimmerMat.color.set('#143c5e')
      foamMat.opacity = 0.08
      hullFoamMat.opacity = 0.1
    } else if (modeId === 'daylight') {
      oceanMat.color.set('#165a7f')
      shimmerMat.color.set('#2279a8')
      foamMat.opacity = 0.22
      hullFoamMat.opacity = 0.24
    } else {
      oceanMat.color.set('#134e6f')
      shimmerMat.color.set('#1d6d96')
      foamMat.opacity = 0.18
      hullFoamMat.opacity = 0.22
    }
  }

  function setWireframe(enabled) {
    oceanMat.wireframe = enabled
    shimmerMesh.visible = !enabled
  }

  function update(dt, swellEnabled) {
    if (dt <= 0 || !swellEnabled) return false
    waveTime += dt
    textures.waterNormalA.offset.x = (waveTime * 0.032) % 1
    textures.waterNormalA.offset.y = (waveTime * 0.021) % 1
    textures.waterNormalB.offset.x = (-waveTime * 0.024) % 1
    textures.waterNormalB.offset.y = (waveTime * 0.029) % 1
    hullFoamMat.opacity = 0.17 + Math.sin(waveTime * 2.1) * 0.05
    return true
  }

  return {
    group,
    setLightingMode,
    setWireframe,
    update,
    dispose() {
      oceanGeo.dispose()
      shimmerGeo.dispose()
      quayFoamGeo.dispose()
      hullFoamGeo.dispose()
      oceanMat.dispose()
      shimmerMat.dispose()
      foamMat.dispose()
      hullFoamMat.dispose()
    }
  }
}

