// src/features/port-3d-twin/three/textures.js
// Procedural seeded PBR textures (albedo multiplier, Sobel normal map, roughness map)
// Adapted from 3dviz-pro-max `kit-surface-draw.js` wrapping-lattice technique.

import * as THREE from 'three'

function seeded(seed) {
  let state = seed | 0
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function lattice(cellsX, cellsY, random) {
  const grid = new Float32Array(cellsX * cellsY)
  for (let i = 0; i < grid.length; i += 1) grid[i] = random()
  return { cellsX, cellsY, grid }
}

function sample({ cellsX, cellsY, grid }, x, y) {
  const fx = x * cellsX
  const fy = y * cellsY
  const x0 = Math.floor(fx)
  const y0 = Math.floor(fy)
  const tx = fx - x0
  const ty = fy - y0
  const xa = ((x0 % cellsX) + cellsX) % cellsX
  const ya = ((y0 % cellsY) + cellsY) % cellsY
  const xb = xa + 1 === cellsX ? 0 : xa + 1
  const yb = ya + 1 === cellsY ? 0 : ya + 1
  const rowA = ya * cellsX
  const rowB = yb * cellsX
  const top = grid[rowA + xa] + (grid[rowA + xb] - grid[rowA + xa]) * tx
  const low = grid[rowB + xa] + (grid[rowB + xb] - grid[rowB + xa]) * tx
  return top + (low - top) * ty
}

function fbm(layers, x, y) {
  let value = 0
  let weight = 0
  let amplitude = 1
  for (const layer of layers) {
    value += sample(layer, x, y) * amplitude
    weight += amplitude
    amplitude *= 0.5
  }
  return value / weight
}

function evaluateField(size, fn) {
  const out = new Float32Array(size * size)
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      out[y * size + x] = Math.min(1, Math.max(0, fn(x / size, y / size)))
    }
  }
  return out
}

function makeCanvas(size, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const img = ctx.createImageData(size, size)
  paint(img.data, size)
  ctx.putImageData(img, 0, 0)
  return canvas
}

function heightToNormalCanvas(height, size, strength) {
  const gain = 6.0 * strength
  const idx = (x, y) => ((y + size) % size) * size + ((x + size) % size)
  return makeCanvas(size, (data) => {
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const tl = height[idx(x - 1, y - 1)]
        const t = height[idx(x, y - 1)]
        const tr = height[idx(x + 1, y - 1)]
        const l = height[idx(x - 1, y)]
        const r = height[idx(x + 1, y)]
        const bl = height[idx(x - 1, y + 1)]
        const b = height[idx(x, y + 1)]
        const br = height[idx(x + 1, y + 1)]

        const dx = (tr + 2 * r + br - tl - 2 * l - bl) * gain
        const dy = (bl + 2 * b + br - tl - 2 * t - tr) * gain
        const nz = 1.0
        const len = Math.hypot(-dx, -dy, nz) || 1
        const offset = (y * size + x) * 4
        data[offset] = Math.round(((-dx / len) * 0.5 + 0.5) * 255)
        data[offset + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255)
        data[offset + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255)
        data[offset + 3] = 255
      }
    }
  })
}

function heightToGrayCanvas(height, size, floor, ceiling = 1.0) {
  return makeCanvas(size, (data) => {
    for (let i = 0; i < height.length; i += 1) {
      const v = Math.round((floor + (ceiling - floor) * height[i]) * 255)
      const o = i * 4
      data[o] = data[o + 1] = data[o + 2] = Math.min(255, Math.max(0, v))
      data[o + 3] = 255
    }
  })
}

