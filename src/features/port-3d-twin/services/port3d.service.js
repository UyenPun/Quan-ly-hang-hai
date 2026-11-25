// src/features/port-3d-twin/services/port3d.service.js
// Pure deterministic state solver & telemetry mapping for the 3D Port Digital Twin.
// Decouples authoritative kinematic state from Three.js meshes and Vue UI.

import { CRANE_PHASES, INSPECTABLE_CATALOG } from '../constants/port3d.constant.js'

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

// World coordinates (in meters) shared between vessel bay, crane spreader, and AGV lane
export const KINEMATIC_ANCHORS = {
  craneX: 4.0,
  shipBayZ: 4.2,
  shipContainerBaseY: 7.60,
  agvLaneZ: -15.0,
  agvContainerBaseY: 4.55,
  trolleyRailY: 21.5,
  safeHoistClearanceY: 13.8, // clears top of container stacks (y ~ 10.2) + container height (2.5)
  spreaderHeightOffset: 2.65 // distance from container base to spreader contact center
}

/**
 * Computes the authoritative kinematic pose of the STS Crane, Spreader, Active Container,
 * and Yard AGV for normalized cycle progress `cycle` in [0, 1).
 */
export function solveCraneAndAgvState(cycle) {
  const u = ((cycle % 1) + 1) % 1
  const phase = CRANE_PHASES.find((p) => u >= p.start && u < p.end) || CRANE_PHASES[0]

  const {
    craneX,
    shipBayZ,
    shipContainerBaseY,
    agvLaneZ,
    agvContainerBaseY,
    safeHoistClearanceY,
    spreaderHeightOffset
  } = KINEMATIC_ANCHORS

  const shipSpreaderY = shipContainerBaseY + spreaderHeightOffset
  const agvSpreaderY = agvContainerBaseY + spreaderHeightOffset
  const travelSpreaderY = safeHoistClearanceY + spreaderHeightOffset

  let trolleyZ = shipBayZ
  let spreaderY = travelSpreaderY
  let twistlockLocked = false
  let containerOwner = 'ship' // 'ship' | 'spreader' | 'agv'
  let containerPos = [craneX, shipContainerBaseY, shipBayZ]
  let agvX = craneX // parked cleanly in transfer slot while crane serves it

  if (u < 0.15) {
    // Phase 1: Trolley moves from quay apron back to Ship Bay 04; empty AGV rolls in to dock slot
    const p = smoothstep(0.0, 0.15, u)
    trolleyZ = lerp(agvLaneZ, shipBayZ, p)
    spreaderY = travelSpreaderY
    twistlockLocked = false
    containerOwner = 'ship'
    containerPos = [craneX, shipContainerBaseY, shipBayZ]
    agvX = lerp(craneX - 16.0, craneX, p)
  } else if (u < 0.32) {
    // Phase 2: Lower spreader onto container & engage twistlocks
    const p = smoothstep(0.15, 0.28, u)
    trolleyZ = shipBayZ
    spreaderY = lerp(travelSpreaderY, shipSpreaderY, p)
    twistlockLocked = u >= 0.28
    containerOwner = twistlockLocked ? 'spreader' : 'ship'
    containerPos = [craneX, shipContainerBaseY, shipBayZ]
    agvX = craneX
  } else if (u < 0.50) {
    // Phase 3: Hoist container vertically clear of ship deck stacks
    const p = smoothstep(0.32, 0.50, u)
    trolleyZ = shipBayZ
    spreaderY = lerp(shipSpreaderY, travelSpreaderY, p)
    twistlockLocked = true
    containerOwner = 'spreader'
    containerPos = [craneX, spreaderY - spreaderHeightOffset, trolleyZ]
    agvX = craneX
  } else if (u < 0.68) {
    // Phase 4: Trolley traverses inland to Quay AGV lane
    const p = smoothstep(0.50, 0.68, u)
    trolleyZ = lerp(shipBayZ, agvLaneZ, p)
    spreaderY = travelSpreaderY
    twistlockLocked = true
    containerOwner = 'spreader'
    containerPos = [craneX, spreaderY - spreaderHeightOffset, trolleyZ]
    agvX = craneX
  } else if (u < 0.85) {
    // Phase 5: Lower container onto AGV-07 chassis
    const p = smoothstep(0.68, 0.82, u)
    trolleyZ = agvLaneZ
    spreaderY = lerp(travelSpreaderY, agvSpreaderY, p)
    twistlockLocked = u < 0.82
    containerOwner = twistlockLocked ? 'spreader' : 'agv'
    containerPos = [
      craneX,
      twistlockLocked ? spreaderY - spreaderHeightOffset : agvContainerBaseY,
      agvLaneZ
    ]
    agvX = craneX
  } else {
    // Phase 6: Release locks, retract spreader, and loaded AGV departs toward yard
    const retract = smoothstep(0.85, 0.93, u)
    const depart = smoothstep(0.91, 1.0, u)
    trolleyZ = agvLaneZ
    spreaderY = lerp(agvSpreaderY, travelSpreaderY, retract)
    twistlockLocked = false
    containerOwner = 'agv'
    agvX = lerp(craneX, craneX + 16.0, depart)
    containerPos = [agvX, agvContainerBaseY, agvLaneZ]
  }

  return {
    cycle: u,
    phase,
    trolleyZ,
    spreaderY,
    twistlockLocked,
    containerOwner,
    containerPos,
    agvX
  }
}

export const port3dService = {
  getInspectableItem(id) {
    return INSPECTABLE_CATALOG[id] || INSPECTABLE_CATALOG.vessel
  },

  getAllInspectables() {
    return Object.values(INSPECTABLE_CATALOG)
  }
}
