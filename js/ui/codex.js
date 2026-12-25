// =============================================================================
// WEBCRAFT 2D - FIELD GUIDE: BIOME & BESTIARY CODEX (js/ui/codex.js)
// Searchable encyclopedia of all 12 biomes, wildlife/mobs, blocks/ores, and
// Tectonite gear & gadgets, tracking discovered vs locked entries.
// =============================================================================

import { IDS } from '../core/constants.js';
import { generateProceduralThumbnail } from './worldthumbnails.js';
import { showToast } from './toasts.js';
import { releaseMenuFocusToGame } from './standardcomponents.js';

const CODEX_STORAGE_KEY = 'webcraft_codex_v1';

export const CODEX_CATALOG = {
    biomes: [
        {
            id: 'plains', name: 'Emerald Plains', tier: 'Safe', accent: '#4ade80',
            weather: 'Clear / Light Rain', ores: 'Coal, Iron, Shallow Copper-Stone Strata',
            wildlife: 'Pigs, Sheep, Cows, Chickens, Pigeons',
            summary: 'Temperate grasslands ideal for base construction, wheat cultivation, and surface timber harvesting.'
        },
        {
            id: 'forest', name: 'Oak Woodland', tier: 'Safe', accent: '#22c55e',
            weather: 'Clear / Breezy Leaves', ores: 'Coal, Iron, Moderate Gold Pockets',
            wildlife: 'Pigeons, Sheep, Pigs, Chickens, Night Zombies',
            summary: 'Dense oak groves with abundant logs, apples, and wildflower clearings.'
        },
        {
            id: 'village', name: 'Frontier Village', tier: 'Safe', accent: '#fbbf24',
            weather: 'Clear / Calm', ores: 'Coal, Iron below foundation stone',
            wildlife: 'Village Cats (Tameable with Cooked Beef), Livestock',
            summary: 'Settled timber cottages surrounded by irrigated wheat plots and warm lantern-lit footpaths.'
        },
        {
            id: 'jungle', name: 'Tropical Jungle', tier: 'Moderate', accent: '#10b981',
            weather: 'Humid Rain / Sunbeams', ores: 'Iron, Coal, Deep Emerald Veins',
            wildlife: 'Parrots (5 color morphs, tame with Seeds), Night Monsters',
            summary: 'Towering vine-draped canopies, bamboo thickets, wild melons, and vibrant avian flocks.'
        },
        {
            id: 'desert', name: 'Scorching Desert', tier: 'Hazardous', accent: '#f59e0b',
            weather: 'Sandstorms & Heat Shimmer', ores: 'Shallow Gold, Deep Diamond Pockets',
            wildlife: 'Desert Scorpions (Ambush burrowers)',
            summary: 'Rolling sand dunes and cacti ridges. Watch for tremors from camouflaged Desert Scorpions.'
        },
        {
            id: 'snow', name: 'Frostpine Taiga', tier: 'Chilly', accent: '#7dd3fc',
            weather: 'Blizzards & Snowfall', ores: 'Iron, Coal, Sub-glacial Diamond',
            wildlife: 'Sheep, Chickens, Night Zombies',
            summary: 'Sub-zero evergreen expanses where Aurora Borealis arcs overhead after dusk.'
        },
        {
            id: 'mountains', name: 'Alpine Crags', tier: 'Rugged', accent: '#94a3b8',
            weather: 'High Winds & Snow', ores: 'Rich Emerald Ore, Iron, Coal, Springs',
            wildlife: 'Mountain Sheep, Cave Monsters inside cliff shafts',
            summary: 'Steep stone ridges capped with snow, ideal for mining Emerald Ore and gliding from high peaks.'
        },
        {
            id: 'volcano', name: 'Volcanic Caldera', tier: 'Extreme', accent: '#f97316',
            weather: 'Ashfall & Thermal Embers', ores: 'Sulfur Ore, Obsidian, Basalt, Rich Gold & Diamond',
            wildlife: 'Magma Beetles, Obsidian Brutes',
            summary: 'Jagged basalt vents, surface magma pools, and drifting volcanic ash. Bring Thermal Shield brews!'
        },
        {
            id: 'sakura', name: 'Cherry Blossom Grove', tier: 'Serene', accent: '#f472b6',
            weather: 'Drifting Sakura Petals', ores: 'Iron, Coal, Prism Geodes deep below',
            wildlife: 'Sakura Foxes (Tameable), Pigeons',
            summary: 'Scenic petal-carpeted hillsides with rose-blossom canopies and clear spring ponds.'
        },
        {
            id: 'swamp', name: 'Mangrove Marsh', tier: 'Hazardous', accent: '#84cc16',
            weather: 'Swamp Mist & Fireflies', ores: 'Coal, Mud Clay, Iron',
            wildlife: 'Swamp Frogs, Bog Slimes',
            summary: 'Tangled mangrove roots over lily-padded pools. Harvest Cattails and watch out for Bog Slimes.'
        },
        {
            id: 'mesa', name: 'Red Rock Canyon', tier: 'Hazardous', accent: '#ea580c',
            weather: 'Dry Dust Winds', ores: 'Abundant Shallow Gold Veins, Terracotta',
            wildlife: 'Canyon Vipers, Desert Scorpions',
            summary: 'Stratified terracotta mesas and red sand gulches packed with exposed gold deposits.'
        },
        {
            id: 'fungal', name: 'Giant Mushroom Island', tier: 'Sanctuary', accent: '#22d3ee',
            weather: 'Bioluminescent Spore Drift', ores: 'Prism Crystal, Glow Moss, Iron',
            wildlife: 'Fungal Mooshrooms (No Hostile Spawns!)',
            summary: 'Mycelium-covered isle topped with colossal mushrooms and glowing spore caps. Completely free of hostile surface spawns.'
        }
    ],

    wildlife: [
        { id: 'pig', name: 'Wild Pig', kind: 'Passive', hp: 10, drops: 'Raw Porkchop', biome: 'Plains / Forest', tip: 'Cook porkchops in a Furnace for high-saturation rations.' },
        { id: 'sheep', name: 'Woolly Sheep', kind: 'Passive', hp: 8, drops: 'Wool, Raw Mutton', biome: 'Plains / Mountains / Snow', tip: 'Use Kinetic Shears for triple Wool yields without harming the sheep.' },
        { id: 'cow', name: 'Grazing Cow', kind: 'Passive', hp: 10, drops: 'Raw Beef, Leather', biome: 'Plains / Forest', tip: 'Essential source of Leather and hearty Cooked Beef.' },
        { id: 'chicken', name: 'Farm Chicken', kind: 'Passive', hp: 4, drops: 'Raw Chicken, Feathers', biome: 'Plains / Forest', tip: 'Collect Feathers for crafting Hang-Glider wings and arrows.' },
        { id: 'pigeon', name: 'City & Field Pigeon', kind: 'Avian', hp: 4, drops: 'None (Innocent)', biome: 'Plains / Village', tip: 'Flies in flocks and forages for seeds. Hold Seeds to calm them.' },
        { id: 'parrot', name: 'Jungle Parrot', kind: 'Tameable', hp: 6, drops: 'Feathers', biome: 'Tropical Jungle', tip: 'Feed Wheat Seeds to tame! Tamed parrots perch on your shoulder.' },
        { id: 'cat', name: 'Village Cat', kind: 'Tameable', hp: 10, drops: 'None', biome: 'Frontier Village', tip: 'Feed Cooked Beef to tame and name your feline companion.' },
        { id: 'sakura_fox', name: 'Sakura Fox', kind: 'Tameable', hp: 12, drops: 'Feather / Berries', biome: 'Cherry Blossom Grove', tip: 'Nimble blossom-grove fox. Feed berries or cooked poultry to befriend.' },
        { id: 'swamp_frog', name: 'Marsh Frog', kind: 'Passive', hp: 8, drops: 'Slime Residue', biome: 'Mangrove Marsh', tip: 'Leaps across lily pads in mangrove pools and croaks at dusk.' },
        { id: 'fungal_mooshroom', name: 'Fungal Mooshroom', kind: 'Passive', hp: 12, drops: 'Mushroom Caps, Beef, Leather', biome: 'Giant Mushroom Island', tip: 'Symbiotic mycelium cattle thriving exclusively on mushroom islands.' },
        { id: 'kael_surveyor', name: 'Kael, Atlas Surveyor', kind: 'NPC Trader', hp: 'Immortal', drops: 'Atlas Outpost Catalog', biome: 'Drop Pod Landing', tip: 'Arrives via Atlas Survey Pod with a Tectonic Perimeter Ward that repels hostiles.' },
        { id: 'zombie', name: 'Cavern Zombie', kind: 'Hostile', hp: 20, drops: 'Bone, Iron Scrap', biome: 'Night / Dark Caves', tip: 'Sprints in bloodlust below 50% HP and batters wooden doors. Use Swords for strong knockback.' },
        { id: 'creeper', name: 'Volatile Creeper', kind: 'Hostile', hp: 20, drops: 'Coal / Gunpowder', biome: 'Night / Caverns', tip: 'Stalks faster when unseen! Strike and backpedal before the fuse detonates.' },
        { id: 'scorpion', name: 'Desert Scorpion', kind: 'Hostile', hp: 18, drops: 'Bone, Venom Gland', biome: 'Desert / Mesa', tip: 'Ambushes from beneath sand and inflicts Poison. Keep antidotes or cooked food handy.' },
        { id: 'magma_beetle', name: 'Magma Beetle', kind: 'Hostile', hp: 24, drops: 'Sulfur / Coal', biome: 'Volcanic Caldera', tip: 'Heat-plated insectoid skittering across basalt vents. Weak to high-tier melee strikes.' },
        { id: 'obsidian_brute', name: 'Obsidian Brute', kind: 'Hostile', hp: 42, drops: 'Obsidian, Tectonite Shards', biome: 'Volcanic Caldera', tip: 'Heavy-armored volcanic guardian with high poise. Break poise with Diamond or Tectonite blades.' },
        { id: 'bog_slime', name: 'Bog Slime', kind: 'Hostile', hp: 16, drops: 'Slime Material', biome: 'Mangrove Marsh', tip: 'Springy marsh ooze that hops across murky water.' },
        { id: 'canyon_viper', name: 'Canyon Viper', kind: 'Hostile', hp: 18, drops: 'Venom / Leather', biome: 'Red Rock Canyon', tip: 'Fast sandstone ambush predator that strikes with venomous lunges.' },
        { id: 'gloomstalker', name: 'Gloomstalker Boss', kind: 'Boss', hp: 120, drops: 'Shadow Carapace, Gloom Silk, Tectonite Shards', biome: 'Deep Abyss', tip: 'Apex subterranean horror. Bring full Diamond/Tectonite armor, lanterns, and healing brews!' }
    ],

    blocks: [
        { id: 'stone', name: 'Stone & Cobblestone', getBlockId: () => IDS.STONE, tier: 'Pickaxe Tier 1', location: 'All Underground Strata', desc: 'Primary subterranean bedrock layer used for furnaces, masonry, and stone tools.' },
        { id: 'iron_ore', name: 'Iron Ore', getBlockId: () => IDS.IRON_ORE, tier: 'Pickaxe Tier 2 (Stone+)', location: 'Shallow & Mid Caverns', desc: 'Smelts into Iron Ingots for buckets, armor, and diamond-capable pickaxes.' },
        { id: 'gold_ore', name: 'Gold Ore', getBlockId: () => IDS.GOLD_ORE, tier: 'Pickaxe Tier 3 (Iron+)', location: 'Deep Caves & Shallow Mesa', desc: 'Conductive precious ore abundant near Red Rock Canyon plateaus.' },
        { id: 'diamond_ore', name: 'Diamond Ore', getBlockId: () => IDS.DIAMOND_ORE, tier: 'Pickaxe Tier 3 (Iron+)', location: 'Deep Caverns & Volcano Base', desc: 'Ultra-dense crystalline ore required before upgrading to Tectonite gear.' },
        { id: 'emerald_ore', name: 'Emerald Ore', getBlockId: () => IDS.EMERALD_ORE, tier: 'Pickaxe Tier 3 (Iron+)', location: 'Alpine Crags & Deep Caves', desc: 'Yields Emeralds used across Frontier trading, Bounty rerolls, and the Mineral Refinery.' },
        { id: 'basalt', name: 'Volcanic Basalt', getBlockId: () => IDS.BASALT, tier: 'Pickaxe Tier 1', location: 'Volcanic Caldera', desc: 'Dark igneous rock forming jagged caldera walls and volcanic ridges.' },
        { id: 'magma_block', name: 'Magma Block', getBlockId: () => IDS.MAGMA_BLOCK, tier: 'Pickaxe Tier 2', location: 'Volcanic Caldera', desc: 'Superheated crust emitting ambient light and surface heat.' },
        { id: 'obsidian', name: 'Obsidian', getBlockId: () => IDS.OBSIDIAN, tier: 'Pickaxe Tier 5 (Diamond+)', location: 'Lava Meets Water / Caldera', desc: 'Blast-resistant volcanic glass essential for reinforced vaults and Tectonic Forges.' },
        { id: 'sulfur_ore', name: 'Sulfur Ore', getBlockId: () => IDS.SULFUR_ORE, tier: 'Pickaxe Tier 2', location: 'Volcanic Caldera', desc: 'Bright yellow mineral vein used in industrial chemistry and brewing.' },
        { id: 'sakura_log', name: 'Sakura Timber', getBlockId: () => IDS.SAKURA_LOG, tier: 'Axe / Hand', location: 'Cherry Blossom Grove', desc: 'Warm rosewood timber refining into ornate Sakura Planks.' },
        { id: 'mangrove_log', name: 'Mangrove Timber', getBlockId: () => IDS.MANGROVE_LOG, tier: 'Axe / Hand', location: 'Mangrove Marsh', desc: 'Moisture-resistant wetland hardwood growing above muddy mangrove pools.' },
        { id: 'terracotta', name: 'Stratified Terracotta', getBlockId: () => IDS.TERRACOTTA, tier: 'Pickaxe Tier 1', location: 'Red Rock Canyon', desc: 'Baked clay sediment forming canyon plateaus and vibrant building facades.' },
        { id: 'mycelium', name: 'Mycelium Turf', getBlockId: () => IDS.MYCELIUM, tier: 'Shovel', location: 'Giant Mushroom Island', desc: 'Nutrient-rich fungal topsoil supporting colossal mushroom growth.' },
        { id: 'prism_crystal', name: 'Prism Crystal', getBlockId: () => IDS.PRISM_CRYSTAL, tier: 'Pickaxe Tier 3', location: 'Underground Geodes', desc: 'Refractive subterranean mineral emitting bright dynamic cavern light.' },
        { id: 'glow_moss', name: 'Bioluminescent Glow Moss', getBlockId: () => IDS.GLOW_MOSS, tier: 'Shears / Hand', location: 'Underground Geodes', desc: 'Luminous moss clinging to deep geode walls.' }
    ],

    gadgets: [
        { id: 'tectonic_forge', name: 'Tectonic Forge', getBlockId: () => IDS.TECTONIC_FORGE, category: 'Workstation', desc: 'Hydraulic pressure-compression station upgrading Diamond armor & tools into high-durability Tectonite tier.' },
        { id: 'tectonite_shard', name: 'Tectonite Shard', getBlockId: () => IDS.TECTONITE_SHARD, category: 'Catalyst', desc: 'High-pressure seismic core fragment harvested from Obsidian Brutes, Geodes, or refined at Atlas Outpost.' },
        { id: 'tectonite_gear', name: 'Tectonite Armor & Tools', getBlockId: () => IDS.TECTONITE_CHESTPLATE, category: 'Endgame Gear', desc: '750-durability alloy tools & +24 total defense armor emitting pressurized cyan-amber sparks.' },
        { id: 'grappling_hook', name: 'Grappling Hook', getBlockId: () => IDS.GRAPPLING_HOOK, category: 'Mobility Gadget', desc: 'Fires a latched tether cable to zip across canyons, climb cliffs, and swing through caves [G].' },
        { id: 'glider_wing', name: 'Hang-Glider Wing', getBlockId: () => IDS.GLIDER_WING, category: 'Mobility Gadget', desc: 'Hold Jump while falling to deploy aerodynamic canvas wings and soar over mountain peaks!' },
        { id: 'waypoint_beacon', name: 'Waypoint Beacon', getBlockId: () => IDS.WAYPOINT_BEACON, category: 'Navigation', desc: 'Transponder device enabling Survival fast-travel between marked Waypoints [P].' },
        { id: 'lantern', name: 'Frontier Lantern', getBlockId: () => IDS.LANTERN, category: 'Illumination', desc: 'Emits crisp warm dynamic light whether placed on terrain or held in your offhand!' },
        { id: 'kinetic_shears', name: 'Kinetic Shears', getBlockId: () => IDS.KINETIC_SHEARS, category: 'Precision Tool', desc: 'High-frequency shears that harvest leaves, vines, and triple wool yields instantly.' },
        { id: 'strider_boots', name: 'Strider Boots', getBlockId: () => IDS.STRIDER_BOOTS, category: 'Mobility Armor', desc: 'Spring-assisted expedition boots boosting sprint velocity by +25%.' },
        { id: 'field_brews', name: 'Industrial Field Brews', getBlockId: () => IDS.POTION_SPEED, category: 'Consumables', desc: 'Bottled tonics granting Swiftness, Mining Haste, Thermal Shield, Optic Vision, or Vital Regen.' }
    ]
};

