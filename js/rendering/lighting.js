// =============================================================================
// WEBCRAFT 2D - DYNAMIC LIGHTING (js/rendering/lighting.js)
// Fast TypedArray sky-raycast + flood-fill BFS lighting, held dynamic lights,
// ambient occlusion (AO) stamps, and zero-GC glow sprites.
// =============================================================================

import {
    IDS, TILE_SIZE
} from '../core/constants.js';

import {
    world, player, remotePlayers, furnaces, inventory, selectedHotbarIndex,
    timeOfDay, frameCount, WORLD_WIDTH, WORLD_HEIGHT
} from '../core/state.js';

import {
    advancedGraphics, fabulousGraphics, fabulousConfig
} from '../core/config.js';

import {
    skyCeilingY, skyColDirty, lightCacheDirty, clearLightCacheDirty, worldCacheEpoch
} from '../world/worldcache.js';

export const LIGHT_SCALE = 1.0;
export let lightCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
export let lightCtx = lightCanvas ? lightCanvas.getContext('2d') : null;

// Cached vignette radial gradient
export let cachedLightVignette = null;
export let cachedVignetteW = 0;
export let cachedVignetteH = 0;
export function updateCachedVignette() {
    if (!lightCanvas || !lightCanvas.width || !lightCanvas.height || lightCanvas.width < 10 || lightCanvas.height < 10) return;
    if (!lightCtx) lightCtx = lightCanvas.getContext('2d');
    if (!lightCtx) return;
    cachedLightVignette = lightCtx.createRadialGradient(
        lightCanvas.width / 2, lightCanvas.height / 2, Math.max(10, lightCanvas.height * 0.28),
        lightCanvas.width / 2, lightCanvas.height / 2, Math.max(20, lightCanvas.height * 0.82)
    );
    cachedLightVignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    cachedLightVignette.addColorStop(1, 'rgba(0, 0, 12, 1)');
    cachedVignetteW = lightCanvas.width;
    cachedVignetteH = lightCanvas.height;
}

// Natural Ambient Occlusion (AO) System for caves, overhangs, walls, and crevices
export const cachedCeilingAO = typeof document !== 'undefined' ? document.createElement('canvas') : null;
export const cachedLeftWallAO = typeof document !== 'undefined' ? document.createElement('canvas') : null;
export const cachedRightWallAO = typeof document !== 'undefined' ? document.createElement('canvas') : null;
export const cachedCornerAOTopLeft = typeof document !== 'undefined' ? document.createElement('canvas') : null;
export const cachedCornerAOTopRight = typeof document !== 'undefined' ? document.createElement('canvas') : null;
export const cachedOverhangShadow = cachedCeilingAO; // Compatibility alias

if (cachedCeilingAO) {
    cachedCeilingAO.width = TILE_SIZE;
    cachedCeilingAO.height = 8;
    const cCtx = cachedCeilingAO.getContext('2d');
    if (cCtx) {
        const grad = cCtx.createLinearGradient(0, 0, 0, 8);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.22)');
        grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.10)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        cCtx.fillStyle = grad;
        cCtx.fillRect(0, 0, TILE_SIZE, 8);
    }
}

if (cachedLeftWallAO) {
    cachedLeftWallAO.width = 8;
    cachedLeftWallAO.height = TILE_SIZE;
    const lwCtx = cachedLeftWallAO.getContext('2d');
    if (lwCtx) {
        const grad = lwCtx.createLinearGradient(0, 0, 8, 0);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.18)');
        grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.08)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        lwCtx.fillStyle = grad;
        lwCtx.fillRect(0, 0, 8, TILE_SIZE);
    }
}

if (cachedRightWallAO) {
    cachedRightWallAO.width = 8;
    cachedRightWallAO.height = TILE_SIZE;
    const rwCtx = cachedRightWallAO.getContext('2d');
    if (rwCtx) {
        const grad = rwCtx.createLinearGradient(8, 0, 0, 0);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.18)');
        grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.08)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        rwCtx.fillStyle = grad;
        rwCtx.fillRect(0, 0, 8, TILE_SIZE);
    }
}

if (cachedCornerAOTopLeft) {
    cachedCornerAOTopLeft.width = 12;
    cachedCornerAOTopLeft.height = 12;
    const clCtx = cachedCornerAOTopLeft.getContext('2d');
    if (clCtx) {
        const grad = clCtx.createRadialGradient(0, 0, 0, 0, 0, 12);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
        grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.12)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        clCtx.fillStyle = grad;
        clCtx.fillRect(0, 0, 12, 12);
    }
}

if (cachedCornerAOTopRight) {
    cachedCornerAOTopRight.width = 12;
    cachedCornerAOTopRight.height = 12;
    const crCtx = cachedCornerAOTopRight.getContext('2d');
    if (crCtx) {
        const grad = crCtx.createRadialGradient(12, 0, 0, 12, 0, 12);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
        grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.12)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        crCtx.fillStyle = grad;
        crCtx.fillRect(0, 0, 12, 12);
    }
}

// 4x4 Bayer Dither Matrix for retro stepped pixel-art gradient transitions
const BAYER_4X4 = [
    [  0/16,  8/16,  2/16, 10/16 ],
    [ 12/16,  4/16, 14/16,  6/16 ],
    [  3/16, 11/16,  1/16,  9/16 ],
    [ 15/16,  7/16, 13/16,  5/16 ]
];