function toTexture(canvas, colorSpace, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = colorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.generateMipmaps = true
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

/**
 * Generates a cohesive set of procedural PBR textures for the port terminal & vessel.
 * Every texture is synthesized on-device from seeded wrapping noise (zero network assets).
 */
export function createPortTextures() {
  const disposables = []
  const track = (tex) => {
    disposables.push(tex)
    return tex
  }

  // 1. Corrugated ISO container steel ribs + micro-wear
  const cRand = seeded(101)
  const cNoise = [lattice(8, 8, cRand), lattice(32, 32, cRand)]
  const containerHeight = evaluateField(256, (u, v) => {
    // 14 vertical trapezoidal corrugations across container side
    const wave = Math.sin(u * 14 * Math.PI * 2)
    const trap = Math.max(-1, Math.min(1, wave * 1.8)) * 0.5 + 0.5
    const endFrame = u < 0.04 || u > 0.96 || v < 0.07 || v > 0.93 ? 0.92 : trap
    const wear = fbm(cNoise, u, v)
    return 0.18 + 0.68 * endFrame + 0.14 * wear
  })
  const containerMaps = {
    map: track(toTexture(heightToGrayCanvas(containerHeight, 256, 0.78, 1.0), THREE.SRGBColorSpace)),
    normalMap: track(toTexture(heightToNormalCanvas(containerHeight, 256, 0.85), THREE.NoColorSpace)),
    roughnessMap: track(toTexture(heightToGrayCanvas(containerHeight, 256, 0.42, 0.76), THREE.NoColorSpace))
  }

  // 2. Marine concrete quay deck slabs with expansion joints and subtle grit
  const qRand = seeded(202)
  const qNoise = [lattice(6, 6, qRand), lattice(24, 24, qRand), lattice(64, 64, qRand)]
  const quayHeight = evaluateField(256, (u, v) => {
    const jointX = 0.5 - Math.abs(((u * 4) % 1) - 0.5)
    const jointY = 0.5 - Math.abs(((v * 4) % 1) - 0.5)
    const seam = Math.min(1, Math.min(jointX, jointY) * 18)
    const slab = sample(qNoise[0], Math.floor(u * 4) / 4, Math.floor(v * 4) / 4)
    const grain = fbm(qNoise, u, v)
    return (0.28 + 0.45 * grain + 0.16 * slab) * (0.45 + 0.55 * seam)
  })
  const concreteMaps = {
    map: track(toTexture(heightToGrayCanvas(quayHeight, 256, 0.72, 0.98), THREE.SRGBColorSpace, 8, 3)),
    normalMap: track(toTexture(heightToNormalCanvas(quayHeight, 256, 0.55), THREE.NoColorSpace, 8, 3)),
    roughnessMap: track(toTexture(heightToGrayCanvas(quayHeight, 256, 0.74, 0.95), THREE.NoColorSpace, 8, 3))
  }

  // 3. Brushed & plated marine steel for hull & STS gantry crane
  const sRand = seeded(303)
  const sNoise = [lattice(16, 4, sRand), lattice(64, 16, sRand)]
  const steelHeight = evaluateField(256, (u, v) => {
    const seamU = 0.5 - Math.abs(((u * 6) % 1) - 0.5)
    const seamV = 0.5 - Math.abs(((v * 3) % 1) - 0.5)
    const plate = Math.min(1, Math.min(seamU, seamV) * 24)
    return (0.45 + 0.4 * fbm(sNoise, u, v)) * (0.72 + 0.28 * plate)
  })
  const steelMaps = {
    map: track(toTexture(heightToGrayCanvas(steelHeight, 256, 0.84, 1.0), THREE.SRGBColorSpace, 4, 2)),
    normalMap: track(toTexture(heightToNormalCanvas(steelHeight, 256, 0.32), THREE.NoColorSpace, 4, 2)),
    roughnessMap: track(toTexture(heightToGrayCanvas(steelHeight, 256, 0.34, 0.62), THREE.NoColorSpace, 4, 2))
  }

  // 4. Seamless multi-harmonic water ripple normal map
  const wRand = seeded(404)
  const wNoise = [lattice(8, 8, wRand), lattice(24, 24, wRand), lattice(64, 64, wRand)]
  const waterHeight = evaluateField(256, (u, v) => {
    const swellA = Math.sin(u * Math.PI * 6 + Math.sin(v * Math.PI * 2) * 0.8) * 0.5 + 0.5
    const swellB = Math.cos(v * Math.PI * 10 - u * Math.PI * 4) * 0.5 + 0.5
    const capillary = fbm(wNoise, u, v)
    return 0.35 * swellA + 0.25 * swellB + 0.4 * capillary
  })
  const waterNormalA = track(
    toTexture(heightToNormalCanvas(waterHeight, 256, 0.72), THREE.NoColorSpace, 18, 18)
  )
  const waterNormalB = track(
    toTexture(heightToNormalCanvas(waterHeight, 256, 0.54), THREE.NoColorSpace, 11, 13)
  )

  return {
    containerMaps,
    concreteMaps,
    steelMaps,
    waterNormalA,
    waterNormalB,
    dispose() {
      for (const tex of disposables) tex.dispose()
      disposables.length = 0
    }
  }
}

