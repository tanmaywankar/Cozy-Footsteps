# Cozy Footsteps — Master Design Document

## 1. High-Level Concept & Core Philosophy
- **Genre:** A **non-addictive, passive social media app** disguised as a cozy, slow-living mobile life-sim—blending *Animal Crossing: New Leaf*, *Tsuki's Odyssey*, *Bondee*'s expressive avatar/room self-expression, and Nintendo 3DS StreetPass aesthetics.
- **Solving the "Empty StreetPass" Problem (Solo-First Catalyst):**
  - Standalone mobile StreetPass clones (like PocketPass) failed because they had no solo gameplay loop to keep users engaged before local critical mass existed.
  - **Cozy Footsteps** is a complete, rewarding **single-player cozy life-sim first**: players walk to earn coins, decorate their floating cloud home, style their avatar, and export aesthetic room snapshots/clips for social media—making BLE StreetPass a delightful, high-nostalgia bonus rather than a requirement to enjoy the app.
- **Anti-Addiction Design:**
  - Built explicitly against modern engagement-bait algorithms: **no endless feeds, no public follower counts, no comment-section outrage, no broken-streak punishments, and no FOMO timers**.
  - **Streak-Free Stat Framing:** Profile stats highlight positive cumulative milestones (e.g., *Active Days* / *Days Walked*, *Today's Steps*, *Total Walked*) rather than punitive daily streak counters.
- **World Theme (Solarpunk Sky Utopia):**
  - A sunlit sky utopia made of self-contained **floating cloud islands** with warm solarpunk aesthetics (windmills, electric/solar houses, cozy timber cabins, hanging gardens)—eliminating terrain/road level-design headaches.
  - **Environmental Framing:** The new Vue 3 room is designed from scratch and framed against visible sky/cloud scenery outside the walls so the floating-island setting reads immediately at a glance.

## 2. Visual Direction, Character Direction & Art Pipeline
- **Aesthetic:** Warm honey-orange wood tones, soft ice-blue and pastel accents, rounded corners, thin soft-toned ink strokes, and baked-in contact shadows.
- **Main Character Direction (Customizable Chibi / Mii-Style Human):**
  - **Self-Expression First:** Players create a stylized, expressive chibi human avatar (matching custom rounded vector linework) so they can customize hairstyles, skin tones, outfits, and accessories—making their room and StreetPass ID card feel genuinely personal.
  - **Optional Pet Companions Later:** Keep animal charm as future collectible room pets rather than replacing the player's personal avatar.
  - **Modular Paper-Doll Rigging (PixiJS):** Characters are built from separate child `PIXI.Sprite` layers (`body`, `head`, `eyes`, `hair`, `outfit`, `leftArm`, `rightArm`, `heldProp`, `hat`) anchored at joint pivot points so hairstyles, outfits, and accessories automatically inherit every animation without redrawing sprite sheets.
- **Asset Workflow (Affinity Designer):**
  - Drawn on flexible canvas sizes without rigid grid-counting during drawing, placed in `src/assets/furniture_2d/` using `_LR`, `_B`, or no-suffix naming for rotation poses.
  - Auto-discovered by `src/data/catalog.js` and scaled/grounded dynamically using per-item metadata (`w`, `d`, `size`, `anchorY`, `offsetX`, `offsetY`, `isRug`) inside `src/data/furnitureConfig.js`.

## 3. Core Gameplay, Self-Expression & Passive Social Loops
- **Step-to-Coin Conversion (Electric House / Sky Dynamo):**
  - Reads daily steps via Android Health Connect (with a built-in hardware `Sensor.TYPE_STEP_COUNTER` fallback for Android 7–13 devices without Health Connect), charging the player's **Electric House** kinetic dynamo so players harvest coins locally in SQLite at their own pace (synced to Supabase later).
  - *Prototype Loop:* Includes a manual `+1,000 steps` simulator button on the Profile screen for rapid testing and demoing.
- **Self-Expression & Social Share Cards:**
  - **Expressive Character & Room Snapshots:** Players dress up their avatar and pose them doing cozy idle activities inside their decorated room (sitting, working on a laptop, watering plants, cooking, sipping tea) to export clean screenshots/short clips for social media.
  - **3DS StreetPass-Style ID Card:** Customizable retro-cozy profile card accessible from the user's banner, displaying personal touches alongside walking stats—such as **Last Played Game**, **Favorite Music**, **Current Playlist**, mood/status, and island/town name.
- **Expandable Home Cloud:**
  - Starts as a small floating cloud holding the player's house and compact exterior yard; expands as players progress to unlock outdoor decor, solarpunk structures, and future cloud-farming/gardening.
- **Offline BLE StreetPass (Station Cloud) & Friend Discovery:**
  - Custom Kotlin BLE foreground service broadcasts and scans a 20-byte ID packet in the background.
  - Passing another player in the real world logs them in the **Station Cloud Waiting Area**, revealing their 3DS-style ID card (favorite song, last game, avatar), granting a small shared "Breeze Coin" bonus, and letting players send gifts or add them as friends.
  - **Unique `@handle` Search (Later Phase):** Players can also search and add friends directly using their unique handle/ID (e.g., `@mayormomtook`) without algorithmic friend suggestions or public follower counts.
- **Async Social Visiting (Cloud Ride / Sky-Station Platform):**
  - Players hop on a **Cloud Ride** (cloud taxi/transit ticket from the Friends list or Station Cloud) to visit a friend's personal cloud island offline (loaded via ~350KB cached snapshots in read-only mode) and see how they decorated their home.
- **Sky Town Clouds, Stores & Real-Time Deliveries:**
  - Cloud islands include the **Home Cloud**, **Station Cloud** (Waiting Area + Departure Platform), **General Store / Market Clouds**, **Electric/Solarpunk Utility House**, and **Animal Crossing-style seasonal/special event clouds**.
  - Ordering items from shops triggers real-time delivery timers; packages arrive at the player's exterior mailbox.
- **Weekly Content Drops:** Downloadable weekly furniture/theme packs saved locally via `@capacitor/filesystem` for permanent offline access.

## 4. Interaction Socket & Furniture Animation System
- **Decoupled Action Poses (5–6 Reusable Character States):**
  - Rather than custom animations per object, characters use a compact set of generic code-tweened states: `idle`, `walk`, `sit_relax`, `sit_hands_active` (laptop, writing, dining), `stand_interact` (cooking, brewing tea), and `stand_hold_prop` (watering plants, reading, holding a lantern).
- **Per-Item Interaction Sockets (`src/data/furnitureConfig.js`):**
  - Each interactive furniture item defines a `sockets` array containing `{ action, offset: { x, y }, facing, zOffset }` inside `src/data/furnitureConfig.js` (merged onto items by `src/data/catalog.js`).
  - Rotating a furniture item mathematically rotates the socket's `(x, y)` offset and `facing` direction; multi-seat items (sofas, dining tables, beds) define multiple socket entries.
  - **Dev Socket Editor:** An in-app debug toggle renders socket anchor dots on top of furniture sprites with arrow-key nudging and one-click JSON coordinate export.
- **Furniture-Driven Visual Feedback (`onInteract`):**
  - Entering a socket triggers state changes and lightweight particles on the furniture itself (e.g., laptop screen lighting up, stove steam particles, plant squash-and-stretch + water droplets, lamp glow) so the environment carries the charm.
- **Isometric Depth Sorting:**
  - **Isometric topological sorting** (`sortIsoItems` comparing `(col, row, w, d)` bounding rectangles with deterministic diagonal tie-breaking, rugs rendered underneath) combined with two-layer splits (`back` / `front` sprites) for chairs, desks, and beds so seated characters never clip awkwardly through backrests or tabletops.

## 5. Main App Navigation & UI Flow
- **Floating Bottom Pill Bar (3 Core Tabs) + Header Profile Access:**
  1. **Map (Left Tab):** Open-sky cloud map showing destinations including the **Station**, **Home Cloud / Town**, **General Store**, Electric House, and active event clouds.
  2. **Home (Center Tab):** Toggles between **Interior Room** (brand-new isometric room decorator with floating edit button, live clock, coin/step pills, and character posing) and **Exterior Cloud Yard** (outdoor decor, mailbox deliveries, cloud expansion, future gardening).
  3. **Friends (Right Tab):** Clean social friend list with search, profile inspection, and one-tap **Cloud Ride** visit buttons to tour friends' houses.
  4. **Profile & ID Card (Top-Right Avatar Pill):** Opens the player's profile card featuring a customizable banner, **StreetPass ID Card** button, inline profile/town editing, walking stats, achievements, and character customization.

## 6. Technical Architecture & Repository Structure
- **Frontend & Game Renderer:** **Vue 3** (`vue`, `@lucide/vue`, `qrcode.vue`), Custom CSS / Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`), **PixiJS v8** (`pixi.js` 2D isometric renderer), packaged with **Capacitor** (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`) for Android.
- **Offline Storage & Cloud Packages (Installed in `package.json`):**
  - **Local SQLite:** `@capacitor-community/sqlite` for 100% offline play (player stats, inventory, interior/exterior layouts, 30-day wishlist cart, 24-hour StreetPass encounter cache, offline sync queue).
  - **Local Assets:** `@capacitor/filesystem` for permanent offline caching of weekly content drops and snapshots.
  - **Cloud Backend:** `@supabase/supabase-js` for Auth, Postgres, Storage (~350KB cloud/avatar snapshots), and Row-Level Security.
