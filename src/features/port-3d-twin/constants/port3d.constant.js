// src/features/port-3d-twin/constants/port3d.constant.js
// Catalog-grounded constants adapted from 3dviz-pro-max (lighting, style, camera, kinematics).

export const LIGHTING_MODES = [
  { id: 'dusk', labelKey: 'port3d.lighting.dusk', icon: '🌅' },
  { id: 'daylight', labelKey: 'port3d.lighting.daylight', icon: '☀️' },
  { id: 'night', labelKey: 'port3d.lighting.night', icon: '🌙' }
]

export const RENDER_MODES = [
  { id: 'pbr', labelKey: 'port3d.renderMode.pbr', icon: '🎨' },
  { id: 'cutaway', labelKey: 'port3d.renderMode.cutaway', icon: '🔍' },
  { id: 'wireframe', labelKey: 'port3d.renderMode.wireframe', icon: '📐' }
]

/**
 * Adapted from 3dviz-pro-max catalog profiles:
 * - dusk: knowledge.lighting-mood-dusk-golden-hour + knowledge.style-stylized-realism
 * - daylight: knowledge.lighting-mood-overcast-soft + knowledge.style-stylized-realism
 * - night: knowledge.lighting-mood-night-lantern (moonlight + decay=2 practicals)
 * Fog density is scaled proportionally for the ~120 m harbor diorama world scale.
 */
export const LIGHTING_PROFILES = {
  dusk: {
    id: 'dusk',
    sourceRecord: 'knowledge.lighting-mood-dusk-golden-hour',
    toneMapping: 'ACESFilmicToneMapping',
    exposure: 0.94,
    sky: { zenith: '#2e4172', horizon: '#f2a55c', sunGlow: '#ffd499' },
    fog: { color: '#e6ae7a', density: 0.0046 },
    key: { color: '#ffb46b', intensity: 3.1, elevationDeg: 9, azimuthDeg: 242, castShadow: true },
    fill: { skyColor: '#7698d4', groundColor: '#4a3a2a', intensity: 0.58 },
    rim: { color: '#ffd9a8', intensity: 0.85, elevationDeg: 14, azimuthDeg: 62 },
    environmentIntensity: 0.28,
    practicalsIntensity: 0.25,
    sunVisible: true
  },
  daylight: {
    id: 'daylight',
    sourceRecord: 'knowledge.lighting-mood-overcast-soft',
    toneMapping: 'ACESFilmicToneMapping',
    exposure: 1.0,
    sky: { zenith: '#4c7fb8', horizon: '#dce7f3', sunGlow: '#fff9eb' },
    fog: { color: '#d4e0ec', density: 0.0036 },
    key: { color: '#fff3df', intensity: 2.35, elevationDeg: 44, azimuthDeg: 222, castShadow: true },
    fill: { skyColor: '#c2d8f0', groundColor: '#5d574f', intensity: 0.95 },
    rim: { color: '#d4e6ff', intensity: 0.65, elevationDeg: 20, azimuthDeg: 48 },
    environmentIntensity: 0.38,
    practicalsIntensity: 0.0,
    sunVisible: true
  },
  night: {
    id: 'night',
    sourceRecord: 'knowledge.lighting-mood-night-lantern',
    toneMapping: 'ACESFilmicToneMapping',
    exposure: 1.14,
    sky: { zenith: '#060c1a', horizon: '#142442', sunGlow: '#9fb4ff' },
    fog: { color: '#0c162a', density: 0.0056 },
    key: { color: '#9fb4ff', intensity: 0.24, elevationDeg: 24, azimuthDeg: 40, castShadow: false },
    fill: { skyColor: '#16233f', groundColor: '#241a12', intensity: 0.18 },
    rim: { color: '#5b78b3', intensity: 0.16, elevationDeg: 18, azimuthDeg: 225 },
    environmentIntensity: 0.14,
    practicalsIntensity: 1.0,
    sunVisible: false
  }
}

