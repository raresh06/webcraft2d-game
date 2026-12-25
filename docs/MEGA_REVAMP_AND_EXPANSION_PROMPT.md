# Webcraft2D — Mega Revamp, Performance Architecture & 1,315-Feature Expansion Bible

> **Purpose:** This document serves simultaneously as **(Part I)** a battle-tested, copy-paste-ready **Ultra-Master Swarm Expansion Prompt** engineered to drive an AI engineering team across 10 major production milestones, and **(Part II)** a hyper-concrete **1,315-Feature & Deep Performance Architecture Catalog** grounded directly in Webcraft2D's real ES module codebase.
>
> **Core Worldview & Design Pillar:** Webcraft2D's late-game and frontier identity is strictly **non-mystical, grounded geological & industrial sci-fi**: **Tectonite** pressure crystals, hydraulic/pneumatic forging, optical refraction, geothermal power, alloy metallurgy, kinetic physics, acoustic engineering, and **Atlas Frontier** surveying.

---

## Codebase Grounding Matrix (Current Engine Anchors)

| Subsystem | Existing Source Modules | Key Primitives, Constants & Contracts |
| :--- | :--- | :--- |
| **Core Constants, Config & State** | `js/core/constants.js`, `js/core/config.js`, `js/core/state.js` | `TILE_SIZE = 40`, `GRAVITY = 0.45`, `TERMINAL_VELOCITY = 15`, `JUMP_FORCE = -8.5`, `MOVE_SPEED = 3.6`, `REACH = 4.2`, `PHYSICS_TICK_RATE = 60`, `DAY_LENGTH = 24000`, `DAY_LENGTH_FRAMES = 72000`, `WORLD_WIDTH` (`1280` small / `2560` big), `WORLD_HEIGHT` (`320` small / `512` big), `inventory[0..27]` (slot `27` offhand), `equippedArmor[0..3]`, `DIFFICULTIES`, `FABULOUS_PRESETS` |
| **World Generation & Simulation** | `js/world/worldgen.js`, `js/world/fluids.js`, `js/world/blockhelper.js`, `js/world/spawner.js`, `js/world/lifecycle.js` | `generateWorld()`, `seededRandom()`, `surfaceHeights`, `worldBiomes`, `nonCollidableTreeWood`, `buildTree()`, `buildJungleTree()`, `fluids` `Map` (`WATER_FLOW_MAX = 7`, `LAVA_FLOW_MAX = 3`), `fluidWakeQueue`, `BLOCK_CRACK_STAGES`, `hasDirectSkyAccess()`, `updateFluids()` |
| **Rendering & Atmosphere** | `js/rendering/renderer.js`, `js/rendering/textures.js`, `js/rendering/lighting.js`, `js/rendering/atmosphere.js`, `js/rendering/particles.js`, `js/rendering/character.js`, `js/rendering/map.js` | `drawWorld()`, `lightCanvas` / `lightCtx` (`LIGHT_SCALE = 1.0`, `destination-out` radial stamps, `cachedCeilingAO` / wall AO, `BAYER_4X4` dither), 16-frame animated water/lava sprites, `Cloud`, `SKY_STARS_BUCKETS`, `MAX_PARTICLES = 160`, `MINIMAP_COLOR_32` (`Uint32Array(256)`), `minimapBuf32` (`64x64`) |
| **Entities & Frontier NPC** | `js/entities/physicsentity.js`, `js/entities/player.js`, `js/entities/animals.js`, `js/entities/mobs.js`, `js/entities/atlasexplorer.js`, `js/entities/itemdrop.js`, `js/entities/fallingblock.js`, `js/entities/projectile.js`, `js/riftexplorerspawner.js` | `PhysicsEntity`, `Player`, `Cow`, `Pig`, `Sheep`, `Chicken`, `Parrot`, `Pigeon`, `Zombie`, `Creeper`, `Scorpion`, `Gloomstalker`, `AtlasExplorer` (Kael), `SnowballProjectile`, `GloomTetherProjectile`, `FallingBlock`, `ItemDrop` |
| **Crafting & Progression** | `js/crafting/recipes.js`, `js/crafting/craftingmanager.js` | Declarative `RECIPES` array, `getRecipeCategory()`, `searchRecipes()`, `canCraftRecipe()`, `craftRecipe()`, crafting table proximity checks, Tectonic Forge pipeline |
| **Storefront, Economy & Cosmetics** | `js/shop/shopui.js`, `js/shop/shopmanager.js`, `js/shop/shopconstants.js`, `js/shop/subscriptionmanager.js`, `js/shop/adsmanager.js`, `js/shop/paymentmanager.js`, `js/cosmeticscatalog.js`, `js/atlastrademanager.js`, `css/store.css` | 8-department `#unified-shop-modal` (`featured`, `cosmetics`, `vault`, `webcraft_plus`, `supply_drop`, `exchange`, `atlas`, `locker`), `storeActiveTryOn` showcase, `ATLAS_CATALOG`, `WEBCRAFT_PLUS_PLANS` |
| **UI, Menus, Audio & Input** | `index.html`, `css/input.css`, `css/style.css`, `js/ui.js`, `js/ui/*`, `js/icons/pixelicons.js`, `js/jukebox.js`, `js/gamepad.js`, `js/devconsole.js` | Tailwind v4 CSS build (`npm run build:css`), `standardcomponents.js`, `toasts.js`, `worldthumbnails.js`, `pixelicons.js` SVG primitives, IndexedDB custom MP3 `jukebox.js`, Gamepad API + dual-motor rumble, `window.devCheats` |
| **Persistence & Multiplayer** | `js/storage.js`, `js/network.js`, `js/main.js`, `js/engine.js` | IndexedDB `webcraft2d_db` (`worlds` & `thumbnails`), `swc_data_<id>` migration, Firebase Auth + Firestore profiles, WebRTC P2P (`MP_CHUNK_SIZE = 32`), fixed `60Hz` physics accumulator |

---

## Feature Catalog Distribution (Verified Counts)

| # | Expansion Domain | Feature Range | Exact Count |
| :-: | :--- | :---: | :-: |
| 1 | UI/UX, Store, Economy & New Menus Overhaul | `F0001` – `F0105` | **105** |
| 2 | 25+ Surface, Ocean, Aerial & Subterranean Biomes + Micro-Biomes | `F0106` – `F0235` | **130** |
| 3 | Geological Strata, Tectonite Engineering, Metallurgy & Crafting Tiers | `F0236` – `F0340` | **105** |
| 4 | Industrial Automation, Quarry Rigs, Conveyor Logistics & Logic Circuits | `F0341` – `F0465` | **125** |
| 5 | Combat, Boss Encounters, Mechanical Dungeons, Weapons & Gadgets | `F0466` – `F0590` | **125** |
| 6 | Wildlife Ecosystems, Taming, Husbandry, Mounts & Genetics | `F0591` – `F0695` | **105** |
| 7 | Agriculture, Hydroponics, Gastronomy, Brewing & Ecology | `F0696` – `F0800` | **105** |
| 8 | Vehicles, Minecarts, Submersibles, Airships & Fast-Travel Networks | `F0801` – `F0885` | **85** |
| 9 | Dynamic Weather, Natural Disasters, Seasons & Atmospheric Shaders | `F0886` – `F0970` | **85** |
| 10 | NPC Towns, Frontier Economy, Quests, Factions & Diplomacy | `F0971` – `F1055` | **85** |
| 11 | Building, Chiseling, Blueprints, Furniture & Creative Tooling | `F1056` – `F1140` | **85** |
| 12 | Multiplayer Modes, Co-op Raids, Modding SDK & Scripting API | `F1141` – `F1225` | **85** |
| 13 | Deep Performance Architecture Bible | `F1226` – `F1315` | **90** |
| | **TOTAL CATALOGED FEATURES & ARCHITECTURAL SPECS** | **`F0001` – `F1315`** | **1,315** |

---

# PART I: THE ULTRA-MASTER COPY-PASTE PROMPT

> **Instructions:** Copy the entire block below into an AI Coordinator / Swarm Planner to execute Webcraft2D's next 10 major engineering and content milestones cleanly, with zero regressions and strict performance budgets.

````markdown
# WEBCRAFT2D MASTER EXPANSION DIRECTIVE (MILESTONES M1–M10)

You are the Chief Systems Architect & Swarm Coordinator upgrading **Webcraft2D**, an ES6 vanilla-JavaScript 2D sandbox survival game built on HTML5 Canvas (`40px` tiles, `60Hz` fixed physics accumulator, IndexedDB persistence in `webcraft2d_db`, Firebase + WebRTC P2P chunked multiplayer, Tailwind CSS v4 via `npm run build:css`).

## 0. NON-NEGOTIABLE DESIGN IDENTITY & ENGINEERING INVARIANTS
1. **STRICT NON-MYSTICAL WORLDVIEW (ZERO FANTASY/OCCULT LORE):**
   - Webcraft2D's signature identity is **industrial geology, Tectonite crystal physics, hydraulic/pneumatic forging, optical refraction, metallurgy, acoustic engineering, and Atlas Frontier surveying**.
   - **NEVER** use supernatural, occult, or fantasy tropes — zero mythical powers, esoteric lore, or cosmic-deity phrasing.
   - Express all advanced powers through grounded engineering: **Tectonite pressure lattices**, **piezoelectric capacitors**, **tungsten-carbide drills**, **laser-sintered alloys**, **pressurized reagent vials**, and **gyroscopic stabilizers**.
2. **SAVE COMPATIBILITY & ZERO-REGRESSION CONTRACT:**
   - Never renumber existing numeric block/item `IDS` in `js/core/constants.js` (`AIR=0`, `DIRT=1` .. `OBSIDIAN=62`, tools/materials `100+`). Append new IDs in deterministic ranges (`200+` blocks, `500+` items/gadgets, `800+` machines/vehicles).
   - Provide idempotent world-save migrators in `js/storage.js` (`schemaVersion` upgrades) so legacy `1280x320` and `2560x512` `swc_data_*` / IndexedDB saves load with zero block corruption or inventory loss.
3. **ARCHITECTURAL CLEANLINESS:**
   - Respect Webcraft2D's modular barrel layout (`js/core/*` -> `js/world/*`, `js/rendering/*`, `js/entities/*`, `js/crafting/*`, `js/shop/*`, `js/ui/*`, aggregated by `js/engine.js` and driven by `js/main.js`).
   - Keep `js/core/constants.js`, `js/core/config.js`, and `js/core/state.js` zero-dependency leaves so circular imports never occur.
   - Zero-emoji UI chrome: all new buttons, badges, HUD pills, and store assets must use crisp pixel-art SVGs from `js/icons/pixelicons.js` or cached sprite canvases from `js/rendering/textures.js`.
4. **HARD PERFORMANCE BUDGET:**
   - Target locked **144 FPS** (`<= 6.9ms` total frame budget; `<= 2.5ms` render, `<= 1.5ms` physics/entities, `<= 0.6ms` lighting) at `1920x1080` on integrated GPUs with **< 15 KB/sec heap allocation** during steady gameplay (zero GC micro-stutters).

---

## MODULE OWNERSHIP MAP FOR PARALLEL EXECUTION
- `@core-schema`: `js/core/constants.js`, `js/core/config.js`, `js/core/state.js`, `js/crafting/*`, `js/icons/pixelicons.js`
- `@render-engine`: `js/rendering/*` (WebGL2 batch renderer + Canvas2D fallback, chunk cache, worker meshing, lighting BFS, shaders, particles, minimap)
- `@world-strata`: `js/world/*` (chunked `Uint16Array` world storage, 25+ biomes, deep geology, fluid cellular automata, structure spawner)
- `@automation-physics`: `js/automation/*` (new), `js/entities/*`, `js/vehicles/*` (new)
- `@ui-store-ux`: `index.html`, `css/*`, `js/ui.js`, `js/ui/*`, `js/shop/*`, `js/cosmeticscatalog.js`, `js/atlastrademanager.js`
- `@net-mod-qa`: `js/network.js`, `js/storage.js`, `js/main.js`, `js/engine.js`, `js/gamepad.js`, `js/jukebox.js`, `js/devconsole.js`, `tests/*`

---

## TEN-MILESTONE EXECUTION PLAN

### MILESTONE M1 — Core Engine Overhaul, WebGL2 Instanced Renderer & TypedArray World Storage
1. Migrate `world[x][y]` and `bgWorld[x][y]` nested JS arrays in `js/core/state.js` and `js/world/worldgen.js` to **chunked `32x32` TypedArrays** (`Uint16Array` foreground IDs, `Uint16Array` background IDs, `Uint8Array` block metadata/damage/variant, `Uint8Array` packed sky+block RGB light nibbles), keeping a thin backward-compatible accessor proxy only if needed during transition.
2. Implement a **WebGL2 Instanced Tile & Sprite Renderer** (`js/rendering/webglrenderer.js`) inside `js/rendering/renderer.js` with automatic **Canvas2D Fallback**:
   - Pack all `16x16` procedural textures (`js/rendering/textures.js`) into a single `2048x2048` `TEXTURE_2D` atlas with `NEAREST` filtering and zero bleeding (`1px` extruded borders).
   - Render each visible `32x32` chunk via a persistent instanced vertex buffer (`worldPos`, `atlasUV`, `tintAO`, `lightRGB`, `crackStage`), drawing 3,000+ screen tiles in **1–3 instanced draw calls** instead of thousands of `ctx.drawImage()` calls.
3. Move procedural world generation (`worldgen.js`), chunk mesh building, and minimap baking (`map.js`) off the main thread into **ES Module Web Workers** using `Transferable` `ArrayBuffer` zero-copy handoffs.
4. Upgrade `js/rendering/lighting.js` to an incremental **Queue-Based RGB Flood-Fill Solver** over `Uint16Array` light grids (only recomputing dirty `32x32` chunk neighborhoods when blocks break/place or torches flicker), eliminating per-frame `destination-out` full-screen overdraw.
5. Replace dynamic `Particle` / `FloatingText` array allocations in `js/rendering/particles.js` with **Struct-of-Arrays (SoA) TypedArray Ring Buffers** (`Float32Array` `px, py, vx, vy, life`, `Uint32Array` `color`) and frustum culling.

### MILESTONE M2 — 25+ Biomes, Micro-Biomes, Deep Strata & Worldgen 2.0
1. Upgrade `js/world/worldgen.js` from 1D biome stripes to a **2D Continental Temperature × Humidity × Elevation × Geological Fault Matrix** generating **25+ distinct surface, coastal, ocean, aerial, and subterranean biomes** (Volcanic Caldera, Sakura Grove, Mangrove Marsh, Red Mesa Canyon, Fungal Island, Obsidian Badlands, Geothermal Geyser Basin, Coral Atoll, Abyssal Trench, Floating Basalt Archipelagos, Cryo-Glacier Shelf, Salt Flats, Petrified Redwood Forest, Sulfur Fumaroles, Crystal Karst Caverns, Tectonic Fault Rift, Deep-Mantle Magma Foundry, etc.).
2. Implement **5 Vertical Geological Strata** (`Topsoil/Regolith`, `Limestone/Sandstone Sedimentary`, `Granite/Slate Crust`, `Basalt/Obsidian Lower Crust`, `Pressurized Tectonite Mantle`) with distinct hardness, cave morphology, mineral veins, ambient temperature, and cavern backdrop masonry.
3. Introduce **15+ Procedural Micro-Biomes & Surface Landmarks**: Hot Spring Oases, Meteorite Iron Craters, Tar Pits, Ancient Frontier Mining Camps, Sunken Freighters, Wind-Carved Sandstone Arches, and Tectonite Geode Vaults.

### MILESTONE M3 — Tectonite Engineering, Metallurgy, Alloy Furnaces & Crafting Tiers
1. Expand `js/crafting/recipes.js` and `js/crafting/craftingmanager.js` into a multi-station engineering progression:
   - **Primitive Timber/Stone** -> **Blast Furnace Smelting** (`Copper`, `Tin`, `Bronze`, `Iron`, `Steel`) -> **Crucible Alloying** (`Brass`, `Invar`, `Titanium`, `Tungsten-Carbide`) -> **Tectonite Pressure Forge** (`Tectonite-Clad`, `Seismic-Core`, `Hyper-Lattice` gear).
2. Add **Modular Tool & Armor Forging**: Craft interchangeable tool heads, tempered handles, counterweight pommels, and socketable **Tectonite Capacitor Modules** (Vein-Resonator, Thermal Bore, Shock Absorber, Hydraulic Boost) serialized on item instances.
3. Upgrade `FURNACE` into specialized thermal tiers (`Clay Kiln`, `Blast Furnace`, `Electric Arc Smelter`, `Hydraulic Tectonic Forge`) with multi-slot alloy recipes, slag byproducts, and fuel efficiency curves.

### MILESTONE M4 — Industrial Automation, Kinetic Power, Quarries & Logic Circuits
1. Create `js/automation/` (`powergrid.js`, `conveyors.js`, `machines.js`, `circuits.js`) running deterministic fixed-tick updates on active industrial chunks.
2. Implement **3 Energy Domains**: **Kinetic Torque** (Windmills, Waterwheels, Steam Turbines, Flywheels, Gearboxes), **Hydraulic Pressure** (Steam Pumps, Pressurized Pipes, Pistons), and **Tectonite Direct-Current** (Coal Generators, Geothermal Heat Exchangers, Solar Mirror Arrays, Capacitor Banks).
3. Add **Conveyor Logistics & Automated Machines**: Belt Conveyors, Filter Splitters, Pneumatic Item Tubes, Robotic Hopper Arms, Auto-Miner Drill Rigs, Chunk-Boring Quarry Gantries, Ore Crushers, Centrifuges, Auto-Crafters, and Liquid Tank Silos.
4. Build a **Wired Digital Logic & Telemetry System**: Copper Signal Wire, `AND/OR/XOR/NOT/LATCH` Gates, Pressure Sensors, Proximity Laser Beams, Daylight Detectors, Timers, 7-Segment Counters, and Automated Blast Doors.

### MILESTONE M5 — Overhauled Combat, Mechanical Dungeons, Bosses & Kinetic Gadgets
1. Upgrade player combat (`js/entities/player.js`) with **Directional Weapon Swings, Charge Attacks, Timed Parries, Dash-Rolls with stamina management, Ammo-fed Ranged Gear** (`Pneumatic Nailgun`, `Riveted Crossbow`, `Rail-Accelerator`, `Concussion Grenades`, `Flare Launcher`), and **Deployable Turrets**.
2. Create **6+ Multi-Phase Mechanical & Ecological Boss Encounters** (`Magma Bore-Wyrm`, `Clockwork Quarry Goliath`, `Abyssal Bathysphere Leviathan`, `Apex Sand-Viper Matriarch`, `Overclocked Tectonic Automaton`, `Cryo-Storm Condor`) with telegraphed attacks, weak-point armor plates, arena hazards, and unique blueprint drops.
3. Generate **Procedural Dungeon & Ruin Complexes**: Abandoned Clockwork Mine-Shafts, Submerged Naval Bunkers, Volcanic Foundry Citadels, and Automated Vault Complexes protected by laser tripwires, piston crushers, and security drones.
4. Expand Gadgets: Physics-based `Grappling Hook` (pendulum swing + zip retract), `Hang-Glider Wing` with thermal updraft lift, `Hydraulic Jetpack`, `Seismic Ore Sonar`, and `Portable Grappling Winch`.

### MILESTONE M6 — Living Ecosystems, Genetics, Mounts, Hydroponics & Gastronomy
1. Upgrade `js/entities/animals.js` with **Food-Web AI, Diurnal/Nocturnal Schedules, Herd Migration, Nesting, and Mendelian Trait Genetics** (speed, wool yield, milk richness, coat morphs, disease resistance) inherited across selective breeding.
2. Add **15+ New Wildlife Species & Tameable Mounts**: Sakura Foxes, Swamp Frogs, Fungal Mooshrooms, Mountain Goats, Pack Mules, Clockwork Hound Companions, Diving Otters, Desert Camels, and Giant Glide-Beetles with equippable saddles and saddlebags.
3. Build **Hydroponics, Crop Mutation & Gastronomy**: Drip irrigation pipes, Greenhouse glass roofs, NPK Soil Fertilizer, Cross-Breeding Crop Hybrids, 40+ Cooked Dishes (with multi-stat meal buffs in `#hud-buff-bar`), Fermenters, and **Pressurized Reagent Brewing** (Fireproof Gel, Night-Optic Drops, Adrenaline Shots, Cryo-Coolant).

### MILESTONE M7 — Vehicles, Rail Networks, Submersibles, Airships & Fast Travel
1. Implement **Modular Track & Rail Logistics** (`js/vehicles/rails.js`): Steel Rails, Booster Tracks, Switch Junctions, Coupling Cars (Passenger Cart, Chest Wagon, Furnace Locomotive, Liquid Tanker, Drill Cart).
2. Add **Ocean & Sky Vehicles**: Motorized Dinghies, Steel Hull Gunboats, **Pressurized Bathyscaphe Submersibles** (depth pressure gauge, floodlights, torpedo mining charges), **Hot-Air Dirigibles**, and **Tectonite Rotor Airships** with walkable decks.
3. Build **Pneumatic Transit & Waypoint Networks**: `WAYPOINT_BEACON` fast-travel pylons (`js/ui/waypoints.js`) with cooldown/fuel balancing, high-speed Underground Mag-Rail Tunnels, and Cable-Car Ziplines spanning canyon chasms.

### MILESTONE M8 — Dynamic Weather, Seasons, Disasters & Atmospheric Shaders
1. Build a **4-Season Calendar & Regional Climate Engine** (`Spring`, `Summer`, `Autumn`, `Winter`) affecting crop growth, snowlines, leaf palettes, animal coats, and storm probabilities.
2. Expand `js/rendering/atmosphere.js` with **10+ Dynamic Weather States & Localized Disasters**: Rainstorms with puddle accumulation, Thunderstorms with conductive lightning strikes & lightning rods, Blizzards with snowdrift buildup, Desert Haboob Sandstorms, Volcanic Ashfall & Pyroclastic Tremors, Seismic Aftershocks, and Acid Rain in Sulfur Basins.
3. Add optional **WebGL2 Post-Processing Shaders**: Dynamic water caustics, rain-wet specular sheen, heat-haze refraction buffers, directional shadow maps, and crisp pixel-grid bloom.

### MILESTONE M9 — Frontier Settlements, Quests, Economy & Master Building Tools
1. Evolve the `village` biome into **Living Frontier Settlements**: Named NPC Engineers, Blacksmiths, Botanists, Quartermasters, and Guards with daily routines, housing requirements, town happiness metrics, and dynamic supply/demand pricing.
2. Expand **Bounties (`js/ui/bounties.js`) & Factions**: Multi-stage Expedition Quests, Faction Reputation (`Atlas Surveyors`, `Deep-Shaft Miners`, `Botanical Guild`, `Foundry Syndicate`), Trade Caravans, and Base Defense Siege Events.
3. Empower **Master Building & Creative Tooling**: `Chisel Hammer` (half-slabs, quarter-blocks, beveled slopes, notched trims), **Blueprint Scanner & Auto-Builder Holograms** (export/share `.json` schematics), Copy/Paste/Mirror tools, Paint Sprayer, and 40+ interactive furniture blocks.

### MILESTONE M10 — Multiplayer Modes, Dedicated Sync, Modding SDK & QA Suite
1. Upgrade `js/network.js` from full-chunk JSON broadcasts to **Binary Delta-Compressed Snapshot Sync** (Entity position quantization, dirty tile bitmasks, client-side prediction & lag-compensated hit validation) supporting 16+ concurrent players cleanly.
2. Ship **6 Playable Multiplayer Modes**: `Survival Co-op`, `Resource Rush`, `Hardcore Expedition`, `Frontier Siege Defense`, `Sky-Island Race`, and `Creative Architect Sandbox` with server rulesets and anti-grief chunk claims.
3. Create an **Official Sandboxed Modding SDK & Data-Driven Content Loader** (`js/modding/`): JSON-defined blocks/items/recipes/biomes, lifecycle event hooks (`onBlockBreak`, `onTick`, `onMobSpawn`, `registerCommand`), live Mod Manager UI, and safe permission sandbox.
4. Build an **Automated Headless Benchmark & Regression Harness** (`tests/`): Deterministic worldgen checksum tests, fluid/lighting perf microbenchmarks, save-migration tests, and automated Playwright visual smoke tests across all menus, Store tabs, and HUD states.

---

## MANDATORY VERIFICATION BEFORE REPORTING COMPLETION
1. Zero case-insensitive occurrences of legacy banned/mystical terms across `index.html`, `css/`, `js/`, `docs/`, and `README.md`.
2. `node --check` exits `0` on every `.js` module; `npm run build:css` exits `0`.
3. Headless browser verification catches zero uncaught exceptions or console errors while exercising Main Menu, World Creation, Store (all 8 departments), Codex (`K`), Bounties (`Q`), Waypoints (`P`), Telemetry (`F3`), Tectonic Forge, Automation loop, and Pause Menu.
4. Telemetry overlay confirms sustained `>= 60 FPS` (target `144 FPS`) on a `2560x512` world with active fluids, particles, weather, and dynamic lights.
````

---
# PART II: THE 1,315-FEATURE EXPANSION & ARCHITECTURE CATALOG

---

## Domain 1: UI/UX, Store, Economy & New Menus Overhaul (`F0001` – `F0105` | 105 Features)

1. **[F0001] Quick-Resume Last World Card** — Main Menu hero action card reading the latest save from `js/storage.js` (`webcraft2d_db`) with world thumbnail, day count, current biome badge, and 1-click spawn.
2. **[F0002] Live Parallax Diorama Menu Background** — Upgrade `menuBgCanvas` (`js/rendering/atmosphere.js`) to render an interactive live cross-section diorama reacting gently to cursor tilt across selected starter biomes.
3. **[F0003] Unified Header Currency Pill Bar** — Always-visible pixel-art counters for Emeralds (`getPixelEmeraldSvg`) and Tectonite Gems (`getPixelTectoniteGemSvg`) with animated increment delta popups (`+15`).
4. **[F0004] Tectonite Vault Store Overhaul** — Revamp `#unified-shop-modal` (`js/shop/shopui.js` & `css/store.css`) into a full-screen 3D-beveled slate engineering terminal with zero-blur crisp typography (`VT323`) and zero emojis.
5. **[F0005] Rotating Flash Deals Engine** — Deterministic UTC daily rotation in `getTodayDeals()` with live `HH:MM:SS` countdown timers, 20%–45% discount ribbons, and curated multi-item bundles.
6. **[F0006] Curated Starter & Frontier Bundles** — Discounted multi-cosmetic packs (e.g., *Volcanic Surveyor Kit*, *Sakura Botanist Pack*) calculating dynamic prorated discounts for already-owned items.
7. **[F0007] Cosmetics Wardrobe Faceted Filtering** — Multi-axis filter bar in Department 2 (`frame`, `banner`, `title`, `theme`, `tool_skin`, `trail`) with Rarity chips (`Common` to `Mythic-Grade`), Owned toggle, and Price sort.
8. **[F0008] Wishlist & Favorite Pinning** — Star button on every cosmetic card in `COSMETICS_CATALOG` pinning desired items to the top of Wardrobe and notifying via `showToast()` when a wishlisted item hits a Daily Flash Deal.
9. **[F0009] Dual Live Try-On Showcase Stage** — Persistent right-hand preview pane rendering both the live `drawCharacter()` paperdoll (`store-preview-avatar-canvas`) and full Profile Banner Card side-by-side in real time.
10. **[F0010] Turntable Skin Rotation Controls** — Interactive left/right turn arrows and walking/mining animation toggles inside the Store Try-On preview canvas.
11. **[F0011] Outfit Presets (3 Loadout Slots)** — Save, name, preview, and 1-click equip up to 3 complete cosmetic loadouts (`Avatar Frame + Banner + Title + Card Theme + Particle Trail`) in My Locker.
12. **[F0012] Randomize & Reset Look Buttons** — 1-click "Shuffle Owned Look" and "Revert to Standard" actions in My Locker with instant cloud sync via `saveProfileCustomizationToCloud()`.
13. **[F0013] Promo Code Redemption Terminal** — Validated input box in Store header/Locker supporting server/hash-checked creator & milestone codes (e.g., `TECTONITE`, `FRONTIER`, `WEBCRAFT100`) with single-use persistence.
14. **[F0014] Purchase Receipt Ledger Drawer** — Expandable transaction log listing every Tectonite Gem pack, cosmetic unlock, Mineral Refinery conversion, and Atlas Outpost trade with timestamps and receipt IDs.
15. **[F0015] 5-Tier Tectonite Currency Packs** — Structured packs in `js/shop/shopconstants.js` (`Pouch`, `Sack`, `Chest`, `Vault`, `Tectonite Motherlode`) with bonus gem percentages and instant checkout preview.
16. **[F0016] Animated Supply Crate Unboxing Modal** — Roulette spinner reel and hydraulic latch burst animation when opening the 24-hour Free Daily Crate (`claimFreeDailyCrate()`), revealing Emeralds, Tectonite Gems, or bonus Cosmetics.
17. **[F0017] Supply Drop Pity Guarantee Bar** — Visual 0/10 progress meter in Department 5 guaranteeing a Rare+ Cosmetic or 25-Gem Tectonite Core on every tenth crate opening.
18. **[F0018] Mineral Refinery Batch Slider** — Upgrade Department 6 (`renderExchangeDepartment()`) with a smooth Emerald-to-Tectonite converter slider (`20:1`, `50:3`, `100:7`, `250:20`) showing exact efficiency yield and pressure-spark visual feedback.
19. **[F0019] Webcraft+ VIP Founders Dashboard** — Enhanced Department 4 & standalone modal (`#webcraft-plus-modal`) displaying active subscription remaining days, daily `+15 Tectonite Gems` stipend button, and `+50%` mining vein cap progress (`40 -> 60`).
20. **[F0020] VIP Weekly Engineering Contracts** — Dedicated 3-slot bonus bounty lane inside Webcraft+ granting extra Tectonite Gems for deep-crust mining and biome surveying.
21. **[F0021] Atlas Frontier Outpost Catalog Sync** — Synchronize Department 7 (`renderAtlasDepartment()`) with Kael's live in-world inventory in `js/atlastrademanager.js`, displaying stock badges (`2/3 LEFT`), daily restock timer, and preview tooltips.
22. **[F0022] Field Guide Codex Modal (`[K]`)** — Searchable encyclopedia (`js/ui/codex.js` / `#codex-modal`) tracking discovered vs undiscovered Biomes, Mobs, Wildlife, Blocks, Ores, Gadgets, and Recipes with completion percentage bars.
23. **[F0023] Bestiary Drop-Rate & Habitat Inspector** — Clicking any mob entry in Codex displays exact HP, damage, armor poise, active biomes, spawn light rules, drop tables, and taming/counter-tactic tips.
24. **[F0024] Ore Depth Stratigraphy Chart in Codex** — Visual Y-level depth ruler inside the Codex Blocks tab showing minimum/peak spawn depths for Coal, Iron, Gold, Emerald, Diamond, Sulfur, and Tectonite Crystal veins.
25. **[F0025] Quest & Bounty Board (`[Q]`)** — Rotating Daily & Weekly Mining, Exploration, Combat, and Farming contracts (`js/ui/bounties.js` / `#bounties-modal`) with live HUD trackers, free daily reroll, and 1-click reward claiming.
26. **[F0026] Pinned Bounty Micro-HUD Widget** — Pin up to 2 active bounties directly beneath the recipe tracker with live fractional counters (`18/25 Basalt Mined`) and flash highlights upon completion.
27. **[F0027] Waypoint Manager (`[P]`)** — Full waypoint CRUD modal (`js/ui/waypoints.js` / `#waypoints-modal`) supporting custom labels, 12 color-coded pixel markers, biome tags, coordinate readouts (`X, Y`), and visibility toggles.
28. **[F0028] Top-Center HUD Compass Bar** — Sleek translucent cardinal/distance tape (`#hud-compass-bar`) projecting placed Waypoints, Death Location marker, Spawn Beacon, and Kael's Frontier Outpost with live block distances.
29. **[F0029] Animated Biome Entry Banner** — Slide-down top title ribbon (`#hud-biome-banner`) firing smoothly when crossing biome borders (`onBiomeVisited`), showing biome pixel emblem, difficulty hazard stars, and ambient climate tag.
30. **[F0030] Live Status & Buff Pill Bar** — Compact icon badges (`#hud-buff-bar`) above the hotbar displaying active timers for Speed, Haste, Fire Resistance, Night Optic, Regeneration, Tectonic Ward, and Meal Saturation buffs.
31. **[F0031] Telemetry & Career Stats Modal (`[F3]` / Menu)** — Comprehensive player profile ledger (`js/ui/telemetry.js` / `#telemetry-modal`) tracking distance walked, blocks mined by tier, mobs defeated, bosses felled, deaths, and playtime.
32. **[F0032] Compact F3 Live Performance Overlay** — Non-intrusive corner HUD box (`#hud-telemetry-overlay`) displaying live FPS, 1% low frame time (`ms`), active entities, ring-buffer particles, dirty chunks, heap MB, and player grid coordinates.
33. **[F0033] Multi-Bus Audio Sound Mixer Modal** — Granular volume sliders (`js/ui/soundmixer.js` / `#sound-mixer-modal`) separating `Master`, `SFX`, `Music / Jukebox`, `Ambient Biomes`, and `UI Clicks` with instant mute toggles and audio test chime.
34. **[F0034] Tectonic Forge Modal Overhaul** — Dedicated workstation UI (`#tectonic-forge-modal`) featuring a live animated Hydraulic Pressure Gauge, Diamond-to-Tectonite upgrade slots, Capacitor socket wells, and Blueprint queue.
35. **[F0035] Create World Biome & Climate Architect** — Overhauled World Creation modal allowing players to pick a **Starter Spawn Biome** (any unlocked biome), **World Size** (`Small 1280x320`, `Big 2560x512`, `Colossal 5120x768`), **Cave Density**, **Ore Richness**, and **Initial Weather**.
36. **[F0036] Live Seed Mini-Preview Canvas** — Instant world-seed silhouette preview inside Create World (`js/ui/worldthumbnails.js`) updating terrain elevation, water level, and biome palette live as you type a seed string.
37. **[F0037] World Snapshot & Save Cloning UI** — Worlds Manager card buttons for **1-Click Clone Seed**, **Export `.w2d.gz` Backup**, **Import Save File**, and **Pin Favorite Worlds** to the top of the list.
38. **[F0038] Pause Menu Quick-Action Dock** — Revamped Pause screen displaying current world name, active biome, session timer, active difficulty lock badge, and 1-click tiles for Codex, Bounties, Waypoints, Store, Telemetry, Mixer, and Open to LAN/MP.
39. **[F0039] Searchable & Tabbed Settings Center** — Clean tabbed Settings (`Gameplay`, `Controls & Gamepad`, `Video & Shaders`, `Performance`, `Audio`, `UI & Accessibility`) with live keyword search highlighting matching toggles.
40. **[F0040] Dynamic Colorblind & Contrast Presets** — Accessibility modes (`Protanopia`, `Deuteranopia`, `Tritanopia`, `High-Contrast Ore Outlines`) adjusting ore glint hues, minimap colors (`MINIMAP_COLOR_32`), and HUD bars.
41. **[F0041] HUD Scale & Safe-Zone Sliders** — Independent scaling (`75%` to `150%`) for Hotbar, Health/Armor/Oxygen bars, Minimap, and Compass, plus edge padding controls for ultrawide monitors.
42. **[F0042] One-Click Inventory Quick-Sort (`[R]`)** — Deterministic sort button inside Backpack and Chest headers grouping stacks by category (Tools -> Weapons -> Armor -> Ores -> Blocks -> Food -> Gadgets) and merging partial stacks.
43. **[F0043] Smart Quick-Stack to Nearby Chests** — Inventory button ("Stack to Nearby") scanning chests within `5` blocks and transferring matching items into existing partial stacks with flying item-trail feedback.
44. **[F0044] Item Locking & Favorite Slot Pinning** — `Alt + Click` any inventory slot to lock it with a pixel padlock border (`getPixelPadlockSvg`), protecting key tools/food from Quick-Drop (`Ctrl + Q`) or Quick-Stack.
45. **[F0045] Crafting Station Ingredient Ghost Preview** — Hovering any recipe in `js/crafting/recipes.js` highlights owned vs missing inventory items with exact counts (`4/8 Iron Ingot`) and auto-switches recipe filters by available station.
46. **[F0046] Multi-Craft Slider & Craft Max (`Shift+Click`)** — Batch-craft up to a full stack in a single click or hold `Shift+Click` on a recipe output to craft the maximum affordable quantity immediately.
47. **[F0047] Interactive Recipe Dependency Tree** — Click any sub-ingredient inside a recipe tooltip (e.g., `Iron Ingot` inside `Iron Pickaxe`) to jump straight to that sub-recipe and pin the entire crafting chain to the HUD.
48. **[F0048] Dual-Tab Fullscreen World Map (`[M]`)** — Upgrade `js/rendering/map.js` fullscreen view with drag-pan, zoom (`0.5x`–`8x`), fog-of-war toggle, biome tint overlay, subterranean cave-scan layer toggle, and click-to-place Waypoint.
49. **[F0049] Minimap Biome & Danger Radar Mode** — Toggleable minimap overlays (`Terrain`, `Biome Borders`, `Ore Sonar`, `Hostile Threat Blips`) inside the circular/square minimap frame.
50. **[F0050] Death Screen Post-Mortem Breakdown** — Enhanced Death Modal showing exact cause of death, lethal attacker sprite, coordinates of dropped gear (`Death Waypoint` auto-saved!), survival streak stats, and Spectators/Respawn button.
51. **[F0051] Interactive Achievement Tree & Claim Badges** — Categorized Achievement view (`Exploration`, `Metallurgy`, `Combat`, `Botany`, `Engineering`) with hidden secret achievements, progress bars, and manual "Claim +Emerald" celebration buttons.
52. **[F0052] Command Palette / Quick Spotlight (`Ctrl+K`)** — Keyboard-first omni-search overlay letting power users jump to Codex entries, Waypoints, Settings toggles, Craftable Recipes, or Dev Console commands in 2 keystrokes.
53. **[F0053] Context-Sensitive Hotbar Item Tooltip Bar** — Crisp unblurred item metadata strip above the hotbar displaying durability numbers (`412/480`), mining tier (`Tier 6: Tectonite`), armor defense, and food saturation values.
54. **[F0054] Interactive Keybind Conflict Detector** — Visual amber conflict warning badge in Settings if two active gameplay bindings share the same key, plus 1-click Reset-to-Defaults per category.
55. **[F0055] Controller Button Glyph Auto-Swap** — `js/gamepad.js` dynamically switches HUD hotkey hints (`[K]`, `[Q]`, `[E]`, `[F]`) between Keyboard caps, Xbox (`A/B/X/Y/LB/RB`), PlayStation (`Cross/Circle/Square/Triangle`), and Switch glyphs.
56. **[F0056] Radial Quick-Wheel Menu (`[Tab]` / `Hold LB`)** — 8-slice customizable pixel radial menu for instant Emotes, Tool Swaps, Gadget Activation, Waypoint Drop, and Build Modes without opening full inventory.
57. **[F0057] Toast Notification Priority Queue & History** — Upgrade `js/ui/toasts.js` to stack at most 3 simultaneous banners cleanly with rarity borders, click-to-inspect action links, and a scrollable Notification History log.
58. **[F0058] Furnace & Smelter Fuel Efficiency Gauge** — Live burn-time seconds readout, smelt-per-fuel item prediction (`Coal = 8 ops`), and Shift-Click fuel/ore smart routing inside Furnace UI.
59. **[F0059] Chest Naming & Pixel Icon Tags** — Rename any Small (`27-slot`) or Double (`54-slot`) Chest and pick a front-plate item emblem (`Ore`, `Timber`, `Gear`, `Crops`) rendered visually on the chest UI header and world hover tooltip.
60. **[F0060] Signboard Formatting & Color Codes** — Support pixel-clean color prefix tags (`&a`, `&e`, `&b`) and 4-line alignment toggles (`Left`, `Center`) in the live in-world Signboard bubble editor.
61. **[F0061] Photo Mode & HUD-Free Screenshot Camera (`[F9]`)** — Hides all DOM HUD chrome, unlocks subtle camera pan/zoom framing, adds optional timestamp/seed watermark, and captures crisp PNG snapshots directly to downloads.
62. **[F0062] Interactive Onboarding Field Manual (`Tutorial`)** — Revamped multi-page illustrated guide with live interactive mini-canvases demonstrating Mining Tiers, Grappling Hook swinging, Hang-Glider flight, and Tectonic Forging.
63. **[F0063] Dynamic "What's New" Release Carousel** — Structured changelog viewer reading `UPDATE_HISTORY_LOGS` (`js/core/constants.js`) with category filter pills (`Biomes`, `Combat`, `Performance`, `UI`) and "Try New Feature" jump links.
64. **[F0064] Floating Jukebox Mini-Dock & Equalizer** — Collapsible corner player for `js/jukebox.js` displaying 16-band Web Audio AnalyserNode pixel bars, drag-and-drop MP3 upload dropzone, shuffle/loop toggles, and vinyl disc spin sprite.
65. **[F0065] Dev Console Item Spawner Grid & Profiler Tab** — Extend `js/devconsole.js` with category tabs, live chunk-inspector heatmap toggle, entity TPS profiler graph, and biome teleport dropdown.
66. **[F0066] Hardcore World Memorial Hall** — Dedicated graveyard drawer inside Worlds Menu preserving read-only snapshots, final death cause, and statistics of fallen Hardcore runs so heroic worlds remain viewable.
67. **[F0067] Custom UI Accent & Theme Presets** — Expandable CSS variable theme engine (`Slate Classic`, `Tectonic Cobalt`, `Volcanic Ember`, `Sakura Ivory`, `Copper Brass`) updating borders, buttons, and focus outlines globally.
68. **[F0068] Responsive Touch Virtual Controls Overlay** — Auto-detected or toggleable mobile/tablet virtual D-pad, jump/mine buttons, and pinch-to-zoom HUD adaptation for touchscreen browsers.
69. **[F0069] Offline PWA Asset & Save Indicator** — Subtle status dot showing local IndexedDB persistence health, last cloud profile sync timestamp, and offline-ready cache status.
70. **[F0070] Cross-World Cosmetic Sync Banner** — Instant visual confirmation badge when a store purchase or profile banner edit propagates across active multiplayer lobbies.
71. **[F0071] Store Search Autocomplete & Tag Chips** — Instant type-ahead tag suggestions (`"volcano"`, `"legendary"`, `"amber"`, `"free"`) inside Cosmetics Wardrobe search.
72. **[F0072] Cosmetic Item Sound & Particle Preview** — Clicking "Preview" on animated frames or trails plays their signature audio chime and renders live corner particles right inside the Try-On card.
73. **[F0073] Daily Login Streak Calendar Widget** — 7-day sequential check-in strip inside Supply Drops rewarding escalating Emeralds (`+15` -> `+100`) and a Day-7 Tectonite Gem Bonus (`+10`).
74. **[F0074] Achievement-Locked Prestige Cosmetics** — Special unbuyable cosmetics in `COSMETICS_CATALOG` unlocked solely by extreme mastery (e.g., *Deep-Mantle Survivor Frame* for 100 days survived without dying).
75. **[F0075] Inventory Split-Stack Precision Slider** — Right-clicking and dragging across stacks or holding `Shift+Right-Click` opens a crisp numeric split selector (`1`, `Half`, `Custom`).
76. **[F0076] Equipment Set-Bonus Inspector Panel** — Paperdoll sidebar showing active 2-piece and 4-piece Armor Set bonuses (e.g., *Tectonite 4-Piece: Seismic Immunity + Dash Cooldown -25%*).
77. **[F0077] Hotbar Page Swap (`[Z]` / `Alt+1..3`)** — Optional secondary 9-slot quick-swap utility bar letting builders cycle between Combat/Mining loadout and Building Palette loadout instantly.
78. **[F0078] Contextual Corner Control Hints** — Smart dynamic hints (`#hud-corner-hints`) that fade out once the player demonstrates mastery of `[K] Codex`, `[Q] Bounties`, `[P] Waypoints`, `[F] Offhand`, and `[B] Background Build`.
79. **[F0079] Live Item Pickup Ticker Feed** — Right-edge translucent pill feed (`+4 Iron Ore (32)`, `+1 Tectonite Shard`) merging rapid pickups into clean rolling sums instead of cluttering screen text.
80. **[F0080] Crafting Output Durability & Stat Comparison** — Tooltip side-by-side delta (`+3 ATK`, `+220 DUR`, `+35% Speed`) comparing any craftable tool/armor against what you currently hold or wear.
81. **[F0081] Inventory Trash Incinerator Slot with Undo** — Protected trash slot inside Backpack holding the last discarded item stack until a new item overwrites it, preventing accidental Diamond deletion.
82. **[F0082] Multiplayer Lobby Latency & Region Filters** — Server browser upgrades (`js/network.js`) showing WebRTC ping estimates (`ms`), mode badges, player slots (`3/8`), difficulty tags, and password lock icons.
83. **[F0083] Friends Activity & Join-Session Drawer** — Live friend cards displaying what biome/day your friends are currently exploring with 1-click Join Invite buttons.
84. **[F0084] Automated Save Slot Versioning (Rolling 3 Backups)** — Automatic pre-upgrade and pre-boss backup snapshots stored in `webcraft2d_db` allowing one-click rollback if desired.
85. **[F0085] Biome Weather Forecast Widget on Map** — HUD/Map readout predicting the next upcoming weather front (`Thunderstorm in ~4m`) using a crafted Barometer item.
86. **[F0086] Ore Vein Mining Cap Meter (Store/HUD Link)** — Clean visual counter showing daily Emerald Vein harvest bonus progress (`14/40`, or `14/60` with Webcraft+ VIP).
87. **[F0087] Account Security & Cloud Migration Assistant** — Guided UI flow seamlessly upgrading Guest localStorage/IndexedDB profiles to full Webcraft cloud accounts without losing worlds, Emeralds, or cosmetics.
88. **[F0088] Chat Slash-Command Autocomplete Overlay** — Typing `/` in multiplayer chat opens an interactive command completion dropdown (`/tp`, `/whisper`, `/waypoint`, `/bounty`, `/weather`).
89. **[F0089] Chat Emote & Item-Link Tagging (`[item]`)** — Shift-clicking an item into chat embeds a clickable pixel icon pill showing its exact stats, durability, and Tectonite socket modules to teammates.
90. **[F0090] Customizable Audio Cue Alerts** — Toggleable chime alerts for low tool durability (`< 10%`), incoming nightfall (`timeOfDay = 0.58`), finished Furnace batch, or low oxygen.
91. **[F0091] Graphics Benchmark Stress-Test Button** — Button inside Settings -> Performance running a deterministic 10-second camera flyover and printing Min/Avg/1% Low FPS plus recommended preset (`Base`, `Advanced`, `Fabulous`).
92. **[F0092] Dynamic Cursor Crosshair Styles** — Selectable reticle styles (`Pixel Cross`, `Dynamic Mining Ring`, `Precision Dot`, `Tectonic Caliper`) with color and opacity sliders.
93. **[F0093] Build Symmetry & Ruler HUD Readout** — Live block distance and angle caliper displayed near the placement cursor while holding `Shift` (`12x4 blocks | 48 total`).
94. **[F0094] Item Encyclopedia Quick-Inspect (`[U]` on Hover)** — Pressing `U` while hovering any item in Inventory or Chest opens its exact Codex page, Recipes using it, and drop sources immediately.
95. **[F0095] Store Gift-to-Friend Voucher System** — Spend Emeralds or Tectonite Gems to dispatch cosmetic gift parcels directly to an online friend's Webcraft tag (`@friend`).
96. **[F0096] Replayable Intro Cutscene & Lore Archive** — Settings button to replay the Atlas Frontier arrival cinematic and review unlocked Field Expedition Logs from Kael.
97. **[F0097] Low-Battery Laptop Eco Profile** — Automatic or manual 30 FPS / reduced-particle profile cutting GPU/CPU power draw dramatically when running on battery (`navigator.getBattery()`).
98. **[F0098] Drag-and-Drop Chest & Inventory Reordering** — Smooth hold-and-sweep item distribution (`paint stacks` across crafting/chest slots) matching desktop sandbox muscle memory.
99. **[F0099] World Seed Sharing Card Generator** — Export a clean 16:9 retro pixel postcard image containing your world thumbnail, biome seed code, and base stats ready to share online.
100. **[F0100] Hover-to-Peek Chest Preview Tooltip** — Holding `Magnifier Glass` or toggling Peek Mode previews the top 6 items inside any placed Chest or Storage Silo without opening it.
101. **[F0101] Subterranean Depth Altimeter HUD Pill** — Sleek depth gauge (`+42m Surface`, `-110m Granite Crust`, `-240m Tectonic Mantle`) dynamically updating biome stratum tips as you dig deeper.
102. **[F0102] Custom Key-Chord Macro Slots for Accessibility** — Bind single keys to toggle Crouch-Hold, Auto-Mine, or Auto-Walk so repetitive finger strain is eliminated.
103. **[F0103] Seasonal Store Showcase Skin Rotations** — Automatic seasonal Store header banners (`Spring Sakura`, `Summer Solar`, `Autumn Harvest`, `Winter Cryo`) tied to real-world calendar dates or in-game season setting.
104. **[F0104] Zero-Latency Modal Transition Animator** — GPU-composited `transform` and `opacity` CSS keyframes across all modals (`css/input.css`) maintaining locked frame pacing even when opening large inventories.
105. **[F0105] Unified Gamepad Virtual Keyboard Modal** — On-screen pixel keyboard controllable via D-pad and `A/X` buttons so controller-only players can name Worlds, Signs, and Waypoints without touching a mouse.

