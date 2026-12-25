
export let canvas = typeof document !== 'undefined' ? document.getElementById('gameCanvas') : null;
export let ctx = canvas ? canvas.getContext('2d', { alpha: false }) : null;

// =============================================================================
// WEBCRAFT 2D - MASTER WORLD RENDERER (js/rendering/renderer.js)
// Main canvas render pipeline: tiles, entities, lighting blend, FX & HUD overlays
// =============================================================================

import {
    IDS, TILE_SIZE, BED_LENGTH, CAVE_SKY_START_TILES, isTool,
    HARDNESS, REACH, WATER_FLOW_MAX, LAVA_FLOW_MAX
} from '../core/constants.js';

import {
    mouse, world, backgroundWorld, surfaceHeights, player, remotePlayers, entities, particles, floatingTexts,
    signs, furnaces, inventory, selectedHotbarIndex, camera, clouds, timeOfDay,
    frameCount, frameDeltaMs, currentFps, STATE, WORLD_WIDTH, WORLD_HEIGHT,
    worldBiomes, isMultiplayer, isSleeping, sleepStartTime, destroyProgress, destroyTarget,
    setEngineBgBuildDarknessAlpha, droppedItems, isInventoryOpen,
    bgWorld, miningTarget, isBackgroundBuildMode, bgBuildDarknessAlpha, sleepTransitionMs,
    fallingBlocks, activeProjectiles
} from '../core/state.js';

import {
    isDevConsoleOpen, activeGraphicPreset, showClouds, graphicsQuality, advancedGraphics, fabulousConfig,
    fabulousGraphics, showHeatShimmer, showBiomeGrading, showVignette, performanceMode
} from '../core/config.js';

import {
    isSolidWorldBlock, isClimbableBlock, isDoorBlock, isOpenDoorBlock, isJungleDoorBlock, getCrackStage, isChestPairedWithLeft,
    getWorldSurfaceY, BLOCK_CRACK_STAGES
} from '../world/blockhelper.js';

import {
    getFluid
} from '../world/fluids.js';

import {
    CHUNK_TILES as CACHE_CHUNK_TILES, getChunkVersion, worldCacheEpoch, invalidateWorldTile, invalidateAllWorldCaches, getFluidPacked
} from '../world/worldcache.js';

import {
    getActiveBiomeAt
} from '../world/worldgen.js';

import {
    textures, waterStillFrames, waterFlowFrames, lavaStillFrames, lavaFlowFrames,
    cachedCavernWallStone, cachedCavernWallDirt, cachedCavernWallSand, getBedLength, getBedPairStart, isBedRenderStart,
    NUM_FLUID_FRAMES, largeChestTexture, largeChestImage, tileAtlasCanvas, tileAtlasX, tileAtlasY
} from './textures.js';

import {
    LIGHT_SCALE, lightCanvas, lightCtx, cachedLightVignette, updateCachedVignette,
    cachedCeilingAO, cachedLeftWallAO, cachedRightWallAO, cachedCornerAOTopLeft, cachedCornerAOTopRight,
    cachedTorchLightCanvas, cachedTorchGlowCanvas, cachedLavaGlowCanvas, cachedBloomAuraCanvas,
    computeAndRenderLighting, getLastLightingMs
} from './lighting.js';

import {
    menuBgCanvas, menuCtx, cachedSunGlowDayCanvas, cachedSunGlowSunsetCanvas, cachedMoonGlowCanvas,
    cachedShadowCanvas, cachedFabulousVignetteCanvas, cachedSnowFogCanvas,
    drawDynamicSky, drawMountains, drawPixelAurora, drawBiomeGrading, drawSnowFog, drawVignette,
    drawUnderwaterScreenEffect, drawDesertHeatShimmer, drawForestGodRays, drawPlainsWindBreeze,
    updateAndDrawFabulousParticles, getPlayerCaveSkyOpacity,
    getSnowBiomeRatio, updateBiomeAtmosphere, LEAF_COLORS,
    caveSkyOpacity, auroraSnowOpacity, setCaveSkyOpacity, setAuroraSnowOpacity,
    weatherSystem
} from './atmosphere.js';

import {
    drawMinimap
} from './map.js';

import {
    spawnParticle, noteParticles, drawAllParticles, drawNoteParticles, getActiveParticleCount
} from './particles.js';

import {
    drawCharacter, skinCanvasObj, drawHangGliderWings, drawGrappleLine
} from './character.js';

import {
    Zombie, Creeper, Scorpion, Gloomstalker
} from '../entities/mobs.js';

export const visibleFluids = [];
const _fluidEntryPool = [];
const _visibleWaterPool = [];
const _visibleLavaPool = [];

function borrowFluidEntry(idx, fx, fy, drawX, drawY, packed) {
    let e = _fluidEntryPool[idx];
    if (!e) {
        e = { fluidX: 0, fluidY: 0, drawX: 0, drawY: 0, packed: 0, type: 0, level: 0, source: false, falling: false };
        _fluidEntryPool[idx] = e;
    }
    e.fluidX = fx;
    e.fluidY = fy;
    e.drawX = drawX;
    e.drawY = drawY;
    e.packed = packed;
    const tc = packed & 3;
    e.type = tc === 1 ? IDS.WATER : (tc === 2 ? IDS.LAVA : 0);
    e.level = (packed >> 2) & 0xF;
    e.source = (packed & 64) !== 0;
    e.falling = (packed & 128) !== 0;
    return e;
}

// =============================================================================
// CHUNKED TERRAIN TILE CACHE & PERFORMANCE TELEMETRY
// =============================================================================
const CHUNK_TILES = CACHE_CHUNK_TILES;
const CHUNK_PX = CHUNK_TILES * TILE_SIZE;
const MAX_CACHED_CHUNKS_NORMAL = 64;
const MAX_CACHED_CHUNKS_PERF = 40;

const terrainChunkCache = new Map();
let _cachedWorldRef = null;
let _cachedWorldW = 0;
let _cachedWorldH = 0;

let cachedBgBuildVignetteCanvas = null;
let cachedBgBuildVigW = 0;
let cachedBgBuildVigH = 0;

let _lastUpdateMs = 0;
let _lastRenderMs = 0;
let _lastFrameMs = 16.6;
let _lastChunksRendered = 0;
let _perfFpsSmooth = 60;

const OPAQUE_TERRAIN_LUT = new Uint8Array(256);
let _opaqueLutReady = false;
function ensureOpaqueTerrainLut() {
    if (_opaqueLutReady) return;
    _opaqueLutReady = true;
    const opaqueIds = [
        IDS.STONE, IDS.DIRT, IDS.COBBLESTONE, IDS.GRASS, IDS.SAND, IDS.SNOW,
        IDS.COAL_ORE, IDS.IRON_ORE, IDS.GOLD_ORE, IDS.DIAMOND_ORE, IDS.EMERALD_ORE,
        IDS.OBSIDIAN, IDS.WOOD, IDS.PLANKS, IDS.JUNGLE_WOOD, IDS.JUNGLE_PLANKS, IDS.WOOL,
        IDS.BASALT, IDS.MAGMA_BLOCK, IDS.SULFUR_ORE, IDS.ASH_BLOCK,
        IDS.SAKURA_LOG, IDS.SAKURA_PLANKS, IDS.MUD, IDS.MANGROVE_LOG, IDS.MANGROVE_PLANKS,
        IDS.TERRACOTTA, IDS.RED_SAND, IDS.MYCELIUM, IDS.MUSHROOM_STEM, IDS.PRISM_CRYSTAL
    ];
    for (let i = 0; i < opaqueIds.length; i++) {
        const id = opaqueIds[i];
        if (id >= 0 && id < 256) OPAQUE_TERRAIN_LUT[id] = 1;
    }
}

function isSwayingFoliageId(block) {
    return block === IDS.SHORT_GRASS || block === IDS.TALL_GRASS ||
        block === IDS.FLOWER_RED || block === IDS.FLOWER_YELLOW ||
        block === IDS.SAPLING || block === IDS.SAKURA_SAPLING || block === IDS.MANGROVE_SAPLING ||
        block === IDS.PETAL_CARPET || block === IDS.CATTAIL || block === IDS.GLOW_MOSS ||
        block === IDS.WHEAT_STAGE_1 || block === IDS.WHEAT_STAGE_2 ||
        block === IDS.WHEAT_STAGE_3 || block === IDS.WHEAT_STAGE_4;
}

function isDynamicBlockId(block, swayActive) {
    if (block === IDS.BED || block === IDS.CHEST || block === IDS.TORCH ||
        block === IDS.FURNACE || block === IDS.TECTONIC_FORGE ||
        block === IDS.WAYPOINT_BEACON || block === IDS.LANTERN || block === IDS.GLOOM_LANTERN) {
        return true;
    }
    return swayActive && isSwayingFoliageId(block);
}

function isBloomSourceBlockId(block) {
    return block === IDS.PRISM_CRYSTAL || block === IDS.GLOW_SPORE_CAP || block === IDS.GLOW_MOSS;
}

export function invalidateTerrainChunk(gx, gy) {
    if (!Number.isFinite(gx) || !Number.isFinite(gy)) return;
    invalidateWorldTile(gx, gy);
    const cx = gx >> 4;
    const cy = gy >> 4;
    const lx = gx & 15;
    const ly = gy & 15;
    const mark = (tcx, tcy) => {
        if (tcx < 0 || tcy < 0) return;
        const entry = terrainChunkCache.get((tcy << 12) | tcx);
        if (entry) entry.dirty = true;
    };
    mark(cx, cy);
    if (lx === 0) mark(cx - 1, cy);
    else if (lx === 15) mark(cx + 1, cy);
    if (ly === 0) mark(cx, cy - 1);
    else if (ly === 15) mark(cx, cy + 1);
}

export function invalidateAllTerrainChunks() {
    terrainChunkCache.clear();
    invalidateAllWorldCaches();
}

export function setUpdateTimingMs(ms) {
    if (Number.isFinite(ms)) _lastUpdateMs = ms;
}

export function setFrameTimingMs(ms) {
    if (Number.isFinite(ms) && ms > 0) {
        _lastFrameMs = ms;
        const instantFps = Math.min(240, 1000 / ms);
        _perfFpsSmooth = _perfFpsSmooth * 0.9 + instantFps * 0.1;
    }
}

export function getPerformanceMetrics() {
    const curEntities = (typeof window !== 'undefined' && Array.isArray(window.entities)) ? window.entities : (Array.isArray(entities) ? entities : []);
    const curDrops = (typeof window !== 'undefined' && Array.isArray(window.droppedItems)) ? window.droppedItems : (Array.isArray(droppedItems) ? droppedItems : []);
    const curProj = (typeof window !== 'undefined' && Array.isArray(window.activeProjectiles)) ? window.activeProjectiles : (Array.isArray(activeProjectiles) ? activeProjectiles : []);
    const curFrameMs = _lastFrameMs > 0 ? _lastFrameMs : (frameDeltaMs || 16.6);
    const memMB = (typeof performance !== 'undefined' && performance.memory && performance.memory.usedJSHeapSize)
        ? Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1))
        : 0;
    const fpsVal = (typeof window !== 'undefined' && Number.isFinite(window.currentFps) && window.currentFps > 0)
        ? Math.round(window.currentFps)
        : Math.round(currentFps || _perfFpsSmooth || (1000 / Math.max(1, curFrameMs)));
    return {
        fps: fpsVal,
        frameMs: Number(curFrameMs.toFixed(2)),
        updateMs: Number(_lastUpdateMs.toFixed(2)),
        renderMs: Number(_lastRenderMs.toFixed(2)),
        lightingMs: Number((typeof getLastLightingMs === 'function' ? getLastLightingMs() : 0).toFixed(2)),
        particles: typeof getActiveParticleCount === 'function' ? getActiveParticleCount() : 0,
        entities: curEntities.length + curDrops.length + curProj.length,
        chunksRendered: _lastChunksRendered,
        cachedChunks: terrainChunkCache.size,
        memoryMB: memMB
    };
}

