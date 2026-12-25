// =============================================================================
// WEBCRAFT 2D - WORLD SPATIAL CACHES (js/world/worldcache.js)
// Zero-allocation typed arrays for fluids, tree wood flags, chunk invalidation,
// and column sky-ceiling lookup tables to sustain 120fps rendering.
// =============================================================================

import { IDS } from '../core/constants.js';

export const CHUNK_TILES = 16;

let cacheWidth = 0;
let cacheHeight = 0;
let chunkCols = 0;
let chunkRows = 0;

export let fluidGrid = new Uint16Array(0);
export let treeWoodGrid = new Uint8Array(0);
export let terrainChunkVer = new Uint32Array(0);
export let skyCeilingY = new Int16Array(0);
export let skyColDirty = new Uint8Array(0);

export let worldCacheEpoch = 1;
export let lightCacheDirty = true;

// Shared immutable descriptors for common source blocks (zero GC in getFluid)
const WATER_SOURCE_STATIC = Object.freeze({ type: IDS.WATER, level: 0, source: true, falling: false });
const WATER_SOURCE_FALLING = Object.freeze({ type: IDS.WATER, level: 0, source: true, falling: true });
const LAVA_SOURCE_STATIC = Object.freeze({ type: IDS.LAVA, level: 0, source: true, falling: false });
const LAVA_SOURCE_FALLING = Object.freeze({ type: IDS.LAVA, level: 0, source: true, falling: true });

export function ensureWorldCaches(w, h) {
    const width = (w | 0) > 0 ? (w | 0) : 1280;
    const height = (h | 0) > 0 ? (h | 0) : 320;
    if (width === cacheWidth && height === cacheHeight && fluidGrid.length === width * height) {
        return;
    }
    cacheWidth = width;
    cacheHeight = height;
    const total = width * height;
    fluidGrid = new Uint16Array(total);
    treeWoodGrid = new Uint8Array(total);
    chunkCols = Math.ceil(width / CHUNK_TILES);
    chunkRows = Math.ceil(height / CHUNK_TILES);
    terrainChunkVer = new Uint32Array(chunkCols * chunkRows);
    terrainChunkVer.fill(1);
    skyCeilingY = new Int16Array(width);
    skyColDirty = new Uint8Array(width);
    skyColDirty.fill(1);
    lightCacheDirty = true;
    worldCacheEpoch++;
}

export function getCacheDims() {
    return { width: cacheWidth, height: cacheHeight, chunkCols, chunkRows };
}

export function markLightCacheDirty() {
    lightCacheDirty = true;
}

export function clearLightCacheDirty() {
    lightCacheDirty = false;
}

export function invalidateAllWorldCaches() {
    worldCacheEpoch++;
    if (terrainChunkVer.length > 0) {
        for (let i = 0; i < terrainChunkVer.length; i++) terrainChunkVer[i]++;
    }
    if (skyColDirty.length > 0) skyColDirty.fill(1);
    lightCacheDirty = true;
}

export function invalidateWorldTile(gx, gy) {
    if (gx < 0 || gx >= cacheWidth || gy < 0 || gy >= cacheHeight) return;
    skyColDirty[gx] = 1;
    lightCacheDirty = true;
    const cx = gx >> 4;
    const cy = gy >> 4;
    if (chunkCols <= 0 || chunkRows <= 0) return;
    const baseIdx = cx * chunkRows + cy;
    if (baseIdx < terrainChunkVer.length) terrainChunkVer[baseIdx]++;
    // Also bump adjacent chunk borders so chests/beds/AO redraw immediately
    const lx = gx & 15;
    const ly = gy & 15;
    if (lx === 0 && cx > 0) terrainChunkVer[(cx - 1) * chunkRows + cy]++;
    else if (lx === 15 && cx + 1 < chunkCols) terrainChunkVer[(cx + 1) * chunkRows + cy]++;
    if (ly === 0 && cy > 0) terrainChunkVer[cx * chunkRows + (cy - 1)]++;
    else if (ly === 15 && cy + 1 < chunkRows) terrainChunkVer[cx * chunkRows + (cy + 1)]++;
}

export function getChunkVersion(cx, cy) {
    if (cx < 0 || cy < 0 || cx >= chunkCols || cy >= chunkRows) return 0;
    return terrainChunkVer[cx * chunkRows + cy];
}

export function packFluidObj(obj) {
    if (!obj) return 0;
    const tCode = obj.type === IDS.WATER ? 1 : (obj.type === IDS.LAVA ? 2 : 3);
    const lvl = (obj.level | 0) & 0xF;
    const srcBit = obj.source ? 64 : 0;
    const fallBit = obj.falling ? 128 : 0;
    return tCode | (lvl << 2) | srcBit | fallBit;
}

export function setFluidGridCell(gx, gy, obj) {
    if (gx < 0 || gx >= cacheWidth || gy < 0 || gy >= cacheHeight) return;
    fluidGrid[gx * cacheHeight + gy] = obj ? packFluidObj(obj) : 0;
    skyColDirty[gx] = 1;
    lightCacheDirty = true;
}

