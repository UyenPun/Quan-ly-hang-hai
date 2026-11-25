<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)

let animationFrameId = null
let time = 0

// Tương tác chuột thời gian thực (Interactive mouse tracking)
const mouse = {
  x: -9999,
  y: -9999,
  active: false
}

// ====================================================================
// 1. CẤU HÌNH 3 TẦNG SÓNG BIỂN THỦY TINH ĐA SẮC (AQUAMARINE OCEAN LAYERS)
// ====================================================================
const waveLayers = [
  {
    baseYRatio: 0.69,
    amplitude: 11,
    wavelength: 310,
    speed: 0.014,
    // Tầng 1: Xanh ngọc biển trong vắt (Aqua Cyan Glow)
    gradTop: 'rgba(56, 189, 248, 0.28)',
    gradMid: 'rgba(14, 165, 233, 0.45)',
    gradBottom: 'rgba(3, 105, 161, 0.70)',
    crestGlow: 'rgba(186, 230, 253, 0.85)',
    crestStroke: 'rgba(255, 255, 255, 0.95)',
    hasInnerRibbon: true
  },
  {
    baseYRatio: 0.79,
    amplitude: 15,
    wavelength: 390,
    speed: 0.019,
    // Tầng 2: Xanh ngọc bích đại dương (Oceanic Emerald Blue)
    gradTop: 'rgba(14, 165, 233, 0.38)',
    gradMid: 'rgba(2, 132, 199, 0.60)',
    gradBottom: 'rgba(12, 74, 110, 0.85)',
    crestGlow: 'rgba(224, 242, 254, 0.75)',
    crestStroke: 'rgba(255, 255, 255, 0.90)',
    hasInnerRibbon: true
  },
  {
    baseYRatio: 0.89,
    amplitude: 18,
    wavelength: 480,
    speed: 0.025,
    // Tầng 3: Xanh Sapphire sâu thẳm (Deep Sapphire Marine)
    gradTop: 'rgba(2, 132, 199, 0.55)',
    gradMid: 'rgba(3, 105, 161, 0.78)',
    gradBottom: 'rgba(15, 23, 42, 0.82)',
    crestGlow: 'rgba(255, 255, 255, 0.90)',
    crestStroke: 'rgba(255, 255, 255, 1.0)',
    hasInnerRibbon: true
  }
]

// ====================================================================
// 2. CÔNG THỨC SÓNG ĐẠI DƯƠNG HỮU CƠ (GERSTNER + 3 HARMONIC OCTAVES)
// ====================================================================
function getOceanWave(x, t, layer, height) {
  const k1 = (Math.PI * 2) / layer.wavelength
  const k2 = k1 * 2.15
  const k3 = k1 * 0.42
  const w = layer.speed
  const baseY = height * layer.baseYRatio

  // Sóng chính có đỉnh nhọn Trochoidal (Trochoidal peaking)
  const cos1 = Math.cos(k1 * x + t * w)
  const peaked1 = Math.sign(cos1) * Math.pow(Math.abs(cos1), 0.88) * layer.amplitude

  // Gợn sóng gió bậc hai (Wind chops)
  const wave2 = Math.cos(k2 * x - t * (w * 1.35)) * (layer.amplitude * 0.28)

  // Sóng lừng đại dương dài êm dịu (Deep ocean swell)
  const wave3 = Math.sin(k3 * x + t * (w * 0.65)) * (layer.amplitude * 0.35)

  // Tác động đẩy sóng tương tác khi di chuột (Interactive mouse wake)
  let mouseMod = 0
  if (mouse.active) {
    const dx = mouse.x - x
    const dist = Math.abs(dx)
    if (dist < 180) {
      mouseMod = Math.cos((dist / 180) * Math.PI * 0.5) * 12
    }
  }

  return baseY - (peaked1 + wave2 + wave3) - mouseMod
}

function getOceanSlope(x, t, layer, height) {
  const d = 3
  const yA = getOceanWave(x - d, t, layer, height)
  const yB = getOceanWave(x + d, t, layer, height)
  return Math.atan2(yB - yA, d * 2)
}