---

## Domain 2: 25+ Surface, Ocean, Aerial & Subterranean Biomes + Micro-Biomes (`F0106` – `F0235` | 130 Features)

### A. Core & Revamped Surface Biomes (12 Foundational Biomes)
1. **[F0106] Verdant Plains & Wildflower Meadows** — Rolling emerald turf (`worldgen.js`) accented with Poppies, Dandelions, Clover patches, shallow farmable ponds, and wild Bee Hives hanging from solitary oak groves.
2. **[F0107] Temperate Oak & Birch Woodland** — Multi-story canopies (`buildTree()`) with oak, silver birch, fallen moss-covered hollow logs, fern glades, and surface flint boulders.
3. **[F0108] Tropical Jungle Canopy** — Towering 2x2 Jungle Giants (`buildJungleTree()`), climbable multi-length Vines, Bamboo thickets, wild Melon patches, and hanging bromeliad epiphytes.
4. **[F0109] Sunbaked Erg Desert & Sandstone Oases** — Wind-rippled sand dunes, multi-arm Saguaro Cacti, subterranean Sandstone temple ruins, buried fossil ribs, and palm-ringed oasis pools.
5. **[F0110] Alpine Tundra & Boreal Pine Taiga** — Deep snowdrifts, towering conifers (`tall_pine`), permafrost subsoil, frozen surface lakes (`ICE`), and exposed coal/iron cliff ledges.
6. **[F0111] Jagged Alpine Peaks & Granite Crags** — Sky-piercing mountain massifs with sheer stone escarpments, high-altitude Emerald veins, mountain waterfall springs, and scree slopes.
7. **[F0112] Atlas Frontier Village Terrace** — Levelled settlement plateau featuring Timber Cottages, Mature Wheat Irrigation Farms, Blacksmith Stone Workshops, Watchtowers, cobblestone roads, and expandable villager districts.
8. **[F0113] Volcanic Caldera (`volcano`)** — Scorched `BASALT` spires, glowing `MAGMA_BLOCK` fissures, `OBSIDIAN` lava cascades, rich `SULFUR_ORE` seams, `ASH_BLOCK` drifts, and pressurized thermal vents.
9. **[F0114] Cherry Blossom Sakura Grove (`sakura`)** — Vibrant blossom-pink `SAKURA_LOG` / `SAKURA_LEAVES` canopies, decorative `PETAL_CARPET` ground layers, terraced koi-pond springs, and tranquil stone lantern shrines.
10. **[F0115] Mangrove Tidal Marsh (`swamp`)** — Knee-deep murky pools over `MUD`, gnarled stilt-rooted `MANGROVE_LOG` trees, walkable `LILY_PAD` stepping stones, swaying `CATTAIL` reeds, and peat coal deposits.
11. **[F0116] Red Rock Canyon & Stratified Mesa (`mesa`)** — Multi-band `TERRACOTTA` color strata, windswept `RED_SAND` flats, towering eroded hoodoo pillars, `MESA_CACTUS` succulents, and abundant shallow Gold veins.
12. **[F0117] Giant Mycelium Fungal Island (`fungal`)** — Violet-gray `MYCELIUM` turf hosting 15-block `GIANT_MUSHROOM_RED` and `GIANT_MUSHROOM_BROWN` umbrellas, bioluminescent `GLOW_SPORE_CAP` clusters, and zero hostile surface spawns.

### B. 15+ New Surface, Ocean, Aerial & Deep Subterranean Biomes
13. **[F0118] Petrified Redwood Plateau** — Ancient 30-block tall fossilized silica tree trunks (`PETRIFIED_LOG`) inlaid with quartz crystal streaks and slate-needle floors rich in amber resin deposits.
14. **[F0119] Lithium Salt Flats & Evaporite Basin** — Mirror-flat hexagonal white `SALT_CRUST` desert pan yielding harvestable Brine, Saltpeter, and Lithium Evaporite crystals with blinding sun glare.
15. **[F0120] Geothermal Geyser & Sinter Terraces** — Steaming turquoise mineral pools bordered by travertine limestone steps, periodic boiling water eruptions launching players skyward, and Sulfuric Clay beds.
16. **[F0121] Golden Savanna & Baobab Steppe** — Wide-trunk bottle-shaped Baobab trees, tall amber dry grass (`SAVANNA_GRASS`), termite mounds rich in clay, and flat-topped Acacia umbrella canopies.
17. **[F0122] Cryo-Glacier Shelf & Icebergs** — Packed Blue Glacial Ice cliffs (`PACKED_ICE`), hollow crystal-blue meltwater tunnels, floating sea icebergs, and preserved mammoth-tusk bone blocks.
18. **[F0123] Autumn Maple Highlands** — Crimson, ochre, and burnt-orange deciduous forests dropping dense leaf carpets, maple-sap tappable trunks, and misty hillside boulder fields.
19. **[F0124] Obsidian Glasslands & Impact Flats** — Razor-edged volcanic glass plains punctured by deep crater rings rich in Meteorite Iron-Nickel and fused silica fulgurite tubes.
20. **[F0125] Coral Atoll & Shallow Tropical Lagoon** — Sunlit turquoise coastal waters filled with 6 colorful Coral block variants, Kelp stalks, Sea Cucumbers, sandbars, and sunken treasure galleons.
21. **[F0126] Kelp Forest Continental Shelf** — Mid-depth ocean meadows packed with 20-block swaying Giant Kelp columns, oxygen-bubble vents, drowned basalt arches, and pearl-bearing Clams.
22. **[F0127] Abyssal Ocean Trench & Hydrothermal Vents** — Pitch-black ocean floor (`Y > surface + 70`) illuminated by glowing tube-worm colonies, scalding Black Smoker mineral chimneys (`TUNGSTEN_NODULES`), and crushing water pressure.
23. **[F0128] Sky-Archipelago Floating Basalt Isles** — High-altitude detached landmass platforms suspended above clouds (`Y < 50`) tethered by crystal-zinc mineral veins and reachable via Hang-Glider, Grappling Hook, or Airship.
24. **[F0129] Stratified Limestone Karst Caverns** — Massive subterranean dome caves hung with brittle Stalactites, upward-growing Stalagmites, echoing underground rivers, and blind pale cave flora.
25. **[F0130] Bioluminescent Glow-Moss Grotto** — Underground jungle caverns carpeted with cyan/lime `GLOW_MOSS`, hanging luminous spore tendrils, crystal pools, and oxygen-rich underground air pockets.
26. **[F0131] Prism Crystal Geode Chambers** — Rare hollow spherical bedrock shells lined with refractive `PRISM_CRYSTAL` spikes that split torchlight into directional rainbow beams and resonate musically when mined.
27. **[F0132] Tectonite Fault-Line Rift** — Jagged deep-crust canyon where tectonic plates collide, exposing pressurized cobalt-amber `TECTONITE_ORE` seams, magnetized iron pillars, and periodic seismic vents.
28. **[F0133] Sub-Mantle Magma Foundry Layer** — Lowest buildable stratum above bedrock (`WORLD_HEIGHT - 28` to `-2`) featuring basalt pillars spanning molten lava seas, high-pressure Titanium/Tungsten pockets, and thermal geysers.

### C. 102 Micro-Biomes, Landmarks & Environmental Worldgen Systems
29. **[F0134] 2D Continental Climate Matrix** — Upgrade `worldgen.js` to evaluate 2D coherent noise `(Temperature, Humidity, Continentalness, TectonicStress)` so adjacent biomes blend organically with transition ecotones.
30. **[F0135] Biome Edge Ecotone Blending** — Smooth 8-block transitional boundary strips mixing soil types, grass tint, and scatter foliage (e.g., Desert-to-Savanna red loam, Snow-to-Forest frosted grass) instead of hard vertical seams.
31. **[F0136] Cliffside Hanging Waterfalls & Plunge Pools** — Detect steep elevation deltas during terrain smoothing (`worldgen.js`) and carve natural cascading springs into carved rock basins below.
32. **[F0137] Underground River Networks** — Continuous sloped cave-floor aqueducts carrying flowing water currents between subterranean cavern chambers with mossy gravel banks.
33. **[F0138] Volcanic Lava Tubes** — Smooth cylindrical basalt tunnels sloping diagonally from Volcano calderas down to deep magma lakes.
34. **[F0139] Meteorite Crater Micro-Biome** — Rare 24-block surface blast bowl ringed by shocked stone, molten glass, and a buried Nickel-Iron core pulsing faint seismic telemetry.
35. **[F0140] Natural Tar Pit & Amber Sinkhole** — Viscous black asphalt pools in Swamps and Mesas that slow entity movement, yield crude Bitumen fuel, and preserve fossilized amber insects.
36. **[F0141] Hot Spring Oasis Micro-Biome** — Steaming clear mineral pool spawning in Snow and Mountain biomes providing gentle passive HP regeneration while standing chest-deep.
37. **[F0142] Sunken Freighter & Shipwreck Hull** — Procedural wood-and-iron vessel broken on coastal ocean shelves with intact cargo holds, diving bells, and brass compass loot.
38. **[F0143] Eroded Natural Sandstone Arches** — Dramatic multi-tile stone spans arching over Desert and Red Mesa canyons, ideal for zipline anchors or cliff bridges.
39. **[F0144] Abandoned Frontier Prospecting Camp** — Surface tent ruins with rusty iron lanterns, abandoned minecart rails plunging into a shallow shaft, and surveyor journal scraps.
40. **[F0145] Subterranean Timber-Braced Mineshaft** — Sprawling procedurally branched oak/iron-strut tunnels cutting across caves, complete with ore carts, torch sconces, and spider/beetle nests.
41. **[F0146] Basalt Columnar Organ Pipes** — Hexagonal stepped basalt pillar formations generating along cooled lava coastlines and Volcanic caldera walls.
42. **[F0147] Sinkhole Cenote Wells** — Vertical sky-lit limestone shafts piercing through Jungle and Forest floors straight down into crystal-clear subterranean cavern lakes.
43. **[F0148] Ancient Windmill Ruin Mound** — Weathered stone windmill tower atop Plains ridges storing spare gears, wheat sacks, and weathered surveyor maps.
44. **[F0149] Permafrost Ice Cave Pockets** — Enclosed blue-ice caverns beneath Snow tundras lined with frozen stalactites, slippery friction-zero floors, and trapped cryo-gas crystals.
45. **[F0150] Sulfur Fumarole Vent Clusters** — Micro-pockets releasing yellow sulfurous steam columns that corrode unsealed wood slowly while condensing pure Sulfur crystals on overhead blocks.
46. **[F0151] Bamboo Jade Valley Pocket** — Ultra-dense bamboo canyon sub-biome inside Jungles where stalks tower 14 blocks tall and Panda wildlife spawns naturally.
47. **[F0152] Driftwood & Tidal Rockpool Coastline** — Boundary zone where land meets ocean borders (`x < 40` and `x > WORLD_WIDTH - 40`), replacing abrupt cutoff with sloping sandy beaches, tidal pools, and driftwood logs.
48. **[F0153] Infinite Ocean Horizon & Deep Sea Borders** — Transform the left/right edges of `worldgen.js` into explorable continental shelves with offshore buoys, coral reefs, and deep abyssal drop-offs.
49. **[F0154] Floating Cloud-Condensation Springs** — Rare aerial water basins perched inside Sky-Archipelagos that spill thin mist waterfalls miles down to the surface below.
50. **[F0155] Fossilized Leviathan Ribcage Caverns** — Massive curved bone-block arches buried in deep Desert sandstone and Abyssal trenches yielding Calcium, Oil Shale, and Relic Fossils.
51. **[F0156] Quicksand Trap Pockets** — Subtle rippled sand tiles in Deserts and Swamps that sink slow-moving entities unless they sprint, lay planks, or grapple free.
52. **[F0157] Magnetic Lodestone Deposit Ridges** — Mountain iron ridges containing magnetized `LODESTONE` blocks that subtly deflect nearby iron item drops and power directional compasses.
53. **[F0158] Acoustic Echo Chambers** — Smooth dome caverns with reverb acoustics (`jukebox.js` Web Audio convolver filter) amplifying pickaxe strikes and warning players of nearby hollow vaults.
54. **[F0159] Mangrove Underwater Root Tangles** — Submerged interlocking root lattices beneath Swamp pools hiding chests, mud crabs, and clay pockets.
55. **[F0160] Pyroclastic Obsidian Spires** — Needle-sharp black glass formations punctuating Volcanic slopes with trapped fire-opals inside their hollow cores.
56. **[F0161] Terraced Rice & Lotus Wetlands** — Stepped shallow water terraces naturally generating on warm Sakura/Jungle hillside borders with blooming lotus flowers.
57. **[F0162] Deep-Crust Quartz Cathedral Caves** — Narrow vertical rift cracks packed with milky/rose quartz pillars and crystal-clear groundwater pools.
58. **[F0163] Underground Fungal Mycelium Roots** — Subterranean layer directly beneath Fungal Islands illuminated by hanging glowing spore bulbs and spore-fed cave snails.
59. **[F0164] Canyon Slot Ravines** — Razor-thin 3-block-wide vertical fractures cutting 60 blocks deep through Red Mesa plateaus with sunbeams slicing down to the floor.
60. **[F0165] Wind-Polished Hoodoo Mushroom Rocks** — Top-heavy stratified sandstone boulders sculpted over narrow necks across Mesa canyon floors.
61. **[F0166] Subterranean Magma Pillar Bridges** — Natural hardened obsidian causeways spanning boiling deep-mantle magma chambers.
62. **[F0167] Oil Shale & Crude Petroleum Reservoirs** — Deep dark fluid pockets buried beneath Deserts and Oceans, pumpable into refineries for diesel, plastic, and asphalt.
63. **[F0168] Chalk White Cliffs & Flint Seams** — Bright white chalk headlands bordering temperate plains oceans rich in embedded flint nodules.
64. **[F0169] Mossy Granite Boulder Fields** — Scattered surface erratic boulders across Taiga and Highlands offering quick cobblestone and iron-ore starts.
65. **[F0170] Giant Hollow Mangrove Mother-Tree** — Rare landmark tree (`8x16` blocks) inside swamps containing an interior spiral cavity, firefly swarm, and tucked-away supply stash.
66. **[F0171] Volcanic Tephra Crater Rim** — Raised concentric crater lip around active calderas forcing climbers to scale layered ash and basalt shelves before peering into the lava bowl.
67. **[F0172] Frozen Waterfall Ice-Columns** — Winter mountain waterfalls partially encased in walkable clear ice sheaths revealing running water inside.
68. **[F0173] Bioluminescent Tide Caves** — Sea-level coastal grottoes illuminated by glowing blue plankton algae lining wet stone walls at high tide.
69. **[F0174] Tectonic Monolith Survey Markers** — Pre-placed ruined Atlas Surveyor brass triangulation towers perched on mountain peaks pointing toward the nearest Tectonite Fault Rift.
70. **[F0175] Sub-Zero Cryo-Brine Pools** — Super-chilled salty pools inside Abyssal Trenches and Glaciers that stay liquid below freezing and deal rapid frost damage without insulated diving suits.
71. **[F0176] Rich Alluvial Gold Panning Gravel Bars** — Riverbed gravel shoals in Mountain foothills where shoveling gravel has a high chance of dropping raw Gold Nuggets.
72. **[F0177] Dense Canopy Treehouse Platforms** — Rare ruined plank decks and rope bridges linking adjacent Giant Jungle Trees 15 blocks above the forest floor.
73. **[F0178] Desert Glass Fulgurite Needles** — Branched glassy tubes buried just under sand dunes where past lightning storms fused silica into conductive crystal conduits.
74. **[F0179] Subterranean Salt-Crystal Caves** — Pure white isometric halite cubic chambers deep beneath Salt Flats where every block sparkles brightly under torchlight.
75. **[F0180] High-Altitude Cloud-Wisp Platforms** — Soft vaporous condensation layers around Sky-Archipelagos that cushion terminal fall damage slightly like thick snowdrifts.
76. **[F0181] Biome-Specific Cavern Backdrop Walls** — Expand `cachedCavernWallStone` (`js/rendering/textures.js`) with distinct procedural backdrops for Terracotta Mesa, Red Basalt, Mycelium Roots, Chalk, Granite, and Coral Limestone.
77. **[F0182] Biome-Matched Water Hue & Clarity Grading** — Clear turquoise lagoons in Coral Atolls, muddy olive pools in Mangrove Swamps, mineral cyan pools in Hot Springs, and slate-blue arctic ocean water.
78. **[F0183] Sub-Biome Micro-Temperature & Humidity Map** — Real-time thermal reading (`-28°C` Glacier to `+68°C` Caldera) computed per tile from biome, depth, and nearby lava/furnace heat sources.
79. **[F0184] Dynamic Snowline & Freezing Elevation Rule** — Rain automatically turns to snow and water freezes to ice above elevation `Y < baseHeight - 40`, scaling dynamically with seasons.
80. **[F0185] Procedural Cave Biome Overgrowth** — Surface Jungle, Fungal, and Snow biomes bleed roots, hanging glowing vines, and icicles downward into ceiling vaults 25 blocks below the surface.
81. **[F0186] Stratified Ore Vein Clusters (Realistic Geology)** — Replace purely uniform `oreRoll` scatter in `worldgen.js` with coherent tilted vein lenses and localized motherlode pockets rewarding geological prospecting.
82. **[F0187] Fault-Line Breccia & Crushed Rock Seams** — Vertical fractured stone veins marking structural fault boundaries where mining speed increases by 35% and Tectonite shards concentrate.
83. **[F0188] Sea-Floor Ship Anchor & Chain Landmarks** — Vertical iron chain columns leading from surface buoys down to submerged salvage hulls.
84. **[F0189] Wild Orchard Apple & Pear Groves** — Dense Plains micro-pockets of fruit-bearing oak variants dropping fresh Apples and Pears visibly hanging on leaf tiles.
85. **[F0190] Whispering Bamboo & Wind-Chime Groves** — Tall swaying bamboo stands emitting gentle wooden clack percussion (`jukebox.js` / SFX) proportional to wind speed.
86. **[F0191] Deep-Crust Magma Pocket Pressure Warnings** — Approaching sealed lava pockets causes subtle rising heat shimmer particles and audible stone creaks before your pickaxe breaches molten magma.
87. **[F0192] Geode Acoustic Resonance Pings** — Striking solid bedrock or granite near a sealed Prism/Tectonite Geode produces a distinct crystal bell ring guiding miners toward hidden chambers.
88. **[F0193] Subterranean Bat & Glow-Worm Roosts** — High cavern ceilings hosting hanging bat clusters and dangling bioluminescent silk threads that glow cyan when disturbed.
89. **[F0194] Lava-Water Obsidian Crust Layering** — Active magma pools bordering underground aquifers continuously cool along contact seams into layered Obsidian and Steam vents.
90. **[F0195] Configurable World Size Tiers up to Colossal** — Expand `setWorldDimensions()` (`js/core/state.js`) with `Compact (960x280)`, `Standard (1280x320)`, `Large (2560x512)`, and `Colossal (5120x768)` worlds.
91. **[F0196] Custom World Climate Sliders** — Expose Sea Level, Mountain Amplitude, Biome Scale, Cave Size, Geothermal Activity, and Structure Frequency sliders in Create World Advanced options.
92. **[F0197] Deterministic Chunk-Seed Regeneration** — Compute every tile and structure solely from `(worldSeed, chunkX, chunkY)` so worlds can stream arbitrarily wide without pre-generating every empty edge.
93. **[F0198] Volcanic Ash-Dune Burial Physics** — `ASH_BLOCK` behaves like light loose powder that scatters in wind gusts and cushions falls while suffocating crops unless cleared.
94. **[F0199] Coral Bleaching & Water Temperature Simulation** — Plunging hot lava or industrial exhaust near coral reefs stresses nearby coral blocks until water cools or fresh currents flush the reef.
95. **[F0200] Giant Redwood Canopy Skywalks** — Interlocking upper canopy branches high above Redwood plateaus forming natural multi-elevation arboreal highways.
96. **[F0201] Abyssal Manganese & Tungsten Nodules** — Harvestable metallic concretions littering the deep ocean trench floor, prized for heavy submarine hulls and industrial drills.
97. **[F0202] Desert Mirage Horizon Shimmer Effect** — Enhanced `drawDesertHeatShimmer()` casting distant illusory water shimmer ripples across hot dunes at solar noon.
98. **[F0203] Petrified Log Silica Rings Visual Detail** — Distinct concentric mineral growth rings on `PETRIFIED_LOG` cross-sections rendered via `js/rendering/textures.js`.
99. **[F0204] Natural Limestone Dripstone Growth** — Slowly dripping ceiling water below aquifers gradually lengthens stalactites over many in-game days (`lifecycle.js`).
100. **[F0205] Mangrove Tidal Mud Flats** — Shallow mud shelves that darken when wet and harden into baked mud bricks when heated by torches or sun.
101. **[F0206] Sub-Surface Underground Lakes with Air Pockets** — Sealed cavern domes containing quiet dark water pools illuminated solely by drifting glow-algae.
102. **[F0207] Mesa Banded Clay Palette Variations** — Procedurally layered bands of Rust, Ochre, Cream, Terracotta, and Slate clay slicing horizontally across entire canyon cliffs.
103. **[F0208] Fungal Spore Rain Micro-Atmosphere** — Gentle buoyant purple/amber spore motes rising upward from `MYCELIUM` surfaces instead of falling downward.
104. **[F0209] Alpine Avalanche Snow-Slope Hazard** — Steep snow overhangs in Mountains fracture and slide downhill as `FallingBlock` snow avalanches if shaken by TNT or loud machinery.
105. **[F0210] Coastal Lighthouse Ruin Landmark** — Tall cobblestone-and-copper beacon overlooking sea cliffs containing prism glass lenses and nautical charts.
106. **[F0211] Volcanic Obsidian Bridge Landmarks** — Natural cooled magma ribbons arching across deep caldera vents.
107. **[F0212] Subterranean Abandoned Drilling Borehole** — Vertical 5-block wide industrial shaft punched straight down from surface to granite layer, complete with rusted ladder sections and broken drill heads.
108. **[F0213] Emerald Highland Terraced Meadows** — Stepped natural grassy shelves rising smoothly up mountain flanks with crisp retaining ledges.
109. **[F0214] Biome-Specific Background Music Stems** — Adaptive crossfading ambient tracks in `js/jukebox.js` (e.g., Koto/Flute plucks in Sakura Grove, Deep Sub-Bass pulse in Abyssal Trench, Acoustic Guitar in Plains).
110. **[F0215] Sakura Koi Springs & Floating Petals** — Shallow stone-rimmed springs inside Sakura Groves coated with slowly drifting pink petal sprites on the water surface.
111. **[F0216] Swamp Peat Moss Compost Fuel Deposits** — Diggable Peat layers beneath Mangrove mud that dry into efficient renewable furnace fuel blocks.
112. **[F0217] Crystal Karst Echo Droplets** — Visual water-drip particles falling from cave ceilings and spawning concentric pixel ripple rings in cavern puddles below.
113. **[F0218] Prehistoric Amber-Encased Insect Blocks** — Rare translucent gold-orange blocks inside Redwood & Swamp strata that can be polished for museum displays or Codex discoveries.
114. **[F0219] Floating Sky-Ruins Wind Turbines** — Ancient derelict canvas-vane wind catchers perched on Sky-Archipelago ledges waiting to be repaired with iron ingots.
115. **[F0220] Tectonic Steam Geyser Chimney Blocks** — Harvestable porous chimney stone that continues venting harmless warm steam clouds when placed over lava or campfires.
116. **[F0221] Deep Bedrock Fault Cracks (Unbreakable Visuals)** — Glowing amber-blue thermal pressure lines winding along the bottom bedrock floor hinting at planetary tectonic heat.
117. **[F0222] Biome Flora Diversity Pack (30+ Wild Plants)** — Bluebells, Lavender, Desert Agave, Swamp Reeds, Cattails, Arctic Saxifrage, Fireweed, Cave Lichen, Pitcher Plants, and Lotus Blossoms.
118. **[F0223] Natural Cavern Airlock Pockets** — Sealed waterproof rock bubbles beneath deep oceans preserving small breathable fern gardens lit by glowing crystals.
119. **[F0224] Desert Sandstone Pillar Monoliths** — Wind-sculpted vertical towers rising from dunes offering natural vantage points for scouting sandstorms.
120. **[F0225] Rainforest Canopy Mist Banding** — Layered horizontal morning fog hovering halfway up Giant Jungle Trees at sunrise (`timeOfDay` `0.90`–`0.08`).
121. **[F0226] Polar Pack-Ice Pressure Ridges** — Upheaved jagged translucent blue ice slabs buckling upward where sea currents collide.
122. **[F0227] Clay & Kaolin Riverbank Quarries** — Soft pale-gray clay banks lining quiet Plains and Swamp lakes for early brickworks and pottery kilns.
123. **[F0228] Subterranean Graphite & Mica Veins** — Sparkling dark-silver mineral bands inside deep slate strata needed for lubricants, electrodes, and dry batteries.
124. **[F0229] Mountain Eagle Aerie Nests** — High cliffside twig structures perched on peak ledges containing feathers, fish bones, and occasional lost surveyor trinkets.
125. **[F0230] Bioluminescent Jellyfish Trench Blooms** — Vertical columns of drifting translucent pulsing jellyfish lighting up mid-depth ocean trenches.
126. **[F0231] Volcanic Cinder Cone Mound** — Steep black scoria slopes littered with hollow lightweight `PUMICE` blocks that float on water!
127. **[F0232] Natural Chalk Sinkhole Ponds** — Bright milky-cyan mineral pools framed by white limestone cliffs and silver willow trees.
128. **[F0233] Biome Discovery XP & Codex Stamps** — Stepping into each of the 25+ biomes awards a first-discovery Emerald bonus, stamps your Codex map, and logs arrival day in Telemetry.
129. **[F0234] Interactive World Seed Presets Gallery** — Curated starter seeds in Create World (*"Double Volcano Twins"*, *"Shattered Sky Isles"*, *"Endless Abyssal Reef"*, *"Sakura Valley Oasis"*).
130. **[F0235] Seamless Vertical World Stratum Transitions** — Smooth rock-grain color interpolation across strata seams (`Topsoil -> Limestone -> Granite -> Basalt -> Mantle`) eliminating jarring horizontal stripes.

---
## Domain 3: Geological Strata, Tectonite Engineering, Metallurgy & Crafting Tiers (`F0236` – `F0340` | 105 Features)