function bakeTerrainChunk(entry, cx, cy, curWorld, curBgWorld, curAdv, curPerf, swayActive, curBiomes, curSurfHeights) {
    ensureOpaqueTerrainLut();
    const cctx = entry.ctx;
    cctx.clearRect(0, 0, CHUNK_PX, CHUNK_PX);
    cctx.imageSmoothingEnabled = false;
    entry.dynamicTiles.length = 0;

    const gx0 = cx * CHUNK_TILES;
    const gy0 = cy * CHUNK_TILES;
    const gxMax = Math.min(WORLD_WIDTH, gx0 + CHUNK_TILES);
    const gyMax = Math.min(WORLD_HEIGHT, gy0 + CHUNK_TILES);
    const drawAO = curAdv && !curPerf;
    let drewAnyTile = false;

    // Pass A: Background + Cavern Walls + AO into chunk buffer
    for (let gx = gx0; gx < gxMax; gx++) {
        const lx = (gx - gx0) * TILE_SIZE;
        const col = curWorld[gx];
        const bgCol = curBgWorld ? curBgWorld[gx] : null;
        const colSurfY = (curSurfHeights && curSurfHeights[gx] !== undefined) ? curSurfHeights[gx] : getWorldSurfaceY(gx);
        const biomeId = curBiomes ? curBiomes[gx] : null;
        const isSandyCavern = biomeId === 'desert' || biomeId === 'mesa';

        for (let gy = gy0; gy < gyMax; gy++) {
            const ly = (gy - gy0) * TILE_SIZE;
            const fgBlock = col ? col[gy] : IDS.AIR;
            let hasPlayerBg = false;

            if (bgCol) {
                const bgBlock = bgCol[gy];
                if (bgBlock !== undefined && bgBlock !== IDS.AIR && textures[bgBlock]) {
                    hasPlayerBg = true;
                    drewAnyTile = true;
                    if (tileAtlasCanvas && bgBlock < 512 && tileAtlasX[bgBlock] >= 0) {
                        cctx.drawImage(tileAtlasCanvas, tileAtlasX[bgBlock], tileAtlasY[bgBlock], 16, 16, lx, ly, TILE_SIZE, TILE_SIZE);
                    } else {
                        cctx.drawImage(textures[bgBlock], lx, ly, TILE_SIZE, TILE_SIZE);
                    }
                    cctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
                    cctx.fillRect(lx, ly, TILE_SIZE, TILE_SIZE);
                }
            }

            if (!hasPlayerBg && gy > colSurfY) {
                const isOpaque = (fgBlock >= 0 && fgBlock < 256) && OPAQUE_TERRAIN_LUT[fgBlock] === 1;
                if (!isOpaque) {
                    const hasFluidInCell = fgBlock === IDS.WATER || fgBlock === IDS.LAVA || getFluidPacked(gx, gy) !== 0;
                    if (!hasFluidInCell) {
                        let cavernWall = cachedCavernWallStone;
                        if (isSandyCavern) {
                            cavernWall = cachedCavernWallSand || cachedCavernWallStone;
                        } else if (gy < colSurfY + 4) {
                            cavernWall = cachedCavernWallDirt || cachedCavernWallStone;
                        }
                        if (cavernWall) {
                            cctx.drawImage(cavernWall, lx, ly, TILE_SIZE, TILE_SIZE);
                            drewAnyTile = true;
                        }
                    }
                }
            }

            if (drawAO && gy > 0 && gy >= colSurfY && (fgBlock === IDS.AIR || isClimbableBlock(fgBlock))) {
                const upBlock = col ? col[gy - 1] : undefined;
                const leftBlock = gx > 0 && curWorld[gx - 1] ? curWorld[gx - 1][gy] : undefined;
                const rightBlock = gx < WORLD_WIDTH - 1 && curWorld[gx + 1] ? curWorld[gx + 1][gy] : undefined;
                const hasCeiling = upBlock !== undefined && isSolidWorldBlock(gx, gy - 1, upBlock);
                const hasLeftWall = leftBlock !== undefined && isSolidWorldBlock(gx - 1, gy, leftBlock);
                const hasRightWall = rightBlock !== undefined && isSolidWorldBlock(gx + 1, gy, rightBlock);

                if (hasCeiling || hasLeftWall || hasRightWall) {
                    drewAnyTile = true;
                    if (hasCeiling && cachedCeilingAO) cctx.drawImage(cachedCeilingAO, lx, ly, TILE_SIZE, 8);
                    if (hasLeftWall && cachedLeftWallAO) cctx.drawImage(cachedLeftWallAO, lx, ly, 8, TILE_SIZE);
                    if (hasRightWall && cachedRightWallAO) cctx.drawImage(cachedRightWallAO, lx + TILE_SIZE - 8, ly, 8, TILE_SIZE);
                    if (hasCeiling && hasLeftWall && cachedCornerAOTopLeft) cctx.drawImage(cachedCornerAOTopLeft, lx, ly, 12, 12);
                    if (hasCeiling && hasRightWall && cachedCornerAOTopRight) cctx.drawImage(cachedCornerAOTopRight, lx + TILE_SIZE - 12, ly, 12, 12);
                }
            }
        }
    }

    // Pass B: Static Foreground Blocks into chunk buffer using single Texture Atlas blit
    const hasAtlas = !!tileAtlasCanvas;
    for (let gx = gx0; gx < gxMax; gx++) {
        const lx = (gx - gx0) * TILE_SIZE;
        const col = curWorld[gx];
        if (!col) continue;
        for (let gy = gy0; gy < gyMax; gy++) {
            const block = col[gy];
            if (block === undefined || block === IDS.AIR) continue;
            if (isDynamicBlockId(block, swayActive)) {
                entry.dynamicTiles.push({ gx, gy, block });
                continue;
            }
            if (isBloomSourceBlockId(block)) {
                entry.dynamicTiles.push({ gx, gy, block, bloomOnly: true });
            }
            if (hasAtlas && block >= 0 && block < 512 && tileAtlasX[block] >= 0) {
                cctx.drawImage(tileAtlasCanvas, tileAtlasX[block], tileAtlasY[block], 16, 16, lx, (gy - gy0) * TILE_SIZE, TILE_SIZE, TILE_SIZE);
                drewAnyTile = true;
            } else if (textures[block]) {
                cctx.drawImage(textures[block], lx, (gy - gy0) * TILE_SIZE, TILE_SIZE, TILE_SIZE);
                drewAnyTile = true;
            }
        }
    }
    entry.isEmpty = !drewAnyTile;
}

function getOrUpdateTerrainChunk(cx, cy, curWorld, curBgWorld, curAdv, curPerf, swayActive, curBiomes, curSurfHeights, curFrame) {
    const key = (cy << 12) | cx;
    const modeSig = ((curAdv ? 1 : 0) | (curPerf ? 2 : 0) | (swayActive ? 4 : 0));
    const ver = getChunkVersion(cx, cy);
    let entry = terrainChunkCache.get(key);
    if (!entry) {
        const maxChunks = curPerf ? MAX_CACHED_CHUNKS_PERF : MAX_CACHED_CHUNKS_NORMAL;
        if (terrainChunkCache.size >= maxChunks) {
            let oldestKey = null;
            let oldestFrame = Infinity;
            for (const [k, v] of terrainChunkCache) {
                if (v.lastUsedFrame < oldestFrame) {
                    oldestFrame = v.lastUsedFrame;
                    oldestKey = k;
                }
            }
            if (oldestKey !== null) terrainChunkCache.delete(oldestKey);
        }
        const off = document.createElement('canvas');
        off.width = CHUNK_PX;
        off.height = CHUNK_PX;
        entry = {
            cx,
            cy,
            canvas: off,
            ctx: off.getContext('2d'),
            ver: -1,
            epoch: -1,
            modeSig: -1,
            isEmpty: false,
            dirty: true,
            lastUsedFrame: curFrame,
            dynamicTiles: []
        };
        terrainChunkCache.set(key, entry);
    }
    entry.lastUsedFrame = curFrame;
    if (entry.dirty || entry.ver !== ver || entry.epoch !== worldCacheEpoch || entry.modeSig !== modeSig) {
        bakeTerrainChunk(entry, cx, cy, curWorld, curBgWorld, curAdv, curPerf, swayActive, curBiomes, curSurfHeights);
        entry.ver = ver;
        entry.epoch = worldCacheEpoch;
        entry.modeSig = modeSig;
        entry.dirty = false;
    }
    return entry;
}

function getCachedBgBuildVignette(w, h) {
    if (typeof document === 'undefined' || w <= 0 || h <= 0) return null;
    if (!cachedBgBuildVignetteCanvas || cachedBgBuildVigW !== w || cachedBgBuildVigH !== h) {
        if (!cachedBgBuildVignetteCanvas) cachedBgBuildVignetteCanvas = document.createElement('canvas');
        cachedBgBuildVignetteCanvas.width = w;
        cachedBgBuildVignetteCanvas.height = h;
        cachedBgBuildVigW = w;
        cachedBgBuildVigH = h;
        const vctx = cachedBgBuildVignetteCanvas.getContext('2d');
        const maxR = Math.hypot(w / 2, h / 2);
        const grad = vctx.createRadialGradient(w / 2, h / 2, Math.max(1, maxR * 0.35), w / 2, h / 2, Math.max(2, maxR));
        grad.addColorStop(0, 'rgba(255, 160, 40, 0.04)');
        grad.addColorStop(0.65, 'rgba(255, 140, 30, 0.22)');
        grad.addColorStop(1.0, 'rgba(255, 115, 15, 0.48)');
        vctx.fillStyle = grad;
        vctx.fillRect(0, 0, w, h);
    }
    return cachedBgBuildVignetteCanvas;
}