export const CAMERA_LIMITS = {
  fovDeg: 40,
  minPolarDeg: 12,
  maxPolarDeg: 87,
  minDist: 10,
  maxDist: 130
}

/**
 * World layout anchors (1 unit = 1 meter):
 * - Quay pier apron: x in [-52, 42], z in [-34, -6], deck y = 3.2
 * - Vessel VNS PACIFIC: center (-2, 0, 1.6), length 62 m, beam 12.8 m
 * - STS-01 Crane: x = 4.0, waterside rail z = -9.0, landside rail z = -21.0
 * - AGV lane: z = -15.0
 * - VTS Radar Tower: (-52, 0, 22)
 */
export const CAMERA_VIEWS = {
  overview: {
    id: 'overview',
    labelKey: 'port3d.views.overview',
    position: [46, 28, 48],
    target: [-2, 6.5, -4]
  },
  vessel: {
    id: 'vessel',
    labelKey: 'port3d.views.vessel',
    position: [26, 12.5, 25],
    target: [-4, 5.8, 1.6]
  },
  crane: {
    id: 'crane',
    labelKey: 'port3d.views.crane',
    position: [25, 19, 17],
    target: [4, 12.5, -5.5]
  },
  quay: {
    id: 'quay',
    labelKey: 'port3d.views.quay',
    position: [-20, 11, -24],
    target: [3, 5.0, -13]
  },
  vts: {
    id: 'vts',
    labelKey: 'port3d.views.vts',
    position: [-26, 15, 44],
    target: [-46, 10, 22]
  },
  top: {
    id: 'top',
    labelKey: 'port3d.views.top',
    position: [-2, 74, 14],
    target: [-2, 2, -4]
  }
}

export const CRANE_PHASES = [
  {
    id: 'approach',
    start: 0.0,
    end: 0.15,
    labelVi: 'Xe con tiếp cận vịnh tàu Bay 04',
    labelEn: 'Trolley positioning over Ship Bay 04'
  },
  {
    id: 'lock',
    start: 0.15,
    end: 0.32,
    labelVi: 'Hạ khung Spreader & khóa gù Twistlock',
    labelEn: 'Lowering Spreader & engaging Twistlocks'
  },
  {
    id: 'hoist',
    start: 0.32,
    end: 0.50,
    labelVi: 'Nâng Container 40ft rời hầm tàu',
    labelEn: 'Hoisting 40ft Container clear of hatch'
  },
  {
    id: 'trolley',
    start: 0.50,
    end: 0.68,
    labelVi: 'Chuyển ngang vào làn bến AGV',
    labelEn: 'Traversing container to Quay AGV lane'
  },
  {
    id: 'lower',
    start: 0.68,
    end: 0.85,
    labelVi: 'Hạ chính xác lên rơ-moóc AGV-07',
    labelEn: 'Landing container onto AGV-07 chassis'
  },
  {
    id: 'release',
    start: 0.85,
    end: 1.0,
    labelVi: 'Nhả khóa & thu hồi khung chụp',
    labelEn: 'Releasing locks & retracting Spreader'
  }
]

