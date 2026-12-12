# Cozy Footsteps — `@pixi/3d` Performance & Visual Benchmark Log

**Test Devices:**
- **Laptop:** Desktop/WebGL2 & WebGPU browser
- **Phone:** **Redmi Note 8 Pro** (MediaTek Helio G90T, Mali-G76 MC4 GPU, Android 11, ~2.75 DPR)

---

## Phase 1: Full Floating Island Stress Test (Grass, Bloom, SSAO, Shadows, Particles)

### Goal
Test whether `@pixi/3d` (`0.1.0` on `pixi.js@^8.23.0`) can push a full 3D cozy environment on a 2019 mid-range Android 11 phone.

### What Was Built
- Created `src/components/FloatingIsland3DStressTest.vue` and mounted it in `src/views/HomeView.vue`.
- **Scene contents:**
  - Floating grassy cliff island (`CylinderGeometry` + `ConeGeometry` layers)
  - Cozy timber cabin with emissive glowing windows, `PointLight`, and rising chimney smoke (`ParticleSystem3D`)
  - Spinning 4-blade solarpunk windmill with emissive mint beacon
  - Reflective pond (`clearcoat`), stone rim, lilypads, and stepping-stone path
  - Outdoor patio table, cushioned stools, glowing table lamp (`PointLight`), and street lantern (`PointLight`)
  - 8 stylized low-poly pine/oak trees casting real directional shadows
  - 6 orbiting multi-puff 3D cloud clusters
  - Floating golden fireflies/pollen (`ParticleSystem3D`)
  - **Swaying 3D grass meadow (`BatchedMesh3D`):** up to **8,000** crossed 2-blade grass tufts (`16,000` triangles) animated with a traveling wind wave via direct `matrices` float writes
- **Post-processing & lighting:** `DirectionalLight` (`castShadow`), `Hemisphere` environment, linear fog, ACES tone mapping, `SsaoEffect`, `BloomEffect`, and `OrbitCamera`.
- **Live HUD:** Real-time FPS, frame time (`ms`), backend (`WebGL2` / `WebGPU`), canvas resolution, and collapsible `3D Lab` panel.

### Phone Test Results (Redmi Note 8 Pro)
- **At `1.0x` resolution (`view3d.resolution = 1`):**
  - **3DS Lite** (2,000 grass, low shadows, no bloom/SSAO): **Constant 60 FPS**
  - **Cozy Mid** (`~16,300` tris: 4,500 swaying grass + Bloom + Medium 1024px shadows + Particles + 3 PointLights): **Constant 60 FPS**
  - **MAX PUSH** (`~23,300` tris: 8,000 grass + Bloom + SSAO + High 2048px shadows): **30+ FPS** (with 20 FPS 1% lows)
- **At `Full DPR` (~2.75×):** Even 3DS Lite dipped to **25 FPS** (2.75² = 7.56× more pixels to shade).
- **UI Overlay Discovery (`backdrop-blur-md`):**
  - Opening `3D Lab` (which had `backdrop-blur-md`) tanked FPS and kept it low (e.g. Cozy Mid dropped to ~45 FPS; 3DS Lite dropped ~4 FPS).
  - *Cause:* CSS `backdrop-filter: blur()` over an animated WebGL canvas forces Android WebView to copy and blur the framebuffer every frame.
  - *Fix:* Removed `backdrop-blur-*` from overlays over the 3D canvas (using `bg-white/95` instead).

---

## Phase 2: 3DS-Style Unlit Isometric Room (80 → 200 Real KayKit Models)

### Goal
Test a real-world decorated isometric room with **50–80**, then **200** actual textured furniture models using pure 3DS-style unlit textures (no PBR, no lighting, no shadows).

### What Was Added
- Downloaded **36 KayKit Furniture Bits 1.0 (CC0)** `.gltf` + `.bin` models and their single shared gradient atlas (`furniturebits_texture.png`) into `public/models/kaykit/`.
- Rebuilt `FloatingIsland3DStressTest.vue` as a `12×12` orthographic isometric cutaway room (`FlatMaterial` floor/walls/baseboards) with **80** and then **200** placed `Model3D` furniture instances sharing **one `FlatMaterial`** (`furniturebits_texture.png`).
- Added live triangle counter and toggles for **80 / 120 / 160 / 200** items, **Unlit 3DS / Unlit+Ink / Lit PBR**, **Iso Ortho / Persp**, **1.0x Res / Full DPR**, and **WebGL2 / WebGPU**.

### Phone Test Results (Redmi Note 8 Pro)
- **80 models (all max settings):** **Locked 60 FPS**
- **200 models (all maxed out, `1.0x` res):** **Still locked 60 FPS**

---

## Phase 3: Zelda-Style Duotone Toon + Soft Bloom Test

### Goal
Test `ToonMaterial` (`bands: 1` duotone, `specularSize: 0`, `rimIntensity: 0.22`, `outline: false`) + soft `BloomEffect` (`threshold: 0.85`, `intensity: 0.55`, `radius: 0.8`) across all 200 models.