export function getFluidPacked(gx, gy) {
    if (gx < 0 || gx >= cacheWidth || gy < 0 || gy >= cacheHeight) return 0;
    return fluidGrid[gx * cacheHeight + gy];
}

export function unpackFluidType(packed) {
    const t = packed & 3;
    return t === 1 ? IDS.WATER : (t === 2 ? IDS.LAVA : 0);
}

export function getCommonSourceFluid(packed) {
    const t = packed & 3;
    if (t === 1) return (packed & 128) ? WATER_SOURCE_FALLING : WATER_SOURCE_STATIC;
    if (t === 2) return (packed & 128) ? LAVA_SOURCE_FALLING : LAVA_SOURCE_STATIC;
    return null;
}

export function rebuildFluidGridFromState(fluidsMap, worldArr, w, h) {
    ensureWorldCaches(w, h);
    fluidGrid.fill(0);
    if (worldArr) {
        const wLen = Math.min(cacheWidth, worldArr.length);
        for (let x = 0; x < wLen; x++) {
            const col = worldArr[x];
            if (!col) continue;
            const colOff = x * cacheHeight;
            const hLen = Math.min(cacheHeight, col.length);
            for (let y = 0; y < hLen; y++) {
                const blk = col[y];
                if (blk === IDS.WATER) fluidGrid[colOff + y] = 1 | 64; // type=1, level=0, source=1
                else if (blk === IDS.LAVA) fluidGrid[colOff + y] = 2 | 64;
            }
        }
    }
    if (fluidsMap && typeof fluidsMap.forEach === 'function') {
        fluidsMap.forEach((fObj, key) => {
            if (!fObj) return;
            let fx = fObj.x;
            let fy = fObj.y;
            if ((fx === undefined || fy === undefined) && typeof key === 'string') {
                const idx = key.indexOf('_');
                if (idx > 0) {
                    fx = parseInt(key.slice(0, idx), 10);
                    fy = parseInt(key.slice(idx + 1), 10);
                }
            }
            if (fx >= 0 && fx < cacheWidth && fy >= 0 && fy < cacheHeight) {
                fluidGrid[fx * cacheHeight + fy] = packFluidObj(fObj);
            }
        });
    }
}

export function setTreeWoodBit(gx, gy, isNonCollidable) {
    if (gx < 0 || gx >= cacheWidth || gy < 0 || gy >= cacheHeight) return;
    treeWoodGrid[gx * cacheHeight + gy] = isNonCollidable ? 1 : 0;
}

export function hasTreeWoodBit(gx, gy) {
    if (gx < 0 || gx >= cacheWidth || gy < 0 || gy >= cacheHeight) return false;
    return treeWoodGrid[gx * cacheHeight + gy] !== 0;
}

export function rebuildTreeWoodGrid(treeWoodSet, w, h) {
    ensureWorldCaches(w, h);
    treeWoodGrid.fill(0);
    if (!treeWoodSet || typeof treeWoodSet.forEach !== 'function') return;
    treeWoodSet.forEach(key => {
        if (typeof key !== 'string') return;
        const idx = key.indexOf('_');
        if (idx > 0) {
            const tx = parseInt(key.slice(0, idx), 10);
            const ty = parseInt(key.slice(idx + 1), 10);
            if (tx >= 0 && tx < cacheWidth && ty >= 0 && ty < cacheHeight) {
                treeWoodGrid[tx * cacheHeight + ty] = 1;
            }
        }
    });
}

function setKeyBit(key, val) {
    if (typeof key !== 'string' || cacheHeight <= 0) return;
    const idx = key.indexOf('_');
    if (idx > 0) {
        const tx = parseInt(key.slice(0, idx), 10);
        const ty = parseInt(key.slice(idx + 1), 10);
        if (tx >= 0 && tx < cacheWidth && ty >= 0 && ty < cacheHeight) {
            treeWoodGrid[tx * cacheHeight + ty] = val ? 1 : 0;
        }
    }
}

export class SyncedTreeWoodSet extends Set {
    constructor(iterable) {
        super(iterable);
    }
    add(value) {
        super.add(value);
        setKeyBit(value, true);
        return this;
    }
    delete(value) {
        const res = super.delete(value);
        if (res) setKeyBit(value, false);
        return res;
    }
    clear() {
        super.clear();
        if (treeWoodGrid.length > 0) treeWoodGrid.fill(0);
    }
}

export function wrapTreeWoodSet(inputSet) {
    const wrapped = (inputSet instanceof SyncedTreeWoodSet) ? inputSet : new SyncedTreeWoodSet(inputSet || []);
    rebuildTreeWoodGrid(wrapped, cacheWidth || 1280, cacheHeight || 320);
    return wrapped;
}

if (typeof window !== 'undefined') {
    window.invalidateWorldTile = invalidateWorldTile;
    window.invalidateAllWorldCaches = invalidateAllWorldCaches;
    window.markLightCacheDirty = markLightCacheDirty;
}