export function generatePixelArtLightStamp(size = 256) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return c;

    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    const center = (size - 1) / 2;
    const maxRadius = (size / 2) - 1;

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const dx = x - center;
            const dy = y - center;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const u = dist / maxRadius;

            if (u <= 1.0) {
                let alpha;
                if (u <= 0.80) {
                    alpha = Math.max(0, 1.0 - u);
                } else {
                    const t = (1.0 - u) / 0.20;
                    const steps = 4;
                    const scaled = t * steps;
                    const band = Math.floor(scaled);
                    const frac = scaled - band;
                    const threshold = BAYER_4X4[y % 4][x % 4];
                    const dithered = (frac > threshold) ? Math.min(steps, band + 1) : band;
                    alpha = 0.20 * (dithered / steps);
                }

                if (alpha > 0.005) {
                    const idx = (y * size + x) * 4;
                    data[idx] = 255;
                    data[idx + 1] = 255;
                    data[idx + 2] = 255;
                    data[idx + 3] = Math.round(alpha * 255);
                }
            }
        }
    }
    ctx.putImageData(imgData, 0, 0);
    return c;
}

function makeRadialGlowCanvas(stops) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const gCtx = c.getContext('2d');
    if (!gCtx) return c;
    const grad = gCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let i = 0; i < stops.length; i++) {
        grad.addColorStop(stops[i][0], stops[i][1]);
    }
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 128, 128);
    return c;
}

export const cachedTorchLightCanvas = typeof document !== 'undefined' ? generatePixelArtLightStamp(256) : null;
export const cachedTorchGlowCanvas = makeRadialGlowCanvas([
    [0, 'rgba(255, 214, 112, 0.32)'],
    [1, 'rgba(255, 82, 18, 0)']
]);
export const cachedLavaGlowCanvas = makeRadialGlowCanvas([
    [0, 'rgba(255, 110, 20, 0.36)'],
    [1, 'rgba(255, 60, 0, 0)']
]);
export const cachedBloomAuraCanvas = makeRadialGlowCanvas([
    [0, 'rgba(255, 230, 150, 0.22)'],
    [1, 'rgba(255, 160, 50, 0)']
]);
export const cachedTectonicGlowCanvas = makeRadialGlowCanvas([
    [0, 'rgba(34, 211, 238, 0.38)'],
    [0.45, 'rgba(245, 158, 11, 0.16)'],
    [1, 'rgba(6, 182, 212, 0)']
]);
export const cachedPrismGlowCanvas = makeRadialGlowCanvas([
    [0, 'rgba(207, 250, 254, 0.36)'],
    [0.5, 'rgba(56, 189, 248, 0.16)'],
    [1, 'rgba(56, 189, 248, 0)']
]);
export const cachedSporeGlowCanvas = makeRadialGlowCanvas([
    [0, 'rgba(110, 231, 183, 0.34)'],
    [0.55, 'rgba(34, 211, 238, 0.12)'],
    [1, 'rgba(16, 185, 129, 0)']
]);

// =============================================================================
// TYPED-ARRAY BFS LIGHT ENGINE (ZERO-GC SUB-MILLISECOND SKY + TORCH PROPAGATION)
// =============================================================================
const LIGHT_MARGIN = 12;
const MAX_LIGHT_W = 160;
const MAX_LIGHT_H = 128;
const MAX_LIGHT_CELLS = MAX_LIGHT_W * MAX_LIGHT_H;

const skyLightGrid = new Uint8Array(MAX_LIGHT_CELLS);
const blockLightGrid = new Uint8Array(MAX_LIGHT_CELLS);
const lightQueue = new Int32Array(MAX_LIGHT_CELLS);

// 256-entry block property lookup tables (0..255 block IDs)
const BLOCK_SKY_ABSORB = new Uint8Array(256);
const BLOCK_LIGHT_ABSORB = new Uint8Array(256);
const BLOCK_LIGHT_EMIT = new Uint8Array(256);
let _tablesInitialized = false;

function setProp(id, skyAbsorb, lightAbsorb, emit) {
    if (typeof id === 'number' && id >= 0 && id < 256) {
        BLOCK_SKY_ABSORB[id] = skyAbsorb;
        BLOCK_LIGHT_ABSORB[id] = lightAbsorb;
        BLOCK_LIGHT_EMIT[id] = emit;
    }
}

export function refreshLightBlockTables() {
    BLOCK_SKY_ABSORB.fill(4);
    BLOCK_LIGHT_ABSORB.fill(3);
    BLOCK_LIGHT_EMIT.fill(0);

    const curIDS = (typeof window !== 'undefined' && window.IDS) ? window.IDS : IDS;
    if (!curIDS) return;

    // Non-blocking air & foliage
    const openKeys = [
        'AIR', 'TORCH', 'SAPLING', 'JUNGLE_SAPLING', 'SAKURA_SAPLING',
        'SHORT_GRASS', 'TALL_GRASS', 'FLOWER_RED', 'FLOWER_YELLOW',
        'FERN', 'BAMBOO', 'VINES', 'LILY_PAD', 'CATTAIL',
        'PETAL_CARPET', 'MELON_STEM', 'VOID_BERRY_BUSH',
        'WHEAT_STAGE_1', 'WHEAT_STAGE_2', 'WHEAT_STAGE_3', 'WHEAT_STAGE_4',
        'SIGN', 'LADDER', 'DOOR_OPEN', 'DOOR_OPEN_TOP', 'JUNGLE_DOOR_OPEN', 'JUNGLE_DOOR_OPEN_TOP',
        'GLASS', 'PRISM_GLASS', 'GLOW_MOSS'
    ];
    for (let i = 0; i < openKeys.length; i++) {
        setProp(curIDS[openKeys[i]], 1, 1, 0);
    }

    // Translucent leaves & water
    const leafKeys = ['LEAVES', 'PINE_LEAVES', 'JUNGLE_LEAVES', 'SAKURA_LEAVES', 'MANGROVE_LEAVES', 'WATER'];
    for (let i = 0; i < leafKeys.length; i++) {
        setProp(curIDS[leafKeys[i]], 2, 2, 0);
    }

    // Dense volcanic/obsidian rock absorbs slightly faster
    setProp(curIDS.OBSIDIAN, 5, 4, 0);
    setProp(curIDS.BASALT, 5, 4, 0);

    // Emissive world blocks
    setProp(curIDS.TORCH, 1, 1, 14);
    setProp(curIDS.LAVA, 2, 1, 13);
    setProp(curIDS.MAGMA_BLOCK, 4, 3, 11);
    setProp(curIDS.LANTERN, 1, 1, 15);
    setProp(curIDS.GLOOM_LANTERN, 1, 1, 15);
    setProp(curIDS.PRISM_CRYSTAL, 1, 1, 12);
    setProp(curIDS.GLOW_SPORE_CAP, 1, 1, 10);
    setProp(curIDS.GLOW_MOSS, 1, 1, 8);
    setProp(curIDS.WAYPOINT_BEACON, 1, 1, 12);

    // Tectonic Forge (either canonical or alias)
    const forgeId = curIDS.TECTONIC_FORGE ?? curIDS.TECTONITE_FORGE;
    setProp(forgeId, 2, 2, 14);

    _tablesInitialized = true;
}