- **Repository & Branch Layout (`github.com/tanmaywankar/Cozy-Footsteps`):**
  - `main`: Active **Vue 3** architecture (`src/main.js`, `src/App.vue`, shared `src/assets/` and `src/data/`, built via `@vitejs/plugin-vue` and linted with `eslint-plugin-vue`).
  - `Proto/` & `protoV1` branch: Full original React prototype archived locally in `Proto/` (with standalone `package.json` and `node_modules/` so `npm run dev` / `npm run build` run independently) and preserved remotely on `origin/protoV1` (commit `95624e1`).
- **Native Android Bridges (`minSdkVersion 24` / Android 7.0+ including Android 11):**
  - **Steps:** Health Connect (`androidx.health.connect:connect-client`) for Android 9–16, with a `Sensor.TYPE_STEP_COUNTER` hardware fallback (`ACTIVITY_RECOGNITION` on Android 10+) for devices without Health Connect.
  - **BLE StreetPass Foreground Service:** Dual runtime permission handling—`BLUETOOTH`, `BLUETOOTH_ADMIN`, and `ACCESS_FINE_LOCATION` on API 24–30 (Android 7–11), and `BLUETOOTH_SCAN` (`neverForLocation`), `BLUETOOTH_ADVERTISE`, and `BLUETOOTH_CONNECT` on API 31+ (Android 12+), with `foregroundServiceType="connectedDevice"` on Android 14+.