// Bọt sóng biển li ti trôi theo ngọn sóng
let foamParticles = []
class FoamSparkle {
  constructor(x, y, layerIdx) {
    this.x = x
    this.y = y
    this.layerIdx = layerIdx
    this.vx = Math.random() * -0.5 - 0.25
    this.vy = (Math.random() - 0.5) * 0.3
    this.alpha = Math.random() * 0.7 + 0.3
    this.life = Math.random() * 45 + 35
    this.maxLife = this.life
    this.radius = Math.random() * 1.8 + 0.8
  }
  update() {
    this.x += this.vx
    this.y += this.vy
    this.life--
    this.alpha = (this.life / this.maxLife) * 0.7
  }
  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`
    ctx.fill()
  }
}

// ====================================================================
// 3. MÂY TRÔI (Fluffy Soft Clouds)
// ====================================================================
class Cloud {
  constructor(w, h) {
    this.w = w
    this.h = h
    this.reset(true)
  }

  reset(initial = false) {
    this.x = initial ? Math.random() * this.w : -180
    this.y = Math.random() * (this.h * 0.32) + 30
    this.speed = Math.random() * 0.16 + 0.10
    this.scale = Math.random() * 0.45 + 0.6
    this.alpha = Math.random() * 0.30 + 0.30
  }

  update(w) {
    this.x += this.speed
    if (this.x > w + 200) this.reset(false)
  }

  draw(ctx, isDark = false) {
    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.scale(this.scale, this.scale)
    ctx.fillStyle = isDark
      ? `rgba(148, 163, 184, ${this.alpha * 0.22})`
      : `rgba(255, 255, 255, ${this.alpha * 0.72})`

    ctx.beginPath()
    ctx.arc(0, 0, 32, 0, Math.PI * 2)
    ctx.arc(32, -10, 26, 0, Math.PI * 2)
    ctx.arc(64, 2, 28, 0, Math.PI * 2)
    ctx.arc(28, 12, 28, 0, Math.PI * 2)
    ctx.closePath()
    ctx.fill()

    ctx.restore()
  }
}

// ====================================================================
// 4. CHIM HẢI ÂU BAY (Seagulls với sải cánh mềm)
// ====================================================================
class Seagull {
  constructor(w, h) {
    this.w = w
    this.h = h
    this.reset(true)
  }

  reset(initial = false) {
    this.x = initial ? Math.random() * this.w : -40
    this.y = Math.random() * (this.h * 0.38) + 40
    this.speed = Math.random() * 0.8 + 0.85
    this.scale = Math.random() * 0.35 + 0.55
    this.wingSpeed = Math.random() * 0.08 + 0.08
    this.wingPhase = Math.random() * Math.PI * 2
  }

  update(w, h) {
    this.x += this.speed
    this.y += Math.sin(time * 0.02 + this.wingPhase) * 0.4
    this.wingPhase += this.wingSpeed

    if (this.x > w + 60) this.reset(false)
  }

  draw(ctx) {
    const flap = Math.sin(this.wingPhase) * 8.5

    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.scale(this.scale, this.scale)

    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(-10, -10 + flap, -20, flap * 0.6)
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(10, -10 + flap, 20, flap * 0.6)

    ctx.strokeStyle = '#334155'
    ctx.lineWidth = 1.8
    ctx.lineCap = 'round'
    ctx.stroke()

    ctx.restore()
  }
}

// ====================================================================
// 5. CÁ BƠI & NHẢY SÓNG (Swimming & Leaping Fish)
// ====================================================================
class OceanFish {
  constructor() {
    this.reset()
  }

  reset() {
    this.x = Math.random() * 1200
    this.speed = Math.random() * 0.8 + 0.7
    this.depth = Math.random() * 50 + 15
    this.size = Math.random() * 5 + 9
    this.wobbleSpeed = Math.random() * 0.15 + 0.1
    this.layerIdx = Math.random() > 0.5 ? 1 : 2
    this.isJumper = Math.random() < 0.28
    this.jumpProgress = 0
    this.jumpTimer = Math.random() * 400 + 200
  }

  update(w, h) {
    this.x += this.speed
    if (this.x > w + 60) {
      this.x = -60
      this.depth = Math.random() * 50 + 15
    }

    if (this.isJumper) {
      this.jumpTimer--
      if (this.jumpTimer <= 0) {
        this.jumpProgress += 0.03
        if (this.jumpProgress >= 1) {
          this.jumpProgress = 0
          this.jumpTimer = Math.random() * 500 + 300
        }
      }
    }
  }

  draw(ctx, t, h) {
    const layer = waveLayers[this.layerIdx]
    const waveY = getOceanWave(this.x, t, layer, h)

    let fishY = waveY + this.depth
    let fishAngle = 0

    if (this.isJumper && this.jumpProgress > 0) {
      const arc = Math.sin(this.jumpProgress * Math.PI)
      fishY = waveY - arc * 42
      fishAngle = (this.jumpProgress - 0.5) * -1.2
    } else {
      fishAngle = Math.sin(t * this.wobbleSpeed) * 0.15
    }

    ctx.save()
    ctx.translate(this.x, fishY)
    ctx.rotate(fishAngle)

    // Thân cá
    ctx.beginPath()
    ctx.ellipse(0, 0, this.size, this.size * 0.45, 0, 0, Math.PI * 2)
    ctx.fillStyle = this.isJumper && this.jumpProgress > 0 ? '#38bdf8' : 'rgba(14, 165, 233, 0.75)'
    ctx.fill()

    // Đuôi cá vẫy
    const tailWag = Math.sin(t * this.wobbleSpeed * 2) * 4.5
    ctx.beginPath()
    ctx.moveTo(-this.size * 0.8, 0)
    ctx.lineTo(-this.size * 1.35, -this.size * 0.4 + tailWag)
    ctx.lineTo(-this.size * 1.35, this.size * 0.4 + tailWag)
    ctx.closePath()
    ctx.fillStyle = 'rgba(2, 132, 199, 0.8)'
    ctx.fill()

    ctx.restore()
  }
}

// ====================================================================
// 6. ĐỘI TÀU HÀNG HẢI (SIÊU TÀU CONTAINER, TÀU HÀNG & THUYỀN NHỎ)
// ====================================================================

// Helper vẽ từng thùng container kim loại dập nổi chân thực
function drawContainerBox(ctx, x, y, w, h, color) {
  ctx.fillStyle = color
  ctx.fillRect(x, y, w, h)
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)'
  ctx.lineWidth = 0.8
  ctx.strokeRect(x, y, w, h)
  // Gân sọc dập nổi kim loại (corrugated ridges)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'
  ctx.lineWidth = 0.5
  for (let gx = x + 3; gx < x + w - 2; gx += 3.5) {
    ctx.beginPath()
    ctx.moveTo(gx, y + 1)
    ctx.lineTo(gx, y + h - 1)
    ctx.stroke()
  }
}

// Helper vẽ thẻ AIS HUD thông tin tàu phong cách hàng hải hiện đại (Bao trọn 100% nội dung, chỉ hiện khi hover)
function drawAISBadge(ctx, x, y, name, capacity, details, isSmall = false) {
  ctx.save()

  // 1. Đo lường chính xác chiều rộng chữ thật bằng canvas text metrics
  ctx.font = '700 11px "Inter", -apple-system, BlinkMacSystemFont, sans-serif'
  const titleText = isSmall ? name : `${name} · ${capacity}`
  const titleW = ctx.measureText(titleText).width

  ctx.font = '9.5px "JetBrains Mono", monospace'
  const detailsW = isSmall ? 0 : ctx.measureText(details).width

  // Tính toán chiều rộng và đệm lề rộng rãi bao trọn toàn bộ nội dung
  const contentW = Math.max(titleW + 32, detailsW + 24, isSmall ? 115 : 190)
  const padX = 14
  const badgeW = contentW + padX * 2
  const badgeH = isSmall ? 28 : 48
  const badgeX = x - badgeW / 2
  const badgeY = y - badgeH - 12

  // 2. Bóng đổ sâu tạo độ nổi khối (Drop shadow)
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
  ctx.shadowBlur = 16
  ctx.shadowOffsetY = 6

  // 3. Khung nền thẻ (Glassmorphic Dark Navy bán trong suốt sang trọng)
  ctx.fillStyle = 'rgba(10, 18, 36, 0.94)'
  if (ctx.roundRect) {
    ctx.beginPath()
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 8)
    ctx.fill()
  } else {
    ctx.fillRect(badgeX, badgeY, badgeW, badgeH)
  }

  // 4. Viền công nghệ phát sáng màu Cyan
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  ctx.shadowColor = 'transparent' // Reset shadow

  // 5. Mũi tên chỉ xuống cột buồm thân tàu (Caret pointer)
  ctx.beginPath()
  ctx.moveTo(x - 7, badgeY + badgeH)
  ctx.lineTo(x, badgeY + badgeH + 7)
  ctx.lineTo(x + 7, badgeY + badgeH)
  ctx.closePath()
  ctx.fillStyle = 'rgba(10, 18, 36, 0.94)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)'
  ctx.lineWidth = 1.2
  ctx.stroke()

  if (isSmall) {
    ctx.font = '700 10.5px "Inter", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(name, badgeX + padX, badgeY + 18)

    // Chấm xanh trạng thái trực tuyến
    ctx.beginPath()
    ctx.arc(badgeX + badgeW - padX - 4, badgeY + 14, 3, 0, Math.PI * 2)
    ctx.fillStyle = '#22c55e'
    ctx.fill()
  } else {
    // Dòng 1: Tên tàu + Dung lượng TEU
    ctx.font = '700 11.5px "Inter", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(titleText, badgeX + padX, badgeY + 18)

    // Đèn LED AIS Live nhấp nháy xanh lá
    ctx.beginPath()
    ctx.arc(badgeX + badgeW - padX - 4, badgeY + 14, 3.2, 0, Math.PI * 2)
    ctx.fillStyle = '#22c55e'
    ctx.fill()

    // Đường kẻ phân cách siêu mảnh
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'
    ctx.lineWidth = 0.8
    ctx.beginPath()
    ctx.moveTo(badgeX + padX, badgeY + 26)
    ctx.lineTo(badgeX + badgeW - padX, badgeY + 26)
    ctx.stroke()

    // Dòng 2: Chi tiết hải trình / IMO / Vận tốc (Font Monospace)
    ctx.font = '9.5px "JetBrains Mono", monospace'
    ctx.fillStyle = '#38bdf8'
    ctx.fillText(details, badgeX + padX, badgeY + 39)
  }

  ctx.restore()
}

class VesselEntity {
  constructor(layerIndex, startX, name, kind, scale, speed, capacity = '', details = '') {
    this.layerIndex = layerIndex
    this.x = startX
    this.name = name
    this.kind = kind // 'ulcv-container', 'mega-container', 'feeder-crane', 'container', 'container-feeder', 'sailboat', 'small-boat'
    this.scale = scale
    this.speed = speed
    this.capacity = capacity
    this.details = details
    this.pulse = 0
    this.spray = []
    this.smoke = []
    this.isHovered = false
  }

  checkHover(mx, my, t, h) {
    const layer = waveLayers[this.layerIndex]
    const y = getOceanWave(this.x, t, layer, h)
    const halfW = (this.kind === 'ulcv-container' ? 105 : (this.kind === 'mega-container' ? 90 : 60)) * this.scale
    const topH = 80 * this.scale
    const botH = 22 * this.scale

    this.isHovered = mx >= this.x - halfW && mx <= this.x + halfW &&
                     my >= y - topH && my <= y + botH
    return this.isHovered
  }

  update(w, t, h) {
    this.x += this.speed
    if (this.x > w + 360) this.x = -360
    this.pulse = (this.pulse + 0.5) % 45

    const isLargeShip = this.kind.includes('container') || this.kind === 'feeder-crane'
    const layer = waveLayers[this.layerIndex]

    if (t !== undefined && h !== undefined && layer) {
      const y = getOceanWave(this.x, t, layer, h)

      // 1. Sinh bọt nước rẽ sóng ở mũi tàu lớn (Bow wave spray)
      if (isLargeShip && Math.random() > 0.35) {
        const bowOffset = this.kind === 'ulcv-container' ? 82 : (this.kind === 'mega-container' ? 66 : 46)
        this.spray.push({
          x: this.x + bowOffset * this.scale,
          y: y + 2,
          vx: (Math.random() - 0.25) * -1.8,
          vy: (Math.random() - 0.5) * 1.2,
          alpha: 0.8,
          radius: Math.random() * 2.2 + 1.2
        })
      }

      // 2. Vệt bọt xoáy sau chân vịt đuôi tàu (Stern wake foam)
      if (isLargeShip && Math.random() > 0.45) {
        const sternOffset = this.kind === 'ulcv-container' ? 76 : (this.kind === 'mega-container' ? 60 : 42)
        this.spray.push({
          x: this.x - sternOffset * this.scale,
          y: y + 3,
          vx: -0.6 - Math.random() * 0.5,
          vy: (Math.random() - 0.5) * 0.8,
          alpha: 0.6,
          radius: Math.random() * 1.8 + 0.8
        })
      }

      // 3. Khói mờ ảo thoát ra từ ống xả ống khói (Funnel smoke puff)
      if (isLargeShip && Math.random() < 0.28) {
        const funnelX = this.kind === 'ulcv-container' ? -66 : (this.kind === 'mega-container' ? -52 : -32)
        const funnelY = this.kind === 'ulcv-container' ? -42 : (this.kind === 'mega-container' ? -36 : -26)
        this.smoke.push({
          x: this.x + funnelX * this.scale,
          y: y + funnelY * this.scale,
          vx: -0.45 - Math.random() * 0.3,
          vy: -0.35 - Math.random() * 0.2,
          alpha: 0.35,
          radius: Math.random() * 2.5 + 2.5
        })
      }
    }

    // Cập nhật bọt nước rẽ sóng
    for (let i = this.spray.length - 1; i >= 0; i--) {
      const p = this.spray[i]
      p.x += p.vx
      p.y += p.vy
      p.alpha -= 0.03
      if (p.alpha <= 0) this.spray.splice(i, 1)
    }

    // Cập nhật khói ống xả
    for (let i = this.smoke.length - 1; i >= 0; i--) {
      const s = this.smoke[i]
      s.x += s.vx
      s.y += s.vy
      s.radius += 0.12
      s.alpha -= 0.009
      if (s.alpha <= 0) this.smoke.splice(i, 1)
    }
  }

  draw(ctx, t, h) {
    const layer = waveLayers[this.layerIndex]
    const y = getOceanWave(this.x, t, layer, h)
    const slope = getOceanSlope(this.x, t, layer, h)

    // 1. Vẽ bọt nước rẽ sóng
    this.spray.forEach(p => {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`
      ctx.fill()
    })

    // 2. Vẽ khói ống xả mờ
    this.smoke.forEach(s => {
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`
      ctx.fill()
    })

    ctx.save()
    ctx.translate(this.x, y + 2)
    ctx.rotate(slope * 0.82) // Tàu nghiêng bập bênh mềm mại theo sóng
    ctx.scale(this.scale, this.scale)

    // 3. Vệt bóng phản chiếu dưới nước chân thực (Water reflection)
    ctx.save()
    ctx.scale(1, -0.28)
    ctx.translate(0, -6)
    ctx.beginPath()
    const reflW = this.kind === 'ulcv-container' ? 160 : (this.kind === 'mega-container' ? 130 : (this.kind === 'feeder-crane' ? 100 : 80))
    ctx.rect(-reflW / 2, 0, reflW, 16)
    ctx.fillStyle = 'rgba(2, 132, 199, 0.22)'
    ctx.fill()
    ctx.restore()

    // 4. Nếu hover: vẽ viền hào quang phát sáng nhẹ báo hiệu tàu được chọn
    if (this.isHovered) {
      ctx.save()
      ctx.shadowColor = '#38bdf8'
      ctx.shadowBlur = 14
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)'
      ctx.lineWidth = 1.2
      const boxW = this.kind === 'ulcv-container' ? 178 : (this.kind === 'mega-container' ? 150 : (this.kind === 'feeder-crane' ? 112 : 96))
      if (ctx.roundRect) {
        ctx.beginPath()
        ctx.roundRect(-boxW / 2, -48, boxW, 54, 6)
        ctx.stroke()
      }
      ctx.restore()
    }

    if (this.kind === 'ulcv-container') {
      // ========================================================
      // 1. SIÊU TÀU CONTAINER KHỔNG LỒ 24.000 TEU (VNS TITAN)
      // ========================================================
      // Mớn nước đỏ mạ đáy (Waterline Bulbous Keel)
      ctx.beginPath()
      ctx.moveTo(-78, 0); ctx.lineTo(76, 0)
      ctx.quadraticCurveTo(86, 2, 84, -5)
      ctx.lineTo(-80, -5)
      ctx.closePath()
      ctx.fillStyle = '#b91c1c'
      ctx.fill()

      // Vạch mớn nước trắng (Draught marks)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(72, -4, 4, 1.2)
      ctx.fillRect(-74, -4, 4, 1.2)

      // Thân tàu đen kim loại obsidian khổng lồ
      ctx.beginPath()
      ctx.moveTo(-80, -5); ctx.lineTo(84, -5)
      ctx.lineTo(88, -20); ctx.lineTo(-82, -20)
      ctx.closePath()
      ctx.fillStyle = '#0a1120'
      ctx.fill()

      // Dải sơn trắng mạn tàu đặc trưng
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-81, -11, 168, 2.5)

      // Mỏ neo vàng ở mũi (Anchor)
      ctx.beginPath()
      ctx.arc(80, -14, 2, 0, Math.PI * 2)
      ctx.fillStyle = '#f59e0b'
      ctx.fill()

      // 5 KHOANG CONTAINER XẾP 4 TẦNG CAO VÚT
      // Bay 1 (x = -58, w = 19)
      drawContainerBox(ctx, -58, -26, 19, 6, '#0284c7')
      drawContainerBox(ctx, -58, -32, 19, 6, '#ea580c')
      drawContainerBox(ctx, -58, -38, 19, 6, '#059669')
      drawContainerBox(ctx, -58, -44, 19, 6, '#e11d48')

      // Bay 2 (x = -36, w = 19)
      drawContainerBox(ctx, -36, -26, 19, 6, '#db2777')
      drawContainerBox(ctx, -36, -32, 19, 6, '#1d4ed8')
      drawContainerBox(ctx, -36, -38, 19, 6, '#d97706')
      drawContainerBox(ctx, -36, -44, 19, 6, '#0284c7')

      // Bay 3 (x = -14, w = 19)
      drawContainerBox(ctx, -14, -26, 19, 6, '#059669')
      drawContainerBox(ctx, -14, -32, 19, 6, '#c2410c')
      drawContainerBox(ctx, -14, -38, 19, 6, '#1e3a8a')
      drawContainerBox(ctx, -14, -44, 19, 6, '#0d9488')

      // Bay 4 (x = 10, w = 19)
      drawContainerBox(ctx, 10, -26, 19, 6, '#1d4ed8')
      drawContainerBox(ctx, 10, -32, 19, 6, '#ea580c')
      drawContainerBox(ctx, 10, -38, 19, 6, '#0284c7')
      drawContainerBox(ctx, 10, -44, 19, 6, '#16a34a')

      // Bay 5 (x = 32, w = 18) - 3 tầng trước buồng lái
      drawContainerBox(ctx, 32, -26, 18, 6, '#e11d48')
      drawContainerBox(ctx, 32, -32, 18, 6, '#059669')
      drawContainerBox(ctx, 32, -38, 18, 6, '#d97706')

      // Tháp chằng buộc (Lashing towers) giữa các khoang
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(-38, -20); ctx.lineTo(-38, -44)
      ctx.moveTo(-16, -20); ctx.lineTo(-16, -44)
      ctx.moveTo(8, -20); ctx.lineTo(8, -44)
      ctx.moveTo(30, -20); ctx.lineTo(30, -38)
      ctx.stroke()

      // Tấm chắn sóng hình nêm phía mũi (Bow breakwater)
      ctx.beginPath()
      ctx.moveTo(52, -20); ctx.lineTo(54, -28); ctx.lineTo(58, -20)
      ctx.closePath()
      ctx.fillStyle = '#334155'; ctx.fill()

      // Buồng lái điều khiển phía trước (Forward Superstructure Bridge - Kiểu Twin Island)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(56, -38, 20, 18)
      // Cánh buồng lái mở rộng (Bridge wings)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(52, -36, 28, 4)
      // Cửa sổ kính buồng lái màu xanh ngọc
      ctx.fillStyle = '#0284c7'
      ctx.fillRect(57, -35, 4, 3); ctx.fillRect(63, -35, 4, 3); ctx.fillRect(69, -35, 4, 3)

      // Cột radar chính trên nóc buồng lái
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.moveTo(66, -38); ctx.lineTo(66, -53)
      ctx.moveTo(61, -47); ctx.lineTo(71, -47)
      ctx.stroke()

      // Đảo ống khói đôi phía đuôi tàu (Aft Funnel Island)
      ctx.fillStyle = '#1e293b'
      ctx.fillRect(-74, -42, 12, 22)
      // Dải màu nhận diện vàng cam trên ống khói
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(-74, -38, 12, 4)
      ctx.fillStyle = '#ef4444'; ctx.fillRect(-74, -34, 12, 2.5)

      // Vòng quét Radar AIS VTS
      ctx.beginPath()
      ctx.arc(66, -53, this.pulse, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(13, 148, 136, ${Math.max(0, 1 - this.pulse / 45)})`
      ctx.lineWidth = 1.3
      ctx.stroke()

      // Đèn hành hải SOLAS
      ctx.beginPath(); ctx.arc(66, -54, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill()
      ctx.beginPath(); ctx.arc(88, -20, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#22c55e'; ctx.fill()
      ctx.beginPath(); ctx.arc(-82, -20, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#eab308'; ctx.fill()

    } else if (this.kind === 'mega-container') {
      // ========================================================
      // 2. SIÊU TÀU CONTAINER 18.500 TEU (EVER FORTUNE)
      // ========================================================
      // Mớn nước đỏ mạ đáy
      ctx.beginPath()
      ctx.moveTo(-64, 0); ctx.lineTo(62, 0); ctx.lineTo(72, -5); ctx.lineTo(-66, -5)
      ctx.closePath()
      ctx.fillStyle = '#b91c1c'
      ctx.fill()

      // Thân tàu xanh navy đậm
      ctx.beginPath()
      ctx.moveTo(-66, -5); ctx.lineTo(72, -5); ctx.lineTo(76, -17); ctx.lineTo(-68, -17)
      ctx.closePath()
      ctx.fillStyle = '#0b1a30'
      ctx.fill()

      // Dải sơn trắng mạn tàu
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-67, -10, 142, 2.2)

      // 4 KHOANG CONTAINER XẾP 3-4 TẦNG
      // Bay 1 (x = -40, w = 17)
      drawContainerBox(ctx, -40, -23, 17, 6, '#0284c7')
      drawContainerBox(ctx, -40, -29, 17, 6, '#d97706')
      drawContainerBox(ctx, -40, -35, 17, 6, '#15803d')

      // Bay 2 (x = -20, w = 17)
      drawContainerBox(ctx, -20, -23, 17, 6, '#ea580c')
      drawContainerBox(ctx, -20, -29, 17, 6, '#059669')
      drawContainerBox(ctx, -20, -35, 17, 6, '#1e3a8a')
      drawContainerBox(ctx, -20, -41, 17, 6, '#e11d48')

      // Bay 3 (x = 0, w = 17)
      drawContainerBox(ctx, 0, -23, 17, 6, '#0284c7')
      drawContainerBox(ctx, 0, -29, 17, 6, '#db2777')
      drawContainerBox(ctx, 0, -35, 17, 6, '#0d9488')
      drawContainerBox(ctx, 0, -41, 17, 6, '#f59e0b')

      // Bay 4 (x = 20, w = 17)
      drawContainerBox(ctx, 20, -23, 17, 6, '#16a34a')
      drawContainerBox(ctx, 20, -29, 17, 6, '#c2410c')
      drawContainerBox(ctx, 20, -35, 17, 6, '#0284c7')

      // Buồng lái cao tầng phía đuôi (Superstructure)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-58, -35, 18, 18)
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-61, -33, 24, 3.5)
      ctx.fillStyle = '#0284c7'
      ctx.fillRect(-55, -31, 3.5, 3); ctx.fillRect(-49, -31, 3.5, 3)

      // Ống khói xanh lá/cam
      ctx.fillStyle = '#1e293b'
      ctx.fillRect(-64, -38, 9, 21)
      ctx.fillStyle = '#10b981'
      ctx.fillRect(-64, -34, 9, 3.5)

      // Cột radar
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.moveTo(-49, -35); ctx.lineTo(-49, -48)
      ctx.moveTo(-54, -43); ctx.lineTo(-44, -43)
      ctx.stroke()

      // Radar phát xung tròn
      ctx.beginPath()
      ctx.arc(-49, -48, this.pulse, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(13, 148, 136, ${Math.max(0, 1 - this.pulse / 45)})`
      ctx.lineWidth = 1.2
      ctx.stroke()

      // Đèn SOLAS
      ctx.beginPath(); ctx.arc(-49, -49, 2, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill()
      ctx.beginPath(); ctx.arc(76, -17, 2, 0, Math.PI * 2); ctx.fillStyle = '#22c55e'; ctx.fill()

    } else if (this.kind === 'feeder-crane') {
      // ========================================================
      // 3. TÀU CONTAINER CÓ CẦN CẨU BOONG (HAI AN PHOENIX)
      // ========================================================
      // Mớn nước đỏ
      ctx.beginPath()
      ctx.moveTo(-48, 0); ctx.lineTo(44, 0); ctx.lineTo(52, -5); ctx.lineTo(-50, -5)
      ctx.closePath()
      ctx.fillStyle = '#b91c1c'
      ctx.fill()

      // Thân tàu xám công nghiệp
      ctx.beginPath()
      ctx.moveTo(-50, -5); ctx.lineTo(52, -5); ctx.lineTo(56, -15); ctx.lineTo(-52, -15)
      ctx.closePath()
      ctx.fillStyle = '#334155'
      ctx.fill()

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-51, -9, 106, 2)

      // Khối container xếp xen kẽ
      // Bay 1
      drawContainerBox(ctx, -34, -21, 16, 6, '#ea580c')
      drawContainerBox(ctx, -34, -27, 16, 6, '#0284c7')
      // Bay 2
      drawContainerBox(ctx, -10, -21, 16, 6, '#059669')
      drawContainerBox(ctx, -10, -27, 16, 6, '#d97706')
      drawContainerBox(ctx, -10, -33, 16, 6, '#1e3a8a')
      // Bay 3
      drawContainerBox(ctx, 14, -21, 16, 6, '#0284c7')
      drawContainerBox(ctx, 14, -27, 16, 6, '#db2777')

      // 2 CẦN CẨU BỐC DỠ MÀU VÀNG AN TOÀN (High-vis Yellow Deck Cranes)
      // Cẩu 1
      ctx.fillStyle = '#ca8a04'; ctx.fillRect(7, -17, 5, 4)
      ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(9, -17); ctx.lineTo(9, -34); ctx.lineTo(22, -26)
      ctx.stroke()
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 0.8
      ctx.beginPath(); ctx.moveTo(22, -26); ctx.lineTo(22, -20); ctx.stroke()

      // Cẩu 2
      ctx.fillStyle = '#ca8a04'; ctx.fillRect(32, -17, 5, 4)
      ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(34, -17); ctx.lineTo(34, -34); ctx.lineTo(47, -26)
      ctx.stroke()
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 0.8
      ctx.beginPath(); ctx.moveTo(47, -26); ctx.lineTo(47, -20); ctx.stroke()

      // Buồng lái phía đuôi
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-48, -29, 15, 14)
      ctx.fillStyle = '#0284c7'
      ctx.fillRect(-45, -26, 3, 3); ctx.fillRect(-39, -26, 3, 3)

      // Cột radar
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2
      ctx.beginPath(); ctx.moveTo(-41, -29); ctx.lineTo(-41, -40); ctx.stroke()
      ctx.beginPath()
      ctx.arc(-41, -40, this.pulse, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(13, 148, 136, ${Math.max(0, 1 - this.pulse / 45)})`
      ctx.lineWidth = 1
      ctx.stroke()

    } else if (this.kind === 'container') {
      // ========================================================
      // 4. TÀU CONTAINER TIÊU CHUẨN TỐC ĐỘ CAO (MV PACIFIC STAR)
      // ========================================================
      // Mớn nước đỏ
      ctx.beginPath()
      ctx.moveTo(-42, 0); ctx.lineTo(40, 0); ctx.lineTo(48, -5); ctx.lineTo(-44, -5)
      ctx.closePath()
      ctx.fillStyle = '#b91c1c'
      ctx.fill()

      // Thân tàu xanh đen
      ctx.beginPath()
      ctx.moveTo(-44, -5); ctx.lineTo(48, -5); ctx.lineTo(52, -14); ctx.lineTo(-46, -14)
      ctx.closePath()
      ctx.fillStyle = '#0f172a'
      ctx.fill()

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-45, -9, 96, 2)

      // 3 Khối container 2-3 tầng
      drawContainerBox(ctx, -26, -20, 15, 6, '#0284c7')
      drawContainerBox(ctx, -26, -26, 15, 6, '#ea580c')

      drawContainerBox(ctx, -8, -20, 15, 6, '#059669')
      drawContainerBox(ctx, -8, -26, 15, 6, '#1d4ed8')
      drawContainerBox(ctx, -8, -32, 15, 6, '#d97706')

      drawContainerBox(ctx, 10, -20, 15, 6, '#e11d48')
      drawContainerBox(ctx, 10, -26, 15, 6, '#0284c7')

      // Buồng lái phía đuôi
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-42, -28, 15, 14)
      ctx.fillStyle = '#0284c7'
      ctx.fillRect(-39, -25, 3, 3); ctx.fillRect(-33, -25, 3, 3)

      // Ống khói
      ctx.fillStyle = '#1e293b'; ctx.fillRect(-45, -30, 6, 16)

      // Radar
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2
      ctx.beginPath(); ctx.moveTo(-35, -28); ctx.lineTo(-35, -40); ctx.stroke()
      ctx.beginPath()
      ctx.arc(-35, -40, this.pulse, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(13, 148, 136, ${Math.max(0, 1 - this.pulse / 45)})`
      ctx.lineWidth = 1
      ctx.stroke()

    } else if (this.kind === 'container-feeder') {
      // ========================================================
      // 5. TÀU CONTAINER COSCO GLORY
      // ========================================================
      ctx.beginPath()
      ctx.moveTo(-40, 0); ctx.lineTo(38, 0); ctx.lineTo(46, -5); ctx.lineTo(-42, -5)
      ctx.closePath()
      ctx.fillStyle = '#b91c1c'
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(-42, -5); ctx.lineTo(46, -5); ctx.lineTo(50, -14); ctx.lineTo(-44, -14)
      ctx.closePath()
      ctx.fillStyle = '#1e40af' // Xanh lam đặc trưng
      ctx.fill()

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-43, -9, 92, 2)

      // Container
      drawContainerBox(ctx, -24, -20, 15, 6, '#1d4ed8')
      drawContainerBox(ctx, -24, -26, 15, 6, '#059669')

      drawContainerBox(ctx, -6, -20, 15, 6, '#d97706')
      drawContainerBox(ctx, -6, -26, 15, 6, '#c2410c')

      drawContainerBox(ctx, 12, -20, 14, 6, '#0284c7')
      drawContainerBox(ctx, 12, -26, 14, 6, '#ffffff')

      // Buồng lái
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-40, -27, 14, 13)
      ctx.fillStyle = '#0284c7'
      ctx.fillRect(-37, -24, 3, 3); ctx.fillRect(-31, -24, 3, 3)

      // Cột radar
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2
      ctx.beginPath(); ctx.moveTo(-33, -27); ctx.lineTo(-33, -39); ctx.stroke()
      ctx.beginPath()
      ctx.arc(-33, -39, this.pulse, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(13, 148, 136, ${Math.max(0, 1 - this.pulse / 45)})`
      ctx.lineWidth = 1
      ctx.stroke()

    } else if (this.kind === 'small-boat') {
      // ========================================================
      // 6. THUYỀN HOA TIÊU DẪN LUỒNG (PILOT LAUNCH)
      // ========================================================
      ctx.beginPath()
      ctx.moveTo(-16, 0); ctx.lineTo(12, 0); ctx.lineTo(18, -6); ctx.lineTo(-18, -6)
      ctx.closePath()
      ctx.fillStyle = '#b45309'
      ctx.fill()

      ctx.fillStyle = '#f8fafc'
      ctx.fillRect(-8, -12, 10, 6)

      ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2
      ctx.beginPath(); ctx.moveTo(-2, -12); ctx.lineTo(-2, -20); ctx.stroke()
      ctx.fillStyle = '#ef4444'; ctx.fillRect(-2, -20, 6, 4)

    } else if (this.kind === 'sailboat') {
      // ========================================================
      // 7. THUYỀN BUỒM TUẦN DUYÊN HẢI ÂU
      // ========================================================
      ctx.beginPath()
      ctx.moveTo(-14, 0); ctx.lineTo(10, 0); ctx.lineTo(16, -5); ctx.lineTo(-16, -5)
      ctx.closePath()
      ctx.fillStyle = '#0284c7'
      ctx.fill()

      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(0, -28); ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(1, -7); ctx.lineTo(12, -14); ctx.lineTo(1, -26)
      ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill()

      ctx.beginPath()
      ctx.moveTo(-1, -7); ctx.lineTo(-9, -15); ctx.lineTo(-1, -24)
      ctx.closePath(); ctx.fillStyle = '#f1f5f9'; ctx.fill()
    }

    // CHỈ HIỂN THỊ THẺ AIS KHI HOVER VÀO CON TÀU ĐÓ!
    if (this.isHovered) {
      const isSmall = this.kind === 'small-boat' || this.kind === 'sailboat'
      const badgeY = this.kind === 'ulcv-container' ? -78 : (this.kind === 'mega-container' ? -70 : (this.kind === 'feeder-crane' ? -62 : (isSmall ? -40 : -60)))
      drawAISBadge(ctx, 0, badgeY, this.name, this.capacity, this.details, isSmall)
    }

    ctx.restore()
  }
}