/**
 * Determine dynamic light emission for any item held in main hand or offhand.
 */
export function getHeldItemLight(itemId) {
    if (!itemId) return null;
    const curIDS = (typeof window !== 'undefined' && window.IDS) ? window.IDS : IDS;
    if (!curIDS) return null;

    if (itemId === curIDS.TORCH) {
        return { level: 13, radiusTiles: 5.5, type: 'torch' };
    }
    if (itemId === curIDS.LANTERN || itemId === curIDS.GLOOM_LANTERN) {
        return { level: 15, radiusTiles: 7.2, type: 'lantern' };
    }
    if (itemId === curIDS.LAVA_BUCKET || itemId === curIDS.MAGMA_BLOCK) {
        return { level: 12, radiusTiles: 4.8, type: 'lava' };
    }
    if (itemId === curIDS.PRISM_CRYSTAL) {
        return { level: 13, radiusTiles: 5.8, type: 'prism' };
    }
    if (itemId === curIDS.GLOW_SPORE_CAP || itemId === curIDS.GLOW_MOSS) {
        return { level: 10, radiusTiles: 4.5, type: 'spore' };
    }

    const tectonicIds = [
        curIDS.TECTONIC_FORGE, curIDS.TECTONITE_FORGE,
        curIDS.TECTONITE_CRYSTAL, curIDS.TECTONITE_SHARD, curIDS.TECTONITE_GEM,
        curIDS.TECTONITE_SWORD, curIDS.TECTONITE_PICKAXE, curIDS.TECTONITE_AXE, curIDS.TECTONITE_SHOVEL,
        curIDS.TECTONIC_SWORD, curIDS.TECTONIC_PICKAXE, curIDS.TECTONIC_AXE, curIDS.TECTONIC_SHOVEL
    ];
    for (let i = 0; i < tectonicIds.length; i++) {
        if (tectonicIds[i] !== undefined && itemId === tectonicIds[i]) {
            return { level: 12, radiusTiles: 5.4, type: 'tectonic' };
        }
    }
    return null;
}

// Tiny offscreen canvas for pixel-per-tile light grid upscaling (zero-GC)
let lightGridCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
let lightGridCtx = lightGridCanvas ? lightGridCanvas.getContext('2d') : null;
let lightGridImageData = null;
let lightGridBuf32 = null;
let _lastLightGridW = 0;
let _lastLightGridH = 0;
let _lastLightingMs = 0;

// Precomputed gamma curve LUT (257 entries for normalized 0..1 combined light)
const DARK_GAMMA_LUT = new Float32Array(257);
for (let i = 0; i <= 256; i++) {
    DARK_GAMMA_LUT[i] = Math.max(0, 1.0 - Math.pow(i / 256, 0.92));
}

// Column cache for BFS neighbor lookups (avoids nested curWorld[x]?.[y] chains)
const bfsColCache = new Array(256);

// Cached static light frame signature
let _cachedEpoch = -1;
let _cachedMinX = -9999, _cachedMaxX = -9999, _cachedMinY = -9999, _cachedMaxY = -9999;
let _cachedPlayerTileX = -9999, _cachedPlayerTileY = -9999, _cachedPlayerEmit = -1;
let _cachedRemoteSig = '';
let _cachedFurnaceSig = -1;
let _cachedLavaCount = -1;
let _cachedSurfaceDarkness = -1;
let _cachedNightVision = -1;
let _cachedGloomBlind = -1;
let _cachedPerfMode = null;
let _cachedStaticGlows = [];
let _skyLeafFirstY = new Int16Array(0);

export function getLastLightingMs() {
    return _lastLightingMs;
}

function ensureLightGridBuffers(w, h) {
    if (!lightGridCanvas || !lightGridCtx) return false;
    if (w <= 0 || h <= 0) return false;
    if (_lastLightGridW !== w || _lastLightGridH !== h || !lightGridImageData) {
        lightGridCanvas.width = w;
        lightGridCanvas.height = h;
        lightGridImageData = lightGridCtx.createImageData(w, h);
        lightGridBuf32 = new Uint32Array(lightGridImageData.data.buffer);
        _lastLightGridW = w;
        _lastLightGridH = h;
        _cachedMinX = -9999;
    }
    return true;
}

