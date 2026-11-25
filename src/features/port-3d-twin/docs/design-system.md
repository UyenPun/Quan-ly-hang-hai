# Design System — SeaPulse 3D Port & Vessel Digital Twin

## 1. Intent & Visual Direction
- **Subject**: Cai Mep Deepwater Container Terminal (`Quay B1`), berthed 4,500 TEU feeder vessel `M/V VNS PACIFIC`, articulated Ship-to-Shore gantry crane `STS-01`, autonomous yard tractor `AGV-07`, coastal VTS radar lighthouse, and IALA channel buoys.
- **Visual Language**: Adapted from `knowledge.style-stylized-realism` (`ACESFilmicToneMapping`, deliberate bevels/silhouettes, binary metalness `0` or `1`/`0.82-0.92`, roughness separation `0.14–0.92`) integrated with SeaPulse's Clean Maritime Enterprise UI tokens (`tokens.css`).
- **World Scale**: `1 unit = 1 meter` (`LOA = 62 m`, `Beam = 12.8 m`, `Quay Length = 96 m`, `STS Boom Height = 21.5 m`).

## 2. Lighting & Atmospheric Rigs (Catalog-Grounded)
All three selectable lighting modes reuse and scale `3dviz-pro-max` catalog defaults:
1. **Golden Dusk (`dusk`)** — `knowledge.lighting-mood-dusk-golden-hour`:
   - Warm low sun (`#ffb46b`, intensity `3.1`, elevation `9°`, azimuth `242°`, `castShadow: true`) vs cool sky fill (`#7698d4` / `#4a3a2a`, `0.58`) + warm rim (`#ffd9a8`, `0.85`).
   - Sky dome zenith `#2e4172`, horizon `#f2a55c`, fog density `0.0046` (rescaled from `0.02` for 120 m harbor extent), exposure `0.94`.
2. **Daylight (`daylight`)** — `knowledge.lighting-mood-overcast-soft` + `style-stylized-realism`:
   - Crisp daylight (`#fff3df`, `2.35`, elevation `44°`, `castShadow: true`) + sky hemisphere (`#c2d8f0` / `#5d574f`, `0.95`) + `RoomEnvironment` IBL (`0.38`).
3. **Night Watch (`night`)** — `knowledge.lighting-mood-night-lantern`:
   - Cool moonlight silhouette (`#9fb4ff`, `0.24`, `castShadow: false`) + deep navy gradient (`#060c1a` -> `#142442`), exposure `1.14`.
   - Physical `decay = 2` PointLights aligned to emissive fixtures on 4 quay floodlight masts, STS-01 boom worklight, vessel masthead lamp, VTS beacon lantern, and IALA flashing buoys.

## 3. Procedural Material & Surface Separation
Every surface uses seeded procedural canvas textures (`three/textures.js`) with zero remote network assets:
- **ISO Containers**: 14-rib trapezoidal heightfield -> Sobel normal map + roughness map (`0.42–0.76`).
- **Marine Concrete Quay**: 4×4 slab expansion joints + multi-octave fBm grit (`roughness 0.74–0.95`).
- **Marine Steel Hull & Crane**: anisotropic brushed plate seams (`normalScale 0.35–0.40`).
- **Ocean Water**: dual-scroll multi-harmonic ripple normal maps (`#134e6f`, `roughness 0.18`).

## 4. Authoritative State & Kinematics
- `solveCraneAndAgvState(cycle)` (`port3d.service.js`) is the single source of truth for `trolleyZ`, `spreaderY`, `twistlockLocked`, `containerOwner`, `containerPos`, and `agvX`.
- Hoist cables scale dynamically between trolley sheaves (`y = 20.65`) and spreader top (`spreaderY + 0.18`).
- `Hull Cutaway` mode turns starboard shell and deck hatch covers translucent (`opacity: 0.22`) to reveal internal cargo holds, cell guides, and below-deck containers.