1. **[F0236] Five Vertical Geological Strata** — Refactor `worldgen.js` underground stone into `Regolith/Loam` (`0–15%`), `Sedimentary Limestone/Shale` (`15–35%`), `Granite/Slate Crust` (`35–60%`), `Dense Basalt` (`60–85%`), and `Pressurized Tectonite Mantle` (`85–100%`).
2. **[F0237] Progressive Stratum Hardness & Tier Gates** — Assign distinct `HARDNESS` and `getRequiredMiningTier()` rules per rock layer (`Limestone=120`, `Granite=180`, `Deep Basalt=280`, `Tectonite Matrix=420`), preventing low-tier picks from brute-forcing the planetary core prematurely.
3. **[F0238] Copper & Tin Early-Game Bronze Age** — Introduce abundant shallow `COPPER_ORE` and `TIN_ORE` veins bridging the large gap between Stone (`Tier 2`) and Iron (`Tier 3`), alloying 3 Copper + 1 Tin into durable `BRONZE_INGOT` gear.
4. **[F0239] Smelting Alloy Blast Furnace Station** — Craftable multi-input `BLAST_FURNACE` smelting `Iron + Coal Coke -> Steel Ingots`, `Copper + Zinc -> Brass`, and `Iron + Nickel -> Invar` with realistic heat-soak curves.
5. **[F0240] Coke Oven & Charcoal Retort** — Enclosed brick chamber baking `COAL` or `WOOD` slowly without oxygen into `COAL_COKE` (2x burn temperature & duration) and `CREOSOTE_OIL` byproduct for treated railway ties.
6. **[F0241] Tectonite Crystal Geode & Raw Lattice** — Rare cobalt-cyan pressurized crystal veins embedded along deep fault fractures emitting faint electric discharge sparks when struck.
7. **[F0242] Tectonic Forge Hydraulic Workstation** — High-pressure piston forge (`#tectonic-forge-modal`) combining Diamond equipment + `Tectonite Shards` + `Hydraulic Coolant` under `4,000 PSI` pressure to sinter `Tier 6` Tectonite gear.
8. **[F0243] Tectonite Armor Set & Kinetic Absorption** — Full 4-piece `Tectonite Helmet/Chestplate/Leggings/Boots` generating kinetic shock-dampening fields that reduce fall damage by 60%, block knockback stagger, and emit cyan-amber pressure sparks.
9. **[F0244] Tectonite Seismic Pickaxe (Vein-Miner)** — Tier 6 pickaxe capable of fracturing up to 12 connected matching ore tiles in a single seismic shockwave while crouching (`player.js`), preserving individual tool durability per block.
10. **[F0245] Titanium & Rutile High-Temp Ore** — Rare silver-gray `RUTILE_ORE` spawning in Deep Basalt requiring Steel/Diamond drills and refining via Magnesium reduction into lightweight `TITANIUM_INGOT` for aircraft hulls and armor frames.
11. **[F0246] Tungsten-Carbide Deep-Mantle Drilling Tier (`Tier 7`)** — Harvest `WOLFRAMITE_ORE` around Sub-Mantle lava seas and sinter with Carbon in an Arc Smelter to forge ultra-dense `TUNGSTEN_CARBIDE` drill bits impervious to magma heat.
12. **[F0247] Modular Multi-Part Tool Forging** — Split crafting of upper-tier tools into `Tool Head` + `Reinforced Haft` + `Counterweight Pommel`, allowing custom tradeoffs between swing speed, mining radius, and max durability.
13. **[F0248] Socketable Tectonite Capacitor Modules** — Craftable hardware inserts (`Thermal Bore`, `Magnetic Collector`, `Shock Capacitor`, `Precision Edge`) slotted into Tectonite gear at the Forge for modular upgrades.
14. **[F0249] Crucible Molten Metal Casting Table** — Pour liquid Iron, Gold, Brass, and Bronze from a Smelting Crucible into reusable sand/steel molds (`Ingot`, `Gear`, `Plate`, `Rod`, `Pipe`) with glowing cooling animations.
15. **[F0250] Mechanical Forge Hammer & Sheet Rolling Mill** — Convert solid metal ingots via impact stamping or hand-cranked rollers into `Metal Plates`, `Foil Strips`, and `Drawn Wire` without wasteful 1:1 loss.
16. **[F0251] Ore Crushing & Washing Yield Doubler** — Pulverize raw ore chunks (`Iron`, `Gold`, `Copper`, `Tungsten`) in a Jaw Crusher into `2x Crushed Dust`, then rinse in a Sluice Washer for `2.25x` refined ingot yield + trace silver/gold nuggets!
17. **[F0252] Coal-Powered Electric Arc Smelter** — High-amperage dual-electrode furnace consuming Tectonite DC power instead of coal fuel, smelting 4 stacks concurrently at 3x speed.
18. **[F0253] Quarry Core Sample Drill & Mineral Assay** — Portable hand-drill extracting a 32-block vertical rock core strip, displaying exact hidden ore percentages underneath the player (`"4.2% Copper | 0.8% Tectonite"`).
19. **[F0254] Quartz & Silicon Wafer Refining** — Smelt pure Desert Sand and Cave Quartz with Coke into `SILICON_BOULE`, slicing into `SILICON_WAFERS` for logic circuits, solar cells, and optics.
20. **[F0255] Optical Glassblowing & Prism Lens Bench** — Shape `PRISM_GLASS` and melted silica into `Focusing Lenses`, `Telescope Objectives`, `Solar Concentrator Mirrors`, and `Laser Collimators`.
21. **[F0256] Sulfur, Saltpeter & Industrial Gunpowder Synthesis** — Refine Volcanic `SULFUR_ORE`, Cave Guano `SALTPETER`, and Hardwood Charcoal in a Ball Mill into standardized blasting powder and demolition charges.
22. **[F0257] Vulcanized Rubber & Jungle Latex Tapping** — Tap Jungle and Mangrove trees with a `Tree Spile` to collect raw Latex sap, curing it with Sulfur in a furnace into airtight `VULCANIZED_RUBBER` seals, conveyor belts, and diving hoses.
23. **[F0258] Lithium Battery & Electrolyte Chemistry** — Harvest Salt Flats `LITHIUM_BRINE` and Cave `GRAPHITE` to manufacture rechargeable `Lithium Power Cells` powering portable drills, flashlights, and laser cutters.
24. **[F0259] Reinforced Concrete & Rebar Masonry** — Mix Limestone Dust, Sand, Gravel, and Water inside a Drum Mixer to pour `WET_CONCRETE` that flows briefly like thick mud before hardening around `Iron Rebar` into blast-resistant walls.
25. **[F0260] Tempered Obsidian-Ceramic Heat Shields** — Laminate crushed Obsidian powder with Kaolin clay and fire in a Blast Kiln to produce thermal tiles insulating submersibles and magma harvesters.
26. **[F0261] Portable Tool Sharpening Whetstone** — Handheld repair stone allowing miners in the field to restore `+25%` durability to Bronze/Iron/Steel blades and axes at the cost of grit.
27. **[F0262] Anvil Salvage & Metal Recycling** — Break down obsolete bronze/iron armor and half-broken dungeon tools on a Hydraulic Anvil to reclaim `50%–75%` of their base ingots.
28. **[F0263] Tectonite Crystal Resonance Tuning** — Tune raw Tectonite shards on an Acoustic Calibration Table (`High-Frequency`, `High-Torque`, `Thermal-Sink`) to bias forged tool characteristics.
29. **[F0264] Alloy Heat-Treatment Quenching Mechanic** — Quenching freshly forged hot Steel/Titanium ingots rapidly in a water trough increases hardness (`+15%` durability), whereas oil-quenching boosts edge flexibility (`+10%` swing speed).
30. **[F0265] Geological Seismic Sonar Thumper** — Placeable thumper spike emitting a visible circular radial pulse on screen (`renderer.js`) that pings echoes back from nearby diamond, obsidian cavities, and ore clusters within 25 tiles.
31. **[F0266] Explosive Mining Satchel & Shaped Breaching Charge** — Directional blasting charge destroying a clean `3x3` tunnel wall directly ahead without vaporizing dropped ores like standard TNT.
32. **[F0267] Aluminum Bauxite Refining & Electrolytic Vats** — Mine reddish `BAUXITE_ORE` beneath Savanna/Mesa plateaus and smelt via heavy DC electrolysis into ultra-light `ALUMINUM_INGOT` for gliders and aircraft ribs.
33. **[F0268] Platinum & Palladium Catalyst Veins** — Trace precious catalyst nuggets recovered during Tungsten/Copper centrifugation used to double chemical reagent processing speed.
34. **[F0269] Carbon-Fiber Graphene Loom** — Press purified Graphite flakes under Tectonic Forge heat and pressure to weave featherweight `CARBON_COMPOSITE` plates.
35. **[F0270] Silver & Electrum Conductive Wiring** — Deep Granite `SILVER_ORE` refined into ultra-low-loss electrical busbars and mirror coatings for long-range power transmission.
36. **[F0271] Magnetic Separator Table** — Pass mixed crushed quarry gravel over spinning lodestone drums to sort Iron, Nickel, and Cobalt pellets automatically from worthless gangue stone.
37. **[F0272] Limestone Mortar & Slaked Lime Kiln** — Burn Limestone into Quicklime and slake with water for crisp white stucco plaster, water-filtering beds, and soil pH balancing.
38. **[F0273] Cryogenic Liquid Nitrogen Condenser** — Compress ambient air using high-wattage compressors to bottle `CRYO_COOLANT` used for superconducting magnets and preserving perishable foods.
39. **[F0274] Industrial Lubricant & Hydraulic Fluid Mixing** — Blend Refined Petroleum Oil with Graphite powder into viscous `HYDRAULIC_FLUID`, boosting Tectonic Forge cycle speed by 40% and preventing drill overheating.
40. **[F0275] Diamond-Tipped Rotary Core Drill (Handheld)** — Battery-powered portable mining drill spinning at high RPM to bore `1x2` or `3x3` horizontal corridors rapidly with continuous dust spray particles.
41. **[F0276] Pneumatic Jackhammer & Chisel Rig** — Heavy vibration breaker tearing instantly through concrete, cobblestone, and basalt floors downward while kicking up rock chips.
42. **[F0277] Compressed Air Oxygen Scuba Tanks** — Refillable pressurized steel/titanium tanks strapped to the Chestplate/Back slot extending underwater Abyssal Trench dives from `15s` to `6+ minutes`.
43. **[F0278] Brass Diving Bell & Pressure Suit** — Heavy bolted copper-brass diving armor neutralizing deep-sea hydrostatic crush damage below `Y > surface + 50`.
44. **[F0279] Thermal Asbestos-Free Insulation Suit** — Layered silica-ceramic volcanic gear allowing engineers to wade near active magma pools and Caldera vents without heatstroke ticks.
45. **[F0280] Tectonite Overcharge Hammer (`3x3` Area Strike)** — Heavy two-handed pneumatic sledgehammer delivering chargeable ground-shattering strikes that crack a `3x3` rock face simultaneously.
46. **[F0281] Copper Lightning Rod & Capacitor Harvester** — Tall spire structure attracting storm lightning bolts (`atmosphere.js`), channeling violent strikes directly into underground Tectonite battery banks.
47. **[F0282] Acoustic Tuning Fork & Crystal Shatterer** — Resonant instrument tuned to exact mineral frequencies (`Prism`, `Ice`, `Glass`) shattering brittle crystal walls cleanly from 8 blocks away.
48. **[F0283] Geodesic Rock-Bolting Anchor Gun** — Fires expanding steel expansion bolts into unstable cave roofs to prevent gravel/sand collapse cascades overhead.
49. **[F0284] Slag & Fly-Ash Road Paving Recycling** — Repurpose blast furnace slag waste by pressing it into `SLAG_BRICKS` and smooth high-speed `ASPHALT_ROAD` tiles (+35% walk/vehicle speed).
50. **[F0285] Precision Micrometer & Recipe Blueprint Etcher** — Draft custom crafting shortcuts and inspect exact sub-percent durability wear or alloy purity grades (`99.4% Pure Steel`).
51. **[F0286] Rare Earth Magnetite & Neodymium Shards** — Rare deep-crust mineral drops enhancing Electric Motor torque, Conveyor pull speed, and Mag-Rail acceleration.
52. **[F0287] Cobalt-Blue & Chrome Hard-Anodized Plating** — Electroplate iron/steel structures and tools with corrosion-resistant colored industrial finishes.
53. **[F0288] Portable Camping Brazier & Quick-Smelt Tripod** — Deployable lightweight stove for cooking steaks and smelting tiny copper nuggets on field expeditions before building a full stone furnace.
54. **[F0289] Ceramic Crucible & Acid-Proof Glassware** — Mold clay into retorts, distillation flasks, and lined crucible bowls for reagent refining without shattering at `1,200°C`.
55. **[F0290] Industrial Sieve & Alluvial Panning Box** — Placeable river sluice frame automatically trapping tiny gold flakes, flint, and clay balls from flowing river water.
56. **[F0291] Steam-Powered Auto-Sawmill** — Feed raw Oak, Jungle, Sakura, or Mangrove logs into a circular blade bench for `6 Planks` per log (`+50%` over manual crafting) plus Sawdust briquettes!
57. **[F0292] Wood Kiln & Moisture-Cured Hardwood** — Kiln-dry green planks into `SEASONED_TIMBER` impervious to swamp humidity rot and boasting double structural hardness.
58. **[F0293] Compressed Tectonite Fuel Rods** — High-density orange-cobalt fuel rods crafted from Coal Coke + Tectonite Dust, sustaining blast smelters for 40 full cycles per rod.
59. **[F0294] Borehole Casing Pipes & Structural Struts** — Vertical iron ring segments reinforcing deep vertical mineshafts against lateral mud/sand cave-ins.
60. **[F0295] Thermite Demolition Lance** — Single-use exothermic Iron-Oxide + Aluminum cutting torch burning straight through locked vault doors and Obsidian walls in 3 seconds.
61. **[F0296] Quarry Dynamite Fuse Delay Chains** — String waterproof safety fuses across 20 blocks to detonate staggered sequential mine-face blasts cleanly.
62. **[F0297] Mineral Specimen Polishing Wheel** — Buff rough geodes, amber, emeralds, and quartz into gleaming museum-grade display pedestals boosting base comfort ratings.
63. **[F0298] Phosphor & Glow-Moss Safety Paint** — Brush luminescent mineral paint onto dark cave tunnel walls (`renderer.js`) to leave permanent bright directional trail markers without burning coal torches.
64. **[F0299] Pneumatic Rivet Gun & Truss Assembler** — Rapidly fasten steel girders and corrugated metal siding into industrial factory roofs with metallic pneumatic `pff-clack` sound effects.
65. **[F0300] Sulfur-Concrete Acid-Proof Flooring** — Yellow-gray chemical masonry impervious to acid rain and corrosive cavern drips.
66. **[F0301] Bismuth Rainbow Step-Crystal Growing Tank** — Decorative metallurgical lab vat slowly crystallizing iridescent stepped Bismuth hopper blocks for laboratory decor.
67. **[F0302] Carbide-Edged Chainsaw (`Tier 5+`)** — Fuel-driven toothed bar felling an entire `buildTree()` / `buildJungleTree()` canopy from its base log in one roaring pass (`treeDecayClusters`).
68. **[F0303] Hydraulic Rock-Splitter Wedge** — Silent crackless excavation tool splitting single massive stone boulders cleanly without triggering cave-in vibrations.
69. **[F0304] Tectonic Seismograph Recorder Station** — Stationary drum-and-needle plotter logging nearby explosion shocks, deep boss tremors, and impending fault quakes on paper rolls.
70. **[F0305] Portable Soldering Iron & PCB Repair Kit** — Field tool repairing damaged logic gates, turret circuit boards, and mining drone batteries without dismantling installations.
71. **[F0306] Lead-Lined Radiation/Thermal Shield Bricks** — Dense `GALENA_ORE` -> `LEAD_INGOT` blocks used as industrial counterweight ballast, plumbing pipes, and high-energy reactor shielding.
72. **[F0307] Zinc-Coated Galvanized Iron Blocks** — Mine `SPHALERITE_ORE` to galvanize iron roofs, fences, and water pipes so they never rust during rainy seasons.
73. **[F0308] Automated Ingot Stamping & Coin Mint** — Press refined Gold and Emerald alloys into standardized Frontier Trade Scrip coins accepted by merchant caravans.
74. **[F0309] Cryo-Quenched Super-Hard Blade Edge** — Apply Liquid Nitrogen shock-cooling to freshly forged Tectonite swords for permanent `+15%` armor penetration.
75. **[F0310] Subterranean Obsidian Glass Cutter** — Diamond wire saw harvesting intact `OBSIDIAN` and `PRISM_GLASS` blocks rapidly with zero shatter waste.
76. **[F0311] Multi-Tier Crafting Table Evolution** — Upgrade basic Wooden `CRAFTING_TABLE` into `Engineer's Drafting Bench` (stores internal tool drawer + 27-slot buffer!) -> `Master Assembly Station`.
77. **[F0312] Persistent Crafting Buffer & Auto-Pull Chests** — Place an Engineering Workbench beside chests (`<= 2` tiles) so `craftingmanager.js` pulls recipe ingredients directly from adjacent storage without manual shuffling!
78. **[F0313] Mineral Hardness & Conductivity Inspector Probe** — Right-clicking any world block with a Surveyor Probe shows block ID, exact hardness, conductivity, moisture, and light value.
79. **[F0314] Geothermal Steam Kettle Boiler** — Early-tier vertical brass boiler turning water + coal/magma heat into pressurized steam before full electric grids exist.
80. **[F0315] High-Purity Distilled Water & Boiler Descaling** — Unfiltered swamp water gradually builds mineral scale inside boilers unless filtered through sand/charcoal gravel beds.
81. **[F0316] Basalt Wool Thermal Insulation Lining** — Spin melted volcanic basalt into fibrous gray wool sheets wrapping steam pipes to prevent heat loss across cold Snow biomes.
82. **[F0317] Borax Flux & Crucible Purity Booster** — Add Salt-Flat Borax crystals to Smelting Crucibles to lower alloy melting temperatures (`-30%` fuel cost).
83. **[F0318] Precision Brass Clockwork Escapement Parts** — Micro-machined gear sets needed for automated timers, mechanical sentry turrets, and compass instruments.
84. **[F0319] Tectonite Pressure Gauge Block** — Interactive wall dial visualizing pipeline PSI, boiler steam reserves, and forge compression directly in the game world.
85. **[F0320] Sintered Ceramic Spark Plugs & Igniters** — Electrical ignition components enabling automated furnace lighting, diesel engines, and remote flare triggers.
86. **[F0321] Sintered Diamond Grinding Discs** — Industrial machine consumables mounted inside Ore Crushers and Tool Lathes for faster Tier 5–7 processing.
87. **[F0322] Portable Hand-Cranked Dynamo Torch** — Emergency infinite-life cave flashlight requiring 2 seconds of cranking to output 60 seconds of crisp directional beam light.
88. **[F0323] Manganese Steel Railway Crossings** — Ultra-tough alloy switches resisting heavy freight locomotive wear without degrading.
89. **[F0324] Tectonite Resonance Anvil Armor Trim** — Apply metallic mineral trims (`Copper`, `Gold`, `Emerald`, `Cobalt`, `Basalt`) onto any armor set in `drawCharacter()` for unique stripe aesthetics.
90. **[F0325] Silica Aerogel Buoyancy & Thermal Blocks** — Ultra-light pale-blue translucent blocks craftable late-game that float skyward or insulate extreme deep-mantle outposts.
91. **[F0326] Compressed Air Pneumatic Tube Canisters** — Brass capsules carrying 9 items instantaneously between underground mines and surface base chests.
92. **[F0327] Cobalt-Carbide Tunnel Boring Head** — Massive `3x3` spinning cutter face craftable at the Tectonic Forge for Tunnel-Boring Rail Carts.
93. **[F0328] Mercury-Free Barometric Fluid Tubes** — Precision glass capillary tubes tracking atmospheric pressure shifts across biomes for storm forecasting.
94. **[F0329] Portable Field Assay Crucible Kit** — Single-slot belt item melting raw ore directly into ingots underground at double coal efficiency while trekking.
95. **[F0330] Piezoelectric Floor Pressure Plates** — Tectonite crystal tiles generating tiny electrical pulses every time players, carts, or livestock step across them.
96. **[F0331] Copper Heat-Sink Fins** — Attachable radiator plates placed onto overheating Arc Smelters and Laser Drills to boost sustained duty cycles by 50%.
97. **[F0332] Titanium Surgical Field Splint & Med-Fabricator** — Automated medical bench synthesizing sterile Bandages, Splints, and Antitoxin shots from silk, copper, and herbs.
98. **[F0333] Tectonic Stress Relief Venting Valve** — Underground safety mechanism placed near fault lines to release building crustal tension safely into steam instead of damaging earthquakes.
99. **[F0334] Glass Fiber Optic Signal Cables** — Craftable from `PRISM_GLASS` strands carrying 16 multiplexed logic channels across one tile width with zero signal decay.
100. **[F0335] Industrial Centrifuge Isotope & Mineral Sorter** — High-RPM spinning drum separating Trace Sulfur, Platinum, Silicon, and Tectonite Micro-Dust from ordinary stone dust.
101. **[F0336] Alloy Armor Stress & Dent Visual Overlay** — Damaged armor pieces show subtle visual scratches on the HUD icon and trigger metallic clank audio cues below 20% durability.
102. **[F0337] Pneumatic Nailgun Fastener Ammunition** — Bulk cheap steel nails forged 64-at-a-time for both rapid timber scaffolding and close-range ranged combat.
103. **[F0338] Deep-Core Tectonite Resonator Beacon** — Late-game monument block stabilizing a 40-block radius against hostile spawns, seismic tremors, and storm damage via active kinetic-harmonic dampening.
104. **[F0339] Material Dictionary & Ore-Tag Unification (`recipes.js`)** — Unified ingredient tags (`#any_planks`, `#any_copper`, `#any_hard_stone`, `#any_fuel`) eliminating duplicate recipe clutter across 25+ biome materials.
105. **[F0340] Master Metallurgy Certificate & Blueprint Codex Track** — Completing every alloy, crucible cast, and Tier 7 forge craft unlocks the gilded *Chief Foundry Metallurgist* emblem and store frame.

---

## Domain 4: Industrial Automation, Quarry Rigs, Conveyor Logistics & Logic Circuits (`F0341` – `F0465` | 125 Features)

1. **[F0341] Kinetic Torque Shafts & Gearboxes** — Transmit mechanical RPM and Torque along horizontal/vertical Iron and Brass shafts with animated rotating pixel cog sprites and stress overload snapping.
2. **[F0342] Windmill Sail Towers** — Multi-blade cloth/wood rotors generating steady mechanical torque proportional to altitude (`Y`), biome wind speed, and unobstructed sail radius.
3. **[F0343] Overshot & Undershot Waterwheels** — Spin dynamically when placed adjacent to flowing water channels (`fluids.js`), rewarding engineered mountain aqueducts and river dams.
4. **[F0344] Flywheel Kinetic Energy Buffers** — Heavy cast-iron spinning discs storing excess mechanical torque during peak wind/steam output and smoothing rotational dips during heavy machining.
5. **[F0345] Belt Conveyor System (`3 Speed Tiers`)** — Animated rubber/steel/magnetic tread belts transporting dropped items (`ItemDrop`), entities, and unpacked crates cleanly across chunks with directional arrowheads.
6. **[F0346] Elevated Belt Bridges & Underground Belt Tunnels** — Cross perpendicular conveyor lines cleanly via arched overpasses or recessed tunnel hoods without jamming items.
7. **[F0347] Smart Item Filter Splitters & Mergers** — Configurable 2-way and 3-way belt junctions filtering exact `IDS` items, item categories (`Ores`, `Fuel`), or balanced round-robin distribution.
8. **[F0348] Articulated Robotic Mechanical Inserter Arms** — Swinging brass/steel claw arms picking items off belts and loading exact quantities into Furnaces, Crucibles, Chests, or Auto-Crafters.
9. **[F0349] Long-Reach & Stack-Filter Inserter Variants** — Upgraded hydraulic arms grabbing full `64-item` stacks in one swing or spanning across `2-tile` parallel assembly gaps.
10. **[F0350] Automated Overhead Quarry Gantry Rig** — Place two horizontal frame rails over an area up to `48` blocks wide; a moving trolley lowers a spinning cable-drill column down to bedrock, piping mined blocks back up to storage chests!
11. **[F0351] Self-Propelling Horizontal Tunnel Boring Rig** — Rail-mounted `3x3` rotating cutter train laying its own steel track behind it, lighting tunnels with automated torch placers, and storing excavated rock in trailing cargo carts.
12. **[F0352] Stationary Deep-Core Vertical Auger** — Compact `2x3` borehole rig drilling straight down `1x1` to bedrock and continuously cycling ore buckets upward along a chain hoist.
13. **[F0353] Pressurized Fluid Pipe Network** — Dedicated copper/steel/glass liquid conduits carrying `Water`, `Lava`, `Crude Oil`, `Steam`, `Coolant`, and `Liquid Fertilizer` independent of loose cellular automata blocks.
14. **[F0354] High-Head Centrifugal Fluid Pumps** — Draw surface lakes, deep aquifers, or magma reservoirs into pipe networks with animated intake suction ripples and adjustable flow valves.
15. **[F0355] Modular Multi-Block Liquid Storage Tanks** — Stackable riveted iron and glass fluid silos showing live colored internal liquid levels and holding `16,000+` buckets of fluid per tower.
16. **[F0356] Fluid Filter Valves & Backflow Check Gates** — Prevent magma from backing up into water cooling pipes and route distinct liquids cleanly through shared junction manifolds.
17. **[F0357] Pneumatic Item Dispatch Tubes** — High-velocity transparent glass tubes shooting item capsules across 200+ tiles in under 2 seconds using air-compressor pressure.
18. **[F0358] Automated Blueprint Assembly Crafter** — Powered fabrication box holding a target recipe template, automatically pulling buffered ingredients and spitting finished goods onto exit belts.
19. **[F0359] Industrial Ore Jaw Crusher & Roller Mill** — Twin spinning steel drums crushing raw ore blocks into `2x Ore Dust` with sparks, vibration, and audible crunch cadence.
20. **[F0360] Sluice Hydro-Washer & Mineral Flotation Vat** — Washes crushed ore dust in circulating water currents to separate extra secondary nuggets (`Gold` from `Copper`, `Silver` from `Lead`).
21. **[F0361] Coal-Fired Steam Engine Generator** — Burns Coal, Charcoal, Peat, or Wood to boil water into Steam, driving a reciprocating piston dynamo outputting steady Tectonite Watts (`TW`).
22. **[F0362] Geothermal Deep-Crust Heat Exchanger** — Copper fin coil sunk directly into deep Lava pools or Caldera magma vents generating continuous zero-fuel electricity (`450 TW`) with rising steam plumes.
23. **[F0363] Tracking Solar Heliostat Mirror Array** — Surface glass mirror panels rotating subtly across `timeOfDay` (`0.95` to `0.55`) to track sunlight and focus power onto central solar thermal towers.
24. **[F0364] Petroleum Diesel Combustion Generator** — High-density portable liquid-fuel generator bursting into rapid backup power (`900 TW`) with animated exhaust smoke stacks.
25. **[F0365] Tectonite Super-Capacitor Battery Bank** — Multi-block Cobalt/Lithium energy vault storing surplus daytime solar/wind generation (`500 kWh`) with crisp 10-segment front LED charge bars.
26. **[F0366] Insulated Copper & Silver Power Poles** — String visible catenary sagging power lines across valleys (`renderer.js`) transmitting high-voltage electricity cleanly over 32-block spans without underground digging.
27. **[F0367] Step-Down Power Transformers & Breaker Switches** — Isolate factory wings with tactile pull-lever circuit breakers and prevent brownouts by prioritizing critical base defenses and life support.
28. **[F0368] Copper Logic Signal Wiring (`Red/Blue/Green Channels`)** — Overlay non-blocking signal wires behind tiles with toggleable Logic-View lens glasses so factory builds remain visually tidy.
29. **[F0369] Complete Boolean Gate Suite** — Placeable 1x1 microchip blocks implementing `AND`, `OR`, `NOT`, `XOR`, `NAND`, `NOR`, `RS-Latch`, `Edge Pulse`, and `T-FlipFlop` logic.
30. **[F0370] Programmable Interval Clock & Sequencer** — Dial-configurable timer (`0.1s` to `60m`) driving synchronized piston airlocks, farm harvesters, and rail departures.
31. **[F0371] Analog Comparator & Chest Fill-Level Reader** — Emits signal strength `0–15` proportional to chest fullness, tank fluid percentage, furnace heat, or battery charge.
32. **[F0372] Optical Laser Tripwire & Photo-Gate Sensor** — Projects crisp visible laser beams up to 16 blocks across corridors, triggering alarms, blast doors, or counters when players or mobs cross.
33. **[F0373] Proximity Motion & Acoustic Vibration Sensors** — Detect nearby footsteps, falling sand, or minecart arrivals within a configurable `2–8` block radius.
34. **[F0374] Weather, Daylight & Temperature Sensors** — Output automated signals at dusk (`timeOfDay >= 0.58`), during storms, or above thermal thresholds to roll shut storm shutters or fire streetlights.
35. **[F0375] Hydraulic Extender Pistons & Sticky Clamps** — Push/pull blocks up to 4 tiles smoothly (`1x1` or `2x2` heavy pistons) for hidden bunker doors, drawbridges, elevators, and block crushers.
36. **[F0376] Block Placer & Breaker Actuator Heads** — Automated machine faces that place solid blocks onto conveyor-fed work zones (tree farms, concrete pouring) or break mature blocks directly in front of them.
37. **[F0377] Automated Tree Planter & Forestry Harvester Rig** — Rail gantry or stationary arm replanting Saplings on grass (`canSaplingGrowAt`), monitoring growth queues, and felling mature trunks automatically.
38. **[F0378] Automated Crop Harvester & Seed Re-Planter Rail** — Sweeping combine bar gliding across irrigated farmland (`WHEAT_STAGE_4`, `MELON`, `SUNBURST_MELON`), harvesting mature produce and replanting seeds automatically.
39. **[F0379] Automated Animal Feeder, Milker & Shearer Station** — Proximity dispenser feeding wheat/seeds to nearby livestock, shearing wool with integrated Kinetic Shears, and bottling milk into stainless tanks.
40. **[F0380] Conveyor Belt Item Counter & Bottleneck Alarm** — Optical bridge reading exact `items/min` throughput over a belt and flashing an amber warning lamp if throughput stalls for 30 seconds.
41. **[F0381] Magnetic Overhead Item Vacuum Collector** — Sweeps loose dropped items within a `6-block` cone into connected chests, ideal for mob farms, quarries, and blast-mining pits.
42. **[F0382] Automated Torch & Lamp Streetlight Grid** — Wired low-draw electric floodlights and wall lamps switching on cleanly at sunset without consuming coal torches.
43. **[F0383] Industrial Blast-Proof Airlock Doors** — Multi-tile sliding steel bulkhead doors opening swiftly via signal logic while holding back ocean water, lava flows, and siege explosives.
44. **[F0384] Programmable 7-Segment Pixel Display & Siren Beacon** — Large numeric LED wall digits showing live battery percentage, ore reserves, or countdown timers paired with klaxon horn sirens.
45. **[F0385] Automated Cobblestone & Basalt Extruder** — Internal water-lava heat exchanger chamber generating smooth Cobblestone, Stone, or Basalt blocks continuously onto an output breaker without messy loose spills.
46. **[F0386] Steam-Powered Rock Tumbler & Gravel Sifter** — Automatically processes excess Cobblestone waste into Sand, Flint, Clay, and trace Iron/Gold nuggets so quarry stone never clogs storage!
47. **[F0387] High-Density Bulk Storage Silo Drawers** — Dedicated single-item vertical warehouse barrels storing `4,096+` units of one material (`Stone`, `Coal`, `Iron`) with front quantity readouts and instant deposit/withdraw clicks.
48. **[F0388] Logistics Inventory Controller Terminal** — Unified master terminal indexing every connected Chest and Bulk Silo across a wired storage network (`Search + Extract` from one screen!).
49. **[F0389] Automated Drone Docking Pad & Cargo Quadcopter** — Programmable battery-powered flying courier drone flying point-to-point between remote mines and your main base depot!
50. **[F0390] Autonomous Tracked Mining Rover Bot** — Small programmable tracked robot tunneling horizontally along ore veins using onboard sonar and returning to base dock when its cargo tray fills.
51. **[F0391] Oil Refinery Fractional Distillation Tower** — Multi-story steel tower cracking pumped Crude Oil into `Diesel Fuel`, `Lubricant`, `Sulfur Gas`, and `Asphalt Tar`.
52. **[F0392] Chemical Mixer & Plastic Polymerizer Vat** — Synthesizes refined petroleum + salt chlorine into durable `INDUSTRIAL_PLASTIC` sheets for insulation, waterproof wiring, and circuit boards.
53. **[F0393] Automated Charcoal & Timber Drying Kiln** — Continuous conveyor-fed brick tunnel slowly converting wet logs into charcoal or seasoned planks with zero player babysitting.
54. **[F0394] Electromagnet Crane & Scrap Magnet Arm** — Overhead trolley lifting dropped steel blocks, minecarts, or iron crates across factory yards.
55. **[F0395] Pressure-Plate Conveyor Diverter Gate** — Weight-calibrated flap routing heavy ore crates left and light food baskets right cleanly.
56. **[F0396] Automated Smelting Crucible Pouring Arm** — Feeds molten ingots automatically onto a conveyor cooling water bath so metal bars never pile up uncollected.
57. **[F0397] Geothermal Desalination & Salt Evaporator Pan** — Boils ocean seawater via solar mirrors or steam heat to yield pure `Fresh Water` + `Refined Salt` + trace `Lithium`.
58. **[F0398] Automated Liquid Ice & Snow Freezer Tunnel** — Cryo-cooled belt chamber freezing piped water cleanly into solid `ICE` and `PACKED_ICE` blocks for cooling reactors or ice-boat highways.
59. **[F0399] Motorized Freight Elevator Platform** — Vertical cable-hoisted `3x1` to `5x1` steel lift riding along guide rails smoothly between surface workshops and `-200m` deep mines.
60. **[F0400] Conveyor Sorting Barcode / Color Filter Tags** — Tag crates with 8 industrial color stripes (`Red=Ore`, `Blue=Fluid`, `Green=Bio`) enabling multi-item freight routing via single belt highways.
61. **[F0401] Wireless Short-Range Radio Telemetry Transceiver** — Pair two `Radio Relays` on matching numeric frequencies (`00–99`) to toggle remote quarry pumps or warning sirens across mountains without running wire.
62. **[F0402] Industrial Dust Collector & Air Scrubber** — Cleans coal smoke and sulfur soot particles from underground factory rooms, preventing smog visibility haze and recovering trace sulfur dust.
63. **[F0403] Automated Fish & Kelp Tidal Weir Trap** — Coastal hydraulic gate capturing fish and drifting kelp at changing tides into an accessible riverside basket.
64. **[F0404] Pneumatic Seed Drill & Fertilizer Spreader** — Automated overhead rail cart spraying liquid NPK fertilizer onto farmland below for 2x crop growth velocity.
65. **[F0405] Acoustic Cave-In Monitor & Emergency Sirens** — Continuously checks roof structural tension around quarry excavations, sounding warning chimes and firing emergency support pistons if gravel shifts.
66. **[F0406] Mechanical Clockwork Turntable Block Rotator** — Spins directional blocks (`Stairs`, `Inserters`, `Pistons`, `Belts`, `Cannons`) `90°` on every incoming logic pulse.
67. **[F0407] High-Speed Item Cannon / Pneumatic Launcher** — Launches packaged ore bundles cleanly in a parabolic ballistic arc across canyons into a waiting cushioned Hopper Funnel net!
68. **[F0408] Automated Composting & Bio-Gas Digester Drum** — Ferments rotten flesh, leaves, seeds, and manure into rich `Rich Compost` and flammable `Methane Bio-Gas` fuel.
69. **[F0409] Automated Glass & Brick Kiln Press** — Stamps wet clay and sand continuously into crisp `Brick Blocks`, `Terracotta Tiles`, and `Glass Panes`.
70. **[F0410] Modular Nuclear-Free Tectonite Geothermal Core** — Endgame mega-turbine harnessing deep-mantle tectonic compression (`Y > WORLD_HEIGHT - 30`) to output `5,000 TW` continuously across an entire mega-base.
71. **[F0411] Circuit Board Etching & Solder Assembly Bench** — Craft `Basic Logic Boards`, `Advanced Microcontrollers`, and `AI Drone Cores` from copper foil, silicon wafers, and tin-lead solder.
72. **[F0412] Factory Power Grid Graph Analyzer Tool** — Right-clicking any power pole opens a crisp sparkline HUD modal plotting `Generation vs Consumption (kW)`, peak bottlenecks, and storage time remaining.
73. **[F0413] Priority Load-Shedding Relay** — Automatically cuts power to non-essential smelters if grid batteries fall below `20%`, preserving base defenses and life-support airlocks.
74. **[F0414] Automated Repair & Refuel Drone Dock** — Top up nearby turrets' ammo boxes, charge player battery tools, and repair damaged perimeter walls using stocked iron/copper plates.
75. **[F0415] Subterranean Magma Pump & Obsidian Cast Mold** — Pump deep lava into a water-cooled brass mold to cast solid `OBSIDIAN` fortifications automatically on the surface.
76. **[F0416] Hydraulic Press Briquetter** — Compresses loose Coal Dust, Charcoal, Sawdust, and Peat into dense uniform fuel bricks maximizing furnace burn stacks.
77. **[F0417] Automated Wool Loom & Canvas Weaver** — Spins sheared sheep wool or plant hemp fibers into Sailcloth (for Windmills & Airships), Rope, and Carpets.
78. **[F0418] Logic Arithmetic Math Unit (`+`, `-`, `*`, `/`, `%`)** — Process multi-bit analog signal wires to calculate exact warehouse ratios, fuel reserves, or railway timetable delays.
79. **[F0419] Fluid Heat Exchanger & Steam Turbine Loop** — Closed-loop high-efficiency thermal cycle recovering condensed warm water back into boilers with 95% fluid conservation.
80. **[F0420] Automated Mob Loot Separator & Grinder Trap** — Conveyor floors driving hostile raiders into spinning saw-blades or spike pits while magnetically sorting Bones, Silk, and Sulfur into labeled silos.
81. **[F0421] Kinetic Spring Catapult Pad** — Compressed steel coil launchpad flinging players, carts, or crates cleanly onto upper factory balconies when triggered by pressure pads.
82. **[F0422] Automated Concrete Mixer & Block Printer** — Prints pre-configured structural wall columns upward automatically during megaproject construction.
83. **[F0423] Magnetic Rail Accelerator Loader** — Automatically fires filled ore canisters along underground vacuum tubes whenever a mining quarry silo hits 100%.
84. **[F0424] Industrial Floodlight Tower (32-Block Cone)** — Swiveling high-intensity halogen spotlight sweeping factory yards or cutting deep black visibility inside massive quarry pits.
85. **[F0425] Programmable Musical Chime & Factory Shift Horn** — Logic-wired brass chime block playing selectable pitch notes (`C3–C6`) to compose automated base doorbells or shift-change whistles.
86. **[F0426] Conveyor Belt Speed Governor & Metering Gate** — Throttles belt item discharge to exact rates (`1 item / 5s`) so furnaces never swallow excess fuel wastefully.
87. **[F0427] Automated Salt & Ice Brine Chiller Loop** — Circulates sub-zero cryo fluid beneath greenhouse floors or server/battery rooms to stop thermal throttling.
88. **[F0428] Ore Density Scanner Array (Chunk Heatmap)** — Triangulates 3 powered surface radar dishes to draw a real-time deep mineral richness overlay across the Fullscreen Map (`[M]`).
89. **[F0429] Automated Packaging Crates (`Crate 16x`)** — Compresses 16 identical items into one stackable wooden/steel shipping crate for ultra-dense rail and drone haulage.
90. **[F0430] Unpacking & Depalletizing Belt Station** — Automatically breaks shipping crates open cleanly at factory entrances and recycles empty crate frames back onto return belts!
91. **[F0431] Liquid Nitrogen Fire-Suppression Sprinkler** — Ceiling sensor pipes automatically dousing accidental workshop fires or magma splashes within 0.5 seconds.
92. **[F0432] Automated Ore Assay Lab Scanner** — Reads crushed ore stream composition on belts and triggers sorting diverters by exact element density.
93. **[F0433] Piston-Driven Tide Lock & Canal Gate** — Multi-block floodgate sealing coastal drydocks so engineers can build submersibles dry, then flood the basin smoothly to launch.
94. **[F0434] Kinetic Brake & Clutch Coupling Block** — Disconnects heavy quarry mills or wind turbines cleanly via logic signal without breaking shaft lines.
95. **[F0435] Automated Battery Swapper Station** — Docks depleted drone or rover lithium packs on a charging rail and immediately pops a freshly charged cell inside.
96. **[F0436] Underground Ventilation Exhaust Ducts** — Pressurized air ducts venting toxic volcanic fumes and coal boiler smoke smoothly up to surface chimneys.
97. **[F0437] Conveyor Item Painting & Dye Sprayer** — Automated nozzle spraying passing wool, glass, terracotta, and concrete blocks into 16 customizable factory color palettes.
98. **[F0438] Programmable Logic ROM Tape Cartridge** — Store 16-step repeatable factory routines (`Door Sequence`, `Airship Docking Protocol`) on removable magnetic tape cassettes.
99. **[F0439] Automated Quarry Ore Vein-Follower Mode** — Smart drill upgrade (`Tectonic Bore Head`) steering diagonally along detected high-grade Gold, Diamond, and Tectonite veins instead of blind vertical digging.
100. **[F0440] Modular Factory Blueprint Copy-Paste Tool (`Automation`)** — Save complete belt, shaft, pipe, and logic gate wiring layouts as reusable schematics placing ghost previews in one click.
101. **[F0441] Optical Laser Mirror Power Relay** — Line-of-sight concentrated light beam firing across deep ravines or between Floating Sky-Isles to transfer wireless thermal/solar energy.
102. **[F0442] Automated Greenhouse Pollinator Bees Box** — Mechanical hive release gate boosting nearby irrigated crop speed and cross-breeding mutation odds.
103. **[F0443] Steel Hopper-Bottom Minecart Unloader** — Dedicated track block halting freight minecarts momentarily to vacuum all cargo onto underground conveyor arteries before releasing the cart.
104. **[F0444] Automated Quarry Bridge & Scaffolding Layer** — Quarry bots lay temporary plank bridges over cavern holes automatically so ground workers don't plummet into active bore pits.
105. **[F0445] Tectonite Capacitor Overclock Module (`Machines`)** — Slot Tectonite Capacitors into Crushers, Auto-Crafters, or Drills to push speed to `250%` at `3x` power draw and audible turbine whine.
106. **[F0446] Fluid Level Float Switch** — Mechanical bobber inside tanks or water basins emitting ON/OFF logic signals at exact waterlines to prevent quarry flooding.
107. **[F0447] Automated Charcoal Pit Burner** — Stackable mud-sealed timber clamp slowly converting 64 logs in place into rich charcoal lumps overnight.
108. **[F0448] Precision Liquid Pipette & Micro-Doser** — Automated chemical injector metering exact 10mL reagent drops into brewing/refining vats without contamination.
109. **[F0449] Multi-Floor Pneumatic Dumbwaiter Lift** — 1x1 compact vertical parcel shaft transporting chests' worth of tools cleanly between living quarters and underground workshops.
110. **[F0450] Chunk Loader Anchor Beacon** — Powered Tectonite gyroscope keeping up to a `3x3` chunk industrial district simulating smoothly even while the player explores across the continent.
111. **[F0451] Automated Ore Smelt-Queue Prioritizer** — Dynamic logic switch routing scarce fuel automatically toward Emergency Repair Steel whenever base wall integrity drops.
112. **[F0452] High-Pressure Waterjet Cutter Bench** — Industrial precision cutter slicing stone, marble, and obsidian cleanly into decorative architectural stairs, pillars, and micro-slabs.
113. **[F0453] Automated Compost & Worm Bin Soil Enricher** — Turns farm chaff continuously into high-grade fertilizer pellets piped straight into hydroponic manifolds.
114. **[F0454] Wind-Direction Weather Vane Sensor** — Detects shifting storm winds and swivels multi-block Windmill towers automatically for maximum seasonal RPM.
115. **[F0455] Kinetic Trapdoor Drop-Chute** — Logic-controlled floor flap flushing sorted tailings, mob drops, or unwanted gravel cleanly into magma incinerators.
116. **[F0456] Automated Seed Sorter & Purity Grader** — Filters harvested crops so highest-yield mutant seeds route back to Planters while surplus seeds head to Cooking/Oil presses.
117. **[F0457] Submersible Tether Winch & Oxygen Hose Reel** — Surface pump barge feeding compressed air through a flexible floating hose down to underwater Quarry rigs and divers!
118. **[F0458] Industrial Acoustic Sound-Dampener Foam Blocks** — Absorbs loud crusher and turbine noise radii inside underground bases so living quarters remain quiet.
119. **[F0459] Logic Debugger Handheld Oscilloscope** — Displays live signal waveform pulse history (`HIGH/LOW` ticks) over any wire or gate for effortless circuit troubleshooting.
120. **[F0460] Automated Emergency Backup Generator Trigger** — Fires auxiliary Diesel turbines within `1s` whenever battery banks fall below 10% and shuts them off cleanly once solar resumes.
121. **[F0461] Mechanical Sieve Sand-Sluice Collector** — Washes endless desert sand dunes in automated drums for trace Glass Quartz, Saltpeter, and Gold flecks.
122. **[F0462] Rail-Mounted Mobile Crane Builder** — Traverses factory yard tracks automatically assembling heavy multi-block turbines and vehicle hulls from crate parts.
123. **[F0463] Modular Pipe Color Coding & Pressure Valves** — Paint copper/steel pipes with 8 industrial hues (`Blue=Water`, `Orange=Lava`, `Yellow=Oil`, `White=Steam`) allowing adjacent distinct pipes without cross-connecting!
124. **[F0464] Self-Diagnostic Automation Tick Profiler** — F3 telemetry breakdown listing exact millisecond budgets per factory cluster (`Conveyors: 0.14ms | Drills: 0.09ms | Logic: 0.03ms`).
125. **[F0465] Industrial Megaproject Milestone Tracker** — Built-in schematic checklist guiding players from a 1-steam-piston workshop to a continent-spanning automated Tectonite Foundry!

