# Validation Report — SeaPulse 3D Port & Vessel Digital Twin

## 1. Environment & Tool Probe
- Probed via `3dviz-pro-max/skills/3dviz-pro-max/scripts/host-probe.py`:
  - OS: Linux x86_64
  - Blender: not found (`quality_ceiling: T2` for shipped kits; procedural Three.js pipeline used)
  - Python Playwright: not installed (`null`), `chromium_installed: true`
  - Browser MCP (`chrome_devtools`): unavailable in this session

## 2. Checks Executed & Observed Results
1. **Design System & Typography Audit** (`npm run audit:type` / `node scripts/audit-typography.mjs`):
   - **Passed (100% compliant)**: Zero hardcoded `font-size` violations, zero negative `letter-spacing` on `< 24px` Vietnamese copy, and strict `var(--font-sans)` / `var(--font-mono)` compliance across `src/`.
2. **Production Bundle Build** (`npm run build` / Vite `6.4.6`):
   - **Passed (0 errors)**: `106 modules transformed`, built `dist/` cleanly in `3.88s`.
3. **Authoritative Kinematic Solver Invariants** (Node verification across 200 samples `u ∈ [0, 1)`):
   - **Passed**: `trolleyZ` stays within `[-15.00, +4.20] m`; when `containerOwner === 'spreader'`, active container `z` matches `trolleyZ` and `y + 2.65 === spreaderY`; when `containerOwner === 'agv'`, active container `x` matches `agvX` and rests flush on `y = 4.55 m`; when `containerOwner === 'ship'`, active container rests flush on `y = 7.60 m` (Bay 04 Tier 2).
4. **Three.js Scene Graph Construction & Lifecycle** (Node verification with `three@0.180.0`):
   - **Passed**: Constructed ocean, vessel (`VNS PACIFIC`), quay, STS-01 crane, active container, AGV-07, VTS tower, and IALA buoys (`344` meshes, `340` raycast-tagged, `7` cutaway shell meshes, `9` registered practical lights). Verified finite vertices, render mode switches (`pbr`, `cutaway`, `wireframe`), lighting mode switches (`dusk`, `daylight`, `night`), and clean `dispose()`.
5. **Bilingual i18n Parity** (`src/locales/vi.js` vs `src/locales/en.js`):
   - **Passed**: All `39` `port3d.*` keys and all `7` inspectable entity records match identically across VI and EN.

## 3. Observed Limitations & Unverified Items
- **Live WebGL Visual Frame Inspection**: Not executed in this session because `chrome_devtools` MCP is unavailable and Python Playwright is not installed (`capture.py` requires Playwright). Visual framing, shadow bias, material contrast under ACES Filmic, and responsive HUD behavior should be visually verified by opening the app in Chrome (`npm run dev`, then navigating to **Mô hình 3D** / `?tab=twin3d`).
- **Procedural Textures in Node Test**: Node scene-graph test verified geometry, transforms, state switching, and disposal using stub `DataTexture` inputs because `HTMLCanvasElement.getContext('2d')` runs in the browser DOM (`textures.js` itself was compiled by Vite and awaits browser canvas execution).

