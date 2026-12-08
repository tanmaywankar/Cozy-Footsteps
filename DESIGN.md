# Cozy Footsteps — Master Design Document

## 1. High-Level Concept & Core Philosophy
- **Genre:** A **non-addictive, passive social media app** disguised as a cozy, slow-living mobile life-sim—blending *Animal Crossing: New Leaf*, *Tsuki's Odyssey*, *Bondee*'s expressive avatar/room self-expression, and Nintendo 3DS StreetPass aesthetics.
- **Mobile-First Design:** Built primarily for Android phones where real-world walking (step tracking) and proximity discovery (BLE StreetPass) happen naturally.
- **Solving the "Empty StreetPass" Problem (Solo-First Catalyst):**
  - Standalone mobile StreetPass clones (like PocketPass) failed because they had no solo gameplay loop to keep users engaged before local critical mass existed.
  - **Cozy Footsteps** is a complete, rewarding **single-player cozy life-sim first**: players walk to earn coins, decorate their floating cloud home, style their avatar, and export aesthetic room snapshots/clips for social media—making BLE StreetPass a delightful, high-nostalgia bonus rather than a requirement to enjoy the app.
- **Anti-Addiction Design:**
  - Built explicitly against modern engagement-bait algorithms: **no endless feeds, no public follower counts, no comment-section outrage, no broken-streak punishments, and no FOMO timers**.
  - **Streak-Free Stat Framing:** Profile stats highlight positive cumulative milestones (e.g., *Active Days* / *Days Walked*, *Today's Steps*, *Total Walked*) rather than punitive daily streak counters.
- **World Theme (Solarpunk & Ghibli-Inspired Sky Utopia):**
  - A sunlit sky utopia made of self-contained **floating cloud islands** with warm solarpunk and Studio Ghibli aesthetics—handcrafted wooden architecture, a water-powered mill/dynamo, lush gardens, and open sky vistas—eliminating traditional road/terrain level-design headaches.
  - **Unified Cutaway Home Cloud (*Tsuki's Odyssey* Style):** Rather than loading separate interior and exterior scenes, the player's wooden house sits directly on top of their Home Cloud with two front-facing cutaway walls unrendered so the **interior room, exterior yard, water mill, bus/taxi stop, and surrounding sky/clouds are all visible simultaneously**.

## 2. Visual Direction, Character Direction & Asset Pipeline
- **UI Design System (Locked In):**
  - **Typography:** `Poppins` across the entire app.
  - **Palette & Hierarchy:** Crisp pure white (`#ffffff`) floating pills and cards with soft shadows, light translucent black active pills (`bg-black/10`), and pure black (`#000000`) iconography/text using **100% opacity when active** and **70% opacity when inactive**, accented by warm sky/cream backdrops (`#fbf6ee`) and a teal (`#2aa896`) action FAB.
- **3D / World Aesthetic:** Warm honey-orange wood tones, soft pastel/solarpunk accents, rounded geometry, clean toon/unlit shading, and baked contact shadows (no heavy dynamic lighting or post-processing shaders so budget Android phones run smoothly at 60 FPS).
- **Main Character Direction (Customizable Chibi / Mii-Style Human):**
  - **Self-Expression First:** Players create a stylized, expressive chibi human avatar so they can customize hairstyles, skin tones, outfits, and accessories—making their room and StreetPass ID card feel genuinely personal.
  - **Optional Pet Companions Later:** Keep animal charm as future collectible room pets rather than replacing the player's personal avatar.
- **Low-Poly 3D Asset & Socket Pipeline (Blender → `.glb`):**
  - Low-poly models and chibi character animations are created/rigged in **Blender** and exported as `.glb` assets.
  - **Zero Manual Rotation/Depth Math:** Using low-poly 3D eliminates multi-angle 2D sprite drawing, sprite-flipping hacks, and topological depth-sorting layers—the GPU depth buffer handles occlusion automatically from any rotation (`0°`, `90°`, `180°`, `270°`).
  - **Blender Socket Empties:** Interactive furniture items include child `Empty` nodes (e.g., `socket_sit`, `socket_laptop`) placed in Blender; rotating a piece of furniture automatically rotates its interaction sockets in 3D space.

## 3. Core Gameplay, World Locations & Passive Social Loops
- **Home Cloud (House, Water Mill, Yard & Bus/Taxi Stop):**
  - **Wooden Ghibli House:** Cutaway interior for decorating furniture and posing the player's avatar.
  - **Water-Powered Mill (Step-to-Coin Dynamo):** Reads daily steps via Android Health Connect (with a hardware `Sensor.TYPE_STEP_COUNTER` fallback for Android 7–13 devices), powering the Home Cloud's water mill/dynamo so players harvest coins locally in SQLite at their own pace.
  - **Exterior Yard & Future Farming:** Open yard space around the house for outdoor decor, mailbox deliveries, and future casual cloud-farming/gardening.
  - **Cloud Bus / Taxi Stop:** The physical transit hub right outside the player's house. Tapping the stop (or using the Map/Friends tab) lets players take a **Cloud Bus** to town locations (Store, Station) or a **Cloud Taxi / Cloud Ride** to visit friends' cloud islands.
- **Sky Map & Town Cloud Islands:**
  - **Home Cloud:** Player's personal house, exterior yard, water mill, and bus/taxi stop.
  - **General Store Cloud:** Cozy shop cloud for browsing and purchasing furniture, outfits, and seasonal items (with real-time delivery timers arriving at the Home Cloud mailbox).
  - **Station Cloud (StreetPass Hub):** The social gathering station where travelers discovered via offline BLE StreetPass appear—allowing players to view their 3DS-style ID cards, collect a shared "Breeze Coin" bonus, send gifts, or add them as friends.
  - **Special / Event Clouds:** Rotating *Animal Crossing*-style event clouds and future community spots.
- **Self-Expression & Social Share Cards:**
  - **Tap-to-Pose Interaction (No Joystick Free-Roam):** Players do not control walking with a virtual stick; instead, tapping any interactive furniture item snaps/hops the character into that item's socket and plays a cozy looping animation (`sit_relax`, `sit_hands_active`, `stand_interact`, `stand_hold_prop`) for effortless room snapshots and clips.
  - **3DS StreetPass-Style ID Card:** Customizable retro-cozy profile card with QR code, displaying walking milestones alongside personal touches (**Last Played Game**, **Favorite Music**, **Current Playlist**, mood/status, and island/town name).
- **Async Social Visiting (Cloud Ride):**
  - Players hop on a **Cloud Ride** from the Friends list or Station Cloud to visit a friend's cloud island offline (loaded via ~350KB cached snapshots in read-only mode) and tour their house and yard.
- **Weekly Content Drops:** Downloadable weekly furniture/theme packs saved locally via `@capacitor/filesystem` for permanent offline access.

## 4. Interaction, Grid Placement & Animation System
- **2D Grid Occupancy (No Heavy Physics Engine):**
  - Because characters only snap to furniture sockets rather than free-roaming, the app needs **zero 3D physics/rigidbody collisions**.
  - Furniture placement uses a lightweight **2D grid occupancy lookup** (`grid[col][row]`) to prevent overlapping items (allowing rugs underneath) while snapping furniture cleanly to `(col, 0, row)`.
- **Decoupled Action Poses (5–6 Reusable Character States):**
  - Characters share a compact set of reusable animations (`idle`, `sit_relax`, `sit_hands_active`, `stand_interact`, `stand_hold_prop`) triggered by the clicked furniture's socket metadata.
- **Furniture-Driven Visual Feedback (`onInteract`):**
  - Activating a socket triggers visual charm on the furniture itself (e.g., laptop screen glow, kettle/stove steam, plant water droplets, water mill wheel spin, lamp warm light).

## 5. Main App Navigation & UI Architecture
- **Incremental UI-First Build Strategy:** Complete all static/interactive Vue UI screens first using clean local placeholder data before wiring the 3D canvas, SQLite persistence, and Supabase sync.
- **Global Shell Components (`src/App.vue`):**
  1. **`BottomNav.vue` (3 Core Tabs):** Floating bottom pill bar on mobile (`Map`, `Home`, `Friends`)—with responsive left-rail hover-expansion on wider viewports—automatically hidden on `/profile`.
  2. **`AccountButton.vue` (Top-Right Avatar Circle):** Fixed circular avatar button (`top-5 right-5`, framed with `border-3 border-slate-400`) opening `/profile` and the 3DS-style User Card, automatically hidden on `/profile`.
- **Screen-Specific Views:**
  1. **Home (`HomeView.vue`):** Full-viewport cutaway Home Cloud scene, top-left live clock (`05:20 AM`), top-right coin pill (`25,000`) tucked left of `AccountButton`, and a self-contained bottom-right **`DecorateFab.vue`** (teal edit button flipping to red `X` to open the floating categorized furniture inventory card).
  2. **Map (`MapView.vue`):** Built in standard Vue + HTML/CSS for crisp typography and fast iteration. Features a top-left **StreetPass Encounter Button** (with badge count opening a slide-up sheet of today's passed travelers) and clickable cloud pins (Home Cloud, General Store, Station Cloud) on an illustrated cloud sky map.
  3. **Friends (`FriendsView.vue`):** Clean white header with expandable search bar, scrollable friend rows with one-tap **Cloud Ride** transit buttons, and a bottom-right `+` add-friend FAB (`@handle` / QR scan).
  4. **Profile & User Card (`ProfileView.vue`):** Dedicated full-screen view with back-arrow header, banner/avatar customization, step milestones, achievements, and toggleable 3DS-style QR **User Card**.
  5. **Auth (`LoginView.vue`):** Clean email/password + Google Play login screen.

## 6. Technical Architecture, CI/CD & Licensing Strategy
- **Frontend & Game Renderer:** **Vue 3** (`vue`, `vue-router`, `@lucide/vue`, `qrcode.vue`), **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`), lightweight **Low-Poly 3D** (`three` / `@pixi/3d` for the Home Cloud scene) + **Vue HTML/CSS** (for Map & UI screens), packaged with **Capacitor** for Android.
- **Offline Storage & Cloud Backend:**
  - **Local SQLite (`@capacitor-community/sqlite`):** 100% offline-first storage for player stats, coins, inventory, Home Cloud layout, 24-hour StreetPass encounter log, and offline sync queue.
  - **Local Filesystem (`@capacitor/filesystem`):** Offline caching for weekly content drops and friend island snapshots.
  - **Cloud Backend (`@supabase/supabase-js`):** Auth, Postgres, Storage (~350KB island/avatar snapshots), and Row-Level Security.
- **Zero-Bloat Cloud APK Builds (GitHub Actions):**
  - Instead of installing Android Studio locally, Capacitor's generated `android/` Gradle project is built automatically via **GitHub Actions** (`actions/setup-node` + `actions/setup-java` + `./gradlew assembleDebug`), attaching ready-to-install `.apk` artifacts directly to GitHub releases/runs.
- **Open-Core Licensing & Monetization Strategy:**
  - **Public Source Code (`AGPL-3.0` or `MIT`):** Keep the Vue, Capacitor, and game-engine codebase public on GitHub so recruiters and engineers can inspect the architecture, CI/CD pipeline, and code quality.
  - **Proprietary Art, Brand & Live Services ("All Rights Reserved"):** Keep custom 3D models, character art, animations, music, and the *Cozy Footsteps* name/logo proprietary, while monetizing optional *Tsuki*-style cosmetic/supporter packs ("Homecoming" extra cloud expansions, seasonal furniture sets) and hosted cloud features if the app gains traction.
- **Native Android Bridges (`minSdkVersion 24` / Android 7.0+):**
  - **Steps:** Health Connect (`androidx.health.connect:connect-client`) for Android 9–16, with a `Sensor.TYPE_STEP_COUNTER` hardware fallback (`ACTIVITY_RECOGNITION` on Android 10+).
  - **BLE StreetPass Foreground Service:** Dual runtime permissions (`BLUETOOTH`, `BLUETOOTH_ADMIN`, `ACCESS_FINE_LOCATION` on API 24–30; `BLUETOOTH_SCAN`, `BLUETOOTH_ADVERTISE`, `BLUETOOTH_CONNECT` on API 31+, with `foregroundServiceType="connectedDevice"` on Android 14+).

## 7. Development Milestones & Validation Log
- **Week 1 (Completed — Dec 2026):**
  - Built initial React prototype (`protoV1` branch / `Proto/`): isometric placement prototype, placeholder Map, Friends list, Cloud Ride visiting, Profile screen, and step-to-coin simulator; shared 1:20 walkthrough video across `r/IndieDev`, `r/GameDevelopersOfIndia`, and X.
  - **Key Takeaways:** Decided to unify the interior and exterior on a single cutaway wooden house atop a floating Ghibli/solarpunk cloud so the sky setting is immediately unmistakable, and locked in customizable chibi human avatars.
- **Architecture Migration & UI Design Lock-In (Completed — Dec 6–8, 2026):**
  - Migrated `main` cleanly to **Vue 3** + `vue-router` + Tailwind CSS + Lucide icons, archiving the React prototype in `Proto/` and `origin/protoV1`.
  - Finalized the complete Figma mobile UI flow (`Map`, `Home` + Edit Drawer, `Friends` + Search, `Profile` + `User Card`, `Login`).
  - Built and finalized the global navigation shell (`App.vue`, `BottomNav.vue`, and `AccountButton.vue`) using the locked-in `Poppins` + pure white/black opacity design system.
- **Current Phase — UI Shell Completion (In Progress):**
  - Build `MapView.vue` (top-left StreetPass encounter button + drawer, cloud destinations: Home Cloud, General Store, Station Cloud).
  - Build `HomeView.vue` HUD & Edit Drawer (`05:20 AM` live clock, `25,000` coin pill, and `DecorateFab.vue` + categorized inventory card).
  - Build `FriendsView.vue` (with search bar toggle and Cloud Ride buttons), `ProfileView.vue` / `UserCard`, and `LoginView.vue`.
- **Next Phase — Low-Poly 3D Home Cloud, Native Android Bridges & CI/CD:**
  - Set up GitHub Actions APK build workflow for Capacitor Android.
  - Build the cutaway wooden Ghibli house + water mill + bus/taxi stop on the Home Cloud with low-poly 3D placement and Blender socket animations.
  - Wire SQLite offline persistence, Health Connect/step counter, BLE StreetPass service, and Supabase cloud sync.