---

## Domain 5: Combat, Boss Encounters, Mechanical Dungeons, Weapons & Gadgets (`F0466` – `F0590` | 125 Features)

### A. Core Combat Overhaul & Tactical Movement
1. **[F0466] Directional Melee Arcs & Combo Cadence** — Upgrade `player.js` sword/axe swings into 3-step rhythmic combos (`Horizontal Slash -> Reverse Cleave -> Overhead Heavy Strike`) with weapon-length hitboxes.
2. **[F0467] Charged Heavy Attack & Armor Break** — Hold Primary Attack for `0.6s` to wind up a sparkling kinetic strike shattering hostile mob shields, cracking stone poise, and launching enemies backward.
3. **[F0468] Timed Shield Parry & Riposte Window** — Equip crafted `Wood`, `Iron`, `Steel`, or `Tectonite Riot Shields` in Offhand (`inventory[27]`); blocking within `180ms` of an impact deflects 100% damage and stuns the attacker!
4. **[F0469] Kinetic Dash-Roll with Stamina Gauge** — Double-tap movement or press `Shift/Dash` to execute a brief low-profile combat dash-roll over ground attacks with brief hazard evasion and stamina regeneration.
5. **[F0470] Weapon Weight, Reach & Stagger Poise System** — Fast `Shadowfang Daggers` strike rapidly inside tight caves while long `Halberds` keep Creepers safely outside fuse trigger range (`REACH + 1.5`).
6. **[F0471] Directional Knockback & Wall-Slam Bonus** — Launching mobs hard into solid stone walls deals crisp concussion bonus impact damage with stone-dust hitstop micro-freeze (`35ms`).
7. **[F0472] Locational Weak-Spot Critical Hits** — Aerial plunging downward strikes and precision headshots with bows/railguns trigger high-contrast crisp crits with ringing steel harmonics.
8. **[F0473] Offhand Dual-Tool / Weapon Synergy** — Hold a `Shield`, `Torch/Lantern`, `Grappling Hook`, or `Pistol` in offhand slot `27` for instant secondary action via Right-Click or `[V]`!
9. **[F0474] Mob Morale, Pack Alert & Retreat AI** — Extend `mobs.js` Zombie Alert Pulse so smart biome raiders flank around shields, duck behind cover from arrows, and retreat if heavily outnumbered at dawn.
10. **[F0475] Elemental Hazard Interactions (Wet / Oiled / Burning)** — Soaking enemies with water hoses conducts electric Tectonite shocks cleanly across groups; coating enemies in crude oil amplifies thermal flare ignition!

### B. Weapons, Firearms, Gadgets & Deployable Gear
11. **[F0476] Pneumatic Grappling Hook (`GRAPPLING_HOOK`)** — Fire a steel barbed tether that latches solidly onto rock/wood surfaces, allowing both rapid zip-retraction (`Jump/Reel`) and smooth pendulum cavern swinging!
12. **[F0477] Canvas & Carbon Hang-Glider (`GLIDER_WING`)** — Deploy aerodynamically mid-air by holding Jump while falling; ride rising desert/volcanic thermal updrafts cleanly across entire valleys!
13. **[F0478] Twin-Nozzle Hydraulic Steam Jetpack** — Fueled by water + coal or compressed battery pressure, enabling burst vertical ascent and controlled hover-welding during tall builds.
14. **[F0479] Recurve Compound Bow & Specialized Arrows** — Craftable bows firing `Flint`, `Steel-Piercing`, `Fire-Phosphor`, `Rope-Ladder`, and `Concussion-Flash` arrows with true gravity drop curves.
15. **[F0480] Crank-Loaded Repeating Crossbow** — High-velocity flat trajectory bolt launcher holding a 6-bolt rotary magazine for snappy cave corridor skirmishes.
16. **[F0481] Pneumatic Rivet & Nailgun Carbine** — Rapid-fire pressurized air rifle firing cheap iron nails with crisp metallic recoil and brass air-hiss audio.
17. **[F0482] Tectonite Electromagnetic Rail-Accelerator** — Late-game precision sniper firing hyper-velocity tungsten slugs that pierce multiple armored targets and shatter rock obstacles behind them.
18. **[F0483] Volatile Molotov & Thermite Flasks** — Thrown glass vials coating stone floors in brief burning oil slicks to seal choke points against zombie hordes.
19. **[F0484] Concussion Flashbang & Acoustic Stun Charge** — Blind and stun cave dwellers (`Gloomstalkers`, `Vipers`, `Militia`) for 4 seconds with zero terrain block destruction.
20. **[F0485] Signal Flare Pistol & Parachute Illumination Flares** — Fire burning magnesium flares high into subterranean dome caverns or stormy skies, illuminating a `14-block` radius for 45 seconds!
21. **[F0486] Throwable Boomerang & Saw-Disc Glaive** — Curved weighted steel returning smoothly to the thrower's hand along a curved trajectory while slicing multiple targets and harvesting distant switches/fruits.
22. **[F0487] Kinetic Shock-Baton & Taser Lance** — Battery-powered melee baton delivering high voltage stun arcs against mechanical drones and water-logged mobs.
23. **[F0488] Deployable Auto-Sentry Brass Turret** — Tripod-mounted clockwork/electric turret scanning a `16-block` arc, tracking hostile tags via optical lens, and burning loaded nail/bullet magazines.
24. **[F0489] Portable Ballistic Steel Riot Barricade** — Deployable folding cover plate snapping straight onto ground tiles to shield archers and block Creeper blasts.
25. **[F0490] Pressure Trip-Mine & Caltrop Scatter Pouch** — Tactical floor defenses slowing rushing mobs (`Mobs.js`) with bleed/stagger ticks and launching defensive shrapnel bursts.
26. **[F0491] Tectonic Seismic Slam Gauntlets** — Paired hydraulic gauntlets smashing downward mid-jump to trigger localized ground fissures knocking nearby attackers skyward.
27. **[F0492] Acoustic Shockwave Horn** — Hand-pumped compressed-air brass horn pushing projectiles and leaping Creepers backward 5 tiles via pure concussive blast.
28. **[F0493] Portable Flame-Projector Torch** — Refillable diesel-fueled nozzle spraying short-range thermal jets that ignite targets, clear dense cobwebs, and melt cave ice instantly.
29. **[F0494] Cryo-Foam Freezing Sprayer** — Sprays rapid-expanding frost gel freezing water bridges mid-combat and immobilizing fast desert Scorpions/Vipers inside brittle ice blocks!
30. **[F0495] Magnetic Shielding Gauntlet** — Temporarily attracts incoming metallic arrows and thrown blades into a safe orbit buffer before flinging them back!
31. **[F0496] Optical Laser Rangefinder & Scope Attachment** — Craftable scope snapping onto bows and railguns extending camera look-ahead smoothly toward cursor aim (`renderer.js`).
32. **[F0497] Tactical Smoke Canister & Thermal Goggles** — Break hostile mob line-of-sight inside billowing gray smoke clouds while viewing bright infrared silhouettes through crafted `Thermal Goggles`.
33. **[F0498] Clockwork Spider-Bot Decoy Bomb** — Wind-up ticking mechanical decoy scurrying toward mobs, drawing Creeper/Zombie aggro, and detonating harmlessly or with shock sparks.
34. **[F0499] Reinforced Climbing Crampons & Ice Axes** — Equip in Boots/Offhand to latch onto vertical sheer cliff walls and scale ice overhangs smoothly without ladders.
35. **[F0500] Parachute Emergency Reserve Pack** — Auto-deploys cleanly if falling past lethal velocity threshold without holding Hang-Glider, saving Hardcore explorers from sudden chasm falls.

### C. Hostile Ecology, Mechanical Dungeons & 8 Multi-Phase Boss Encounters
36. **[F0501] Volcanic Magma Beetle & Obsidian Brute (`mobs.js`)** — Armored volcanic crust insects deflecting wooden swords and rolling heated boulders across caldera basalt ridges.
37. **[F0502] Bog Slime & Acidic Marsh Leech** — Elastic splitting Swamp slimes splitting into smaller hops when cut unless frozen or crushed with blunt hammers.
38. **[F0503] Canyon Viper & Armored Sand Scorpion** — Camouflaged Mesa ambushers lunging from red sandstone ledges with paralyzing venom projectiles.
39. **[F0504] Clockwork Sentry Drones & Steam Walkers** — Ancient automated security guardians patrolling subterranean vaults with sweeping crimson target lasers and spinning saw arms.
40. **[F0505] Abyssal Pressure-Crabs & Electric Eel Swarms** — Deep-ocean threats flashing warning bioluminescent arcs before discharging underwater electrical shock rings.
41. **[F0506] Sky-Raptor Cliff Hawks & Storm Harriers** — Agile aerial predators diving onto high mountain ledges and Sky-Archipelagos, trying to knock careless climbers off edges!
42. **[F0507] Cave Rock-Mimic Hermit Crabs** — Disguised beneath loose Stone or Coal Ore shells that sprout four stony legs and scuttle away or nip miners who strike them.
43. **[F0508] Pyroclastic Bomb-Spitters** — Deep-mantle amphibians lobbing slow molten slag globs that harden temporarily on floors unless dodged.
44. **[F0509] Subterranean Clockwork Mineshaft Complexes** — Huge procedural underground steel-and-brick dungeon wings sealed by blast doors containing gear puzzles, crushers, and rare blueprints.
45. **[F0510] Submerged Abyssal Naval Bunker** — Watertight sunken concrete facility locked behind flooded airlocks drained by repairing manual bilge pumps inside!
46. **[F0511] Volcanic Foundry Citadel Ruin** — Multi-story obsidian fortress suspended over caldera magma pools featuring piston-trap bridges, automated flame jets, and loot vaults.
47. **[F0512] Frozen Cryo-Lab Bunker** — Buried beneath Glacial Ice Shelves preserving cryo-stasis pods, prototype Titanium hulls, and rogue malfunctioning frost-turrets.
48. **[F0513] Desert Sandstone Pyramid & Sliding-Sand Traps** — Pressure-plate sealed sandstone tomb triggering slow falling-sand chamber collapses unless players spot and disarm counterweight switches!
49. **[F0514] Sky-Archipelago Wind-Beacon Bastion** — Suspended basalt fortress guarding rare Aluminum/Tectonite capacitors amidst howling gale knockback zones.
50. **[F0515] BOSS 1: The Clockwork Quarry Goliath** — Towering 6-block hydraulic excavation mech awakened in deep abandoned Mineshafts; features breakable knee-gear armor plates, steam-vent phases, and sweeping drill arms.
51. **[F0516] BOSS 2: Pyro-Crust Magma Bore-Wyrm** — Segmented armored basalt serpent tunneling dynamically through Caldera walls, erupting upward from magma pools and showering falling volcanic boulders.
52. **[F0517] BOSS 3: Abyssal Bathysphere Leviathan** — Massive armored crustacean/mechanical submersible hybrid patrolling deep Ocean Trenches using sonar shockwaves and hydro-jet charges.
53. **[F0518] BOSS 4: Apex Canyon Matriarch Scorpion** — Giant plated desert arachnid summoning burrowing sand-nymphs, firing barbed poison volleys, and hiding beneath sandstorms during Phase 2.
54. **[F0519] BOSS 5: Cryo-Storm Glacier Condor** — Massive alpine winged apex predator roosting atop sky peaks, whipping blinding localized blizzard gusts and dropping shattering ice-lances.
55. **[F0520] BOSS 6: Overclocked Tectonic Automaton ("MK-IV ATLAS")** — Rogue autonomous Atlas Foundry guardian awakened in Deep Tectonite Faults; deploys rotating laser grids, magnetic shield walls, and orbital flare strikes!
56. **[F0521] BOSS 7: Fungal Spore-Titan Symbiote** — Colossal underground bioluminescent mushroom colony anchor releasing toxic spore-clouds cleared cleanly via torch-fire or ventilation blowers.
57. **[F0522] BOSS 8: The Rail-Baron Armored Dreadnought** — Moving steam-armored siege locomotive spawning along abandoned grand subterranean tracks, requiring players to chase on railcars and decouple armored turrets!
58. **[F0523] Telegraphed Boss Attack Indicators & Arena Locks** — Crisp pixel-art red warning tracks, laser aim lines, and boss HP nameplate bars (`#hud-boss-bar`) showing exact armor stagger gauges.
59. **[F0524] Boss Trophy Pedestals & Blueprint Drops** — Defeating each Boss yields unique engineering schematics (`Goliath Drill Core`, `Wyrm Thermal Plating`, `Automaton Railgun`) plus mounted wall trophies.
60. **[F0525] Boss Re-Summon Acoustic Beacons** — Craftable biome-specific mechanical transponders allowing veterans to re-challenge bosses on harder Overclocked Tier II difficulty for bonus Tectonite Gems.

### D. Tactical Encounters, Traps & Survival Mechanics (65 Additional Systems)
61. **[F0526] Hostile Mob Armor & Shield Variants** — Rare surface Zombies and Vault Guards spawn holding iron shields or scrap helmets visibly drawn on limbs and dropping worn salvage.
62. **[F0527] Creeper Fuse Defusal Wire-Cutters** — Timed `Shears` or `Wire-Cutter` interaction within `0.4s` on a priming Creeper snips its internal fuse, awarding a live disarm achievement + sulfur!
63. **[F0528] Subterranean Spider-Silk Tripwebs** — Sticky cave webs slowing movement unless sliced cleanly with swords, shears, or burned instantly with torches.
64. **[F0529] Modular Arrow Quiver Belt Slot** — Frees hotbar slots by holding 3 selectable arrow types (`Quick-Cycle [C]`) directly inside an equipment belt pouch.
65. **[F0530] Weapon Sharpening & Oil-Coating Buffs** — Apply craftable `Whetstone Polish` (`+15% Melee DMG for 5m`) or `Phosphor Oil` (`Ignites strikes`) right before diving into dungeons.
66. **[F0531] Combat Stance & Armor Weight Balance** — Heavy Tungsten/Iron plating maximizes mitigation while Light Leather/Carbon Armor grants `+15%` sprint speed and reduced dash stamina cost.
67. **[F0532] Adrenaline & Last-Stand Clutch Recovery** — Dropping below 20% HP triggers a brief sharp heartbeat audio pulse and `+10%` sprint/swing haste for 4 seconds on a 60s cooldown.
68. **[F0533] Throwable Grappling Bola** — Tangling thrown cord binding fleeing Desert Scorpions or Cave Stalkers in place for 3 seconds so slower hammers can land clean blows.
69. **[F0534] Underwater Harpoon Spear-Gun** — Pneumatic fishing/combat spear-gun unaffected by water drag, firing high-speed tethered harpoons in Ocean and Trench biomes.
70. **[F0535] Thermal Smoke Flare Distraction** — Tossing an active flare draws light-sensitive Cave Stalkers away from injured teammates during night rescues.
71. **[F0536] Mechanical Piston-Crusher Dungeon Traps** — Timed ceiling stone pistons smashing down over narrow dungeon corridors with telltale rhythmic clanking warnings.
72. **[F0537] Pressure-Plate Poison-Dart Wall Turrets** — Concealed stone dispensers inside Pyramid and Vault hallways firing readable spinning darts until mined or jammed with wood plugs.
73. **[F0538] Electric Water-Pool Hazard Conduction** — Exposed broken cables or electric eels electrify contiguous calm water tiles briefly (`2 tiles` falloff), visible via crisp cyan spark arcs.
74. **[F0539] Hostile Raider Siege Waves (`Blood Moon` / `Convoy Raid`)** — Periodic night siege events targeting well-lit Industrial Bases with grappling-climber mobs and sapper demolisher creepers.
75. **[F0540] Base Perimeter Barbed Wire & Electrified Fences** — Craftable defensive wire coils slowing and damaging climbers attempting to scale settlement battlements.
76. **[F0541] Guard Dog & Clockwork Hound Patrol AI** — Tamed wolves and brass Clockwork Hounds patrol between placed Waypoint Flags, barking alarms and intercepting approaching hostiles.
77. **[F0542] Tactical Med-Injector & Instant Trauma Splint** — Quick-slot medical syringe stopping bleed/poison immediately (`Scorpion` venom!) and restoring burst HP over 2 seconds with brief self-slowdown.
78. **[F0543] Bullet Ricochet & Armor Deflection Sparks** — Glancing steel shots off Obsidian or Boss armor plates emit directional orange ricochet sparks and metallic `ping!` acoustics.
79. **[F0544] Destructible Dungeon Crates & Supply Barrels** — Smashable wooden barrels inside ruins rolling out apples, bolts, torches, and gunpowder pouches.
80. **[F0545] Secret False-Wall Lever Rooms** — Subtle cracked masonry bricks in ruins revealing hidden treasure alcoves when pulled or tapped with a Seismic Sonar.
81. **[F0546] Hostile Drone EMP Jammer Grenade** — Temporarily disables mechanical turrets, vault lasers, and Boss MK-IV shields for 5 seconds inside an electromagnetic static bubble.
82. **[F0547] Portable Folding Ladder / Rope-Anchor** — Fire a rope-grappler upward onto a cliff ceiling; it drops a climbable rope ladder down 20 blocks automatically!
83. **[F0548] Thermal Vision Scope Mode** — Highlights living entities and hot machinery through darkness and sandstorms without lighting up cold bedrock walls.
84. **[F0549] Melee Weapon Modular Socket Upgrades** — Slot `Tungsten Edge` (+Armor Break), `Pneumatic Spring` (+Knockback), or `Serrated Teeth` (+Bleed) cleanly onto swords and axes.
85. **[F0550] Combat Log & DPS Training Dummy** — Craftable straw/steel Target Dummy displaying exact per-hit damage numbers, DPS averages, and parry timing feedback inside your base!
86. **[F0551] Dynamic Enemy Spawn Scaling by Depth & Gear** — Surface remains fair for newcomers while deep faults and night raids escalate mob armor and tactics smoothly alongside player progression.
87. **[F0552] Sound-Based Mob Stealth System** — Crouching (`S` / `Shift`) dampens footstep acoustic rings (`getFootstepMaterial()`), letting scouts sneak past sleeping cave bats and turret cones.
88. **[F0553] Mirror-Shield Beam Reflection** — Polished Silver/Prism Shields bounce hostile Sentry Laser beams straight back toward their source emitters or angled crystal switches!
89. **[F0554] Explosive Fuel-Drum Environment Hazards** — Volatile red oil barrels tucked inside abandoned industrial ruins that chain-detonate dramatically when clipped by stray shots.
90. **[F0555] Grappling Pull-Disarm on Armored Enemies** — Firing the Grappling Hook directly into an armored sentry rips away its riot shield cleanly before pulling you into strike range!
91. **[F0556] Directional Hit-Stop & Camera Micro-Shake** — Crisp, toggleable `2-frame` impact freeze and 2px camera punch on heavy hammer crits and explosions, amplifying tactile combat weight.
92. **[F0557] Boss Arena Spectator & Corpse-Run Checkpoint** — Placing a Field Rally Banner outside dungeon doors creates a temporary safe respawn checkpoint without overwriting your main base Bed!
93. **[F0558] Hostile Mob Mutation Variants (`Elite Prefixes`)** — Rare 1-in-25 spawns (`Plated`, `Volatile`, `Agile`, `Cryo-Coated`) distinguished by clear mechanical armor plating and double resource drops.
94. **[F0559] Underwater Depth-Charge Mine Thrower** — Weighted canister sinking slowly through ocean trenches before detonating deep sea barriers and Abyssal Leviathan armor plates.
95. **[F0560] Portable Spotter Binoculars (`[Alt+Aim]`)** — Extends camera pan distance 3x in the cursor direction while tagging enemy HP bars and weak points from safe cliff ridges.
96. **[F0561] Throwing Knives & Balanced Hatchets** — Silent high-cadence throwing weapons recoverable directly from walls or defeated mobs after battle.
97. **[F0562] Pneumatic Saw-Blade Disc Launcher** — Fires spinning carbide discs that bounce twice off solid stone corridors before embedding into timber.
98. **[F0563] Anti-Gravity? No—Magnetic Boots Wall-Walk!** — Magnetized `LODESTONE` boots latching firmly onto iron/steel factory walls and dungeon ceilings while holding crouch!
99. **[F0564] Fire-Extinguisher CO2 Foam Backpack** — Clears engulfing burning oil and cools red-hot Magma Beetles into slow brittle stone husks during Volcano raids.
100. **[F0565] Tactical Squad Pings in Combat** — Middle-click targets or terrain to plant temporary glowing directional callout beacons (`Attack`, `Danger`, `Mine Here`) visible to co-op allies.
101. **[F0566] Stamina-Balanced Sprint & Exhaustion Recovery** — Separate sprint meter draining only during heavy combat dashes/continuous sprinting while normal running remains crisp and responsive.
102. **[F0567] Poison Antidote & Bleed Bandage Priority Slots** — Dedicated quick-heal keybind (`[H]`) automatically consuming the highest-tier bandage or antidote vial from inventory.
103. **[F0568] Kinetic Hammer Wall-Breach Shockwave** — Smashing weak cracked dungeon masonry knocks down adjacent crumbling stone walls instantaneously in a dramatic dust cloud.
104. **[F0569] Acoustic Sonar Blindness Counter for Gloomstalkers** — Using acoustic flashbangs interrupts `GloomTetherProjectile` channeling and strips `gloomBlindTimer` haze immediately.
105. **[F0570] Modular Gunpowder & Alloy Ammo Workbench** — Dedicated reloading press crafting `Standard`, `Hollow-Point`, `Armor-Piercing`, and `Tracer` rounds cleanly in bulk.
106. **[F0571] Portable Emergency Beacon Flare (NPC Rescue)** — Launches a distress flare summoning Kael's autonomous Survey Drone to drop an emergency bandage & torch supply crate once per 5 days.
107. **[F0572] Dungeon Keycard & Mechanical Lockpicking Minigame** — Unlock sealed Vault armories using looted Punch-Cards or a tactile 3-pin tumbler torsion pick timing mini-game!
108. **[F0573] Turret Target Priority Rules UI** — Toggle placed Sentry Turrets between `All Hostiles`, `Aerial Only`, `Creepers Priority`, or `Boss Focus` to conserve precious tungsten ammunition.
109. **[F0574] Chain-Whip Grappling Slash** — Upgrade steel grapple line with serrated links to whip across fleeing targets mid-reel.
110. **[F0575] Thermal Shock Cracking (`Lava + Cryo`)** — Rapidly alternating Fire and Cryo Foam hits onto Obsidian Brutes or Boss shells shatters their armor resistance by 50% for 8 seconds!
111. **[F0576] Environmental Icicle & Stalactite Drop Traps** — Shooting ceiling stalactites above patrolling dungeon guards drops massive pointed stone spikes dealing instant crush kills.
112. **[F0577] Shield Bash Sprint Ram** — Sprinting forward with a raised Steel Riot Shield slams straight through weak zombies and cracks cracked wooden barricades.
113. **[F0578] Tactical Grappling Winch Anchor (`Pull Objects`)** — Latch onto heavy Minecarts, Loot Chests, or Boss armor plates and drag them across floors!
114. **[F0579] Laser-Guided Mortar Artillery Emplacement** — Stationary base cannon firing high-arc explosive shells directly onto coordinates illuminated by a handheld Spotter Laser Designator.
115. **[F0580] Boss Rush Challenge Arena Mode** — Unlockable post-game Gauntlet pitting players sequentially against all 8 Mechanical/Ecological Bosses on timed leaderboards.
116. **[F0581] Non-Lethal Tranq-Dart Capture Rifle** — Sedates aggressive wildlife (`Tigers`, `Bears`, `Wild Boars`, `Raptors`) cleanly for relocation into zoological enclosures or taming pens.
117. **[F0582] Armor Breakage Emergency Patch Tape** — Duct-tape field consumable restoring broken armor at `1 HP` durability temporarily until returning to base anvil.
118. **[F0583] Pneumatic Pogo-Spring Shock Boots** — Converts high fall velocity automatically into a cushioned rebound bounce plus radial stun ripple around landing spot.
119. **[F0584] Automated Ammo Belt & Auto-Reload** — Seamless magazine reload bar right below the player crosshair (`renderer.js`) with optional manual active-reload sweet-spot (`2x speed`).
120. **[F0585] Dungeon Collapse Escape Timer (`Self-Destruct`)** — Pulling the core capacitor out of deep Vault Ruins starts a dramatic 90-second piston lockout alarm forcing a thrilling grapple-hook sprint to the exit!
121. **[F0586] Night-Watch Searchlight & Siren Integration** — Connect Optical Threat Scanners to wall sirens and automated shutters to seal village doors automatically at first sign of night raiders.
122. **[F0587] Mechanical Exoskeleton Frame (`Power Rig`)** — Heavy hydraulic wearable frame multiplying carry reach, melee slam strength, and mining speed while draining onboard battery packs.
123. **[F0588] Ballistic Arrow & Shell Casing Visuals** — Empty spinning brass shells pop crisply out of pneumatic rifles and clink faintly onto stone floors (`particles.js`).
124. **[F0589] Dynamic Threat Music Tension Layer** — Combines combat drum percussion and synth bass smoothly in `jukebox.js` whenever Bosses or dense hostile swarms engage within 20 tiles.
125. **[F0590] Codex Combat Mastery & Boss Medal Rack** — Track speedkill records, zero-hit Boss clears, and total disarm streaks across every world.

---

## Domain 6: Wildlife Ecosystems, Taming, Husbandry, Mounts & Genetics (`F0591` – `F0695` | 105 Features)