function updateColumnSkyLut(gx, col, worldH) {
    if (_skyLeafFirstY.length < WORLD_WIDTH) {
        _skyLeafFirstY = new Int16Array(WORLD_WIDTH);
        _skyLeafFirstY.fill(-1);
    }
    let roofY = worldH;
    let firstLeaf = -1;
    if (col) {
        for (let y = 0; y < worldH; y++) {
            const abs = BLOCK_SKY_ABSORB[col[y] || 0];
            if (abs >= 4) {
                roofY = y;
                break;
            }
            if (abs === 2 && firstLeaf === -1) {
                firstLeaf = y;
            }
        }
    }
    skyCeilingY[gx] = roofY;
    _skyLeafFirstY[gx] = firstLeaf;
    skyColDirty[gx] = 0;
}

function runBFS(grid, w, h, tail, curWorld, gMinX, gMinY, absorbTable) {
    for (let lx = 0; lx < w; lx++) {
        bfsColCache[lx] = curWorld[gMinX + lx] || null;
    }
    let head = 0;
    while (head < tail) {
        const idx = lightQueue[head++];
        const lvl = grid[idx];
        if (lvl <= 1) continue;

        const lx = idx % w;
        const ly = (idx / w) | 0;
        const gy = gMinY + ly;

        if (lx > 0) {
            const nIdx = idx - 1;
            const colL = bfsColCache[lx - 1];
            const blk = colL ? (colL[gy] || 0) : 0;
            const nLvl = lvl - (absorbTable[blk] || 1);
            if (nLvl > grid[nIdx]) {
                grid[nIdx] = nLvl;
                lightQueue[tail++] = nIdx;
            }
        }
        if (lx < w - 1) {
            const nIdx = idx + 1;
            const colR = bfsColCache[lx + 1];
            const blk = colR ? (colR[gy] || 0) : 0;
            const nLvl = lvl - (absorbTable[blk] || 1);
            if (nLvl > grid[nIdx]) {
                grid[nIdx] = nLvl;
                lightQueue[tail++] = nIdx;
            }
        }
        const colC = bfsColCache[lx];
        if (ly > 0) {
            const nIdx = idx - w;
            const blk = colC ? (colC[gy - 1] || 0) : 0;
            const nLvl = lvl - (absorbTable[blk] || 1);
            if (nLvl > grid[nIdx]) {
                grid[nIdx] = nLvl;
                lightQueue[tail++] = nIdx;
            }
        }
        if (ly < h - 1) {
            const nIdx = idx + w;
            const blk = colC ? (colC[gy + 1] || 0) : 0;
            const nLvl = lvl - (absorbTable[blk] || 1);
            if (nLvl > grid[nIdx]) {
                grid[nIdx] = nLvl;
                lightQueue[tail++] = nIdx;
            }
        }
    }
}

/**
 * Fast TypedArray BFS lighting pass + held dynamic light + bloom glow pass.
 */