if (typeof window !== 'undefined') {
    window.visibleFluids = visibleFluids;
    window.invalidateTerrainChunk = invalidateTerrainChunk;
    window.invalidateAllTerrainChunks = invalidateAllTerrainChunks;
    window.getPerformanceMetrics = getPerformanceMetrics;
}



    export function initCanvases() {
        if (!canvas && typeof document !== 'undefined') canvas = document.getElementById('gameCanvas');
        if (canvas && !ctx) ctx = canvas.getContext('2d', { alpha: false });
        if (typeof window !== 'undefined') {
            if (!window.menuBgCanvas && typeof document !== 'undefined') window.menuBgCanvas = document.getElementById('menuBgCanvas');
            if (window.menuBgCanvas && !window.menuCtx) window.menuCtx = window.menuBgCanvas.getContext('2d', { alpha: false });
        }
        resizeCanvases();
    }

    export function resizeCanvases() {
        if (!canvas && typeof document !== 'undefined') canvas = document.getElementById('gameCanvas');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            ctx = canvas.getContext('2d', { alpha: false });
        }
        const curMenuBg = (typeof window !== 'undefined' && window.menuBgCanvas) ? window.menuBgCanvas : menuBgCanvas;
        if (curMenuBg) {
            curMenuBg.width = window.innerWidth;
            curMenuBg.height = window.innerHeight;
        }
        const curLight = (typeof window !== 'undefined' && window.lightCanvas) ? window.lightCanvas : lightCanvas;
        if (curLight) {
            curLight.width = Math.max(1, Math.ceil(window.innerWidth * LIGHT_SCALE));
            curLight.height = Math.max(1, Math.ceil(window.innerHeight * LIGHT_SCALE));
        }
        if (typeof updateCachedVignette === 'function') {
            updateCachedVignette();
        }
    }

    if (typeof window !== 'undefined') {
    window.canvas = canvas;
    window.ctx = ctx;
        window.addEventListener('resize', resizeCanvases);
    }

    export function updateCamera(dtFactor = 1.0) {
        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        const curCanvas = canvas || (typeof window !== 'undefined' ? window.canvas : null);
        if (!curPlayer || !curCanvas) return;
        const px = curPlayer.renderX !== undefined ? curPlayer.renderX : curPlayer.x;
        const py = curPlayer.renderY !== undefined ? curPlayer.renderY : curPlayer.y;
        let targetX = px + (curPlayer.width || 24) / 2 - curCanvas.width / 2;
        let targetY = py + (curPlayer.height || 48) / 2 - curCanvas.height / 2;
        const lerpX = 1 - Math.pow(1 - 0.22, dtFactor);
        const lerpY = 1 - Math.pow(1 - 0.17, dtFactor);
        camera.x += (targetX - camera.x) * lerpX; 
        camera.y += (targetY - camera.y) * lerpY; 
        if (Math.abs(targetX - camera.x) < 0.1) camera.x = targetX;
        if (Math.abs(targetY - camera.y) < 0.1) camera.y = targetY;
        
        // Let camera go beyond bounds for ocean rendering effect, but keep it mostly clamped
        camera.x = Math.max(-curCanvas.width / 3, Math.min(camera.x, WORLD_WIDTH * TILE_SIZE - curCanvas.width + curCanvas.width / 3));
        camera.y = Math.max(0, Math.min(camera.y, WORLD_HEIGHT * TILE_SIZE - curCanvas.height));
    }


    export function drawWorld() {
        const renderT0 = performance.now();
        const camX = Math.round(camera.x);
        const camY = Math.round(camera.y);
        const curPerfMode = (typeof window !== 'undefined' && window.performanceMode !== undefined) ? !!window.performanceMode : !!performanceMode;
        const curAdvanced = !curPerfMode && advancedGraphics;
        const curFabulous = !curPerfMode && fabulousGraphics;
        if (typeof window !== 'undefined' && typeof window.updateSignInlinePosition === 'function') {
            window.updateSignInlinePosition();
        }
        updateBiomeAtmosphere();
        const playerGridX = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.floor((player.x + player.width / 2) / TILE_SIZE)));
        const surfaceWorldY = getWorldSurfaceY(playerGridX) * TILE_SIZE;
        const targetCaveSkyOpacity = getPlayerCaveSkyOpacity();
        let curCave = (typeof caveSkyOpacity !== 'undefined' ? caveSkyOpacity : 0);
        curCave += (targetCaveSkyOpacity - curCave) * 0.08;
        if (Math.abs(targetCaveSkyOpacity - curCave) < 0.01) curCave = targetCaveSkyOpacity;
        if (typeof setCaveSkyOpacity === 'function') setCaveSkyOpacity(curCave);

        const snowRatio = getSnowBiomeRatio(playerGridX, 18);
        const targetSnowOpacity = snowRatio > 0.15 ? Math.min(1.0, (snowRatio - 0.15) / 0.35) : 0;
        let curSnow = (typeof auroraSnowOpacity !== 'undefined' ? auroraSnowOpacity : 0);
        curSnow += (targetSnowOpacity - curSnow) * 0.04;
        if (Math.abs(targetSnowOpacity - curSnow) < 0.005) curSnow = targetSnowOpacity;
        if (typeof setAuroraSnowOpacity === 'function') setAuroraSnowOpacity(curSnow);

        if (curCave >= 0.99 && advancedGraphics) {
            ctx.fillStyle = '#030308';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
            drawDynamicSky(ctx, canvas.width, canvas.height, timeOfDay);
            const verticalParallax = Math.max(-80, Math.min(80, (camY - (surfaceWorldY - canvas.height / 2)) * 0.08));
            drawMountains(ctx, camX, canvas.height, timeOfDay, canvas.width, 0, verticalParallax);
            drawPixelAurora(ctx, canvas.width, canvas.height, timeOfDay);
            drawSnowFog(ctx, canvas.width, canvas.height, camX);
            clouds.forEach(c => c.draw(ctx, camX));

            let timeAngle = (timeOfDay - 0.30) * Math.PI * 2;
            let celX = canvas.width/2 - Math.sin(timeAngle) * (canvas.width * 0.45);
            let celY = canvas.height/2 + Math.cos(timeAngle) * (canvas.height * 0.45);
            
            ctx.imageSmoothingEnabled = false;

            let isDaytime = (timeOfDay >= 0.90 || timeOfDay < 0.58);
            if (isDaytime) {
                let sunSize = 64;
                let isSunset = (timeOfDay >= 0.58 && timeOfDay < 0.68);
                let isSunrise = (timeOfDay >= 0.90 || timeOfDay <= 0.04);

                const sunGlowSprite = (isSunset || isSunrise) ? cachedSunGlowSunsetCanvas : cachedSunGlowDayCanvas;
                ctx.drawImage(sunGlowSprite, celX - 100, celY - 100, 200, 200);

                ctx.fillStyle = (isSunset || isSunrise) ? '#ff6c2c' : '#ffd43f';
                ctx.fillRect(Math.floor(celX - sunSize/2), Math.floor(celY - sunSize/2), sunSize, sunSize);

                let midSize = sunSize - 12;
                ctx.fillStyle = (isSunset || isSunrise) ? '#ffaa44' : '#fff07a';
                ctx.fillRect(Math.floor(celX - midSize/2), Math.floor(celY - midSize/2), midSize, midSize);

                let coreSize = sunSize - 24;
                ctx.fillStyle = (isSunset || isSunrise) ? '#fff4b8' : '#ffffff';
                ctx.fillRect(Math.floor(celX - coreSize/2), Math.floor(celY - coreSize/2), coreSize, coreSize);
            } else {
                let moonAngle = (timeOfDay - 0.81) * Math.PI * 2;
                let mX = canvas.width/2 - Math.sin(moonAngle) * (canvas.width * 0.45);
                let mY = canvas.height/2 + Math.cos(moonAngle) * (canvas.height * 0.45);
                let moonSize = 52;

                ctx.drawImage(cachedMoonGlowCanvas, mX - 90, mY - 90, 180, 180);

                let startX = Math.floor(mX - moonSize/2);
                let startY = Math.floor(mY - moonSize/2);
                ctx.fillStyle = '#e8edf5';
                ctx.fillRect(startX, startY, moonSize, moonSize);

                ctx.fillStyle = '#ffffff';
                ctx.fillRect(startX, startY, moonSize, 3);
                ctx.fillRect(startX, startY, 3, moonSize);

                ctx.fillStyle = '#c5d3e6';
                ctx.fillRect(startX, startY + moonSize - 3, moonSize, 3);
                ctx.fillRect(startX + moonSize - 3, startY, 3, moonSize);

                ctx.fillStyle = '#a6b8ce';
                ctx.fillRect(startX + 8, startY + 8, 14, 12);
                ctx.fillRect(startX + 28, startY + 12, 16, 14);
                ctx.fillRect(startX + 12, startY + 28, 18, 14);
                ctx.fillRect(startX + 34, startY + 32, 10, 10);

                ctx.fillStyle = '#7c93ac';
                ctx.fillRect(startX + 11, startY + 11, 7, 6);
                ctx.fillRect(startX + 32, startY + 15, 8, 8);
                ctx.fillRect(startX + 15, startY + 31, 10, 7);
                ctx.fillRect(startX + 36, startY + 34, 5, 5);

                ctx.fillStyle = '#5c728a';
                ctx.fillRect(startX + 13, startY + 13, 3, 3);
                ctx.fillRect(startX + 34, startY + 17, 3, 3);
                ctx.fillRect(startX + 18, startY + 33, 4, 3);
            }

            if (advancedGraphics && (timeOfDay > 0.08 && timeOfDay < 0.58)) {
                let flareAmount = Math.max(0, 1 - Math.abs(timeOfDay - 0.30) * 3.5);
                let flareCenterX = canvas.width / 2 + (canvas.width / 2 - celX) * 0.28;
                let flareCenterY = canvas.height / 2 + (canvas.height / 2 - celY) * 0.28;
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                ctx.globalAlpha = 0.42 * flareAmount;
                ctx.fillStyle = '#ffd777';
                ctx.fillRect(Math.floor(celX - 4), Math.floor(celY - 4), 8, 8);
                ctx.globalAlpha = 0.2 * flareAmount;
                ctx.fillRect(Math.floor(flareCenterX - 3), Math.floor(flareCenterY - 3), 6, 6);
                ctx.fillStyle = '#ff9d52';
                ctx.globalAlpha = 0.16 * flareAmount;
                ctx.fillRect(Math.floor(canvas.width / 2 - 5), Math.floor(canvas.height / 2 - 5), 10, 10);
                ctx.restore();
            }
            if (advancedGraphics && timeOfDay >= 0.68 && timeOfDay <= 0.90) {
                let starCycle = frameCount % 720;
                for (let shootingStar = 0; shootingStar < 3; shootingStar++) {
                    let starAge = starCycle - (shootingStar * 240 + 35);
                    if (starAge >= 0 && starAge < 38) {
                        let starX = (shootingStar * 211 + starAge * 13) % Math.max(1, canvas.width - 80) + 40;
                        let starY = 52 + shootingStar * 23 + starAge * 2;
                        ctx.save();
                        ctx.globalAlpha = Math.max(0, 1 - starAge / 38) * 0.9;
                        ctx.fillStyle = '#e8f4ff';
                        ctx.fillRect(Math.floor(starX), Math.floor(starY), 4, 4);
                        ctx.fillRect(Math.floor(starX - 18), Math.floor(starY - 12), 14, 3);
                        ctx.restore();
                    }
                }
            }
            if (curCave > 0 && advancedGraphics) {
                ctx.fillStyle = `rgba(0, 0, 0, ${curCave.toFixed(3)})`;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
        }

        const curWorld = world || (typeof window !== 'undefined' ? window.world : null);
        const curBgWorld = bgWorld || backgroundWorld || (typeof window !== 'undefined' ? window.bgWorld : null);
        const curBiomes = worldBiomes || (typeof window !== 'undefined' ? window.worldBiomes : null);
        const curSurfHeights = surfaceHeights || (typeof window !== 'undefined' ? window.surfaceHeights : null);

        if (_cachedWorldRef !== curWorld || _cachedWorldW !== WORLD_WIDTH || _cachedWorldH !== WORLD_HEIGHT) {
            terrainChunkCache.clear();
            _cachedWorldRef = curWorld;
            _cachedWorldW = WORLD_WIDTH;
            _cachedWorldH = WORLD_HEIGHT;
        }

        const startCol = Math.floor(camX / TILE_SIZE) - 1;
        const endCol = Math.floor(camX / TILE_SIZE) + Math.ceil(canvas.width / TILE_SIZE) + 2;
        const startRow = Math.max(0, Math.floor(camY / TILE_SIZE) - 1);
        const endRow = Math.min(WORLD_HEIGHT - 1, Math.floor(camY / TILE_SIZE) + Math.ceil(canvas.height / TILE_SIZE) + 2);

        const visibleLightSources = [];
        const foliageSwayActive = !curPerfMode && ((curFabulous && fabulousConfig.foliageSway) || (!curFabulous && curAdvanced));
        let chunksBlitted = 0;

        // Infinite ocean bounds rendering outside world X limits
        const halfWorldH = Math.floor(WORLD_HEIGHT / 2);
        if (startCol < 0) {
            const maxLeft = Math.min(-1, endCol);
            for (let x = startCol; x <= maxLeft; x++) {
                const drawX = Math.round(x * TILE_SIZE - camX);
                for (let y = Math.max(startRow, halfWorldH); y <= endRow; y++) {
                    const drawY = Math.round(y * TILE_SIZE - camY);
                    ctx.fillStyle = (y === halfWorldH) ? 'rgba(30, 144, 255, 0.7)' : 'rgba(20, 100, 200, 0.9)';
                    ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    if (y > halfWorldH + 10) {
                        ctx.fillStyle = '#e6cc80';
                        ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    }
                }
            }
        }
        if (endCol >= WORLD_WIDTH) {
            const minRight = Math.max(WORLD_WIDTH, startCol);
            for (let x = minRight; x <= endCol; x++) {
                const drawX = Math.round(x * TILE_SIZE - camX);
                for (let y = Math.max(startRow, halfWorldH); y <= endRow; y++) {
                    const drawY = Math.round(y * TILE_SIZE - camY);
                    ctx.fillStyle = (y === halfWorldH) ? 'rgba(30, 144, 255, 0.7)' : 'rgba(20, 100, 200, 0.9)';
                    ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    if (y > halfWorldH + 10) {
                        ctx.fillStyle = '#e6cc80';
                        ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    }
                }
            }
        }

        // -------------------------------------------------------------------------
        // PASS 1 & 2 (CACHED CHUNK BLIT + DYNAMIC TILE OVERLAYS)
        // -------------------------------------------------------------------------
        const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
        if (curWorld) {
            const minCx = Math.max(0, Math.floor(Math.max(0, startCol) / CHUNK_TILES));
            const maxCx = Math.min(Math.floor((WORLD_WIDTH - 1) / CHUNK_TILES), Math.floor(Math.min(WORLD_WIDTH - 1, endCol) / CHUNK_TILES));
            const minCy = Math.max(0, Math.floor(startRow / CHUNK_TILES));
            const maxCy = Math.min(Math.floor((WORLD_HEIGHT - 1) / CHUNK_TILES), Math.floor(endRow / CHUNK_TILES));

            const visibleDynamicChunks = [];
            for (let cx = minCx; cx <= maxCx; cx++) {
                const chunkScreenX = Math.round(cx * CHUNK_PX - camX);
                for (let cy = minCy; cy <= maxCy; cy++) {
                    const chunk = getOrUpdateTerrainChunk(cx, cy, curWorld, curBgWorld, curAdvanced, curPerfMode, foliageSwayActive, curBiomes, curSurfHeights, frameCount);
                    if (!chunk.isEmpty) {
                        const chunkScreenY = Math.round(cy * CHUNK_PX - camY);
                        ctx.drawImage(chunk.canvas, chunkScreenX, chunkScreenY);
                        chunksBlitted++;
                    }
                    if (chunk.dynamicTiles.length > 0) visibleDynamicChunks.push(chunk);
                }
            }

            // Dynamic tiles pass (only tiles collected in visible chunks)
            for (let ci = 0; ci < visibleDynamicChunks.length; ci++) {
                const dynList = visibleDynamicChunks[ci].dynamicTiles;
                for (let di = 0; di < dynList.length; di++) {
                    const item = dynList[di];
                    const x = item.gx;
                    const y = item.gy;
                    const block = item.block;
                    const drawX = Math.round(x * TILE_SIZE - camX);
                    const drawY = Math.round(y * TILE_SIZE - camY);

                    if (item.bloomOnly) {
                        if (block === IDS.PRISM_CRYSTAL) {
                            visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'prism', gridX: x, gridY: y });
                        } else if (block === IDS.GLOW_SPORE_CAP || block === IDS.GLOW_MOSS) {
                            visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'spore', gridX: x, gridY: y });
                        }
                        continue;
                    }

                    if (block === IDS.BED) {
                        if (!isBedRenderStart(x, y)) continue;
                        const bedLength = getBedLength(x, y);
                        if (textures[block]) ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE * bedLength, TILE_SIZE);
                    } else if (block === IDS.CHEST) {
                        if (isChestPairedWithLeft(x, y)) continue;
                        const hasChestRight = x < WORLD_WIDTH - 1 && curWorld[x + 1]?.[y] === IDS.CHEST;
                        if (hasChestRight) {
                            const doubleTex = (largeChestTexture && (largeChestTexture.width || largeChestTexture.complete)) ? largeChestTexture :
                                              (largeChestImage && (largeChestImage.width || largeChestImage.complete)) ? largeChestImage : null;
                            if (doubleTex) {
                                ctx.drawImage(doubleTex, drawX, drawY, TILE_SIZE * 2, TILE_SIZE);
                            } else if (textures[block]) {
                                ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE, TILE_SIZE);
                                ctx.drawImage(textures[block], drawX + TILE_SIZE, drawY, TILE_SIZE, TILE_SIZE);
                            }
                        } else if (textures[block]) {
                            ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE, TILE_SIZE);
                        }
                    } else if (block === IDS.TORCH) {
                        visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'torch', gridX: x, gridY: y });
                        const bottomSolid = (y < WORLD_HEIGHT - 1 && curWorld[x]?.[y + 1] !== IDS.AIR && curWorld[x]?.[y + 1] !== IDS.TORCH);
                        const leftSolid = (x > 0 && curWorld[x - 1]?.[y] !== IDS.AIR && curWorld[x - 1]?.[y] !== IDS.TORCH);
                        const rightSolid = (x < WORLD_WIDTH - 1 && curWorld[x + 1]?.[y] !== IDS.AIR && curWorld[x + 1]?.[y] !== IDS.TORCH);

                        ctx.save();
                        ctx.translate(drawX + TILE_SIZE / 2, drawY + TILE_SIZE / 2);
                        if (!bottomSolid) {
                            if (leftSolid) { ctx.translate(-TILE_SIZE / 3, TILE_SIZE / 6); ctx.rotate(Math.PI / 5); }
                            else if (rightSolid) { ctx.translate(TILE_SIZE / 3, TILE_SIZE / 6); ctx.rotate(-Math.PI / 5); }
                        }
                        if (textures[block]) ctx.drawImage(textures[block], -TILE_SIZE / 2, -TILE_SIZE / 2, TILE_SIZE, TILE_SIZE);
                        ctx.restore();
                    } else if (block === IDS.LANTERN) {
                        visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'torch', gridX: x, gridY: y });
                        if (textures[block]) ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE, TILE_SIZE);
                    } else if (block === IDS.GLOOM_LANTERN) {
                        visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'spore', gridX: x, gridY: y });
                        if (textures[block]) ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE, TILE_SIZE);
                    } else if (block === IDS.TECTONIC_FORGE) {
                        if (textures[block]) ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE, TILE_SIZE);
                        // Animated pressurized cyan/amber piston core overlay
                        if (!curPerfMode) {
                            const pulse = 0.5 + 0.5 * Math.sin(frameCount * 0.14 + x);
                            const pistonY = Math.round(Math.sin(frameCount * 0.1) * 2);
                            ctx.fillStyle = pulse > 0.5 ? '#22d3ee' : '#38bdf8';
                            ctx.fillRect(drawX + 14, drawY + 14 + pistonY, 12, 8);
                            ctx.fillStyle = '#f59e0b';
                            ctx.fillRect(drawX + 17, drawY + 16 + pistonY, 6, 4);
                        }
                        visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'tectonic', gridX: x, gridY: y });
                    } else if (block === IDS.WAYPOINT_BEACON) {
                        if (textures[block]) ctx.drawImage(textures[block], drawX, drawY, TILE_SIZE, TILE_SIZE);
                        if (!curPerfMode) {
                            const beamAlpha = (0.14 + 0.08 * Math.sin(frameCount * 0.12 + x)).toFixed(3);
                            ctx.fillStyle = `rgba(34, 211, 238, ${beamAlpha})`;
                            ctx.fillRect(drawX + 16, Math.max(0, drawY - 120), 8, 120);
                        }
                        visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'tectonic', gridX: x, gridY: y });
                    } else if (block === IDS.FURNACE) {
                        const isLit = liveFurnaces.some(f => f.x === x && f.y === y && f.burnTime > 0);
                        const furnaceTex = (isLit && textures.furnace_lit) ? textures.furnace_lit : textures[IDS.FURNACE];
                        if (furnaceTex) ctx.drawImage(furnaceTex, drawX, drawY, TILE_SIZE, TILE_SIZE);
                        if (isLit) {
                            visibleLightSources.push({ x: x * TILE_SIZE + TILE_SIZE / 2, y: y * TILE_SIZE + TILE_SIZE / 2, type: 'furnace', gridX: x, gridY: y, obj: { x, y } });
                        }
                    } else if (foliageSwayActive && isSwayingFoliageId(block)) {
                        let swayFactor = 0.035;
                        if (block === IDS.TALL_GRASS || block === IDS.CATTAIL) swayFactor = 0.045;
                        else if (block === IDS.WHEAT_STAGE_1) swayFactor = 0.018;
                        else if (block === IDS.WHEAT_STAGE_2) swayFactor = 0.028;
                        else if (block === IDS.WHEAT_STAGE_3) swayFactor = 0.042;
                        else if (block === IDS.WHEAT_STAGE_4) swayFactor = 0.052;
                        else if (block === IDS.PETAL_CARPET || block === IDS.GLOW_MOSS) swayFactor = 0.015;

                        const sway = Math.sin(frameCount * 0.045 + x * 0.7) * 2.0;
                        ctx.save();
                        ctx.translate(drawX + TILE_SIZE / 2, drawY + TILE_SIZE);
                        ctx.transform(1, 0, sway * swayFactor, 1, 0, 0);
                        if (textures[block]) ctx.drawImage(textures[block], -TILE_SIZE / 2, -TILE_SIZE, TILE_SIZE, TILE_SIZE);
                        ctx.restore();
                    }
                }
            }
        }
        _lastChunksRendered = chunksBlitted;

        visibleFluids.length = 0;
        _visibleWaterPool.length = 0;
        _visibleLavaPool.length = 0;
        const animTick = frameCount;
        let fluidPoolIdx = 0;

        for (let fx = startCol; fx <= endCol; fx++) {
            if (fx < 0 || fx >= WORLD_WIDTH) continue;
            for (let fy = startRow; fy <= endRow; fy++) {
                const packed = getFluidPacked(fx, fy);
                if (packed === 0) continue;
                const drawX = Math.floor(fx * TILE_SIZE - camX);
                const drawY = Math.floor(fy * TILE_SIZE - camY);
                const entry = borrowFluidEntry(fluidPoolIdx++, fx, fy, drawX, drawY, packed);
                visibleFluids.push(entry);
                if (entry.type === IDS.WATER) _visibleWaterPool.push(entry);
                else if (entry.type === IDS.LAVA) _visibleLavaPool.push(entry);
            }
        }

        // -------------------------------------------------------------------------
        // PASS 3: FLUIDS (Clip-free Fast Packed Fluid Sprites)
        // -------------------------------------------------------------------------
        const animFrame = Math.floor(animTick / 4) % NUM_FLUID_FRAMES;
        const waterStillTex = (waterStillFrames && waterStillFrames[animFrame]) || textures[IDS.WATER];
        const waterFlowTex = (waterFlowFrames && waterFlowFrames[animFrame]) || textures[IDS.WATER];
        const lavaStillTex = (lavaStillFrames && lavaStillFrames[animFrame]) || textures[IDS.LAVA];
        const lavaFlowTex = (lavaFlowFrames && lavaFlowFrames[animFrame]) || textures[IDS.LAVA];

        if (waterStillTex) textures[IDS.WATER] = waterStillTex;
        if (lavaStillTex) textures[IDS.LAVA] = lavaStillTex;

        // 1. RENDER WATER (Clip-free 9-slice blits!)
        if (_visibleWaterPool.length > 0) {
            ctx.save();
            ctx.imageSmoothingEnabled = false;

            const getWaterNominalHeight = (gx, gy) => {
                const packed = getFluidPacked(gx, gy);
                if ((packed & 3) !== 1) return 0;
                const aboveP = getFluidPacked(gx, gy - 1);
                if ((aboveP & 3) === 1) return 1.0;
                if (packed & 128) return 1.0;
                if (packed & 64) return 0.92;
                const lvl = (packed >> 2) & 0xF;
                return Math.max(0.24, 0.88 - (lvl / (WATER_FLOW_MAX + 1)) * 0.64);
            };

            for (let i = 0; i < _visibleWaterPool.length; i++) {
                const entry = _visibleWaterPool[i];
                const { fluidX, fluidY, drawX, drawY, packed: selfP } = entry;
                const aboveP = getFluidPacked(fluidX, fluidY - 1);
                const hasFluidAbove = ((aboveP & 3) === 1);

                const isSolidBelow = isSolidWorldBlock(fluidX, fluidY + 1, world[fluidX]?.[fluidY + 1]);
                const isSolidLeft = isSolidWorldBlock(fluidX - 1, fluidY, world[fluidX - 1]?.[fluidY]);
                const isSolidRight = isSolidWorldBlock(fluidX + 1, fluidY, world[fluidX + 1]?.[fluidY]);

                const leftP = getFluidPacked(fluidX - 1, fluidY);
                const isLeftWater = ((leftP & 3) === 1);
                const rightP = getFluidPacked(fluidX + 1, fluidY);
                const isRightWater = ((rightP & 3) === 1);

                const leftDownP = getFluidPacked(fluidX - 1, fluidY + 1);
                const isLeftDownWater = ((leftDownP & 3) === 1);
                const rightDownP = getFluidPacked(fluidX + 1, fluidY + 1);
                const isRightDownWater = ((rightDownP & 3) === 1);

                const leftUpP = getFluidPacked(fluidX - 1, fluidY - 1);
                const isLeftUpWater = ((leftUpP & 3) === 1);
                const rightUpP = getFluidPacked(fluidX + 1, fluidY - 1);
                const isRightUpWater = ((rightUpP & 3) === 1);

                if (hasFluidAbove) {
                    if (waterStillTex) {
                        ctx.drawImage(waterStillTex, drawX, drawY, TILE_SIZE, TILE_SIZE);
                    } else {
                        ctx.fillStyle = 'rgba(48, 114, 222, 0.68)';
                        ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    }
                    if (isSolidBelow) {
                        ctx.fillStyle = 'rgba(20, 60, 130, 0.22)';
                        ctx.fillRect(drawX, drawY + TILE_SIZE - 2, TILE_SIZE, 2);
                    }
                    if (isSolidLeft) {
                        ctx.fillStyle = 'rgba(20, 60, 130, 0.18)';
                        ctx.fillRect(drawX, drawY, 2, TILE_SIZE);
                    }
                    if (isSolidRight) {
                        ctx.fillStyle = 'rgba(20, 60, 130, 0.18)';
                        ctx.fillRect(drawX + TILE_SIZE - 2, drawY, 2, TILE_SIZE);
                    }
                } else if (selfP & 128) {
                    let x0 = drawX;
                    if (!isSolidLeft && !isLeftWater) x0 = drawX + 3;
                    let x1 = drawX + TILE_SIZE;
                    if (!isSolidRight && !isRightWater) x1 = drawX + TILE_SIZE - 3;
                    const streamW = x1 - x0;

                    let y0 = drawY;
                    if (!hasFluidAbove) {
                        if (isLeftWater && !(leftP & 128)) {
                            const hLeftPour = getWaterNominalHeight(fluidX - 1, fluidY) * 0.75;
                            y0 = Math.floor(drawY + TILE_SIZE * (1.0 - hLeftPour));
                        } else if (isRightWater && !(rightP & 128)) {
                            const hRightPour = getWaterNominalHeight(fluidX + 1, fluidY) * 0.75;
                            y0 = Math.floor(drawY + TILE_SIZE * (1.0 - hRightPour));
                        }
                    }

                    if (!hasFluidAbove && isLeftWater && !(leftP & 128) && waterFlowTex) {
                        ctx.drawImage(waterFlowTex, drawX - 3, y0, 6, drawY + TILE_SIZE - y0);
                    } else if (!hasFluidAbove && isRightWater && !(rightP & 128) && waterFlowTex) {
                        ctx.drawImage(waterFlowTex, x1 - 3, y0, 6, drawY + TILE_SIZE - y0);
                    }

                    const bodyH = drawY + TILE_SIZE - y0;
                    if (waterFlowTex && bodyH > 0 && streamW > 0) {
                        const syT = ((y0 - drawY) / TILE_SIZE) * 16;
                        const sxT = ((x0 - drawX) / TILE_SIZE) * 16;
                        const swT = (streamW / TILE_SIZE) * 16;
                        const shT = (bodyH / TILE_SIZE) * 16;
                        ctx.drawImage(waterFlowTex, sxT, syT, swT, shT, x0, y0, streamW, bodyH);
                    } else if (bodyH > 0) {
                        ctx.fillStyle = 'rgba(48, 114, 222, 0.68)';
                        ctx.fillRect(x0, y0, streamW, bodyH);
                    }

                    const belowP = getFluidPacked(fluidX, fluidY + 1);
                    const isWaterBelow = ((belowP & 3) === 1);
                    if (isSolidBelow) {
                        ctx.fillStyle = 'rgba(225, 245, 255, 0.90)';
                        ctx.fillRect(x0 - 2, drawY + TILE_SIZE - 4, streamW + 4, 4);
                        const sprayH = Math.floor(Math.abs(Math.sin(animTick * 0.20 + fluidX * 4)) * 4);
                        ctx.fillStyle = 'rgba(180, 225, 255, 0.85)';
                        ctx.fillRect(x0 - 1, drawY + TILE_SIZE - 6 - sprayH, 3, 3);
                        ctx.fillRect(x1 - 2, drawY + TILE_SIZE - 5 - sprayH, 3, 3);
                    } else if (isWaterBelow && !(belowP & 128)) {
                        ctx.fillStyle = 'rgba(225, 245, 255, 0.90)';
                        ctx.fillRect(x0 - 2, drawY + TILE_SIZE - 3, streamW + 4, 3);
                    }
                } else {
                    const hSelf = getWaterNominalHeight(fluidX, fluidY);
                    let hLeft;
                    if (isLeftWater) {
                        hLeft = (leftP & 128) ? Math.max(0.35, hSelf * 0.75) : (hSelf + getWaterNominalHeight(fluidX - 1, fluidY)) * 0.5;
                    } else if (isSolidLeft) hLeft = hSelf;
                    else if (isLeftUpWater) hLeft = 1.0;
                    else if (isLeftDownWater) hLeft = Math.max(0.35, hSelf * 0.75);
                    else hLeft = hSelf * 0.5;

                    let hRight;
                    if (isRightWater) {
                        hRight = (rightP & 128) ? Math.max(0.35, hSelf * 0.75) : (hSelf + getWaterNominalHeight(fluidX + 1, fluidY)) * 0.5;
                    } else if (isSolidRight) hRight = hSelf;
                    else if (isRightUpWater) hRight = 1.0;
                    else if (isRightDownWater) hRight = Math.max(0.35, hSelf * 0.75);
                    else hRight = hSelf * 0.5;

                    const topYL = drawY + Math.round((TILE_SIZE * (1.0 - hLeft)) / 2) * 2;
                    const topYR = drawY + Math.round((TILE_SIZE * (1.0 - hRight)) / 2) * 2;
                    const botY = drawY + TILE_SIZE;

                    if (waterStillTex) {
                        if (topYL === topYR) {
                            const hPx = botY - topYL;
                            if (hPx > 0) {
                                const syT = ((topYL - drawY) / TILE_SIZE) * 16;
                                ctx.drawImage(waterStillTex, 0, syT, 16, 16 - syT, drawX, topYL, TILE_SIZE, hPx);
                            }
                        } else {
                            for (let s = 0; s < 5; s++) {
                                const t = (s + 0.5) / 5;
                                const sTopY = Math.floor(topYL * (1 - t) + topYR * t);
                                const hPx = botY - sTopY;
                                if (hPx > 0) {
                                    const syT = ((sTopY - drawY) / TILE_SIZE) * 16;
                                    ctx.drawImage(waterStillTex, s * 3.2, syT, 3.2, 16 - syT, drawX + s * 8, sTopY, 8, hPx);
                                }
                            }
                        }
                    } else {
                        ctx.fillStyle = 'rgba(48, 114, 222, 0.68)';
                        ctx.fillRect(drawX, Math.min(topYL, topYR), TILE_SIZE, botY - Math.min(topYL, topYR));
                    }

                    if (isLeftDownWater && !isLeftWater && !isSolidLeft) {
                        if (waterFlowTex) {
                            ctx.drawImage(waterFlowTex, 0, 0, 3, 16, drawX - 2, topYL, 6, botY + 8 - topYL);
                        } else {
                            ctx.fillStyle = 'rgba(48, 114, 222, 0.68)';
                            ctx.fillRect(drawX - 2, topYL, 6, botY + 8 - topYL);
                        }
                    }
                    if (isRightDownWater && !isRightWater && !isSolidRight) {
                        if (waterFlowTex) {
                            ctx.drawImage(waterFlowTex, 13, 0, 3, 16, drawX + TILE_SIZE - 4, topYR, 6, botY + 8 - topYR);
                        } else {
                            ctx.fillStyle = 'rgba(48, 114, 222, 0.68)';
                            ctx.fillRect(drawX + TILE_SIZE - 4, topYR, 6, botY + 8 - topYR);
                        }
                    }

                    ctx.fillStyle = 'rgba(215, 240, 255, 0.85)';
                    for (let sx = 0; sx < TILE_SIZE; sx += 4) {
                        const t = (sx + 2) / TILE_SIZE;
                        const sy = Math.floor(topYL * (1 - t) + topYR * t);
                        const rippleOffset = ((sx / 4 + Math.floor(animTick / 6)) % 4 === 0) ? -1 : 0;
                        ctx.fillRect(drawX + sx, sy + rippleOffset, 4, 2);
                    }

                    if (isSolidLeft) {
                        ctx.fillStyle = 'rgba(240, 250, 255, 0.90)';
                        ctx.fillRect(drawX, topYL - 1, 4, 3);
                    }
                    if (isSolidRight) {
                        ctx.fillStyle = 'rgba(240, 250, 255, 0.90)';
                        ctx.fillRect(drawX + TILE_SIZE - 4, topYR - 1, 4, 3);
                    }
                }
            }
            ctx.restore();
        }

        // 2. RENDER LAVA (Clip-free 9-slice blits!)
        if (_visibleLavaPool.length > 0) {
            ctx.save();
            ctx.imageSmoothingEnabled = false;

            const getLavaNominalHeight = (gx, gy) => {
                const packed = getFluidPacked(gx, gy);
                if ((packed & 3) !== 2) return 0;
                const aboveP = getFluidPacked(gx, gy - 1);
                if ((aboveP & 3) === 2) return 1.0;
                if (packed & 128) return 1.0;
                if (packed & 64) return 0.94;
                const lvl = (packed >> 2) & 0xF;
                return Math.max(0.30, 0.90 - (lvl / (LAVA_FLOW_MAX + 1)) * 0.60);
            };

            for (let i = 0; i < _visibleLavaPool.length; i++) {
                const entry = _visibleLavaPool[i];
                const { fluidX, fluidY, drawX, drawY, packed: selfP } = entry;
                const aboveP = getFluidPacked(fluidX, fluidY - 1);
                const hasFluidAbove = ((aboveP & 3) === 2);

                const isSolidBelow = isSolidWorldBlock(fluidX, fluidY + 1, world[fluidX]?.[fluidY + 1]);
                const isSolidLeft = isSolidWorldBlock(fluidX - 1, fluidY, world[fluidX - 1]?.[fluidY]);
                const isSolidRight = isSolidWorldBlock(fluidX + 1, fluidY, world[fluidX + 1]?.[fluidY]);

                const leftP = getFluidPacked(fluidX - 1, fluidY);
                const isLeftLava = ((leftP & 3) === 2);
                const rightP = getFluidPacked(fluidX + 1, fluidY);
                const isRightLava = ((rightP & 3) === 2);

                const leftDownP = getFluidPacked(fluidX - 1, fluidY + 1);
                const isLeftDownLava = ((leftDownP & 3) === 2);
                const rightDownP = getFluidPacked(fluidX + 1, fluidY + 1);
                const isRightDownLava = ((rightDownP & 3) === 2);

                const leftUpP = getFluidPacked(fluidX - 1, fluidY - 1);
                const isLeftUpLava = ((leftUpP & 3) === 2);
                const rightUpP = getFluidPacked(fluidX + 1, fluidY - 1);
                const isRightUpLava = ((rightUpP & 3) === 2);

                if (hasFluidAbove) {
                    if (lavaStillTex) {
                        ctx.drawImage(lavaStillTex, drawX, drawY, TILE_SIZE, TILE_SIZE);
                    } else {
                        ctx.fillStyle = '#d4530c';
                        ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                    }
                    if (isSolidBelow) {
                        ctx.fillStyle = '#6e1804';
                        ctx.fillRect(drawX, drawY + TILE_SIZE - 2, TILE_SIZE, 2);
                    }
                    if (isSolidLeft) {
                        ctx.fillStyle = '#6e1804';
                        ctx.fillRect(drawX, drawY, 2, TILE_SIZE);
                    }
                    if (isSolidRight) {
                        ctx.fillStyle = '#6e1804';
                        ctx.fillRect(drawX + TILE_SIZE - 2, drawY, 2, TILE_SIZE);
                    }
                } else if (selfP & 128) {
                    let x0 = drawX;
                    if (!isSolidLeft && !isLeftLava) x0 = drawX + 2;
                    let x1 = drawX + TILE_SIZE;
                    if (!isSolidRight && !isRightLava) x1 = drawX + TILE_SIZE - 2;
                    const streamW = x1 - x0;

                    let y0 = drawY;
                    if (!hasFluidAbove) {
                        if (isLeftLava && !(leftP & 128)) {
                            const hLeftPour = getLavaNominalHeight(fluidX - 1, fluidY) * 0.75;
                            y0 = Math.floor(drawY + TILE_SIZE * (1.0 - hLeftPour));
                        } else if (isRightLava && !(rightP & 128)) {
                            const hRightPour = getLavaNominalHeight(fluidX + 1, fluidY) * 0.75;
                            y0 = Math.floor(drawY + TILE_SIZE * (1.0 - hRightPour));
                        }
                    }

                    if (!hasFluidAbove && isLeftLava && !(leftP & 128) && lavaFlowTex) {
                        ctx.drawImage(lavaFlowTex, drawX - 3, y0, 6, drawY + TILE_SIZE - y0);
                    } else if (!hasFluidAbove && isRightLava && !(rightP & 128) && lavaFlowTex) {
                        ctx.drawImage(lavaFlowTex, x1 - 3, y0, 6, drawY + TILE_SIZE - y0);
                    }

                    const bodyH = drawY + TILE_SIZE - y0;
                    if (lavaFlowTex && bodyH > 0 && streamW > 0) {
                        const syT = ((y0 - drawY) / TILE_SIZE) * 16;
                        const sxT = ((x0 - drawX) / TILE_SIZE) * 16;
                        const swT = (streamW / TILE_SIZE) * 16;
                        const shT = (bodyH / TILE_SIZE) * 16;
                        ctx.drawImage(lavaFlowTex, sxT, syT, swT, shT, x0, y0, streamW, bodyH);
                    } else if (bodyH > 0) {
                        ctx.fillStyle = '#cf4a0a';
                        ctx.fillRect(x0, y0, streamW, bodyH);
                    }

                    const belowP = getFluidPacked(fluidX, fluidY + 1);
                    const isLavaBelow = ((belowP & 3) === 2);

                    if (isSolidBelow) {
                        ctx.fillStyle = '#ffd738';
                        ctx.fillRect(x0 - 2, drawY + TILE_SIZE - 4, streamW + 4, 4);
                        ctx.fillStyle = '#fff08c';
                        ctx.fillRect(x0 + 1, drawY + TILE_SIZE - 3, Math.max(2, streamW - 2), 2);
                        if (advancedGraphics && Math.random() < 0.08) {
                            const spk = spawnParticle(fluidX * TILE_SIZE + 4 + Math.random() * (TILE_SIZE - 8), (fluidY + 1) * TILE_SIZE - 2, Math.random() < 0.5 ? '#ffd700' : '#ff5500');
                            if (spk) {
                                spk.vy = -1.2 - Math.random() * 1.5;
                                spk.vx = (Math.random() - 0.5) * 1.4;
                                spk.life = 20;
                            }
                        }
                    } else if (isLavaBelow && !(belowP & 128)) {
                        ctx.fillStyle = '#ffd738';
                        ctx.fillRect(x0 - 2, drawY + TILE_SIZE - 3, streamW + 4, 3);
                        ctx.fillStyle = '#fff08c';
                        ctx.fillRect(x0, drawY + TILE_SIZE - 2, streamW, 2);
                    }
                } else {
                    const hSelf = getLavaNominalHeight(fluidX, fluidY);
                    let hLeft;
                    if (isLeftLava) {
                        hLeft = (leftP & 128) ? Math.max(0.35, hSelf * 0.75) : (hSelf + getLavaNominalHeight(fluidX - 1, fluidY)) * 0.5;
                    } else if (isSolidLeft) hLeft = hSelf;
                    else if (isLeftUpLava) hLeft = 1.0;
                    else if (isLeftDownLava) hLeft = Math.max(0.35, hSelf * 0.75);
                    else hLeft = hSelf * 0.5;

                    let hRight;
                    if (isRightLava) {
                        hRight = (rightP & 128) ? Math.max(0.35, hSelf * 0.75) : (hSelf + getLavaNominalHeight(fluidX + 1, fluidY)) * 0.5;
                    } else if (isSolidRight) hRight = hSelf;
                    else if (isRightUpLava) hRight = 1.0;
                    else if (isRightDownLava) hRight = Math.max(0.35, hSelf * 0.75);
                    else hRight = hSelf * 0.5;

                    const topYL = drawY + Math.round((TILE_SIZE * (1.0 - hLeft)) / 2) * 2;
                    const topYR = drawY + Math.round((TILE_SIZE * (1.0 - hRight)) / 2) * 2;
                    const botY = drawY + TILE_SIZE;

                    if (lavaStillTex) {
                        if (topYL === topYR) {
                            const hPx = botY - topYL;
                            if (hPx > 0) {
                                const syT = ((topYL - drawY) / TILE_SIZE) * 16;
                                ctx.drawImage(lavaStillTex, 0, syT, 16, 16 - syT, drawX, topYL, TILE_SIZE, hPx);
                            }
                        } else {
                            for (let s = 0; s < 5; s++) {
                                const t = (s + 0.5) / 5;
                                const sTopY = Math.floor(topYL * (1 - t) + topYR * t);
                                const hPx = botY - sTopY;
                                if (hPx > 0) {
                                    const syT = ((sTopY - drawY) / TILE_SIZE) * 16;
                                    ctx.drawImage(lavaStillTex, s * 3.2, syT, 3.2, 16 - syT, drawX + s * 8, sTopY, 8, hPx);
                                }
                            }
                        }
                    } else {
                        ctx.fillStyle = '#b53c07';
                        ctx.fillRect(drawX, Math.min(topYL, topYR), TILE_SIZE, botY - Math.min(topYL, topYR));
                    }

                    if (isLeftDownLava && !isLeftLava && !isSolidLeft) {
                        if (lavaFlowTex) {
                            ctx.drawImage(lavaFlowTex, 0, 0, 3, 16, drawX - 2, topYL, 6, botY + 8 - topYL);
                        } else {
                            ctx.fillStyle = '#cf4a0a';
                            ctx.fillRect(drawX - 2, topYL, 6, botY + 8 - topYL);
                        }
                    }
                    if (isRightDownLava && !isRightLava && !isSolidRight) {
                        if (lavaFlowTex) {
                            ctx.drawImage(lavaFlowTex, 13, 0, 3, 16, drawX + TILE_SIZE - 4, topYR, 6, botY + 8 - topYR);
                        } else {
                            ctx.fillStyle = '#cf4a0a';
                            ctx.fillRect(drawX + TILE_SIZE - 4, topYR, 6, botY + 8 - topYR);
                        }
                    }

                    ctx.fillStyle = '#ffd738';
                    for (let sx = 0; sx < TILE_SIZE; sx += 4) {
                        const t = (sx + 2) / TILE_SIZE;
                        const sy = Math.floor(topYL * (1 - t) + topYR * t);
                        const rippleOffset = ((sx / 4 + Math.floor(animTick / 7)) % 3 === 0) ? -1 : 0;
                        ctx.fillRect(drawX + sx, sy + rippleOffset, 4, 2);
                    }

                    if ((fluidX + Math.floor(animTick / 10)) % 5 === 0) {
                        ctx.fillStyle = '#fff08c';
                        const midX = drawX + 12;
                        const midY = Math.floor((topYL + topYR) * 0.5);
                        ctx.fillRect(midX, midY - 1, 4, 2);
                    }

                    if (fabulousGraphics && fabulousConfig.lavaGlow && Math.random() < 0.03) {
                        spawnParticle(fluidX * TILE_SIZE + Math.random() * TILE_SIZE, fluidY * TILE_SIZE + 2, Math.random() < 0.5 ? '#ffd700' : '#ff4500');
                    } else if (advancedGraphics && Math.random() < 0.015) {
                        spawnParticle(fluidX * TILE_SIZE + Math.random() * TILE_SIZE, fluidY * TILE_SIZE + 2, '#ff4500');
                    }
                }
            }
            ctx.restore();
        }

        if (curAdvanced && caveSkyOpacity < 0.75) {
            ctx.save();
            ctx.globalAlpha = 0.82;
            const leafLimit = curPerfMode ? 6 : 16;
            for (let leaf = 0; leaf < leafLimit; leaf++) {
                let leafWorldX = (leaf * 227 + frameCount * (0.35 + leaf * 0.012)) % (WORLD_WIDTH * TILE_SIZE);
                let leafGridX = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.floor(leafWorldX / TILE_SIZE)));
                let leafFall = (frameCount * (0.7 + leaf * 0.025) + leaf * 41) % 190;
                let leafWorldY = surfaceHeights[leafGridX] * TILE_SIZE - 150 + leafFall;
                let leafX = leafWorldX - camera.x;
                let leafY = leafWorldY - camera.y;
                if (leafX < -12 || leafX > canvas.width + 12 || leafY < -12 || leafY > canvas.height + 12) continue;
                ctx.fillStyle = LEAF_COLORS[leaf % LEAF_COLORS.length];
                ctx.fillRect(Math.floor(leafX), Math.floor(leafY), leaf % 3 === 0 ? 8 : 6, leaf % 4 === 0 ? 5 : 7);
            }
            ctx.restore();
        }
        
        // Draw Remote Multiplayer Characters using advanced limb rendering & LERP interpolation
        for (let rpId in remotePlayers) {
            let rp = remotePlayers[rpId];
            if (!rp || rp.isDisconnected || (rp.lastSeenLocalTime && Date.now() - rp.lastSeenLocalTime > 15000)) {
                delete remotePlayers[rpId];
                continue;
            }
            if (rp.isDead) continue; // Skip drawing alive avatar when dead without deleting state

            if (rp.targetX !== undefined && rp.targetY !== undefined) {
                if (rp.renderX === undefined) rp.renderX = rp.targetX;
                if (rp.renderY === undefined) rp.renderY = rp.targetY;
                const dist = Math.hypot(rp.targetX - rp.renderX, rp.targetY - rp.renderY);
                if (dist > TILE_SIZE * 16) {
                    rp.renderX = rp.targetX;
                    rp.renderY = rp.targetY;
                } else {
                    const lerpFactor = Math.min(1.0, Math.max(0.10, 0.22 * ((frameDeltaMs || 16.67) / 16.67)));
                    rp.renderX += (rp.targetX - rp.renderX) * lerpFactor;
                    rp.renderY += (rp.targetY - rp.renderY) * lerpFactor;
                }
            }
            let remoteX = rp.renderX !== undefined ? rp.renderX : (rp.targetX || rp.x || 0);
            let remoteY = rp.renderY !== undefined ? rp.renderY : (rp.targetY || rp.y || 0);
            let drawX = Math.floor(remoteX - camera.x);
            let drawY = Math.floor(remoteY - camera.y);
            if (drawX < -120 || drawX > canvas.width + 120 || drawY < -140 || drawY > canvas.height + 140) continue;

            if (curAdvanced && cachedShadowCanvas) {
                const rpW = TILE_SIZE * 0.75;
                ctx.drawImage(cachedShadowCanvas, drawX + rpW/2 - rpW/2.5, drawY + (TILE_SIZE * 1.8) - 6, rpW * (2/2.5), 8);
            }
            
            let dx = (rp.targetX !== undefined ? rp.targetX : (rp.x || 0)) - remoteX;
            let dy = (rp.targetY !== undefined ? rp.targetY : (rp.y || 0)) - remoteY;
            let isClimbingRemote = Boolean(rp.isClimbing);
            let isMovingRemote = Boolean(rp.isMoving || Math.abs(rp.vx || 0) > 0.08 || Math.abs(dx) > 0.1);
            
            if (isClimbingRemote || isMovingRemote) {
                rp.walkAnimTime = (rp.walkAnimTime || 0) + 0.18;
            } else if (Math.abs(dy) > 0.5) {
                rp.walkAnimTime = Math.PI / 6; 
            } else {
                rp.walkAnimTime = 0;
            }

            if (rp.damageCooldown > 0) rp.damageCooldown--;

            if (rp.isGliding) {
                drawHangGliderWings(ctx, drawX, drawY, TILE_SIZE * 0.75, TILE_SIZE * 1.8, rp.facingRight !== false, (rp.vx || 0) * 0.04);
            }
            let canvasToDraw = rp.canvas || skinCanvasObj;
            drawCharacter(
                ctx, canvasToDraw, drawX, drawY, TILE_SIZE*0.75, TILE_SIZE*1.8,
                rp.facingRight !== false, rp.walkAnimTime || 0, isMovingRemote, (rp.damageCooldown || 0) > 0, null, null, false, rp.heldItem, isClimbingRemote,
                rp.equippedArmor || [null, null, null, null]
            );

            // Nametag
            let pName = (rp.playerName || rpId.substring(0,6)).substring(0,16);
            ctx.font = '16px "VT323"';
            let nameWidth = ctx.measureText(pName).width;
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.fillRect(drawX + (TILE_SIZE*0.75)/2 - nameWidth/2 - 4, drawY - 20, nameWidth + 8, 18);
            ctx.fillStyle = '#fff';
            ctx.textAlign = 'center';
            ctx.fillText(pName, drawX + (TILE_SIZE*0.75)/2, drawY - 6);
            ctx.textAlign = 'left';

            // Health bar above remote player
            if (Number.isFinite(rp.health) && rp.health < 20 && !rp.isDead) {
                const barW = TILE_SIZE * 0.75 + 16;
                const barH = 4;
                const barX = drawX - 8;
                const barY = drawY - 26;
                ctx.fillStyle = 'rgba(0,0,0,0.6)';
                ctx.fillRect(barX, barY, barW, barH);
                const healthFrac = Math.max(0, Math.min(1, rp.health / 20));
                let barColor = (rp.isPoisoned || rp.poisonTimer > 0) ? '#84cc16' : (healthFrac > 0.5 ? '#22c55e' : (healthFrac > 0.2 ? '#eab308' : '#ef4444'));
                ctx.fillStyle = barColor;
                ctx.fillRect(barX, barY, barW * healthFrac, barH);
            }

            // Poison particles rising from poisoned remote player
            if ((rp.isPoisoned || rp.poisonTimer > 0) && frameCount % 14 === 0 && !rp.isDead) {
                let pp = spawnParticle(remoteX + Math.random() * (TILE_SIZE * 0.75), remoteY + Math.random() * (TILE_SIZE * 1.5), '#4ade80');
                if (pp) {
                    pp.vy = -1.0 - Math.random() * 0.8;
                    pp.vx = (Math.random() - 0.5) * 0.8;
                    pp.life = 18;
                }
            }
        }

        const cullPad = 140;
        const viewMinX = camX - cullPad;
        const viewMaxX = camX + canvas.width + cullPad;
        const viewMinY = camY - cullPad;
        const viewMaxY = camY + canvas.height + cullPad;

        const renderAlpha = (typeof window !== 'undefined' && Number.isFinite(window._renderAlpha)) ? window._renderAlpha : 1;
        const drawInterpolated = (obj) => {
            const ox = obj.x;
            const oy = obj.y;
            const px = obj._prevX;
            const py = obj._prevY;
            if (px !== undefined && py !== undefined && renderAlpha < 0.999 && Math.abs(ox - px) < 128 && Math.abs(oy - py) < 128) {
                obj.x = px + (ox - px) * renderAlpha;
                obj.y = py + (oy - py) * renderAlpha;
                try {
                    obj.draw(ctx, camX, camY);
                } finally {
                    obj.x = ox;
                    obj.y = oy;
                }
            } else {
                obj.draw(ctx, camX, camY);
            }
        };

        if (Array.isArray(droppedItems)) {
            for (let i = 0; i < droppedItems.length; i++) {
                const d = droppedItems[i];
                if (!d || typeof d.draw !== 'function') continue;
                if (d.x < viewMinX || d.x > viewMaxX || d.y < viewMinY || d.y > viewMaxY) continue;
                drawInterpolated(d);
            }
        }
        const curEntities = (typeof window !== 'undefined' && Array.isArray(window.entities)) ? window.entities : (Array.isArray(entities) ? entities : []);
        for (let i = 0; i < curEntities.length; i++) {
            const e = curEntities[i];
            if (!e || typeof e.draw !== 'function') continue;
            if (e.x + (e.width || 64) < viewMinX || e.x > viewMaxX || e.y + (e.height || 64) < viewMinY || e.y > viewMaxY) continue;
            try {
                drawInterpolated(e);
            } catch (entErr) {
                console.error("Entity draw error:", e, entErr);
            }
        }
        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        const curActiveProjectiles = (typeof activeProjectiles !== 'undefined' && Array.isArray(activeProjectiles)) ? activeProjectiles : (typeof window !== 'undefined' && Array.isArray(window.activeProjectiles) ? window.activeProjectiles : []);
        if (curPlayer) {
            if (curPlayer.grappleState?.active && !curActiveProjectiles.some(p => p && p.isGrappleHook)) {
                drawGrappleLine(ctx, curPlayer, camX, camY);
            }
            if (curPlayer.isGliding && !curPlayer.isDead) {
                const glX = curPlayer.renderX !== undefined ? curPlayer.renderX : curPlayer.x;
                const glY = curPlayer.renderY !== undefined ? curPlayer.renderY : curPlayer.y;
                drawHangGliderWings(ctx, Math.floor(glX - camX), Math.floor(glY - camY), curPlayer.width || 24, curPlayer.height || 48, curPlayer.facingRight !== false, (curPlayer.vx || 0) * 0.04);
            }
            if (typeof curPlayer.draw === 'function') {
                try {
                    drawInterpolated(curPlayer);
                } catch (pErr) {
                    console.error("Player draw error:", pErr);
                }
            }
        }

        // Developer Cheats: Render Hitboxes
        if (typeof window !== 'undefined' && window.devCheats?.showHitboxes) {
            ctx.save();
            ctx.lineWidth = 1.5;
            if (player) {
                ctx.strokeStyle = '#22c55e';
                ctx.strokeRect(player.x - camX, player.y - camY, player.width, player.height);
                ctx.font = '14px VT323, monospace';
                ctx.fillStyle = '#22c55e';
                ctx.fillText(`Player HP:${Math.round(player.health)}`, player.x - camX, player.y - camY - 4);
            }
            entities.forEach(e => {
                const isHostile = (typeof Zombie !== 'undefined' && e instanceof Zombie) || (typeof Creeper !== 'undefined' && e instanceof Creeper) || (typeof Scorpion !== 'undefined' && e instanceof Scorpion) || (typeof Gloomstalker !== 'undefined' && e instanceof Gloomstalker) || Boolean(e?.isHostile);
                ctx.strokeStyle = isHostile ? '#ef4444' : '#38bdf8';
                ctx.strokeRect(e.x - camX, e.y - camY, e.width, e.height);
                ctx.font = '12px VT323, monospace';
                ctx.fillStyle = ctx.strokeStyle;
                const name = e.constructor?.name || 'Entity';
                ctx.fillText(`${name} ${e.health !== undefined ? Math.round(e.health) : ''}`, e.x - camX, e.y - camY - 2);
            });
            if (Array.isArray(droppedItems)) {
                droppedItems.forEach(item => {
                    if (!item) return;
                    ctx.strokeStyle = '#eab308';
                    ctx.strokeRect(item.x - camX, item.y - camY, item.width || 12, item.height || 12);
                });
            }
            ctx.restore();
        }
        
        // Poison particles rising from local player
        if (curPlayer && curPlayer.poisonTimer > 0 && frameCount % 14 === 0 && !curPlayer.isDead) {
            spawnParticle(curPlayer.x + Math.random() * curPlayer.width, curPlayer.y + Math.random() * curPlayer.height, '#4ade80', {
                vy: -1.0 - Math.random() * 0.8,
                vx: (Math.random() - 0.5) * 0.8,
                life: 18
            });
        }
        // Unified particle pool + legacy particles draw with viewport culling
        drawAllParticles(ctx, camX, camY, canvas.width, canvas.height);
        drawNoteParticles(ctx, camX, camY);
        for (let i = 0; i < floatingTexts.length; i++) {
            const t = floatingTexts[i];
            if (t && typeof t.draw === 'function') t.draw(ctx, camX, camY);
        }
        // Draw falling blocks and projectiles with viewport culling
        const curFallingBlocks = (typeof fallingBlocks !== 'undefined' && Array.isArray(fallingBlocks)) ? fallingBlocks : (typeof window !== 'undefined' && Array.isArray(window.fallingBlocks) ? window.fallingBlocks : []);
        for (let i = 0; i < curFallingBlocks.length; i++) {
            const fb = curFallingBlocks[i];
            if (!fb || typeof fb.draw !== 'function') continue;
            if (fb.x < viewMinX || fb.x > viewMaxX || fb.y < viewMinY || fb.y > viewMaxY) continue;
            drawInterpolated(fb);
        }
        for (let i = 0; i < curActiveProjectiles.length; i++) {
            const proj = curActiveProjectiles[i];
            if (!proj || typeof proj.draw !== 'function') continue;
            if (proj.x < viewMinX || proj.x > viewMaxX || proj.y < viewMinY || proj.y > viewMaxY) continue;
            drawInterpolated(proj);
        }

        if (curAdvanced) {
            ctx.save();
            ctx.globalAlpha = 0.22;
            ctx.fillStyle = '#d5c9a3';
            const moteCount = curPerfMode ? 4 : 14;
            for (let mote = 0; mote < moteCount; mote++) {
                let moteX = ((mote * 173 + frameCount * (0.18 + mote * 0.01)) % (canvas.width + 40)) - 20;
                let moteY = ((mote * 97 + frameCount * (0.11 + mote * 0.008)) % (canvas.height + 40)) - 20;
                ctx.fillRect(Math.floor(moteX), Math.floor(moteY), mote % 3 === 0 ? 3 : 2, mote % 4 === 0 ? 3 : 2);
            }
            ctx.restore();
        }

        if (STATE === 'PLAYING' && !isInventoryOpen) {
            let hX = Math.floor(mouse.worldX / TILE_SIZE); let hY = Math.floor(mouse.worldY / TILE_SIZE);
            let pCX = player.x + player.width/2; let pCY = player.y + player.height/2;
            let hCX = hX * TILE_SIZE + TILE_SIZE/2; let hCY = hY * TILE_SIZE + TILE_SIZE/2;
            
            if (hX >= 0 && hX < WORLD_WIDTH && hY >= 0 && hY < WORLD_HEIGHT) {
                if (Math.hypot(pCX-hCX, pCY-hCY) / TILE_SIZE <= REACH) {
                    let drawX = hX * TILE_SIZE - camX; let drawY = hY * TILE_SIZE - camY;
                    const curBgMode = (typeof window !== 'undefined' && window.isBackgroundBuildMode !== undefined) ? window.isBackgroundBuildMode : isBackgroundBuildMode;
                    ctx.strokeStyle = curBgMode ? 'rgba(245, 158, 11, 0.95)' : 'rgba(255, 255, 255, 0.5)';
                    ctx.lineWidth = curBgMode ? 2.5 : 2;
                    ctx.strokeRect(drawX, drawY, TILE_SIZE, TILE_SIZE);

                    const curMiningTarget = (typeof miningTarget !== 'undefined' && miningTarget) ? miningTarget : (typeof window !== 'undefined' ? window.miningTarget : null);
                    if (curMiningTarget && curMiningTarget.x === hX && curMiningTarget.y === hY && curMiningTarget.progress > 0) {
                        const curActiveBgWorld = (typeof bgWorld !== 'undefined' && bgWorld) ? bgWorld : (backgroundWorld || (typeof window !== 'undefined' ? window.bgWorld : null));
                        let activeBlock = curBgMode ? (curActiveBgWorld && curActiveBgWorld[hX]?.[hY] ? curActiveBgWorld[hX][hY] : IDS.AIR) : (world && world[hX] ? world[hX][hY] : IDS.AIR);
                        let ratio = Math.max(0, Math.min(1, curMiningTarget.progress / (HARDNESS[activeBlock] || 100)));
                        let stageIdx = Math.min(9, Math.floor(ratio * 10));
                        const crackPixels = (typeof BLOCK_CRACK_STAGES !== 'undefined' && BLOCK_CRACK_STAGES[stageIdx]) ? BLOCK_CRACK_STAGES[stageIdx] : [];

                        ctx.save();
                        ctx.beginPath();
                        ctx.rect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                        ctx.clip();

                        // 1. Subtle block structural stress darkening as damage increases
                        if (ratio > 0.15) {
                            ctx.fillStyle = curBgMode ? `rgba(180, 83, 9, ${ratio * 0.18})` : `rgba(0, 0, 0, ${ratio * 0.22})`;
                            ctx.fillRect(drawX, drawY, TILE_SIZE, TILE_SIZE);
                        }

                        // 2. Stable pixel-art cracks without screen/crack jitter
                        if (crackPixels.length > 0) {
                            // 3. Pixel-Art 3D Relief Highlight (+1px physical offset)
                            ctx.fillStyle = curBgMode ? 'rgba(255, 235, 175, 0.40)' : 'rgba(255, 255, 255, 0.35)';
                            for (let i = 0; i < crackPixels.length; i++) {
                                const [tx, ty] = crackPixels[i];
                                const x0 = Math.floor(tx * TILE_SIZE / 16);
                                const x1 = Math.floor((tx + 1) * TILE_SIZE / 16);
                                const y0 = Math.floor(ty * TILE_SIZE / 16);
                                const y1 = Math.floor((ty + 1) * TILE_SIZE / 16);
                                ctx.fillRect(drawX + x0 + 1, drawY + y0 + 1, x1 - x0, y1 - y0);
                            }

                            // 4. Pixel-Art Dark Core Fracture Fissure (Snap-to-grid 16x16 texels)
                            ctx.fillStyle = curBgMode ? 'rgba(120, 53, 15, 0.96)' : 'rgba(10, 10, 10, 0.95)';
                            for (let i = 0; i < crackPixels.length; i++) {
                                const [tx, ty] = crackPixels[i];
                                const x0 = Math.floor(tx * TILE_SIZE / 16);
                                const x1 = Math.floor((tx + 1) * TILE_SIZE / 16);
                                const y0 = Math.floor(ty * TILE_SIZE / 16);
                                const y1 = Math.floor((ty + 1) * TILE_SIZE / 16);
                                ctx.fillRect(drawX + x0, drawY + y0, x1 - x0, y1 - y0);
                            }
                        }

                        ctx.restore();
                    }

                    // Controller Aim Reticle Overlay
                    if (typeof window !== 'undefined' && window.GamepadManager && window.GamepadManager.isUsingGamepad) {
                        let reticleX = Math.round(mouse.worldX - camX);
                        let reticleY = Math.round(mouse.worldY - camY);
                        ctx.save();
                        ctx.fillStyle = curBgMode ? '#f59e0b' : '#38bdf8';
                        ctx.fillRect(reticleX - 4, reticleY - 1, 9, 2);
                        ctx.fillRect(reticleX - 1, reticleY - 4, 2, 9);
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(reticleX, reticleY, 1, 1);
                        ctx.restore();
                    }
                }
            }
        }

        // Fast TypedArray BFS Lighting + Held Dynamic Light + Bloom Glows
        if (curAdvanced && typeof computeAndRenderLighting === 'function') {
            computeAndRenderLighting(ctx, camX, camY, canvas.width, canvas.height, startCol, endCol, startRow, endRow, visibleFluids, visibleLightSources);
        }

        // Dynamic Multi-Weather Pass (rain, thunderstorm + flash, snow, sandstorm, ash, petals, mist, spores)
        if (weatherSystem && typeof weatherSystem.draw === 'function') {
            weatherSystem.draw(ctx, camX, camY, canvas.width, canvas.height, caveSkyOpacity);
        }

        let atmosphereColor = null;
        if (timeOfDay >= 0.36 && timeOfDay < 0.48) {
            const warmFactor = Math.sin((timeOfDay - 0.36) / 0.12 * Math.PI);
            atmosphereColor = `rgba(255, 120, 50, ${(warmFactor * 0.035).toFixed(4)})`;
        } else if (timeOfDay >= 0.48 && timeOfDay < 0.84) {
            atmosphereColor = 'rgba(18, 32, 75, 0.035)';
        } else if (timeOfDay >= 0.84 && timeOfDay < 0.96) {
            const dawnFactor = Math.sin((timeOfDay - 0.84) / 0.12 * Math.PI);
            atmosphereColor = `rgba(255, 180, 80, ${(dawnFactor * 0.025).toFixed(4)})`;
        }
        if (atmosphereColor) {
            ctx.fillStyle = atmosphereColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        if (!curPerfMode && curAdvanced) {
            if (showHeatShimmer && (!curFabulous || fabulousConfig.heatShimmer)) drawDesertHeatShimmer(ctx, canvas.width, canvas.height, camera.x);
            if (!curFabulous || fabulousConfig.godRays) drawForestGodRays(ctx, canvas.width, canvas.height, camera.x, camera.y);
            if (!curFabulous || fabulousConfig.windBreeze) drawPlainsWindBreeze(ctx, canvas.width, canvas.height, camera.x, camera.y);
            if (!curFabulous || fabulousConfig.ambientParticles) updateAndDrawFabulousParticles(ctx, camera.x, camera.y, canvas.width, canvas.height);
        }
        if (showBiomeGrading && (!curFabulous || fabulousConfig.colorGrading)) drawBiomeGrading(ctx, canvas.width, canvas.height);
        if (showVignette && !curPerfMode && (!curFabulous || fabulousConfig.vignette)) drawVignette(ctx, canvas.width, canvas.height);
        drawUnderwaterScreenEffect(ctx, canvas.width, canvas.height);

        // Smoothly darken and illuminate orange frame in Background Build Mode (cached radial vignette)
        const curBgModeForDarkness = (typeof window !== 'undefined' && window.isBackgroundBuildMode !== undefined) ? window.isBackgroundBuildMode : isBackgroundBuildMode;
        const targetBgDarkness = curBgModeForDarkness ? 0.45 : 0;
        setEngineBgBuildDarknessAlpha(bgBuildDarknessAlpha + (targetBgDarkness - bgBuildDarknessAlpha) * 0.18);
        if (bgBuildDarknessAlpha > 0.005) {
            ctx.save();
            ctx.fillStyle = `rgba(18, 12, 6, ${(bgBuildDarknessAlpha * 0.55).toFixed(3)})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const bgVig = getCachedBgBuildVignette(canvas.width, canvas.height);
            if (bgVig) {
                ctx.globalAlpha = Math.min(1, bgBuildDarknessAlpha * 2.1);
                ctx.drawImage(bgVig, 0, 0);
                ctx.globalAlpha = 1;
            }

            const frameAlpha = (bgBuildDarknessAlpha * 0.75).toFixed(3);
            ctx.strokeStyle = `rgba(255, 150, 30, ${frameAlpha})`;
            ctx.lineWidth = 4;
            ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
            ctx.restore();
        }

        if (isSleeping) {
            const elapsed = sleepStartTime ? (performance.now() - sleepStartTime) : 500;
            const progress = Math.min(1, elapsed / (sleepTransitionMs || 2200));
            ctx.save();
            const darkAlpha = Math.min(0.92, 0.35 + progress * 0.57);
            ctx.fillStyle = `rgba(5, 5, 12, ${darkAlpha.toFixed(2)})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 24px Minecraft, sans-serif';
            const zDots = '.'.repeat(1 + (Math.floor(elapsed / 400) % 3));
            const sleepText = `Sleeping${zDots} [Zzz]`;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
            ctx.fillText(sleepText, canvas.width / 2 + 2, canvas.height / 2 - 8);
            ctx.fillStyle = '#ffffff';
            ctx.fillText(sleepText, canvas.width / 2, canvas.height / 2 - 10);
            ctx.font = '14px Minecraft, sans-serif';
            ctx.fillStyle = '#aaaaaa';
            ctx.fillText('Press any movement key to wake up', canvas.width / 2, canvas.height / 2 + 25);
            ctx.restore();
        }

        _lastRenderMs = performance.now() - renderT0;
    }

// Global Window Registration for cross-module compatibility
if (typeof window !== 'undefined') {
    window.canvas = canvas;
    window.ctx = ctx;
    window.initCanvases = initCanvases;
    window.resizeCanvases = resizeCanvases;
    window.updateCamera = updateCamera;
    window.drawWorld = drawWorld;
    window.visibleFluids = visibleFluids;
    window.invalidateTerrainChunk = invalidateTerrainChunk;
    window.invalidateAllTerrainChunks = invalidateAllTerrainChunks;
    window.getPerformanceMetrics = getPerformanceMetrics;
    window.setUpdateTimingMs = setUpdateTimingMs;
    window.setFrameTimingMs = setFrameTimingMs;
}