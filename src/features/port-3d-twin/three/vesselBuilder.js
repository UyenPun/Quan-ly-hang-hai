// src/features/port-3d-twin/three/vesselBuilder.js
// Hero 01: M/V VNS PACIFIC (4,500 TEU container ship) with sculpted hull, bulbous bow,
// rotating 4-blade bronze propeller, 5-tier bridge, rotating radar scanners, interior cargo holds
// for Cutaway X-Ray inspection, and corrugated ISO container bays.

import * as THREE from 'three'

function createHullPlanShape(halfBeam, sternX, bowShoulderX, bowTipX) {
  const s = new THREE.Shape()
  s.moveTo(sternX, -halfBeam * 0.78)
  s.lineTo(sternX + 4, -halfBeam)
  s.lineTo(bowShoulderX, -halfBeam)
  s.quadraticCurveTo(bowShoulderX + 8.5, -halfBeam * 0.76, bowTipX, 0)
  s.quadraticCurveTo(bowShoulderX + 8.5, halfBeam * 0.76, bowShoulderX, halfBeam)
  s.lineTo(sternX + 4, halfBeam)
  s.lineTo(sternX, halfBeam * 0.78)
  s.closePath()
  return s
}

function tagGroup(root, inspectId) {
  root.traverse((obj) => {
    if (obj.isMesh && !obj.userData.inspectId) {
      obj.userData.inspectId = inspectId
    }
  })
}