1. **[F0591] Diurnal & Nocturnal Wildlife Schedules** — Extend `js/entities/animals.js` so woodland foxes, owls, and fireflies emerge actively at twilight while sheep and cows bed down near warm torches or barns.
2. **[F0592] Complete Biome Wildlife Roster (20+ New Species)** — Add `Sakura Red Fox`, `Swamp Tree-Frog`, `Fungal Mooshroom`, `Savanna Zebra`, `Mountain Ibex Goat`, `Arctic Penguin`, `Jungle Monkey`, `Desert Camel`, `Sea Otter`, `Bamboo Panda`, `Capybara`, `Hedgehog`, `Beaver`, `Owl`, `Pelican`, `Firefly Swarm`, `Glow-Snail`, `Rock Tortoise`, `Manta Ray`, and `Octopus`.
3. **[F0593] Predator-Prey Food-Web Interactions** — Wild wolves hunt unguarded rabbits/sheep unless protected by Fences or Guard Hounds; Frogs snap flying insects; Pelicans dive onto coastal fish schools.
4. **[F0594] Seasonal Flock & Herd Migration Paths** — Wild geese, pigeons, and caribou herds traverse whole biome bands during Autumn/Spring transitions (`atmosphere.js`).
5. **[F0595] Mendelian Trait Genetics System** — Every tamed/bred animal carries hidden & visible genes (`Speed`, `Yield`, `Stamina`, `Hardiness`, `Coat Morph`, `Temperament`) displayed via a `Livestock Gene Scanner`.
6. **[F0596] Selective Breeding & Dominant/Recessive Coats** — Cross-breed rare spotted Cows, golden-fleece Sheep, rainbow-plumage Parrots, and frost-white Foxes with authentic inheritance rules.
7. **[F0597] Wildlife Lifecycle (Juvenile -> Adult -> Elder)** — Baby calves, chicks, and kits spawn visibly smaller (`0.55x` scale in `draw()`), follow parents closely, play-hop, and grow smoothly over days.
8. **[F0598] Realistic Nesting, Eggs & Incubation Coops** — Chickens, Ducks, and Penguins lay fertilized eggs into straw Nest Boxes; warming nests with nearby torches speeds hatching.
9. **[F0599] Tameable Shoulder & Pocket Companions** — Expand shoulder-perching `Parrot` mechanics (`player.js`) to include `Sakura Squirrel` (spots berries), `Tree Frog` (predicts rain!), and `Baby Owl` (highlights cave drops).
10. **[F0600] Rideable Mounts with Physics & Jump Curves** — Craft Saddles and Harness Gear to ride `War-Horses`, `Desert Camels` (water-free endurance), `Mountain Goats` (triple ledge climb), `Moose`, and `Giant Glide-Beetles`!
11. **[F0601] Saddlebags & Pack Mule Caravan Trains** — Equip Pack Mules and Llamas with 18-slot woven saddlebags and tether up to 4 pack animals together in a rope caravan following behind your mount.
12. **[F0602] Aquatic Diving Mount (`Tamed Sea-Turtle / Manta`)** — Ride giant Ocean Mantas smoothly through Coral Atolls and Kelp Forests at 2.5x swim velocity while sipping air pockets cleanly.
13. **[F0603] Mechanical Clockwork Mounts & Steam Striders** — Engineer late-game coal/battery-powered mechanical spider-striders capable of climbing vertical 90° cliffs and stepping effortlessly over 2-tile lava cracks.
14. **[F0604] Animal Happiness, Shelter & Grazing Needs** — Livestock grazed outdoors on fresh grass with dry barn roofs and water troughs produce `2x` milk, eggs, and soft premium wool compared to cramped pits.
15. **[F0605] Veterinary Care, Brushing & Feed Quality** — Brush horses/cows with a Grooming Brush (`+Bond Level`) and feed enriched Oat/Clover silage to cure ailments and boost offspring stats.
16. **[F0606] Apiary Beekeeping & Queen Genetics** — Capture wild Tree Beehives cleanly into wooden Langstroth Apiaries; bees fly out physically at dawn to pollinate nearby crops and produce Honey + Beeswax!
17. **[F0607] Silkworm Mulberry Husbandry** — Raise silkworms on Sakura/Mulberry leaf racks to reel renewable high-strength `Natural Silk Thread` for parachutes, banners, and med-sutures.
18. **[F0608] Freshwater & Marine Aquaculture Fish Farming** — Stock constructed pond tanks with netted `Salmon`, `Koi`, `Catfish`, and `Pearl Oysters` feeding them algae pellets for sustainable harvests.
19. **[F0609] Beaver River Dam Engineering AI** — Wild Swamp/Forest Beavers chew fallen riverside logs and assemble natural twig dams creating shallow ponds until relocated gently with fish treats.
20. **[F0610] Parrot Mimicry & Warning Calls** — Shoulder Parrots chirp distinct warning impressions whenever a creeping `Creeper` or `Scorpion` enters 14 blocks behind you!
21. **[F0611] Carrier Pigeon Message & Small-Item Relay** — Train `Pigeons` between two placed Dovecote towers to shuttle single-slot written letters or small seeds autonomously across the map!
22. **[F0612] Tamed Dog Fetch & Ore-Sniffing Training** — Teach Hound companions (`Bone + Meat`) to retrieve distant dropped items (`ItemDrop`), bark near hidden coal/truffles, and guard campfires.
23. **[F0613] Fungal Mooshroom & Spore Milk Synthesis** — Milking tamed Fungal Mooshrooms yields nutrient-dense `Mycelium Broth` or harvests spore strains safely for hydroponic domes.
24. **[F0614] Desert Camel Spit Defense & Heat Shield** — Riding or leading Camels through Desert sandstorms shields the player slightly from grit drag and wards off timid scavengers.
25. **[F0615] Mountain Goat Wool & Horn Harvests** — Friendly Ibex sheep-goats ram sandstone boulders occasionally, shedding tough horns for bows/instruments and fine alpine cashmere fleece.
26. **[F0616] Aquatic Otter Shell-Cracking Behavior** — Wild Otters float cheerfully on their backs in rivers cracking open gathered river clams—tame them with fish to dive for sunken pearls and clay!
27. **[F0617] Bioluminescent Cave Glow-Snails** — Gentle slime-trail cave mollusks harvested safely with glass jars to brighten subterranean terrariums or synthesize waterproof glow paste.
28. **[F0618] Pet Whistle & Recall Beacon Horn** — Blow a brass Dog/Mount Whistle to teleport stranded mounts/pets smoothly out of tight cave staircases back onto safe open ground beside you.
29. **[F0619] Animal Collar Naming, Dyeing & Tracking Tags** — Slip an engraved copper ID tag onto any pet so their exact position shows cleanly as a paw-print icon on `[M]` Map and Compass!
30. **[F0620] Livestock Ear-Tag Pedigree Registry** — Inspect full 3-generation family trees (`Sire × Dam`) on bred prize horses and dairy cows inside a sleek Farm Ledger popup.
31. **[F0621] Wild Horse Lassoing & Breaking Mini-Game** — Rope wild Plains mustangs with a hemp Lasso and balance rhythmic jump/calm inputs to earn their trust.
32. **[F0622] Terrarium & Aquarium Display Enclosures** — Craft glass vivarium tanks to house captured frogs, fireflies, glow-snails, and exotic reef fish safely inside cozy base interiors.
33. **[F0623] Shearable Wool Color Inheritance & Regrowth** — Dyed sheep retain colored fleece coats (`16 shades`) permanently and graze live grass blocks (`DIRT_TO_GRASS`) back into dirt to regrow wool cleanly.
34. **[F0624] Truffle-Sniffing Pigs in Forest Leaf Litter** — Happy well-fed Pigs root beneath Oak and Sakura roots occasionally unearthing rare `Black Truffles` for Michelin-tier Frontier meals.
35. **[F0625] Manure Collection & Bio-Gas Fertility Loop** — Barns equipped with straw bedding collect natural fertilizer sweepings for automated composting drums.
36. **[F0626] Arctic Penguin Belly-Sliding Physics** — Wild Penguins dash smoothly down snow hills on their bellies at triple speed and dive gracefully beneath glacier ice floes.
37. **[F0627] Firefly Jar Lanterns & Ambient Swarm Attractors** — Catch twilight fireflies safely with Butterfly Nets (`Insect Net`) to populate garden lantern jars without harming them.
38. **[F0628] Butterfly & Moth Pollination Diversity** — 12 procedural pixel wing species fluttering above Plains and Sakura blooms, boosting local flower cross-propagation rates!
39. **[F0629] Scavenger Crow & Fox Burrow Stashes** — Wild Foxes occasionally snatch uncollected surface apples/berries into hollow log dens where alert players can track them to recover shiny trinkets.
40. **[F0630] Tamed Falcon Aerial Scouting** — Release a trained Peregrine Falcon skyward (`[G]`) to temporarily pan camera bird's-eye view 40 blocks high and reveal unseen surface camps on your map!
41. **[F0631] Salt-Lick & Mineral Block Troughs** — Craftable Himalayan/Halite salt blocks attracting roaming deer, goats, and cattle naturally into peaceful wildlife observation meadows.
42. **[F0632] Automated Barn Door Curfew Triggers** — Optical twilight clock shuts wooden barn shutters gently once all collared livestock wander inside for the evening.
43. **[F0633] Livestock Branding & Co-op Ownership Locks** — Prevent griefing in multiplayer by locking saddled prize mounts and high-gene breeding stock to owner/party teams.
44. **[F0634] Armor Plating for War-Horses & Guard Hounds** — Craft `Leather`, `Iron`, `Diamond`, and `Tectonite Barding` shielding loyal mounts and hounds from Creeper blasts and arrows.
45. **[F0635] Giant Glide-Beetle Horned Subterranean Mount** — Tamed in Deep Glow-Moss Grottos with sweet mushrooms; shines headlamp antennae ahead and glides smoothly down vertical chasms!
46. **[F0636] Wild Monkey Canopy Fruit-Harvesters** — Tamed Jungle Monkeys climb vines independently to shake down high Coconuts, Melons, and Cocoa pods to the forest floor.
47. **[F0637] Mud-Bathing Pigs & Swamp Hippo/Capybara Relaxation** — Waterlogged Swamp animals chill peacefully in shallow pools while tiny birds perch naturally atop Capybaras' heads!
48. **[F0638] Electric Fence Shock Deterrent (Non-Lethal)** — Low-voltage perimeter wire nudges wandering livestock gently back inside pastures without killing them.
49. **[F0639] Animal Sound Synthesis Profiles (`jukebox.js`)** — Distinct Web Audio procedural bleats, clucks, purrs, croaks, fox yips, and whale-song underwater resonance in Abyssal waters.
50. **[F0640] Coral Reef Clownfish & Sea-Horse Symbiosis** — Colorful reef fish weave tightly among placed Coral blocks (`CACTUS`-free sanctuary), creating lush underwater sanctuaries.
51. **[F0641] Deep-Sea Bioluminescent Anglerfish & Giant Squid** — Territorial twilight trench predators emitting pulsing lure bulbs in pitch-black water until startled by bright submarine floodlights.
52. **[F0642] Portable Animal Transport Crate / Pet Carrier** — Safely box small tamed frogs, chickens, foxes, or rabbits into a ventilated wooden crate in inventory for long-distance airship relocation.
53. **[F0643] Wildlife Photography Codex Camera** — Craftable Film/Sensor Camera snapping photos of rare wildlife behaviors (`Fox Pouncing`, `Pigeon Flocking`, `Whale Breach`) to earn Codex photography awards!
54. **[F0644] Stray Cat Pest Deterrent** — Tamed Village Cats chase Creepers calmly away (`<= 6` tiles) while purring near warm furnaces and curling up atop chests!
55. **[F0645] Livestock Winter Coat Thickening** — During Winter seasons (`Domain 9`), sheep, goats, and horses visibly render shaggier winter fur coats and yield bonus wool.
56. **[F0646] Automated Hatchery Thermometer & Egg Turner** — Engineering cradle keeping rare ostrich/glide-beetle eggs at exact `37.5°C` using regulated electric heaters.
57. **[F0647] Herd Dog Shepherd Whistle (`Gather / Stay / Heel`)** — Single keybind cycling behavioral orders for active companion squads simultaneously.
58. **[F0648] Wild Boar Charge & Tusk Drops** — Defensive Savannah/Forest boars paw ground dirt visibly before charging intruders, dropping tough leather and coarse bristles for paintbrushes.
59. **[F0649] Bat Guano Cave-Floor Fertilizer Deposits** — Roosting cavern bat colonies gradually accumulate harvestable guano beneath ceilings—the richest natural source of Saltpeter & Phosphates!
60. **[F0650] Tameable Mechanical Clockwork Canary** — Pocket-sized brass wind-up bird worn in caves that chirps urgently whenever toxic Volcanic/Sulfur gas pockets or falling ceilings lie within 6 blocks!
61. **[F0651] Mount Endurance & Gallop Stamina Management** — Smooth horse/camel stamina meter recovering during steady trots and getting instant +30% boosts from sugar cubes or apples.
62. **[F0652] Wild Duck & Swan Pond Flocks** — Waterfowl landing gently with splash wakes on Plains lakes, diving tail-up for pond weeds and shedding down feathers for warm winter parkas.
63. **[F0653] Venom Milking Rack for Canyon Scorpions** — Skilled rangers can carefully trap/contain Scorpions in glass terrariums to extract tiny drops of Antivenom Serum reagent safely!
64. **[F0654] Coral & Sea-Sponge Filtration Aquariums** — Decorative tank blocks keeping farmed pond water crystal clear and accelerating fish breeding cooldowns.
65. **[F0655] Bamboo-Eating Panda Play & Rolling Physics** — Cute Jungle Pandas sit upright munching held bamboo stalks and playfully somersault down grassy slopes.
66. **[F0656] Rock-Crusher Tortoise Mineral Shell** — Slow Mesa reptiles whose shed keratin scutes refine into tough light-armor shield rims.
67. **[F0657] Desert Sidewinder Slither Trails** — Sand serpents leave temporary wavy tracks across desert dunes before burrowing, helping trackers spot burrows.
68. **[F0658] Alpine Marmot Whistle Colonies** — Mountain meadow rodents standing upright on boulders and whistling alarms to nearby wildlife when players sprint carelessly nearby.
69. **[F0659] Deep-Crust Blind Cave Salamander** — Harmless pale-pink amphibious indicator species guiding lost spelunkers reliably toward fresh underground water streams!
70. **[F0660] Animal Feed Nutrition Mixers** — Blend Wheat + Crushed Limestone + Kelp Meal into balanced `Prime Silage`, guaranteeing twin births and top-tier genetic rolls.
71. **[F0661] Wildlife Sanctuary Conservation Bonus** — Leaving wild forest habitats intact without clear-cutting boosts surrounding biodiversity spawns and triggers peaceful ambient birdsong density.
72. **[F0662] Hitching Post & Watering Trough Blocks** — Tie mounted horses/mules securely to carved oak hitching posts beside auto-filled water troughs outside shops and outposts.
73. **[F0663] Racing Gate Checkpoints for Mounted Time Trials** — Craftable start/finish banners timing Horse, Glide-Beetle, or Minecart sprint courses across multiplayer servers.
74. **[F0664] Birdhouse & Bat-Box Placement Hooks** — Hang wooden birdhouses on trees to attract songbirds that naturally eat destructive crop locust pests!
75. **[F0665] Woolly Mammoth Rare Glacier Relic Beast** — Extremely rare massive Ice-Shelf herbivore (`Arctic Megafauna`) tameable only with golden-apple/root bundles, able to smash ice walls cleanly!
76. **[F0666] Nocturnal Owl Pellet Dissection Loot** — Tamed Owls drop small pellets near roost perches yielding tiny mouse bones, shiny brass buttons, and rare wild crop seeds.
77. **[F0667] Aquatic Electric Eel Charging Coils** — Humane insulated aquarium tanks harnessing live Eel bio-electricity slowly into low-wattage battery cells!
78. **[F0668] Horse-Drawn Timber Wagon & Seed Plow** — Hitch wooden farm implements behind draft horses (`Carriage Hitch`) to till 3-wide furrows or haul 36-slot lumber stacks early game.
79. **[F0669] Adaptive Wildlife Fear & Habituation Curves** — Frequently fed wild deer/foxes gradually reduce flee radius around a peaceful homestead until grazing comfortably beside porches.
80. **[F0670] Firefly Signal Synchronization** — Summer Swamp firefly swarms (`atmosphere.js`) pulse in hypnotic emergent synchronized waves across twilight pools!
81. **[F0671] Hermit Crab Shell Swap Easter Egg** — Coastal hermit crabs occasionally adopt discarded empty copper helmets or tiny glass bottles as adorable makeshift shells!
82. **[F0672] Sea-Gull Harbor Flocking & Fish Theft** — Coastal gulls circle active fishing bobbers and dive dramatically if raw fish drops sit uncollected on dock planks.
83. **[F0673] Tamed Kangaroo-Rat Desert Hoppers** — Tiny desert companions leaping `3` blocks high and occasionally kicking up buried flint arrowheads or lost desert coins.
84. **[F0674] Genetic Trait Locking Serums (`Bio-Stabilizer`)** — Lab-refined nutrient drop ensuring an offspring inherits 100% of one chosen parent's top-tier speed or wool trait.
85. **[F0675] Pet Bed & Heated Hearth Cushion** — Tamed Dogs, Cats, and Foxes automatically curl up asleep on placed cushions beside lit furnaces at night, regenerating full HP.
86. **[F0676] Underwater Bubble-Net Whale Pods** — Peaceful Baleen Whales breaching across deep Horizon Oceans with distant misty water spouts visible across biomes!
87. **[F0677] Swarming Locust & Crow Crop Events** — Seasonal field pests deterred cleanly by placing traditional `Scarecrows` (`Wool + Hay + Pumpkin`) or hanging Owl boxes.
88. **[F0678] Mount Saddle Gear Upgrade Slots** — Attach `Copper Horseshoes` (+15% Speed), `Spring Shock-Saddle` (+Jump Height), or `Headlamp Bridle` onto horses and beetles.
89. **[F0679] Wildlife Tagging & Conservation Telemetry** — Attach non-invasive survey bands for Kael's Ecological Bounties to track wild migration routes on the World Map (`[M]`).
90. **[F0680] Cave Cricket & Echo Localization** — Soft rhythmic cave cricket chirps reveal unlit soil overhangs or dry grassy crevices behind thin stone walls.
91. **[F0681] Tamed Honey-Badger Digging Buddy** — Tough little burrower breaking soft dirt/clay walls automatically ahead of explorers when commanded to dig!
92. **[F0682] Arctic Seal Ice-Hole Breathing Spots** — Seals bob gracefully up through carved ice fishing holes and slide back under crystal floes with dynamic bubble trails.
93. **[F0683] Jungle Sloth Vine-Hanging Ambient Critters** — Slow mossy rainforest inhabitants clinging under jungle leaves, dropping rare medicinal bark moss peacefully.
94. **[F0684] Ostrich & Moa Savanna Sprint Mounts** — High-top-speed two-legged avian mounts capable of double-flapping across wide Savanna canyons and leaping 3-block crevices.
95. **[F0685] Livestock Auction & Breeding Fair Days** — Periodic Village Market event (`Domain 10`) where traveling ranchers sell rare high-gene sires or buy prize livestock for Emeralds.
96. **[F0686] Dynamic Leg IK & Slope Posture (`animals.js`)** — Quadruped feet smoothly plant onto `1-tile` stair/hill height offsets (`surfaceHeights`) so animals never float awkwardly on slopes.
97. **[F0687] Pet Grief-Protection Respawn Collar** — Craftable `Emergency Recall Collar` teleports fatally injured bonded pets cleanly back to their home Pet Bed at `1 HP` instead of permadeath.
98. **[F0688] Silk-Moth Glow Lantern Ecosystems** — Nocturnal Luna Moths drawn specifically to Sakura Lanterns and White Poppies, pollinating night-blooming medicinal herbs.
99. **[F0689] Animal Behavior Visual Thought Bubbles** — Subtle pixel icons above pets (`Heart`, `Hungry Wheat`, `Sleeping Zzz`, `Alert !`) making husbandry crystal clear without text clutter.
100. **[F0690] Aquarium & Zoo Inspection Scorecards** — Evaluating enclosure biome accuracy, space, enrichment toys, and water clarity to boost Village tourism Emerald income.
101. **[F0691] Deep-Sea Thermal Tube Worm Farms** — Underwater base gardens cultivated around Black Smokers yielding bio-sulfur and heat-resistant enzymes.
102. **[F0692] Tamed Mountain St. Bernard Rescue Hound** — Brings warm thermal milk flasks to freezing players caught in Mountain Blizzards (`Domain 9`).
103. **[F0693] Wild Flamingo Shallow Salt-Flat Flocks** — Pink long-legged flocks standing peacefully in shimmering shallow evaporite salt pans.
104. **[F0694] Sound-Triggered Bird Flushes & Predator Warnings** — Firing guns or detonating TNT flushes entire flocks of Pigeons/Gulls skyward across half a biome—giving remote multiplayer scouts visual intel!
105. **[F0695] Complete Fauna Bestiary & Master Breeder Title** — Discovering every wildlife morph and breeding a 5-Star Triple-Max Genetic Mount unlocks the *Master Zoologist* banner & title.

---
## Domain 7: Agriculture, Hydroponics, Gastronomy, Brewing & Ecology (`F0696` – `F0800` | 105 Features)

1. **[F0696] Multi-Crop Botanical Roster (25+ New Crops)** — Expand beyond `Wheat` & `Melon` (`constants.js`) to cultivate `Corn`, `Rice`, `Potatoes`, `Carrots`, `Tomatoes`, `Pumpkins`, `Sunflowers`, `Cotton`, `Hemp`, `Coffee Beans`, `Tea Leaves`, `Chili Peppers`, `Sugarcane`, `Strawberries`, `Blueberries`, `Cabbage`, `Onions`, `Garlic`, `Hops`, `Barley`, `Flax`, `Sweet Yams`, `Lotus Root`, `Glow-Moss Caps`, and `Sunburst Melons`.
2. **[F0697] Soil Moisture, Nutrient NPK & pH Model** — Replace binary hydrated `FARMLAND` with tracked `(Moisture, Nitrogen, Phosphorus, Potassium, Acidity)` values boosted by irrigation canals, wood ash, bone meal, and crop rotation.
3. **[F0698] Crop Rotation Synergy & Soil Depletion** — Growing Wheat endlessly exhausts Soil Nitrogen (`-40%` yield); rotating Legumes/Clover restores Nitrogen organically while Intercropping Corn + Squash + Beans yields `+25%` bumper harvests!
4. **[F0699] Trellis Vertical Farming & Climbing Vines** — Erect wooden/copper Trellis poles so `Tomatoes`, `Hops`, `Grapes`, and `Melon Stems` climb 4 blocks vertically without wasting horizontal farmland!
5. **[F0700] Flooded Paddy Terraces for Rice & Lotus** — Irrigated shallow 1-tile water basins enabling continuous high-yield Rice and Lotus Root farming on terraced Jungle and Sakura hillsides.
6. **[F0701] Greenhouse Glass Microclimate Enclosures** — Glazing roofs with `Glass` or `PRISM_GLASS` traps solar heat (`+12°C`), protects crops from Winter frost and hailstorms, and maintains Spring growth speed year-round.
7. **[F0702] Vertical Hydroponic Grow-Towers & UV Sunlamps** — Late-game powered PVC/Steel indoor hydroponic racks circulating piped nutrient solution beneath full-spectrum Quartz UV lamps deep underground!
8. **[F0703] Aeroponic Mist-Nozzle Chambers** — Ultra-high-yield soil-free chambers misting exposed plant roots with pressurized NPK droplets for `2.5x` growth speed at `80%` less water use.
9. **[F0704] Sprinkler & Drip-Irrigation Copper Manifolds** — Pipe lake water through automated rotary copper sprinklers (`7-tile` spray arc) or sub-surface porous drip hoses that eliminate ugly open mud ditches.
10. **[F0705] Mendelian Selective Plant Cross-Breeding** — Plant two adjacent crops around cross-sticks to breed stabilized `Drought-Tolerant`, `Frost-Hardy`, `Jumbo-Fruit`, or `Fast-Maturing` seed strains (`Seed Purity Grade A+`).
11. **[F0706] Grafting Fruit Orchards (`Apple / Pear / Cherry / Citrus`)** — Graft blossom cuttings onto young `Oak` or `Sakura` saplings to cultivate multi-fruit dwarf orchard trees easy to pick from ground level.
12. **[F0707] Fungal Spore-Log Cultivation Racks** — Inoculate shaded damp Oak/Jungle logs inside caves with Mushroom Spores to sprout renewable `Red/Brown Mushrooms`, `Chanterelles`, and `Glow-Cap` colonies.
13. **[F0708] Culinary Brick Oven, Prep Counter & Stew Cauldron** — Upgrade single-slot Furnace cooking into interactive culinary workstations: `Brick Hearth Oven`, `Cast-Iron Skillet`, `Simmering Soup Pot`, and `Ice-Cream Churner`.
14. **[F0709] 50+ Multi-Ingredient Gourmet Recipes** — Craft hearty combos: `Savory Beef Stew`, `Fire-Pepper Chili`, `Mushroom Risotto`, `Golden Apple Tart`, `Berry Pancakes`, `Sakura Mochi`, `Smoked Salmon Platter`, `Cornbread`, `Garlic Roast Mutton`, `Honey-Glazed Pork`, and `Frontier Ration Packs`.
15. **[F0710] Food Variety Diet Diversity Bonus** — Eating rotating distinct food groups (`Protein`, `Grain`, `Fruit/Veg`, `Sweet`) grants a rolling **"Well-Nourished" Buff** (`+4 Max HP`, `+20% Stamina Regen`, `+10% Mining Haste`), ending mono-bread monotony!
16. **[F0711] Food Spoilage & Cryo-Icebox Preservation** — Fresh raw meats and fruit slowly spoil over days (`Fresh -> Aged -> Spoiled` -> Compost!), unless salted, smoked, canned in glass Mason Jars, or stored inside Ice-cooled Fridges!
17. **[F0712] Smoking Shed & Meat Curing Racks** — Slowly dry Raw Beef/Pork over hickory/oak embers into lightweight non-perishable `Smoked Jerky` ideal for multi-week expeditions.
18. **[F0713] Fruit & Vegetable Canning Jar Sealers** — Seal cooked jams, pickles, and stews in sterile boiled Glass Jars for infinite shelf-life emergency bunker stockpiles.
19. **[F0714] Fermenter Barrel & Artisanal Beverages** — Brew Hop Ale, Apple Cider, Kombucha, Sakura Tea, Espresso Coffee (`+30% Speed / Anti-Sleepiness`), and Hot Cocoa (`Cold Immunity` in Snow!).
20. **[F0715] Pressurized Reagent Brewing Lab (Non-Mystical Potions)** — Craft copper `Distillation Condenser`, `Centrifuge Extractor`, and `Pressurized Vial Injector` to synthesize field chemical stimulants (`POTION_SPEED`, `POTION_HASTE`, `POTION_FIRERES`, `POTION_NIGHTVISION`, `POTION_REGEN`).
21. **[F0716] Reagent Chemistry: Adrenaline Speed Tonic** — Synthesized from Coffee Extract + Sugar + Chili Capsaicin (`+35% Movement Speed` & jump boost for 3 minutes).
22. **[F0717] Reagent Chemistry: Industrial Haste Stimulant** — Synthesized from Ginseng Root + Citric Acid + Tectonite Electrolytes (`+40% Mining & Swing Speed` for 3 minutes).
23. **[F0718] Reagent Chemistry: Silica Thermal-Barrier Gel** — Synthesized from Magma Slime + Clay Silica + Cactus Gel (`100% Fire & Lava Immersion Buffer` for 4 minutes).
24. **[F0719] Reagent Chemistry: Phosphor Optic Eye-Drops** — Synthesized from Glow-Moss Bioluminescence + Carrot Beta-Carotene + Clear Saltwater (`Crisp Subterranean Night Optic Vision` for 5 minutes).
25. **[F0720] Reagent Chemistry: Cellular Coagulant Recovery Serum** — Synthesized from Honey + Aloe Vera + Fermented Berry Extract (`Rapid Passive HP Regeneration` for 2 minutes).
26. **[F0721] Reagent Chemistry: Antivenom & Cryo-Thaw Tonics** — Immediate neutralizing brews curing Desert Scorpion poison or Glacier frostbite debuffs cleanly.
27. **[F0722] Reagent Chemistry: Hyper-Oxygenation Diver's Draft** — Synthetic hemoglobin-booster extending underwater breath capacity `3x` while diving deep Reefs without scuba gear.
28. **[F0723] Wild Herb Gathering & Botanical Press** — Harvest wild Chamomile, Mint, Aloe, Lavender, Ginseng, and Milk-Thistle across biomes and press into dried medicinal packets.
29. **[F0724] Compost Heap & Earthworm Vermicomposter** — Recycle excess weeds, rotten food, leaves, and bone ash into rich dark `Topsoil Fertilizer` regenerating stripped desert or mined rock back into fertile plains!
30. **[F0725] Green-Manure Cover Cropping (`Clover & Alfalfa`)** — Planting fast clover between harvest seasons prevents dry wind erosion during Dust Storms and doubles earthworm soil recovery.
31. **[F0726] Natural Rainwater Cisterns & Roof Gutters** — Copper roof eaves catching rainfall (`atmosphere.js`) into wooden rain barrels to irrigate elevated rooftop gardens without pumps.
32. **[F0727] Desert Dew Collector Nets & Fog Harvesters** — Fine woven mesh screens catching nocturnal coastal fog and desert morning dew directly into survival canteens!
33. **[F0728] Hydration & Thirst Toggle Mode (Survival Realism)** — Optional Hardcore Survival setting tracking Clean Hydration alongside Hunger, solved via Canteens, Charcoal Water Filters, and Juicy Melons!
34. **[F0729] Sugar Mill & Molasses Refining** — Crush Sugarcane stalks inside wooden/iron rollers to press Raw Cane Sugar, Rum Fermentation Molasses, and Bagasse paper pulp.
35. **[F0730] Grain Millstone & Flour Sifting** — Grind Wheat, Corn, and Oats via Windmill/Waterwheel-linked Stone Millstones into `2x Fine Flour` doubling Bakery bread and pastry output!
36. **[F0731] Oilseed Cold Press (`Sunflower / Hemp / Peanut`)** — Squeeze seeds into versatile `Vegetable Cooking Oil`, Bio-Diesel tractor fuel, and lamp-oil wicks.
37. **[F0732] Dairy Churner & Cheese Aging Cave** — Age Cow/Goat milk curds inside cool subterranean limestone caves on wooden shelves into `Cheddar`, `Gouda`, and `Blue Cheese` wheels!
38. **[F0733] Maple & Birch Tree Sap Tapping** — Hammer copper spiles into mature Maple/Birch trunks in Spring to drip sap slowly into buckets for boiling down into pure Maple Syrup!
39. **[F0734] Coffee Roaster & Espresso Press Bar** — Roast green coffee berries over medium heat (`Light`, `Medium`, `Dark Roast`) to grant tailored Stamina, Haste, or Focus durations.
40. **[F0735] Tea Blending & Herbal Infusion Kettle** — Steep Green Sakura Tea, Chamomile Calm Tea (`Reduces Night Dread/Stress`), and Spiced Chai.
41. **[F0736] Wild Pollinator Habitat Ecological Score** — Surrounding crops with diverse wildflowers (`Poppy`, `Dandelion`, `Lavender`) increases fruit seed drop counts by up to `45%`.
42. **[F0737] Soil Salinity & Swamp Drainage Reclamation** — Digging drainage canals and spreading Gypsum/Limestone converts sour marshland or salty basins slowly into lush farmable loam!
43. **[F0738] Aquaponic Closed-Loop Fish + Lettuce Beds** — Link farmed pond fish tanks directly beneath hydroponic gravel trays so fish waste fertilizes leafy greens automatically with zero chemical input!
44. **[F0739] Invasive Weed & Blight Outbreak Counterplay** — Monoculture giant wheat fields occasionally attract fungal rust blight cured cleanly by spraying organic Copper-Sulfur mist or planting Marigolds.
45. **[F0740] Ecological Reforestation & Sapling Nursery** — Bulk-root cuttings in mist beds so every felled tree yields 2–3 guaranteed saplings for zero-deforestation frontier forestry.
46. **[F0741] Wild Berry Bushes (`Blackberry / Raspberry / Cranberry`)** — Harvestable perennial hedges regenerating fruit berries every 2 days without uprooting, growing bog Cranberries in shallow Swamp water!
47. **[F0742] Cacao Pods & Artisan Chocolate Tempering** — Harvest Jungle tree pods, ferment, roast, and blend with milk + sugar into morale-boosting Dark Chocolate rations.
48. **[F0743] Salt & Spice Trade Rack (`Cinnamon / Pepper / Ginger`)** — Exotic Jungle and Mesa spices multiplying base meal saturation and Village Tavern sale values `3x`.
49. **[F0744] Automated Seed-Bank Cold Vault** — Label and preserve rare high-purity hybrid seed envelopes inside cryo-cooled glass cabinets.
50. **[F0745] Sun-Dried Hay Bales & Silage Towers** — Compress cut Wheat/Grass into stackable animal feed bales that cure horses/cows cleanly through snowy Winter freezes.
51. **[F0746] Botanical Soil Core Tester Stick** — Field pocket probe displaying tile Moisture (`%`), Nitrogen, Sunlight Hours, and Salinity instantaneously in a crisp HUD badge.
52. **[F0747] Giant Prize-Crop Mutation Showpiece** — Rare `1-in-80` over-fertilized Pumpkins, Melons, or Cabbages fuse across a `2x2` plot into giant prize-winning crops dropping 16+ slices and Village Fair ribbons!
53. **[F0748] Portable Mess-Kit & Thermos Flask** — Keeps hot stews steaming warm for 48 hours inside backpacks so mountaineers can restore warmth instantly on snowy peaks.
54. **[F0749] Cactus Fruit & Nopal Pad Harvesting** — Harvest thorny prickly-pears safely from Desert/Mesa cacti using `Kinetic Shears` for hydration and magenta natural dye.
55. **[F0750] Seaweed Kelp Drying Racks & Sushi Kitchen** — Harvest Ocean Kelp, roast over campfires into crispy `Nori Sheets`, and roll with Rice + Salmon into top-tier nimble Explorer Bento boxes!
56. **[F0751] Industrial Bio-Diesel Tractor Fuel Synthesis** — Esterify filtered vegetable oil + methanol into clean renewable tractor/generator fuel freeing bases from coal dependence.
57. **[F0752] Limestone Terracing Erosion Prevention** — Flat hill farms retain moisture `2x` longer during summer storms when bordered by cobblestone or oak retaining walls.
58. **[F0753] Underground Bio-Dome Air Revitalization** — Living subterranean farms convert stale mine CO2 into clean breathable air bubbles (`O2 Bonus`) reducing cavern suffocation risk!
59. **[F0754] Wild Mushroom Toxicity vs Culinary Identification** — Codex Botany clues distinguish delicious `Chanterelles` and `Morels` from toxic `Crimson Fly-Caps` (useful only for dart poison!).
60. **[F0755] Botanical Dye Extraction Vats (`16+ Colors`)** — Steep Flowers, Indigo, Saffron, Cactus Cochineal, and Charcoal into vibrant textile and architectural paint dyes.
61. **[F0756] Automated Hydroponic pH & Nutrient Controller** — Logic-linked fluid valve auto-dosing water/NPK mixes whenever greenhouse soil sensors drop below optimal `90%`.
62. **[F0757] Frost-Guard Orchard Smudge Pots** — Small oil-burning field heaters placed among fruit trees to keep sudden Spring/Autumn frosts from nipping blossoms.
63. **[F0758] Seed-Bomb Slingshot Re-Greening** — Launch compressed clay + compost + wildflower seed balls across scarred blast craters to restore lush grass and saplings effortlessly!
64. **[F0759] Fermented Pickling Brine Crocks** — Crisp pickled cucumbers, carrots, and eggs storing safely in root cellars while boosting digestive meal buffs.
65. **[F0760] Artisanal Bakery Pastry Wheel & Hearth** — Craft Croissants, Blueberry Muffins, Cinnamon Rolls, and Pumpkin Pies displayed visually inside glass bakery display counters!
66. **[F0761] Charcoal & Sand Bio-Slow Water Purifier** — Layered gravity barrel turning murky Swamp water cleanly into sparkling potable drinking water.
67. **[F0762] Root Cellar Underground Thermal Cooling** — Digging storage rooms `>= 8` blocks underground naturally halves food spoilage rates passively without requiring electricity!
68. **[F0763] Sunflower Solar-Tracking Visuals** — Placed Sunflowers gently lean their golden heads eastward at dawn and westward at sunset following the solar orbital arc (`renderer.js`).
69. **[F0764] Bamboo Scaffolding & Fast-Growing Pulp Paper** — Rapidly growing bamboo stands harvested cleanly at base for cheap scaffolding, fishing poles, and Codex scroll paper.
70. **[F0765] Hemp & Flax Rope/Canvas Fiber Retting Pools** — Soak cut Flax/Hemp bundles in shallow ponds to separate ultra-strong natural fibers for ship sails and heavy pack-saddles.
71. **[F0766] Honey-Comb Extractor Centrifuge** — Spin full Apiaries cleanly to harvest liquid Honey jars without destroying delicate honeycomb frames (doubling hive output!).
72. **[F0767] Wild Truffle & Herb Dog-Training Scents** — Rub dried truffles or ginseng onto fetch sticks to teach dogs how to unearth hidden wild medicinal roots across forests.
73. **[F0768] Geothermal Heated Soil Hotbeds** — Run warm boiler exhaust pipes 1 tile underneath winter outdoor plots to melt surface snow and sprout tomatoes mid-blizzard!
74. **[F0769] Nutritional Hydration Electrolytes Packet** — Mix Salt + Lemon/Citrus + Sugar into lightweight canteen tablets curing heat-exhaustion inside Volcanic/Desert treks.
75. **[F0770] Gourmet Feast Banquet Table (Co-op Shared Buff)** — Place a cooked 6-dish banquet platter on a long dining hall table; up to 8 teammates eating together gain a 15-minute `Morale Inspiration` buff!
76. **[F0771] Seasonal Harvest Festival Crop Grading** — Village Quartermasters grade crop weight and Sugar/Purity ratings (`Bronze -> Gold Ribbon`), multiplying Emerald payouts for prize specimens.
77. **[F0772] Hydroponic Algal Bio-Reactor Tubes** — Glowing green glass cylinders culturing spirulina algae using sunlight + boiler CO2 to produce rapid protein paste and bio-fuel!
78. **[F0773] Automated Scythe & Sickle Harvest Sweeps** — Wide curved harvesting blades cutting a `3-block` ripe wheat arc in one clean stroke while leaving immature sprouts untouched!
79. **[F0774] Wild Tea Terrace & Stone Matcha Whisk** — High-altitude mountain tea shrubs processed into calming Matcha granting crisp sniper aim stability (`-50%` bow sway).
80. **[F0775] Pepper-Spray Irritant & Garlic Deterrent** — Craftable hot capsicum aerosol repelling aggressive wildlife (`Boars`, `Wolves`, `Vipers`) cleanly without lethal combat.
81. **[F0776] Nutritious Peanut & Almond Nut Groves** — Energy-dense tree nuts pressed into creamy Spreads or Trail Mix stacks offering instant zero-cook sprint replenishment.
82. **[F0777] Subterranean Bioluminescent Moss Lamps** — Living potted cave moss jars generating soft cyan ambient glow forever without consuming coal or battery charge!
83. **[F0778] Botanical Herbarium Specimen Scrapbook** — Press one specimen of every wild flower, crop, and leaf variant cleanly into a collectible visual page inside `[K] Codex`.
84. **[F0779] Soil Compaction & Heavy Machinery Tread Damage** — Driving heavy steel drill carts repeatedly over damp farmland compacts soil unless loosened periodically with an Iron/Bronze Plow.
85. **[F0780] Natural Mulch & Woodchip Moisture Seal** — Spreading sawmill woodchips around orchard roots locks in soil hydration through fierce summer heatwaves.
86. **[F0781] Desert Agave & Mezcal Distillation** — Harvest spiky Mesa Agave hearts and slow-roast in earthen pits for sweet nectar and sterile antiseptic alcohol.
87. **[F0782] Culinary Taste & Spice Preference Quirks** — Optional world setting assigning NPC Villagers and Companion Pets favorite treats for bonus gift affinity!
88. **[F0783] Glass Terrarium Seed Starter Propagator** — Early-game miniature wooden window box sprouting rare jungle/sakura cuttings faster inside cozy base windowsills.
89. **[F0784] Wild Strawberry Ground-Cover Runners** — Spreading strawberry plants creep organically across neighboring fertilized dirt tiles if left unharvested!
90. **[F0785] Freeze-Dried Expedition Ration Vacuum Sealer** — Combine Cryo-Nitrogen + Plastic Pouches to convert bulky multi-course meals into zero-spoilage compact stackable space-age rations!
91. **[F0786] Compost Tea Foliar Spray Bottle** — Backpack spritzer boosting single chosen saplings or struggling crops instantaneously by one full growth stage (`lifecycle.js`).
92. **[F0787] Dynamic Crop Wind-Wave Shader Ripple** — Large contiguous wheat/rice fields ripple smoothly in sweeping sinusoidal wind gusts (`renderer.js`) matching live wind velocity!
93. **[F0788] Underground Aquifer Well-Pump Drawdown Balance** — Over-pumping tiny isolated water pools lowers pond waterlines visibly until rainy weather replenishes the water table!
94. **[F0789] Sweet Potato & Underground Tuber Blind-Growth** — Tubers develop visibly beneath soil tiles (`dirt cross-section texture`) rewarding shovel/fork harvests without stripping surface turf.
95. **[F0790] Artisan Ice-Cream & Sorbet Churn** — Combine Snowballs + Salt + Cream + Melons/Berries inside a hand-cranked bucket to craft refreshing Summer Sorbet (`Heatstroke Immunity`).
96. **[F0791] Automated Grain Silo & Pneumatic Flour Auger** — Cylindrical sheet-metal grain silo holding `8,000` wheat/corn dry and pest-free with direct mill piping.
97. **[F0792] Volcanic Soil Mineral Fertility Bonus** — Crops cultivated on weathered `ASH_BLOCK` + `DIRT` loam around Caldera foothills grow `35%` larger and richer in trace Potassium!
98. **[F0793] Bonsai Miniature Tree Sculpting Pots** — Prune any Oak, Pine, Jungle, or Sakura sapling inside ceramic pots with `Shears` into living 1x1 tabletop miniature decorative trees!
99. **[F0794] Citrus Lemonade & Scurvy-Cure Sea Rations** — Essential ocean-voyage Vitamin-C drinks preventing long sea-expedition fatigue debuffs during multi-week submarine cruises.
100. **[F0795] Natural Reed-Bed Greywater Bio-Filter** — Channeling polluted industrial factory runoff through planted `CATTAIL` + gravel wetlands purifies water back into crystal clean drinking streams!
101. **[F0796] Seed Yield Multiplier Scythe Tuning** — Precision scythes cut cleanly at the stem collar, doubling wild grass seed drop rates (`SEEDS`, `HERB_SEEDS`) without trashing soil.
102. **[F0797] Mushroom Bio-Leather Textile Pressing** — Compress thick Fungal Island `MYCELIUM` mats and cure with vinegar into tough vegan `Myco-Leather` armor backing!
103. **[F0798] Automated Kitchen Prep Conveyor (`Diner Line`)** — Wire auto-toaster ovens, choppers, and packaging arms to mass-produce 64x Ration Boxes cleanly for co-op raids!
104. **[F0799] Ecological Carbon & Clean-Air Base Score** — Planting trees, gardens, and clean wind/solar grids balances heavy coal smoke, keeping blue skies crystal crisp above settlements.
105. **[F0800] Master Agronomist & Chef Trophy Track** — Cooking every 5-star dish and breeding a Triple-Trait Diamond Crop awards the *Atlas Culinary & Botanical Master* title.

---

## Domain 8: Vehicles, Minecarts, Submersibles, Airships & Fast-Travel Networks (`F0801` – `F0885` | 85 Features)