const STARTER_DISCOVERIES = {
    biomes: ['plains', 'forest'],
    wildlife: ['pig', 'sheep', 'cow', 'chicken', 'zombie'],
    blocks: ['stone', 'iron_ore'],
    gadgets: ['tectonic_forge']
};

let discoveredMap = loadCodexState();
let activeCodexTab = 'biomes';
let codexSearchQuery = '';
let codexStatusFilter = 'all';
let selectedEntryKey = 'biomes:plains';

function loadCodexState() {
    const base = {
        biomes: [...STARTER_DISCOVERIES.biomes],
        wildlife: [...STARTER_DISCOVERIES.wildlife],
        blocks: [...STARTER_DISCOVERIES.blocks],
        gadgets: [...STARTER_DISCOVERIES.gadgets]
    };
    if (typeof localStorage === 'undefined') return base;
    try {
        const raw = localStorage.getItem(CODEX_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            for (const k of ['biomes', 'wildlife', 'blocks', 'gadgets']) {
                if (Array.isArray(parsed[k])) {
                    base[k] = Array.from(new Set([...base[k], ...parsed[k]]));
                }
            }
        }
    } catch (e) {}
    return base;
}

function saveCodexState() {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(CODEX_STORAGE_KEY, JSON.stringify(discoveredMap));
        }
    } catch (e) {}
}