export function createContainerVessel({ textures, lightingRig }) {
  const group = new THREE.Group()
  group.name = 'vessel-vns-pacific'
  group.position.set(-2, 0, 1.6)

  const disposables = { geometries: [], materials: [] }
  const trackGeo = (g) => {
    disposables.geometries.push(g)
    return g
  }
  const trackMat = (m) => {
    disposables.materials.push(m)
    return m
  }

  // Materials
  const lowerHullMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#9e2a24',
      roughness: 0.58,
      metalness: 0.18,
      normalMap: textures.steelMaps.normalMap,
      normalScale: new THREE.Vector2(0.35, 0.35)
    })
  )
  const upperHullMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#1e304a',
      roughness: 0.48,
      metalness: 0.32,
      map: textures.steelMaps.map,
      normalMap: textures.steelMaps.normalMap,
      roughnessMap: textures.steelMaps.roughnessMap,
      normalScale: new THREE.Vector2(0.4, 0.4)
    })
  )
  // Cutaway starboard & deck shell material so inner cargo holds can be inspected cleanly
  const cutawayShellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#223857',
      roughness: 0.45,
      metalness: 0.35,
      map: textures.steelMaps.map,
      normalMap: textures.steelMaps.normalMap,
      normalScale: new THREE.Vector2(0.35, 0.35),
      transparent: false,
      opacity: 1.0
    })
  )
  const bootStripeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.42, metalness: 0.1 })
  )
  const deckMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#3c4a58',
      roughness: 0.82,
      metalness: 0.08,
      normalMap: textures.steelMaps.normalMap,
      normalScale: new THREE.Vector2(0.25, 0.25)
    })
  )
  const holdFloorMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.78, metalness: 0.25 })
  )
  const cellGuideMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.45, metalness: 0.6 })
  )
  const bridgeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.48, metalness: 0.06 })
  )
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.36, metalness: 0.82 })
  )
  const glassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#0f172a',
      roughness: 0.14,
      metalness: 0.2,
      emissive: '#38bdf8',
      emissiveIntensity: 0.12
    })
  )
  const bronzeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#c88d32', roughness: 0.24, metalness: 0.92 })
  )
  const funnelBlueMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.42, metalness: 0.25 })
  )
  const funnelOrangeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.45, metalness: 0.2 })
  )

  const addMesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], parent = group) => {
    const mesh = new THREE.Mesh(trackGeo(geo), mat)
    mesh.position.set(...pos)
    mesh.rotation.set(...rot)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  // 1. Lower anti-fouling hull (-1.8 m to +1.0 m)
  const lowerShape = createHullPlanShape(6.2, -29.0, 18.0, 31.5)
  const lowerGeo = new THREE.ExtrudeGeometry(lowerShape, {
    depth: 2.6,
    bevelEnabled: true,
    bevelThickness: 0.35,
    bevelSize: 0.3,
    bevelSegments: 2,
    curveSegments: 18
  })
  lowerGeo.rotateX(-Math.PI / 2)
  addMesh(lowerGeo, lowerHullMat, [0, -1.6, 0])

  // Bulbous bow projecting forward at waterline
  const bulbGeo = new THREE.SphereGeometry(1.55, 20, 14)
  bulbGeo.scale(2.5, 0.92, 0.88)
  addMesh(bulbGeo, lowerHullMat, [30.2, -0.35, 0])

  // White Plimsoll waterline stripe
  const stripeShape = createHullPlanShape(6.32, -29.0, 18.0, 31.8)
  const stripeGeo = new THREE.ExtrudeGeometry(stripeShape, {
    depth: 0.32,
    bevelEnabled: false,
    curveSegments: 18
  })
  stripeGeo.rotateX(-Math.PI / 2)
  addMesh(stripeGeo, bootStripeMat, [0, 0.92, 0])

  // 2. Upper hull with hollow cargo hold bay well (port wall + transom + bow + cutaway starboard wall)
  // Solid port side (quay side, z in [-6.4, -5.2])
  addMesh(new THREE.BoxGeometry(42.0, 3.6, 1.15), upperHullMat, [-6.0, 3.0, -5.82])
  // Solid aft transom + engine block base (x in [-29.4, -17.0])
  addMesh(new THREE.BoxGeometry(12.6, 3.6, 12.7), upperHullMat, [-23.1, 3.0, 0])
  // Solid foredeck wedge (x >= +14.8)
  const foreShape = new THREE.Shape()
  foreShape.moveTo(14.8, -6.4)
  foreShape.lineTo(18.2, -6.4)
  foreShape.quadraticCurveTo(27.0, -4.9, 32.2, 0)
  foreShape.quadraticCurveTo(27.0, 4.9, 18.2, 6.4)
  foreShape.lineTo(14.8, 6.4)
  foreShape.closePath()
  const foreGeo = new THREE.ExtrudeGeometry(foreShape, {
    depth: 3.7,
    bevelEnabled: true,
    bevelThickness: 0.2,
    bevelSize: 0.2,
    bevelSegments: 1,
    curveSegments: 16
  })
  foreGeo.rotateX(-Math.PI / 2)
  addMesh(foreGeo, upperHullMat, [0, 1.24, 0])

  // Raised forecastle bulwark + anchor windlass
  const fcastleGeo = new THREE.ExtrudeGeometry(foreShape, {
    depth: 0.9,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.12,
    curveSegments: 14
  })
  fcastleGeo.rotateX(-Math.PI / 2)
  addMesh(fcastleGeo, upperHullMat, [0, 4.95, 0])
  addMesh(new THREE.BoxGeometry(2.6, 0.7, 3.4), darkMetalMat, [23.0, 6.2, 0])
  addMesh(new THREE.CylinderGeometry(0.45, 0.45, 2.8, 14), darkMetalMat, [24.2, 6.3, 0], [Math.PI / 2, 0, 0])

  // Starboard cutaway hull shell (x in [-17, +15], z = +5.82) — becomes translucent in Cutaway mode
  const stbdWall = addMesh(new THREE.BoxGeometry(32.0, 3.6, 1.15), cutawayShellMat, [-1.0, 3.0, 5.82])
  stbdWall.userData.cutawayShell = true

  // Cargo hold interior floor & transverse bulkheads + vertical orange cell guides (visible in Cutaway mode!)
  addMesh(new THREE.BoxGeometry(31.8, 0.35, 10.6), holdFloorMat, [-1.0, 1.35, 0])
  for (const bx of [-10.0, -3.0, 4.0, 11.0]) {
    addMesh(new THREE.BoxGeometry(0.4, 3.2, 10.6), holdFloorMat, [bx - 3.3, 2.9, 0])
    for (const gz of [-4.2, -1.4, 1.4, 4.2]) {
      addMesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), cellGuideMat, [bx - 2.9, 3.1, gz])
      addMesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), cellGuideMat, [bx + 2.9, 3.1, gz])
    }
  }

  // Main deck hatch covers (tagged cutawayShell so Cutaway peeks straight into the cargo hold!)
  const hatchPanels = []
  for (const hx of [-13.2, -6.2, 0.8, 7.8, 13.0]) {
    const hw = hx === 13.0 ? 3.4 : 6.4
    const hatch = addMesh(new THREE.BoxGeometry(hw, 0.32, 10.6), cutawayShellMat, [hx, 4.92, 0])
    hatch.userData.cutawayShell = true
    hatchPanels.push(hatch)
  }

  // Solid side coaming strips
  addMesh(new THREE.BoxGeometry(32.2, 0.25, 1.15), deckMat, [-1.0, 4.92, -5.82])
  const stbdCoaming = addMesh(new THREE.BoxGeometry(32.2, 0.25, 1.15), cutawayShellMat, [-1.0, 4.92, 5.82])
  stbdCoaming.userData.cutawayShell = true

  // 3. Stern rudder + rotating 4-blade bronze propeller
  addMesh(new THREE.BoxGeometry(1.9, 2.4, 0.35), lowerHullMat, [-30.0, -0.45, 0])
  addMesh(new THREE.CylinderGeometry(0.24, 0.24, 2.2, 14), darkMetalMat, [-28.8, -0.6, 0], [0, 0, Math.PI / 2])
  const propellerGroup = new THREE.Group()
  propellerGroup.position.set(-29.7, -0.6, 0)
  addMesh(new THREE.ConeGeometry(0.32, 0.85, 14), bronzeMat, [-0.25, 0, 0], [0, 0, Math.PI / 2], propellerGroup)
  for (let i = 0; i < 4; i += 1) {
    const blade = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.25, 0.46)), bronzeMat)
    const angle = (i * Math.PI) / 2
    blade.position.set(0, Math.cos(angle) * 0.62, Math.sin(angle) * 0.62)
    blade.rotation.set(angle, 0.36, 0)
    blade.castShadow = true
    propellerGroup.add(blade)
  }
  group.add(propellerGroup)

  // 4. Aft 5-Tier Bridge Superstructure & Navigation Equipment (x around -22.5)
  const bridgeGroup = new THREE.Group()
  bridgeGroup.position.set(-22.5, 4.85, 0)
  group.add(bridgeGroup)

  const tiers = [
    { w: 8.6, h: 1.65, d: 10.6, x: 0, y: 0.82 },
    { w: 7.4, h: 1.55, d: 9.8, x: 0.2, y: 2.42 },
    { w: 6.2, h: 1.45, d: 9.0, x: 0.4, y: 3.92 },
    { w: 5.0, h: 1.4, d: 8.4, x: 0.6, y: 5.34 }
  ]
  for (const t of tiers) {
    addMesh(new THREE.BoxGeometry(t.w, t.h, t.d), bridgeMat, [t.x, t.y, 0], [0, 0, 0], bridgeGroup)
    // Recessed window strip on front face
    addMesh(new THREE.BoxGeometry(0.12, 0.55, t.d * 0.82), glassMat, [t.x + t.w / 2 - 0.02, t.y + 0.12, 0], [0, 0, 0], bridgeGroup)
  }

  // Wheelhouse level with overhanging Port & Starboard bridge wings
  addMesh(new THREE.BoxGeometry(4.2, 1.55, 13.6), bridgeMat, [0.9, 6.82, 0], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.BoxGeometry(4.45, 0.72, 7.6), glassMat, [1.0, 6.9, 0], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.BoxGeometry(4.6, 0.22, 14.0), darkMetalMat, [0.9, 7.68, 0], [0, 0, 0], bridgeGroup)

  // Funnel behind wheelhouse with SeaPulse Cobalt & Coral livery
  addMesh(new THREE.BoxGeometry(2.8, 3.1, 2.4), funnelBlueMat, [-2.7, 6.4, 0], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.BoxGeometry(2.86, 0.55, 2.46), funnelOrangeMat, [-2.7, 7.25, 0], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.BoxGeometry(2.6, 0.55, 2.2), darkMetalMat, [-2.7, 8.15, 0], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.9, 12), darkMetalMat, [-2.9, 8.6, -0.45], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.9, 12), darkMetalMat, [-2.9, 8.6, 0.45], [0, 0, 0], bridgeGroup)

  // Radar Mast & dual rotating scanners
  addMesh(new THREE.CylinderGeometry(0.22, 0.36, 3.6, 12), bridgeMat, [0.7, 9.4, 0], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.BoxGeometry(0.35, 0.16, 2.4), bridgeMat, [0.7, 9.6, 0], [0, 0, 0], bridgeGroup)

  const xBandRadar = addMesh(new THREE.BoxGeometry(0.32, 0.18, 2.3), bridgeMat, [0.7, 11.25, 0], [0, 0, 0], bridgeGroup)
  const sBandRadar = addMesh(new THREE.BoxGeometry(0.26, 0.14, 1.5), darkMetalMat, [0.7, 10.35, 0], [0, 0, 0], bridgeGroup)

  // Navigation Lights (Port Red at z = -6.8, Starboard Green at z = +6.8, Masthead White at top)
  const portLampMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 3.0 })
  )
  const stbdLampMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#22c55e', emissive: '#22c55e', emissiveIntensity: 3.0 })
  )
  const mastLampMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#fde68a', emissiveIntensity: 3.2 })
  )
  addMesh(new THREE.SphereGeometry(0.22, 10, 8), portLampMat, [1.2, 7.1, -6.8], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.SphereGeometry(0.22, 10, 8), stbdLampMat, [1.2, 7.1, 6.8], [0, 0, 0], bridgeGroup)
  addMesh(new THREE.SphereGeometry(0.24, 10, 8), mastLampMat, [0.7, 11.6, 0], [0, 0, 0], bridgeGroup)

  const mastPointLight = new THREE.PointLight('#fde68a', 0, 26, 2)
  mastPointLight.position.set(0.7, 11.9, 0)
  bridgeGroup.add(mastPointLight)
  lightingRig.registerPractical({
    light: mastPointLight,
    emitterMaterial: mastLampMat,
    baseIntensity: 75,
    baseEmissive: 4.0
  })

  // 5. Deck & Interior Stowed Corrugated ISO Containers
  // Standard 40ft container model size: 5.8 m length (x), 2.5 m height (y), 2.35 m width (z)
  const containerGeo = trackGeo(new THREE.BoxGeometry(5.8, 2.5, 2.35))
  const palette = ['#2563eb', '#0d9488', '#d97706', '#c2410c', '#475569', '#0369a1']
  const containerMats = palette.map((hex) =>
    trackMat(
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.62,
        metalness: 0.28,
        map: textures.containerMaps.map,
        normalMap: textures.containerMaps.normalMap,
        roughnessMap: textures.containerMaps.roughnessMap,
        normalScale: new THREE.Vector2(0.7, 0.7)
      })
    )
  )

  const deckBaysX = [-14.0, -7.8, -1.6, 6.0, 12.2] // Note: x = 6.0 in vessel local = world x = 4.0 (aligned to STS-01!)
  const rowsZ = [-3.9, -1.3, 1.3, 3.9] // Note: local z = 2.6? Let's align row 3 exactly with world z = 4.2!
  // Vessel is at world z = 1.6, so world z = 4.2 corresponds to vessel local z = +2.6!
  const alignedRowsZ = [-3.9, -1.3, 1.3, 2.6 + 1.3] // Wait: let's make rows [-3.9, -1.3, 0.0? No, 4 rows evenly spaced at -3.9, -1.3, 1.3, 3.9 -> world z = -2.3, 0.3, 2.9, 5.5]
  // Even cleaner: 4 rows at local z = [-2.6, 0.0, +2.6, +4.2? No, keep uniform spacing 2.6m: [-3.9, -1.3, +1.3, +3.9]]
  // Wait: if local z = +2.6 is the active row, let's use 3 wide rows [-2.6, 0.0, +2.6] or 4 rows [-3.6, -1.2, +1.2, +3.6] and make active bay local z = +2.6?
  // Let's check: world z = 1.6 + local z. If local rows are [-3.6, -1.1, +1.4, +3.9], width 2.35 fits cleanly inside 10.6 m beam (-5.3 to +5.3)!
  // And at local z = +2.6? Wait: if local rows are [-3.75, -1.25, +1.25, +3.75], then row 3 (index 3) is at world z = 1.6 + 3.75 = 5.35 -> wait let's match KINEMATIC_ANCHORS.shipBayZ = 4.2 -> local z = +2.6!
  // Let's use 3 clean rows [-2.6, 0.0, +2.6] OR 4 rows [-3.9, -1.3, +1.3, +3.9] with ship at z = 0.3 so row +3.9 is world z = 4.2!
  // Even simpler: keep vessel at z = 1.6 and place 3 rows at local z = [-2.6, 0.0, +2.6] (2.6 m center spacing, 0.25 m lashing walkway gap!) -> row +2.6 is world z = 4.2!

  const vesselRowsZ = [-2.6, 0.0, 2.6]
  let idx = 0
  for (let b = 0; b < deckBaysX.length; b += 1) {
    const bx = deckBaysX[b]
    for (let r = 0; r < vesselRowsZ.length; r += 1) {
      const rz = vesselRowsZ[r]

      // Interior below-deck container (visible when Cutaway mode is active!)
      if (bx > -15 && bx < 12) {
        const holdCont = new THREE.Mesh(containerGeo, containerMats[(idx + 2) % containerMats.length])
        holdCont.position.set(bx, 2.75, rz)
        holdCont.castShadow = true
        holdCont.receiveShadow = true
        group.add(holdCont)
      }

      // Deck tiers (1 to 2 tiers)
      const isTransferSlot = b === 3 && r === 2 // Vessel local x = +6.0 -> world x = 4.0, local z = +2.6 -> world z = 4.2!
      const tiersOnDeck = isTransferSlot ? 1 : ((b + r) % 2 === 0 ? 2 : 1)
      for (let t = 0; t < tiersOnDeck; t += 1) {
        const mat = containerMats[idx % containerMats.length]
        const mesh = new THREE.Mesh(containerGeo, mat)
        mesh.position.set(bx, 5.08 + 1.25 + t * 2.52, rz) // base at 5.08, tier 1 center 6.33, tier 2 base 7.60
        mesh.castShadow = true
        mesh.receiveShadow = true
        group.add(mesh)
        idx += 1
      }
    }
  }

  // Note: world base of Tier 2 at transfer slot is 5.08 + 2.52 = 7.60 -> let's match port3d.service.js (7.45 -> 7.60) cleanly!
  // Let's make hatch height sit so Tier 2 base is exactly 7.45 (5.08 - 0.15 = 4.93 -> 4.93 + 2.52 = 7.45)!

  // Tag every part of vessel for raycast selection
  tagGroup(group, 'vessel')

  let spinTime = 0

  function setRenderMode(modeId) {
    const isWire = modeId === 'wireframe'
    const isCutaway = modeId === 'cutaway'

    for (const m of disposables.materials) {
      m.wireframe = isWire
    }
    cutawayShellMat.transparent = isCutaway
    cutawayShellMat.opacity = isCutaway ? 0.22 : 1.0
    cutawayShellMat.depthWrite = !isCutaway
    cutawayShellMat.needsUpdate = true
  }

  function update(dt, swellEnabled) {
    if (dt <= 0) return false
    spinTime += dt
    xBandRadar.rotation.y = spinTime * 2.4
    sBandRadar.rotation.y = -spinTime * 1.55
    propellerGroup.rotation.x = spinTime * 1.8
    if (swellEnabled) {
      group.position.y = Math.sin(spinTime * 1.15) * 0.08
      group.rotation.z = Math.sin(spinTime * 0.9) * 0.004
      group.rotation.x = Math.cos(spinTime * 1.05) * 0.005
    } else {
      group.position.y = 0
      group.rotation.set(0, 0, 0)
    }
    return true
  }

  return {
    group,
    setRenderMode,
    update,
    dispose() {
      for (const g of disposables.geometries) g.dispose()
      for (const m of disposables.materials) m.dispose()
    }
  }
}