export function computeAndRenderLighting(targetCtx, camX, camY, viewW, viewH, startCol, endCol, startRow, endRow, visibleFluids, extraLightSources) {
    const t0 = performance.now();
    const curAdvanced = (typeof window !== 'undefined' && window.advancedGraphics !== undefined) ? window.advancedGraphics : advancedGraphics;
    if (!curAdvanced || !targetCtx) {
        _lastLightingMs = 0;
        return;
    }

    if (!_tablesInitialized) {
        refreshLightBlockTables();
    }

    const curWorld = (typeof window !== 'undefined' && window.world) ? window.world : world;
    if (!curWorld) {
        _lastLightingMs = 0;
        return;
    }

    const curIDS = (typeof window !== 'undefined' && window.IDS) ? window.IDS : IDS;
    const curTime = (typeof window !== 'undefined' && window.timeOfDay !== undefined) ? window.timeOfDay : timeOfDay;
    const curPlayer = (typeof window !== 'undefined' && window.player) ? window.player : player;
    const curInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
    const curHotbarIdx = (typeof window !== 'undefined' && window.selectedHotbarIndex !== undefined) ? window.selectedHotbarIndex : selectedHotbarIndex;
    const curFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
    const curRemotes = (typeof window !== 'undefined' && window.remotePlayers) ? window.remotePlayers : remotePlayers;
    const curPerfMode = (typeof window !== 'undefined' && !!window.performanceMode);

    // Clamp grid bounds around visible viewport + margin
    const gMinX = Math.max(0, startCol - LIGHT_MARGIN);
    const gMaxX = Math.min(WORLD_WIDTH - 1, endCol + LIGHT_MARGIN);
    const gMinY = Math.max(0, startRow - LIGHT_MARGIN);
    const gMaxY = Math.min(WORLD_HEIGHT - 1, endRow + LIGHT_MARGIN);

    let gridW = gMaxX - gMinX + 1;
    let gridH = gMaxY - gMinY + 1;
    if (gridW > MAX_LIGHT_W) gridW = MAX_LIGHT_W;
    if (gridH > MAX_LIGHT_H) gridH = MAX_LIGHT_H;
    const totalCells = gridW * gridH;
    if (totalCells <= 0 || !ensureLightGridBuffers(gridW, gridH)) {
        _lastLightingMs = 0;
        return;
    }

    // Player held light & aura check
    let playerEmit = 0;
    let bestHeld = null;
    let pxTile = -1, pyTile = -1;
    if (curPlayer) {
        const mainItem = curInv ? curInv[curHotbarIdx] : null;
        const offItem = curInv ? curInv[27] : null;
        const mainLight = mainItem ? getHeldItemLight(mainItem.id) : null;
        const offLight = offItem ? getHeldItemLight(offItem.id) : null;
        bestHeld = (!mainLight) ? offLight : (!offLight ? mainLight : (offLight.level > mainLight.level ? offLight : mainLight));
        playerEmit = bestHeld ? bestHeld.level : 0;
        if (typeof curPlayer.isWearingFullTectoniteArmor === 'function' && curPlayer.isWearingFullTectoniteArmor()) {
            playerEmit = Math.max(playerEmit, 11);
        }
        const rxP = curPlayer.renderX !== undefined ? curPlayer.renderX : curPlayer.x;
        const ryP = curPlayer.renderY !== undefined ? curPlayer.renderY : curPlayer.y;
        pxTile = Math.floor((rxP + (curPlayer.width || 24) * 0.5) / TILE_SIZE);
        pyTile = Math.floor((ryP + (curPlayer.height || 48) * 0.45) / TILE_SIZE);
    }

    let litFurnaceSig = 0;
    if (Array.isArray(curFurnaces)) {
        for (let i = 0; i < curFurnaces.length; i++) {
            const f = curFurnaces[i];
            if (f && f.burnTime > 0) litFurnaceSig += (f.x * 73856093 ^ f.y * 19349663);
        }
    }

    let remoteSig = '';
    if (curRemotes) {
        for (const rpId in curRemotes) {
            const rp = curRemotes[rpId];
            if (!rp || rp.isDead || rp.isDisconnected || (rp.lastSeenLocalTime && Date.now() - rp.lastSeenLocalTime > 12000)) continue;
            const rpLight = getHeldItemLight(rp.heldItem);
            if (!rpLight) continue;
            const rx = rp.renderX !== undefined ? rp.renderX : (rp.x || 0);
            const ry = rp.renderY !== undefined ? rp.renderY : (rp.y || 0);
            remoteSig += `${rpId}:${Math.floor((rx + 20) / TILE_SIZE)},${Math.floor((ry + 20) / TILE_SIZE)},${rpLight.level};`;
        }
    }

    let lavaCount = 0;
    if (Array.isArray(visibleFluids)) {
        for (let i = 0; i < visibleFluids.length; i++) {
            const vf = visibleFluids[i];
            if (vf && vf.type === curIDS.LAVA) lavaCount++;
            else if (vf && vf.fluid && vf.fluid.type === curIDS.LAVA) lavaCount++;
        }
    }

    // Check surface darkness + buffs
    let surfaceDarkness = 0;
    if (curTime > 0.58 && curTime <= 0.68) surfaceDarkness = (curTime - 0.58) * 8;
    else if (curTime > 0.68 && curTime <= 0.90) surfaceDarkness = 0.80;
    else if (curTime > 0.90) surfaceDarkness = 0.80 - ((curTime - 0.90) * 8);
    surfaceDarkness = Math.max(0, Math.min(0.84, surfaceDarkness));

    const wSys = (typeof window !== 'undefined' && window.weatherSystem) ? window.weatherSystem : null;
    if (wSys && wSys.stormDim > 0) {
        surfaceDarkness = Math.min(0.86, Math.max(surfaceDarkness, surfaceDarkness + wSys.stormDim * (1 - surfaceDarkness)));
    }

    const skyScale = 1.0 - surfaceDarkness;
    const nightVisionBoost = (curPlayer && ((typeof curPlayer.hasBuff === 'function' && curPlayer.hasBuff('night_vision')) || (curPlayer.statusBuffs && curPlayer.statusBuffs.night_vision > 0))) ? 0.52 : 0;
    const gloomBlind = (curPlayer && curPlayer.gloomBlindTimer > 0) ? 0.35 : 0;
    const maxDarknessAlpha = 0.975;

    const boundsChanged = (gMinX !== _cachedMinX || gMaxX !== _cachedMaxX || gMinY !== _cachedMinY || gMaxY !== _cachedMaxY);
    const hasExtraDynamic = Array.isArray(extraLightSources) && extraLightSources.length > 0;
    const playerMovedWithLight = (playerEmit > 0 && (pxTile !== _cachedPlayerTileX || pyTile !== _cachedPlayerTileY)) || (playerEmit !== _cachedPlayerEmit);
    const bfsDirty = lightCacheDirty || boundsChanged || _cachedEpoch !== worldCacheEpoch || playerMovedWithLight ||
                     litFurnaceSig !== _cachedFurnaceSig || remoteSig !== _cachedRemoteSig ||
                     lavaCount !== _cachedLavaCount || _cachedPerfMode !== curPerfMode || hasExtraDynamic;

    const bufDirty = bfsDirty ||
                     Math.abs(surfaceDarkness - _cachedSurfaceDarkness) > 0.0025 ||
                     nightVisionBoost !== _cachedNightVision ||
                     Math.abs(gloomBlind - _cachedGloomBlind) > 0.0025;

    const glowSources = extraLightSources || [];
    const glowSrcInitialLen = glowSources.length;

    if (bfsDirty) {
        skyLightGrid.fill(0, 0, totalCells);
        blockLightGrid.fill(0, 0, totalCells);

        // 1. Sky-raycast column seeding (O(1) via skyCeilingY LUT when cached!)
        let skyTail = 0;
        for (let lx = 0; lx < gridW; lx++) {
            const gx = gMinX + lx;
            const col = curWorld[gx];
            if (!col) continue;

            if (skyColDirty[gx]) {
                updateColumnSkyLut(gx, col, WORLD_HEIGHT);
            }

            const roofY = skyCeilingY[gx];
            if (roofY < gMinY) continue; // Column already sealed above viewport

            let topSky = 15;
            const firstLeaf = _skyLeafFirstY.length > gx ? _skyLeafFirstY[gx] : -1;
            if (firstLeaf >= 0 && firstLeaf < gMinY) {
                for (let y = firstLeaf; y < gMinY; y++) {
                    if (BLOCK_SKY_ABSORB[col[y] || 0] === 2 && topSky > 11) topSky -= 1;
                }
            }

            for (let ly = 0; ly < gridH; ly++) {
                const gy = gMinY + ly;
                const b = col[gy] || 0;
                const abs = BLOCK_SKY_ABSORB[b];
                if (abs >= 4) {
                    const idx = ly * gridW + lx;
                    skyLightGrid[idx] = Math.max(6, topSky - 2);
                    lightQueue[skyTail++] = idx;
                    break;
                }
                const idx = ly * gridW + lx;
                skyLightGrid[idx] = topSky;
                if (ly > 0) {
                    lightQueue[skyTail++] = idx;
                }
                if (abs === 2 && topSky > 9) topSky -= 1;
            }
        }

        runBFS(skyLightGrid, gridW, gridH, skyTail, curWorld, gMinX, gMinY, BLOCK_SKY_ABSORB);

        // 2. Seed block emitters
        let blockTail = 0;
        _cachedStaticGlows.length = 0;

        for (let lx = 0; lx < gridW; lx++) {
            const gx = gMinX + lx;
            const col = curWorld[gx];
            if (!col) continue;
            const inViewX = (gx >= startCol - 2 && gx <= endCol + 2);

            for (let ly = 0; ly < gridH; ly++) {
                const gy = gMinY + ly;
                const b = col[gy] || 0;
                const emit = BLOCK_LIGHT_EMIT[b];

                if (emit > 0) {
                    const idx = ly * gridW + lx;
                    if (emit > blockLightGrid[idx]) {
                        blockLightGrid[idx] = emit;
                        lightQueue[blockTail++] = idx;
                    }
                    if (inViewX && gy >= startRow - 2 && gy <= endRow + 2 && !curPerfMode) {
                        const cx = gx * TILE_SIZE + TILE_SIZE * 0.5;
                        const cy = gy * TILE_SIZE + TILE_SIZE * 0.5;
                        if (b === curIDS.TORCH) {
                            _cachedStaticGlows.push({ x: cx, y: cy, type: 'torch', gridX: gx, gridY: gy });
                        } else if (b === curIDS.GLOOM_LANTERN || b === curIDS.LANTERN) {
                            _cachedStaticGlows.push({ x: cx, y: cy, type: 'lantern' });
                        } else if (b === curIDS.PRISM_CRYSTAL) {
                            _cachedStaticGlows.push({ x: cx, y: cy, type: 'prism' });
                        } else if (b === curIDS.GLOW_SPORE_CAP || b === curIDS.GLOW_MOSS) {
                            _cachedStaticGlows.push({ x: cx, y: cy, type: 'spore' });
                        } else if (b === (curIDS.TECTONIC_FORGE ?? curIDS.TECTONITE_FORGE)) {
                            _cachedStaticGlows.push({ x: cx, y: cy, type: 'tectonic' });
                        }
                    }
                }
            }
        }

        // Flowing / surface lava in visibleFluids (supports both fast tuples and legacy objects)
        if (Array.isArray(visibleFluids)) {
            for (let i = 0; i < visibleFluids.length; i++) {
                const vf = visibleFluids[i];
                if (!vf) continue;
                const isLava = vf.type === curIDS.LAVA || (vf.fluid && vf.fluid.type === curIDS.LAVA);
                if (!isLava) continue;
                const fx = vf.fluidX;
                const fy = vf.fluidY;
                const lx = fx - gMinX;
                const ly = fy - gMinY;
                if (lx >= 0 && lx < gridW && ly >= 0 && ly < gridH) {
                    const idx = ly * gridW + lx;
                    if (13 > blockLightGrid[idx]) {
                        blockLightGrid[idx] = 13;
                        lightQueue[blockTail++] = idx;
                    }
                }
                if (!curPerfMode && (((fx + fy) & 1) === 0) && (!fabulousGraphics || fabulousConfig.lavaGlow)) {
                    _cachedStaticGlows.push({ x: fx * TILE_SIZE + TILE_SIZE * 0.5, y: fy * TILE_SIZE + TILE_SIZE * 0.5, type: 'lava' });
                }
            }
        }

        // Lit furnaces
        if (Array.isArray(curFurnaces)) {
            for (let i = 0; i < curFurnaces.length; i++) {
                const f = curFurnaces[i];
                if (!f || f.burnTime <= 0) continue;
                const lx = f.x - gMinX;
                const ly = f.y - gMinY;
                if (lx >= 0 && lx < gridW && ly >= 0 && ly < gridH) {
                    const idx = ly * gridW + lx;
                    if (14 > blockLightGrid[idx]) {
                        blockLightGrid[idx] = 14;
                        lightQueue[blockTail++] = idx;
                    }
                    if (!curPerfMode) {
                        _cachedStaticGlows.push({ x: f.x * TILE_SIZE + TILE_SIZE * 0.5, y: f.y * TILE_SIZE + TILE_SIZE * 0.5, type: 'furnace', obj: f });
                    }
                }
            }
        }

        // Player held light
        if (curPlayer && playerEmit > 0) {
            const lx = pxTile - gMinX;
            const ly = pyTile - gMinY;
            if (lx >= 0 && lx < gridW && ly >= 0 && ly < gridH) {
                const idx = ly * gridW + lx;
                if (playerEmit > blockLightGrid[idx]) {
                    blockLightGrid[idx] = playerEmit;
                    lightQueue[blockTail++] = idx;
                }
            }
        }

        // Remote players held lights
        if (curRemotes) {
            for (const rpId in curRemotes) {
                const rp = curRemotes[rpId];
                if (!rp || rp.isDead || rp.isDisconnected || (rp.lastSeenLocalTime && Date.now() - rp.lastSeenLocalTime > 12000)) continue;
                const rpLight = getHeldItemLight(rp.heldItem);
                if (!rpLight) continue;
                const rx = rp.renderX !== undefined ? rp.renderX : (rp.x || 0);
                const ry = rp.renderY !== undefined ? rp.renderY : (rp.y || 0);
                const lx = Math.floor((rx + TILE_SIZE * 0.5) / TILE_SIZE) - gMinX;
                const ly = Math.floor((ry + TILE_SIZE * 0.5) / TILE_SIZE) - gMinY;
                if (lx >= 0 && lx < gridW && ly >= 0 && ly < gridH) {
                    const idx = ly * gridW + lx;
                    if (rpLight.level > blockLightGrid[idx]) {
                        blockLightGrid[idx] = rpLight.level;
                        lightQueue[blockTail++] = idx;
                    }
                }
            }
        }

        runBFS(blockLightGrid, gridW, gridH, blockTail, curWorld, gMinX, gMinY, BLOCK_LIGHT_ABSORB);

        _cachedEpoch = worldCacheEpoch;
        _cachedMinX = gMinX; _cachedMaxX = gMaxX;
        _cachedMinY = gMinY; _cachedMaxY = gMaxY;
        _cachedPlayerTileX = pxTile; _cachedPlayerTileY = pyTile; _cachedPlayerEmit = playerEmit;
        _cachedRemoteSig = remoteSig;
        _cachedFurnaceSig = litFurnaceSig;
        _cachedLavaCount = lavaCount;
        _cachedPerfMode = curPerfMode;
        clearLightCacheDirty();
    }

    if (bufDirty) {
        // 4. Fill Uint32Array lightmap buffer via precomputed gamma LUT (0 Math.pow calls!)
        const baseBGR = 0x000C0302;
        const skyStep = skyScale / 15;
        const inv15 = 1 / 15;
        for (let i = 0; i < totalCells; i++) {
            const skyLit = skyLightGrid[i] * skyStep;
            const blkLit = blockLightGrid[i] * inv15;
            let combined = skyLit > blkLit ? skyLit : blkLit;
            if (nightVisionBoost > 0 && combined < nightVisionBoost) combined = nightVisionBoost;
            const lutIdx = Math.min(256, Math.max(0, (combined * 256) | 0));
            const darkRatio = DARK_GAMMA_LUT[lutIdx];
            const alphaByte = Math.round(Math.min(maxDarknessAlpha, darkRatio * maxDarknessAlpha + gloomBlind) * 255);
            lightGridBuf32[i] = (alphaByte << 24) | baseBGR;
        }
        lightGridCtx.putImageData(lightGridImageData, 0, 0);
        _cachedSurfaceDarkness = surfaceDarkness;
        _cachedNightVision = nightVisionBoost;
        _cachedGloomBlind = gloomBlind;
    }

    // Merge cached static glows + smooth 120fps player/remote glows
    if (!curPerfMode && (curAdvanced || fabulousGraphics)) {
        for (let i = 0; i < _cachedStaticGlows.length; i++) {
            glowSources.push(_cachedStaticGlows[i]);
        }
        if (curPlayer && bestHeld) {
            const rxP = curPlayer.renderX !== undefined ? curPlayer.renderX : curPlayer.x;
            const ryP = curPlayer.renderY !== undefined ? curPlayer.renderY : curPlayer.y;
            glowSources.push({
                x: rxP + (curPlayer.width || 24) * 0.5,
                y: ryP + (curPlayer.height || 48) * 0.45,
                type: bestHeld.type === 'torch' ? 'player_torch' : bestHeld.type
            });
        }
        if (curRemotes) {
            for (const rpId in curRemotes) {
                const rp = curRemotes[rpId];
                if (!rp || rp.isDead || rp.isDisconnected || (rp.lastSeenLocalTime && Date.now() - rp.lastSeenLocalTime > 12000)) continue;
                const rpLight = getHeldItemLight(rp.heldItem);
                if (!rpLight) continue;
                const rx = rp.renderX !== undefined ? rp.renderX : (rp.x || 0);
                const ry = rp.renderY !== undefined ? rp.renderY : (rp.y || 0);
                glowSources.push({
                    x: rx + TILE_SIZE * 0.5,
                    y: ry + TILE_SIZE * 0.5,
                    type: rpLight.type === 'torch' ? 'remote_torch' : rpLight.type
                });
            }
        }
    }

    const fullbright = (typeof window !== 'undefined' && window.devCheats && window.devCheats.fullbright);
    if (!fullbright) {
        const destX = Math.round(gMinX * TILE_SIZE - camX);
        const destY = Math.round(gMinY * TILE_SIZE - camY);
        const destW = gridW * TILE_SIZE;
        const destH = gridH * TILE_SIZE;

        const prevSmooth = targetCtx.imageSmoothingEnabled;
        targetCtx.imageSmoothingEnabled = !curPerfMode;
        targetCtx.drawImage(lightGridCanvas, destX, destY, destW, destH);
        targetCtx.imageSmoothingEnabled = prevSmooth;

        // Lightning flash override when thunderstorm flashes
        if (wSys && wSys.lightningFlash > 0.01) {
            targetCtx.fillStyle = `rgba(224, 242, 254, ${(wSys.lightningFlash * 0.45).toFixed(3)})`;
            targetCtx.fillRect(0, 0, viewW, viewH);
        }
    }

    // 5. Additive glow aura blooms (skipped in Performance Mode)
    if (!curPerfMode && (curAdvanced || fabulousGraphics) && glowSources.length > 0) {
        targetCtx.save();
        targetCtx.imageSmoothingEnabled = false;
        targetCtx.globalCompositeOperation = 'lighter';
        const glowR = TILE_SIZE * 1.7;
        const glowD = glowR * 2;
        const showBloom = fabulousGraphics && fabulousConfig.bloomAura && cachedBloomAuraCanvas;

        for (let i = 0; i < glowSources.length; i++) {
            const ls = glowSources[i];
            const gx = Math.round(ls.x - camX);
            const gy = Math.round(ls.y - camY);
            if (gx < -glowR || gx > viewW + glowR || gy < -glowR || gy > viewH + glowR) continue;

            if (ls.type === 'torch' || ls.type === 'player_torch' || ls.type === 'remote_torch') {
                if (cachedTorchGlowCanvas) targetCtx.drawImage(cachedTorchGlowCanvas, gx - glowR, gy - glowR, glowD, glowD);
                targetCtx.fillStyle = 'rgba(255, 235, 160, 0.34)';
                targetCtx.fillRect((gx - 3) | 0, (gy - 3) | 0, 6, 6);
                if (showBloom) {
                    const bR = Math.round(glowR * 1.4);
                    targetCtx.drawImage(cachedBloomAuraCanvas, gx - bR, gy - bR, bR * 2, bR * 2);
                }
            } else if (ls.type === 'furnace') {
                if (cachedTorchGlowCanvas) targetCtx.drawImage(cachedTorchGlowCanvas, gx - glowR, gy - glowR, glowD, glowD);
                if (showBloom) {
                    const bR = Math.round(glowR * 1.3);
                    targetCtx.drawImage(cachedBloomAuraCanvas, gx - bR, gy - bR, bR * 2, bR * 2);
                }
            } else if (ls.type === 'lava') {
                if (cachedLavaGlowCanvas) targetCtx.drawImage(cachedLavaGlowCanvas, gx - glowR, gy - glowR, glowD, glowD);
            } else if (ls.type === 'tectonic') {
                if (cachedTectonicGlowCanvas) targetCtx.drawImage(cachedTectonicGlowCanvas, gx - glowR * 1.25, gy - glowR * 1.25, glowD * 1.25, glowD * 1.25);
            } else if (ls.type === 'prism') {
                if (cachedPrismGlowCanvas) targetCtx.drawImage(cachedPrismGlowCanvas, gx - glowR * 1.15, gy - glowR * 1.15, glowD * 1.15, glowD * 1.15);
            } else if (ls.type === 'spore') {
                if (cachedSporeGlowCanvas) targetCtx.drawImage(cachedSporeGlowCanvas, gx - glowR, gy - glowR, glowD, glowD);
            } else if (ls.type === 'lantern' || ls.type === 'gloom_lantern' || ls.type === 'remote_lantern') {
                if (cachedTorchGlowCanvas) targetCtx.drawImage(cachedTorchGlowCanvas, gx - glowR * 1.3, gy - glowR * 1.3, glowD * 1.3, glowD * 1.3);
                targetCtx.fillStyle = 'rgba(103, 232, 249, 0.35)';
                targetCtx.fillRect((gx - 4) | 0, (gy - 4) | 0, 8, 8);
            }
        }
        targetCtx.restore();
    }

    // Trim transient glow sources if caller passed a scratch array
    if (extraLightSources && glowSources.length > glowSrcInitialLen) {
        glowSources.length = glowSrcInitialLen;
    }

    _lastLightingMs = performance.now() - t0;
}