export function getCodexSaveState() {
    return JSON.parse(JSON.stringify(discoveredMap));
}

export function loadCodexSaveState(data) {
    if (!data || typeof data !== 'object') return;
    for (const k of ['biomes', 'wildlife', 'blocks', 'gadgets']) {
        if (Array.isArray(data[k])) {
            discoveredMap[k] = Array.from(new Set([...(discoveredMap[k] || []), ...data[k]]));
        }
    }
    saveCodexState();
}

export function isCodexEntryDiscovered(kind, id) {
    return Array.isArray(discoveredMap[kind]) && discoveredMap[kind].includes(id);
}

export function getCodexProgress() {
    let total = 0;
    let unlocked = 0;
    for (const kind of ['biomes', 'wildlife', 'blocks', 'gadgets']) {
        const list = CODEX_CATALOG[kind] || [];
        total += list.length;
        unlocked += list.filter(e => isCodexEntryDiscovered(kind, e.id)).length;
    }
    return { unlocked, total, percent: total ? Math.round((unlocked / total) * 100) : 0 };
}

export function discoverCodexEntry(kind, rawId, silent = false) {
    if (!kind || !rawId) return false;
    const normKind = String(kind).toLowerCase();
    const bucket = normKind === 'biome' ? 'biomes'
        : (normKind === 'mob' || normKind === 'animal' ? 'wildlife'
        : (normKind === 'block' || normKind === 'ore' ? 'blocks'
        : (normKind === 'gadget' || normKind === 'item' ? 'gadgets' : normKind)));

    if (!CODEX_CATALOG[bucket]) return false;

    const strId = String(rawId).toLowerCase().replace(/[^a-z0-9_]/g, '_');
    const match = CODEX_CATALOG[bucket].find(e => e.id === strId || e.id.replace(/_/g, '') === strId.replace(/_/g, ''));
    if (!match) return false;

    if (!discoveredMap[bucket]) discoveredMap[bucket] = [];
    if (discoveredMap[bucket].includes(match.id)) return false;

    discoveredMap[bucket].push(match.id);
    saveCodexState();

    if (bucket === 'biomes' && typeof window !== 'undefined' && typeof window.setCareerStatMax === 'function') {
        window.setCareerStatMax('biomesDiscoveredCount', discoveredMap.biomes.length);
    }

    if (!silent) {
        showToast(`Codex Discovered: ${match.name}! [K]`);
    }

    const modal = document.getElementById('codex-modal');
    if (modal && !modal.classList.contains('hidden')) {
        renderCodex();
    }
    return true;
}