// ====================================================================
// 7. MẶT TRỜI TỎA RẠNG VÀ VỆT NẮNG LẤP LÁNH (SUN & GLINTS)
// ====================================================================
function drawSunAndRays(ctx, w, h, isDark = false) {
  const sunX = w < 640 ? w * 0.84 : w * 0.80
  const sunY = h * 0.20
  const sunRadius = Math.max(20, Math.min(36, w * 0.042))
  const beamAlphaScale = isDark ? 0.42 : 0.75

  // Vầng hào quang mặt trời / trăng dịu mắt, không lấn chữ bên trái
  const glowGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius * 3.8)
  if (isDark) {
    glowGrad.addColorStop(0, 'rgba(226, 232, 240, 0.45)')
    glowGrad.addColorStop(0.35, 'rgba(148, 163, 184, 0.16)')
    glowGrad.addColorStop(0.7, 'rgba(100, 116, 139, 0.06)')
    glowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)')
  } else {
    glowGrad.addColorStop(0, 'rgba(255, 252, 235, 0.90)')
    glowGrad.addColorStop(0.3, 'rgba(254, 240, 138, 0.35)')
    glowGrad.addColorStop(0.7, 'rgba(254, 243, 199, 0.12)')
    glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  }

  ctx.beginPath()
  ctx.arc(sunX, sunY, sunRadius * 3.8, 0, Math.PI * 2)
  ctx.fillStyle = glowGrad
  ctx.fill()

  // Quả cầu mặt trời / trăng dịu mắt
  ctx.beginPath()
  ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2)
  ctx.fillStyle = isDark ? 'rgba(241, 245, 249, 0.82)' : '#fffdf0'
  ctx.fill()

  // Các tia nắng / ánh trăng chiếu rọi
  const rayGrad = ctx.createLinearGradient(sunX, sunY, sunX - 140, h * 0.88)
  rayGrad.addColorStop(0, `rgba(255, 250, 220, ${(0.28 * beamAlphaScale).toFixed(3)})`)
  rayGrad.addColorStop(0.4, `rgba(255, 245, 200, ${(0.12 * beamAlphaScale).toFixed(3)})`)
  rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')

  ctx.save()
  // Tia sáng 1
  ctx.beginPath()
  ctx.moveTo(sunX, sunY)
  ctx.lineTo(sunX - Math.min(240, w * 0.32), h * 0.88)
  ctx.lineTo(sunX - Math.min(150, w * 0.20), h * 0.88)
  ctx.closePath()
  ctx.fillStyle = rayGrad
  ctx.fill()

  // Tia sáng 2
  ctx.beginPath()
  ctx.moveTo(sunX, sunY)
  ctx.lineTo(sunX - Math.min(100, w * 0.14), h * 0.88)
  ctx.lineTo(sunX - Math.min(20, w * 0.03), h * 0.88)
  ctx.closePath()
  ctx.fillStyle = rayGrad
  ctx.fill()

  // Tia sáng 3
  ctx.beginPath()
  ctx.moveTo(sunX, sunY)
  ctx.lineTo(sunX + Math.min(60, w * 0.08), h * 0.88)
  ctx.lineTo(sunX + Math.min(160, w * 0.22), h * 0.88)
  ctx.closePath()
  ctx.fillStyle = rayGrad
  ctx.fill()

  // Ánh sáng kim cương lấp lánh trên mặt nước (Specular Sparkles)
  const glintY = h * 0.72
  for (let i = 0; i < 22; i++) {
    const glintX = sunX - 150 + (i * 15) + Math.sin(time * 0.05 + i) * 6
    const glintAlpha = (Math.sin(time * 0.08 + i * 2) * 0.5 + 0.5) * 0.75
    ctx.beginPath()
    ctx.ellipse(glintX, glintY + (i % 3) * 6, 9, 1.8, 0, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255, 255, 240, ${glintAlpha})`
    ctx.shadowBlur = 4
    ctx.shadowColor = '#fef08a'
    ctx.fill()
    ctx.shadowBlur = 0
  }

  ctx.restore()
}

// ====================================================================
// 8. VẼ ĐƯỜNG CONG SÓNG MƯỢT BẰNG BEZIER VÀ VÂN SÓNG NƯỚC THỦY TINH
// ====================================================================
function drawSmoothOceanWave(ctx, layer, idx, w, h, t) {
  const baseY = h * layer.baseYRatio

  // 1. Tạo Gradient nước sâu cao cấp
  const grad = ctx.createLinearGradient(0, baseY - layer.amplitude * 1.8, 0, h)
  grad.addColorStop(0, layer.gradTop)
  grad.addColorStop(0.35, layer.gradMid)
  grad.addColorStop(1, layer.gradBottom)

  // 2. Tính toán các điểm trên sóng với độ phân giải cao
  const points = []
  const step = 6 // Bước 6px cho đường cong cực mịn
  for (let x = -step; x <= w + step * 2; x += step) {
    const y = getOceanWave(x, t, layer, h)
    points.push({ x, y })
  }

  // 3. Vẽ thân sóng bằng đường cong Bezier mềm mại (Quadratic Spline)
  ctx.beginPath()
  ctx.moveTo(points[0].x, h)
  ctx.lineTo(points[0].x, points[0].y)

  for (let i = 0; i < points.length - 1; i++) {
    const xc = (points[i].x + points[i + 1].x) / 2
    const yc = (points[i].y + points[i + 1].y) / 2
    ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc)
  }
  ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y)
  ctx.lineTo(points[points.length - 1].x, h)
  ctx.closePath()
  ctx.fillStyle = grad
  ctx.fill()

  // 4. Vẽ VÂN SÓNG NƯỚC NỘI BỘ (Inner Water Ribbon) tạo độ sâu ngọc bích
  if (layer.hasInnerRibbon) {
    ctx.beginPath()
    const ribbonOffset = 7 + idx * 3
    ctx.moveTo(points[0].x, points[0].y + ribbonOffset)
    for (let i = 0; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2
      const yc = (points[i].y + points[i + 1].y) / 2 + ribbonOffset
      ctx.quadraticCurveTo(points[i].x, points[i].y + ribbonOffset, xc, yc)
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)'
    ctx.lineWidth = 1.2
    ctx.stroke()
  }

  // 5. Viền bọt sóng sáng đỉnh ngọn (Crisp Crest Foam Line)
  ctx.beginPath()
  ctx.moveTo(points[0].x, points[0].y)
  for (let i = 0; i < points.length - 1; i++) {
    const xc = (points[i].x + points[i + 1].x) / 2
    const yc = (points[i].y + points[i + 1].y) / 2
    ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc)
  }
  ctx.strokeStyle = layer.crestStroke
  ctx.lineWidth = idx === 2 ? 2.4 : 1.6
  ctx.stroke()

  // Vầng phát sáng ánh nước biển (Sub-surface Caustic Glow)
  ctx.strokeStyle = layer.crestGlow
  ctx.lineWidth = idx === 2 ? 5.5 : 3.8
  ctx.stroke()

  // 6. Ngẫu nhiên sinh bọt sóng lăn tăn ở đỉnh
  if (Math.random() < 0.03) {
    const randIdx = Math.floor(Math.random() * points.length)
    const pt = points[randIdx]
    foamParticles.push(new FoamSparkle(pt.x, pt.y + (Math.random() * 4 - 2), idx))
  }
}

// Khởi tạo các thực thể
let clouds = []
let seagulls = []
let fishes = []
let boats = []

const resizeCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas || !canvas.parentElement) return
  const rect = canvas.parentElement.getBoundingClientRect()
  canvas.width = rect.width
  canvas.height = rect.height

  // Mây trôi
  clouds = [
    new Cloud(canvas.width, canvas.height),
    new Cloud(canvas.width, canvas.height),
    new Cloud(canvas.width, canvas.height)
  ]

  // Hải âu
  seagulls = [
    new Seagull(canvas.width, canvas.height),
    new Seagull(canvas.width, canvas.height),
    new Seagull(canvas.width, canvas.height),
    new Seagull(canvas.width, canvas.height)
  ]

  // Cá bơi
  fishes = [
    new OceanFish(),
    new OceanFish(),
    new OceanFish(),
    new OceanFish(),
    new OceanFish()
  ]

  // Thuyền
  boats = [
    // TẦNG 0 (Xa nhất - luồng sâu đại dương):
    // 1. Siêu tàu container khổng lồ 24.000 TEU VNS TITAN (To lớn nhất hạm đội)
    new VesselEntity(0, 80, '🚢 VNS TITAN', 'ulcv-container', 1.38, 0.40, '24.000 TEU', 'IMO 9892110 · 19.4 kts · Luồng Cái Mép'),
    // 2. Thuyền hoa tiêu dẫn đường nhỏ (Tạo độ tương phản kích thước khổng lồ của tàu container)
    new VesselEntity(0, 620, '🛶 Pilot Vũng Tàu 08', 'small-boat', 0.85, 0.58, 'Hoa tiêu VTS', 'Kênh VHF 16'),
    // 3. Tàu container cỡ lớn trang bị cẩu hàng HAI AN PHOENIX
    new VesselEntity(0, 1080, '🏗️ HAI AN PHOENIX', 'feeder-crane', 1.18, 0.45, '4.500 TEU', 'IMO 9452187 · 15.2 kts · Cập Cát Lái'),

    // TẦNG 1 (Tầng giữa - luồng chính):
    // 4. Siêu tàu container 18.500 TEU EVER FORTUNE
    new VesselEntity(1, 420, '🚢 EVER FORTUNE', 'mega-container', 1.28, 0.48, '18.500 TEU', 'IMO 9811002 · 16.8 kts · Vũng Tàu VTS'),
    // 5. Tàu container COSCO GLORY 6.800 TEU
    new VesselEntity(1, 1160, '🚢 COSCO GLORY', 'container-feeder', 1.12, 0.50, '6.800 TEU', 'IMO 9732890 · 14.8 kts · Luồng Vũng Tàu'),

    // TẦNG 2 (Tầng gần nhất - luồng cảng nước nông):
    // 6. Tàu container MV PACIFIC STAR 9.200 TEU
    new VesselEntity(2, 160, '🚢 MV PACIFIC STAR', 'container', 1.15, 0.54, '9.200 TEU', 'IMO 9481231 · 14.6 kts · Luồng Soài Rạp'),
    // 7. Thuyền buồm tuần tra ven bờ
    new VesselEntity(2, 860, '⛵ Tuần duyên Hải Âu', 'sailboat', 0.82, 0.62, 'Tuần tra biển', 'Hải đoàn 18')
  ]
}

const animate = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const w = canvas.width
  const h = canvas.height

  time += 1
  ctx.clearRect(0, 0, w, h)

  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')

  // 1. Mặt trời & Ánh nắng chiếu rọi
  drawSunAndRays(ctx, w, h, isDark)

  // 2. Mây trôi lững lờ
  clouds.forEach(cloud => {
    cloud.update(w)
    cloud.draw(ctx, isDark)
  })

  // 3. Chim hải âu chao lượn
  seagulls.forEach(gull => {
    gull.update(w, h)
    gull.draw(ctx)
  })

  // 4. Kiểm tra tương tác chuột Hover trên từng con tàu
  let anyHovered = false
  boats.forEach(boat => {
    if (mouse.active && boat.checkHover(mouse.x, mouse.y, time, h)) {
      anyHovered = true
    } else {
      boat.isHovered = false
    }
  })

  if (canvasRef.value) {
    canvasRef.value.style.cursor = anyHovered ? 'pointer' : 'default'
  }

  // 5. Vẽ 3 tầng sóng biển Bezier siêu mịn với vân sóng ngọc bích & tàu biển
  waveLayers.forEach((layer, idx) => {
    drawSmoothOceanWave(ctx, layer, idx, w, h, time)

    // Vẽ tất cả thuyền nổi ở tầng sóng tương ứng
    const layerBoats = boats.filter(b => b.layerIndex === idx)
    layerBoats.forEach(boat => {
      boat.update(w, time, h)
      boat.draw(ctx, time, h)
    })
  })

  // 6. Bọt sóng lăn tăn
  for (let i = foamParticles.length - 1; i >= 0; i--) {
    const fp = foamParticles[i]
    fp.update()
    fp.draw(ctx)
    if (fp.life <= 0) foamParticles.splice(i, 1)
  }

  // 7. Cá bơi lội & nhảy sóng
  fishes.forEach(fish => {
    fish.update(w, h)
    fish.draw(ctx, time, h)
  })

  animationFrameId = requestAnimationFrame(animate)
}

const handleMouseMove = (e) => {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
  mouse.active = true
}

const handleMouseLeave = () => {
  mouse.x = -9999
  mouse.y = -9999
  mouse.active = false
  boats.forEach(b => { b.isHovered = false })
  if (canvasRef.value) canvasRef.value.style.cursor = 'default'
}

onMounted(() => {
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
  animate()
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas)
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<template>
  <div class="maritime-canvas-wrapper">
    <canvas
      ref="canvasRef"
      class="maritime-canvas"
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
    ></canvas>
  </div>
</template>

<style scoped>
.maritime-canvas-wrapper {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: auto; /* Cho phép nhận sự kiện di chuột và hover */
  overflow: hidden;
  z-index: 1;
  /* Làm tán mờ dần (feather) đáy canvas để không bao giờ có đường ranh giới cắt ngang sắc nhọn */
  mask-image: linear-gradient(to bottom, #000 0%, #000 78%, rgba(0, 0, 0, 0.6) 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 78%, rgba(0, 0, 0, 0.6) 90%, transparent 100%);
}

.maritime-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: default;
}
</style>