// Global Window Registration for cross-module compatibility
if (typeof window !== 'undefined') {
    window.LIGHT_SCALE = LIGHT_SCALE;
    window.lightCanvas = lightCanvas;
    window.lightCtx = lightCtx;
    window.cachedLightVignette = cachedLightVignette;
    window.cachedVignetteW = cachedVignetteW;
    window.cachedVignetteH = cachedVignetteH;
    window.updateCachedVignette = updateCachedVignette;
    window.cachedCeilingAO = cachedCeilingAO;
    window.cachedLeftWallAO = cachedLeftWallAO;
    window.cachedRightWallAO = cachedRightWallAO;
    window.cachedCornerAOTopLeft = cachedCornerAOTopLeft;
    window.cachedCornerAOTopRight = cachedCornerAOTopRight;
    window.cachedOverhangShadow = cachedOverhangShadow;
    window.generatePixelArtLightStamp = generatePixelArtLightStamp;
    window.cachedTorchLightCanvas = cachedTorchLightCanvas;
    window.cachedTorchGlowCanvas = cachedTorchGlowCanvas;
    window.cachedLavaGlowCanvas = cachedLavaGlowCanvas;
    window.cachedBloomAuraCanvas = cachedBloomAuraCanvas;
    window.cachedTectonicGlowCanvas = cachedTectonicGlowCanvas;
    window.cachedPrismGlowCanvas = cachedPrismGlowCanvas;
    window.cachedSporeGlowCanvas = cachedSporeGlowCanvas;
    window.refreshLightBlockTables = refreshLightBlockTables;
    window.getHeldItemLight = getHeldItemLight;
    window.computeAndRenderLighting = computeAndRenderLighting;
    window.getLastLightingMs = getLastLightingMs;
}