export function onBiomeVisited(biomeKey) {
    if (!biomeKey) return;
    discoverCodexEntry('biomes', biomeKey, false);
    if (typeof window !== 'undefined' && typeof window.triggerBiomeEntryBanner === 'function') {
        window.triggerBiomeEntryBanner(biomeKey);
    }
}

export function switchCodexTab(tab) {
    if (!CODEX_CATALOG[tab]) return;
    activeCodexTab = tab;
    ['biomes', 'wildlife', 'blocks', 'gadgets'].forEach(t => {
        const btn = document.getElementById(`codex-tab-${t}`);
        if (btn) btn.classList.toggle('active', t === tab);
    });
    const first = CODEX_CATALOG[tab][0];
    if (first && !selectedEntryKey.startsWith(`${tab}:`)) {
        selectedEntryKey = `${tab}:${first.id}`;
    }
    renderCodex();
}

export function filterCodexSearch(q) {
    codexSearchQuery = (q || '').trim().toLowerCase();
    renderCodex();
}

export function filterCodexStatus(status) {
    codexStatusFilter = status || 'all';
    renderCodex();
}

export function selectCodexEntry(kind, id) {
    selectedEntryKey = `${kind}:${id}`;
    renderCodex();
}

function getEntryTextureHtml(entry, kind, discovered) {
    if (!discovered) {
        return `<div class="w-10 h-10 bg-[#0b0e12] border border-[#2b3542] flex items-center justify-center text-gray-500 font-['VT323'] text-2xl font-bold">?</div>`;
    }
    if (kind === 'biomes') {
        const url = generateProceduralThumbnail({ seed: 101, biome: entry.id, includePill: false });
        return `<img src="${url}" class="w-16 h-10 object-cover pixelated border border-[#333a41]" alt="${entry.name}" />`;
    }
    const blockId = typeof entry.getBlockId === 'function' ? entry.getBlockId() : null;
    const texSrc = (blockId && typeof window !== 'undefined' && window.textures?.[blockId]?.src) || '';
    if (texSrc) {
        return `<img src="${texSrc}" class="w-9 h-9 pixelated object-contain" alt="${entry.name}" />`;
    }
    const color = entry.accent || '#38bdf8';
    return `<div class="w-9 h-9 border border-[#333a41] bg-[#101418] flex items-center justify-center font-['VT323'] text-xl font-bold" style="color:${color};">${entry.name.slice(0, 2).toUpperCase()}</div>`;
}