## 7. Development Milestones & Validation Log
- **Week 1 (Completed — Dec 2026):**
  - Built core working prototype (React v1): isometric room placement/editing, Map placeholder view, Friends list, Cloud Ride read-only friend house visiting, Profile screen with StreetPass ID card entry point, and step-to-coin simulator.
  - Published 1:20 prototype walkthrough across `r/IndieDev`, `r/GameDevelopersOfIndia`, and X (`#indiedev #cozygames`).
  - **Key Takeaways:** Identified need to add visible cloud/sky scenery around the room exterior and cozy storytelling props so the floating-island aesthetic reads immediately; locked in customizable chibi human avatars for strong self-expression.
- **Architecture Migration (Completed — 2026-12-06):**
  - Preserved React Prototype 1 on GitHub branch `protoV1` (`95624e1`) and archived a standalone runnable copy inside `Proto/`.
  - Migrated root project (`ed5ab86` on `main`) cleanly from React to **Vue 3** (`vue`, `@lucide/vue`, `qrcode.vue`, `@vitejs/plugin-vue`, `eslint-plugin-vue`) while retaining `pixi.js`, Tailwind CSS, Capacitor Android setup, `src/assets/`, and `src/data/`.
  - Installed `@capacitor-community/sqlite`, `@capacitor/filesystem`, and `@supabase/supabase-js` in root `package.json`.
- **Week 2 (Up Next):**
  - Design and build a **brand-new** isometric room + floating sky/cloud backdrop from scratch in Vue 3 + PixiJS (not copying the old React room design), with topological sorting and cozy starter props.
  - Port and upgrade app navigation, store/SQLite persistence, Friends/Cloud Ride visiting, and Profile/StreetPass ID card onto Vue 3.
  - Design and rig the modular chibi human main character with swappable hair and outfits in Affinity Designer + PixiJS.
  - Implement initial `sockets` metadata in `src/data/furnitureConfig.js` (`sit_relax` and `sit_hands_active`).