1. **[F0801] Standard & High-Speed Steel Rail System** — Craftable horizontal, sloped 45° ramp, curved bridge, and buffered end-stop Steel Rails supporting seamless `Minecart` physics across 2,500+ block worlds.
2. **[F0802] Powered Copper Booster & Brake Tracks** — Wire logic signals into Booster Rails (`+Speed`) and Friction Brake Rails (`Smooth Halt at Stations`) for automated metro schedules.
3. **[F0803] Track Switch Junctions & Direction Levers** — Y-branch rail switches toggled manually by levers, logic wires, or player lean (`A/D` approaching junction) to route trains across multi-branch mines!
4. **[F0804] Modular Coupled Train Consists** — Chain up to 8 cars together using `Iron Coupler Links`: `Steam Locomotive`, `Passenger Coach`, `36-Slot Ore Hopper`, `Fluid Tanker`, `TNT Blasting Car`, and `Mobile Workbench Car`!
5. **[F0805] Coal-Fired & Tectonite Electric Locomotives** — Driveable front engines pulling heavy multi-car freight consists smoothly uphill with puffing smoke particles, headlight cones, and whistle horns (`[H]`).
6. **[F0806] Subterranean Mag-Rail Vacuum Hyper-Tube** — Late-game glass-and-neodymium magnetic transit pipeline launching passenger pods at `45 blocks/sec` silently between distant outpost stations!
7. **[F0807] Automated Station Timetable & Stop Sensors** — Rail Detector plates identifying cart types (`Cargo` vs `Passenger`) and holding trains cleanly for 10 seconds at loading hoppers before departure.
8. **[F0808] Wooden Rowboat & Twin-Pontoon Canoe** — Early-game nimble watercraft gliding swiftly across rivers, swamps, and calm lakes with two-player tandem rowing seats.
9. **[F0809] Wind-Driven Canvas Trimaran Sailboat** — Sleek oceanic sailboat catching live wind vectors (`Domain 9`), displaying rippling triangular sails and carrying an onboard chest + lantern mast.
10. **[F0810] Ironclad Steam Paddlewheel Tugboat** — Heavy ice-breaking river/ocean hull smashing cleanly through thin pack-ice floes and towing smaller barges across stormy seas.
11. **[F0811] Tectonite Hydrofoil Patrol Boat** — High-speed aluminum-titanium skiff rising smoothly onto submerged foil blades above ocean waves at `22 blocks/sec`.
12. **[F0812] One-Man Brass Diving Bell & Winch Craft** — Suspended iron-and-glass pressure capsule lowered smoothly via surface crane cable for early deep-reef salvage dives.
13. **[F0813] Pressurized MK-I Bathyscaphe Submersible** — Compact yellow-steel ocean explorer rated down to `-90m`, featuring articulated salvage claw arms, dual halogen floodlights, ballast buoyancy tanks, and torpedo mining charges!
14. **[F0814] Titanium Abyssal Research Submarine (`MK-II`)** — Deep-trench reinforced submersible withstanding crushing Abyssal Trench pressures (`-250m`), equipped with sonar map pingers, an internal walkable oxygen cabin, and rear dock hatch!
15. **[F0815] Submersible Hydro-Jet Boost & Depth Trim** — Neutral buoyancy controls (`Space` Ascend / `Crouch` Dive / `Shift` Blow Ballast) making underwater cave navigation intuitive and smooth.
16. **[F0816] Hot-Air Canvas Reconnaissance Balloon** — Early aerial exploration craft using burning wood/coal embers for vertical lift while drifting gently with seasonal wind currents.
17. **[F0817] Pedal-Powered Ultralight Biplane Glider** — Lightweight aluminum-and-canvas winged flyer launched off cliff ramps with propeller thrust and smooth stalling aerodynamics.
18. **[F0818] Twin-Rotor Gyro-Copter Scout** — Nimble vertical-takeoff helicopter powered by diesel or lithium batteries, capable of hovering mid-air while miners shoot grappling lines or survey peaks!
19. **[F0819] Walkable Multi-Tile Tectonite Dirigible Airship** — Flagship mobile sky-fortress! Build an actual walkable wooden deck (`12x4` blocks) housing chests, workbench, bed, and mounted harpoon winch flying seamlessly across continents!
20. **[F0820] Armored Steam Half-Track Crawler Rover** — Surface all-terrain tracked vehicle climbing 1-block steps smoothly, crushing weak brambles, and shrugging off cactus/sand hazards.
21. **[F0821] Amphibious Marsh Hovercraft Skimmer** — Air-cushion fan sled skimming seamlessly over Mangrove Swamp mud, Lily pads, shallow water, and flat deserts without sinking!
22. **[F0822] Motorized Snowmobile & Ice-Runner Sled** — Ski-and-tread winter explorer slicing rapidly over Snowdrifts and Glacial Ice while pulling insulated supply sledges behind.
23. **[F0823] Suspended Cable-Car Gondola Zipline** — String heavy steel tension cables between two cliff pylons spanning 120+ blocks across volcanic craters or canyons for scenic gondola crossings!
24. **[F0824] Handheld Motorized Zipline Pulley Handle** — Snap directly onto any strung power pole wire or zipline cable mid-air to slide rapidly downhill with sparks flying!
25. **[F0825] Waypoint Beacon Network (`WAYPOINT_BEACON`)** — Craftable Tectonite-calibrated transit pylons (`js/ui/waypoints.js`) forming a fast-travel grid across discovered regions with fuel/battery cooldown balance.
26. **[F0826] Portable Pocket Return Transponder** — Emergency single-use or rechargeable recall beacon zipping miners cleanly up vertical return tubes back to Base Spawn Waypoint.
27. **[F0827] Motorized Scissor-Lift Construction Platform** — Mobile wheeled vertical scaffold raising builders up 16 blocks smoothly while constructing skyscrapers or foundry walls.
28. **[F0828] Pneumatic Jump-Tube & Tube Elevator Network** — Transparent vertical pressurized glass tubes whisking players upward `30 blocks/sec` between base sub-levels without climbing endless ladders!
29. **[F0829] Vehicle Garage & Drydock Assembly Bay** — Multi-block frame visualizing holographic hull blueprints and automatically assembling modular vehicles from stocked chassis, engines, and tires.
30. **[F0830] Modular Vehicle Upgrade Bays (Engine / Armor / Fuel)** — Swap standard Coal Steam boilers inside Submarines, Locomotives, or Airships for `Diesel V8` or `Silent Tectonite Capacitors`!
31. **[F0831] Vehicle Headlights & Submarine Sonar Sweep** — Dynamic forward directional light cones (`lighting.js`) illuminating pitch-black mine tunnels and murky abyssal water trenches cleanly.
32. **[F0832] Auto-Pilot Waypoint Cruise Control** — Lock Airships, Boats, or Locomotives onto a selected Compass Waypoint while passengers craft, organize inventory, or scan binoculars en route!
33. **[F0833] Crash Damage, Hull Repair Torch & Wreck Recovery** — High-speed collisions dent hulls (`spark particles`); blowtorch welders repair damage in field, and sunk vessels float recovery buoys for retrieval!
34. **[F0834] Co-op Multi-Seat Crew Positions** — Friends ride seamlessly inside Submarine gunner seats, Airship deck chairs, Passenger Minecarts, and Rover turrets synced over WebRTC!
35. **[F0835] Portable Inflatable Emergency Life-Raft** — Instant pocket emergency boat deploying on right-click over deep water if a ship sinks or an airship ditches offshore.
36. **[F0836] Rail-Mounted Mobile Artillery & Mortar Car** — Flatbed train car mounting heavy cannons or laser drills to clear mountain rockslides ahead of expeditions.
37. **[F0837] Deep-Crust Magma-Resistant Obsidian Skiff** — Insulated heavy ceramic barge floating safely across Sub-Mantle Lava Seas (`WORLD_HEIGHT - 14`), shielding passengers from radiant heat!
38. **[F0838] Motorized Drill-Tank Excavator** — Armored tracked ground crawler mounting a forward `3x3` rotating tungsten head chewing effortlessly through limestone and granite hills!
39. **[F0839] Vehicle Fuel Gauge & Low-Battery Reserve Alert** — Clean analog dashboard bezel appearing bottom-right while piloting, flashing amber below `15%` fuel and triggering soft warning clicks.
40. **[F0840] Tethered Mooring Mast & Airship Anchor Hooks** — Automatic magnetic sky-dock latches holding floating Dirigibles rock-steady in heavy winds while crew unload chests via gangplanks.
41. **[F0841] Automated Railway Crossing Barriers & Bells** — Track-proximity sensors dropping striped wooden crossing arms and ringing warning bells (`Ding-Ding!`) before locomotives thunder through villages!
42. **[F0842] Sky-Glider Thermal Launch Catapult** — Tensioned bungee-rail ramp flinging Hang-Glider pilots cleanly up to `40 blocks` altitude instantaneously for rapid Sky-Archipelago hops!
43. **[F0843] Submarine Sample-Collector Drone Tether** — Launch a nimble micro-ROV probe out from a docked Bathyscaphe to squeeze into tight 1x1 hydrothermal cracks safely!
44. **[F0844] Vehicle Horn & Custom Musical Chimes** — Honk deep brass train whistles, tugboat foghorns, or bicycle bells (`[G]` / `[F]`) across multiplayer sessions for joyful co-op signaling!
45. **[F0845] Modular Fuel Tank & Auxiliary Jerrycan Rack** — Bolt spare Diesel/Water tanks onto vehicle bumpers to triple cross-continent range before refueling.
46. **[F0846] Anti-Roll Gyroscopic Stabilizer Core** — Craftable Tectonite gyroscope keeping Airships and Submarines perfectly level during violent storm turbulence or monster impacts.
47. **[F0847] Automated Minecart Loader/Unloader Chutes** — Overhead iron chutes filling rolling ore carts to capacity in 1.5 seconds without stopping train schedules.
48. **[F0848] Underwater Sea-Scooter Handheld Propulsor** — Battery-powered torpedo-shaped diver tug accelerating swimming speed `2.5x` without requiring full submarine hulls.
49. **[F0849] Armored Frontier Transport Bus (8-Seat Rover)** — Heavy six-wheeled armored expedition bus featuring mobile workbench, oxygen refiller, and mounted spotlight!
50. **[F0850] Dynamic Dust, Wake & Contrail Particle Physics** — Tires kick biome-matched sand/mud/snow sprays (`particles.js`); boats carve frothy white V-wakes; aircraft leave thin high-altitude wingtip trails!
51. **[F0851] Fold-Up Pocket Scooter / Electric Monowheel** — Compact late-game single-slot urban commuter zipping across paved `ASPHALT_ROAD` city districts at `14 blocks/sec`!
52. **[F0852] Aerial Cargo Winch & Sky-Crane Sling** — Lower a magnetic winch beneath a Gyro-Copter or Airship to airlift entire storage crates, broken rovers, or captured livestock cages over canyons!
53. **[F0853] Rail-Bridge Truss Auto-Builder Cart** — Special track-laying locomotive consuming cobblestone/steel from hopper inventory to erect arched pillar bridges continuously across wide chasms!
54. **[F0854] Vehicle Paint Booth & Decal Striping** — Spray-paint boats, submarines, locomotives, and airships in 16 industrial color liveries with racing stripes and faction insignias!
55. **[F0855] Sub-Zero Icebreaker Ram Bow Attachment** — Reinforced steel wedge bolted onto tugboats and rovers, shattering solid ice walls cleanly upon contact without hull damage.
56. **[F0856] Vertical Rack-and-Pinion Mountain Cog-Railway** — Steep toothed tracks allowing trains to climb vertical 75° Alpine escarpments without sliding backward!
57. **[F0857] Portable Bicycle & Gear-Shifting Mechanics** — Low-tech iron/rubber bicycle requiring zero fuel (`Stamina-powered`), tripling travel speed along flat Plains paths early game!
58. **[F0858] Airship Parachute Cargo Supply Drop Pod** — Toss beacon smoke from ground level to order automated cargo drops from an orbiting Autopilot Airship circling overhead!
59. **[F0859] Magnetic Docking Clamps on Carriers** — Land Gyro-Copters securely atop large Airship flight decks or Submersibles inside Tugboat drydock moonpools!
60. **[F0860] Trackside Semaphore & Block-Signaling Lights** — Prevents head-on rail collisions in busy multiplayer networks via automated Red/Green track occupancy blocks!
61. **[F0861] Vehicle Cruise Speed Limiter (`Eco / Normal / Boost`)** — Toggle 3 throttle notches smoothly so delicate cave maneuvers don't smash fragile vehicles into stalagmites.
62. **[F0862] Deep-Ocean Sonar Mapping Auto-Reveal** — Piloting a sonar-equipped submarine automatically sweeps a 40-tile fog-of-war radius onto `[M]` World Map!
63. **[F0863] Motorized Winch Cable Carriages for Quarries** — Rideable bucket lifts carrying miners smoothly down narrow 2-block prospecting boreholes safely.
64. **[F0864] Solar-Assisted Silent Electric Catamaran** — Daytime solar-paneled deck boat cruising oceans quietly with zero fuel consumption and zero mob-noise aggro!
65. **[F0865] Steam Locomotive Water Tower Refill Stop** — Roadside elevated wooden water tank extending a swinging spout arm to top off boiler water whenever steam trains pause underneath!
66. **[F0866] Armored Rail-Plow Cowcatcher** — Heavy V-shaped steel prow throwing wandering mobs and loose fallen boulders cleanly clear of tracks without derailing trains.
67. **[F0867] Portable Folding Kayak in Backpack** — Light aluminum-frame boat folding cleanly into 1 inventory slot so river explorers can cross lakes and repack immediately!
68. **[F0868] Submarine External Robotic Harvest Laser** — Precision underwater beam harvesting deep sea Black Smoker Tungsten Nodules and Abyssal Clams directly into sub cargo bins without exiting!
69. **[F0869] Airship Altitude Envelope & Thin-Air Ceiling** — Balloon/Dirigible lift peaks realistically near upper sky boundaries (`Y ~ 15`), encouraging pressurized Gyro/Tectonite rotors for highest sky spires.
70. **[F0870] Emergency Ejector Seat & Canopy Release** — Pressing `Jump + Eject` inside crashing aircraft rockets the pilot skyward safely under an automatic reserve chute!
71. **[F0871] Automated Freight Drone Ferry Route Recording** — Record a custom path (`Point A -> Refuel Pad -> Point B`) visually with beacon rings for autonomous trains, boats, and airships!
72. **[F0872] Reinforced Asphalt Highway & Traffic Signals** — Smooth paved inter-town roads multiplying wheeled rover top speed by `+45%` with painted lane stripes and reflective cat-eyes!
73. **[F0873] Submerged Airlock Garage for Coastal Sub-Bases** — Drive submarines straight into underwater moonpool chambers, seal outer blast doors, and drain water via pumps automatically!
74. **[F0874] Motorized Handcar Pump-Trolley** — Early-game 2-person lever-pumped railcar needing zero coal—great fun for rhythmic solo or co-op track dashing!
75. **[F0875] Vehicle Key-Fob Security Immobilizer** — Lock parked Airships or Submersibles in multiplayer towns using paired brass Key-Fobs preventing unauthorized joyrides.
76. **[F0876] Wind-Assisted Land-Yacht Sand Skimmer** — Three-wheeled canvas sail-buggy carving noiselessly across Lithium Salt Flats and Erg Deserts at high speed!
77. **[F0877] Pneumatic Underground Tube Capsule Station** — Walk into a glass vertical/horizontal capsule airlock, pick a destination Waypoint label, and shoot across underground corridors at 60 blocks/sec!
78. **[F0878] Dynamic Suspension Springs & Wheel Terrain Conformity** — Wheeled rovers visually compress shock absorbers (`draw()`) when dropping off 2-block ledges or cresting gravel bumps!
79. **[F0879] Harbor Beacon Buoy & Foghorn Markers** — Floating anchored ocean navigation buoys flashing rhythmic green/red harbor lights cleanly across thick coastal storm fog!
80. **[F0880] Vehicle Odometers & Speedometer Dial HUD** — Crisp mechanical analog needle gauge (`km/h`, `Blocks/s`, `Depth m`, `Altitude m`) overlaid cleanly when seated in any craft.
81. **[F0881] Modular Emergency Tow-Cable Between Vehicles** — Link a heavy Truck or Tugboat via steel tow rope to haul stranded or fuel-empty craft cleanly back to base!
82. **[F0882] Volcano Magma-Cruiser Tracked Walker** — Late-game obsidian-tiled heavy spider vehicle capable of striding directly across liquid caldera lava without sinking!
83. **[F0883] Airship Cloud-Harvester Rain Condenser** — Trailing copper condenser nets beneath flying Dirigibles passively harvesting pure distilled water straight out of passing rainclouds!
84. **[F0884] Grand Transcontinental Railway Achievement Track** — Connecting all 12+ major biomes via continuous unbroken Steel Rail awards the *Golden Spike Engineer* badge!
85. **[F0885] Replayable Time-Trial Ghost Telemetry for Vehicles** — Race against saved translucent replay ghosts of your own best Minecart/Hydrofoil/Airship times along checkpoint tracks!

---

## Domain 9: Dynamic Weather, Natural Disasters, Seasons & Atmospheric Shaders (`F0886` – `F0970` | 85 Features)

1. **[F0886] Four-Season Planetary Calendar (`Spring/Summer/Autumn/Winter`)** — Configurable 12-day or 24-day seasonal cycle (`state.js`) gradually shifting daylight arc length, temperature curves, foliage tints, and precipitation rates!
2. **[F0887] Smooth Seasonal Biome Palette Interpolation** — Temperate Oak leaves shift smoothly from lush Spring emerald -> vibrant Summer green -> crisp Autumn amber-crimson -> frost-bare Winter branches (`textures.js` / shaders).
3. **[F0888] Dynamic Macro-Weather State Machine (`window.weatherSystem`)** — Seamless transitions across `Clear`, `Overcast`, `Drizzle`, `Heavy Rain`, `Thunderstorm`, `Blizzard`, `Haboob Sandstorm`, `Volcanic Ashfall`, `Acid Rain`, and `High-Altitude Gale`.
4. **[F0889] Rainwater Surface Puddles & Ripples** — Extended rainfall forms thin shallow shimmering puddles over flat cobblestone/dirt hollows that evaporate smoothly once sunlight returns!
5. **[F0890] Splash & Droplet Block Collisions** — Rain and hail particles physically collide against roofs, awnings, and canopies instead of passing indoors (`surfaceHeights` + skylight raycast cache)!
6. **[F0891] Conductive Lightning Strikes & Wildfire Risk** — Storm bolts preferentially strike tall trees, elevated metal poles, and Copper Lightning Rods (`F0281`), converting struck sand into `Fulgurite Glass` and charging batteries!
7. **[F0892] Dynamic Cloud Density & Stormfront Horizon Darkening** — Incoming storm fronts visibly roll dark slate-violet cumulonimbus cloud banks (`Cloud` layer) across the sky 60 seconds before rain hits!
8. **[F0893] Desert Haboob Sandstorm Dust Walls** — Sweeping amber dust clouds cutting visibility across Deserts and Red Mesas, piling wind-blown `SAND` drifts against exposed western house walls!
9. **[F0894] Mountain & Tundra Blizzards (`Whiteout`)** — Fierce horizontal snow gusts lowering ambient temperatures, freezing shallow surface ponds (`ICE`), and building temporary snow layers atop roofs!
10. **[F0895] Volcanic Ashfall & Pyroclastic Eruption Events** — Periodic caldera rumbles darken nearby skies with drifting glowing cinders and coat ground surfaces with diggable warm `ASH_BLOCK` layers.
11. **[F0896] Localized Tectonic Earthquakes & Aftershocks** — Triggered near Fault Rifts or Calderas; shakes camera horizontally, rings seismographs, dislodges fragile cave stalactites, and pops loose gravel ledges!
12. **[F0897] Flash Flood & Rapid Snowmelt Surges** — Torrential spring rainstorms temporarily raise river waterlines (`fluids.js`) by 1–2 blocks before draining gently downstream into oceans.
13. **[F0898] Coastal Hurricane / Gale Wind Vectors** — Directional physical wind forces pushing airborne entities, Hang-Gliders, Sailboats, and dropped leaves while bending trees and wheat dramatically!
14. **[F0899] Acid Rain in Sulfur Basins & Polluted Zones** — Yellowish corrosive rainfall over Sulfur Fumaroles pitting exposed ungalvanized iron blocks unless neutralized with limestone/copper roofs!
15. **[F0900] Double-Arc Refraction Rainbows** — After heavy afternoon storms clear (`timeOfDay` `0.1`–`0.5`), crisp pixel-stepped atmospheric rainbows arch gracefully across distant mountain silhouettes!
16. **[F0901] Seasonal Harvest Moon & Solar Eclipse Events** — Rare astronomical alignments casting crisp eerie dusk lighting (purely optical orbital geometry!) with boosted surface rare-ore sparkles and nocturnal mob activity.
17. **[F0902] Meteorite Shower & Recoverable Impact Stones** — Rare crisp night sky streaking meteors (`renderer.js`) occasionally landing safely away from bases as mineable glowing Meteorite Iron boulders!
18. **[F0903] Volumetric God-Rays Through Canopy & Cave Openings** — Upgrade `drawForestGodRays()` into true screen-space shafts slicing diagonally through jungle leaves and sinkhole cenote shafts!
19. **[F0904] Realtime Water Caustics & Specular Wave Sheen** — WebGL2/Canvas shader projecting undulating bright cyan Voronoi caustics across sandy seafloors and submerged ship hulls!
20. **[F0905] Rain-Wet Ground Specular Reflections** — Stone bricks, asphalt roads, and slate roofs glisten slightly with subtle specular sky reflections during and immediately after rainfall.
21. **[F0906] Directional Sun/Moon Shadow Projection** — Crisp elongated dynamic pixel shadows beneath players, trees, and watchtowers shifting smoothly across solar noon to twilight!
22. **[F0907] Subterranean Ambient Dust & Moisture Steam Shaders** — Warm magma rooms ripple with rising convection shimmer (`heatShimmer`) while icy caverns puff faint frost breath particles from the player!
23. **[F0908] Atmospheric Depth Fog & Parallax Valley Mist** — Layered distant silhouettes (`drawMountains()`) tint gently toward current sky haze color for breathtaking sense of world depth.
24. **[F0909] Sakura Spring Petal Storm Flurries** — Periodic warm wind gusts lifting swirling pink cherry-blossom petals smoothly across whole Sakura Groves!
25. **[F0910] Swamp Morning Thermal Mist & Marsh Gas** — Thick pale-green ground-hugging vapor settling inside low Swamp valleys until burned away cleanly by morning sunbeams!
26. **[F0911] Aurora Borealis Solar-Wind Ribbons (`Snow / Polar`)** — Upgrade `drawPixelAurora()` with multi-band curtains pulsing gently above freezing winter tundra nights!
27. **[F0912] Player Body Temperature & Hypothermia/Heatstroke Loop** — Optional Survival mode rewarding warm wool/fur coats near blizzards, shaded hats in deserts, and hearth campfires indoors!
28. **[F0913] Weatherproof Indoor Enclosure Detection** — Fast BFS flood-check confirming when a shelter has sealed walls, roof, and closed doors—triggering cozy dry acoustic muffled rain audio inside!
29. **[F0914] Acoustic Window-Patter & Thunder Delay** — Distant lightning flashes precede rolling thunder cracks by realistic acoustic delay (`distance / speedOfSound`) synthesized via Web Audio!
30. **[F0915] Storm-Proof Glass Shutters & Retractable Awnings** — Automated logic shutters sliding smoothly over fragile Prism Glass windows when Barometer sensors detect gale storms.
31. **[F0916] Tornado Vortex Funnel (Rare Plains Disaster)** — Visible swirling debris column carving across open Plains if Disasters enabled, lifting loose sand, grass, and unsecured wooden props skyward cleanly!
32. **[F0917] Avalanche Snowpack Instability Triggers** — Loud explosives or heavy mining beneath massive steep alpine snow cornices release tumbling `FallingBlock` snow waves!
33. **[F0918] Sinkhole Subterranean Water-Main Break** — Rare localized tremor cracking thin cavern roofs beneath swamps, rushing underground waterfalls down into lower mine levels!
34. **[F0919] Solar Flare Radio & Compass Interference** — Brief natural geomagnetic storms making unshielded Compass needles flutter slightly while amplifying polar Auroras and Power Pole static sparks!
35. **[F0920] Drought & Dry Brush Fire Season** — Multi-day Summer dry periods dry tall grass into golden tinder where careless stray torch sparks can ignite grassfires unless firebreaks or sprinklers protect bases!
36. **[F0921] Hailstone Storm Damage & Greenhouse Protection** — Heavy hailstones bounce visibly off sloped roofs (`particles.js`) and shatter weak glass skylights unless reinforced with Wire-Mesh Glass!
37. **[F0922] Seasonal Lake Freeze-Over & Spring Thaw** — Shallow northern lakes freeze solid across `surfaceHeights` in Winter for ice-skating and sledding, thawing smoothly back into open water in Spring!
38. **[F0923] Bioluminescent Algae Red-Tide / Blue-Glow Nights** — Warm summer ocean waves glow crisp electric blue along shoreline foam crests whenever players wade or row oars at night!
39. **[F0924] Underground Condensation & Stalactite Humidity** — Deep caves near ocean levels drip steady humid droplets visibly while desert sandstone caverns stay bone-dry and dusty.
40. **[F0925] Subterranean Pressure-Wind Cave Drafts** — Opening a deep sealed cavern connecting to two distant vertical shafts generates subtle horizontal breeze motes showing cave explorers where exits lie!
41. **[F0926] Dynamic Skylight Aperture Color Shift** — Cave entrance shafts glow warm golden-amber at sunset and pale icy-blue at dawn instead of flat white light!
42. **[F0927] Weather Control & Disaster Toggle Panel** — Full Create-World & Settings customization (`Disasters: Off / Cosmetic / Realistic Survival`, `Weather Intensity`, `Season Lock`)!
43. **[F0928] Weather Station Rooftop Instrument Array** — Craftable spinning Anemometer + Rain Gauge + Thermometer tower outputting weather forecast telemetry straight to `[M]` Map & Radio!
44. **[F0929] Cloud-Seeding Rocket Mortar** — High-altitude silver-iodide weather rocket fired during Summer droughts to coax localized gentle rainclouds over parched farms within 60 seconds!
45. **[F0930] Lightning-Attractor Safety Grid** — Placing overlapping Copper Lightning Rods protects surrounding wooden roofs and livestock barns completely within a `24-block` dome!
46. **[F0931] Mudslide Hazard on Deforested Steep Hills** — Stripping every tree root off steep Jungle/Swamp clay slopes increases landslide risk during heavy monsoon rains until replanted!
47. **[F0932] Frost Window Crystal Shader Overlay** — Tiny feathered frost filigree frames screen corners delicately during freezing Mountain nights when stepping outside warm shelters!
48. **[F0933] Torch Flame Flicker Response to Wind** — Unshielded outdoor torches visibly lean horizontally and flicker harder in strong winds—and gutter out temporarily in heavy downpours (unlike waterproof `Lanterns`)!
49. **[F0934] Solar Heat-Haze Mirage Refractive Shader** — Post-processing subtle UV displacement wave over hot Caldera magma vents and noon Desert horizons!
50. **[F0935] Underwater Light Shafts & Murkiness Gradient** — Sunbeams pierce down 25 blocks through clear Coral Atoll lagoons while deep Trench water smoothly grades into abyssal navy-black!
51. **[F0936] Campfire & Chimney Smoke Plume Wind Drift** — Rising hearth smoke puffs bend seamlessly along current horizontal wind velocity so scouts read wind direction visually anywhere!
52. **[F0937] Pixel-Art Retro Dithered Bloom (`BAYER_4X4`)** — Optional shader pass giving torches, Tectonite crystals, and furnaces crisp retro ordered-dither light halos instead of blurry Gaussian haze!
53. **[F0938] Dynamic Sunset Horizon Alpenglow** — High snow-capped Mountain peaks catch warm rose-gold sunlight minutes after shadowed valleys below have already fallen into twilight!
54. **[F0939] Sand-Drift Excavation & Sweeping Broom** — Quickly clear seasonal snowbanks or desert wind-blown sand layers off paved base courtyards using broad wooden/steel Push-Shovels!
55. **[F0940] Tidal Cycle Shoreline Ebb & Flow** — Coastal beaches subtly rise and fall by `1.5` tiles over every lunar cycle, revealing tidal clam pools at low tide and floating moored rafts at high tide!
56. **[F0941] Fireflies & Glow-Spores Seasonal Abundance** — Peak Summer nights erupt with dense lantern-gold firefly meadows; Autumn brings crisp drifting orange maple leaf carpets!
57. **[F0942] Rain-Activated Hydro-Mill Boost** — Rainy storms swell mountain creeks, temporarily increasing Waterwheel rotational torque by `+35%`!
58. **[F0943] Geothermal Geyser Eruption Schedule** — Natural geysers whistle steam 3 seconds before jetting skyward—timable via stopwatches for Hang-Glider vertical boosts!
59. **[F0944] Foghorn Acoustic Muffling in Blizzards** — Thick snowstorms attenuate distant sound cues (`jukebox.js` low-pass filter) while emphasizing howling wind and crunching snow!
60. **[F0945] Screen Raindrop Lens Droplets (Optional Fabulous)** — Crisp pixel-sized water beads streaking briefly down camera edges when looking up into storm clouds!
61. **[F0946] Volcanic Glass-Shard Micro-Sparkles** — Fresh Basalt and Obsidian cliffs glint sharply when swept across by moving torchlight or mobile rover headlights.
62. **[F0947] Monsoon Mud Conversion on Bare Dirt** — Uncovered grassless Dirt trails gradually soften into squelchy `MUD` during long monsoon rainstorms until graveled or cobbled!
63. **[F0948] Cryogenic Frost-Breath & Warm Breath Puffs** — Players, mounts, and livestock emit tiny white vapor puffs when breathing in freezing Alpine or Winter air!
64. **[F0949] Star-Field Constellation Precision & Milky Band** — Night sky `SKY_STARS_BUCKETS` expanded with crisp geometric constellations rotating subtly across seasons so sky-navigators tell direction!
65. **[F0950] Dynamic Ambient Occlusion Edge-Crease Shader** — Upgrade `cachedCeilingAO` (`lighting.js`) into full 8-neighbor bitmask tile corner AO shading giving every cavern and hallway tangible 3D block depth!
66. **[F0951] Multi-Colored Colored-Light Emission (`Prism / Tectonite`)** — Upgrade monochrome `destination-out` shadow cutouts to true RGB light mixing: Torches cast warm amber, Tectonite radiates cobalt-cyan, Magma glows fiery scarlet, Glow-Moss washes emerald!
67. **[F0952] Atmospheric Dust-Devil Mini-Whirlwinds** — Harmless swirling sand spirals dancing gracefully across afternoon Deserts and Mesa canyons!
68. **[F0953] Iceberg Calving & Drifting Sea Floes** — Distant coastal glacier tongues periodically crack with boom echoes, drifting broken ice blocks gently out along ocean currents!
69. **[F0954] Wind-Driven Leaf Canopy Sway Waves** — Synchronized vertex/transform sway (`renderer.js`) rippling smoothly across connected forest leaves instead of uniform single-tile oscillation!
70. **[F0955] Subterranean Heat-Zone Thermometer Warning** — Entering uninsulated deep-mantle magma seams flashes crisp thermal heatstroke edges unless cooled with cryo-packs or Thermal Suits.
71. **[F0956] Lightning-Charged Tectonite Overcharge Spires** — Lightning bolts striking Tectonite pylons momentarily supercharge attached industrial capacitor arrays (`+2,500 TW` burst)!
72. **[F0957] Rainy Indoor Comfort Bonus** — Standing beside a warm lit Furnace or Fireplace inside a dry shelter while rain patters outside grants a gentle `Cozy Rested` healing/stamina bonus!
73. **[F0958] Atmospheric Chromatic Prism Splitting** — Placing `PRISM_GLASS` blocks in direct sunlight projects visible crisp diagonal rainbow light ribbons onto indoor floors!
74. **[F0959] Dynamic Cloud Shadows Passing Over Ground** — Soft translucent shadow bands gliding smoothly across sunny Plains below passing cumulus clouds!
75. **[F0960] Weather-Sensitive Wildlife Behavior** — Birds roost silently under dense leaves during storms; Swamp frogs sing wildly in rain; Scorpions retreat deep underground in frost!
76. **[F0961] Seasonal Crop Calendar Planning Wheel** — Compact HUD/Codex widget showing optimal planting windows (`Spring/Summer` vs `Winter Frost-Crops`) at a glance.
77. **[F0962] Portable Wind-Break Camping Tent** — Deployable waterproof canvas A-frame tent shielding 2 players + campfire cleanly against sudden mountain blizzards or sandstorms!
78. **[F0963] High-Altitude Thin Air & Oxygen Mask Requirement** — Exploring extreme sky peaks (`Y < 20`) slowly fatigues unacclimated climbers unless wearing compressed oxygen masks.
79. **[F0964] Sea-Fog & Coastal Lighthouse Beam Sweep** — Thick dawn ocean fog sliced cleanly by sweeping rotating Fresnel lens beams from built or ruined coastal Lighthouses!
80. **[F0965] Automated Storm Shelter Lockdown Logic** — One-wire hook connecting Weather Sensors to Base Sirens, Blast Shutters, and Floodlights for effortless town disaster defense!
81. **[F0966] Volcanic Caldera Lava Fountain Pulses** — Active Caldera pools periodically bubble up dramatic glowing magma arcs visible from miles across the night horizon!
82. **[F0967] Snowplow Front Bumper Attachment** — Bolt angled steel plows onto Minecart Locomotives or Ground Rovers to clear deep Winter snowdrifts effortlessly at full speed!
83. **[F0968] Seasonal Almanac Historical Weather Log** — Track warmest summer day, coldest blizzard night, and biggest storm records cleanly inside Telemetry!
84. **[F0969] Crisp CRT / Retro Pixel-Grid Optional Filter** — Optional toggleable ultra-clean pixel-scanline or subtle handheld LCD matrix filter inside Fabulous Graphics for nostalgic charm!
85. **[F0970] Weather & Disaster Survival Mastery Track** — Surviving a Category-3 Thunderstorm, Haboob, Blizzard, and Magma Tremor earns the *All-Weather Frontier Pathfinder* emblem!

---

## Domain 10: NPC Towns, Frontier Economy, Quests, Factions & Diplomacy (`F0971` – `F1055` | 85 Features)