export function renderCodex() {
    const prog = getCodexProgress();
    const badge = document.getElementById('codex-progress-badge');
    if (badge) {
        badge.innerText = `${prog.unlocked} / ${prog.total} Discovered (${prog.percent}%)`;
    }

    const grid = document.getElementById('codex-entries-grid');
    const detail = document.getElementById('codex-detail-panel');
    const list = CODEX_CATALOG[activeCodexTab] || [];

    const filtered = list.filter(entry => {
        const disc = isCodexEntryDiscovered(activeCodexTab, entry.id);
        if (codexStatusFilter === 'discovered' && !disc) return false;
        if (codexStatusFilter === 'locked' && disc) return false;
        if (codexSearchQuery) {
            const hay = `${entry.name} ${entry.summary || entry.desc || ''} ${entry.biome || entry.location || entry.kind || ''}`.toLowerCase();
            if (!hay.includes(codexSearchQuery)) return false;
        }
        return true;
    });

    if (grid) {
        if (filtered.length === 0) {
            grid.innerHTML = `<div class="col-span-full py-8 text-center text-gray-400 font-['VT323'] text-xl">No Codex entries match your current filter.</div>`;
        } else {
            grid.innerHTML = filtered.map(entry => {
                const disc = isCodexEntryDiscovered(activeCodexTab, entry.id);
                const isSelected = selectedEntryKey === `${activeCodexTab}:${entry.id}`;
                const subLabel = disc
                    ? (entry.tier || entry.kind || entry.category || 'Surveyed')
                    : 'Undiscovered';
                return `
                    <button type="button" class="codex-entry-card ${isSelected ? 'active' : ''} ${disc ? 'discovered' : 'locked'}" onclick="selectCodexEntry('${activeCodexTab}', '${entry.id}')">
                        <div class="shrink-0">${getEntryTextureHtml(entry, activeCodexTab, disc)}</div>
                        <div class="min-w-0 flex-1 text-left">
                            <div class="text-lg font-bold font-['VT323'] truncate ${disc ? 'text-white' : 'text-gray-500'}">${disc ? entry.name : '??? (Undiscovered)'}</div>
                            <div class="text-xs font-['VT323'] uppercase tracking-wider ${disc ? 'text-amber-300' : 'text-gray-600'}">${subLabel}</div>
                        </div>
                    </button>
                `;
            }).join('');
        }
    }

    if (detail) {
        const [selKind, selId] = selectedEntryKey.split(':');
        const entry = (CODEX_CATALOG[selKind] || []).find(e => e.id === selId) || filtered[0] || list[0];
        if (!entry) {
            detail.innerHTML = `<div class="text-gray-400 font-['VT323'] text-lg">Select an entry to inspect details.</div>`;
            return;
        }
        const entryKind = CODEX_CATALOG[selKind]?.some(e => e.id === entry.id) ? selKind : activeCodexTab;
        const disc = isCodexEntryDiscovered(entryKind, entry.id);

        if (!disc) {
            detail.innerHTML = `
                <div class="flex flex-col items-center justify-center text-center h-full py-8 px-4 gap-2">
                    <div class="w-16 h-16 bg-[#0e1216] border-2 border-[#333a41] flex items-center justify-center text-4xl font-bold text-gray-500 font-['VT323']">?</div>
                    <h3 class="text-2xl font-bold text-gray-300 font-['VT323'] m-0">Undiscovered Field Entry</h3>
                    <p class="text-base text-gray-400 font-['VT323'] m-0 max-w-xs">
                        Explore new biomes, mine deeper geological strata, or encounter wildlife in the world to unlock full Atlas survey notes.
                    </p>
                </div>
            `;
            return;
        }

        let previewHero = '';
        if (entryKind === 'biomes') {
            const thumb = generateProceduralThumbnail({ seed: 101, biome: entry.id, includePill: false });
            previewHero = `<img src="${thumb}" class="w-full h-32 object-cover pixelated border-2 border-[#333a41] mb-3" alt="${entry.name}" />`;
        } else {
            previewHero = `<div class="w-full py-4 bg-[#0e1216] border-2 border-[#333a41] flex items-center justify-center mb-3">${getEntryTextureHtml(entry, entryKind, true)}</div>`;
        }

        let rowsHtml = '';
        if (entryKind === 'biomes') {
            rowsHtml = `
                <div class="codex-spec-row"><span>Hazard Rating</span><strong class="text-amber-300">${entry.tier}</strong></div>
                <div class="codex-spec-row"><span>Ambient Weather</span><strong class="text-cyan-300">${entry.weather}</strong></div>
                <div class="codex-spec-row"><span>Mineral Strata</span><strong class="text-emerald-300">${entry.ores}</strong></div>
                <div class="codex-spec-row"><span>Known Wildlife</span><strong class="text-white">${entry.wildlife}</strong></div>
            `;
        } else if (entryKind === 'wildlife') {
            rowsHtml = `
                <div class="codex-spec-row"><span>Classification</span><strong class="text-amber-300">${entry.kind}</strong></div>
                <div class="codex-spec-row"><span>Vitality (HP)</span><strong class="text-emerald-300">${entry.hp}</strong></div>
                <div class="codex-spec-row"><span>Loot / Drops</span><strong class="text-cyan-300">${entry.drops}</strong></div>
                <div class="codex-spec-row"><span>Habitat</span><strong class="text-white">${entry.biome}</strong></div>
            `;
        } else if (entryKind === 'blocks') {
            rowsHtml = `
                <div class="codex-spec-row"><span>Required Tool</span><strong class="text-amber-300">${entry.tier}</strong></div>
                <div class="codex-spec-row"><span>Primary Stratum</span><strong class="text-cyan-300">${entry.location}</strong></div>
            `;
        } else {
            rowsHtml = `
                <div class="codex-spec-row"><span>Category</span><strong class="text-cyan-300">${entry.category}</strong></div>
            `;
        }

        detail.innerHTML = `
            ${previewHero}
            <h3 class="text-2xl font-bold text-amber-300 font-['VT323'] m-0 leading-tight">${entry.name}</h3>
            <p class="text-base text-gray-200 font-['VT323'] mt-1.5 mb-3 leading-snug">${entry.summary || entry.desc || entry.tip || ''}</p>
            <div class="flex flex-col gap-1.5">${rowsHtml}</div>
            ${entry.tip && entryKind === 'wildlife' ? `<div class="mt-3 p-2 bg-[#10161d] border border-cyan-700/50 text-sm text-cyan-200 font-['VT323']">Field Tip: ${entry.tip}</div>` : ''}
        `;
    }
}