export const INSPECTABLE_CATALOG = {
  vessel: {
    id: 'vessel',
    categoryVi: 'Hero 01 · Tàu Biển',
    categoryEn: 'Hero 01 · Container Vessel',
    title: 'M/V VNS PACIFIC',
    badge: 'IMO 9481231',
    badgeVariant: 'info',
    cameraView: 'vessel',
    summaryVi: 'Tàu chở container 4.500 TEU đang cập cầu cảng B1 với mũi quả lê, chân vịt đồng 4 cánh, buồng lái 5 tầng và hầm hàng có thể mở mặt cắt.',
    summaryEn: '4,500 TEU feeder container ship berthed at Quay B1 with bulbous bow, 4-blade bronze propeller, 5-tier bridge, and inspectable cargo holds.',
    specs: [
      { labelVi: 'Tải trọng / Sức chở', labelEn: 'Capacity', value: '4,500 TEU · 52,400 DWT' },
      { labelVi: 'Kích thước mô hình', labelEn: 'Model Dimensions', value: '62.0 m × 12.8 m (Draft 2.2 m)' },
      { labelVi: 'Trạng thái neo đậu', labelEn: 'Berth Status', value: 'Berthed · Port Side Alongside' },
      { labelVi: 'Mớn nước / Tốc độ', labelEn: 'Draft / SOG', value: '10.4 m · 0.0 kts (Moored)' }
    ]
  },
  crane: {
    id: 'crane',
    categoryVi: 'Hero 02 · Cơ Giới Cảng',
    categoryEn: 'Hero 02 · Quay Gantry',
    title: 'STS Gantry Crane #01',
    badge: '65T SWL',
    badgeVariant: 'warning',
    cameraView: 'crane',
    summaryVi: 'Cẩu bờ khung giàn A-frame với tay cần vươn qua mạn tàu, xe con chạy ray, 4 cáp tời đồng bộ và khung chụp Spreader khóa gù tự động.',
    summaryEn: 'Articulated Ship-to-Shore gantry crane with waterside boom, traversing trolley, 4 synchronized hoist cables, and twistlock spreader.',
    specs: [
      { labelVi: 'Sức nâng thiết kế', labelEn: 'Safe Working Load', value: '65 Tonnes (Twin-Lift)' },
      { labelVi: 'Tầm với ngoài cầu', labelEn: 'Waterside Outreach', value: '25.0 m (Covers Full Beam)' },
      { labelVi: 'Chiều cao dầm cần', labelEn: 'Boom Girder Height', value: '21.5 m above Chart Datum' },
      { labelVi: 'Khớp động học', labelEn: 'Coupled Kinematics', value: 'Trolley Z ↔ Hoist Y ↔ Lock' }
    ]
  },
  container: {
    id: 'container',
    categoryVi: 'Hàng Hóa · Container ISO',
    categoryEn: 'Cargo · ISO 40ft HC',
    title: 'SPCU-482910-4 (40ft HC)',
    badge: 'LIVE TRANSFER',
    badgeVariant: 'success',
    cameraView: 'crane',
    summaryVi: 'Container thép dập sóng 40ft High-Cube được gắn chặt theo trạng thái động học: từ vịnh tàu Bay 04 → Spreader → Rơ-moóc AGV-07.',
    summaryEn: 'Corrugated 40ft High-Cube container bound to authoritative parent state: Ship Bay 04 → Spreader → AGV-07 Chassis.',
    specs: [
      { labelVi: 'Chuẩn kích thước', labelEn: 'ISO Standard', value: '40ft High-Cube (1CC)' },
      { labelVi: 'Vật liệu bề mặt', labelEn: 'Procedural Surface', value: 'Corrugated Steel (Sobel Normal)' },
      { labelVi: 'Trọng lượng hàng', labelEn: 'Gross Weight', value: '28.4 Tonnes · Reefer Safe' },
      { labelVi: 'Vị trí nguồn → đích', labelEn: 'Origin → Target', value: 'Bay 04 Row 02 → AGV-07' }
    ]
  },
  agv: {
    id: 'agv',
    categoryVi: 'Vận Tải Tự Hành',
    categoryEn: 'Terminal Logistics',
    title: 'Yard Tractor AGV-07',
    badge: 'AUTO LANE',
    badgeVariant: 'info',
    cameraView: 'quay',
    summaryVi: 'Xe kéo tự hành AGV chạy dọc làn cầu cảng, đồng bộ dừng chờ dưới cổng cẩu STS-01 để tiếp nhận container từ tàu.',
    summaryEn: 'Autonomous terminal tractor traversing the quay apron lane and holding precisely under STS-01 for synchronized container handoff.',
    specs: [
      { labelVi: 'Làn hoạt động', labelEn: 'Apron Lane', value: 'Quay Lane B1 (z = -15.0 m)' },
      { labelVi: 'Hệ thống truyền động', labelEn: 'Drive System', value: '6×4 Electric Terminal Chassis' },
      { labelVi: 'Tải trọng rơ-moóc', labelEn: 'Payload Rating', value: '1× 40ft or 2× 20ft ISO' },
      { labelVi: 'Đồng bộ cẩu STS', labelEn: 'Crane Sync', value: 'Interlocked Wait Zone' }
    ]
  },
  vts: {
    id: 'vts',
    categoryVi: 'Đài Kiểm Soát VTS',
    categoryEn: 'Coastal VTS Station',
    title: 'Trạm Radar VTS Cái Mép',
    badge: '161.975 MHz',
    badgeVariant: 'success',
    cameraView: 'vts',
    summaryVi: 'Tháp radar bờ biển trên đê chắn sóng, trang bị anten parabol quay 360°, đèn hiệu đỉnh tháp và cảm biến giám sát luồng AIS.',
    summaryEn: 'Breakwater VTS radar & lighthouse tower equipped with rotating coastal surveillance radar, navigation lantern, and AIS relay.',
    specs: [
      { labelVi: 'Độ cao đỉnh tháp', labelEn: 'Tower Elevation', value: '21.5 m MSL' },
      { labelVi: 'Tần số giám sát', labelEn: 'VHF / AIS Band', value: 'Ch.16 · 161.975 / 162.025 MHz' },
      { labelVi: 'Tầm quét radar', labelEn: 'Radar Coverage', value: '24 NM X-Band Solid State' },
      { labelVi: 'Ánh sáng ban đêm', labelEn: 'Night Optics', value: '2700K Practical Decay=2' }
    ]
  },
  buoys: {
    id: 'buoys',
    categoryVi: 'Báo Hiệu Hàng Hải IALA',
    categoryEn: 'IALA Maritime Aids',
    title: 'Phao Luồng IALA Region A',
    badge: 'CHANNEL AID',
    badgeVariant: 'neutral',
    cameraView: 'vts',
    summaryVi: 'Hệ thống phao tiêu mạn trái (đỏ) và mạn phải (xanh) nhấp nháy đồng bộ và nhấp nhô theo sóng biển thực tế tại cửa luồng.',
    summaryEn: 'Port (Red) and Starboard (Green) IALA buoys bobbing on ocean swell harmonics with rhythmic night beacons.',
    specs: [
      { labelVi: 'Chuẩn báo hiệu', labelEn: 'IALA System', value: 'Region A (Port Red / Stbd Green)' },
      { labelVi: 'Dao động sóng', labelEn: 'Wave Response', value: 'Heave & Pitch Coupled to Swell' },
      { labelVi: 'Chu kỳ chớp đèn', labelEn: 'Light Characteristic', value: 'Fl(2) 4.0s Synchronized' },
      { labelVi: 'Vị trí kênh luồng', labelEn: 'Channel Gate', value: 'Cái Mép Approach Fairway' }
    ]
  },
  quay: {
    id: 'quay',
    categoryVi: 'Hạ Tầng Cầu Cảng',
    categoryEn: 'Marine Terminal Pier',
    title: 'Cầu Cảng B1 · Cái Mép',
    badge: 'BERTH B1',
    badgeVariant: 'info',
    cameraView: 'quay',
    summaryVi: 'Bến container bê tông cốt thép trên hệ cọc biển, đệm va cao su, bích neo gang đúc cùng dây buộc tàu võng catenary và bãi tập kết container.',
    summaryEn: 'Pile-supported concrete container terminal deck with rubber fenders, cast-iron bollards, catenary mooring lines, and stacked container yard.',
    specs: [
      { labelVi: 'Chiều dài bến', labelEn: 'Berth Length', value: '96.0 m (Model) · 320 m (Real)' },
      { labelVi: 'Cao độ mặt bến', labelEn: 'Deck Elevation', value: '+3.20 m Chart Datum' },
      { labelVi: 'Bề mặt vật liệu', labelEn: 'Surface Maps', value: 'Procedural Concrete & Joints' },
      { labelVi: 'Hệ thống chiếu sáng', labelEn: 'Quay Lighting', value: '4× Floodlight Masts (2700K)' }
    ]
  }
}
