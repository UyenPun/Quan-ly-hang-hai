// src/features/port-3d-twin/three/portCraneBuilder.js
// Builds Concrete Quay Terminal, Mooring Bollards & Hawsers, Yard Stacks,
// Articulated STS-01 Gantry Crane, Active 40ft Container, AGV-07 Yard Tractor,
// VTS Coastal Radar Tower, and IALA Channel Buoys.

import * as THREE from 'three'
import { KINEMATIC_ANCHORS } from '../services/port3d.service.js'

function tagGroup(root, inspectId) {
  root.traverse((obj) => {
    if (obj.isMesh && !obj.userData.inspectId) {
      obj.userData.inspectId = inspectId
    }
  })
}

export function createPortAndCrane({ textures, lightingRig }) {
  const root = new THREE.Group()
  root.name = 'port-terminal-and-crane'

  const disposables = { geometries: [], materials: [] }
  const trackGeo = (g) => {
    disposables.geometries.push(g)
    return g
  }
  const trackMat = (m) => {
    disposables.materials.push(m)
    return m
  }

  // Shared materials
  const concreteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#9aa4b2',
      roughness: 0.88,
      metalness: 0.04,
      map: textures.concreteMaps.map,
      normalMap: textures.concreteMaps.normalMap,
      roughnessMap: textures.concreteMaps.roughnessMap,
      normalScale: new THREE.Vector2(0.55, 0.55)
    })
  )
  const darkConcreteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.9, metalness: 0.05 })
  )
  const safetyYellowMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.52, metalness: 0.1 })
  )
  const rubberMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#181c22', roughness: 0.92, metalness: 0.04 })
  )
  const steelDarkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.38,
      metalness: 0.82,
      normalMap: textures.steelMaps.normalMap,
      normalScale: new THREE.Vector2(0.3, 0.3)
    })
  )
  const steelRailMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.32, metalness: 0.9 })
  )
  const craneOrangeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#ea580c',
      roughness: 0.44,
      metalness: 0.34,
      map: textures.steelMaps.map,
      normalMap: textures.steelMaps.normalMap,
      normalScale: new THREE.Vector2(0.35, 0.35)
    })
  )
  const craneWhiteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.48, metalness: 0.22 })
  )
  const cableMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4, metalness: 0.85 })
  )
  const ropeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#d6cbb8', roughness: 0.88, metalness: 0.0 })
  )
  const glassCabMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#0f172a',
      roughness: 0.14,
      metalness: 0.22,
      emissive: '#38bdf8',
      emissiveIntensity: 0.25
    })
  )
  const rockMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#525b66', roughness: 0.92, metalness: 0.04, flatShading: true })
  )

  const addMesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], parent = root) => {
    const m = new THREE.Mesh(trackGeo(geo), mat)
    m.position.set(...pos)
    m.rotation.set(...rot)
    m.castShadow = true
    m.receiveShadow = true
    parent.add(m)
    return m
  }

  // ===========================================================================
  // 1. CONCRETE QUAY PIER, PILINGS, FENDERS, BOLLARDS & MOORING LINES
  // ===========================================================================
  const quayGroup = new THREE.Group()
  root.add(quayGroup)

  // Main quay apron deck: x in [-52, 44] (w = 96), z in [-34, -6] (d = 28), top at y = 3.20
  addMesh(new THREE.BoxGeometry(96, 1.4, 28), concreteMat, [-4, 2.5, -20], [0, 0, 0], quayGroup)
  // Coping edge & safety curb
  addMesh(new THREE.BoxGeometry(96, 0.25, 0.55), safetyYellowMat, [-4, 3.24, -6.28], [0, 0, 0], quayGroup)

  // Concrete pilings dipping below ocean surface
  for (let px = -48; px <= 40; px += 8.8) {
    for (const pz of [-7.5, -16.0, -25.0]) {
      addMesh(new THREE.CylinderGeometry(0.62, 0.68, 5.4, 12), darkConcreteMat, [px, -0.5, pz], [0, 0, 0], quayGroup)
    }
  }

  // Cylindrical rubber dock fenders along quay wall (z = -5.6)
  for (let fx = -34; fx <= 30; fx += 9.0) {
    addMesh(new THREE.CylinderGeometry(0.48, 0.48, 1.8, 14), rubberMat, [fx, 2.0, -5.6], [Math.PI / 2, 0, 0], quayGroup)
  }

  // Cast-iron mooring bollards & catenary mooring lines to VNS PACIFIC
  const bollardPositions = [-34, -22, -10, 14, 26, 36]
  for (const bx of bollardPositions) {
    addMesh(new THREE.CylinderGeometry(0.26, 0.34, 0.72, 12), steelDarkMat, [bx, 3.56, -6.9], [0, 0, 0], quayGroup)
    addMesh(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 12), steelDarkMat, [bx, 3.92, -6.9], [0, 0, 0], quayGroup)
  }

  // Catenary hawsers tying ship bow & stern to bollards
  const hawserPairs = [
    { ship: [23.2, 5.4, -2.5], bollard: [26.0, 3.7, -6.9] },
    { ship: [20.5, 5.1, -4.4], bollard: [14.0, 3.7, -6.9] },
    { ship: [-27.5, 5.2, -3.5], bollard: [-34.0, 3.7, -6.9] },
    { ship: [-24.0, 5.0, -4.5], bollard: [-22.0, 3.7, -6.9] }
  ]
  for (const pair of hawserPairs) {
    const start = new THREE.Vector3(...pair.ship)
    const end = new THREE.Vector3(...pair.bollard)
    const mid = start.clone().lerp(end, 0.5)
    mid.y -= 0.75
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
    const tube = new THREE.TubeGeometry(curve, 14, 0.065, 6, false)
    addMesh(tube, ropeMat, [0, 0, 0], [0, 0, 0], quayGroup)
  }

  // AGV driving lane stripes along z = -15.0
  for (let lx = -44; lx <= 34; lx += 5.0) {
    addMesh(new THREE.BoxGeometry(2.6, 0.03, 0.22), safetyYellowMat, [lx, 3.21, -12.6], [0, 0, 0], quayGroup)
    addMesh(new THREE.BoxGeometry(2.6, 0.03, 0.22), safetyYellowMat, [lx, 3.21, -17.4], [0, 0, 0], quayGroup)
  }

  // Yard container stacks behind the crane rails (z in [-31.5, -24.5])
  const yardColors = ['#2563eb', '#0d9488', '#d97706', '#475569', '#0369a1']
  const yardMats = yardColors.map((hex) =>
    trackMat(
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.62,
        metalness: 0.25,
        map: textures.containerMaps.map,
        normalMap: textures.containerMaps.normalMap,
        roughnessMap: textures.containerMaps.roughnessMap,
        normalScale: new THREE.Vector2(0.7, 0.7)
      })
    )
  )
  const yardBox = trackGeo(new THREE.BoxGeometry(5.8, 2.5, 2.35))
  let yIdx = 0
  for (const yx of [-36, -29, -22, -14, -7, 14, 21, 28]) {
    for (const yz of [-25.8, -28.6]) {
      const tiers = (Math.abs(yx) + (yz < -27 ? 1 : 0)) % 3 === 0 ? 1 : 2
      for (let t = 0; t < tiers; t += 1) {
        const cont = new THREE.Mesh(yardBox, yardMats[yIdx % yardMats.length])
        cont.position.set(yx, 3.2 + 1.25 + t * 2.52, yz)
        cont.castShadow = true
        cont.receiveShadow = true
        quayGroup.add(cont)
        yIdx += 1
      }
    }
  }

  // Quay floodlight masts (4 masts with warm practical point lights at night)
  const lampGlassMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#ffedd5', emissive: '#ffb46b', emissiveIntensity: 3.0, roughness: 0.3 })
  )
  for (let i = 0; i < 4; i += 1) {
    const mx = [-34, -12, 16, 36][i]
    const mz = -22.8
    addMesh(new THREE.CylinderGeometry(0.16, 0.28, 12.0, 10), steelDarkMat, [mx, 9.2, mz], [0, 0, 0], quayGroup)
    addMesh(new THREE.BoxGeometry(1.6, 0.25, 0.5), steelDarkMat, [mx, 15.2, mz + 0.3], [0, 0, 0], quayGroup)
    addMesh(new THREE.BoxGeometry(1.3, 0.16, 0.42), lampGlassMat, [mx, 15.02, mz + 0.45], [0, 0, 0], quayGroup)
    const light = new THREE.PointLight('#ffb46b', 0, 42, 2)
    light.position.set(mx, 14.6, mz + 1.2)
    quayGroup.add(light)
    lightingRig.registerPractical({ light, emitterMaterial: lampGlassMat, baseIntensity: 260, baseEmissive: 3.6 })
  }

  tagGroup(quayGroup, 'quay')

  // ===========================================================================
  // 2. HERO 02: ARTICULATED STS GANTRY CRANE (STS-01)
  // ===========================================================================
  const craneGroup = new THREE.Group()
  root.add(craneGroup)

  const cx = KINEMATIC_ANCHORS.craneX
  const railZ1 = -9.0
  const railZ2 = -21.0
  const railTopY = 3.38

  // Crane steel rails along quay
  addMesh(new THREE.BoxGeometry(86, 0.18, 0.32), steelRailMat, [-4, 3.29, railZ1], [0, 0, 0], craneGroup)
  addMesh(new THREE.BoxGeometry(86, 0.18, 0.32), steelRailMat, [-4, 3.29, railZ2], [0, 0, 0], craneGroup)

  // Rail bogie trucks + sill beams (left leg at cx - 4.2, right leg at cx + 4.2)
  const legSpreadX = 4.2
  for (const dx of [-legSpreadX, legSpreadX]) {
    const lx = cx + dx
    for (const rz of [railZ1, railZ2]) {
      addMesh(new THREE.BoxGeometry(1.0, 0.7, 3.4), steelDarkMat, [lx, railTopY + 0.45, rz], [0, 0, 0], craneGroup)
      // Visible flanged rail wheels
      for (const wz of [-1.1, 1.1]) {
        addMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.45, 14), steelRailMat, [lx, railTopY + 0.32, rz + wz], [0, 0, Math.PI / 2], craneGroup)
      }
    }
    // Lower sill tie beam
    addMesh(new THREE.BoxGeometry(0.85, 0.9, 13.4), craneOrangeMat, [lx, railTopY + 1.1, -15.0], [0, 0, 0], craneGroup)

    // Tapered A-Frame portal legs rising up to apex y = 29.8
    const legGeo = new THREE.CylinderGeometry(0.45, 0.62, 26.2, 8)
    addMesh(legGeo, craneOrangeMat, [lx, 17.0, -11.5], [-0.14, 0, 0], craneGroup)
    addMesh(legGeo, craneOrangeMat, [lx, 17.0, -18.5], [0.14, 0, 0], craneGroup)
    // Upper A-frame mast extension to apex y = 30.0
    addMesh(new THREE.BoxGeometry(0.85, 9.2, 1.6), craneOrangeMat, [lx, 25.4, -15.0], [0, 0, 0], craneGroup)
  }

  // Horizontal portal crossbeams & apex beam
  addMesh(new THREE.BoxGeometry(9.6, 1.0, 1.1), craneOrangeMat, [cx, 14.5, -10.2], [0, 0, 0], craneGroup)
  addMesh(new THREE.BoxGeometry(9.6, 1.0, 1.1), craneOrangeMat, [cx, 14.5, -19.8], [0, 0, 0], craneGroup)
  addMesh(new THREE.BoxGeometry(10.0, 1.2, 1.8), craneOrangeMat, [cx, 29.8, -15.0], [0, 0, 0], craneGroup)

  // Machinery house behind A-frame
  addMesh(new THREE.BoxGeometry(7.6, 2.8, 5.2), craneWhiteMat, [cx, 23.6, -21.2], [0, 0, 0], craneGroup)

  // Twin cantilever main box-girder booms spanning z = -28 (backreach) to z = +16.5 (outreach over vessel!)
  const boomY = KINEMATIC_ANCHORS.trolleyRailY
  for (const dx of [-3.4, 3.4]) {
    addMesh(new THREE.BoxGeometry(0.95, 1.45, 45.0), craneOrangeMat, [cx + dx, boomY, -5.8], [0, 0, 0], craneGroup)
    // Forestay & backstay tension rods from A-frame apex (y = 29.8, z = -15.0)
    const stayPairs = [
      { a: [cx + dx, 29.8, -15.0], b: [cx + dx, boomY + 0.6, 12.5] },
      { a: [cx + dx, 29.8, -15.0], b: [cx + dx, boomY + 0.6, 1.5] },
      { a: [cx + dx, 29.8, -15.0], b: [cx + dx, boomY + 0.6, -26.5] }
    ]
    for (const sp of stayPairs) {
      const va = new THREE.Vector3(...sp.a)
      const vb = new THREE.Vector3(...sp.b)
      const mid = va.clone().lerp(vb, 0.5)
      const len = va.distanceTo(vb)
      const stay = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.11, len, 8)), steelDarkMat)
      stay.position.copy(mid)
      stay.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize())
      stay.castShadow = true
      craneGroup.add(stay)
    }
  }
  // Cross tie braces along boom
  for (const bz of [-26, -18, -8, 2, 10, 15.5]) {
    addMesh(new THREE.BoxGeometry(7.6, 0.5, 0.6), craneOrangeMat, [cx, boomY + 0.45, bz], [0, 0, 0], craneGroup)
  }

  // Crane boom underside floodlight
  const craneLampMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#fde68a', emissiveIntensity: 3.0 })
  )
  addMesh(new THREE.BoxGeometry(1.4, 0.2, 0.8), craneLampMat, [cx, boomY - 0.8, 2.0], [0, 0, 0], craneGroup)
  const craneLight = new THREE.PointLight('#ffe4b5', 0, 46, 2)
  craneLight.position.set(cx, boomY - 1.2, 2.0)
  craneGroup.add(craneLight)
  lightingRig.registerPractical({ light: craneLight, emitterMaterial: craneLampMat, baseIntensity: 240, baseEmissive: 3.5 })

  // Moving Trolley + Operator Cabin
  const trolleyGroup = new THREE.Group()
  trolleyGroup.position.set(cx, boomY - 0.6, KINEMATIC_ANCHORS.shipBayZ)
  craneGroup.add(trolleyGroup)

  addMesh(new THREE.BoxGeometry(7.4, 0.75, 4.4), steelDarkMat, [0, 0, 0], [0, 0, 0], trolleyGroup)
  // Operator cabin suspended under trolley
  addMesh(new THREE.BoxGeometry(1.8, 2.1, 2.4), craneWhiteMat, [-2.4, -1.65, 0.5], [0, 0, 0], trolleyGroup)
  addMesh(new THREE.BoxGeometry(1.86, 1.15, 2.1), glassCabMat, [-2.4, -1.75, 0.5], [0, 0, 0], trolleyGroup)

  // 4 Synchronized Hoist Cables (scaled dynamically between trolley & spreader)
  const cableOffsets = [
    [-2.4, -0.95],
    [2.4, -0.95],
    [-2.4, 0.95],
    [2.4, 0.95]
  ]
  const hoistCables = cableOffsets.map(([ox, oz]) => {
    const cable = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 1.0, 8)), cableMat)
    cable.position.set(cx + ox, 15.0, KINEMATIC_ANCHORS.shipBayZ + oz)
    cable.castShadow = true
    craneGroup.add(cable)
    return { mesh: cable, ox, oz }
  })

  // Telescopic Spreader Bar + Lock Indicator Lamps
  const spreaderGroup = new THREE.Group()
  spreaderGroup.position.set(cx, 15.0, KINEMATIC_ANCHORS.shipBayZ)
  craneGroup.add(spreaderGroup)

  addMesh(new THREE.BoxGeometry(6.0, 0.34, 2.42), safetyYellowMat, [0, 0, 0], [0, 0, 0], spreaderGroup)
  addMesh(new THREE.BoxGeometry(5.6, 0.42, 0.5), steelDarkMat, [0, 0.14, 0], [0, 0, 0], spreaderGroup)
  // Corner flipper guides dipping cleanly around container top corners
  for (const [fx, fz] of [
    [-2.92, -1.16],
    [2.92, -1.16],
    [-2.92, 1.16],
    [2.92, 1.16]
  ]) {
    addMesh(new THREE.BoxGeometry(0.24, 0.48, 0.24), steelDarkMat, [fx, -0.22, fz], [0, 0, 0], spreaderGroup)
  }

  const lockLampMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#f59e0b', emissiveIntensity: 2.2 })
  )
  addMesh(new THREE.SphereGeometry(0.24, 12, 8), lockLampMat, [0, 0.48, 0], [0, 0, 0], spreaderGroup)

  tagGroup(craneGroup, 'crane')

  // ===========================================================================
  // 3. ACTIVE 40FT TRANSFER CONTAINER (SPCU-482910-4)
  // ===========================================================================
  const activeContainerGroup = new THREE.Group()
  root.add(activeContainerGroup)

  const activeContainerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#0284c7',
      roughness: 0.55,
      metalness: 0.3,
      map: textures.containerMaps.map,
      normalMap: textures.containerMaps.normalMap,
      roughnessMap: textures.containerMaps.roughnessMap,
      normalScale: new THREE.Vector2(0.75, 0.75)
    })
  )
  const trimMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.45, metalness: 0.2 })
  )
  addMesh(new THREE.BoxGeometry(5.85, 2.5, 2.38), activeContainerMat, [0, 1.25, 0], [0, 0, 0], activeContainerGroup)
  addMesh(new THREE.BoxGeometry(5.92, 0.18, 2.44), trimMat, [0, 2.42, 0], [0, 0, 0], activeContainerGroup)
  addMesh(new THREE.BoxGeometry(5.92, 0.16, 2.44), trimMat, [0, 0.08, 0], [0, 0, 0], activeContainerGroup)

  tagGroup(activeContainerGroup, 'container')

  // ===========================================================================
  // 4. YARD TRACTOR AGV-07
  // ===========================================================================
  const agvGroup = new THREE.Group()
  agvGroup.position.set(cx, 3.2, KINEMATIC_ANCHORS.agvLaneZ)
  root.add(agvGroup)

  // Chassis spine & container twistlock bolsters (bolster top = 3.2 + 1.35 = 4.55 m!)
  addMesh(new THREE.BoxGeometry(8.6, 0.42, 2.45), steelDarkMat, [0, 0.92, 0], [0, 0, 0], agvGroup)
  addMesh(new THREE.BoxGeometry(6.2, 0.22, 2.42), safetyYellowMat, [-0.5, 1.24, 0], [0, 0, 0], agvGroup)
  // Low-profile electric autonomous tractor cab at front (+x)
  addMesh(new THREE.BoxGeometry(2.1, 1.45, 2.35), craneWhiteMat, [3.35, 1.72, 0], [0, 0, 0], agvGroup)
  addMesh(new THREE.BoxGeometry(0.45, 0.65, 2.1), glassCabMat, [4.24, 1.95, 0], [0, 0, 0], agvGroup)
  const agvBeaconMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#f59e0b', emissiveIntensity: 2.5 })
  )
  addMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 10), agvBeaconMat, [3.4, 2.56, 0], [0, 0, 0], agvGroup)

  // 6 rubber tires + metallic hubs touching deck y = 3.20 cleanly (radius = 0.50 -> center y = 0.50)
  for (const wx of [-3.1, -1.3, 3.3]) {
    for (const wz of [-1.18, 1.18]) {
      addMesh(new THREE.CylinderGeometry(0.5, 0.5, 0.34, 16), rubberMat, [wx, 0.5, wz], [Math.PI / 2, 0, 0], agvGroup)
      addMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 10), steelRailMat, [wx, 0.5, wz], [Math.PI / 2, 0, 0], agvGroup)
    }
  }

  tagGroup(agvGroup, 'agv')

  // ===========================================================================
  // 5. BREAKWATER HEADLAND & VTS COASTAL RADAR TOWER
  // ===========================================================================
  const vtsGroup = new THREE.Group()
  vtsGroup.position.set(-52, 0, 22)
  root.add(vtsGroup)

  // Breakwater rock mound & concrete deck
  addMesh(new THREE.CylinderGeometry(7.2, 11.4, 4.4, 9), rockMat, [0, 1.3, 0], [0, 0.4, 0], vtsGroup)
  addMesh(new THREE.CylinderGeometry(5.6, 6.0, 0.8, 16), concreteMat, [0, 3.6, 0], [0, 0, 0], vtsGroup)
  // Tapered VTS tower shaft
  addMesh(new THREE.CylinderGeometry(2.1, 2.9, 11.0, 16), craneWhiteMat, [0, 9.5, 0], [0, 0, 0], vtsGroup)
  addMesh(new THREE.CylinderGeometry(2.26, 2.38, 1.5, 16), trackMat(new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.45 })), [0, 12.2, 0], [0, 0, 0], vtsGroup)
  // Observation gallery & tinted glass windows
  addMesh(new THREE.CylinderGeometry(3.3, 2.4, 1.0, 16), steelDarkMat, [0, 15.2, 0], [0, 0, 0], vtsGroup)
  addMesh(new THREE.CylinderGeometry(3.0, 3.0, 1.6, 16), glassCabMat, [0, 16.5, 0], [0, 0, 0], vtsGroup)
  addMesh(new THREE.CylinderGeometry(3.45, 3.45, 0.45, 16), craneWhiteMat, [0, 17.5, 0], [0, 0, 0], vtsGroup)

  // Lighthouse beacon & rotating coastal radar scanner
  const vtsBeaconMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#fde047', emissiveIntensity: 3.4 })
  )
  addMesh(new THREE.CylinderGeometry(0.62, 0.72, 1.4, 14), vtsBeaconMat, [0, 18.4, 0], [0, 0, 0], vtsGroup)
  addMesh(new THREE.ConeGeometry(0.95, 1.1, 14), craneOrangeMat, [0, 19.65, 0], [0, 0, 0], vtsGroup)

  const vtsRadarBar = addMesh(new THREE.BoxGeometry(4.4, 0.42, 0.55), craneWhiteMat, [0, 20.6, 0], [0, 0, 0], vtsGroup)
  const vtsPointLight = new THREE.PointLight('#fde047', 0, 44, 2)
  vtsPointLight.position.set(0, 18.5, 0)
  vtsGroup.add(vtsPointLight)
  lightingRig.registerPractical({ light: vtsPointLight, emitterMaterial: vtsBeaconMat, baseIntensity: 180, baseEmissive: 4.0 })

  tagGroup(vtsGroup, 'vts')

  // ===========================================================================
  // 6. IALA CHANNEL NAVIGATION BUOYS
  // ===========================================================================
  const buoysGroup = new THREE.Group()
  root.add(buoysGroup)

  function makeBuoy(x, z, colorHex, isConical) {
    const bGroup = new THREE.Group()
    bGroup.position.set(x, 0, z)
    const hullMat = trackMat(new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.45, metalness: 0.25 }))
    const lampMat = trackMat(new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 3.0 }))
    addMesh(new THREE.CylinderGeometry(1.35, 1.55, 1.1, 14), hullMat, [0, 0.2, 0], [0, 0, 0], bGroup)
    addMesh(
      isConical ? new THREE.ConeGeometry(1.15, 2.1, 12) : new THREE.CylinderGeometry(0.9, 1.05, 2.0, 12),
      hullMat,
      [0, 1.75, 0],
      [0, 0, 0],
      bGroup
    )
    addMesh(new THREE.SphereGeometry(0.28, 10, 8), lampMat, [0, 3.0, 0], [0, 0, 0], bGroup)
    const light = new THREE.PointLight(colorHex, 0, 18, 2)
    light.position.set(0, 3.2, 0)
    bGroup.add(light)
    lightingRig.registerPractical({ light, emitterMaterial: lampMat, baseIntensity: 35, baseEmissive: 3.6 })
    buoysGroup.add(bGroup)
    return { group: bGroup, lampMat, light, baseX: x, baseZ: z }
  }

  const portBuoy = makeBuoy(38, 25, '#ef4444', false)
  const stbdBuoy = makeBuoy(-22, 33, '#22c55e', true)
  tagGroup(buoysGroup, 'buoys')

  // ===========================================================================
  // KINEMATIC & MODE SYNC
  // ===========================================================================
  let radarTime = 0

  function applyKinematicState(state) {
    trolleyGroup.position.z = state.trolleyZ
    spreaderGroup.position.set(KINEMATIC_ANCHORS.craneX, state.spreaderY, state.trolleyZ)

    // Update 4 hoist ropes between trolley sheaves (y = 20.6) and spreader top (spreaderY + 0.18)
    const topY = boomY - 0.85
    const botY = state.spreaderY + 0.18
    const len = Math.max(0.4, topY - botY)
    const midY = (topY + botY) * 0.5
    for (const c of hoistCables) {
      c.mesh.position.set(KINEMATIC_ANCHORS.craneX + c.ox, midY, state.trolleyZ + c.oz)
      c.mesh.scale.set(1, len, 1)
    }

    // Lock status lamp shifts amber (unlocked) <-> emerald (twistlocked)
    if (state.twistlockLocked) {
      lockLampMat.color.set('#10b981')
      lockLampMat.emissive.set('#10b981')
    } else {
      lockLampMat.color.set('#f59e0b')
      lockLampMat.emissive.set('#f59e0b')
    }

    // Authoritative container & AGV positions
    activeContainerGroup.position.set(...state.containerPos)
    agvGroup.position.x = state.agvX
  }

  function setRenderMode(modeId) {
    const isWire = modeId === 'wireframe'
    for (const m of disposables.materials) {
      m.wireframe = isWire
    }
  }

  function update(dt, swellEnabled, lightingMode) {
    if (dt <= 0) return false
    radarTime += dt
    vtsRadarBar.rotation.y = radarTime * 1.4

    // Blinking IALA Fl(2) 4.0s beacons & AGV hazard strobe
    const flashCycle = radarTime % 4.0
    const isFlash = (flashCycle > 0.1 && flashCycle < 0.45) || (flashCycle > 0.75 && flashCycle < 1.1)
    const nightBoost = lightingMode === 'night' ? 4.2 : 1.6
    for (const b of [portBuoy, stbdBuoy]) {
      b.lampMat.emissiveIntensity = isFlash ? nightBoost : 0.35
      if (b.light) b.light.intensity = isFlash && lightingMode === 'night' ? 42 : 0
    }
    agvBeaconMat.emissiveIntensity = Math.sin(radarTime * 7.5) > 0 ? 3.2 : 0.4

    if (swellEnabled) {
      portBuoy.group.position.y = Math.sin(radarTime * 1.8) * 0.18
      portBuoy.group.rotation.z = Math.sin(radarTime * 1.4) * 0.06
      portBuoy.group.rotation.x = Math.cos(radarTime * 1.6) * 0.05

      stbdBuoy.group.position.y = Math.sin(radarTime * 1.7 + 1.4) * 0.18
      stbdBuoy.group.rotation.z = Math.cos(radarTime * 1.3 + 0.8) * 0.06
      stbdBuoy.group.rotation.x = Math.sin(radarTime * 1.5 + 1.1) * 0.05
    } else {
      portBuoy.group.position.y = 0
      portBuoy.group.rotation.set(0, 0, 0)
      stbdBuoy.group.position.y = 0
      stbdBuoy.group.rotation.set(0, 0, 0)
    }

    return true
  }

  return {
    group: root,
    applyKinematicState,
    setRenderMode,
    update,
    dispose() {
      for (const g of disposables.geometries) g.dispose()
      for (const m of disposables.materials) m.dispose()
    }
  }
}