export function openCodex(initialTab = null, selectedId = null) {
    const modal = document.getElementById('codex-modal');
    if (!modal) return;
    if (initialTab && CODEX_CATALOG[initialTab]) {
        activeCodexTab = initialTab;
    }
    if (selectedId) {
        selectedEntryKey = `${activeCodexTab}:${selectedId}`;
    }
    modal.classList.remove('hidden');
    switchCodexTab(activeCodexTab);
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('click', { vol: 0.7 });
    }
}

export function closeCodex() {
    const modal = document.getElementById('codex-modal');
    if (modal) modal.classList.add('hidden');
    releaseMenuFocusToGame();
}

export function toggleCodex() {
    const modal = document.getElementById('codex-modal');
    if (!modal) return;
    if (modal.classList.contains('hidden')) openCodex();
    else closeCodex();
}

if (typeof window !== 'undefined') {
    window.CODEX_CATALOG = CODEX_CATALOG;
    window.getCodexProgress = getCodexProgress;
    window.getCodexSaveState = getCodexSaveState;
    window.loadCodexSaveState = loadCodexSaveState;
    window.discoverCodexEntry = discoverCodexEntry;
    window.onCodexDiscover = discoverCodexEntry;
    window.onBiomeVisited = onBiomeVisited;
    window.switchCodexTab = switchCodexTab;
    window.filterCodexSearch = filterCodexSearch;
    window.filterCodexStatus = filterCodexStatus;
    window.selectCodexEntry = selectCodexEntry;
    window.openCodex = openCodex;
    window.closeCodex = closeCodex;
    window.toggleCodex = toggleCodex;
}