1. **[F0971] Living Named Frontier Townspeople** — Populate the `village` biome (`worldgen.js`) with unique persistent NPCs (`Blacksmith`, `Botanist`, `Quartermaster`, `Geologist`, `Archivist`, `Innkeeper`, `Guard`, `Dockmaster`) with custom pixel outfits, schedules, and names!
2. **[F0972] NPC Daily Routines & Workstations** — NPCs walk to workshops at sunrise, hammer anvils or tend mature wheat plots by day, mingle around tavern lamps at dusk, and bolt doors inside cottages at night!
3. **[F0973] Dynamic Town Expansion & Player-Built Housing** — Placing furnished rooms with Bed, Door, Lighting, and Workstation tags invites new traveling NPC Specialists to immigrate permanently into your settlement!
4. **[F0974] Town Happiness, Security & Prosperity Rating** — Evaluated live from Food Variety, Perimeter Lighting, Guard Turrets/Patrols, Clean Water, and Decor—unlocking lower trade tariffs and rare shop stock!
5. **[F0975] Kael, The Atlas Frontier Surveyor Overhaul** — Reimagined from `atlasexplorer.js` arriving inside a dramatic landing Survey Drop-Pod / Telemetry Beacon; projects a **Tectonic Perimeter Ward** neutralizing creeping threats and selling Frontier Blueprints.
6. **[F0976] Four Major Frontier Factions & Reputation Ranks** — Earn standing (`Neutral -> Associate -> Trusted -> Master Architect`) with `Atlas Surveyors`, `Deep-Shaft Miners Syndicate`, `Botanical Reclamation Guild`, and `Foundry Machinists`.
7. **[F0977] Faction-Exclusive Blueprints & Specialist Gear** — Unlock Survey Radar from Atlas, Vein-Bore Drills from Miners, Hydroponic Towers from Botanists, and Heavy Turrets from Foundry Machinists!
8. **[F0978] Dynamic Supply-and-Demand Commodity Pricing** — Flooding one town Blacksmith with 500 Iron Swords drops Iron buy prices locally while raising demand for Coal Coke, Timber, or Gourmet Rations!
9. **[F0979] Cross-Biome Traveling Merchant Caravans** — Pack-mule merchant convoys accompanied by armed guards slowly traversing surface highways between biomes every 3–5 days with exotic regional wares!
10. **[F0980] Multi-Stage Story Expedition Quests** — Chained narrative field missions from Kael guiding explorers systematically from Surface Survival -> Deep Crust Shafts -> Tectonite Fault Discovery -> Boss Clear!
11. **[F0981] Rotating Daily & Weekly Contract Bounty Board (`[Q]`)** — Town Notice Boards & HUD Bounties UI (`js/ui/bounties.js`) offering Mining Quotas, Pest Elimination, Wildlife Photo Surveys, and Logistics Deliveries.
12. **[F0982] Town Guard Patrols & Hireable Mercenaries** — Equip Village Guards with crafted Bronze/Iron/Tectonite armor and weapons or hire bodyguard Scouts with Emeralds to accompany deep cave runs!
13. **[F0983] NPC Autonomous Crafting & Smelting Orders** — Pay Village Blacksmiths or Carpenters small Emerald fees to smelt 100 ore or mill 200 planks in the background while you adventure!
14. **[F0984] Frontier Mail & Delivery Courier System** — Accept courier parcels between distant regional outposts (`Desert Trading Post` <-> `Harbor Wharf`) earning bonuses for fast rail/airship delivery!
15. **[F0985] Town Defense Siege Alerts & Militia Rally** — Periodic night Bandit/Monster Raids trigger the town watchtower bell, rallying armed NPCs alongside players to defend gates for rich Siege Spoils!
16. **[F0986] Interactive Tavern & Inn Rest Buffs** — Rent cozy Inn rooms or share brewed meals at Village Taverns to trigger full HP/Saturation recovery plus a 10-minute `Well-Rested XP/Mining` buff!
17. **[F0987] Frontier Bank & Emerald Interest Vault** — Deposit surplus Emeralds and Gold Scrip safely inside fortified stone town banks earning modest weekly trade dividends and shared co-op guild coffers!
18. **[F0988] Archaeological & Geological Museum Donations** — Donate first-found Fossils, Geodes, Prehistoric Amber, and Relic Vinyl Discs to the Town Archivist's Museum Hall to fill glass showcases and earn milestone rewards!
19. **[F0989] Specialized Biome Outpost Archetypes** — Spawn unique regional hamlets beyond standard villages: `Mesa Adobe Trading Posts`, `Snow Alpine Timber Lodges`, `Swamp Stilt Fishing Villages`, and `Sakura Hot-Spring Inns`!
20. **[F0990] Procedural NPC Dialogue & Dynamic World Awareness** — Townspeople comment realistically on recent weather (`"Rough blizzard last night!"`), bosses you defeated, your equipped Tectonite Armor, or local crop harvests!
21. **[F0991] Town Zoning Signs & Workshop Assignment** — Hang profession signboards (`Blacksmith`, `Bakery`, `Clinic`, `Stables`) on player-built houses to assign specific NPCs cleanly to custom districts.
22. **[F0992] Merchant Barter & Direct Item-for-Item Trades** — Swap surplus regional goods (`Sakura Silk` -> `Desert Glass`; `Sulfur` -> `Fine Flour`) directly when short on liquid Emeralds.
23. **[F0993] Traveling Cartographer Map Reveals** — Purchase parchment regional survey scrolls from Atlas Scouts revealing buried Dungeon Vaults, Shipwrecks, or Tectonite Faults on `[M]` Map!
24. **[F0994] NPC Apprentice & Follower Training** — Assign idle villagers as Apprentice Miners, Farmers, or Chemists who gradually level up speed and output quality over weeks!
25. **[F0995] Automated Trade Ship Harbor Dockings** — Building a coastal Pier + Lighthouse invites ocean Merchant Steamers to anchor periodically offering deep-sea blueprints and tropical spice shipments!
26. **[F0996] Airship Sky-Port Commerce Dock** — Erecting a high Sky-Mooring Mast attracts wandering Sky-Merchants trading Aluminum, Glider Upgrades, and Cloud-Water Condensers!
27. **[F0997] Town Tax Revenue vs Welfare Policy Toggle** — Mayors/builders choose between **Low Tax / High Happiness Growth** (faster NPC immigration) or **Industrial Levy** (steady Emerald treasury stipends).
28. **[F0998] Bandit Outlaw Camps & Hostile Mercenary Forts** — Occasional rival frontier scavenger stockades spawning across badlands that can either be raided for stolen crates or bribed/parleyed for safe passage!
29. **[F0999] Prisoner Rescue Encounters in Ruins** — Free trapped Frontier Engineers locked inside Bandit cages or collapsed mineshafts to recruit top-tier Specialists straight into your town!
30. **[F1000] Village Noticeboard Lost-Pet & Rescue Sidequests** — Procedurally generated charming town tasks (*"Find Pippin's escaped Golden Chicken near East Forest"*).
31. **[F1001] Town Doctor Clinic & Status Recovery Services** — Instant cure for Poison, Heatstroke, Frostbite, or Trauma Debuffs for a few Emeralds when rushing back wounded from expeditions.
32. **[F1002] Faction Rivalries & Trade Embargo Events** — Choosing sides in regional border disputes temporarily shifts trade discounts while unlocking distinct exclusive faction banners and armor trims!
33. **[F1003] Cooperative Base Construction Blueprint Contracts** — Lay down a Blueprint Hologram and supply a town Construction Chest; NPC Carpenters physically walk over and build cottages brick-by-brick alongside you!
34. **[F1004] Dynamic Town Streetlight & Night Curfew Patrols** — Town Watchmen carry glowing lanterns on night rounds, lighting unlit street lamps and driving lurking zombies clear of homes.
35. **[F1005] Annual / Seasonal Village Harvest & Engineering Fairs** — Festival days decorating town squares with colorful pennants, hosting Crop Weight Contests, Archery Targets, and discounted Mystery Crates!
36. **[F1006] NPC Relationship Affinity & Best-Friend Perks** — Chatting, completing favors, and gifting favorite cooked dishes raises individual NPC Affinity, unlocking secret workshops and unique family heirloom tools!
37. **[F1007] Town Water & Sanitation Infrastructure Bonus** — Connecting Town Wells, Baths, and Filtered Cisterns boosts citizen health and prevents seasonal sickness outbreaks.
38. **[F1008] Traveling Tinker & Gear Appraisal Wagon** — Rare road peddler repairing shattered Diamond/Tectonite items cheaply or swapping random capacitor socket modules.
39. **[F1009] Frontier Newspaper & Town Chronicle Board** — Weekly printed parchment chronicle inside Tavern walls humorously recapping boss kills, largest crops, storm highs, and player death counts!
40. **[F1010] Automated Quarry Contract Fulfillment Exports** — Link town freight rail sidings directly to Trade Depots so automated factory steel/coal surplus sells automatically for Emeralds!
41. **[F1011] Guard Barracks & Training Dummy Drills** — Armed guards visibly spar against placed Wooden Training Dummies during midday downtime, gradually leveling combat HP and shield poise!
42. **[F1012] Exotic Zoologist Sanctuary Requests** — Traveling naturalist paying generous Tectonite Gems for photographic Codex captures or safely relocated rare biome wildlife!
43. **[F1013] Underground Dwarven-Style? No—Deep-Shaft Miner Enclave!** — Subterranean pressurized steel settlement built deep in Granite Caverns (`Y ~ 200`) lit by halogen floods and powered by geothermal steam!
44. **[F1014] NPC Emergency First-Aid Assist** — Friendly nearby Town Guards or Medics rush bandages to injured players fighting on town borders!
45. **[F1015] Frontier Railway Charter Subsidies** — Connecting two distant generated Villages with continuous Steel Rail unlocks permanent passenger ticket Emerald royalties!
46. **[F1016] Village Library & Blueprint Research Desk** — Investing mined Coal, Silicon, and Paper into Town Libraries accelerates passive Blueprint unlocking for complex machinery!
47. **[F1017] Auction House & Rare Relic Bidding (Single & MP)** — Weekly NPC-hosted auction featuring unusual modded gear, cosmetic banners, and rare Biome Saplings.
48. **[F1018] Town Fire Brigade & Bucket Line AI** — Villagers rush cleanly with water buckets to douse accidental lightning/lava fires before timber cottages burn!
49. **[F1019] Bounty Hunter Escort Missions** — Protect valuable Traveling Caravan wagons across treacherous Red Mesa ambush zones to earn massive Emerald payouts!
50. **[F1020] Customs & Smuggling Inspection Checkpoints** — Guarded gates at Major Guild Fortresses scanning cargo wagons cleanly for volatile explosives before granting entry.
51. **[F1021] Town Musician & Jukebox Street Performances** — Village bards gather around placed Jukeboxes (`js/jukebox.js`), boosting nearby villager morale and throwing musical note particles!
52. **[F1022] Specialist Geological Assay Consultant** — Pay the Town Geologist to analyze any ore core sample (`F0253`), plotting precise deep vein heatmaps onto your map!
53. **[F1023] Frontier Postal Pigeon Express Between Towns** — Send small item parcels between remote NPC settlements seamlessly via trained Dovecote couriers.
54. **[F1024] Village Bell Emergency Evacuation AI** — Ringing the Town Watchtower Bell orders civilians immediately indoors into reinforced storm/siege basements while Guards man parapets!
55. **[F1025] Cultural Biome Architecture Styles for Player Towns** — Unlockable architectural house templates (`Timber Oak`, `Sakura Pagoda`, `Adobe Mesa`, `Nordic Pine`, `Industrial Steel`) for NPC builders!
56. **[F1026] Black-Market Salvage Scavenger (Non-Mystical)** — Shady desert trench tinker trading recovered ruined vault scrap, EMP parts, and risky unstable dynamite for scrap brass.
57. **[F1027] Town Power Grid Connection Contracts** — Supply clean excess electricity from your industrial Steam/Geothermal plant to nearby NPC Villages for steady municipal Emerald payouts!
58. **[F1028] Memorial Statues & Town Founder Plaques** — Carve stone/bronze hero statues commemorating felled Bosses; townsfolk gather around admiring them with unique dialogue lines.
59. **[F1029] Traveling Circus & Acrobatic Target Carnival** — Occasional Plains visit offering balloon-popping crossbow ranges and greased-pig races for playful minigame trophies!
60. **[F1030] NPC Pet Adoption & Stray Rescue Center** — Adopt rescued foxes, cats, and hounds with randomized coat patterns directly from Town Animal Wardens!
61. **[F1031] Guild Charter & Custom Town Crest Banner** — Design a pixel town flag (`16x16` editor!) hoisted atop watchtowers, cargo trains, airship masts, and multiplayer territory markers!
62. **[F1032] Dynamic Caravan Route Paving Recognition** — Widening and lighting dirt paths between settlements spawns twice as many friendly merchant caravans and cuts bandit ambushes by 70%!
63. **[F1033] Disaster Relief Supply Crates** — Rebuilding NPC village roofs damaged by storms or sieges grants double Faction Standing and heartfelt gratitude gifts!
64. **[F1034] Frontier Surveyor Field Manual Logs (`1–25`)** — Collectible numbered geological journal pages tucked into ruined camps explaining the natural history of Tectonite and the Frontier!
65. **[F1035] NPC Chef Tasting & Custom Dish Naming** — Presenting an unbeaten gourmet recipe combo lets you name your signature dish on the local Inn Menu!
66. **[F1036] Deep-Sea Salvage Syndicate Bounties** — Timed recovery contracts sending submersible divers down to retrieve black-box flight/voyage recorders from sunken hulls.
67. **[F1037] Town Granary & Famine Buffer Mechanic** — Stocked town granaries keep livestock healthy and guards fed smoothly through brutal multi-day blizzards!
68. **[F1038] Diplomatic Safe-Passage Treaties with Raider Clans** — Complete tough duel/tribute challenges to turn hostile Outlaw Stockades into grudging mercenary allies!
69. **[F1039] Interactive NPC Chess/Checkers Tavern Table** — Sit down beside Innkeepers or co-op friends inside Inns for quick clickable tabletop strategy minigames!
70. **[F1040] Town Observatory & Weather Telemetry Sharing** — Building an optical brass Telescope dome atop your village extends storm forecast windows from 4 minutes to 3 full days!
71. **[F1041] Cooperative Raid Boss Contract Lobby** — Accept high-difficulty Faction Raid Summons calling NPC Heavy Riflemen squads to fight beside players against Tier-II Bosses!
72. **[F1042] Regional Resource Scarcity & Boom Cycles** — Seasonal news shifts (e.g., *"Volcanic Glass Boom"*, *"Timber Shortage"*) creating exciting dynamic trading loops across biome towns!
73. **[F1043] Village Schoolhouse & Codex Knowledge Sharing** — Building a furnished library room lets NPCs slowly transcribe undiscovered neighboring biome notes directly into your `[K] Codex`!
74. **[F1044] NPC Equipment Inspection & Gift Slot** — Open an intuitive slot tray for hired Guards or Companions to upgrade their helmets, boots, tools, and healing food!
75. **[F1045] Frontier Census & Population Ledger UI** — Clean overview drawer listing every resident NPC, job, home location (click to ping Compass!), health, and productivity stats.
76. **[F1046] Harbor Fishery Fleet Daily Catch Payouts** — Docked friendly NPC trawlers sail visibly offshore at dawn and return at dusk unloading fresh cod/salmon shares into harbor crates!
77. **[F1047] Town Wall Integrity Blueprint Overlay** — Visual safety perimeter scan showing open fence gaps or dark spawn blindspots where night zombies could slip inside!
78. **[F1048] Specialized Cartography Expedition Escort** — Guide Kael or Surveyor NPCs physically to active Fault Rifts while protecting their tripod scanner for 60 seconds to unlock huge Tectonite caches!
79. **[F1049] Villager Gift Wrapping & Celebration Fireworks** — Craft harmless powder signal fireworks in 16 colors to fire skyward during Festival Nights, cheering nearby villagers!
80. **[F1050] Inter-Town Telegraph Wire Network** — Connect distant Outpost Waypoints with copper telegraph lines for live trade quote updates without walking back and forth!
81. **[F1051] Veteran Explorer Mentorship Perks** — Reaching Top Rank across all 4 Factions grants a permanent `+10%` Craft Yield and `-20%` Store/Trade Emerald cost badge!
82. **[F1052] Custom Quest Authoring Signposts (Creative/MP)** — Server admins design custom multi-step fetch/kill/build quests directly via clean in-game Quest Node modals!
83. **[F1053] Town Orphaned Mob Pacification Sanctuary** — Friendly Village Iron/Tectonite Automaton Protectors (player-built or town-funded) patrol squares tossing hostile mobs clear!
84. **[F1054] Persistent World Economy Ledger History** — Sparkline graph tracking your net Emeralds earned, trades completed, and Faction influence growth across days 1 to 100+.
85. **[F1055] Grand Frontier Mayor & Diplomatic Achievement Track** — Founding a Tier-5 Prosperous City with 20+ specialized residents unlocks the *Architect of the Atlas Frontier* prestige frame!

---
## Domain 11: Building, Chiseling, Blueprints, Furniture & Creative Tooling (`F1056` – `F1140` | 85 Features)

1. **[F1056] Precision Stonemason Chisel Hammer (`Sub-Tile Variants`)** — Strike any solid block (`Stone`, `Planks`, `Brick`, `Terracotta`, `Basalt`) with a Chisel to cycle cleanly between `Full Block`, `Top/Bottom Half-Slab`, `4-Corner Beveled Slope`, `Thin Pillar`, `Archway`, and `Quarter Trim`!
2. **[F1057] Auto-Sloping Connected Roof & Terrain Geometry** — Optional toggleable auto-chamfer system smoothing stepped staircase roofs (`WOODEN_STAIRS`, `COBBLESTONE_STAIRS`) and grass hillsides cleanly without tedious manual rotation clicks!
3. **[F1058] Architectural Connected Textures (CTM Rules)** — Adjacent Glass Panes, Framed Steel Plates, Bookshelves, and Timber Beams fuse border outlines seamlessly (`js/rendering/textures.js`) across multi-tile walls!
4. **[F1059] Blueprint Hologram Projector & Schematic Library** — Scan any built structure (`up to 64x64`) into a shareable JSON schematic file and project crisp translucent cyan ghost-block overlays in the world for step-by-step survival building!
5. **[F1060] Automated Construction Swarm / Drone Builder Hook** — Feed materials into a Blueprint Anchor Chest so automated Constructor Drones (or NPC Carpenters) assemble ghost blueprint blocks automatically!
6. **[F1061] Multi-Block Paint Brush & Roller Tool** — Apply 16 industrial & botanical pigments cleanly over placed `Planks`, `Concrete`, `Terracotta`, `Wool`, `Doors`, and `Steel Beams` without mining and replacing!
7. **[F1062] Creative / Builder Plane-Line & Box-Fill Tool (`[Shift+Drag]`)** — Draw straight horizontal/vertical bridges, filled rectangular floors, hollow room shells, and smooth circular stone domes cleanly in seconds!
8. **[F1063] Symmetry Mirror Axis Plane (`X-Mirror`)** — Lock a vertical symmetry guideline across any chosen X coordinate so every placed or chiseled block mirrors identically on the opposite castle tower!
9. **[F1064] Background Build Layer (`bgWorld`) Structural Expansion** — Expand `BACKGROUND_BUILDING_BLOCKS` (`js/core/constants.js`) so nearly all decorative timbers, bricks, glass mullions, pipes, and support beams place cleanly in the `B` background layer!
10. **[F1065] Foreground-Background Layer Swap Tool (`Trowel`)** — Instantly swap a block between `world[x][y]` and `bgWorld[x][y]` without losing placed furniture or breaking roof lines!
11. **[F1066] Scaffolding Quick-Pole & Instant Teardown** — Climbable bamboo/steel construction scaffolding that stacks upward automatically from ground click and collapses cleanly from the bottom upward with 1 hit!
12. **[F1067] 50+ Interactive Functional Furniture Blocks** — Craftable `Oak/Sakura/Steel Tables`, `Cushioned Chairs` (actually sit down to regen stamina!), `Bookshelves` (store real written Lore/Blueprint books!), `Wall Clocks`, `Gramophones`, `Coat Racks`, `Rugs`, `Bathtubs`, `Sinks`, and `Curtains`!
13. **[F1068] Modular Kitchen Cabinets, Counters & Pantries** — Seamless connecting counter tops with built-in 18-slot spice/ingredient drawers and hanging copper pot racks!
14. **[F1069] Glass Display Cases, Armor Mannequins & Weapon Racks** — Mount spare swords, pickaxes, fossils, and full `Tectonite Armor` sets visibly onto wooden/steel hall stands (`1-click Swap Loadout`!).
15. **[F1070] Trapdoors, Hatches & Recessed Floor Grates** — Horizontal hinged oak, jungle, iron, and mesh floor hatches letting light and air pass while barring large mobs!
16. **[F1071] Drawbridges & Counterweight Portcullis Gates** — Multi-tile `4x1` to `8x1` horizontal folding Castle Drawbridges and vertical Iron Portcullises driven smoothly via Crank Winches or Logic Wire!
17. **[F1072] Sliding Glass Patio Doors & Factory Roll-Up Shutters** — Smooth lateral/vertical animated doors (`DOOR` expansion) tailored for modern workshops, greenhouses, and airship hangars!
18. **[F1073] Spiral Iron & Oak Staircase Modules** — Compact `1-block` wide foreground/background visual spiral stairs letting players climb tall Multi-Story Observatory Towers cleanly without ugly ladders!
19. **[F1074] Climbing Rope Ladders & Brass Fire-Poles** — Drop rolled rope ladders from high cliff edges and slide rapidly down vertical brass workshop poles!
20. **[F1075] Custom Wallpaper & Plaster Wainscoting Layer** — Thin interior wall paneling painted over `bgWorld` stone bricks so bunkers boast clean warm interiors while keeping stone exterior thickness!
21. **[F1076] Functional Brick Fireplaces & Smoking Chimneys** — Stone hearths burning wood logs cleanly behind iron grates, radiating cozy room warmth (`+Comfort`), light, and real rising chimney smoke curls out rooftop flues!
22. **[F1077] Stained & Leaded Prism Window Mullions** — Craft 16 vibrant stained-glass mosaic patterns (`PRISM_GLASS`) tinting passing sunlight beams onto stone cathedral floors!
23. **[F1078] Decorative Planter Boxes & Hanging Flower Baskets** — Plant any wildflower, fern, bonsai, or trailing vine directly on windowsills and porch eaves regardless of underlying rock!
24. **[F1079] Custom Pixel Art Painting Canvas (`16x16` / `32x32`)** — Paint your own custom artwork in an embedded mini Aseprite-style editor (matching the Profile Skin Studio!) and hang framed portraits on base walls!
25. **[F1080] Wall-Mounted Blueprint Pinboard & Chalkboard** — Interactive multi-line drafting board pinning clickable crafting checklists and handwritten sketches right inside workshops!
26. **[F1081] Architectural Columns, Capitals & Crown Moldings** — Fluted Limestone, Granite, Sakura, and Steel pillar blocks linking automatically with ornate top/bottom caps!
27. **[F1082] Corrugated Sheet Metal & Industrial Catwalk Grating** — See-through perforated steel walkways allowing archers to shoot straight down through factory floors and drop water cleanly!
28. **[F1083] Shingled Copper Roofs with Natural Patina Aging** — Newly placed bright orange `Copper Shingle` blocks gradually oxidize naturally over 10 rainy days into classic seafoam verdigris green (lockable cleanly with Beeswax!).
29. **[F1084] Weatherproof Canvas Awnings & Market Stalls** — Striped colorful overhanging shop canopies casting soft shade beneath outdoor marketplaces and seaside docks!
30. **[F1085] Functional Grandfather & Cuckoo Clocks** — Tall wooden pendulum clocks ticking audibly inside halls and chiming clearly on every sunrise and dusk transition!
31. **[F1086] Multi-Block Bookcases with Custom Bound Manuals** — Craft blank leather journals, write multi-page building notes, adventure diaries, or co-op rules inside them, and slide them onto shelves!
32. **[F1087] Adjustable Dimmer Chandeliers & Wall Sconces** — Wire lighting fixtures (`Oil`, `Candle`, `Halogen`, `Tectonite Arc`) with brightness sliders (`25% / 50% / 100%`) and subtle warm/cool color temperatures!
33. **[F1088] Waterproof Underwater Glass Observation Domes** — Curved reinforced acrylic/prism glass tunnels resisting abyssal trench pressure for dry scenic ocean-floor dining halls!
34. **[F1089] Sound-Reactive Jukebox Disco & Stage Lighting** — Connect colored halogen spotlights directly to `js/jukebox.js` Web Audio bass/treble bands to pulse stage beams cleanly to your custom MP3 tracks!
35. **[F1090] Acoustic Pipe-Organ & Brass Carillon Bells** — Multi-block buildable musical architectural instruments playable directly with keyboard keys or logic sequencer tapes!
36. **[F1091] Creative Undo/Redo History Stack (`Ctrl+Z / Ctrl+Y`)** — Track last 50 multi-block paint, fill, paste, and chisel actions in Creative/Architect tools for fearless monumental building!
37. **[F1092] Prefab Structure Stamp Palette (`Creative Mode`)** — Curated drop-in stamps (`Cottage`, `Forge Barn`, `Watchtower`, `Rail Viaduct Span`, `Submarine Drydock`) rotate/flip-ready!
38. **[F1093] Block Picker / Eyedropper (`Middle Click`)** — Instantly selects any foreground or background block under the crosshair (`mouse.worldX/Y`) straight from inventory or creative palette!
39. **[F1094] Hidden Secret Pressure-Bookshelf & Rotating Wall Doors** — Camouflaged stone/bookcase doors swinging cleanly open into secret basement vaults when a specific lever or floor plate activates!
40. **[F1095] Wooden Barrel, Rope Coil & Crate Harbor Clutter Pack** — Atmospheric non-blocking micro-props (`Lantern Hooks`, `Anchor Chains`, `Anvil Tongs`, `Herb Bundles`) bringing workshops alive!
41. **[F1096] Iron Cage & Glass Zoo Enclosure Bars** — Thin climbable/non-climbable vertical steel bars framing industrial machinery, elevators, and animal pens crisply!
42. **[F1097] Terracotta & Slate Roof Tiles (`30° / 45° / 60°`)** — Multi-angle sloped shingle tiles ending blocky stair-step rooflines forever!
43. **[F1098] Adjustable Neon/LED Pixel Strip Signage** — Craft glowing multi-color tube signs (`Open`, `Forge`, `Subway`, custom pixel shapes) in electronics workshops!
44. **[F1099] Floor Carpet, Woven Tapestry & Wall Flag Editor** — Stretch woven rugs seamlessly across floors (`1px` thick non-colliding trim!) and hang long vertical guild banners between castle battlements!
45. **[F1100] Outdoor Stone Barbecue Grill & Picnic Benches** — Functional outdoor backyard cooking grates hosting 4 concurrent steaks with cozy warm smoke trails!
46. **[F1101] Water Fountains, Stone Gargoyle Spouts & Koi Basins** — Decorative architectural water blocks shooting graceful parabolic water arcs into garden reflecting pools!
47. **[F1102] Automated Sliding Glass Greenhouse Roof Louvers** — Hinged ceiling vents popping open automatically on sunny summer afternoons and clamping shut during hailstorms!
48. **[F1103] Multi-Block Modular Swimming Pool & Diving Board** — Springy oak diving planks launching characters dynamically into deep tiled pools with big splash particles!
49. **[F1104] Structural Load & Realism Toggle (`Optional Hardcore Architect`)** — Opt-in physics rule requiring timber pillars, stone arches, or steel girders every 8 blocks so towering bridges require real structural engineering!
50. **[F1105] Hanging Rope Bridges Between Mountain Peaks** — Stretch dynamic slightly-sagging plank-and-rope suspension spans across 40-block ravines in one click from pylon to pylon!
51. **[F1106] Heavy Steel Vault Safes with PIN Lock** — Craftable personal/team 27-slot steel safes requiring a 4-digit keypad combination in multiplayer Survival!
52. **[F1107] Decorative Mineral Trophy Pedestals** — Lighted oak-and-brass glass pedestals elevating rare Diamonds, Tectonite Crystals, or Boss Gear smoothly in living museum halls!
53. **[F1108] Workshop Pegboard Tool Racks** — Visually display up to 4 wrenches, hammers, saws, or picks clipped cleanly onto wall pegboards with instant 1-click pickup/swap!
54. **[F1109] Window Box Shutters & Hinged Storm Blinds** — Decorative/functional wooden shutters flanking windows that toggle open by day and slam shut cleanly during storms!
55. **[F1110] Custom Floor Tile Pattern Rotator (`Checkered / Herringbone`)** — Rotate directional ceramic, marble, and parquet wood floor tiles `90°` per click (`[R]` while aiming) for rich geometric floors!
56. **[F1111] Suspended Industrial Chain Hoists & Pulleys** — Hang lanterns, mining cages, smelting crucibles, or flower pots gracefully from variable-length iron chains!
57. **[F1112] Indoor Hammocks & Sleeping Cot Variants** — Portable woven rope hammocks slung quickly between two jungle trees (pass night safely on expeditions without carrying bulky beds!).
58. **[F1113] Modular Spiral Ductwork & Brass Pipe Trim** — Purely decorative industrial ceiling vents, rivets, and junction flanges framing sci-fi/steampunk laboratories cleanly!
59. **[F1114] Reflective Silvered Glass Mirrors** — Functional framed mirrors reflecting a faint crisp flipped preview of the player's equipped cosmetic skin & armor when standing nearby!
60. **[F1115] Interactive Map Table & 3D-Style Terrain Relief Desk** — Large wooden war-room table projecting a live miniature synced version of the explored World Map (`map.js`) right inside base command rooms!
61. **[F1116] Glowing Tectonite Vein Trim Inlays** — Fine cobalt-cyan or amber crystal trim channels inlaid along basalt/steel lab floors pulsing rhythmically alongside power load!
62. **[F1117] Architectural Ruler & Grid Overlay (`[G] Build Grid`)** — Faint toggleable 1-block and `8x8` / `32x32` chunk boundary grid lines overlaid on canvas while holding a Hammer or Blueprint!
63. **[F1118] Block Replacement Wand / Structural Swapper** — Swap every `Cobblestone` block along a clicked connected wall directly for `Stone Bricks` or `Basalt Bricks` using inventory stacks automatically!
64. **[F1119] Multi-Color Confetti & Celebration Banner Cannons** — Wire confetti cannons to base victory switches when friends finish monumental builds or return safely from Boss Raids!
65. **[F1120] Observatory Rotating Brass Telescope** — Place on towers and interact (`[E]`) to sweep high-zoom atmospheric sky views and track falling meteor trajectories!
66. **[F1121] Stepped Stone Retaining Walls & Garden Curbs** — Low half-height curb borders keeping gravel paths crisp beside lush flowerbeds without blocking smooth walking steps!
67. **[F1122] Wall-Mounted Trophy Fish & Specimen Plaques** — Mount record-weight caught Giant Catfish, Abyssal Anglers, or rare Horns on carved oak wall plaques showing capture weight & date!
68. **[F1123] Outdoor Cedar Sauna & Steam Bathhouse** — Pour water buckets over heated volcanic caldera stones inside enclosed pine rooms for soothing steam clouds and rapid health regeneration!
69. **[F1124] Wooden Barrel & Glass Bottle Wine/Cider Cellar Racks** — Stackable arched timber wine racks displaying bottle counts cleanly inside cool underground cellars!
70. **[F1125] Retractable Ladder Shafts & Loft Attic Hatches** — Hinged ceiling hatch dropping a folding wooden ladder down into hallways on click and tucking flush away when closed!
71. **[F1126] Multi-Block Industrial Arch Hangar Doors** — Monumental `10-block` wide folding steel doors parting smoothly from center to let massive Airships glide indoors!
72. **[F1127] Decorative Neon & Brass Directional Arrow Signs** — Crisp wall pointer signs (`Mine v`, `Dock ->`, `Forge <-`) guiding co-op newcomers through sprawling labyrinthine mega-bases!
73. **[F1128] Custom Block Texture Pack & Palette Override Loader** — Drop clean `16x16` PNG tilesheets into Settings to override default textures (`js/rendering/textures.js`) safely per world or globally!
74. **[F1129] Ambient Acoustic Room Size Echo Tagging** — Massive vaulted cathedrals and concrete bunkers subtly alter footstep & pickaxe audio reverb compared to cozy carpeted timber cottages!
75. **[F1130] Portable Architect's Chalk Guideline** — Mark non-solid erasable glowing construction grid lines in thin air (`AIR` overlay) to sketch massive cathedral arches before placing a single stone!
76. **[F1131] Multi-Tier Flagpoles with Physics Wind Ripples** — Tall painted masts fluttering custom Guild Crest flags (`F1031`) dynamically according to live wind velocity!
77. **[F1132] Reinforced Glass Floor Grates & Skylight Bridges** — Walk safely above glowing subterranean magma lakes or deep ocean coral reefs on transparent armor-glass walkways!
78. **[F1133] Sliding Bookshelf Ladder Track** — Classic brass rail along tall 6-block library walls letting scholars zip smoothly horizontally across high shelves!
79. **[F1134] Builder's Utility Belt (9-Block Quick Palette)** — Rotating wrist tray storing 9 decorative masonry blocks swapped via scroll-wheel without filling primary survival slots!
80. **[F1135] Automated Lawn Mower & Moss Trimmer Cart** — Small clockwork garden trimmer keeping decorative grass courtyards neatly manicured while harvesting stray dandelions!
81. **[F1136] Blueprint Community Export / QR-Shortcode String** — Serialize compact schematics as copy-pasteable Base64 `W2D-BP:...` strings shareable in multiplayer chat or Discord!
82. **[F1137] Warm Indoor Candle & Oil-Lamp Mood Lighting** — Place miniature tabletop beeswax candles (`1/4` block size) or brass desk lamps for delicate cozy interior ambience!
83. **[F1138] Creative Flight & No-Clip Ghost Building Speed Slider** — Smooth flight inertia + adjustable movement speed (`1x` to `8x`) and instant block-reach extension (`REACH = 20`) in Sandbox mode!
84. **[F1139] World Edit Terrain Sculpting Brushes (`Creative`)** — Smooth, Erode, Flatten, Raise, and Biome-Paint circular brushes (`Radius 1–16`) for rapid custom map creation!
85. **[F1140] Master Architect Showcase & Comfort Rating Award** — Constructing a multi-room high-comfort base with connected furniture, lighting, and schematics unlocks the *Grand Atlas Architect* title!

---

## Domain 12: Multiplayer Modes, Co-op Raids, Modding SDK & Scripting API (`F1141` – `F1225` | 85 Features)

### A. Multiplayer Modes, Co-op Gameplay & Social Infrastructure
1. **[F1141] Six Distinct Playable Multiplayer Modes** — Replace all stub placeholders with complete rulesets selectable in the Multiplayer Create Room modal (`network.js` / `ui.js`):
   - **Survival Co-op**: Shared world progression, team beacons, boss scaling.
   - **Resource Rush (15m / 30m)**: Timed ore/tech race scoring points by refined Titanium, Tectonite, and Emeralds!
   - **Hardcore Expedition**: Limited shared team lives (`3 Lives Total`), intense night storms, and deep-fault race to slay the Tectonic Automaton!
   - **Frontier Siege Defense**: Cooperative tower-defense waves escalating nightly against fortified player walls with Turret economy!
   - **Sky-Island Race**: Spawn on shattered floating basalt archipelagos; build bridges, gliders, and airships across checkpoints!
   - **Creative Architect Sandbox**: Shared blueprints, Undo/Redo, world brushes, zero grief locks, and schematic showcases!
2. **[F1142] Chunk Claiming & Anti-Grief Permission Matrix** — Claim personal or Guild territory chunks (`32-block` columns) configuring granular permissions (`Break`, `Build`, `Open Chests`, `Flip Switches`, `Harm Pets`) per friend!
3. **[F1143] Party & Guild Squad HUD Overlay** — Live left-edge teammate cards showing party avatars, HP/Armor bars, current Biome, and 1-click "Ping Location" buttons!
4. **[F1144] Secure Item & Emerald Escrow Trade Window** — Direct two-player locked trading drawer requiring both players to inspect items/Emeralds and press "Confirm Lock" simultaneously before transfer!
5. **[F1145] Player-to-Player Revive & Downed Bleedout State** — Optional Co-op rule putting fatally wounded allies into a 30-second crawling downed state where teammates rush over to revive (`[E]` hold 3s) instead of instant corpse loss!
6. **[F1146] Shared Co-op Waypoint & Map Ping Synchronization** — Broadcast placed Squad Waypoints and live map drawings across party members (`js/network.js`) for coordinated multi-shaft expeditions!
7. **[F1147] Co-op Sleep Consensus Vote Bar** — Smooth sleek HUD bar (`"2/4 Players Resting in Beds"`) advancing morning smoothly once majority or configurable threshold sleeps!
8. **[F1148] Boss Encounter Dynamic Multiplayer Scaling** — Scales Boss armor HP cleanly (`+45%` per extra nearby player) and drops instanced personal loot bags so nobody fights over rare boss blueprints!
9. **[F1149] Proximity Spatial Voice / Push-to-Talk WebRTC Audio** — Optional WebRTC peer audio channel attenuating teammate volume naturally by distance and cave occlusion walls!
10. **[F1150] Dedicated Headless Node.js Server Binary (`server/`)** — Lightweight pure-JS headless simulation server (`60Hz` tick loop without Canvas DOM) allowing persistent 24/7 multiplayer worlds beyond browser tab lifetimes!
11. **[F1151] Role-Based Server Admin & Moderation Panel** — Host dashboard for Kick/Ban (`Webcraft Tag`), Spectator Mode, Rollback Grief Chunks (`10m` audit log!), Whitelist, and Time/Weather overrides!
12. **[F1152] Multi-Player Shared Container Conflict Locking** — Optimistic slot locking & live merge updates when two players rearrange the same Double Chest simultaneously—zero duping or overwritten stacks!
13. **[F1153] Guild Treasury & Shared Blueprint Vault** — Server-persistent shared guild chest tabs and communal Blueprint library accessible by all ranked clan builders!
14. **[F1154] Spectator Camera & Post-Death Ally Follow** — Dead players in Hardcore/Expedition modes smoothly toggle through live teammate cameras (`[A/D]` cycle) cheering or guiding them!
15. **[F1155] Server PvP Arena Zones & Safe-Haven Sanctuary Flags** — Define optional PvP Duel Rings inside otherwise peaceful Co-op servers with wagered Emeralds and scoreboards!
16. **[F1156] Seamless Hot-Join Progressive Chunk Streaming** — Upgrade `MP_CHUNK_SIZE = 32` streaming (`network.js`) so joining clients spawn and play near Spawn within `400ms` while distant edge chunks stream asynchronously in background!
17. **[F1157] WebRTC Relay TURN Fallback Diagnostics** — Clear network diagnostics badge (`Direct P2P 18ms` vs `NAT Relay 64ms`) helping friends troubleshoot strict router NATs instantly!
18. **[F1158] Player Inspection Card & Loadout Spy** — Right-clicking or pressing `[I]` on a teammate shows their Discord-style Cosmetic Card, Equipped Gear, Active Set Bonuses, and Career Stats!
19. **[F1159] Co-op Shared Jukebox Synchronization** — Playing a vinyl record or uploaded MP3 track in a Jukebox syncs exact track timestamps cleanly to everyone standing within 24 tiles!
20. **[F1160] In-World Emotes & Speech Bubbles** — Quick hotkey wheel sending crisp floating animated pixel emotes (`Thumbs Up`, `Pickaxe`, `Warning`, `Celebrate`, `Wave`) above player heads!
21. **[F1161] Server Replay & Time-Lapse Recorder** — Lightweight delta event recorder saving world construction changes so servers can render 60-second time-lapse videos of cities rising from day 1 to day 100!
22. **[F1162] Anti-Cheat Authoritative Server Validation** — Server sanity-checks player movement speed, mining rate vs `HARDNESS`, inventory item origin hashes, and reach radius (`<= REACH + 0.5`)!
23. **[F1163] Cross-Lobby Friend Whisper & Party Invites** — Receive floating toast invitations across Singleplayer worlds (`"Join @alex in Volcanic Rush?"`) with 1-click hot-swap!
24. **[F1164] Server Custom MOTD & Automated Rules Welcome Modal** — Rich markdown/pixel welcome board greeting joining players with server rules, active mods list, and starter town Waypoint!
25. **[F1165] Drop-In Automated Load-Balanced Bot Helpers (Solo Co-op)** — Optional offline companion bots (`Miner Bot`, `Guard Bot`, `Farmer Bot`) letting solo players test Co-op modes cleanly!