### Phone Test Results (Redmi Note 8 Pro)
- **Performance:** **60 FPS** at `1.0x` res with both **Zelda Toon + Bloom** and **Lit PBR + Bloom** across all **200 items**.
- **Visuals:** The quick `ToonMaterial` test looked rough because the room walls/floor were still flat unlit while `bands: 1` put a harsh step on curved meshes. Soft matte `Material3D` (high roughness + `Hemisphere` fill + subtle `BloomEffect`) looked much cleaner.

---

## Phase 4: Full DS-Style City (`Ecruteak City`) Test

### Goal
Test rendering an entire Nintendo DS-style city (`Pokemon HeartGold / SoulSilver — Ecruteak City`) with `16×16` / `32×32` pixel-art textures on Android 11.

### What Was Added
- Converted `public/models/DS _ DSi - Pokemon HeartGold _ SoulSilver - Locations - Ecruteak City/Ecruteak City.dae` (with 68 tiny DS PNG textures, `84B–1.4KB` each) into `public/models/ecruteak_city.glb` (`~821 KB`) using headless **Blender 4.5**.
- Added a **Scene Switcher** in `FloatingIsland3DStressTest.vue` (`Ecruteak City (DS)` vs `200 Furniture Room`) with:
  - Unlit `FlatMaterial` + `alphaMode: 'mask'` (`alphaCutoff: 0.35`, `doubleSided: true`) for crisp DS tree/fence cutouts
  - Live **DS Crisp Pixels (`nearest`)** vs **Linear Blur** toggle
  - Live **DS Unlit Texture** vs **Lit PBR** toggle
- Added **Wind & Falling Leaf Particles (`ParticleSystem3D`):**
  - 3-color opaque leaf layers (45% fresh green, 30% dark forest green, 25% autumn gold/orange) with a live **`2x`–`20x` Leaf Density slider** (`84` to `840` leaves/sec, `8,000` total capacity).
  - Drifting diagonal wind breeze streaks (`alpha: 0.42`, `emitRate: 28`).

### Phone Test Results (Redmi Note 8 Pro)
- **Ecruteak City (DS) + Full DPR + `20x` multi-color leaves + wind streaks:** **Constant 60 FPS** with **zero errors**.
- WebGL2 and WebGPU modes showed minimal difference on the device; WebGL2 already hits the 60 FPS cap effortlessly.

---

## Phase 5: 3DS-Style City (`Pokemon ORAS — Fortree City`) Test

### Goal
Test whether a higher-detail Nintendo 3DS map (`Pokemon Omega Ruby / Alpha Sapphire — Fortree City`) renders cleanly with `alphaMode: 'mask'` (`alphaCutoff: 0.35`, `doubleSided: true`), compare **Lighting OFF (3DS Unlit)** vs **Lighting ON (Lit PBR)**, and see if the extra 3DS geometry is worth it over NDS-style assets.

### What Was Added
- Converted `c105_00_00 (Multiple UVs).dae` (Fortree City, 21 meshes with embedded PNG textures) into `public/models/oras_fortree.glb` via headless **Blender 4.5** (centered and normalized to a 40-unit span).
- Created `src/components/Oras3DTest.vue` with `FlatMaterial` (**Lighting OFF**) vs `Material3D` + `AmbientLight` + `DirectionalLight` (**Lighting ON**), `alphaMode: 'mask'` (`alphaCutoff: 0.35`, `doubleSided: true`), `Nearest` vs `Linear` texture filtering, `1.0x` vs `Full DPR`, and live FPS / zoom-in-meters HUD.

### Phone Test Results (Redmi Note 8 Pro)
- **Base settings (`1.0x` resolution, Unlit):** **50–60 FPS**
- **Full DPR:** Drops into the **20s FPS**
- **Visuals (Lighting ON vs OFF):** Adding PBR lighting made the 3DS scene look **worse**, since the baked colors/textures were already authored for unlit 3DS rendering.
- **3DS vs NDS Conclusion:** Both 3DS and NDS styles look good unlit, but **NDS-style assets were significantly faster** (locked 60 FPS even at Full DPR + `20x` leaves) and the extra geometry/effort of 3DS-level maps did not produce a noticeably better result.

---

## Key Takeaways for Cozy Footsteps
1. **`@pixi/3d` runs at 60 FPS on mid-range Android 11 (Helio G90T)** even with **200 textured 3D models**, **Lit PBR**, and **Bloom**—provided **`view3d.resolution = 1`** (not `2.75×` full DPR).
2. **NDS-style low-poly + unlit `FlatMaterial` is the sweet spot:** Baked/authored colors look cleaner without dynamic PBR lighting on stylized DS/3DS textures, and NDS-complexity scenes stay locked at 60 FPS without extra asset overhead.
3. **Never use `backdrop-blur-*` CSS** on UI panels over the live 3D WebGL canvas on Android.
4. **Skip `SsaoEffect`** on mobile (it halves FPS from 60 → 30); use **shared texture atlases** + `FlatMaterial` + `alphaMode: 'mask'` (`alphaCutoff: 0.35`) for DS pixel-art foliage.