### B. Official Modding SDK, Data-Driven Registry & Safe Scripting API
26. **[F1166] Declarative JSON Content Registry (`js/modding/registry.js`)** — Replace hardcoded switch-cases across `constants.js`, `recipes.js`, and `textures.js` with unified data-driven `BlockDef`, `ItemDef`, `BiomeDef`, and `EntityDef` registries!
27. **[F1167] Zero-Code `.wcmod` Zip Bundle Loader** — Drop a folder or `.zip` mod bundle into the in-game **Mod Manager UI** (`#mods-modal`) containing `manifest.json`, `blocks/*.json`, `recipes/*.json`, and `assets/*.png`!
28. **[F1168] Namespaced String ID Mapping (`modid:block_name`)** — Automatically assign deterministic runtime numeric IDs (`1000+`) mapped via per-world saved ID LUT (`paletteMap`) so adding or reordering mods NEVER corrupts existing worlds!
29. **[F1169] Live Mod Conflict & Dependency Resolver** — Checks `semver` compatibility, missing dependencies, and recipe ID overrides cleanly on startup before loading saves!
30. **[F1170] Multiplayer Auto-Sync Mod Pack Handshake** — Joining a modded multiplayer server automatically verifies hashes and safely offers 1-click download/caching of server JSON content packs (with strict security gating)!
31. **[F1171] Sandboxed WebWorker / Realm Script Runtime** — Isolate custom mod JS scripts inside restricted WebWorker or frozen capability membranes preventing access to `localStorage`, `Firebase Auth tokens`, DOM cookies, or arbitrary `fetch`!
32. **[F1172] Official Webcraft2D Event Hook Bus (`wc.events`)** — Clean async/sync subscription hooks: `onWorldInit`, `onChunkGenerate`, `onBlockPlace`, `onBlockBreak`, `onEntitySpawn`, `onEntityDamage`, `onCraft`, `onWeatherChange`, `onTick`!
33. **[F1173] Custom Block & Machine Behavior API** — Register custom `onInteract(ctx)`, `onNeighborUpdate(ctx)`, `onTick(ctx)`, and custom `drawOverlay(ctx)` callbacks for mod-authored machines!
34. **[F1174] Custom Procedural Texture & Animation Generator Hook** — Mods supply either `16x16` PNG sprite sheets or compact pixel-palette matrices auto-packed straight into the WebGL2 Texture Atlas!
35. **[F1175] Custom Biome & Worldgen Pass Injection** — Register new Biome definitions (`noiseRanges`, `surfaceBlock`, `subBlock`, `treeBuilder`, `caveDensity`, `mobTable`) seamlessly integrated into `worldgen.js`!
36. **[F1176] Custom UI Panel & HUD Widget Builder API** — Safe declarative virtual DOM/JSON schema allowing mods to render clean pixel-beveled Settings drawers, custom machine GUIs, and HUD status bars without raw XSS risks!
37. **[F1177] Mod-Defined Slash Commands & Keybinds** — Register custom `/command` handlers in chat (`network.js`) and keybinds auto-appearing inside Settings -> Controls!
38. **[F1178] Custom Audio & Web-Audio Synth Preset API** — Register `.ogg`/`.mp3` sound effects or lightweight oscillator patches cleanly into `js/jukebox.js` SFX channels!
39. **[F1179] Built-In Visual Recipe & Block Creator Studio** — Beginner-friendly in-game GUI letting kids and creators draw a `16x16` pixel block, pick Hardness/Tool Tier/Recipe, and export a playable `.wcmod` immediately!
40. **[F1180] World-Specific Mod Profile Isolation** — Bind active mod lists cleanly per World save so switching from a Heavy Automation Modpack world back to Pure Vanilla survival happens seamlessly in 1 click!
41. **[F1181] Mod Performance Budget Watchdog (`CPU Profiler`)** — Measures exact `ms/tick` consumed by each loaded mod's `onTick` / `onBlockBreak` hooks inside `[F3]` Telemetry, warning users immediately if a buggy mod stalls FPS!
42. **[F1182] Live Hot-Reload for Mod Assets & Recipes** — Developer shortcut (`[Ctrl+Shift+R]` in Sandbox) reloading modified JSON recipes, palettes, and textures live without restarting the world!
43. **[F1183] Custom Entity & AI Behavior Tree DSL** — JSON behavior components (`Wander`, `FleeLight`, `LeapTarget`, `ShootProjectile`, `BurrowSand`, `FollowHeldItem`) allowing modders to assemble rich mobs with zero boilerplate!
44. **[F1184] Custom Loot Table & Weighted Drop Pool Overrides** — JSON loot modifiers letting server admins rebalance Dungeon chests, Boss drops, Ore fortune, and Fishing yields cleanly without touching JS source!
45. **[F1185] Automated Mod Safety Static Linter** — Scans uploaded `.wcmod` bundles on import for infinite loops, disallowed globals, oversize images, or unnamespaced IDs before enabling!
46. **[F1186] Custom Particle Emitter Definition Schema** — Define custom burst velocities, gravity scale, fade curves, and color gradients declaratively via JSON for modded tools and machines!
47. **[F1187] Custom Cosmetic & Store Theme Mod Extension (Local)** — Allow players to build local community skin packs, avatar frames, and UI accent themes using standard catalog hooks (`cosmeticscatalog.js`)!
48. **[F1188] Integrated Scripting REPL & State Inspector (`devconsole.js`)** — Toggleable sandboxed `wc.*` interactive evaluator in Dev Console for rapid mod prototyping (`wc.world.setBlock(x, y, 'tectonite_ore')`).
49. **[F1189] Built-In TypeScript `.d.ts` API Stubs & Doc Generator** — Ship complete `docs/sdk/webcraft2d-sdk.d.ts` and live Markdown reference generated directly from engine registries so VS Code/IDE autocomplete works out-of-the-box!
50. **[F1190] Custom Achievement & Codex Page Registration API** — Mods seamlessly append their own Encyclopedia tabs, Quest chains, and Achievement badges into `[K] Codex` and `[Q] Bounties`!
51. **[F1191] Modded Chunk Extra-Data Persistence (`NBT-Like Binary`)** — Clean compact `msgpack`/binary per-tile custom payload storage inside chunks (`chunk.tileEntities`) surviving saves and server restarts seamlessly!
52. **[F1192] Server Modpack Export & 1-Click Share Manifest** — Export an entire server's curated mod list + config tweaks + world seed into a compact single `.wcpack.json` manifest!
53. **[F1193] Custom Gamepad Haptic & Input Action Mapping** — Let mods register custom analog triggers or haptic vibration bursts (`GamepadManager`) on custom weapon/vehicle events!
54. **[F1194] Deterministic Simulation Replay Seed Verification** — Record input stream hashes for competitive Speedruns (`Boss Rush`, `Resource Rush`) verifying fair un-tampered runs!
55. **[F1195] Multi-World Portal Linker (`Server Hub Mode`)** — Connect separate survival, creative, and dungeon-instance Webcraft servers smoothly via Frontier Transit Portals (`Transit Terminal`)!
56. **[F1196] Team Leaderboards & Seasonal ELO Rankings** — Track competitive wins in `Resource Rush` and `Frontier Siege` modes with seasonal profile badge trophies!
57. **[F1197] Automated Crash Recovery & Graceful Error Boundary** — Wrap modded tick/draw calls in error isolators so a broken third-party mod disables safely with a clear toast instead of white-screening the game!
58. **[F1198] Community Blueprint & Mod Showcase Browser Hook** — Pluggable JSON feed viewer inside Main Menu displaying curated verified community builds, seeds, and mods!
59. **[F1199] Custom Fluid Type Registration (`Acid / Oil / Liquid Cryo`)** — Mods define new fluid viscosities, flow caps (`WATER_FLOW_MAX`), tint palettes, and block-contact reactions (`Oil + Fire = Burn`)!
60. **[F1200] Automated Unit & Integration Test Runner for Modders** — CLI/browser test runner (`npm test`) booting headless engine worlds to assert mod recipes craft cleanly and zero block IDs collide!
61. **[F1201] Server Ban-Appeal & Audit Inspector (`JSON Logs`)** — Structured timestamped log of block breaks inside claimed zones, chest withdrawals, and player connects for clean server governance!
62. **[F1202] Custom Weather Event Registration API** — Mods define atmospheric tints, wind multipliers, custom precipitation particles, and sky overlays (`atmosphere.js`) cleanly!
63. **[F1203] Player Ghost/Spectator Cinematic Path Tool** — Keyframe spline camera path editor for multiplayer content creators filming sweeping base tours at buttery 60 FPS!
64. **[F1204] Dynamic Difficulty Scaling Presets per Player** — Co-op accessibility mode allowing casual friends on Easy mitigation alongside veterans taking Hard damage inside the same shared world!
65. **[F1205] Cross-Platform Electron Desktop LAN Discovery (`mDNS`)** — Auto-detect local Wi-Fi / LAN Webcraft2D Electron & Browser sessions instantaneously in Multiplayer Lobby with zero room codes!
66. **[F1206] Bandwidth Throttle & Low-Data Mode (`MP Sync`)** — Mobile/tethered multiplayer mode cutting entity update frequencies cleanly (`20Hz -> 10Hz`) with smooth client-side cubic interpolation!
67. **[F1207] Shared Waypoint Teleport Permissions Toggle** — Server host flag allowing or disabling instant Waypoint fast-travel vs physical rail/vehicle travel only!
68. **[F1208] Player-Hosted Bounty Posting (`MP Marketplace`)** — Players post custom Emerald bounties on Town Noticeboards (*"Pay 25 Emeralds for 64 Tungsten Ore"*) fulfilled asynchronously by friends!
69. **[F1209] Mod Config Auto-Generated Settings UI** — Mods declare a simple JSON schema of sliders/toggles (`rateMultiplier`, `enableHardMobs`) automatically rendered cleanly inside Settings!
70. **[F1210] Server Idle Hibernation & Instant Wake** — Dedicated headless servers pause physics/fluid ticks automatically when 0 players are connected, waking cleanly in `< 5ms` on join!
71. **[F1211] Cooperative Mega-Project Shared Progress Bar** — Server-wide monument/railroad goals displaying collective guild contributions on a town billboard!
72. **[F1212] Custom Status Effect Registration API** — Mods register custom timed buffs/debuffs (`speedMult`, `defenseDelta`, `damagePerTick`, `hudIconSvg`) integrating straight into `#hud-buff-bar`!
73. **[F1213] Live Network Packet Inspector Graph (`F3+N`)** — Real-time bandwidth telemetry showing `KB/s Up/Down`, packet types, compression ratio, and WebRTC RTT jitter!
74. **[F1214] Modded Recipe Conflicts Resolver ("Choose Output" Toggle)** — When two mods share identical crafting ingredients, show clean arrows inside Crafting Table to select intended item!
75. **[F1215] Automated World Backup to Cloud / Google Drive Hook** — Optional scheduled encrypted `.w2d.gz` export backup trigger keeping long-term multiplayer worlds safe!
76. **[F1216] Multi-Language `i18n` Localization String Dictionary** — Extract all UI labels, Codex pages, and `ID_NAMES` into clean `locales/*.json` files so community translators can localize Webcraft2D globally!
77. **[F1217] Right-to-Left & Wide-Font Fallback CSS Pipeline** — Ensure `css/input.css` handles localized CJK, Cyrillic, and accented Latin text cleanly without clipping crisp `VT323` buttons!
78. **[F1218] Server Whitelist / Password Hash Upgrade (`Argon2/PBKDF2`)** — Harden room password hashing in `js/network.js` with salted WebCrypto PBKDF2 digests!
79. **[F1219] Co-op Shared Research / Tech-Tree Sync Mode** — Optional progression toggle where unlocking a Tectonite Blueprint or Codex entry unlocks it simultaneously for the entire co-op squad!
80. **[F1220] In-Game Bug Report & Seed Snapshot Exporter** — One-click debug bundle capturing `F3` telemetry, browser GPU string, seed, player coordinates, and console trace for rapid bug reproduction!
81. **[F1221] Custom World Border & Shrinking Battle Arena Mode** — Configurable storm/tectonic-quake boundary wall enabling thrilling Frontier Battle-Royale or Shrinking Resource Rush tournaments!
82. **[F1222] Cooperative Minecart Convoy Escort Server Mode** — Procedural endless rail line where players craft tracks ahead and defend a moving Locomotive Town from nocturnal ambush waves!
83. **[F1223] Mod Asset Lazy-Streaming & Memory Unloading** — Unload unused mod textures cleanly when switching back to vanilla worlds, preventing browser VRAM bloat!
84. **[F1224] Official SDK Starter Repo & Interactive Sandbox Playground** — Bundled `examples/mods/` reference packs (`example-solar-drill`, `example-biome-desert-oasis`) verified passing on CI!
85. **[F1225] Grand Co-op & Modding Pioneer Trophy Track** — Hosting a 50-day co-op city or authoring & validating a custom `.wcmod` pack unlocks the *Frontier Systems Integrator* badge!

---

## Domain 13: Deep Performance Architecture Bible (`F1226` – `F1315` | 90 Concrete Optimization Specs)

> **Architectural Goal:** Transform Webcraft2D from per-tile immediate-mode `ctx.drawImage()` rendering and nested JS object arrays into a **144 FPS / < 2.5ms Render / Zero-GC** browser engine capable of `5120x768` Colossal worlds, dense automation, RGB flood lighting, and thousands of particles smoothly even on Chromebooks and laptops.

### A. WebGL2 Instanced Tile & Sprite Rendering Pipeline (`renderer.js`)
1. **[F1226] Dual-Backend Render Abstraction (`WebGL2 + Canvas2D Fallback`)** — Wrap `renderer.js` behind a thin `RenderBackend` interface automatically booting **WebGL2** with graceful fallback to optimized Canvas2D chunk caching on headless/legacy contexts.
2. **[F1227] Single-Bind `2048x2048` Master Texture Atlas (`TEXTURE_2D`)** — Pack every `16x16` procedural tile (`textures.js`), animated fluid frame (`waterStillFrames`, `lavaStillFrames`), 10-stage crack mask (`BLOCK_CRACK_STAGES`), entity sprite, and item icon into one GPU texture (`gl.NEAREST`, `CLAMP_TO_EDGE`).
3. **[F1228] 1px Texel-Border Extrusion in Atlas Packing** — Pad every `16x16` sprite in the atlas with a 1-pixel duplicated gutter (`18x18` cell) to guarantee **100% zero subpixel texture bleeding** during camera sub-pixel scroll or smooth zoom!
4. **[F1229] Instanced Static Chunk Meshing (`32x32` Chunks)** — Replace 3,000+ per-frame JS tile loops with 1 `gl.drawArraysInstanced(TRIANGLE_STRIP, 0, 4, instanceCount)` draw call per visible chunk (`4–9` total draw calls per screen!).
5. **[F1230] Compact 16-Byte Per-Tile GPU Instance Attribute Layout** — Pack each non-air foreground/background tile into a flat `Uint32Array`:
   - `Attr0 (uint32)`: `(localY << 16) | localX` + layer bit (`FG/BG`) + variant index
   - `Attr1 (uint32)`: `atlasSpriteIndex` + `aoCornerMask (8 bits)` + `crackStage (4 bits)`
   - `Attr2 (uint32)`: Packed `RGB565` light values or `4x4` corner vertex light interpolation indices!
6. **[F1231] Dirty-Chunk Incremental GPU Buffer Re-Upload** — Maintain `chunkDirtyFlags[chunkIdx]`; only rebuild and `gl.bufferSubData()` a chunk's VBO when a tile, background wall, or neighbor AO bit actually mutates!
7. **[F1232] GPU Hardware-Animated Water & Lava Shader Uniforms** — Pass `u_frameIndex` (`Math.floor(frameCount / 4) % 16`) directly into the Tile Fragment Shader to shift fluid atlas UV offsets across all visible water/lava tiles with **zero CPU per-tile animation work**!
8. **[F1233] GPU Sinusoidal Foliage & Crop Wind Sway Vertex Shader** — Move `ctx.save() / ctx.transform() / ctx.restore()` (`renderer.js:440–459`) completely into the Vertex Shader: apply `sin(u_time * 0.045 + worldX * 0.7) * swayWeight` only on top-edge vertices (`uv.y == 0`) with zero JS matrix allocations!
9. **[F1234] GPU Dynamic Fluid Slope & Waterfall Vertex Shaping** — Encode `hLeft` and `hRight` (`0..15` quantized nibbles) directly in fluid tile instance bytes so connected surface slopes and cascades (`renderer.js:628–736`) render cleanly in one instanced pass without per-tile `ctx.clip()` paths!
10. **[F1235] Single-Pass Dynamic Batch Sprite Renderer for Entities & Drops** — Batch all visible `Player`, `RemotePlayers`, `Mobs`, `Animals`, `ItemDrops`, and `Projectiles` into one dynamic `Float32Array` quad buffer (`gl.DYNAMIC_DRAW`, `64KB` preallocated) sorted by shader pipeline!
11. **[F1236] Hardware MSAA-Free Pixel-Snapped Viewport Matrix** — Compute crisp orthographic projection `mat4` aligned strictly to integer device pixels so pixel art stays razor sharp at any `devicePixelRatio` (`1x`, `2x`, `3x`).
12. **[F1237] OffscreenCanvas Worker Chunk CanvasFallback Cache** — When falling back to pure Canvas2D mode, pre-bake each static `32x32` chunk (`1280x1280` scaled or `512x512` native `16px->40px` upsampled via `imageSmoothingEnabled=false`) into an `OffscreenCanvas` bitmap cache (`1 drawImage` per chunk!).
13. **[F1238] Unified Post-Processing FBO Ping-Pong Chain** — Render World + Entities to a single `HALF_FLOAT` / `RGBA8` Framebuffer Object, then run a combined single-pass composite shader applying `Biome Color Grading`, `Desert Heat Shimmer UV Offset`, `Underwater Refraction`, `Vignette`, and `Bayer Ordered Bloom` at negligible cost!
14. **[F1239] Pre-Baked GPU Starfield & Parallax Mountain VBOs** — Replace `SKY_STARS_BUCKETS` loop and dynamic mountain canvas pathing (`atmosphere.js`) with static GPU vertex buffers translated smoothly by `u_camParallax` uniform!
15. **[F1240] Zero-Allocation String-Free Canvas Color Caching** — Audit remaining Canvas2D overlays (text, minimap frame, custom debug) to eliminate per-frame template string creation like `` `rgba(0, 0, 15, ${alpha})` `` via pre-computed 256-step lookup tables!

### B. Flat TypedArray World Memory & Compression Architecture (`state.js` / `storage.js`)
16. **[F1241] Contiguous Flat TypedArray Chunk Grid (`32x32` = `1,024` Tiles/Chunk)** — Replace jagged 2D JS arrays (`world[x][y]`) in `js/core/state.js` with chunk objects storing:
    - `fg: Uint16Array(1024)` (`65,535` block ID capacity!)
    - `bg: Uint16Array(1024)`
    - `meta: Uint8Array(1024)` (fluid level, crop stage, chisel shape, rotation)
    - `light: Uint16Array(1024)` (4-bit Sky, 4-bit R, 4-bit G, 4-bit B!)
17. **[F1242] Elimination of `Map<string, Fluid>` String Key Churn** — Replace string-keyed `fluids` Map (`"${x}_${y}"` in `fluids.js`) with an `Int32Array` packed integer coordinate index (`(y << 16) | x`) + per-chunk `Uint8Array` fluid bitmask (`hasFluid`), eliminating millions of short-lived string keys per minute!
18. **[F1243] Bit-Packed Coordinate Sets (`Uint32Array` Bitsets)** — Replace `nonCollidableTreeWood`, `fluidWakeQueue`, `saplingBlockedWarnings` string `Set`s (`"${bx}_${by}"`) with dense bitsets or preallocated ring buffers (`Int32Array`)!
19. **[F1244] Cache-Friendly Row/Chunk Memory Layout (`y * 32 + x`)** — Align horizontal scanlines contiguously in RAM so camera row rendering, sky raycasting, and physics AABB queries hit L1 CPU cache with zero pointer-chasing!
20. **[F1245] On-Demand Chunk Allocation & Empty-Air Elision** — Store uniform `ALL_AIR` sky chunks or `ALL_STONE` deep chunks as lightweight singleton flags (`chunk.isUniform = true, uniformId = IDS.AIR`) until the first player modification, cutting RAM usage by **70%+** on `Colossal (5120x768)` worlds!
21. **[F1246] Fast `LZ4` / `CompressionStream` RLE Chunk Serialization (`storage.js`)** — Run-Length Encode (`[count, blockId]`) contiguous chunk `Uint16Array` buffers and pipe through native browser `CompressionStream('gzip')` before writing to `webcraft2d_db`, shrinking world saves by **12x–25x** and eliminating autosave hitches!
22. **[F1247] Incremental Dirty-Only Autosave (`60s` Cassette Save)** — Track `dirtySaveChunks` `Set`; during background autosaves, serialize and write **only chunks modified since the previous save**, dropping save pause spikes from `80ms` down to `< 1.5ms`!
23. **[F1248] Asynchronous IndexedDB Worker Save Writer** — Offload RLE encoding, JSON `chests`/`signs` serialization, and IDB transactions completely to a background **Storage Web Worker** so autosave cassette pops never drop a single gameplay frame!
24. **[F1249] Zero-Copy `Transferable` ArrayBuffer Worldgen Handoff** — Run procedural `generateWorld()` inside a dedicated **Worldgen Web Worker** (`worldgen.worker.js`), transferring finished `ArrayBuffer` chunks directly to the main thread in `< 0.1ms` with zero serialization overhead!
25. **[F1250] Live Streaming Edge-Chunk Generation** — Stream distant biomes lazily in a background worker as the player approaches world borders, letting worlds boot in `< 250ms` instead of blocking on full map loops!

### C. Incremental Flood-Fill RGB Lighting & Sky Raycasting (`lighting.js`)
26. **[F1251] Columnar Sky-Opacity Surface Cache (`heightMapOpacity[x]`)** — Maintain a `Uint16Array(WORLD_WIDTH)` storing the exact highest opaque block `Y` per column (`skyCutoffY`). Update only the single modified column `x` when a block breaks/places, killing the `while (hasDirectSkyAccess)` per-frame `O(H)` column scan in `renderer.js:1298`!
27. **[F1252] Incremental Queue-Based BFS Flood-Fill Lighting** — Preallocate two fixed `Int32Array(16384)` ring queues (`lightAddQueue`, `lightRemoveQueue`) calculating true smooth 16-step cave penumbras and torch light falloff **only when blocks or light sources change**!
28. **[F1253] Sub-Millisecond 12-Bit RGB Colored Light Propagation** — Store `4 bits` per channel (`R:0..15, G:0..15, B:0..15` + `Sky:0..15`) inside `Uint16Array` per tile, enabling gorgeous warm orange torches, cobalt-cyan Tectonite crystals, and green Glow-Moss at **1/4th the work** of dynamic canvas `destination-out` radial stamping!
29. **[F1254] Smooth Corner-Interpolated Vertex Lighting** — Sample the `2x2` surrounding block light values per corner of each tile inside the WebGL2 Shader, yielding silky Minecraft/Terraria-grade smooth shadow gradients across cavern walls with zero blocky stair-stepping!
30. **[F1255] Pre-Computed 8-Neighbor Corner AO Bitmask (`Uint8Array`)** — Cache solid neighbor presence (`N, NE, E, SE, S, SW, W, NW`) on tile mutation directly into chunk metadata, removing `isSolidWorldBlock()` neighbor lookups and 5 separate `ctx.drawImage(cached*AO)` passes per air tile (`renderer.js:365–386`)!
31. **[F1256] Dynamic Entity Held-Light Overlay Injection** — Inject moving lights (Player Torch/Lantern, Muzzle Flashes, Fireball/Flare Projectiles, Glow-Beetle Mounts) dynamically via a uniform array (`u_dynamicLights[32]`) inside the WebGL2 composite shader without dirtying chunk static light buffers!
32. **[F1257] Quarter-Resolution Lightmap Fallback Option (`Canvas2D`)** — On devices lacking WebGL2, set `LIGHT_SCALE = 0.25` (1/16th pixel fill cost!) with nearest/bilinear upscaling instead of full `1.0x` pixel-for-pixel light canvas clearing (`lighting.js:10`)!
33. **[F1258] Emissive Ore & Mob Eye Self-Illumination Mask** — Dedicated 1-bit `emissive` atlas mask channel rendering Gloomstalker eyes, Tectonite seams, and Magma cracks at full crisp brightness independent of surrounding darkness!

### D. Zero-GC Entity, Particle, Fluid & Lifecycle Simulation (`main.js` / `entities` / `fluids.js`)
34. **[F1259] Struct-of-Arrays (SoA) TypedArray Particle Ring Buffer (`4,096+` Capacity)** — Replace `Particle` class objects (`particles.js`) with flat contiguous `Float32Array(4096)` arrays (`x, y, vx, vy, life, maxLife, size`) and `Uint32Array(4096)` (`rgba`, `flags`), rendering up to 4,096 weather/spark particles in **1 instanced WebGL call with 0 bytes allocated**!
35. **[F1260] Object-Pooled `FloatingText`, `ItemDrop` & `Projectile` Managers** — Eliminate `new ItemDrop()`, `new FloatingText()`, and `new SnowballProjectile()` garbage churn during intense combat or quarry blasts via fixed pre-warmed object pools!
36. **[F1261] Uniform Spatial Hash Grid (`8x8` Tile Buckets) for Entities & Drops** — Partition active `entities`, `remotePlayers`, `droppedItems`, and `projectiles` into flat `Int32Array` linked-list buckets every physics tick, turning `O(N^2)` mob-separation, pickup magnet, and arrow hit checks into strict `O(1)` local neighborhood queries!
37. **[F1262] Chunk-Gated Active Fluid Frontier Set (`fluids.js`)** — Simulate only fluid cells explicitly flagged in `activeFluidFrontier` (`Int32Array` queue) within active simulation distance (`playerX ± 120 tiles`), capping per-tick fluid steps (`MAX_FLUID_OPS = 512`) so massive drained oceans never freeze the game thread!
38. **[F1263] Consolidated Single-Pass Visible-Tile + Fluid Scanner** — Merge Pass 1, Pass 2, Pass 3 fluid collection, and Lighting collection loops in `renderer.js` so visible grid boundaries aren't iterated 5 separate times per frame!
39. **[F1264] Time-Sliced Lifecycle Tick Scheduler (`lifecycle.js`)** — Spread `updateTreeLeafDecay`, `updateSaplingGrowth`, `updateCropGrowth`, and `updateNaturalRegrowth` deterministically across staggered buckets (`tick % 16`), guaranteeing bounded `< 0.15ms` lifecycle cost even with 10,000 planted crops!
40. **[F1265] Viewport & Simulation Frustum Culling (`player ± 96 tiles`)** — Pause expensive AI pathfinding, animation timers, and particle emitters on distant offscreen animals/mobs while maintaining coarse migration timers cleanly!
41. **[F1266] Inline Fixed-Scratch AABB Collision Helpers (`physicsentity.js`)** — Eliminate transient `{ x, y, w, h }` bounding-box allocations inside `Player` and `Mob` `moveAndCollide()` hot loops using module-scoped scalar scratch registers!
42. **[F1267] Fast Merged Nearby `ItemDrop` Clustering** — Automatically coalesce matching ground `ItemDrop` stacks within `1.5` tiles (`count <= 64`) on spawn rather than rendering 200 overlapping coal items during vein-mining!
43. **[F1268] Audio Voice Limiter & Spatial Gain Culling (`jukebox.js`)** — Cap simultaneous procedural Web Audio SFX oscillators (`MAX_VOICES = 16`) with per-sound-type `35ms` cooldown gates and distance culling beyond `36 tiles` so quarry dynamite doesn't clip audio threads!
44. **[F1269] Pre-Computed `MINIMAP_COLOR_32` & Dirty-Column Minimap Baker (`map.js`)** — Update `buildFullOffscreenMap()` incrementally **only on modified columns/chunks** (`isChunkMapDirty`), plus run fullscreen map zoom via GPU `drawImage` / WebGL texture instead of regenerating pixel buffers!
45. **[F1270] Offloaded WebWorker Pathfinding (`A* / JPS`)** — Run multi-step Jump-Point Search pathfinding for Raid Mobs, Guard Patrols, and Merchant Caravans on an async Worker thread with `<= 4` budgeted paths resolved per tick!

### E. DOM UI, Asset Loading & Physics Loop Optimization (`ui.js` / `main.js`)
46. **[F1271] Event-Driven Dirty-Flag HUD Updates (Zero Unchanged DOM Churn)** — Never set `element.innerHTML` or `element.innerText` every frame! Cache last-rendered values (`lastHp`, `lastOxygen`, `lastBuffHash`, `lastCompassX`) and mutate DOM nodes **only when values change**!
47. **[F1272] `DocumentFragment` & Pooled Inventory Slot Recycling** — Pre-create the 28 inventory slots, 54 chest slots, and crafting list rows once on init, updating only `.src`, badge count text, and rarity class names instead of tearing down and rebuilding HTML strings!
48. **[F1273] Virtualized Scrolling Lists for 1,000+ Codex & Recipe Entries** — Render only the `~12–20` visible rows inside `[K] Codex`, `[E]` Recipe search, and Cosmetics Wardrobe using fixed-height virtual viewports (`O(1)` DOM size regardless of catalog growth)!
49. **[F1274] Pre-Decoded `ImageBitmap` Sprite Loading (`createImageBitmap`)** — Decode procedural PNGs, custom skins, and texture atlases asynchronously via `createImageBitmap()` off the main thread so zero frame stalls occur on menu open!
50. **[F1275] `ResizeObserver` & Cached Layout Bounds (Zero Layout Thrashing)** — Cache `canvas.width/height`, `getBoundingClientRect()`, and minimap rect once on window resize instead of querying layout properties inside `mousemove` or `drawWorld()` loops!
51. **[F1276] Passive Input Event Listeners & Batched Mouse Projection** — Register `wheel`, `touchmove`, and `pointermove` listeners with `{ passive: true }` where non-prevented, projecting `mouse.worldX/Y` once per animation frame instead of every high-DPI `1000Hz` gaming mouse micro-event!
52. **[F1277] `requestAnimationFrame` Spiral-of-Death Clamp & Frame Pacer** — Clamp `frameDeltaMs <= 50ms` (`max 3` physics substeps per frame) in `js/main.js` and cleanly align `fpsCap` (`30 / 60 / 120 / 144 / Unlimited`) using `performance.now()` drift-corrected accumulator!
53. **[F1278] CSS `contain: layout style paint` & `content-visibility: auto`** — Isolate heavy Store grids, Codex cards, and modal panels (`css/input.css`, `css/store.css`) using CSS layout containment so hover animations in one panel never trigger whole-page browser reflows!
54. **[F1279] Pre-Rendered Static Pixel-Icon Sprite Cache (`pixelicons.js`)** — Memoize rendered SVG strings / offscreen icon canvases keyed by `(iconName, size)` so repetitive hotbar/store renders reuse exact cached DOM/canvas nodes!
55. **[F1280] Idle Tab / Background Window Power Governor** — Hook `document.visibilitychange` to throttle render passes cleanly while keeping lightweight headless audio/save integrity intact when player switches tabs!

### F. Multiplayer Bandwidth & Sync Optimizations (`network.js`)
56. **[F1281] Binary TypedArray WebRTC Packet Encoder (`ArrayBuffer`)** — Replace verbose JSON stringify/parse over WebRTC DataChannels (`js/network.js`) with compact binary `DataView` frames (`PacketType: uint8`, quantized coordinates, `Uint16` block IDs), cutting packet size by **75%–85%**!
57. **[F1282] Quantized Delta-Encoded Entity Snapshots (`20Hz` + LERP)** — Transmit remote player positions (`int16` delta from anchor) and velocity only for moving/changed entities within a player's spatial interest radius (`±160` tiles), saving massive bandwidth on 16-player servers!
58. **[F1283] Chunk Bitmask Delta Compression (`MP_CHUNK_SIZE = 32`)** — Sync world edits using `(chunkIdx, tileBitmask, changedId[])` bursts instead of re-sending full 1,024-tile chunks during rapid TNT mining or quarry runs!
59. **[F1284] Client-Side Predictive Mining & Block Placement** — Predict instant local tile placement/crack start optimistically on client while tagging sequence numbers (`seqId`) so server authoritative rollbacks only occur on true race conflicts!
60. **[F1285] Snapshot Ring Buffer & Adaptive Entity Interpolation (`renderX/Y`)** — Maintain a `100ms` jitter buffer of timestamped entity snapshots for smooth artifact-free cubic interpolation across jittery Wi-Fi links without rubberbanding!
61. **[F1286] Reliable-Ordered vs Unreliable-Unordered Dual WebRTC Channels** — Route block edits, chest trades, and chat over a **Reliable** DataChannel while blasting ephemeral high-frequency player positions and particles over an **Unreliable (`maxRetransmits: 0`)** DataChannel to prevent head-of-line TCP stalls!
62. **[F1287] Batched Multi-Block Sync Coalescing (`16ms` Frame Flush)** — Aggregate Vein-Miner (`12` blocks), Tree Felling (`40` leaves/logs), and Quarry drill ticks inside one single frame before sending 1 combined binary batch packet!
63. **[F1288] Deterministic Seed + Delta Initial Join Handshake** — When joining an explored multiplayer world, send ONLY `(worldSeed, modifiedChunkDeltas)` instead of downloading untouched natural terrain chunks—cutting initial join payloads from `12 MB` down to `< 300 KB`!
64. **[F1289] Server Interest-Management Area Subscription** — Track which chunks each connected client can currently see (`viewChunks ± 2`) and suppress forwarding off-continent mining, fluid, and mob ticks to irrelevant peers!
65. **[F1290] Compressed Skin Palette Indexing (`16x32` Skins)** — Transmit custom `playerSkinData` once on handshake as a `256`-byte palette-indexed buffer (`~0.3 KB`) rather than `512` full hex `#rrggbb` JSON strings!

### G. Automation Simulation, Adaptive Quality Governor & Benchmarking (`telemetry.js` / `tests/`)
66. **[F1291] Sleep-State Automation Chunk Scheduling** — Mark idle conveyor belts (`empty for 10 ticks`), full chests, and unpowered machines as **Asleep**, waking them instantaneously via neighbor interrupt hooks instead of polling empty belts every tick!
67. **[F1292] Power Grid Connected-Component Caching (`powergrid.js`)** — Solve Electrical Networks (`TotalGen / TotalDemand`) as `O(1)` graph islands rebuilt **only when wires, poles, switches, or machines are placed/broken**, eliminating graph traversal every frame!
68. **[F1293] Belt Item Continuous Offset Array (`Distance-Based`)** — Store conveyor items as sorted scalar gap offsets (`uint16 distanceToNext`) instead of tile-by-tile entity collisions, simulating `50,000+` moving conveyor items at locked 60 TPS!
69. **[F1294] Adaptive Dynamic Quality Governor (`Auto-FPS Target`)** — Optional Performance Governor monitoring rolling 60-frame percentile timings; if `frameMs > targetBudget`, smoothly dials down rain particle density, disables `heatShimmer`/`bloomAura` (`fabulousConfig`), or scales `LIGHT_SCALE` without jarring resolution jumps!
70. **[F1295] Pre-Warmed Shader Compilation & Boot Splash Pipeline** — Compile all WebGL2 tile/fluid/particle/post shaders asynchronously using `KHR_parallel_shader_compile` during the Menu intro fade so zero compilation stutter ever hits mid-gameplay!
71. **[F1296] Zero-Copy Offscreen Minimap & Atlas Inspection Mode** — View live GPU Atlas utilization, active chunk boundaries, and sleep-state automation overlays directly inside `[F3]` Developer Telemetry!
72. **[F1297] Rolling Frame-Time Histogram & 1%/0.1% Low Tracker (`telemetry.js`)** — Record exact `updateMs`, `renderMs`, `lightingMs`, `fluidMs`, `workerMs`, and `gcDeltaMB` over a 300-frame ring buffer exposed cleanly via `window.getPerformanceMetrics()`!
73. **[F1298] Automated Memory Leak & Detached-DOM Regression Detector** — Dev/CI stress script cycling `Menu -> Create World -> Open Store (all 8 tabs) -> Open Codex -> Quit -> Repeat 10x` and asserting JS Heap stabilizes within `±5 MB`!
74. **[F1299] Deterministic Headless Engine Microbenchmark Suite (`tests/perf/`)** — Reproducible Node/Playwright CLI benchmarks gating PR merges:
    - `bench_worldgen_2560x512`: `< 180ms` in Worker
    - `bench_light_bfs_100_torches`: `< 0.5ms`
    - `bench_render_3000_tiles_webgl2`: `< 1.2ms` GPU/CPU submit
    - `bench_fluids_1000_active`: `< 0.4ms/tick`
    - `bench_conveyors_10k_items`: `< 0.5ms/tick`
75. **[F1300] GPU Instanced Floating Combat Text & Damage Popups** — Pack digit glyphs (`0-9`, `+`, `-`, `!`, `%`) into the Master Texture Atlas so damage numbers and pickup tags draw via instanced quads instead of slow `ctx.strokeText()` / `ctx.fillText()` every frame!
76. **[F1301] Signed-Distance-Field (SDF) Crisp Pixel Text Scaling** — Optional clean MSDF atlas font pass for zoomed-in in-world Signboards and Player Nametags staying razor-sharp at arbitrary zoom levels!
77. **[F1302] SharedArrayBuffer Optional Lock-Free World View (`COOP/COEP`)** — When served with cross-origin isolation headers (`Cross-Origin-Opener-Policy`), allow Physics, Pathfinding, and Meshing Workers direct lock-free views over chunk light/block slices with atomic dirty flags!
78. **[F1303] Cached Procedural Sky Gradient LUT (`256x1` Texture)** — Replace per-frame `drawDynamicSky()` multi-stop canvas gradient creation (`atmosphere.js`) with a single `256x24` `timeOfDay` lookup strip sampled instantaneously in GPU!
79. **[F1304] Lazy Off-Thread Thumbnail Compression (`worldthumbnails.js`)** — Capture world thumbnails onto tiny `160x90` `OffscreenCanvas` WebP (`quality: 0.85`) asynchronously instead of synchronous main-thread giant PNG `toDataURL()` calls!
80. **[F1305] Deterministic Math Fast-Approx LUTs (`fastSin/fastNoise`)** — Pre-compute 4096-entry `Float32Array` trigonometric/wave tables for visual leaf sway, torch flicker, and fluid surface ripples inside hot loops!
81. **[F1306] Pooled Sub-Allocation Scratch Arrays (`scratch.js`)** — Provide a single zero-GC shared scratch module (`SCRATCH_VEC2`, `SCRATCH_INT32_256`, `SCRATCH_LIGHT_QUEUE`) preventing accidental module-by-module temporary array creation!
82. **[F1307] Texture Compression Support (`ASTC / BC7` Optional Asset Pack)** — Automatically load compressed GPU textures if using high-res HD texture packs while keeping crisp tiny procedural `16x16` RGBA textures default!
83. **[F1308] Instanced Ambient Fireflies & Leaf Drop Emitter** — Migrate `renderer.js:989–1004` (`16` leaves) and `1174–1184` (`14` cave motes) into deterministic GPU vertex shader math driven purely by `u_time + instanceId` (`0` CPU loops!).
84. **[F1309] Smart Entity LOD (`Level of Detail`) Rendering** — At zoomed-out Fullscreen Map or high camera altitude (`Airship` / `Binoculars`), switch distant tiny animals and bushes cleanly into 4px cached color impostor quads!
85. **[F1310] Continuous `IntersectionObserver` Store & Codex Image Lazy-Hydration** — Render complex animated preview canvases inside Store/Codex grids **only while scrolled inside the visible modal viewport** (`css/store.css`), cutting modal open CPU spikes by 90%!
86. **[F1311] Fixed-Capacity `Uint8Array` Keyboard/Input Bitfield** — Replace string key-lookup object probing (`keys['KeyA']`) in `player.js` inner loops with a clean 16-bit `inputMask` integer (`INPUT_LEFT | INPUT_JUMP | INPUT_SNEAK`) updated cleanly on `keydown/keyup` and Gamepad poll!
87. **[F1312] Hardware `CanvasRenderingContext2D` Desynchronized Hint (Fallback Mode)** — Pass `{ alpha: false, desynchronized: true }` where supported on Canvas2D fallback contexts to shave up to 1 full display-compositor latency frame!
88. **[F1313] Pre-Sorted Render Batch State Minimizer** — Group all translucent alpha fills, additive glows (`lighter`), and solid geometry strictly in 3 contiguous passes to eliminate GPU pipeline flushes and `ctx.save()/restore()` nesting!
89. **[F1314] Telemetry Flamegraph Snapshot Export (`JSON Trace`)** — Allow `[F3]` Telemetry users to capture a 5-second Chrome DevTools-compatible JSON profile trace directly from inside the game for community performance debugging!
90. **[F1315] Automated Continuous FPS Telemetry CI Gate** — Playwright verification runner asserting zero uncaught exceptions, zero memory leaks, `< 1.5s` cold-boot-to-menu, `< 400ms` world spawn, and sustained `>= 120 FPS` (headless software `>= 60 FPS`) across all biomes before every release!

---

## Summary Verification & Consistency Checklist
- **Total Features Specified:** `1,315` (`F0001` through `F1315`) across 13 structured engineering and gameplay domains.
- **Identity Compliance:** 100% grounded in Webcraft2D's non-mystical **Tectonite, geological engineering, hydraulic/pneumatic crafting, metallurgy, optics, kinetic physics, and Atlas Frontier surveying** identity.
- **Engine Grounding:** Built directly atop Webcraft2D's real files (`js/core/constants.js`, `js/core/state.js`, `js/core/config.js`, `js/world/worldgen.js`, `js/world/fluids.js`, `js/rendering/renderer.js`, `js/rendering/lighting.js`, `js/rendering/atmosphere.js`, `js/rendering/textures.js`, `js/rendering/particles.js`, `js/rendering/map.js`, `js/shop/shopui.js`, `js/storage.js`, `js/network.js`, `js/ui.js`, `js/main.js`, `js/engine.js`).
