// =============================================================================
// WEBCRAFT 2D - MAIN MODULE (main.js)
// Central Hub, Game State, Audio Engine, Game Simulation & Boot Sequence
// =============================================================================

import * as Network from './network.js';
import * as Engine from './engine.js';
import * as UI from './ui.js';
import * as Gamepad from './gamepad.js';
import * as WebcraftStorage from './storage.js';
import { RiftExplorerSpawner } from './riftexplorerspawner.js';
import { AtlasTradeManager } from './atlastrademanager.js';
import { DevConsole } from './devconsole.js';

// Expose exports to window for HTML inline event handlers (e.g. onclick)
import {
    IDS, ID_NAMES, TILE_SIZE, WORLD_WIDTH, WORLD_HEIGHT, HARDNESS, REACH, MOVE_SPEED, JUMP_FORCE,
    BED_LENGTH, CAVE_SKY_FADE_TILES, CAVE_SKY_START_TILES, DIFFICULTIES, DIRT_TO_GRASS_DAYS,
    LAVA_FLOW_INTERVAL, LAVA_FLOW_MAX, LEAF_DECAY_MIN_FRAMES, LEAF_DECAY_RANDOM_FRAMES,
    SAPLING_GROWTH_DAYS, SNOW_REGROWTH_DAYS, WATER_FLOW_INTERVAL, WATER_FLOW_MAX,
    canHarvestBlock, canSaplingGrowAt, checkSandFallAbove, currentWorldSize, getBedPairStart,
    getBlockColor, getChestGroup, getChestKey, getDayDifficultyMultiplier, getDayHungerDrainMultiplier,
    getDoorBaseY, getMaxAnimals, getRequiredMiningTier, isBackgroundBuildingBlock, isDoorBlock, isJungleDoorBlock, isClimbableBlock,
    isFoodItem, isOpenDoorBlock, isSolidWorldBlock, isWorldMapOpen, notifyBlockedSaplings,
    isPickaxe, isAxe, isShovel, isSword, isHoe, isShears, isPickaxeBlock, isAxeBlock, isShovelBlock, isShearsBlock,
    isGadget, isPotion, tryVeinMine,
    scheduleDirtToGrass, scheduleSnowRegrowth, scheduleTreeLeafDecay, setWorldDimensions,
    showClouds, showDebug, autoJumpEnabled, graphicsMode, advancedGraphics,
    fabulousGraphics, introEnabled, introPhase, introTimer, selectedDiffChoice, settingsPreviousState,
    performanceMode, dynamicWeatherEnabled, veinMinerEnabled,
    weatherSystem, updateAllParticles, updateNoteParticles,
    invalidateTerrainChunk, invalidateAllTerrainChunks, setUpdateTimingMs, setFrameTimingMs,
    playerName, sleepWakeVersion, mpPeerIds, lastWorldSyncTime, lastWorldStateTimestamp, lastDamageEventId,
    mpPlayerSyncPending, mpPlayerSyncQueued, mpPlayerSyncPendingStartTime, mpWorldSyncPending,
    lastSyncTime, lastSentSkinData, lastFluidStateTimestamp, menuBgCanvas, menuCtx, hotbarSize,
    Player, Zombie, Pig, Chicken, Sheep, Cow, Creeper, Scorpion, Gloomstalker, GloomTetherProjectile, FallingBlock, SnowballProjectile, Pigeon, Parrot,
    Particle, FloatingText, Cloud, ItemDrop,
    generateWorld, getInitialSpawnPoint, drawCharacter, drawPlayerPreview,
    startPlayerPreviewWalk, ensureDesertScorpions, ensureTreeWoodNonCollidable, sanitizeTreeWoodCollision, dismountAllShoulderParrots,
    setEngineNonCollidableTreeWood,
    textures, getPlayerCaveSkyOpacity, getWorldSurfaceY,
    setEngineWorld, setEngineBgWorld, setEnginePlayer, setEngineSurfaceHeights,
    setEngineInventory, setEngineEquippedArmor, setEngineEntities, setEngineFluids,
    setEngineFurnaces, setEngineJukeboxes, setEngineChests, setEngineDroppedItems, setEngineSaplingGrowthQueue, setEngineState, setGameState as setEngineGameState,
    setEngineTimeOfDay, setEngineDayCount, setEngineFrameCount, setEngineCurrentWorldId,
    setEngineCurrentDifficulty, setEngineIsMultiplayer, setEngineCurrentMpRoom,
    setEngineCurrentMpWorldName, setEngineRemotePlayers, setEngineIsSleeping, setEngineSleepStartTime,
    setEngineIsBackgroundBuildMode, setEngineIsInventoryOpen, setSelectedHotbarIndex as setEngineSelectedHotbarIndex, setAttackAnimationTimer,
    drawMenuBackground, drawWorld, updateCamera,
    getSnowBiomeRatio, initCanvases, resizeCanvases, canvas, ctx,
    lightCanvas, lightCtx, LIGHT_SCALE, updateCachedVignette,
    PHYSICS_TICK_RATE, PHYSICS_TICK_MS, fpsCap,
    updateFluids, getFluid, setFluid, removeFluid, wakeFluidsAround, syncChest,
    spawnAnimals, spawnMobs, GRAVITY, TERMINAL_VELOCITY, DAY_LENGTH_FRAMES, DAY_LENGTH,
    updateTreeLeafDecay, updateSaplingGrowth, updateCropGrowth, updateNaturalRegrowth, checkWaterNearCrop, registerPlantedCrop, processDroppedItems,
    miningTarget,
    world, bgWorld, player, inventory, equippedArmor, entities, mobs, activeProjectiles, fallingBlocks,
    particles, noteParticles, spawnNoteParticle, floatingTexts, clouds, fluids, fluidTick, furnaces, jukeboxes, chests,
    mouse, keys, camera, isMultiplayer, currentMpRoom, currentMpWorldName, remotePlayers, isSleeping,
    sleepStartTime, isBackgroundBuildMode, bgBuildDarknessAlpha, nonCollidableTreeWood, leafDecayQueue, treeDecayClusters,
    saplingGrowthQueue, saplingBlockedWarnings, cropGrowthQueue, dirtToGrassQueue, snowRegrowthQueue,
    hotbarWheelLockUntil,
    surfaceHeights, droppedItems, timeOfDay, dayCount, frameCount, STATE,
    currentDifficulty, currentWorldId,
    keepInventory, currentWorldAchievementsEnabled
} from './engine.js';

import { jukebox, getAudioTrack, saveAudioTrack, deleteAudioTrack } from './jukebox.js';
import { updateMusicPlayerHUD, ejectActiveJukebox } from './ui.js';

export {
    IDS, ID_NAMES, TILE_SIZE, WORLD_WIDTH, WORLD_HEIGHT, HARDNESS, REACH, MOVE_SPEED, JUMP_FORCE,
    BED_LENGTH, CAVE_SKY_FADE_TILES, CAVE_SKY_START_TILES, DIFFICULTIES, DIRT_TO_GRASS_DAYS,
    LAVA_FLOW_INTERVAL, LAVA_FLOW_MAX, LEAF_DECAY_MIN_FRAMES, LEAF_DECAY_RANDOM_FRAMES,
    SAPLING_GROWTH_DAYS, SNOW_REGROWTH_DAYS, WATER_FLOW_INTERVAL, WATER_FLOW_MAX,
    canHarvestBlock, canSaplingGrowAt, checkSandFallAbove, currentWorldSize, getBedPairStart,
    getBlockColor, getChestGroup, getChestKey, getDayDifficultyMultiplier, getDayHungerDrainMultiplier,
    getDoorBaseY, getMaxAnimals, getRequiredMiningTier, isBackgroundBuildingBlock, isDoorBlock,
    isFoodItem, isOpenDoorBlock, isSolidWorldBlock, isWorldMapOpen, notifyBlockedSaplings,
    isGadget, isPotion, tryVeinMine,
    weatherSystem, updateAllParticles, updateNoteParticles,
    invalidateTerrainChunk, invalidateAllTerrainChunks, setUpdateTimingMs, setFrameTimingMs,
    scheduleDirtToGrass, scheduleSnowRegrowth, scheduleTreeLeafDecay, setWorldDimensions,
    showClouds, showDebug, autoJumpEnabled, graphicsMode, advancedGraphics,
    fabulousGraphics, introEnabled, introPhase, introTimer, selectedDiffChoice, settingsPreviousState,
    playerName, sleepWakeVersion, mpPeerIds, lastWorldSyncTime, lastWorldStateTimestamp, lastDamageEventId,
    mpPlayerSyncPending, mpPlayerSyncQueued, mpPlayerSyncPendingStartTime, mpWorldSyncPending,
    lastSyncTime, lastSentSkinData, lastFluidStateTimestamp, menuBgCanvas, menuCtx, hotbarSize,
    Player, Zombie, Pig, Chicken, Sheep, Cow, Creeper, Scorpion, Gloomstalker, GloomTetherProjectile, FallingBlock, SnowballProjectile, Pigeon,
    Particle, FloatingText, Cloud, ItemDrop,
    generateWorld, getInitialSpawnPoint, drawCharacter, drawPlayerPreview,
    startPlayerPreviewWalk, ensureDesertScorpions, ensureTreeWoodNonCollidable,
    setEngineNonCollidableTreeWood,
    textures, getPlayerCaveSkyOpacity, getWorldSurfaceY,
    setEngineWorld, setEngineBgWorld, setEnginePlayer, setEngineSurfaceHeights,
    setEngineInventory, setEngineEquippedArmor, setEngineEntities, setEngineFluids,
    setEngineFurnaces, setEngineJukeboxes, setEngineChests, setEngineDroppedItems, setEngineState,
    setEngineTimeOfDay, setEngineDayCount, setEngineFrameCount, setEngineCurrentWorldId,
    setEngineCurrentDifficulty, setEngineIsMultiplayer, setEngineCurrentMpRoom,
    setEngineCurrentMpWorldName, setEngineRemotePlayers, setEngineIsSleeping,
    setEngineIsBackgroundBuildMode, setEngineIsInventoryOpen, setAttackAnimationTimer,
    drawMenuBackground, drawWorld, updateCamera,
    getSnowBiomeRatio, initCanvases, resizeCanvases, canvas, ctx,
    lightCanvas, lightCtx, LIGHT_SCALE, updateCachedVignette,
    PHYSICS_TICK_RATE, PHYSICS_TICK_MS, fpsCap,
    updateFluids, getFluid, setFluid, removeFluid, wakeFluidsAround, syncChest,
    spawnAnimals, spawnMobs, GRAVITY, TERMINAL_VELOCITY, DAY_LENGTH_FRAMES, DAY_LENGTH,
    updateTreeLeafDecay, updateSaplingGrowth, updateCropGrowth, updateNaturalRegrowth, checkWaterNearCrop, registerPlantedCrop, processDroppedItems,
    miningTarget,
    world, bgWorld, player, inventory, equippedArmor, entities, mobs, activeProjectiles, fallingBlocks,
    particles, noteParticles, spawnNoteParticle, floatingTexts, clouds, fluids, fluidTick, furnaces, jukeboxes, chests,
    mouse, keys, camera, isMultiplayer, currentMpRoom, currentMpWorldName, remotePlayers, isSleeping,
    sleepStartTime, isBackgroundBuildMode, bgBuildDarknessAlpha, nonCollidableTreeWood, leafDecayQueue, treeDecayClusters,
    saplingGrowthQueue, saplingBlockedWarnings, cropGrowthQueue, dirtToGrassQueue, snowRegrowthQueue,
    hotbarWheelLockUntil,
    surfaceHeights, droppedItems, timeOfDay, dayCount, frameCount, STATE,
    currentDifficulty, currentWorldId,
    keepInventory, currentWorldAchievementsEnabled,
    jukebox, getAudioTrack, saveAudioTrack, deleteAudioTrack,
    updateMusicPlayerHUD, ejectActiveJukebox
};

export let attackAnimationTimer = 0;
export let selectedHotbarIndex = 0;
export let heldItemObj = null;
export let heldItemIndex = -1;
export let heldItemDraggedOutside = false;

// Deferred animal spawn queue — drained at 2/frame to avoid spawning
// all deficit animals in a single frame at the day/night rollover.
let pendingAnimalSpawns = 0;
// Set true for exactly one frame when the day count rolls over, so
// spawnMobs() is skipped that frame (already expensive enough).
let dayJustRolled = false;

export function setSelectedHotbarIndex(idx) {
    if (selectedHotbarIndex !== idx) {
        if (typeof miningTarget !== 'undefined' && miningTarget) {
            miningTarget.progress = 0;
            miningTarget.toolId = null;
            miningTarget.slotIndex = idx;
        }
        if (typeof window !== 'undefined' && window.miningTarget) {
            window.miningTarget.progress = 0;
            window.miningTarget.toolId = null;
            window.miningTarget.slotIndex = idx;
        }
    }
    selectedHotbarIndex = idx;
    if (typeof setEngineSelectedHotbarIndex === 'function') setEngineSelectedHotbarIndex(idx);
    if (typeof UI !== 'undefined' && typeof UI.setSelectedHotbarIndex === 'function') UI.setSelectedHotbarIndex(idx);
    if (typeof window !== 'undefined') window.selectedHotbarIndex = idx;
}
try { if (typeof window !== 'undefined') { window.setMainSelectedHotbarIndex = (idx) => { selectedHotbarIndex = idx; }; window.setSelectedHotbarIndex = setSelectedHotbarIndex; } } catch(e) {}

export function setHeldItemObj(obj) {
    heldItemObj = obj;
    if (typeof UI !== 'undefined' && typeof UI.setHeldItemObj === 'function') UI.setHeldItemObj(obj);
    if (typeof window !== 'undefined') window.heldItemObj = obj;
}
try { if (typeof window !== 'undefined') { window.setMainHeldItemObj = (obj) => { heldItemObj = obj; }; window.setHeldItemObj = setHeldItemObj; } } catch(e) {}

export function setGameState(newState) {
    if (typeof setEngineState === 'function') setEngineState(newState);
    if (typeof UI !== 'undefined' && typeof UI.setUIState === 'function') UI.setUIState(newState);
    if (typeof window !== 'undefined') window.STATE = newState;
}
try { if (typeof window !== 'undefined') window.setGameState = setGameState; } catch(e) {}

export function setMainIsBackgroundBuildMode(mode) {
    if (typeof window !== 'undefined') window.isBackgroundBuildMode = mode;
    if (typeof setEngineIsBackgroundBuildMode === 'function') setEngineIsBackgroundBuildMode(mode);
}
try { if (typeof window !== 'undefined') window.setMainIsBackgroundBuildMode = setMainIsBackgroundBuildMode; } catch(e) {}
export let openedFurnace = null;
export function setMainOpenedFurnace(f) {
    openedFurnace = f;
    if (typeof window !== 'undefined') window.openedFurnace = f;
}
try { if (typeof window !== 'undefined') window.setMainOpenedFurnace = setMainOpenedFurnace; } catch(e) {}
export let openedChest = null;
export function setMainOpenedChest(c) {
    openedChest = c;
    if (typeof window !== 'undefined') window.openedChest = c;
}
try { if (typeof window !== 'undefined') window.setMainOpenedChest = setMainOpenedChest; } catch(e) {}
export let isInventoryOpen = false;
export function setMainIsInventoryOpen(val) {
    isInventoryOpen = val;
    if (typeof window !== 'undefined') window.isInventoryOpen = val;
}
try { if (typeof window !== 'undefined') window.setMainIsInventoryOpen = setMainIsInventoryOpen; } catch(e) {}
export let monstersKilledCount = 0;
export let deepBlocksMinedCount = 0;
export let caveSkyOpacity = 0;
export let tooltipEl = null;

export let physicsAccumulator = 0;
export let lastFrameTime = 0;
export let lastRenderTime = 0;
export let currentFps = 60;
export let frameDeltaMs = 16.6;
export let lastPlayerActivityAt = Date.now();
export let lastAutosaveTimestamp = Date.now();

export function updateUI(refreshCrafting = true) { if (typeof UI !== 'undefined' && typeof UI.updateUI === 'function') return UI.updateUI(refreshCrafting); if (typeof window !== 'undefined' && typeof window.updateUI === 'function' && window.updateUI !== updateUI) return window.updateUI(refreshCrafting); }
export function triggerHotbarItemPopup() { if (typeof UI !== 'undefined' && typeof UI.triggerHotbarItemPopup === 'function') return UI.triggerHotbarItemPopup(); if (typeof window !== 'undefined' && typeof window.triggerHotbarItemPopup === 'function') return window.triggerHotbarItemPopup(); }
export function updateHealthUI() { if (typeof window !== 'undefined' && typeof window.updateHealthUI === 'function' && window.updateHealthUI !== updateHealthUI) return window.updateHealthUI(); }
export function updateHungerUI() { if (typeof window !== 'undefined' && typeof window.updateHungerUI === 'function' && window.updateHungerUI !== updateHungerUI) return window.updateHungerUI(); }
export function updateTimeUI() { if (typeof window !== 'undefined' && typeof window.updateTimeUI === 'function' && window.updateTimeUI !== updateTimeUI) return window.updateTimeUI(); }
export function updateTutorialUI() {}
export function updateArmorUI() { if (typeof window !== 'undefined' && typeof window.updateArmorUI === 'function' && window.updateArmorUI !== updateArmorUI) return window.updateArmorUI(); }
export function updateHudArmorBar() { if (typeof window !== 'undefined' && typeof window.updateHudArmorBar === 'function' && window.updateHudArmorBar !== updateHudArmorBar) return window.updateHudArmorBar(); }
export function saveCurrentWorld() { if (typeof window !== 'undefined' && typeof window.saveCurrentWorld === 'function' && window.saveCurrentWorld !== saveCurrentWorld) return window.saveCurrentWorld(); }
export function quitToMenu() {
    if (typeof UI !== 'undefined' && typeof UI.quitToMenu === 'function') return UI.quitToMenu();
    if (typeof window !== 'undefined' && typeof window.quitToMenu === 'function' && window.quitToMenu !== quitToMenu) return window.quitToMenu();
}
try { if (typeof window !== 'undefined') window.quitToMenu = quitToMenu; } catch(e) {}
export function cycleAutosaveInterval() {
    if (typeof UI !== 'undefined' && typeof UI.cycleAutosaveInterval === 'function') return UI.cycleAutosaveInterval();
    if (typeof window !== 'undefined' && typeof window.cycleAutosaveInterval === 'function' && window.cycleAutosaveInterval !== cycleAutosaveInterval) return window.cycleAutosaveInterval();
}
try { if (typeof window !== 'undefined') window.cycleAutosaveInterval = cycleAutosaveInterval; } catch(e) {}
export function openShop(tab = 'featured') {
    if (typeof UI !== 'undefined' && typeof UI.openShop === 'function') return UI.openShop(tab);
    if (typeof window !== 'undefined' && typeof window.openShop === 'function' && window.openShop !== openShop) return window.openShop(tab);
}
try { if (typeof window !== 'undefined') window.openShop = openShop; } catch(e) {}
export function openWebcraftPlusModal() {
    if (typeof UI !== 'undefined' && typeof UI.openWebcraftPlusModal === 'function') return UI.openWebcraftPlusModal();
    if (typeof window !== 'undefined' && typeof window.openWebcraftPlusModal === 'function' && window.openWebcraftPlusModal !== openWebcraftPlusModal) return window.openWebcraftPlusModal();
}
try { if (typeof window !== 'undefined') window.openWebcraftPlusModal = openWebcraftPlusModal; } catch(e) {}
export function openProfileEditor() {
    if (typeof UI !== 'undefined' && typeof UI.openProfileEditor === 'function') return UI.openProfileEditor();
    if (typeof window !== 'undefined' && typeof window.openProfileEditor === 'function' && window.openProfileEditor !== openProfileEditor) return window.openProfileEditor();
}
try { if (typeof window !== 'undefined') window.openProfileEditor = openProfileEditor; } catch(e) {}
export function showToast(msg, duration) { if (typeof window !== 'undefined' && typeof window.showToast === 'function' && window.showToast !== showToast) return window.showToast(msg, duration); }
export function checkAutosave() { if (typeof window !== 'undefined' && typeof window.checkAutosave === 'function' && window.checkAutosave !== checkAutosave) return window.checkAutosave(); }
export function isActionActive(action) { if (typeof window !== 'undefined' && typeof window.isActionActive === 'function' && window.isActionActive !== isActionActive) return window.isActionActive(action); return false; }
export function getMemoryUsageText() { if (typeof window !== 'undefined' && typeof window.getMemoryUsageText === 'function' && window.getMemoryUsageText !== getMemoryUsageText) return window.getMemoryUsageText(); return ''; }

export function syncBlock(x, y, newId, extraData = {}) {
    if (typeof window !== 'undefined' && typeof window.syncBlock === 'function' && window.syncBlock !== syncBlock) {
        return window.syncBlock(x, y, newId, extraData);
    }
}
export function syncFluidState() {
    if (typeof window !== 'undefined' && typeof window.syncFluidState === 'function' && window.syncFluidState !== syncFluidState) {
        return window.syncFluidState();
    }
}
export function syncLocalPlayerState(force = false) {
    if (typeof window !== 'undefined' && typeof window.syncLocalPlayerState === 'function' && window.syncLocalPlayerState !== syncLocalPlayerState) {
        return window.syncLocalPlayerState(force);
    }
}
export function syncMultiplayerWorldState(force = false) {
    if (typeof window !== 'undefined' && typeof window.syncMultiplayerWorldState === 'function' && window.syncMultiplayerWorldState !== syncMultiplayerWorldState) {
        return window.syncMultiplayerWorldState(force);
    }
}
export function isMultiplayerAuthority() {
    if (typeof window !== 'undefined' && typeof window.isMultiplayerAuthority === 'function' && window.isMultiplayerAuthority !== isMultiplayerAuthority) {
        return window.isMultiplayerAuthority();
    }
    return false;
}
export function getSmeltResult(id) { if (typeof window !== 'undefined' && typeof window.getSmeltResult === 'function' && window.getSmeltResult !== getSmeltResult) return window.getSmeltResult(id); return null; }
export function getFuelValue(id) { if (typeof window !== 'undefined' && typeof window.getFuelValue === 'function' && window.getFuelValue !== getFuelValue) return window.getFuelValue(id); return 0; }
export function updateFurnaceVisual(f) { if (typeof window !== 'undefined' && typeof window.updateFurnaceVisual === 'function' && window.updateFurnaceVisual !== updateFurnaceVisual) return window.updateFurnaceVisual(f); }
export function giveItem(id, amount = 1) { if (typeof window !== 'undefined' && typeof window.giveItem === 'function' && window.giveItem !== giveItem) return window.giveItem(id, amount); return false; }
export function damageSelectedTool(amount = 1) { if (typeof window !== 'undefined' && typeof window.damageSelectedTool === 'function' && window.damageSelectedTool !== damageSelectedTool) return window.damageSelectedTool(amount); }
export function canFitItem(id, amount) { if (typeof window !== 'undefined' && typeof window.canFitItem === 'function' && window.canFitItem !== canFitItem) return window.canFitItem(id, amount); return false; }
export function hasItem(id, amount) { if (typeof window !== 'undefined' && typeof window.hasItem === 'function' && window.hasItem !== hasItem) return window.hasItem(id, amount); return false; }
export function consumeItem(id, amount = 1) { if (typeof window !== 'undefined' && typeof window.consumeItem === 'function' && window.consumeItem !== consumeItem) return window.consumeItem(id, amount); return false; }
export function isTool(id) { if (typeof window !== 'undefined' && typeof window.isTool === 'function' && window.isTool !== isTool) return window.isTool(id); return false; }
export function ensureToolDurability(item) { if (typeof window !== 'undefined' && typeof window.ensureToolDurability === 'function' && window.ensureToolDurability !== ensureToolDurability) return window.ensureToolDurability(item); }
export function ensureArmorDurability(item) { if (typeof window !== 'undefined' && typeof window.ensureArmorDurability === 'function' && window.ensureArmorDurability !== ensureArmorDurability) return window.ensureArmorDurability(item); }
export function drawMinimap() { if (typeof window !== 'undefined' && typeof window.drawMinimap === 'function' && window.drawMinimap !== drawMinimap) return window.drawMinimap(); }
export function unlockAchievement(id) { if (typeof window !== 'undefined' && typeof window.unlockAchievement === 'function' && window.unlockAchievement !== unlockAchievement) return window.unlockAchievement(id); }
export function updateSettingsDifficultyUI() { if (typeof window !== 'undefined' && typeof window.updateSettingsDifficultyUI === 'function' && window.updateSettingsDifficultyUI !== updateSettingsDifficultyUI) return window.updateSettingsDifficultyUI(); }
export function getSavedWorlds() { if (typeof window !== 'undefined' && typeof window.getSavedWorlds === 'function' && window.getSavedWorlds !== getSavedWorlds) return window.getSavedWorlds(); return []; }
export function processRemotePickupRequests() { if (typeof window !== 'undefined' && typeof window.processRemotePickupRequests === 'function' && window.processRemotePickupRequests !== processRemotePickupRequests) return window.processRemotePickupRequests(); }
export function processRemoteDropRequests() { if (typeof window !== 'undefined' && typeof window.processRemoteDropRequests === 'function' && window.processRemoteDropRequests !== processRemoteDropRequests) return window.processRemoteDropRequests(); }
export function tryCompleteMultiplayerSleep() { if (typeof window !== 'undefined' && typeof window.tryCompleteMultiplayerSleep === 'function' && window.tryCompleteMultiplayerSleep !== tryCompleteMultiplayerSleep) return window.tryCompleteMultiplayerSleep(); }
export function checkAfkKick() { if (typeof window !== 'undefined' && typeof window.checkAfkKick === 'function' && window.checkAfkKick !== checkAfkKick) return window.checkAfkKick(); }
export function dropItemForWorld(itemId, x, y, count = 1) { if (typeof window !== 'undefined' && typeof window.dropItemForWorld === 'function' && window.dropItemForWorld !== dropItemForWorld) return window.dropItemForWorld(itemId, x, y, count); }

export function returnVinylToPlayer(vinylRecord, worldX, worldY) {
    if (!vinylRecord) return;
    const vinylObj = {
        id: IDS.EMPTY_VINYL,
        count: 1,
        customName: vinylRecord.customName || vinylRecord.name || 'Vinyl Disc',
        trackId: vinylRecord.trackId || null
    };
    const liveInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
    let placed = false;
    for (let i = 0; i < 27; i++) {
        if (!liveInv[i]) {
            liveInv[i] = vinylObj;
            placed = true;
            break;
        }
    }
    if (!placed) {
        const dropX = worldX !== undefined ? worldX : (player.x + player.width / 2);
        const dropY = worldY !== undefined ? worldY : (player.y + 10);
        if (typeof dropItemForWorld === 'function') dropItemForWorld(IDS.EMPTY_VINYL, dropX, dropY, 1);
    }
    if (typeof updateUI === 'function') updateUI();
}

export let pendingMusicTarget = null; // { x, y, slotIndex }

export function promptUploadMusic(gx, gy, slotIndex) {
    pendingMusicTarget = { x: gx, y: gy, slotIndex: slotIndex };
    // Clear all mouse down flags so when OS file picker opens/closes, right-click does not get stuck down
    if (typeof resetMouseInputState === 'function') resetMouseInputState();
    else {
        mouse.isDownRight = false;
        mouse.isDownLeft = false;
        continuousPlaceCooldown = 20;
        lastPlacedCell.x = -1;
        lastPlacedCell.y = -1;
    }
    const input = document.getElementById('jukebox-file-input');
    if (input) {
        input.value = '';
        input.click();
    }
}

export function initJukeboxFileInput() {
    const fileInput = document.getElementById('jukebox-file-input');
    if (!fileInput) return;

    fileInput.addEventListener('cancel', () => {
        pendingMusicTarget = null;
        if (typeof resetMouseInputState === 'function') resetMouseInputState();
    });

    fileInput.addEventListener('change', async (e) => {
        const files = e.target.files;
        if (typeof resetMouseInputState === 'function') resetMouseInputState();
        if (!files || !files.length || !pendingMusicTarget) return;
        const file = files[0];
        const target = pendingMusicTarget;
        pendingMusicTarget = null;

        const rawName = file.name || 'Custom Track';
        const cleanName = rawName.replace(/\.[^/.]+$/, '').trim() || 'Custom Track';
        const trackId = 'track_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);

        try {
            await saveAudioTrack(trackId, file, cleanName);
        } catch (err) {
            console.warn('Could not save uploaded track to IndexedDB:', err);
        }

        const liveInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
        const held = (target.slotIndex >= 0 && liveInv[target.slotIndex]) ? liveInv[target.slotIndex] : liveInv[selectedHotbarIndex];

        if (held && (held.id === IDS.EMPTY_VINYL || held.id === IDS.VINYL_DISC)) {
            held.count--;
            if (held.count <= 0) {
                if (target.slotIndex >= 0) liveInv[target.slotIndex] = null;
                else liveInv[selectedHotbarIndex] = null;
            }
        }

        // Single active Jukebox rule: eject previous jukebox's disc if active
        const currentActive = jukebox.getActiveJukebox();
        if (currentActive && (currentActive.x !== target.x || currentActive.y !== target.y)) {
            const liveJbs = (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : jukeboxes;
            const prevJb = liveJbs.find(j => j.x === currentActive.x && j.y === currentActive.y);
            if (prevJb && prevJb.record) {
                returnVinylToPlayer(prevJb.record, prevJb.x * TILE_SIZE + 10, prevJb.y * TILE_SIZE + 10);
                showToast('Ejected: ' + (prevJb.record.customName || 'Vinyl Disc'));
                prevJb.record = null;
                prevJb.isPlaying = false;
            }
            jukebox.stop();
        }

        // Insert new record into target Jukebox
        const liveJbs = (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : jukeboxes;
        let jb = liveJbs.find(j => j.x === target.x && j.y === target.y);
        if (!jb) {
            jb = { x: target.x, y: target.y, record: null, isPlaying: false };
            liveJbs.push(jb);
        }

        if (jb.record) {
            returnVinylToPlayer(jb.record, target.x * TILE_SIZE + 10, target.y * TILE_SIZE + 10);
        }

        jb.record = {
            id: IDS.EMPTY_VINYL,
            customName: cleanName,
            trackId: trackId
        };
        jb.isPlaying = true;

        await jukebox.play(file, { name: cleanName, trackId }, { x: target.x, y: target.y }, jb.record);

        showToast('Now Playing: ' + cleanName);
        if (typeof updateUI === 'function') updateUI();
        if (typeof updateMusicPlayerHUD === 'function') updateMusicPlayerHUD();
        unlockAchievement('sound_of_music');
    });
}


    // ==========================================
    // SOUND EFFECTS & AUDIO ENGINE (WEB AUDIO API)
    // ==========================================
    export let masterVolume = 0.8;
    export let sfxVolume = 0.8;
    export let uiVolume = 0.5;
    export let isAudioMuted = false;
    export let footstepsEnabled = true;
    export let globalAudioCtx = null;
    export let audioNoiseBuffer = null;

    export function getAudioContext() {
        if (!globalAudioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                globalAudioCtx = new AudioCtx();
            }
        }
        if (globalAudioCtx && globalAudioCtx.state === 'suspended') {
            globalAudioCtx.resume().catch(() => {});
        }
        return globalAudioCtx;
    }

    if (typeof window !== 'undefined') {
        const unlockAudio = () => {
            const ctx = getAudioContext();
            if (ctx && ctx.state === 'suspended') {
                ctx.resume().catch(() => {});
            }
        };
        window.addEventListener('pointerdown', unlockAudio, { passive: true });
        window.addEventListener('keydown', unlockAudio, { passive: true });
        window.addEventListener('click', unlockAudio, { passive: true });
    }

    export function getAudioNoiseBuffer(ctx) {
        if (!audioNoiseBuffer && ctx) {
            const bufferSize = Math.floor(ctx.sampleRate * 0.15);
            audioNoiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const output = audioNoiseBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                output[i] = Math.random() * 2 - 1;
            }
        }
        return audioNoiseBuffer;
    }

    export function playTone(ctx, type, f0, f1, g0, dur, dest, now, fRamp = true, filter = null) {
        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f0, now);
            if (f1 !== f0) {
                if (fRamp) osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), now + dur);
                else osc.frequency.setValueAtTime(f1, now + dur * 0.5);
            }
            gain.gain.setValueAtTime(g0, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            if (filter) {
                osc.connect(filter);
                filter.connect(gain);
            } else {
                osc.connect(gain);
            }
            gain.connect(dest || ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.01);
        } catch(e) {}
    }

    export function playNoise(ctx, buf, fType, fFreq, fQ, g0, dur, dest, now) {
        if (!buf) return;
        try {
            const noise = ctx.createBufferSource();
            noise.buffer = buf;
            const nFilter = ctx.createBiquadFilter();
            nFilter.type = fType;
            nFilter.frequency.setValueAtTime(fFreq, now);
            if (fQ) nFilter.Q.setValueAtTime(fQ, now);
            const nGain = ctx.createGain();
            nGain.gain.setValueAtTime(g0, now);
            nGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            noise.connect(nFilter);
            nFilter.connect(nGain);
            nGain.connect(dest || ctx.destination);
            noise.start(now);
            noise.stop(now + dur + 0.005);
        } catch(e) {}
    }

    export function playFootstepSound(mat, effectiveVol, ctx, now) {
        const footEnabled = (typeof window !== 'undefined' && window.footstepsEnabled !== undefined) ? window.footstepsEnabled : footstepsEnabled;
        if (!footEnabled) return;
        const nBuf = getAudioNoiseBuffer(ctx);
        const pj = 0.92 + Math.random() * 0.16;

        switch (mat) {
            case 'grass':
                playTone(ctx, 'triangle', 110 * pj, 38, 0.065 * effectiveVol, 0.045, null, now);
                playNoise(ctx, nBuf, 'bandpass', 1350 * pj, 1.4, 0.045 * effectiveVol, 0.038, null, now);
                break;
            case 'stone':
                playTone(ctx, 'triangle', 650 * pj, 160, 0.045 * effectiveVol, 0.028, null, now);
                playNoise(ctx, nBuf, 'highpass', 2200 * pj, null, 0.06 * effectiveVol, 0.025, null, now);
                break;
            case 'wood':
            case 'ladder': {
                const f = ctx.createBiquadFilter();
                f.type = 'bandpass'; f.frequency.setValueAtTime(380 * pj, now); f.Q.setValueAtTime(3.8, now);
                playTone(ctx, 'triangle', 280 * pj, 110, 0.085 * effectiveVol, 0.05, null, now, true, f);
                break;
            }
            case 'sand':
                playTone(ctx, 'triangle', 75 * pj, 30, 0.04 * effectiveVol, 0.04, null, now);
                playNoise(ctx, nBuf, 'bandpass', 2600 * pj, 1.1, 0.065 * effectiveVol, 0.055, null, now);
                break;
            case 'snow':
                playTone(ctx, 'sine', 680 * pj, 390, 0.035 * effectiveVol, 0.04, null, now);
                playNoise(ctx, nBuf, 'highpass', 3200 * pj, null, 0.04 * effectiveVol, 0.035, null, now);
                break;
            case 'leaves':
                playNoise(ctx, nBuf, 'bandpass', 3400 * pj, 1.8, 0.07 * effectiveVol, 0.045, null, now);
                playTone(ctx, 'triangle', 1200 * pj, 260, 0.025 * effectiveVol, 0.018, null, now);
                break;
            case 'wool': {
                const f = ctx.createBiquadFilter();
                f.type = 'lowpass'; f.frequency.setValueAtTime(220, now);
                playTone(ctx, 'triangle', 90 * pj, 30, 0.05 * effectiveVol, 0.035, null, now, true, f);
                break;
            }
            case 'water':
                playTone(ctx, 'sine', 240 * pj, 160, 0.06 * effectiveVol, 0.065, null, now);
                playNoise(ctx, nBuf, 'bandpass', 1200 * pj, 2.0, 0.045 * effectiveVol, 0.055, null, now);
                break;
            case 'lava':
                playTone(ctx, 'sawtooth', 85 * pj, 45, 0.08 * effectiveVol, 0.065, null, now);
                playNoise(ctx, nBuf, 'bandpass', 650 * pj, 1.8, 0.07 * effectiveVol, 0.06, null, now);
                break;
            case 'dirt':
            default:
                playTone(ctx, 'triangle', 125 * pj, 36, 0.075 * effectiveVol, 0.045, null, now);
                playNoise(ctx, nBuf, 'lowpass', 850 * pj, null, 0.038 * effectiveVol, 0.035, null, now);
                break;
        }
    }

    export function playSound(type, options = {}) {
        const muted = (typeof window !== 'undefined' && window.isAudioMuted !== undefined) ? window.isAudioMuted : isAudioMuted;
        if (muted) return;
        const ctx = getAudioContext();
        if (!ctx) return;

        const curMaster = (typeof window !== 'undefined' && typeof window.masterVolume === 'number') ? window.masterVolume : masterVolume;
        const curSfx = (typeof window !== 'undefined' && typeof window.sfxVolume === 'number') ? window.sfxVolume : sfxVolume;
        const curUi = (typeof window !== 'undefined' && typeof window.uiVolume === 'number') ? window.uiVolume : uiVolume;
        const curAmb = (typeof window !== 'undefined' && typeof window.ambientVolume === 'number') ? window.ambientVolume : curSfx;
        const channelVol = options.isAmbient ? curAmb : (options.isUI ? curUi : curSfx);
        const effectiveVol = channelVol * curMaster * (options.vol !== undefined ? options.vol : 1.0);
        if (effectiveVol <= 0.0005) return;

        try {
            const now = ctx.currentTime;
            switch (type) {
                case 'click':
                    playTone(ctx, 'sine', 880, 320, 0.025 * effectiveVol, 0.014, null, now);
                    break;
                case 'step':
                    playFootstepSound(options.material || 'dirt', effectiveVol, ctx, now);
                    break;
                case 'place':
                    playTone(ctx, 'sine', 160, 60, 0.20 * effectiveVol, 0.06, null, now);
                    break;
                case 'break':
                    playTone(ctx, 'sawtooth', 220, 70, 0.18 * effectiveVol, 0.08, null, now);
                    break;
                case 'craft':
                    playTone(ctx, 'sine', 523.25, 659.25, 0.15 * effectiveVol, 0.18, null, now, false);
                    break;
                case 'pop':
                    playTone(ctx, 'sine', 360, 840, 0.16 * effectiveVol, 0.05, null, now);
                    break;
                case 'hit':
                    playTone(ctx, 'sawtooth', 180, 45, 0.25 * effectiveVol, 0.09, null, now);
                    break;
                case 'hurt':
                    playTone(ctx, 'triangle', 200, 75, 0.28 * effectiveVol, 0.14, null, now);
                    break;
                case 'break_tool':
                    playTone(ctx, 'square', 440, 110, 0.25 * effectiveVol, 0.12, null, now);
                    break;
                case 'snowball_throw':
                    playTone(ctx, 'sine', 400, 180, 0.12 * effectiveVol, 0.06, null, now);
                    break;
                case 'eat':
                    playTone(ctx, 'sawtooth', 320 + Math.random() * 60, 120, 0.14 * effectiveVol, 0.05, null, now);
                    break;
                case 'door':
                    playTone(ctx, 'sine', 190, 110, 0.22 * effectiveVol, 0.09, null, now);
                    break;
                case 'parrot_chirp':
                    playTone(ctx, 'sine', 1400 + Math.random() * 400, 900 + Math.random() * 300, 0.15 * effectiveVol, 0.08, null, now);
                    break;
                case 'parrot_tame':
                    playTone(ctx, 'triangle', 600, 1200, 0.20 * effectiveVol, 0.25, null, now, false);
                    break;
                case 'cat_meow': {
                    const pitchMod = options.pitch || 1.0;
                    playTone(ctx, 'sine', 720 * pitchMod, 1140 * pitchMod, 0.16 * effectiveVol, 0.18, null, now, false);
                    break;
                }
                case 'cat_purr':
                    playTone(ctx, 'triangle', 85, 75, 0.12 * effectiveVol, 0.28, null, now);
                    break;
                case 'cat_tame':
                    playTone(ctx, 'sine', 587.33, 1174.66, 0.22 * effectiveVol, 0.26, null, now, false);
                    break;
                case 'parrot_hurt':
                    playTone(ctx, 'sawtooth', 700, 250, 0.22 * effectiveVol, 0.12, null, now);
                    break;
                case 'portal_warp':
                    playTone(ctx, 'sine', 180, 720, 0.25 * effectiveVol, 0.35, null, now, false);
                    break;
                case 'tectonic_exchange':
                case 'tectonite_exchange':
                case 'tectonite_refine':
                    playTone(ctx, 'triangle', 440, 880, 0.22 * effectiveVol, 0.28, null, now, false);
                    break;
                case 'tectonic_forge':
                case 'tectonic_pump':
                case 'infuser_forge':
                    playTone(ctx, 'square', 130, 520, 0.30 * effectiveVol, 0.35, null, now, false);
                    break;
                case 'grapple_shoot': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'triangle', 520, 960, 0.20 * effectiveVol, 0.14, null, now);
                    playNoise(ctx, nBuf, 'bandpass', 2200, 2.0, 0.16 * effectiveVol, 0.10, null, now);
                    break;
                }
                case 'grapple_latch':
                    playTone(ctx, 'square', 680, 320, 0.20 * effectiveVol, 0.09, null, now);
                    break;
                case 'glider_open': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playNoise(ctx, nBuf, 'lowpass', 900, 1.2, 0.24 * effectiveVol, 0.18, null, now);
                    playTone(ctx, 'sine', 240, 420, 0.12 * effectiveVol, 0.16, null, now);
                    break;
                }
                case 'potion_drink':
                    playTone(ctx, 'sine', 380, 620, 0.20 * effectiveVol, 0.12, null, now, false);
                    setTimeout(() => {
                        const laterCtx = getAudioContext();
                        if (laterCtx) playTone(laterCtx, 'sine', 520, 880, 0.18 * effectiveVol, 0.16, null, laterCtx.currentTime, false);
                    }, 90);
                    break;
                case 'vein_mine':
                    playTone(ctx, 'sawtooth', 160, 480, 0.24 * effectiveVol, 0.22, null, now, false);
                    break;
                case 'thunder': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    const ambOk = (typeof window === 'undefined' || window.weatherAudioEnabled !== false);
                    if (ambOk) {
                        playTone(ctx, 'sawtooth', 62, 28, 0.32 * effectiveVol, 0.55, null, now);
                        playNoise(ctx, nBuf, 'lowpass', 320, 1.0, 0.35 * effectiveVol, 0.55, null, now);
                    }
                    break;
                }
                case 'quest_complete':
                    playTone(ctx, 'sine', 523.25, 1046.5, 0.22 * effectiveVol, 0.25, null, now, false);
                    break;
                case 'purchase_fanfare':
                    playTone(ctx, 'triangle', 440, 880, 0.25 * effectiveVol, 0.35, null, now, false);
                    setTimeout(() => {
                        const laterCtx = getAudioContext();
                        if (laterCtx) playTone(laterCtx, 'sine', 659.25, 1318.5, 0.28 * effectiveVol, 0.45, null, laterCtx.currentTime, false);
                    }, 120);
                    break;
                case 'vip_fanfare':
                    playTone(ctx, 'triangle', 523.25, 1046.5, 0.28 * effectiveVol, 0.45, null, now, false);
                    setTimeout(() => {
                        const laterCtx = getAudioContext();
                        if (laterCtx) playTone(laterCtx, 'sine', 783.99, 1567.98, 0.30 * effectiveVol, 0.60, null, laterCtx.currentTime, false);
                    }, 180);
                    break;
                case 'ad_reward':
                    playTone(ctx, 'sine', 587.33, 1174.66, 0.22 * effectiveVol, 0.25, null, now, false);
                    break;
                case 'store_tab':
                    playTone(ctx, 'sine', 600, 400, 0.04 * effectiveVol, 0.03, null, now);
                    break;
                case 'zombie_groan': {
                    const groanFreq = 75 + Math.random() * 25;
                    const f = ctx.createBiquadFilter();
                    f.type = 'lowpass'; f.frequency.setValueAtTime(320, now);
                    playTone(ctx, 'sawtooth', groanFreq, groanFreq * 0.72, 0.26 * effectiveVol, 0.45, null, now, true, f);
                    break;
                }
                case 'zombie_roar': {
                    const f = ctx.createBiquadFilter();
                    f.type = 'bandpass'; f.frequency.setValueAtTime(450, now); f.Q.setValueAtTime(2.2, now);
                    playTone(ctx, 'sawtooth', 110, 185, 0.32 * effectiveVol, 0.32, null, now, false, f);
                    break;
                }
                case 'door_bang': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'triangle', 140, 45, 0.35 * effectiveVol, 0.10, null, now);
                    playNoise(ctx, nBuf, 'bandpass', 550, 2.5, 0.25 * effectiveVol, 0.08, null, now);
                    break;
                }
                case 'door_break': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'square', 160, 40, 0.40 * effectiveVol, 0.25, null, now);
                    playNoise(ctx, nBuf, 'bandpass', 750, 1.2, 0.45 * effectiveVol, 0.28, null, now);
                    break;
                }
                case 'creeper_hiss_stalk': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playNoise(ctx, nBuf, 'highpass', 2800, 1.5, 0.15 * effectiveVol, 0.12, null, now);
                    break;
                }
                case 'scorpion_hiss': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'sawtooth', 380, 120, 0.18 * effectiveVol, 0.08, null, now);
                    playNoise(ctx, nBuf, 'bandpass', 2200, 3.0, 0.20 * effectiveVol, 0.07, null, now);
                    break;
                }
                case 'gloom_screech': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    const f = ctx.createBiquadFilter();
                    f.type = 'bandpass'; f.frequency.setValueAtTime(1200, now); f.Q.setValueAtTime(4.0, now);
                    playTone(ctx, 'sawtooth', 750, 220, 0.28 * effectiveVol, 0.35, null, now, true, f);
                    playNoise(ctx, nBuf, 'bandpass', 1600, 2.5, 0.22 * effectiveVol, 0.25, null, now);
                    break;
                }
                case 'shadow_blink': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'sine', 120, 480, 0.26 * effectiveVol, 0.18, null, now);
                    playNoise(ctx, nBuf, 'lowpass', 600, 1.5, 0.20 * effectiveVol, 0.12, null, now);
                    break;
                }
                case 'tether_shoot': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'triangle', 420, 180, 0.18 * effectiveVol, 0.12, null, now);
                    playNoise(ctx, nBuf, 'highpass', 1800, 2.0, 0.15 * effectiveVol, 0.10, null, now);
                    break;
                }
                case 'splash': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'sine', 340, 110, 0.32 * effectiveVol, 0.18, null, now);
                    playNoise(ctx, nBuf, 'bandpass', 950, 1.5, 0.38 * effectiveVol, 0.22, null, now);
                    break;
                }
                case 'swim': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'sine', 220, 130, 0.18 * effectiveVol, 0.12, null, now);
                    playNoise(ctx, nBuf, 'lowpass', 600, 2.0, 0.22 * effectiveVol, 0.14, null, now);
                    break;
                }
                case 'fizz':
                case 'lava_sizzle': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playNoise(ctx, nBuf, 'highpass', 3400, 2.5, 0.32 * effectiveVol, 0.38, null, now);
                    playTone(ctx, 'sawtooth', 520, 280, 0.10 * effectiveVol, 0.15, null, now);
                    break;
                }
                case 'lava_pop': {
                    playTone(ctx, 'sine', 160, 320, 0.22 * effectiveVol, 0.07, null, now);
                    break;
                }
                case 'bucket_fill': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'sine', 180, 440, 0.28 * effectiveVol, 0.22, null, now, false);
                    playNoise(ctx, nBuf, 'bandpass', 1100, 1.8, 0.24 * effectiveVol, 0.16, null, now);
                    break;
                }
                case 'bucket_empty': {
                    const nBuf = getAudioNoiseBuffer(ctx);
                    playTone(ctx, 'sine', 380, 160, 0.28 * effectiveVol, 0.20, null, now);
                    playNoise(ctx, nBuf, 'bandpass', 850, 1.6, 0.30 * effectiveVol, 0.18, null, now);
                    break;
                }
            }
        } catch(e) {}
    }


    document.addEventListener('contextmenu', e => e.preventDefault());

    export let selectedWorldSizeChoice = 'small';
    export let selectedMpWorldSize = 'small';



    export function selectWorldSize(size) {
        selectedWorldSizeChoice = (size === 'big') ? 'big' : 'small';
        if (typeof window !== 'undefined') window.selectedWorldSizeChoice = selectedWorldSizeChoice;
        document.querySelectorAll('#world-size-selector button').forEach(btn => {
            if (btn.dataset.size === selectedWorldSizeChoice) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }

    export function selectMpWorldSize(size) {
        selectedMpWorldSize = (size === 'big') ? 'big' : 'small';
        if (typeof window !== 'undefined') window.selectedMpWorldSize = selectedMpWorldSize;
        document.querySelectorAll('#mp-world-size-selector button').forEach(btn => {
            if (btn.dataset.size === selectedMpWorldSize) btn.classList.add('active');
            else btn.classList.remove('active');
        });
        const warningEl = document.getElementById('mp-world-size-warning');
        if (warningEl) {
            if (selectedMpWorldSize === 'big') warningEl.classList.remove('hidden');
            else warningEl.classList.add('hidden');
        }
    }

    

    // Multiplayer Globals
    export let mpCreateDifficulty = 'normal';
    export let selectedJoinRoom = null;
    export let pendingPickupRequest = null;
    export let lastPickupResultId = null;
    export let seenEntityDamageEvents = new Set();
    export const INVENTORY_SIZE = 28;


    export const escHandlersStack = [];
    export function pushEscHandler(fn) {
        if (typeof fn === 'function') escHandlersStack.push(fn);
    }
    export function popEscHandler() {
        return escHandlersStack.pop();
    }
    try {
        if (typeof window !== 'undefined') {
            window.escHandlersStack = escHandlersStack;
            window.pushEscHandler = pushEscHandler;
            window.popEscHandler = popEscHandler;
            window.closeForegroundScreen = closeForegroundScreen;
        }
    } catch(e) {}

    export function closeForegroundScreen() {
        // 1. Check custom programmatic ESC handler stack first
        while (escHandlersStack.length > 0) {
            const handler = escHandlersStack.pop();
            try {
                if (typeof handler === 'function') {
                    const res = handler();
                    if (res !== false) return true;
                }
            } catch(err) {
                console.error("Error executing custom ESC handler:", err);
            }
        }

        const callClose = (fnName, ...args) => {
            if (typeof UI !== 'undefined' && typeof UI[fnName] === 'function') {
                UI[fnName](...args);
                return true;
            }
            if (typeof window !== 'undefined' && typeof window[fnName] === 'function') {
                window[fnName](...args);
                return true;
            }
            return false;
        };

        const isVisible = id => {
            const el = document.getElementById(id);
            if (!el) return false;
            if (el.classList.contains('hidden') || el.style.display === 'none') return false;
            return (el.offsetWidth > 0 || el.offsetHeight > 0 || (typeof window.getComputedStyle === 'function' && window.getComputedStyle(el).display !== 'none'));
        };

        // 2. High-priority instant overrides (Chat, Loading, Kick, Accent Popover)
        const isChatActive = (typeof UI !== 'undefined' && UI.isChatOpen) || (typeof window !== 'undefined' && window.isChatOpen);
        if (isChatActive) { callClose('closeChat'); return true; }
        if (isVisible('loading-screen')) { callClose('cancelMultiplayerConnection'); return true; }
        if (isVisible('kick-modal')) { callClose('dismissKickModal'); return true; }
        if (isVisible('accent-color-popover')) { callClose('closeAccentColorPicker'); return true; }
        if (isVisible('sign-edit-modal')) { callClose('closeSignEditor', true); return true; }

        // 3. Dynamic Universal Stacking Scanner: Detect ALL visible modal overlays & dialogs
        const candidateOverlays = Array.from(document.querySelectorAll(
            '.menu-overlay, [role="dialog"], [aria-modal="true"], .modal, .dialog, .popup, [data-modal]'
        ));

        const visibleOverlays = candidateOverlays.filter(el => {
            if (!el || el.id === 'main-menu' || el.id === 'shared-menu-bg' || el.id === 'dev-console-modal' || el.id === 'dev-debug-panel' || el.closest('#dev-console-modal') || el.closest('#dev-debug-panel') || el.closest('.dev-debug-panel') || el.closest('.dev-drawer-panel')) return false;
            if (el.classList.contains('hidden') || el.style.display === 'none') return false;
            return (el.offsetWidth > 0 || el.offsetHeight > 0 || (typeof window.getComputedStyle === 'function' && window.getComputedStyle(el).display !== 'none'));
        });

        if (visibleOverlays.length > 0) {
            // Sort by effective stacking order: computed z-index descending, then later in DOM
            visibleOverlays.sort((a, b) => {
                const za = parseInt(window.getComputedStyle ? window.getComputedStyle(a).zIndex : a.style.zIndex, 10) || 0;
                const zb = parseInt(window.getComputedStyle ? window.getComputedStyle(b).zIndex : b.style.zIndex, 10) || 0;
                if (za !== zb) return zb - za;
                return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_PRECEDING) ? -1 : 1;
            });

            // Process topmost visible overlay
            for (const topOverlay of visibleOverlays) {
                const overlayId = topOverlay.id;

                // Dedicated handlers for known built-in modals:
                if (overlayId === 'guest-confirm-modal') { callClose('cancelGuestPrompt'); return true; }
                if (overlayId === 'profile-details-modal') { callClose('closeProfileDetailsModal'); return true; }
                if (overlayId === 'auth-profile-modal') { callClose('promptGuestOnAuthClose'); return true; }
                if (overlayId === 'tutorial-modal') {
                    if (!callClose('closeTutorialModal')) topOverlay.classList.add('hidden');
                    return true;
                }
                if (overlayId === 'credits-modal') { callClose('closeCredits'); return true; }
                if (overlayId === 'skin-upload-modal') { callClose('closeSkinUploadModal'); return true; }
                if (overlayId === 'skin-owned-modal') { callClose('closeSkinOwnedModal'); return true; }
                if (overlayId === 'publish-multiplayer-modal') { callClose('closePublishMultiplayerModal'); return true; }
                if (overlayId === 'new-world-modal') { callClose('closeNewWorldModal'); return true; }
                if (overlayId === 'convert-world-modal') { callClose('closeConvertWorldModal'); return true; }
                if (overlayId === 'create-room-modal' || overlayId === 'join-room-modal') { callClose('closeRoomDialogs'); return true; }
                if (overlayId === 'world-map-modal' || isWorldMapOpen) { if (!callClose('toggleWorldMap', false)) topOverlay.classList.add('hidden'); return true; }
                if (overlayId === 'fabulous-settings-modal') { callClose('closeFabulousSettingsModal'); return true; }
                if (overlayId === 'settings-menu') { callClose('closeSettings'); return true; }
                if (overlayId === 'achievements-modal') { callClose('closeAchievements'); return true; }
                if (overlayId === 'whats-new-modal') { callClose('closeWhatsNew'); return true; }
                if (overlayId === 'skins-menu') {
                    const skinEditor = document.getElementById('skin-editor-container');
                    if (skinEditor && !skinEditor.classList.contains('hidden') && skinEditor.style.display !== 'none') {
                        callClose('closeSkinMaker');
                    } else {
                        callClose('closeSkins');
                    }
                    return true;
                }
                if (overlayId === 'multiplayer-modal') { callClose('closeMultiplayerMenu'); return true; }
                if (overlayId === 'worlds-menu') { callClose('closeWorldsMenu'); return true; }
                if (overlayId === 'game-intro') { callClose('advanceIntro'); return true; }
                if (overlayId === 'pause-menu') { callClose('resumeGame'); return true; }
                if (overlayId === 'emerald-vault-modal') { callClose('closeCurrencyHubModal'); return true; }
                if (overlayId === 'atlas-dialogue-modal') { callClose('closeAtlasDialogue'); return true; }
                if (overlayId === 'atlas-market-modal') { callClose('closeAtlasMarket'); return true; }
                if (overlayId === 'tectonic-forge-modal') { callClose('closeTectonicForge'); return true; }
                if (overlayId === 'codex-modal') { callClose('closeCodex'); return true; }
                if (overlayId === 'bounties-modal') { callClose('closeBounties'); return true; }
                if (overlayId === 'waypoints-modal') { callClose('closeWaypoints'); return true; }
                if (overlayId === 'telemetry-modal') { callClose('closeTelemetryModal'); return true; }
                if (overlayId === 'sound-mixer-modal') { callClose('closeSoundMixer'); return true; }
                if (overlayId === 'store-crate-unboxing-modal') { callClose('closeCrateUnboxingModal'); return true; }
                if (overlayId === 'store-checkout-modal') { callClose('closeStoreCheckout'); return true; }
                if (overlayId === 'store-mock-ad-modal') { callClose('closeMockAdModal'); return true; }
                if (overlayId === 'store-unlock-celebration-modal') { callClose('closeUnlockCelebrationModal'); return true; }
                if (overlayId === 'webcraft-plus-modal') { callClose('closeWebcraftPlusModal'); return true; }
                if (overlayId === 'unified-shop-modal') { callClose('closeShop'); return true; }
                if (overlayId === 'profile-editor-modal') { callClose('closeProfileEditor'); return true; }
                if (overlayId === 'friend-profile-modal') { callClose('closeFriendProfileModal'); return true; }
                if (overlayId === 'account-recovery-modal') { callClose('closeAccountRecoveryModal'); return true; }

                // --- Universal Handler for ANY Future UI / Menu ---
                // 1. Check for standard action attributes or class names:
                const actionBtn = topOverlay.querySelector(
                    '[data-esc-back], [data-action="back"], [data-action="close"], .btn-close, .modal-close-btn, .close-btn, .back-btn, ' +
                    'button[aria-label*="close" i], button[aria-label*="back" i], button[title*="close" i], button[title*="back" i]'
                );
                if (actionBtn && typeof actionBtn.click === 'function') {
                    actionBtn.click();
                    return true;
                }

                // 2. Search all buttons inside this overlay for standard back/close labels:
                const allButtons = Array.from(topOverlay.querySelectorAll('button, .mc-btn, a.btn'));
                const backTextBtn = allButtons.find(btn => {
                    const txt = (btn.textContent || '').trim().toLowerCase();
                    return /^(x|✕|back|cancel|close|done|skip|exit|return|understand|cancel connection)$/i.test(txt);
                });
                if (backTextBtn && typeof backTextBtn.click === 'function') {
                    backTextBtn.click();
                    return true;
                }

                // 3. Fallback: hide overlay so user is never trapped by any future UI
                topOverlay.classList.add('hidden');
                topOverlay.style.display = 'none';
                try {
                    topOverlay.dispatchEvent(new CustomEvent('cancel', { bubbles: true }));
                    topOverlay.dispatchEvent(new CustomEvent('close', { bubbles: true }));
                } catch(e) {}
                return true;
            }
        }

        // 4. In-Game HUD Elements & Overlays
        if (isVisible('world-map-modal') || isWorldMapOpen) { if (!callClose('toggleWorldMap', false)) { const wmm = document.getElementById('world-map-modal'); if (wmm) wmm.classList.add('hidden'); } return true; }
        const curInventoryOpen = isInventoryOpen || (typeof UI !== 'undefined' && UI.isInventoryOpen) || (typeof window !== 'undefined' && window.isInventoryOpen) || isVisible('inventory-container');
        if (curInventoryOpen) { callClose('toggleInventory'); return true; }
        if (isVisible('pause-menu') || STATE === 'PAUSED') { callClose('resumeGame'); return true; }
        if (STATE === 'PLAYING') { callClose('pauseGame'); return true; }
        return false;
    }

    window.addEventListener('keydown', (e) => {
        let k = (e.key || '').toLowerCase();
        const isEscape = e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27;
        const activeKeybinds = (typeof UI !== 'undefined' && UI.KEYBINDS) ? UI.KEYBINDS : ((typeof window !== 'undefined' && window.KEYBINDS) ? window.KEYBINDS : {});
        const boundDevKey = (activeKeybinds['devconsole'] || 'f7').toLowerCase();
        const isCustomDevKey = (k === boundDevKey || (e.code && e.code.toLowerCase() === boundDevKey)) &&
                               !(document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA'));
        const isF7Standard = (e.key && e.key.toUpperCase() === 'F7') || e.code === 'F7' || e.keyCode === 118;
        const isF7Media = e.key === 'MediaTrackPrevious' || e.code === 'MediaTrackPrevious' || e.key === 'MediaRewind' || e.code === 'MediaRewind' || e.keyCode === 177;
        const isBackquote = (e.key === '`' || e.key === '~' || e.code === 'Backquote' || e.keyCode === 192) &&
                            !(document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA'));
        lastPlayerActivityAt = Date.now();

        if (isF7Standard || isF7Media || isBackquote || isCustomDevKey) {
            const isConsoleOpen = (typeof DevConsole !== 'undefined' && DevConsole.isOpen) || (typeof window !== 'undefined' && window.DevConsole && window.DevConsole.isOpen);
            const canOpenConsole = (typeof DevConsole !== 'undefined' && typeof DevConsole.canOpen === 'function')
                ? DevConsole.canOpen()
                : (typeof window !== 'undefined' && window.DevConsole && typeof window.DevConsole.canOpen === 'function' ? window.DevConsole.canOpen() : (STATE === 'PLAYING' || STATE === 'PAUSED'));

            if (!isConsoleOpen && !canOpenConsole) {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            if (typeof DevConsole !== 'undefined' && typeof DevConsole.toggle === 'function') {
                DevConsole.toggle();
            } else if (typeof window !== 'undefined' && typeof window.toggleDevConsole === 'function') {
                window.toggleDevConsole();
            }
            return;
        }

        // Skin Editor Keyboard Shortcuts (Ctrl+Z for Undo, Ctrl+Y or Ctrl+Shift+Z for Redo)
        const skinEditorContainer = document.getElementById('skin-editor-container');
        if (skinEditorContainer && !skinEditorContainer.classList.contains('hidden') && skinEditorContainer.style.display !== 'none') {
            if (e.ctrlKey || e.metaKey) {
                if (k === 'z' && !e.shiftKey) {
                    e.preventDefault();
                    if (typeof UI.undoSkinEdit === 'function') UI.undoSkinEdit();
                    else if (typeof window.undoSkinEdit === 'function') window.undoSkinEdit();
                    return;
                }
                if (k === 'y' || (k === 'z' && e.shiftKey)) {
                    e.preventDefault();
                    if (typeof UI.redoSkinEdit === 'function') UI.redoSkinEdit();
                    else if (typeof window.redoSkinEdit === 'function') window.redoSkinEdit();
                    return;
                }
            }
        }

        const curRebindingAction = (typeof UI !== 'undefined' && UI.rebindingAction) || (typeof window !== 'undefined' && window.rebindingAction);
        if (curRebindingAction) {
            if (typeof UI !== 'undefined' && typeof UI.handleRebindKey === 'function') UI.handleRebindKey(e);
            else if (typeof window !== 'undefined' && typeof window.handleRebindKey === 'function') window.handleRebindKey(e);
            return;
        }

        const introEl = document.getElementById('game-intro');
        if (k === ' ' && introEl && !introEl.classList.contains('hidden')) {
            e.preventDefault();
            if (typeof UI.advanceIntro === 'function') UI.advanceIntro();
            else if (typeof window.advanceIntro === 'function') window.advanceIntro();
            return;
        }

        const isChatActive = (typeof UI !== 'undefined' && UI.isChatOpen) || (typeof window !== 'undefined' && window.isChatOpen);
        if (isChatActive) {
            if (isEscape) {
                e.preventDefault();
                if (typeof UI.closeChat === 'function') UI.closeChat();
                else if (typeof window.closeChat === 'function') window.closeChat();
            }
            return;
        }

        const isSignActive = (typeof UI !== 'undefined' && UI.isSignEditorOpen) || (typeof window !== 'undefined' && window.isSignEditorOpen) || (document.getElementById('sign-edit-modal') && !document.getElementById('sign-edit-modal').classList.contains('hidden'));
        if (isSignActive) {
            if (isEscape) {
                e.preventDefault();
                if (typeof UI.closeSignEditor === 'function') UI.closeSignEditor(true);
                else if (typeof window.closeSignEditor === 'function') window.closeSignEditor(true);
            }
            return;
        }

        // Ignore hotkeys when typing into search or text inputs
        if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
            if (isEscape) {
                e.preventDefault();
                if (document.activeElement.id === 'dev-cmd-input' || document.activeElement.id === 'dev-item-search') {
                    document.activeElement.blur();
                    const canvas = document.getElementById('gameCanvas');
                    if (canvas && typeof canvas.focus === 'function') canvas.focus();
                    return;
                }
                if (document.activeElement.id === 'crafting-search') {
                    if (document.activeElement.value) {
                        if (typeof UI !== 'undefined' && typeof UI.clearCraftingSearch === 'function') UI.clearCraftingSearch();
                        else if (typeof window !== 'undefined' && typeof window.clearCraftingSearch === 'function') window.clearCraftingSearch();
                    } else {
                        document.activeElement.blur();
                        if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
                        else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
                    }
                } else {
                    document.activeElement.blur();
                    closeForegroundScreen();
                }
                return;
            }
            if (e.key === 'Enter') {
                if (document.activeElement.id === 'crafting-search') {
                    document.activeElement.blur();
                    return;
                }
                if (document.activeElement.id === 'dev-cmd-input') {
                    document.activeElement.blur();
                    const canvas = document.getElementById('gameCanvas');
                    if (canvas && typeof canvas.focus === 'function') canvas.focus();
                    return;
                }
            }
            return;
        }

        if (isEscape) {
            e.preventDefault();
            closeForegroundScreen();
            return;
        }
        if (STATE === 'PLAYING') {
            const activeKeybinds = (typeof UI !== 'undefined' && UI.KEYBINDS) ? UI.KEYBINDS : ((typeof window !== 'undefined' && window.KEYBINDS) ? window.KEYBINDS : {});
            const chatKey = (activeKeybinds['chat'] || 't').toLowerCase();
            const mapKey = (activeKeybinds['map'] || 'm').toLowerCase();
            const invKey = (activeKeybinds['inventory'] || 'e').toLowerCase();
            const dropKey = (activeKeybinds['drop'] || 'x').toLowerCase();
            const debugKey = (activeKeybinds['debug'] || 'f3').toLowerCase();
            const telemetryKey = (activeKeybinds['telemetry'] || 'f3').toLowerCase();
            const vaultKey = (activeKeybinds['vault'] || 'c').toLowerCase();
            const bgBuildKey = (activeKeybinds['bg_build'] || 'b').toLowerCase();
            const achKey = (activeKeybinds['achievements'] || 'l').toLowerCase();
            const offhandKey = (activeKeybinds['offhand'] || 'f').toLowerCase();
            const codexKey = (activeKeybinds['codex'] || 'k').toLowerCase();
            const bountiesKey = (activeKeybinds['bounties'] || 'q').toLowerCase();
            const waypointsKey = (activeKeybinds['waypoints'] || 'p').toLowerCase();
            const sortKey = (activeKeybinds['sort_inv'] || 'r').toLowerCase();
            const gadgetKey = (activeKeybinds['gadget'] || 'g').toLowerCase();

            if (isMultiplayer && (k === chatKey || k === '/') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof UI !== 'undefined' && typeof UI.openChat === 'function') UI.openChat(k === '/' ? '/' : '');
                else if (typeof window !== 'undefined' && typeof window.openChat === 'function') window.openChat(k === '/' ? '/' : '');
                return;
            }
            if (k === mapKey) {
                e.preventDefault();
                if (typeof UI !== 'undefined' && typeof UI.toggleWorldMap === 'function') UI.toggleWorldMap();
                else if (typeof window !== 'undefined' && typeof window.toggleWorldMap === 'function') window.toggleWorldMap();
                return;
            }
            if ((k === bgBuildKey || k === 'b') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof Engine !== 'undefined' && typeof Engine.toggleBackgroundBuildMode === 'function') Engine.toggleBackgroundBuildMode();
                else if (typeof UI !== 'undefined' && typeof UI.toggleBackgroundBuildMode === 'function') UI.toggleBackgroundBuildMode();
                else if (typeof window !== 'undefined' && typeof window.toggleBackgroundBuildMode === 'function') window.toggleBackgroundBuildMode();
                return;
            }
            if ((k === offhandKey || k === 'f') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof UI !== 'undefined' && typeof UI.swapHotbarWithOffhand === 'function') UI.swapHotbarWithOffhand();
                else if (typeof window !== 'undefined' && typeof window.swapHotbarWithOffhand === 'function') window.swapHotbarWithOffhand();
                return;
            }
            if (!e.ctrlKey && !e.metaKey && (k === sortKey || k === 'r') && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof window !== 'undefined' && typeof window.quickSortInventoryUI === 'function') {
                    window.quickSortInventoryUI();
                } else {
                    quickSortInventoryFallback();
                }
                return;
            }
            if ((k === codexKey || k === 'k' || e.code === 'F1') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof window !== 'undefined' && typeof window.toggleCodex === 'function') window.toggleCodex();
                return;
            }
            if ((k === bountiesKey || k === 'q') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof window !== 'undefined' && typeof window.toggleBounties === 'function') window.toggleBounties();
                return;
            }
            if ((k === waypointsKey || k === 'p') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                if (typeof window !== 'undefined' && typeof window.toggleWaypoints === 'function') window.toggleWaypoints();
                return;
            }
            if ((k === gadgetKey || k === 'g') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                useActiveGadget();
                return;
            }
            if (isWorldMapOpen) {
                if (k === 'c' || k === vaultKey) {
                    if (typeof UI !== 'undefined' && typeof UI.centerMapOnPlayer === 'function') UI.centerMapOnPlayer();
                    else if (typeof window !== 'undefined' && typeof window.centerMapOnPlayer === 'function') window.centerMapOnPlayer();
                }
                return;
            }
            if ((k === achKey || k === 'l') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                const achModal = document.getElementById('achievements-modal');
                if (achModal && !achModal.classList.contains('hidden') && achModal.style.display !== 'none') {
                    if (typeof UI !== 'undefined' && typeof UI.closeAchievements === 'function') UI.closeAchievements();
                    else if (typeof window !== 'undefined' && typeof window.closeAchievements === 'function') window.closeAchievements();
                } else {
                    if (typeof UI !== 'undefined' && typeof UI.openAchievements === 'function') UI.openAchievements(isMultiplayer ? 'mp' : 'sp');
                    else if (typeof window !== 'undefined' && typeof window.openAchievements === 'function') window.openAchievements(isMultiplayer ? 'mp' : 'sp');
                }
                return;
            }
            if ((k === vaultKey || k === 'c') && !isInventoryOpen && !isWorldMapOpen) {
                e.preventDefault();
                const vaultModal = document.getElementById('emerald-vault-modal');
                if (vaultModal && !vaultModal.classList.contains('hidden') && vaultModal.style.display !== 'none') {
                    if (typeof UI !== 'undefined' && typeof UI.closeCurrencyHubModal === 'function') UI.closeCurrencyHubModal();
                } else {
                    if (typeof UI !== 'undefined' && typeof UI.openCurrencyHubModal === 'function') UI.openCurrencyHubModal();
                }
                return;
            }
            if (k === dropKey && !isInventoryOpen) {
                e.preventDefault();
                let item = inventory[selectedHotbarIndex];
                if (item && item.id) {
                    const dropAmount = (e.ctrlKey || e.metaKey) ? item.count : 1;
                    dropItemForWorld(item.id, player.x + player.width/2 + (player.facingRight ? 16 : -16), player.y + 10, dropAmount);
                    item.count -= dropAmount;
                    if (item.count <= 0) inventory[selectedHotbarIndex] = null;
                    playSound('pop');
                    updateUI();
                }
                return;
            }
            if (k === debugKey || k === telemetryKey || e.code === 'F3' || k === 'f3') {
                e.preventDefault();
                if (k === telemetryKey || (telemetryKey === 'f3' && e.code === 'F3')) {
                    if (typeof window !== 'undefined' && typeof window.toggleTelemetryOverlay === 'function') window.toggleTelemetryOverlay();
                }
                if (k === debugKey || (debugKey === 'f3' && e.code === 'F3')) {
                    if (typeof UI !== 'undefined' && typeof UI.toggleDebug === 'function') UI.toggleDebug();
                    else if (typeof window !== 'undefined' && typeof window.toggleDebug === 'function') window.toggleDebug();
                }
            }
            else if (k === invKey || k === 'e') {
                const atlasDialogueModal = document.getElementById('atlas-dialogue-modal');
                const isAtlasDialogueOpen = atlasDialogueModal && !atlasDialogueModal.classList.contains('hidden') && atlasDialogueModal.style.display !== 'none';
                const atlasMarketModal = document.getElementById('atlas-market-modal');
                const isAtlasMarketOpen = atlasMarketModal && !atlasMarketModal.classList.contains('hidden') && atlasMarketModal.style.display !== 'none';

                if (isAtlasDialogueOpen || isAtlasMarketOpen) {
                    e.preventDefault();
                    if (isAtlasDialogueOpen && typeof UI !== 'undefined' && typeof UI.closeAtlasDialogue === 'function') UI.closeAtlasDialogue();
                    if (isAtlasMarketOpen && typeof UI !== 'undefined' && typeof UI.closeAtlasMarket === 'function') UI.closeAtlasMarket();
                    return;
                }

                const curEntities = (typeof entities !== 'undefined' && Array.isArray(entities)) ? entities : (typeof window !== 'undefined' && Array.isArray(window.entities) ? window.entities : []);
                const pCX = player.x + player.width / 2;
                const pCY = player.y + player.height / 2;
                let nearbyKael = null;
                for (let ent of curEntities) {
                    if (ent && (ent instanceof Engine.AtlasExplorer || ent.constructor?.name === 'AtlasExplorer') && !ent.isDeparted && ent.warpState === 'active') {
                        const entCX = ent.x + ent.width / 2;
                        const entCY = ent.y + ent.height / 2;
                        if (Math.hypot(pCX - entCX, pCY - entCY) <= TILE_SIZE * 3.5) {
                            nearbyKael = ent;
                            break;
                        }
                    }
                }

                if (nearbyKael && !isInventoryOpen) {
                    e.preventDefault();
                    if (typeof UI !== 'undefined') {
                        if (typeof UI.hasPlayerTalkedToKael === 'function' && UI.hasPlayerTalkedToKael()) {
                            if (typeof UI.openAtlasMarket === 'function') UI.openAtlasMarket(nearbyKael);
                        } else if (typeof UI.openAtlasDialogue === 'function') {
                            UI.openAtlasDialogue(nearbyKael);
                        }
                    }
                    return;
                }

                if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
                else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
            }
            else if (k === 'i') {
                if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
                else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
            }
            else {
                if (k === ' ' || e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
                    e.preventDefault();
                }
                keys[k] = true;
                if (e.code) keys[e.code] = true;
                if (typeof window !== 'undefined') window.keys = keys;
            }
            if (!isInventoryOpen) {
                let selectedSlot = -1;
                for (let i = 1; i <= 9; i++) {
                    const boundSlot = (activeKeybinds['slot' + i] || String(i)).toLowerCase();
                    if (k === boundSlot || k === String(i)) {
                        selectedSlot = i - 1;
                        break;
                    }
                }
                if (selectedSlot >= 0) {
                    setSelectedHotbarIndex(selectedSlot);
                    updateUI();
                    triggerHotbarItemPopup();
                }
            }
        }
    }, true);
    window.addEventListener('keyup', (e) => {
        lastPlayerActivityAt = Date.now();
        let k = (e.key || '').toLowerCase();
        keys[k] = false;
        if (e.code) keys[e.code] = false;
        if (typeof window !== 'undefined') window.keys = keys;
    });
    window.addEventListener('mousedown', (e) => {
        lastPlayerActivityAt = Date.now();
        // Unfocus any lingering text input or button when clicking into the game world so WASD always works
        const isTextInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
        if (!isTextInput && document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'BUTTON')) {
            document.activeElement.blur();
            const canvas = document.getElementById('gameCanvas');
            if (canvas && typeof canvas.focus === 'function') canvas.focus();
        }
        const curHeld = (typeof window !== 'undefined' && window.heldItemObj) ? window.heldItemObj : heldItemObj;
        if (e.button !== 0 || !isInventoryOpen || !curHeld || !heldItemDraggedOutside) return;
        const clickedInventory = e.target && typeof e.target.closest === 'function' && e.target.closest('#inventory-menu');
        if (clickedInventory) return;
        dropItemForWorld(curHeld.id, player.x + player.width / 2, player.y, curHeld.count);
        setHeldItemObj(null);
        heldItemIndex = -1;
        heldItemDraggedOutside = false;
        document.getElementById('dragged-item-container').style.display = 'none';
        updateUI(false);
    });
    window.addEventListener('wheel', (e) => {
        if (e.deltaY === 0) return;
        const curInventoryOpen = (typeof window !== 'undefined' && window.isInventoryOpen !== undefined) ? window.isInventoryOpen : isInventoryOpen;
        const overInventory = e.target && typeof e.target.closest === 'function' && e.target.closest('#inventory-container, #inventory-menu, #crafting-panel, #crafting-list, .menu-overlay');

        if (curInventoryOpen || overInventory) {
            // When inventory is open, route scrolling to recipes/crafting list and never scroll the hotbar!
            const craftingList = document.getElementById('crafting-list');
            if (craftingList && e.target && typeof e.target.closest === 'function' && e.target.closest('#crafting-panel, #crafting-list')) {
                craftingList.scrollTop += e.deltaY;
                e.preventDefault();
            }
            return;
        }

        if (STATE !== 'PLAYING' || performance.now() < hotbarWheelLockUntil) return;
        e.preventDefault();
        const invert = (typeof UI !== 'undefined' && UI.invertScrollWheel !== undefined) ? UI.invertScrollWheel : ((typeof window !== 'undefined' && window.invertScrollWheel) || false);
        const sens = (typeof UI !== 'undefined' && UI.scrollSensitivity !== undefined) ? UI.scrollSensitivity : ((typeof window !== 'undefined' && window.scrollSensitivity) || 1);
        const wrap = (typeof UI !== 'undefined' && UI.hotbarWrapAround !== undefined) ? UI.hotbarWrapAround : (typeof window !== 'undefined' && window.hotbarWrapAround !== undefined ? window.hotbarWrapAround : true);
        const dir = (e.deltaY > 0 ? 1 : -1) * (invert ? -1 : 1);
        const step = dir * (sens || 1);
        const curIdx = (typeof window !== 'undefined' && window.selectedHotbarIndex !== undefined) ? window.selectedHotbarIndex : selectedHotbarIndex;
        let nextIdx;
        if (wrap) {
            nextIdx = (curIdx + (step % hotbarSize) + hotbarSize) % hotbarSize;
        } else {
            nextIdx = Math.max(0, Math.min(hotbarSize - 1, curIdx + step));
        }
        setSelectedHotbarIndex(nextIdx);
        updateUI();
        triggerHotbarItemPopup();
    }, { passive: false });

    window.addEventListener('mousemove', (e) => {
        lastPlayerActivityAt = Date.now();
        mouse.clientX = e.clientX; mouse.clientY = e.clientY;
        
        const dragEl = document.getElementById('dragged-item-container');
        const curHeld = (typeof window !== 'undefined' && window.heldItemObj) ? window.heldItemObj : heldItemObj;
        if (curHeld) {
            dragEl.style.display = 'block';
            dragEl.style.left = (e.clientX - 20) + 'px'; 
            dragEl.style.top = (e.clientY - 20) + 'px';
            const overInventory = e.target && typeof e.target.closest === 'function' && e.target.closest('#inventory-menu');
            if (!overInventory) heldItemDraggedOutside = true;
        } else { dragEl.style.display = 'none'; }
        
        const curInventoryOpen = isInventoryOpen || (typeof UI !== 'undefined' && UI.isInventoryOpen) || (typeof window !== 'undefined' && window.isInventoryOpen) || (document.getElementById('inventory-container') && !document.getElementById('inventory-container').classList.contains('hidden'));
        let target = (e.target && typeof e.target.closest === 'function') ? e.target.closest('.slot, .armor-slot, .offhand-slot, .craft-slot, .recipe-card, [data-tip]') : null;
        if (target && !curHeld && STATE === 'PLAYING' && curInventoryOpen) {
            let title = target.dataset.tip || null;
            if (!title) {
                if (target.classList.contains('armor-slot')) {
                    let armorIdx = parseInt(target.id.replace('armor-slot-', ''), 10);
                    if (Number.isFinite(armorIdx) && equippedArmor[armorIdx]) {
                        title = ID_NAMES[equippedArmor[armorIdx].id];
                    } else {
                        title = target.dataset.tip || 'Armour Slot';
                    }
                } else if (target.id === 'inv-offhand-slot') {
                    if (inventory[27]) title = inventory[27].customName || ID_NAMES[inventory[27].id];
                    else title = target.dataset.tip || 'Offhand (Shield / Torches)';
                } else if (target.parentNode && target.parentNode.id === 'inventory-storage-grid') {
                    let idx = Array.from(target.parentNode.children).indexOf(target) + 9;
                    if (inventory[idx]) title = inventory[idx].customName || ID_NAMES[inventory[idx].id];
                } else if (target.parentNode && target.parentNode.id === 'inventory-hotbar-grid') {
                    let idx = Array.from(target.parentNode.children).indexOf(target);
                    if (inventory[idx]) title = inventory[idx].customName || ID_NAMES[inventory[idx].id];
                } else if (target.parentNode && target.parentNode.id === 'inventory-grid') {
                    let idx = Array.from(target.parentNode.children).indexOf(target);
                    if (inventory[idx]) title = inventory[idx].customName || ID_NAMES[inventory[idx].id];
                } else if (target.parentNode && target.parentNode.id === 'chest-grid') {
                    let idx = Array.from(target.parentNode.children).indexOf(target);
                    const curChest = openedChest || (typeof window !== 'undefined' ? window.openedChest : null);
                    if (curChest?.chest?.items[idx]) title = curChest.chest.items[idx].customName || ID_NAMES[curChest.chest.items[idx].id];
                } else if (target.parentNode && target.parentNode.id === 'hotbar') {
                    let idx = Array.from(target.parentNode.children).indexOf(target);
                    if (inventory[idx]) title = inventory[idx].customName || ID_NAMES[inventory[idx].id];
                } else if (target.id === 'f-input') {
                    const curFurnace = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
                    if (curFurnace?.input) title = ID_NAMES[curFurnace.input.id];
                } else if (target.id === 'f-fuel') {
                    const curFurnace = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
                    if (curFurnace?.fuel) title = ID_NAMES[curFurnace.fuel.id];
                } else if (target.id === 'f-output') {
                    const curFurnace = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
                    if (curFurnace?.output) title = ID_NAMES[curFurnace.output.id];
                }
            }

            const tipEl = tooltipEl || (typeof document !== 'undefined' ? (document.getElementById('item-tooltip') || document.getElementById('tooltip')) : null);
            if (tipEl) {
                if (title) {
                    tipEl.innerText = title;
                    tipEl.style.display = 'block';
                    tipEl.style.zIndex = '9999';
                    tipEl.style.left = (e.clientX + 15) + 'px';
                    tipEl.style.top = (e.clientY + 15) + 'px';
                } else {
                    tipEl.style.display = 'none';
                }
            }
        } else {
            const tipEl = tooltipEl || (typeof document !== 'undefined' ? (document.getElementById('item-tooltip') || document.getElementById('tooltip')) : null);
            if (tipEl) tipEl.style.display = 'none';
        }
    });

    export function hideSignHoverTooltip() {
        if (typeof document === 'undefined') return;
        const tip = document.getElementById('sign-hover-tooltip');
        if (tip) {
            tip.classList.add('hidden');
            tip.style.display = 'none';
        }
    }

    export function updateSignHoverTooltip(clientX, clientY) {
        if (typeof document === 'undefined') return;
        const tip = document.getElementById('sign-hover-tooltip');
        if (!tip) return;

        const curInventoryOpen = isInventoryOpen || (typeof UI !== 'undefined' && UI.isInventoryOpen) || (typeof window !== 'undefined' && window.isInventoryOpen) || (document.getElementById('inventory-container') && !document.getElementById('inventory-container').classList.contains('hidden'));
        const curSignEditorOpen = (typeof UI !== 'undefined' && UI.isSignEditorOpen) || (typeof window !== 'undefined' && window.isSignEditorOpen);
        if (STATE !== 'PLAYING' || curInventoryOpen || curSignEditorOpen) {
            hideSignHoverTooltip();
            return;
        }

        let gx = Math.floor(mouse.worldX / TILE_SIZE);
        let gy = Math.floor(mouse.worldY / TILE_SIZE);
        if (gx < 0 || gx >= WORLD_WIDTH || gy < 0 || gy >= WORLD_HEIGHT || !world || !world[gx] || world[gx][gy] !== IDS.SIGN) {
            hideSignHoverTooltip();
            return;
        }

        const liveSigns = (typeof window !== 'undefined' && window.signs) ? window.signs : null;
        const signData = liveSigns ? liveSigns.get(`${gx}_${gy}`) : null;
        const lines = signData?.lines || (signData?.text ? signData.text.split('\n') : []);
        const nonEmptyLines = lines.filter(l => l && l.trim().length > 0);

        if (nonEmptyLines.length > 0) {
            tip.innerText = lines.join('\n');
            tip.classList.remove('hidden');
            tip.style.display = 'block';
            tip.style.left = (clientX + 14) + 'px';
            tip.style.top = (clientY + 14) + 'px';
        } else {
            tip.innerText = '[ Empty Sign ]\nRight-click to edit';
            tip.classList.remove('hidden');
            tip.style.display = 'block';
            tip.style.left = (clientX + 14) + 'px';
            tip.style.top = (clientY + 14) + 'px';
        }
    }

    let canvasListenersAttached = false;
    export function initCanvasMouseListeners() {
        if (typeof document === 'undefined') return;
        const curCanvas = document.getElementById('gameCanvas');
        if (!curCanvas || canvasListenersAttached) return;
        canvasListenersAttached = true;

        curCanvas.addEventListener('mousemove', (e) => { 
            lastPlayerActivityAt = Date.now();
            const r = curCanvas.getBoundingClientRect(); 
            mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; 
            mouse.worldX = mouse.x + camera.x; mouse.worldY = mouse.y + camera.y;
            updateSignHoverTooltip(e.clientX, e.clientY);
        });

        curCanvas.addEventListener('mouseleave', () => {
            hideSignHoverTooltip();
        });

        curCanvas.addEventListener('mousedown', (e) => {
            lastPlayerActivityAt = Date.now();
            if (STATE !== 'PLAYING' || isInventoryOpen) return;
            const r = curCanvas.getBoundingClientRect(); 
            mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; 
            mouse.worldX = mouse.x + camera.x; mouse.worldY = mouse.y + camera.y;
            if (e.button === 0) {
                let gx = Math.floor(mouse.worldX / TILE_SIZE);
                let gy = Math.floor(mouse.worldY / TILE_SIZE);
                let pCX = player.x + player.width / 2;
                let pCY = player.y + player.height / 2;
                let bCX = gx * TILE_SIZE + TILE_SIZE / 2;
                let bCY = gy * TILE_SIZE + TILE_SIZE / 2;
                let inReach = Math.hypot(pCX - bCX, pCY - bCY) / TILE_SIZE <= REACH;

                const liveInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
                const held = liveInv[selectedHotbarIndex];

                if (inReach && world[gx]?.[gy] === IDS.JUKEBOX && held && (held.id === IDS.EMPTY_VINYL || held.id === IDS.VINYL_DISC)) {
                    promptUploadMusic(gx, gy, selectedHotbarIndex);
                    mouse.isDownLeft = false;
                    return;
                }

                mouse.isDownLeft = true; attackAnimationTimer = 12; handleMeleeAttack();
            }
            if (e.button === 2) { 
                const isSignOpen = (typeof UI !== 'undefined' && UI.isSignEditorOpen) || (typeof window !== 'undefined' && window.isSignEditorOpen);
                const openedAt = (typeof UI !== 'undefined' && typeof UI.getSignOpenedAt === 'function') ? UI.getSignOpenedAt() : (typeof window !== 'undefined' ? window.signOpenedAt : 0);
                if (isSignOpen) {
                    if (Date.now() - (openedAt || 0) > 250) {
                        if (typeof UI !== 'undefined' && typeof UI.closeSignEditor === 'function') UI.closeSignEditor(true);
                        else if (typeof window !== 'undefined' && typeof window.closeSignEditor === 'function') window.closeSignEditor(true);
                    }
                    mouse.isDownRight = false;
                    return;
                }
                mouse.isDownRight = true;
                attackAnimationTimer = 12;
                continuousPlaceCooldown = 0;
                lastPlacedCell.x = -1;
                lastPlacedCell.y = -1;
                if (!handleEntityInteraction() && !handleBlockInteraction()) {
                    const placed = handleRightClickPlace();
                    if (placed) {
                        playSound('place');
                        lastPlacedCell.x = Math.floor(mouse.worldX / TILE_SIZE);
                        lastPlacedCell.y = Math.floor(mouse.worldY / TILE_SIZE);
                        continuousPlaceCooldown = 4;
                    }
                } else {
                    lastPlacedCell.x = Math.floor(mouse.worldX / TILE_SIZE);
                    lastPlacedCell.y = Math.floor(mouse.worldY / TILE_SIZE);
                    continuousPlaceCooldown = 12;
                }
            }
        });

        curCanvas.addEventListener('mouseup', (e) => {
            if (e.button === 0) {
                mouse.isDownLeft = false;
                if (miningTarget) miningTarget.progress = 0;
            }
            if (e.button === 2) { 
                mouse.isDownRight = false; 
                if (player && typeof player.resetEat === 'function') player.resetEat(); 
                continuousPlaceCooldown = 0; 
                lastPlacedCell.x = -1; 
                lastPlacedCell.y = -1; 
            }
        });

        // Multi-touch smart canvas tapping & drag-mining
        let activeCanvasTouchId = null;
        let touchStartX = 0;
        let touchStartY = 0;
        let touchStartAt = 0;
        let touchHoldTimer = null;
        let touchHoldingMine = false;

        const clearCanvasTouchHold = () => {
            if (touchHoldTimer) {
                clearTimeout(touchHoldTimer);
                touchHoldTimer = null;
            }
            if (touchHoldingMine) {
                touchHoldingMine = false;
                mouse.isDownLeft = false;
                if (miningTarget) miningTarget.progress = 0;
            }
            activeCanvasTouchId = null;
        };

        curCanvas.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
            lastPlayerActivityAt = Date.now();
            if (STATE !== 'PLAYING' || isInventoryOpen) return;
            if (activeCanvasTouchId !== null) return;
            e.preventDefault();
            activeCanvasTouchId = e.pointerId;
            try { curCanvas.setPointerCapture(e.pointerId); } catch (_) {}

            const r = curCanvas.getBoundingClientRect();
            mouse.x = e.clientX - r.left;
            mouse.y = e.clientY - r.top;
            mouse.worldX = mouse.x + camera.x;
            mouse.worldY = mouse.y + camera.y;
            touchStartX = e.clientX;
            touchStartY = e.clientY;
            touchStartAt = performance.now();
            touchHoldingMine = false;

            touchHoldTimer = setTimeout(() => {
                touchHoldTimer = null;
                if (activeCanvasTouchId !== null && STATE === 'PLAYING' && !isInventoryOpen) {
                    touchHoldingMine = true;
                    mouse.isDownLeft = true;
                    attackAnimationTimer = 12;
                    handleMeleeAttack();
                }
            }, 150);
        });

        curCanvas.addEventListener('pointermove', (e) => {
            if (e.pointerId !== activeCanvasTouchId) return;
            if (STATE !== 'PLAYING' || isInventoryOpen) { clearCanvasTouchHold(); return; }
            const r = curCanvas.getBoundingClientRect();
            mouse.x = e.clientX - r.left;
            mouse.y = e.clientY - r.top;
            mouse.worldX = mouse.x + camera.x;
            mouse.worldY = mouse.y + camera.y;
        });

        curCanvas.addEventListener('pointerup', (e) => {
            if (e.pointerId !== activeCanvasTouchId) return;
            const elapsed = performance.now() - touchStartAt;
            const moved = Math.hypot(e.clientX - touchStartX, e.clientY - touchStartY);
            const wasHolding = touchHoldingMine;
            clearCanvasTouchHold();

            if (!wasHolding && elapsed < 220 && moved < 22 && STATE === 'PLAYING' && !isInventoryOpen) {
                const r = curCanvas.getBoundingClientRect();
                mouse.x = e.clientX - r.left;
                mouse.y = e.clientY - r.top;
                mouse.worldX = mouse.x + camera.x;
                mouse.worldY = mouse.y + camera.y;

                // Smart tap: interact if targeting interactable/entity or air-placeable block; otherwise swing/hit!
                if (!handleEntityInteraction() && !handleBlockInteraction()) {
                    const gx = Math.floor(mouse.worldX / TILE_SIZE);
                    const gy = Math.floor(mouse.worldY / TILE_SIZE);
                    const curW = world || (typeof window !== 'undefined' ? window.world : null);
                    const cell = curW && curW[gx] ? curW[gx][gy] : IDS.AIR;
                    const held = inventory?.[selectedHotbarIndex];
                    if (cell === IDS.AIR && held && HARDNESS[held.id] !== undefined) {
                        if (handleRightClickPlace()) playSound('place');
                    } else {
                        attackAnimationTimer = 12;
                        handleMeleeAttack();
                    }
                }
            }
        });

        curCanvas.addEventListener('pointercancel', (e) => {
            if (e.pointerId === activeCanvasTouchId) clearCanvasTouchHold();
        });

        initMobileTouchControls();
    }

    let mobileTouchControlsAttached = false;
    function ensureTouchTargetAim() {
        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        if (!curPlayer) return;
        const pCX = curPlayer.x + (curPlayer.width || 24) * 0.5;
        const pCY = curPlayer.y + (curPlayer.height || 48) * 0.5;
        const distTiles = Math.hypot((mouse.worldX || 0) - pCX, (mouse.worldY || 0) - pCY) / TILE_SIZE;
        if (!Number.isFinite(distTiles) || distTiles > REACH || distTiles < 0.15) {
            const dir = curPlayer.facingRight !== false ? 1 : -1;
            mouse.worldX = pCX + dir * TILE_SIZE * 1.25;
            mouse.worldY = pCY + 4;
            mouse.x = mouse.worldX - camera.x;
            mouse.y = mouse.worldY - camera.y;
        }
    }

    function bindHoldKeyTouchButton(elId, keyCode) {
        const el = typeof document !== 'undefined' ? document.getElementById(elId) : null;
        if (!el) return;
        let heldPointerId = null;
        const press = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (heldPointerId !== null) return;
            heldPointerId = e.pointerId;
            try { el.setPointerCapture(e.pointerId); } catch (_) {}
            keys[keyCode] = true;
            el.classList.add('active-touch');
        };
        const release = (e) => {
            if (heldPointerId === null || (e && e.pointerId !== undefined && e.pointerId !== heldPointerId)) return;
            heldPointerId = null;
            delete keys[keyCode];
            el.classList.remove('active-touch');
        };
        el.addEventListener('pointerdown', press);
        el.addEventListener('pointerup', release);
        el.addEventListener('pointercancel', release);
        el.addEventListener('lostpointercapture', release);
    }

    export function initMobileTouchControls() {
        if (mobileTouchControlsAttached || typeof document === 'undefined') return;
        mobileTouchControlsAttached = true;

        bindHoldKeyTouchButton('touch-btn-left', 'KeyA');
        bindHoldKeyTouchButton('touch-btn-right', 'KeyD');
        bindHoldKeyTouchButton('touch-btn-down', 'KeyS');
        bindHoldKeyTouchButton('touch-btn-jump', 'Space');

        const mineBtn = document.getElementById('touch-btn-mine');
        if (mineBtn) {
            let minePid = null;
            mineBtn.addEventListener('pointerdown', (e) => {
                e.preventDefault(); e.stopPropagation();
                if (STATE !== 'PLAYING' || isInventoryOpen) return;
                minePid = e.pointerId;
                try { mineBtn.setPointerCapture(e.pointerId); } catch (_) {}
                mineBtn.classList.add('active-touch');
                ensureTouchTargetAim();
                mouse.isDownLeft = true;
                attackAnimationTimer = 12;
                handleMeleeAttack();
            });
            const endMine = (e) => {
                if (minePid === null || (e && e.pointerId !== undefined && e.pointerId !== minePid)) return;
                minePid = null;
                mineBtn.classList.remove('active-touch');
                mouse.isDownLeft = false;
                if (miningTarget) miningTarget.progress = 0;
            };
            mineBtn.addEventListener('pointerup', endMine);
            mineBtn.addEventListener('pointercancel', endMine);
            mineBtn.addEventListener('lostpointercapture', endMine);
        }

        const placeBtn = document.getElementById('touch-btn-place');
        if (placeBtn) {
            let placePid = null;
            placeBtn.addEventListener('pointerdown', (e) => {
                e.preventDefault(); e.stopPropagation();
                if (STATE !== 'PLAYING' || isInventoryOpen) return;
                placePid = e.pointerId;
                try { placeBtn.setPointerCapture(e.pointerId); } catch (_) {}
                placeBtn.classList.add('active-touch');
                ensureTouchTargetAim();
                mouse.isDownRight = true;
                attackAnimationTimer = 12;
                continuousPlaceCooldown = 0;
                lastPlacedCell.x = -1;
                lastPlacedCell.y = -1;
                if (!handleEntityInteraction() && !handleBlockInteraction()) {
                    if (handleRightClickPlace()) {
                        playSound('place');
                        lastPlacedCell.x = Math.floor(mouse.worldX / TILE_SIZE);
                        lastPlacedCell.y = Math.floor(mouse.worldY / TILE_SIZE);
                        continuousPlaceCooldown = 4;
                    }
                } else {
                    lastPlacedCell.x = Math.floor(mouse.worldX / TILE_SIZE);
                    lastPlacedCell.y = Math.floor(mouse.worldY / TILE_SIZE);
                    continuousPlaceCooldown = 12;
                }
            });
            const endPlace = (e) => {
                if (placePid === null || (e && e.pointerId !== undefined && e.pointerId !== placePid)) return;
                placePid = null;
                placeBtn.classList.remove('active-touch');
                mouse.isDownRight = false;
                if (player && typeof player.resetEat === 'function') player.resetEat();
                continuousPlaceCooldown = 0;
                lastPlacedCell.x = -1;
                lastPlacedCell.y = -1;
            };
            placeBtn.addEventListener('pointerup', endPlace);
            placeBtn.addEventListener('pointercancel', endPlace);
            placeBtn.addEventListener('lostpointercapture', endPlace);
        }

        if (typeof UI.syncTouchControlsVisibility === 'function') {
            UI.syncTouchControlsVisibility();
        }
    }

    if (typeof document !== 'undefined') {
        initCanvasMouseListeners();
    }

    export function resetMouseInputState() {
        mouse.isDownLeft = false;
        mouse.isDownRight = false;
        mouse.down = false;
        mouse.rightDown = false;
        if (miningTarget) miningTarget.progress = 0;
        if (player && typeof player.resetEat === 'function') player.resetEat();
        continuousPlaceCooldown = 15;
        lastPlacedCell.x = -1;
        lastPlacedCell.y = -1;
        Object.keys(keys).forEach(k => delete keys[k]);
    }
    if (typeof window !== 'undefined') window.resetMouseInputState = resetMouseInputState;

    window.addEventListener('mouseup', (e) => {
        if (e.button === 0) {
            mouse.isDownLeft = false;
            if (miningTarget) miningTarget.progress = 0;
        }
        if (e.button === 2) { 
            mouse.isDownRight = false; 
            if (player && typeof player.resetEat === 'function') player.resetEat(); 
            continuousPlaceCooldown = 0; 
            lastPlacedCell.x = -1; 
            lastPlacedCell.y = -1; 
        }
    });

    window.addEventListener('blur', () => {
        resetMouseInputState();
    });

    window.addEventListener('focus', () => {
        resetMouseInputState();
    });

    document.addEventListener('selectstart', (e) => {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
        }
    });

    export function updateSleepStatus() {
        const status = document.getElementById('sleep-status');
        if (!status) return;
        if (!isMultiplayer) {
            status.classList.add('hidden');
            return;
        }
        let totalPlayers = 1;
        let sleepingPlayers = isSleeping ? 1 : 0;
        Object.values(remotePlayers).forEach(remotePlayer => {
            if (remotePlayer && !remotePlayer.isDisconnected && (!remotePlayer.lastSeenLocalTime || Date.now() - remotePlayer.lastSeenLocalTime < 12000)) {
                totalPlayers++;
                if (remotePlayer.sleeping) sleepingPlayers++;
            }
        });
        const isWaitingForOthers = sleepingPlayers > 0 && sleepingPlayers < totalPlayers;
        if (!isWaitingForOthers) {
            status.classList.add('hidden');
            return;
        }
        status.innerText = `${sleepingPlayers}/${totalPlayers} players sleeping`;
        status.classList.remove('hidden');
    }

    export function respawnDailyAnimals() {
        const maxAnimals = getMaxAnimals();
        const currentAnimals = entities.filter(e => 
            e instanceof Pig || e instanceof Chicken || e instanceof Sheep || e instanceof Cow || e instanceof Pigeon
        ).length;
        const deficit = Math.max(0, maxAnimals - currentAnimals);
        if (deficit > 0) {
            spawnAnimals(deficit, 0.40);
        }
    }

    export function completeSleepTransition() {
        if (!isMultiplayer) {
            setEngineTimeOfDay(0.02);
            setEngineDayCount(dayCount + 1);
            setEngineIsSleeping(false);
            setEngineSleepStartTime(0);
            if (player) {
                player.health = player.maxHealth || 20;
                player.hunger = 20;
                player.gloomBlindTimer = 0;
                player.gloomTetherTimer = 0;
            }
            entities.forEach(e => { if (e instanceof Sheep) e.isSheared = false; });
            // Defer animal respawn to avoid spike — drained at 2/frame in game loop
            const maxA = typeof getMaxAnimals === 'function' ? getMaxAnimals() : 20;
            const curA = entities.filter(e => e instanceof Pig || e instanceof Chicken || e instanceof Sheep || e instanceof Cow || e instanceof Pigeon).length;
            const def = Math.max(0, maxA - curA);
            if (def > 0) pendingAnimalSpawns += def;
            dayJustRolled = true;
            updateSleepStatus();
            if (typeof updateHUD === 'function') updateHUD();
            if (typeof saveCurrentWorld === 'function') saveCurrentWorld();
            showToast('Good morning! Restored full health.');
            return;
        }

        if (!isMultiplayerAuthority()) return;
        const activePlayers = Object.values(remotePlayers).filter(remotePlayer => remotePlayer && !remotePlayer.isDisconnected && (!remotePlayer.lastSeenLocalTime || Date.now() - remotePlayer.lastSeenLocalTime < 12000));
        const allSleeping = activePlayers.length > 0 ? activePlayers.every(remotePlayer => remotePlayer.sleeping) : isSleeping;
        if (allSleeping && isSleeping) {
            setEngineTimeOfDay(0.02);
            setEngineDayCount(dayCount + 1);
            setEngineIsSleeping(false);
            setEngineSleepStartTime(0);
            if (player) {
                player.health = player.maxHealth || 20;
                player.hunger = 20;
                player.gloomBlindTimer = 0;
                player.gloomTetherTimer = 0;
            }
            entities.forEach(e => { if (e instanceof Sheep) e.isSheared = false; });
            // Defer animal respawn to avoid spike — drained at 2/frame in game loop
            const maxA = typeof getMaxAnimals === 'function' ? getMaxAnimals() : 20;
            const curA = entities.filter(e => e instanceof Pig || e instanceof Chicken || e instanceof Sheep || e instanceof Cow || e instanceof Pigeon).length;
            const def = Math.max(0, maxA - curA);
            if (def > 0) pendingAnimalSpawns += def;
            dayJustRolled = true;
            updateSleepStatus();
            if (typeof updateHUD === 'function') updateHUD();
            showToast('Good morning! Restored full health.');
        }
    }


    export function handleEntityInteraction() {
        if (isInventoryOpen || STATE !== 'PLAYING') return false;
        const curEntities = (typeof window !== 'undefined' && Array.isArray(window.entities)) ? window.entities : entities;
        if (!curEntities || !curEntities.length) return false;

        const mx = mouse.worldX;
        const my = mouse.worldY;
        const pCX = player.x + player.width / 2;
        const pCY = player.y + player.height / 2;

        for (let ent of curEntities) {
            if (!ent || ent.isDead || ent.health <= 0) continue;
            if (mx >= ent.x - 8 && mx <= ent.x + ent.width + 8 &&
                my >= ent.y - 8 && my <= ent.y + ent.height + 8) {
                
                const entCX = ent.x + ent.width / 2;
                const entCY = ent.y + ent.height / 2;
                if (Math.hypot(pCX - entCX, pCY - entCY) / TILE_SIZE > REACH) return false;

                if (typeof ent.interact === 'function') {
                    return ent.interact(player, inventory, selectedHotbarIndex);
                }
            }
        }
        return false;
    }

    function quickSortInventoryFallback() {
        if (!Array.isArray(inventory)) return;
        const storage = inventory.slice(9, 27).filter(Boolean);
        const merged = [];
        for (const item of storage) {
            if (item.durability === undefined && !item.customName) {
                let rem = item.count || 1;
                for (const m of merged) {
                    if (m.id === item.id && m.count < 64 && !m.customName) {
                        const add = Math.min(64 - m.count, rem);
                        m.count += add;
                        rem -= add;
                        if (rem <= 0) break;
                    }
                }
                if (rem > 0) merged.push({ ...item, count: rem });
            } else {
                merged.push(item);
            }
        }
        merged.sort((a, b) => (a.id - b.id) || ((b.count || 1) - (a.count || 1)));
        for (let i = 9; i < 27; i++) inventory[i] = merged[i - 9] || null;
        playSound('pop');
        updateUI();
        showToast('Backpack sorted!');
    }

    const POTION_BUFF_MAP = {
        [IDS.POTION_SPEED]: 'speed',
        [IDS.POTION_HASTE]: 'haste',
        [IDS.POTION_FIRERES]: 'fire_resistance',
        [IDS.POTION_NIGHTVISION]: 'night_vision',
        [IDS.POTION_REGEN]: 'regeneration'
    };

    export function applyPotionBuff(potionId, slotIndex = selectedHotbarIndex) {
        if (!player || !isPotion(potionId)) return false;
        const slotItem = inventory[slotIndex];
        if (!slotItem || slotItem.id !== potionId || slotItem.count <= 0) return false;
        const buffKey = POTION_BUFF_MAP[potionId];
        if (typeof player.consumePotion === 'function') {
            player.consumePotion(potionId);
        }
        if (buffKey) {
            if (!player.statusBuffs || typeof player.statusBuffs !== 'object') player.statusBuffs = {};
            if (!player.statusBuffs[buffKey] || player.statusBuffs[buffKey] < 60) {
                player.statusBuffs[buffKey] = 3600; // 60 seconds at 60 FPS
            }
            if (typeof Engine.setEnginePlayerBuffs === 'function') Engine.setEnginePlayerBuffs(player.statusBuffs);
        }
        playSound('potion_drink');
        if (typeof unlockAchievement === 'function') unlockAchievement('frontier_brewer');
        if (typeof window !== 'undefined') {
            window.onCodexDiscover?.('gadgets', potionId);
            window.updateHudBuffBar?.(true);
        }
        slotItem.count--;
        if (slotItem.count <= 0) inventory[slotIndex] = null;
        updateUI();
        return true;
    }

    export function fireGrapplingHook(targetX = mouse.worldX, targetY = mouse.worldY) {
        if (!player || !world) return false;
        if (typeof player.fireGrapplingHook === 'function') {
            const ok = player.fireGrapplingHook(targetX, targetY);
            if (ok) {
                playSound('grapple_shoot');
                if (typeof unlockAchievement === 'function') unlockAchievement('grappling_pioneer');
            }
            return ok;
        }
        // Release active tether if already grappling
        if (player.grappleState?.active) {
            player.grappleState.active = false;
            player.grappleState.latched = false;
            playSound('pop', { vol: 0.5 });
            return true;
        }
        const px = player.x + (player.width || 24) * 0.5;
        const py = player.y + (player.height || 48) * 0.42;
        const dx = targetX - px;
        const dy = targetY - py;
        const dist = Math.hypot(dx, dy);
        if (dist < 10) return false;
        const dirX = dx / dist;
        const dirY = dy / dist;
        const maxDist = Math.min(dist, TILE_SIZE * 14);
        playSound('grapple_shoot');
        for (let step = TILE_SIZE * 0.6; step <= maxDist; step += 12) {
            const rx = px + dirX * step;
            const ry = py + dirY * step;
            const gx = Math.floor(rx / TILE_SIZE);
            const gy = Math.floor(ry / TILE_SIZE);
            if (gx >= 0 && gx < WORLD_WIDTH && gy >= 0 && gy < WORLD_HEIGHT && isSolidWorldBlock(gx, gy, world[gx]?.[gy])) {
                player.grappleState = {
                    active: true,
                    latched: true,
                    anchorX: rx,
                    anchorY: ry,
                    hookX: rx,
                    hookY: ry,
                    timer: 75,
                    manualFallback: true
                };
                playSound('grapple_latch');
                for (let k = 0; k < 6; k++) {
                    spawnParticle(rx, ry, k % 2 === 0 ? '#22d3ee' : '#f59e0b', {
                        vx: (Math.random() - 0.5) * 3,
                        vy: (Math.random() - 0.5) * 3,
                        life: 16
                    });
                }
                if (typeof unlockAchievement === 'function') unlockAchievement('grappling_pioneer');
                if (typeof window !== 'undefined') window.onCodexDiscover?.('gadgets', IDS.GRAPPLING_HOOK);
                return true;
            }
        }
        showToast('Grapple missed solid terrain!');
        return false;
    }

    export function triggerTectonicPickCharge(slotIndex = selectedHotbarIndex) {
        if (!player || !world) return false;
        const gx = Math.floor(mouse.worldX / TILE_SIZE);
        const gy = Math.floor(mouse.worldY / TILE_SIZE);
        if (gx < 0 || gx >= WORLD_WIDTH || gy < 0 || gy >= WORLD_HEIGHT) return false;
        const px = player.x + (player.width || 24) * 0.5;
        const py = player.y + (player.height || 48) * 0.5;
        if (Math.hypot(px - (gx * TILE_SIZE + 20), py - (gy * TILE_SIZE + 20)) / TILE_SIZE > REACH + 1.5) {
            showToast('Aim within mining reach to detonate Tectonic Charge.');
            return false;
        }
        const slot = inventory[slotIndex];
        if (!slot || slot.id !== IDS.TECTONIC_PICK_CHARGE || slot.count <= 0) return false;
        let cleared = 0;
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                const tx = gx + dx;
                const ty = gy + dy;
                if (tx < 0 || tx >= WORLD_WIDTH || ty < 0 || ty >= WORLD_HEIGHT) continue;
                const bid = world[tx]?.[ty];
                if (!bid || bid === IDS.AIR || bid === IDS.WATER || bid === IDS.LAVA) continue;
                if (HARDNESS[bid] && HARDNESS[bid] > 320) continue;
                world[tx][ty] = IDS.AIR;
                syncBlock(tx, ty, IDS.AIR);
                wakeFluidsAround(tx, ty);
                invalidateTerrainChunk?.(tx, ty);
                let dropId = bid;
                if (bid === IDS.STONE) dropId = IDS.COBBLESTONE;
                else if (bid === IDS.GRASS) dropId = IDS.DIRT;
                else if (bid === IDS.COAL_ORE) dropId = IDS.COAL;
                else if (bid === IDS.DIAMOND_ORE) dropId = IDS.DIAMOND;
                else if (bid === IDS.SULFUR_ORE) dropId = IDS.SULFUR;
                giveItem(dropId, 1);
                cleared++;
                spawnParticle(tx * TILE_SIZE + 20, ty * TILE_SIZE + 20, '#22d3ee', { vx: (Math.random() - 0.5) * 5, vy: -2 - Math.random() * 2, life: 22 });
                spawnParticle(tx * TILE_SIZE + 20, ty * TILE_SIZE + 20, '#f59e0b', { vx: (Math.random() - 0.5) * 4, vy: -1 - Math.random() * 2, life: 18 });
            }
        }
        if (cleared > 0) {
            playSound('vein_mine');
            slot.count--;
            if (slot.count <= 0) inventory[slotIndex] = null;
            updateUI();
            if (typeof window !== 'undefined') window.recordCareerStat?.('blocksMined', cleared);
            return true;
        }
        return false;
    }

    export function useActiveGadget() {
        if (!player || STATE !== 'PLAYING' || isInventoryOpen) return false;
        const candidates = [
            { item: inventory[selectedHotbarIndex], idx: selectedHotbarIndex },
            { item: inventory[27], idx: 27 }
        ];
        for (let i = 0; i < 9; i++) {
            if (i !== selectedHotbarIndex && inventory[i]) candidates.push({ item: inventory[i], idx: i });
        }
        for (const c of candidates) {
            if (!c.item || !c.item.id) continue;
            if (c.item.id === IDS.GRAPPLING_HOOK) {
                return fireGrapplingHook(mouse.worldX, mouse.worldY);
            }
            if (c.item.id === IDS.GLIDER_WING) {
                if (player.isGrounded && !player.isGliding) {
                    showToast('Jump off a ledge and activate Hang-Glider in midair!');
                    return false;
                }
                player.isGliding = !player.isGliding;
                if (player.isGliding) {
                    playSound('glider_open');
                    if (typeof unlockAchievement === 'function') unlockAchievement('sky_glider');
                    if (typeof window !== 'undefined') window.onCodexDiscover?.('gadgets', IDS.GLIDER_WING);
                }
                return true;
            }
            if (c.item.id === IDS.TECTONIC_PICK_CHARGE) {
                return triggerTectonicPickCharge(c.idx);
            }
        }
        return false;
    }

    export function handleBlockInteraction() {
        let gx = Math.floor(mouse.worldX / TILE_SIZE); let gy = Math.floor(mouse.worldY / TILE_SIZE);
        if (gx < 0 || gx >= WORLD_WIDTH || gy < 0 || gy >= WORLD_HEIGHT) return false;
        
        let pCX = player.x + player.width / 2; let pCY = player.y + player.height / 2;
        let bCX = gx * TILE_SIZE + TILE_SIZE / 2; let bCY = gy * TILE_SIZE + TILE_SIZE / 2;
        if (Math.hypot(pCX - bCX, pCY - bCY) / TILE_SIZE > REACH) return false;

        if (world[gx][gy] === IDS.TECTONIC_FORGE) {
            if (typeof window !== 'undefined' && typeof window.openTectonicForge === 'function') {
                window.openTectonicForge(gx, gy);
            } else if (typeof UI !== 'undefined' && typeof UI.openTectonicForge === 'function') {
                UI.openTectonicForge(gx, gy);
            }
            return true;
        }

        if (world[gx][gy] === IDS.WAYPOINT_BEACON) {
            if (typeof window !== 'undefined' && typeof window.openWaypoints === 'function') {
                window.openWaypoints();
            }
            return true;
        }

        if (world[gx][gy] === IDS.SIGN) {
            mouse.isDownRight = false;
            if (typeof UI !== 'undefined' && typeof UI.openSignEditor === 'function') {
                UI.openSignEditor(gx, gy);
            } else if (typeof window !== 'undefined' && typeof window.openSignEditor === 'function') {
                window.openSignEditor(gx, gy);
            }
            return true;
        }

        if (world[gx][gy] === IDS.BED) {
            if (timeOfDay <= 0.62 || timeOfDay > 0.95) {
                showToast('You can only sleep at night.');
                return true;
            }
            if (isSleeping) {
                setEngineIsSleeping(false);
                setEngineSleepStartTime(0);
                Object.keys(keys).forEach(k => delete keys[k]);
                updateSleepStatus();
                showToast('Sleep cancelled.');
                return true;
            }
            setEngineIsSleeping(true);
            setEngineSleepStartTime(performance.now());
            Object.keys(keys).forEach(k => delete keys[k]);
            updateSleepStatus();
            showToast('Sleeping...');
            unlockAchievement('sweet_dreams');
            return true;
        }

        if (world[gx][gy] === IDS.CRAFTING_TABLE) {
            if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
            else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
            return true;
        }
        if (isDoorBlock(world[gx][gy])) {
            const doorBaseY = getDoorBaseY(gy, world[gx][gy]);
            const doorIsOpen = isOpenDoorBlock(world[gx][gy]);
            const isJungle = isJungleDoorBlock(world[gx][gy]);
            if (doorIsOpen) {
                if (intersectsEntity(gx, doorBaseY) || intersectsEntity(gx, doorBaseY - 1)) {
                    showToast('The doorway is occupied.');
                    return true;
                }
                const bottomId = isJungle ? IDS.JUNGLE_DOOR : IDS.DOOR;
                const topId = isJungle ? IDS.JUNGLE_DOOR_TOP : IDS.DOOR_TOP;
                world[gx][doorBaseY] = bottomId;
                world[gx][doorBaseY - 1] = topId;
                syncBlock(gx, doorBaseY, bottomId);
                syncBlock(gx, doorBaseY - 1, topId);
                invalidateTerrainChunk?.(gx, doorBaseY);
                invalidateTerrainChunk?.(gx, doorBaseY - 1);
            } else {
                const openBottomId = isJungle ? IDS.JUNGLE_DOOR_OPEN : IDS.DOOR_OPEN;
                const openTopId = isJungle ? IDS.JUNGLE_DOOR_OPEN_TOP : IDS.DOOR_OPEN_TOP;
                world[gx][doorBaseY] = openBottomId;
                world[gx][doorBaseY - 1] = openTopId;
                syncBlock(gx, doorBaseY, openBottomId);
                syncBlock(gx, doorBaseY - 1, openTopId);
                invalidateTerrainChunk?.(gx, doorBaseY);
                invalidateTerrainChunk?.(gx, doorBaseY - 1);
            }
            playSound('door');
            return true;
        }
        if (world[gx][gy] === IDS.FURNACE) {
            const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
            let f = liveFurnaces.find(item => item.x === gx && item.y === gy);
            if (!f) {
                f = { x: gx, y: gy, input: null, fuel: null, output: null, progress: 0, burnTime: 0, maxBurnTime: 0 };
                liveFurnaces.push(f);
            }
            openedFurnace = f;
            if (typeof window !== 'undefined') {
                window.openedFurnace = f;
                if (typeof window.setOpenedFurnace === 'function') window.setOpenedFurnace(f);
            }
            if (typeof UI !== 'undefined' && typeof UI.setOpenedFurnace === 'function') UI.setOpenedFurnace(f);
            if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
            else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
            return true;
        }
        if (world[gx][gy] === IDS.CHEST) {
            const chestData = getChestGroup(gx, gy);
            openedChest = { key: chestData.key, chest: chestData.chest, size: chestData.size, x: gx, y: gy };
            if (typeof window !== 'undefined') {
                window.openedChest = openedChest;
                if (typeof window.setOpenedChest === 'function') window.setOpenedChest(openedChest);
            }
            if (typeof UI !== 'undefined' && typeof UI.setOpenedChest === 'function') UI.setOpenedChest(openedChest);
            if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
            else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
            return true;
        }
        if (world[gx][gy] === IDS.JUKEBOX) {
            const liveJbs = (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : jukeboxes;
            let jb = liveJbs.find(j => j.x === gx && j.y === gy);
            if (!jb) {
                jb = { x: gx, y: gy, record: null, isPlaying: false };
                liveJbs.push(jb);
            }

            const liveInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
            const held = liveInv[selectedHotbarIndex];

            if (held && (held.id === IDS.EMPTY_VINYL || held.id === IDS.VINYL_DISC)) {
                if (!held.trackId) {
                    promptUploadMusic(gx, gy, selectedHotbarIndex);
                    return true;
                }

                // Single active Jukebox rule: eject previous jukebox's disc if active
                const currentActive = jukebox.getActiveJukebox();
                if (currentActive && (currentActive.x !== gx || currentActive.y !== gy)) {
                    const prevJb = liveJbs.find(j => j.x === currentActive.x && j.y === currentActive.y);
                    if (prevJb && prevJb.record) {
                        returnVinylToPlayer(prevJb.record, prevJb.x * TILE_SIZE + 10, prevJb.y * TILE_SIZE + 10);
                        showToast('Ejected: ' + (prevJb.record.customName || 'Vinyl Disc'));
                        prevJb.record = null;
                        prevJb.isPlaying = false;
                    }
                    jukebox.stop();
                }

                // If this jukebox already had a record, return it first!
                if (jb.record) {
                    returnVinylToPlayer(jb.record, gx * TILE_SIZE + 10, gy * TILE_SIZE + 10);
                }

                const trackName = held.customName || 'Custom Track';
                const trackId = held.trackId;

                jb.record = {
                    id: IDS.EMPTY_VINYL,
                    customName: trackName,
                    trackId: trackId
                };
                jb.isPlaying = true;

                // Decrement held vinyl
                held.count--;
                if (held.count <= 0) liveInv[selectedHotbarIndex] = null;
                if (typeof updateUI === 'function') updateUI();

                getAudioTrack(trackId).then(async (record) => {
                    if (record && record.blob) {
                        await jukebox.play(record.blob, { name: trackName, trackId }, { x: gx, y: gy }, jb.record);
                        showToast('Now Playing: ' + trackName);
                        unlockAchievement('sound_of_music');
                    } else {
                        showToast('Could not load song for this disc.');
                    }
                    if (typeof updateMusicPlayerHUD === 'function') updateMusicPlayerHUD();
                }).catch(err => {
                    console.warn('Error fetching audio track:', err);
                    showToast('Failed to load audio track.');
                });

                return true;
            } else {
                // Not holding vinyl
                if (jb.record) {
                    const ejectedRecord = jb.record;
                    jb.record = null;
                    jb.isPlaying = false;
                    if (jukebox.getActiveJukebox() && jukebox.getActiveJukebox().x === gx && jukebox.getActiveJukebox().y === gy) {
                        jukebox.stop();
                    }
                    returnVinylToPlayer(ejectedRecord, gx * TILE_SIZE + 10, gy * TILE_SIZE + 10);
                    showToast('Ejected: ' + (ejectedRecord.customName || 'Vinyl Disc'));
                    if (typeof updateMusicPlayerHUD === 'function') updateMusicPlayerHUD();
                    return true;
                } else {
                    showToast('Insert a Vinyl Disc to play music.');
                    return true;
                }
            }
        }
        return false;
    }

    export function handleMeleeAttack() {
        let pCX = player.x + player.width/2; let pCY = player.y + player.height/2;
        let wDmg = player.getWeaponDamage();
        
        for (let i = entities.length - 1; i >= 0; i--) {
            let z = entities[i];
            let zCX = z.x + z.width/2; let zCY = z.y + z.height/2;
            
            if (Math.hypot(pCX - zCX, pCY - zCY) < REACH * TILE_SIZE) {
                if (mouse.worldX >= z.x && mouse.worldX <= z.x + z.width && mouse.worldY >= z.y && mouse.worldY <= z.y + z.height) {
                    if (z instanceof Engine.AtlasExplorer || (z.constructor && z.constructor.name === 'AtlasExplorer')) {
                        return true; // Friendly NPC, cannot be harmed
                    }
                    const heldTool = inventory[selectedHotbarIndex];
                    let knockbackForce = 1.4; // Default bare hands: minimal knockback (cannot stunlock!)
                    if (heldTool && heldTool.id) {
                        const tid = heldTool.id;
                        if (tid === IDS.DIAMOND_SWORD || tid === IDS.TECTONITE_SWORD) knockbackForce = 5.6;
                        else if (tid === IDS.SHADOWFANG) knockbackForce = 5.2;
                        else if (tid === IDS.IRON_SWORD || tid === IDS.GOLD_SWORD) knockbackForce = 4.6;
                        else if (tid === IDS.WOOD_SWORD || tid === IDS.STONE_SWORD) knockbackForce = 3.6;
                        else if (isAxe(tid)) knockbackForce = 3.8;
                        else if (isPickaxe(tid)) knockbackForce = 2.2;
                        else if (isShovel(tid)) knockbackForce = 2.0;
                    }
                    z.takeDamage(wDmg, pCX < zCX ? 1 : -1, knockbackForce);
                    damageSelectedTool(1);
                    if (heldTool && heldTool.id === IDS.SHADOWFANG && player) {
                        player.shadowSwiftTimer = 210;
                        playSound('shadow_blink', { vol: 0.45 });
                        for (let sp = 0; sp < 8; sp++) {
                            spawnParticle(z.x + z.width / 2, z.y + z.height / 2, '#a855f7');
                        }
                    }
                    if (z instanceof Sheep && z.health > 0 && !z.isSheared) {
                        z.isSheared = true;
                        const isKineticShears = heldTool && heldTool.id === IDS.KINETIC_SHEARS;
                        const woolAmount = isKineticShears ? 3 : 1;
                        giveItem(IDS.WOOL, woolAmount);
                        unlockAchievement('shear_sheep');
                        if (isKineticShears) {
                            unlockAchievement('kinetic_shearing');
                        }
                        if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                            UI.trackDailyQuestProgress('shear_sheep', { count: woolAmount });
                        }
                    }
                    if (z.health <= 0) {
                        if (z instanceof Sheep) {
                            giveItem(IDS.RAW_MUTTON, Math.floor(Math.random() * 2) + 1);
                            if (!z.isSheared) giveItem(IDS.WOOL, 1);
                        } else if (z instanceof Pig) giveItem(IDS.RAW_PORKCHOP, Math.floor(Math.random() * 2) + 1);
                        else if (z instanceof Chicken) {
                            giveItem(IDS.RAW_CHICKEN, 1);
                            if (Math.random() < 0.5) giveItem(IDS.FEATHER, 1);
                            unlockAchievement('feather_gatherer');
                        }
                        else if (z instanceof Cow) {
                            giveItem(IDS.RAW_BEEF, Math.floor(Math.random() * 2) + 1);
                            let leatherCount = Math.floor(Math.random() * 3);
                            if (leatherCount > 0) giveItem(IDS.LEATHER, leatherCount);
                            unlockAchievement('moo_harvest');
                        }
                        else if (z instanceof Pigeon) {
                            // Innocent sweet bird drops nothing!
                            unlockAchievement('why_would_you_do_that');
                        }
                        else if (z instanceof Zombie) {
                            if(Math.random() < 0.5) giveItem(IDS.RAW_PORKCHOP, 1);
                            monstersKilledCount = (monstersKilledCount || 0) + 1;
                            if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                                UI.trackDailyQuestProgress('slay_monster', { mobType: 'Zombie' });
                            }
                            unlockAchievement('monster_hunter');
                            if (monstersKilledCount >= 5) unlockAchievement('sniper_duel');
                            if (monstersKilledCount >= 15) unlockAchievement('apex_predator');
                            if (monstersKilledCount >= 50) unlockAchievement('monster_slayer_50');
                            if (typeof renderPinnedAchievementHUD === 'function') renderPinnedAchievementHUD();
                        }
                        else if (z instanceof Creeper) {
                            giveItem(IDS.COAL, Math.floor(Math.random() * 2) + 1);
                            monstersKilledCount = (monstersKilledCount || 0) + 1;
                            if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                                UI.trackDailyQuestProgress('slay_monster', { mobType: 'Creeper' });
                            }
                            unlockAchievement('monster_hunter');
                            unlockAchievement('defuse_fuse');
                            if (monstersKilledCount >= 5) unlockAchievement('sniper_duel');
                            if (monstersKilledCount >= 15) unlockAchievement('apex_predator');
                            if (monstersKilledCount >= 50) unlockAchievement('monster_slayer_50');
                            if (typeof renderPinnedAchievementHUD === 'function') renderPinnedAchievementHUD();
                        }
                        else if (z instanceof Scorpion) {
                            if (Math.random() < 0.6) giveItem(IDS.BONE, 1);
                            monstersKilledCount = (monstersKilledCount || 0) + 1;
                            if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                                UI.trackDailyQuestProgress('slay_monster', { mobType: 'Scorpion' });
                            }
                            unlockAchievement('monster_hunter');
                            unlockAchievement('desert_stinger');
                            if (monstersKilledCount >= 5) unlockAchievement('sniper_duel');
                            if (monstersKilledCount >= 15) unlockAchievement('apex_predator');
                            if (monstersKilledCount >= 50) unlockAchievement('monster_slayer_50');
                            if (typeof renderPinnedAchievementHUD === 'function') renderPinnedAchievementHUD();
                        }
                        else if (z instanceof Gloomstalker) {
                            giveItem(IDS.GLOOM_SILK, 1 + Math.floor(Math.random() * 2));
                            if (Math.random() < 0.45) giveItem(IDS.SHADOW_CARAPACE, 1);
                            monstersKilledCount = (monstersKilledCount || 0) + 1;
                            if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                                UI.trackDailyQuestProgress('slay_monster', { mobType: 'Gloomstalker' });
                            }
                            unlockAchievement('monster_hunter');
                            unlockAchievement('slay_gloomstalker');
                            if (monstersKilledCount >= 5) unlockAchievement('sniper_duel');
                            if (monstersKilledCount >= 15) unlockAchievement('apex_predator');
                            if (monstersKilledCount >= 50) unlockAchievement('monster_slayer_50');
                            if (typeof renderPinnedAchievementHUD === 'function') renderPinnedAchievementHUD();
                        }
                        if (typeof window !== 'undefined') {
                            window.recordCareerStat?.('mobsDefeated', 1);
                            const mName = z.constructor?.name || 'Mob';
                            window.onCodexDiscover?.('wildlife', mName.toLowerCase());
                            window.trackBountyEvent?.('slay_monster', mName, 1);
                        }
                        entities.splice(i, 1);
                    }
                    player.exhaustion += 0.15 * getDayHungerDrainMultiplier();
                    const hotbarSlot = document.getElementById('hotbar')?.children?.[selectedHotbarIndex];
                    if (hotbarSlot) hotbarSlot.classList.add('eating-anim');
                    setTimeout(() => {
                        const s = document.getElementById('hotbar')?.children?.[selectedHotbarIndex];
                        if (s) s.classList.remove('eating-anim');
                    }, 150);
                    return true;
                }
            }
        }
        return false;
    }


    export function handleMiningLogic() {
        if (!mouse.isDownLeft || isInventoryOpen || STATE !== 'PLAYING') return;
        let gridX = Math.floor(mouse.worldX / TILE_SIZE); let gridY = Math.floor(mouse.worldY / TILE_SIZE);

        if (gridX < 0 || gridX >= WORLD_WIDTH || gridY < 0 || gridY >= WORLD_HEIGHT) return;
        let pCX = player.x + player.width / 2; let pCY = player.y + player.height / 2;
        let bCX = gridX * TILE_SIZE + TILE_SIZE / 2; let bCY = gridY * TILE_SIZE + TILE_SIZE / 2;
        
        const dist = Math.hypot(pCX - bCX, pCY - bCY) / TILE_SIZE;
        const maxReach = REACH * (typeof window !== 'undefined' && window.devCheats?.reachMultiplier ? window.devCheats.reachMultiplier : 1.0);
        if (dist > maxReach) {
            miningTarget.progress = 0;
            return;
        }

        const curBgMode = (typeof window !== 'undefined' && window.isBackgroundBuildMode !== undefined) ? window.isBackgroundBuildMode : isBackgroundBuildMode;
        if (curBgMode) {
            let bgBlockId = bgWorld[gridX]?.[gridY] || IDS.AIR;
            if (bgBlockId === IDS.AIR || bgBlockId === IDS.WATER || bgBlockId === IDS.LAVA || !Number.isInteger(bgBlockId)) { miningTarget.progress = 0; return; }

            const heldToolBg = inventory[selectedHotbarIndex];
            const curToolIdBg = heldToolBg ? heldToolBg.id : null;
            if (miningTarget.x !== gridX || miningTarget.y !== gridY || miningTarget.toolId !== curToolIdBg || miningTarget.slotIndex !== selectedHotbarIndex) {
                miningTarget.x = gridX;
                miningTarget.y = gridY;
                miningTarget.toolId = curToolIdBg;
                miningTarget.slotIndex = selectedHotbarIndex;
                miningTarget.progress = 0;
            }

            miningTarget.progress += player.getToolPower(bgBlockId);
            if (frameCount % 5 === 0) {
                const chipX = bCX + (Math.random() - 0.5) * TILE_SIZE * 0.7;
                const chipY = bCY + (Math.random() - 0.5) * TILE_SIZE * 0.7;
                spawnParticle(chipX, chipY, getBlockColor(bgBlockId));
            }

            let reqHardness = HARDNESS[bgBlockId] || 100;
            if ((typeof window !== 'undefined' && window.devCheats?.instantMine) || miningTarget.progress >= reqHardness) {
                playSound('break');
                if (typeof Gamepad !== 'undefined' && typeof Gamepad.triggerGamepadVibration === 'function') {
                    Gamepad.triggerGamepadVibration(90, 0.4, 0.6);
                }
                for (let p = 0; p < 12; p++) spawnParticle(bCX + (Math.random() - 0.5) * 12, bCY + (Math.random() - 0.5) * 12, getBlockColor(bgBlockId));

                bgWorld[gridX][gridY] = IDS.AIR;
                syncBlock(gridX, gridY, IDS.AIR, { isBackground: true });
                invalidateTerrainChunk?.(gridX, gridY);

                let dropId = bgBlockId;
                if (bgBlockId === IDS.GRASS) dropId = IDS.DIRT;
                if (bgBlockId === IDS.STONE) dropId = IDS.COBBLESTONE;
                if (bgBlockId === IDS.WOODEN_STAIRS || bgBlockId === IDS.WOODEN_STAIRS_LEFT || bgBlockId === IDS.WOODEN_STAIRS_RIGHT) dropId = IDS.WOODEN_STAIRS;
                if (bgBlockId === IDS.COBBLESTONE_STAIRS || bgBlockId === IDS.COBBLESTONE_STAIRS_LEFT || bgBlockId === IDS.COBBLESTONE_STAIRS_RIGHT) dropId = IDS.COBBLESTONE_STAIRS;
                if (!canHarvestBlock(bgBlockId) && getRequiredMiningTier(bgBlockId) > 0) dropId = null;
                if (dropId) giveItem(dropId, 1);

                player.exhaustion += 0.05 * getDayHungerDrainMultiplier();
                damageSelectedTool();
                miningTarget.progress = 0;
                if (!isMultiplayer) saveCurrentWorld();
            }
            return;
        }

        let blockId = world[gridX]?.[gridY];
        if (blockId === undefined || blockId === null || blockId === IDS.AIR || blockId === IDS.WATER || blockId === IDS.LAVA || !Number.isInteger(blockId)) {
            miningTarget.progress = 0;
            return;
        }

        const heldTool = inventory[selectedHotbarIndex];
        const isHoldingHoe = heldTool && isHoe(heldTool.id);
        if (isHoldingHoe && (blockId === IDS.DIRT || blockId === IDS.GRASS)) {
            let aboveId = gridY > 0 ? world[gridX][gridY - 1] : IDS.AIR;
            if (gridY > 0 && (aboveId === IDS.AIR || [IDS.SHORT_GRASS, IDS.TALL_GRASS, IDS.FLOWER_RED, IDS.FLOWER_YELLOW].includes(aboveId))) {
                if (aboveId !== IDS.AIR) {
                    world[gridX][gridY - 1] = IDS.AIR;
                    syncBlock(gridX, gridY - 1, IDS.AIR);
                    if (aboveId === IDS.SHORT_GRASS || aboveId === IDS.TALL_GRASS) {
                        if (Math.random() < 0.20) giveItem(IDS.SEEDS, 1);
                    } else {
                        giveItem(aboveId, 1);
                    }
                }
                world[gridX][gridY] = IDS.PLOWED_DIRT;
                syncBlock(gridX, gridY, IDS.PLOWED_DIRT);
                invalidateTerrainChunk?.(gridX, gridY);
                if (aboveId !== IDS.AIR) invalidateTerrainChunk?.(gridX, gridY - 1);
                playSound('step', { material: 'dirt' });
                for (let p = 0; p < 6; p++) spawnParticle(bCX, bCY, getBlockColor(IDS.DIRT));
                damageSelectedTool(1);
                player.exhaustion += 0.05 * getDayHungerDrainMultiplier();
                miningTarget.progress = 0;
                mouse.isDownLeft = false;
                unlockAchievement('time_to_cultivate');
                if (!isMultiplayer) saveCurrentWorld();
                return;
            }
        }

        const curToolId = heldTool ? heldTool.id : null;
        if (miningTarget.x !== gridX || miningTarget.y !== gridY || miningTarget.toolId !== curToolId || miningTarget.slotIndex !== selectedHotbarIndex) {
            miningTarget.x = gridX;
            miningTarget.y = gridY;
            miningTarget.toolId = curToolId;
            miningTarget.slotIndex = selectedHotbarIndex;
            miningTarget.progress = 0;
        }

        miningTarget.progress += player.getToolPower(blockId);
        
        if (frameCount % 5 === 0) {
            const chipX = bCX + (Math.random() - 0.5) * TILE_SIZE * 0.7;
            const chipY = bCY + (Math.random() - 0.5) * TILE_SIZE * 0.7;
            spawnParticle(chipX, chipY, getBlockColor(blockId));
        }

        let reqHardness = HARDNESS[blockId] || 100;
        if ((typeof window !== 'undefined' && window.devCheats?.instantMine) || (heldTool && heldTool.id === IDS.KINETIC_SHEARS && [IDS.LEAVES, IDS.JUNGLE_LEAVES, IDS.SAKURA_LEAVES, IDS.MANGROVE_LEAVES, IDS.VINES, IDS.SHORT_GRASS, IDS.TALL_GRASS, IDS.FERN, IDS.PETAL_CARPET, IDS.GLOW_MOSS].includes(blockId))) {
            miningTarget.progress = reqHardness;
        }
        
        if (miningTarget.progress >= reqHardness) {
            playSound('break');
            if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                UI.trackDailyQuestProgress('mine_block', { blockId });
            }
            if (typeof window !== 'undefined') {
                window.trackBountyEvent?.('mine_block', blockId, 1);
                window.recordCareerStat?.('blocksMined', 1);
                window.onCodexDiscover?.('block', blockId);
            }
            if (typeof Gamepad !== 'undefined' && typeof Gamepad.triggerGamepadVibration === 'function') {
                Gamepad.triggerGamepadVibration(90, 0.4, 0.6);
            }
            for (let p = 0; p < 12; p++) spawnParticle(bCX + (Math.random() - 0.5) * 12, bCY + (Math.random() - 0.5) * 12, getBlockColor(blockId)); 
            
            if (blockId === IDS.FURNACE) {
                const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
                let fIdx = liveFurnaces.findIndex(f => f.x === gridX && f.y === gridY);
                if (fIdx > -1) {
                    let f = liveFurnaces[fIdx];
                    if (f.input) giveItem(f.input.id, f.input.count);
                    if (f.fuel) giveItem(f.fuel.id, f.fuel.count);
                    if (f.output) giveItem(f.output.id, f.output.count);
                    const curOpened = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
                    if (curOpened === f) {
                        openedFurnace = null;
                        if (typeof window !== 'undefined') window.openedFurnace = null;
                        if (typeof UI !== 'undefined' && typeof UI.setOpenedFurnace === 'function') UI.setOpenedFurnace(null);
                        if (isInventoryOpen) toggleInventory();
                    }
                    liveFurnaces.splice(fIdx, 1);
                }
            }
            if (blockId === IDS.JUKEBOX) {
                const liveJbs = (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : jukeboxes;
                let jIdx = liveJbs.findIndex(j => j.x === gridX && j.y === gridY);
                if (jIdx > -1) {
                    let jb = liveJbs[jIdx];
                    if (jb.record) {
                        returnVinylToPlayer(jb.record, gridX * TILE_SIZE + 10, gridY * TILE_SIZE + 10);
                    }
                    if (jukebox.getActiveJukebox() && jukebox.getActiveJukebox().x === gridX && jukebox.getActiveJukebox().y === gridY) {
                        jukebox.stop();
                        if (typeof updateMusicPlayerHUD === 'function') updateMusicPlayerHUD();
                    }
                    liveJbs.splice(jIdx, 1);
                }
            }
            if (blockId === IDS.CHEST) {
                const chestData = getChestGroup(gridX, gridY);
                const chestX = Number(chestData.key.split('_')[0]);
                const brokenOffset = chestData.size === 54 && gridX !== chestX ? 27 : 0;
                const brokenItems = chestData.chest.items.slice(brokenOffset, brokenOffset + 27);
                const remainingItems = chestData.size === 54 ? chestData.chest.items.slice(brokenOffset === 0 ? 27 : 0, brokenOffset === 0 ? 54 : 27) : [];
                brokenItems.forEach(item => { if (item) giveItem(item.id, item.count); });
                chests.delete(chestData.key);
                if (remainingItems.length) {
                    const remainingX = gridX === chestX ? chestX + 1 : chestX;
                    const remainingKey = getChestKey(remainingX, gridY);
                    chests.set(remainingKey, { items: remainingItems });
                    syncChest(remainingKey);
                }
                if (openedChest?.key === chestData.key) { openedChest = null; isInventoryOpen = false; document.getElementById('inventory-container').classList.add('hidden'); }
                syncChest(chestData.key);
                if (!isMultiplayer) saveCurrentWorld();
            }

            let wasTreeTrunk = nonCollidableTreeWood.has(`${gridX}_${gridY}`);
            nonCollidableTreeWood.delete(`${gridX}_${gridY}`);
            let brokenCells = [[gridX, gridY]];
            let detachedTorchCells = [];
            if (blockId !== IDS.TORCH) {
                [[gridX - 1, gridY], [gridX + 1, gridY], [gridX, gridY - 1]].forEach(([torchX, torchY]) => {
                    if (torchX >= 0 && torchX < WORLD_WIDTH && torchY >= 0 && torchY < WORLD_HEIGHT && world[torchX][torchY] === IDS.TORCH) {
                        detachedTorchCells.push([torchX, torchY]);
                    }
                });
            }
            if (isDoorBlock(blockId)) {
                const doorBaseY = getDoorBaseY(gridY, blockId);
                brokenCells = [[gridX, doorBaseY], [gridX, doorBaseY - 1]];
            } else if (blockId === IDS.BED) {
                let bedPairStart = getBedPairStart(gridX, gridY);
                brokenCells = [[bedPairStart, gridY]];
                if (bedPairStart + 1 < WORLD_WIDTH && world[bedPairStart + 1][gridY] === IDS.BED) {
                    brokenCells.push([bedPairStart + 1, gridY]);
                }
            }
            let detachedSignCells = [];
            if (gridY > 0 && world[gridX]?.[gridY - 1] === IDS.SIGN) {
                detachedSignCells.push([gridX, gridY - 1]);
            }
            brokenCells.push(...detachedTorchCells);
            brokenCells.forEach(([brokenX, brokenY]) => {
                removeFluid(brokenX, brokenY);
                world[brokenX][brokenY] = IDS.AIR;
                if (bgWorld && bgWorld[brokenX] && bgWorld[brokenX][brokenY] !== IDS.AIR) {
                    const natBg = bgWorld[brokenX][brokenY];
                    if (natBg === IDS.SAND || natBg === IDS.DIRT || natBg === IDS.STONE || natBg === IDS.GRASS || natBg === IDS.SNOW || natBg === blockId) {
                        bgWorld[brokenX][brokenY] = IDS.AIR;
                        syncBlock(brokenX, brokenY, IDS.AIR, { isBackground: true });
                    }
                }
                wakeFluidsAround(brokenX, brokenY);
                const queuedLeaf = leafDecayQueue.get(`${brokenX}_${brokenY}`);
                if (queuedLeaf && typeof queuedLeaf === 'object' && queuedLeaf.clusterId) {
                    const c = (typeof treeDecayClusters !== 'undefined' ? treeDecayClusters : window.treeDecayClusters)?.get(queuedLeaf.clusterId);
                    if (c) {
                        c.leavesRemaining = Math.max(0, c.leavesRemaining - 1);
                        if (c.leavesRemaining <= 0) {
                            (typeof treeDecayClusters !== 'undefined' ? treeDecayClusters : window.treeDecayClusters)?.delete(queuedLeaf.clusterId);
                        }
                    }
                }
                leafDecayQueue.delete(`${brokenX}_${brokenY}`);
                saplingGrowthQueue.delete(`${brokenX}_${brokenY}`);
                cropGrowthQueue.delete(`${brokenX}_${brokenY}`);
                saplingBlockedWarnings.delete(`${brokenX}_${brokenY}`);
                dirtToGrassQueue.delete(`${brokenX}_${brokenY}`);
                const liveSigns = (typeof window !== 'undefined' && window.signs) ? window.signs : null;
                if (liveSigns && liveSigns.has(`${brokenX}_${brokenY}`)) {
                    liveSigns.delete(`${brokenX}_${brokenY}`);
                    if (typeof Network !== 'undefined' && typeof Network.syncSignDelete === 'function') {
                        Network.syncSignDelete(brokenX, brokenY);
                    } else if (typeof window !== 'undefined' && typeof window.syncSignDelete === 'function') {
                        window.syncSignDelete(brokenX, brokenY);
                    }
                }
                syncBlock(brokenX, brokenY, IDS.AIR);
                invalidateTerrainChunk?.(brokenX, brokenY);
                checkSandFallAbove(brokenX, brokenY);
                if (world[brokenX]?.[brokenY + 1] === IDS.DIRT) scheduleDirtToGrass(brokenX, brokenY + 1);
            });
            detachedSignCells.forEach(([sx, sy]) => {
                removeFluid(sx, sy);
                world[sx][sy] = IDS.AIR;
                syncBlock(sx, sy, IDS.AIR);
                invalidateTerrainChunk?.(sx, sy);
                const liveSigns = (typeof window !== 'undefined' && window.signs) ? window.signs : null;
                if (liveSigns && liveSigns.has(`${sx}_${sy}`)) {
                    liveSigns.delete(`${sx}_${sy}`);
                    if (typeof Network !== 'undefined' && typeof Network.syncSignDelete === 'function') {
                        Network.syncSignDelete(sx, sy);
                    } else if (typeof window !== 'undefined' && typeof window.syncSignDelete === 'function') {
                        window.syncSignDelete(sx, sy);
                    }
                }
                dropItemForWorld(IDS.SIGN, sx * TILE_SIZE + TILE_SIZE / 2, sy * TILE_SIZE + TILE_SIZE / 2, 1);
            });
            if (blockId === IDS.SNOW) scheduleSnowRegrowth(gridX, gridY);
            notifyBlockedSaplings();
            miningTarget.progress = 0;
            const isWoodBreak = (wasTreeTrunk || blockId === IDS.WOOD || blockId === IDS.JUNGLE_WOOD || blockId === IDS.SAKURA_LOG || blockId === IDS.MANGROVE_LOG);
            if (isWoodBreak && (!isMultiplayer || isMultiplayerAuthority())) {
                let hasTrunkRemaining = false;
                for (let ty = Math.max(0, gridY - 10); ty <= Math.min(WORLD_HEIGHT - 1, gridY + 10); ty++) {
                    const nb = world[gridX]?.[ty];
                    if (nb === IDS.WOOD || nb === IDS.JUNGLE_WOOD || nb === IDS.SAKURA_LOG || nb === IDS.MANGROVE_LOG) {
                        hasTrunkRemaining = true;
                        break;
                    }
                }
                const hasSetTrunk = [...nonCollidableTreeWood].some(cell => cell.startsWith(`${gridX}_`));
                if (!hasTrunkRemaining && !hasSetTrunk) {
                    scheduleTreeLeafDecay(gridX, gridY);
                }
            }
            player.exhaustion += 0.05 * getDayHungerDrainMultiplier();
            let surfY = getWorldSurfaceY(gridX);
            if (gridY > surfY + 20 && (blockId === IDS.STONE || blockId === IDS.COBBLESTONE || blockId === IDS.COAL_ORE || blockId === IDS.IRON_ORE || blockId === IDS.GOLD_ORE || blockId === IDS.DIAMOND_ORE)) {
                deepBlocksMinedCount = (deepBlocksMinedCount || 0) + 1;
                if (deepBlocksMinedCount >= 50) unlockAchievement('subterranean_miner');
            }
            let dropId = blockId;
            if (blockId === IDS.GRASS || blockId === IDS.PLOWED_DIRT) dropId = IDS.DIRT;
            if (blockId === IDS.WHEAT_STAGE_1 || blockId === IDS.WHEAT_STAGE_2) dropId = IDS.SEEDS;
            if (blockId === IDS.WHEAT_STAGE_3) {
                dropId = IDS.WHEAT;
                unlockAchievement('bumper_crop');
            }
            if (blockId === IDS.WHEAT_STAGE_4) {
                dropId = IDS.WHEAT;
                giveItem(IDS.SEEDS, 2);
                unlockAchievement('bumper_crop');
            }
            if (isDoorBlock(blockId)) {
                dropId = isJungleDoorBlock(blockId) ? IDS.JUNGLE_DOOR : IDS.DOOR;
            }
            if (blockId === IDS.STONE) dropId = IDS.COBBLESTONE;
            if (blockId === IDS.SNOW) {
                const heldItem = inventory[selectedHotbarIndex];
                const isShovelItem = heldItem && isShovel(heldItem.id);
                if (isShovelItem) giveItem(IDS.SNOWBALL, 4);
                dropId = null;
            }
            if (blockId === IDS.COAL_ORE) dropId = IDS.COAL;
            if (blockId === IDS.IRON_ORE) dropId = IDS.IRON_ORE;
            if (blockId === IDS.DIAMOND_ORE) dropId = IDS.DIAMOND;
            if (blockId === IDS.OBSIDIAN) dropId = IDS.OBSIDIAN;
            if (blockId === IDS.LADDER) dropId = IDS.LADDER;
            if (blockId === IDS.VINES) dropId = IDS.VINES;
            if (blockId === IDS.BAMBOO) dropId = IDS.BAMBOO;
            if (blockId === IDS.FERN) {
                dropId = Math.random() < 0.20 ? IDS.SEEDS : null;
            }
            if (blockId === IDS.MELON_STEM) dropId = IDS.MELON_SEEDS;
            if (blockId === IDS.MELON) {
                dropId = null;
                const slices = Math.floor(Math.random() * 5) + 3; // 3 to 7 slices
                giveItem(IDS.MELON_SLICE, slices);
            }
            if (blockId === IDS.JUNGLE_WOOD) dropId = IDS.JUNGLE_WOOD;
            if (blockId === IDS.JUNGLE_PLANKS) dropId = IDS.JUNGLE_PLANKS;
            if (blockId === IDS.WOODEN_STAIRS || blockId === IDS.WOODEN_STAIRS_LEFT || blockId === IDS.WOODEN_STAIRS_RIGHT) dropId = IDS.WOODEN_STAIRS;
            if (blockId === IDS.COBBLESTONE_STAIRS || blockId === IDS.COBBLESTONE_STAIRS_LEFT || blockId === IDS.COBBLESTONE_STAIRS_RIGHT) dropId = IDS.COBBLESTONE_STAIRS;
            if (blockId === IDS.SHORT_GRASS || blockId === IDS.TALL_GRASS) {
                if (Math.random() < 0.20) dropId = IDS.SEEDS;
                else dropId = null;
            }
            if (blockId === IDS.FLOWER_RED) dropId = IDS.FLOWER_RED;
            if (blockId === IDS.FLOWER_YELLOW) dropId = IDS.FLOWER_YELLOW;
            if (blockId === IDS.LEAVES) {
                const leafDropRoll = Math.random();
                if (leafDropRoll < 0.08) dropId = IDS.APPLE;
                else if (leafDropRoll < 0.25) dropId = IDS.STICK;
                else dropId = null;
            }
            if (blockId === IDS.JUNGLE_LEAVES) {
                const leafDropRoll = Math.random();
                if (leafDropRoll < 0.15) dropId = IDS.MELON_SEEDS;
                else if (leafDropRoll < 0.35) dropId = IDS.STICK;
                else dropId = null;
            }
            if (blockId === IDS.SAKURA_LEAVES) {
                const leafDropRoll = Math.random();
                if (leafDropRoll < 0.12) dropId = IDS.SAKURA_SAPLING;
                else if (leafDropRoll < 0.28) dropId = IDS.STICK;
                else dropId = null;
            }
            if (blockId === IDS.MANGROVE_LEAVES) {
                const leafDropRoll = Math.random();
                if (leafDropRoll < 0.14) dropId = IDS.MANGROVE_SAPLING;
                else if (leafDropRoll < 0.30) dropId = IDS.STICK;
                else dropId = null;
            }
            if (blockId === IDS.JUNGLE_SAPLING) dropId = IDS.JUNGLE_SAPLING;
            if (blockId === IDS.SULFUR_ORE) dropId = IDS.SULFUR;
            if (blockId === IDS.EMERALD_ORE) {
                if (!canHarvestBlock(blockId) && getRequiredMiningTier(blockId) > 0) {
                    dropId = null;
                } else {
                    const profile = (typeof UI !== 'undefined' && UI.currentUserProfile) || (typeof window !== 'undefined' && window.currentUserProfile);
                    const isGuest = !profile || profile.isGuest;
                    if (isGuest) {
                        dropId = IDS.EMERALD_ORE;
                        showToast('Login to earn Emerald currency from mining!');
                    } else {
                        const minedToday = (typeof UI !== 'undefined' && typeof UI.getDailyMinedEmeralds === 'function') ? UI.getDailyMinedEmeralds() : 0;
                        const maxMined = (typeof UI !== 'undefined' && UI.MAX_DAILY_EMERALD_MINES) ? UI.MAX_DAILY_EMERALD_MINES : 40;
                        if (minedToday < maxMined) {
                            if (typeof UI !== 'undefined') {
                                if (typeof UI.recordDailyMinedEmerald === 'function') UI.recordDailyMinedEmerald();
                                if (typeof UI.addPlayerEmeralds === 'function') UI.addPlayerEmeralds(1);
                                if (typeof UI.unlockAchievement === 'function') UI.unlockAchievement('gem_prospector');
                            }
                            dropId = null;
                            showToast('+1 Emerald! (' + (minedToday + 1) + '/' + maxMined + ' today)');
                        } else {
                            dropId = IDS.EMERALD_ORE;
                            showToast('Daily mining limit reached (' + maxMined + '/' + maxMined + '). Dropping block instead.');
                        }
                    }
                }
            }
            if (blockId === IDS.VOID_BERRY_BUSH) {
                dropId = null;
                const berries = Math.floor(Math.random() * 2) + 2; // 2 to 3
                giveItem(IDS.VOID_BERRY, berries);
            }
            if (blockId === IDS.SUNBURST_MELON) {
                dropId = null;
                const slices = Math.floor(Math.random() * 5) + 3; // 3 to 7
                giveItem(IDS.SUNBURST_MELON_SLICE, slices);
                unlockAchievement('solar_harvest');
            }
            if (blockId === IDS.TECTONIC_FORGE) dropId = IDS.TECTONIC_FORGE;
            if (blockId === IDS.PRISM_GLASS) dropId = IDS.PRISM_GLASS;
            if (blockId === IDS.VOID_STONE_BRICK) dropId = IDS.VOID_STONE_BRICK;
            const heldItemForDrop = inventory[selectedHotbarIndex];
            if (heldItemForDrop && (heldItemForDrop.id === IDS.SHEARS || heldItemForDrop.id === IDS.KINETIC_SHEARS)) {
                if ([IDS.LEAVES, IDS.JUNGLE_LEAVES, IDS.SAKURA_LEAVES, IDS.MANGROVE_LEAVES, IDS.VINES, IDS.SHORT_GRASS, IDS.TALL_GRASS, IDS.FERN, IDS.PETAL_CARPET, IDS.LILY_PAD, IDS.CATTAIL, IDS.GLOW_MOSS].includes(blockId)) {
                    dropId = blockId;
                }
            }
            // Strict tool tier harvest enforcement: If the block requires a tool tier and the player lacks it, DROP NOTHING!
            if (!canHarvestBlock(blockId) && getRequiredMiningTier(blockId) > 0) {
                dropId = null;
            }
            if (dropId) giveItem(dropId, blockId === IDS.SULFUR_ORE ? (Math.random() < 0.4 ? 2 : 1) : 1);
            if (typeof tryVeinMine === 'function') {
                const veinCleared = tryVeinMine(gridX, gridY, blockId);
                if (veinCleared > 0) {
                    if (typeof window !== 'undefined') window.recordCareerStat?.('blocksMined', veinCleared);
                    for (let cx = -3; cx <= 3; cx++) {
                        for (let cy = -3; cy <= 3; cy++) {
                            invalidateTerrainChunk?.(gridX + cx * 4, gridY + cy * 4);
                        }
                    }
                }
            }
            detachedTorchCells.forEach(() => giveItem(IDS.TORCH, 1));
            // Check if flower/grass/sapling/crop above was detached
            const isDetachablePlant = id => [
                IDS.SHORT_GRASS, IDS.TALL_GRASS, IDS.FLOWER_RED, IDS.FLOWER_YELLOW,
                IDS.SAPLING, IDS.JUNGLE_SAPLING, IDS.SAKURA_SAPLING, IDS.MANGROVE_SAPLING,
                IDS.FERN, IDS.MELON_STEM, IDS.PETAL_CARPET, IDS.CATTAIL,
                IDS.WHEAT_STAGE_1, IDS.WHEAT_STAGE_2, IDS.WHEAT_STAGE_3, IDS.WHEAT_STAGE_4
            ].includes(id);
            if (gridY > 0 && isDetachablePlant(world[gridX]?.[gridY - 1])) {
                let aboveId = world[gridX][gridY - 1];
                world[gridX][gridY - 1] = IDS.AIR;
                syncBlock(gridX, gridY - 1, IDS.AIR);
                invalidateTerrainChunk?.(gridX, gridY - 1);
                if (aboveId === IDS.SHORT_GRASS || aboveId === IDS.TALL_GRASS) {
                    if (Math.random() < 0.20) giveItem(IDS.SEEDS, 1);
                } else if (aboveId === IDS.FLOWER_RED || aboveId === IDS.FLOWER_YELLOW || aboveId === IDS.SAPLING || aboveId === IDS.JUNGLE_SAPLING || aboveId === IDS.SAKURA_SAPLING || aboveId === IDS.MANGROVE_SAPLING || aboveId === IDS.PETAL_CARPET || aboveId === IDS.CATTAIL) {
                    giveItem(aboveId, 1);
                } else if (aboveId === IDS.FERN) {
                    if (Math.random() < 0.20) giveItem(IDS.SEEDS, 1);
                } else if (aboveId === IDS.MELON_STEM) {
                    giveItem(IDS.MELON_SEEDS, 1);
                } else if (aboveId === IDS.WHEAT_STAGE_1 || aboveId === IDS.WHEAT_STAGE_2) {
                    giveItem(IDS.SEEDS, 1);
                } else if (aboveId === IDS.WHEAT_STAGE_3) {
                    giveItem(IDS.WHEAT, 1);
                } else if (aboveId === IDS.WHEAT_STAGE_4) {
                    giveItem(IDS.WHEAT, 1);
                    giveItem(IDS.SEEDS, 2);
                }
                if (aboveId === IDS.SAPLING || aboveId === IDS.JUNGLE_SAPLING) {
                    saplingGrowthQueue.delete(`${gridX}_${gridY - 1}`);
                    saplingBlockedWarnings.delete(`${gridX}_${gridY - 1}`);
                }
                if (aboveId === IDS.WHEAT_STAGE_1 || aboveId === IDS.WHEAT_STAGE_2 || aboveId === IDS.WHEAT_STAGE_3 || aboveId === IDS.WHEAT_STAGE_4 || aboveId === IDS.MELON_STEM) {
                    cropGrowthQueue.delete(`${gridX}_${gridY - 1}`);
                }
                checkSandFallAbove(gridX, gridY - 1);
            }
            damageSelectedTool();
        }
    }

    export function intersectsEntity(gx, gy) {
        let bx = gx * TILE_SIZE, by = gy * TILE_SIZE, bw = TILE_SIZE, bh = TILE_SIZE;
        let check = (e) => !(bx >= e.x + e.width || bx + bw <= e.x || by >= e.y + e.height || by + bh <= e.y);
        if (check(player)) return true;
        for (let z of entities) if (check(z)) return true;
        for (let fb of fallingBlocks) {
            if (fb.alive && check({ x: fb.x, y: fb.y, width: TILE_SIZE, height: TILE_SIZE })) return true;
        }
        return false;
    }

    export let continuousPlaceCooldown = 0;
    export let lastPlacedCell = { x: -1, y: -1 };

    export function handleContinuousPlacingLogic() {
        const isSignOpen = (typeof UI !== 'undefined' && UI.isSignEditorOpen) || (typeof window !== 'undefined' && window.isSignEditorOpen);
        if (!mouse.isDownRight || isInventoryOpen || STATE !== 'PLAYING' || isSignOpen) {
            continuousPlaceCooldown = 0;
            lastPlacedCell.x = -1;
            lastPlacedCell.y = -1;
            return;
        }

        let sel = inventory[selectedHotbarIndex];
        if (sel && isFoodItem(sel.id)) {
            return;
        }
        // Snowballs are thrown once per click — block continuous fire
        if (sel && sel.id === IDS.SNOWBALL) return;

        if (continuousPlaceCooldown > 0) {
            continuousPlaceCooldown--;
        }

        let gx = Math.floor(mouse.worldX / TILE_SIZE);
        let gy = Math.floor(mouse.worldY / TILE_SIZE);

        if ((gx !== lastPlacedCell.x || gy !== lastPlacedCell.y) && continuousPlaceCooldown === 0) {
            if (!handleEntityInteraction() && !handleBlockInteraction()) {
                const placed = handleRightClickPlace();
                if (placed) {
                    playSound('place');
                    lastPlacedCell.x = gx;
                    lastPlacedCell.y = gy;
                    continuousPlaceCooldown = 4;
                    attackAnimationTimer = 8;
                }
            } else {
                lastPlacedCell.x = gx;
                lastPlacedCell.y = gy;
                continuousPlaceCooldown = 12;
            }
        }
    }

    export function handleRightClickPlace() {
        if (isInventoryOpen || STATE !== 'PLAYING') return false;

        let selectedIndex = selectedHotbarIndex;
        let sel = inventory[selectedIndex];

        // --- Drink Field Brews / Potions & Activate Gadgets BEFORE grid placement ---
        if (sel && sel.count > 0 && isPotion(sel.id)) {
            return applyPotionBuff(sel.id, selectedIndex);
        }
        if (sel && sel.count > 0 && isGadget(sel.id)) {
            if (sel.id === IDS.GRAPPLING_HOOK) return fireGrapplingHook(mouse.worldX, mouse.worldY);
            if (sel.id === IDS.GLIDER_WING) return useActiveGadget();
            if (sel.id === IDS.TECTONIC_PICK_CHARGE) return triggerTectonicPickCharge(selectedIndex);
        }

        if (sel && isFoodItem(sel.id)) return false;

        // --- Snowball throw: runs BEFORE any grid/reach checks so aim can point anywhere ---
        const offhandTorch = (!isBackgroundBuildMode && inventory[27] && inventory[27].id === IDS.TORCH) ? inventory[27] : null;
        const isUnplaceableItem = id => isTool(id) || isFoodItem(id) || isPotion(id) || isGadget(id) ||
            id === IDS.COAL || id === IDS.STICK || id === IDS.GOLD_INGOT || id === IDS.IRON_ORE || id === IDS.DIAMOND_ORE ||
            id === IDS.IRON_INGOT || id === IDS.DIAMOND || id === IDS.FEATHER || id === IDS.SNOWBALL || id === IDS.WHEAT ||
            id === IDS.EMPTY_VINYL || id === IDS.SULFUR || id === IDS.SLIMEBALL || id === IDS.TECTONITE_CRYSTAL ||
            id === IDS.TECTONITE_SHARD || id === IDS.EMERALD;
        if (!sel && offhandTorch) { selectedIndex = 27; sel = offhandTorch; }

        if (sel && sel.id === IDS.SNOWBALL && sel.count > 0) {
            const px = player.x + player.width / 2;
            const py = player.y + player.height / 2;
            const dx = mouse.worldX - px;
            const dy = mouse.worldY - py;
            const dist = Math.hypot(dx, dy);
            if (dist < 1) return false;
            const speed = 14;
            const dirX = dx / dist;
            const dirY = dy / dist;
            const vx = dirX * speed;
            const vy = dirY * speed;
            const spawnX = px + dirX * 14;
            const spawnY = py + dirY * 14;
            const projId = `sb_${window.user?.uid || 'local'}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`;
            activeProjectiles.push(new SnowballProjectile(spawnX, spawnY, vx, vy, window.user?.uid || 'local', projId));
            player.facingRight = dx >= 0;
            attackAnimationTimer = 8;
            playSound('snowball_throw');
            unlockAchievement('snowball_fight');
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            // Sync throw to multiplayer peers via WebRTC
            if (isMultiplayer) {
                broadcastDataPacket({
                    type: 'snowball',
                    id: projId,
                    x: spawnX,
                    y: spawnY,
                    vx: vx,
                    vy: vy,
                    uid: window.user?.uid || 'local'
                });
            }
            updateUI();
            return true;
        }
        // --- End snowball throw ---

        // Re-resolve selectedIndex/sel for normal block placement
        selectedIndex = selectedHotbarIndex;
        sel = inventory[selectedIndex];
        if (sel && isFoodItem(sel.id)) return false;
        // Hoe Tilling on Right-Click (Standard Minecraft Mechanic)
        const isHoldingHoe = sel && [IDS.WOOD_HOE, IDS.STONE_HOE, IDS.IRON_HOE, IDS.GOLD_HOE, IDS.DIAMOND_HOE].includes(sel.id);
        if (isHoldingHoe) {
            let gx = Math.floor(mouse.worldX / TILE_SIZE); let gy = Math.floor(mouse.worldY / TILE_SIZE);
            if (gx >= 0 && gx < WORLD_WIDTH && gy >= 0 && gy < WORLD_HEIGHT) {
                let pCX = player.x + player.width / 2; let pCY = player.y + player.height / 2;
                let bCX = gx * TILE_SIZE + TILE_SIZE / 2; let bCY = gy * TILE_SIZE + TILE_SIZE / 2;
                if (Math.hypot(pCX - bCX, pCY - bCY) / TILE_SIZE <= REACH) {
                    const liveWorld = (typeof window !== 'undefined' && window.world) ? window.world : world;
                    const blockId = liveWorld[gx][gy];
                    if (blockId === IDS.DIRT || blockId === IDS.GRASS) {
                        let aboveId = gy > 0 ? liveWorld[gx][gy - 1] : IDS.AIR;
                        if (gy > 0 && (aboveId === IDS.AIR || [IDS.SHORT_GRASS, IDS.TALL_GRASS, IDS.FLOWER_RED, IDS.FLOWER_YELLOW].includes(aboveId))) {
                            if (aboveId !== IDS.AIR) {
                                liveWorld[gx][gy - 1] = IDS.AIR;
                                syncBlock(gx, gy - 1, IDS.AIR);
                                if (aboveId === IDS.SHORT_GRASS || aboveId === IDS.TALL_GRASS) {
                                    if (Math.random() < 0.20) dropItemForWorld(IDS.SEEDS, gx * TILE_SIZE + TILE_SIZE / 2, (gy - 1) * TILE_SIZE + TILE_SIZE / 2, 1);
                                } else {
                                    dropItemForWorld(aboveId, gx * TILE_SIZE + TILE_SIZE / 2, (gy - 1) * TILE_SIZE + TILE_SIZE / 2, 1);
                                }
                            }
                            liveWorld[gx][gy] = IDS.PLOWED_DIRT;
                            syncBlock(gx, gy, IDS.PLOWED_DIRT);
                            invalidateTerrainChunk?.(gx, gy);
                            if (aboveId !== IDS.AIR) invalidateTerrainChunk?.(gx, gy - 1);
                            playSound('step', { material: 'dirt' });
                            for (let p = 0; p < 6; p++) spawnParticle(bCX, bCY, getBlockColor(IDS.DIRT));
                            damageSelectedTool(1);
                            player.exhaustion += 0.05 * getDayHungerDrainMultiplier();
                            unlockAchievement('time_to_cultivate');
                            if (!isMultiplayer) saveCurrentWorld();
                            updateUI();
                            return true;
                        }
                    }
                }
            }
            return false;
        }

        const hotbarItemCanPlace = sel && !isUnplaceableItem(sel.id);
        if (!hotbarItemCanPlace && offhandTorch) { selectedIndex = 27; sel = offhandTorch; }
        if (!sel || sel.count <= 0 || isUnplaceableItem(sel.id)) return false;

        let gx = Math.floor(mouse.worldX / TILE_SIZE); let gy = Math.floor(mouse.worldY / TILE_SIZE);
        if (gx < 0 || gx >= WORLD_WIDTH || gy < 0 || gy >= WORLD_HEIGHT) return false;
        let pCX = player.x + player.width / 2; let pCY = player.y + player.height / 2;
        let bCX = gx * TILE_SIZE + TILE_SIZE / 2; let bCY = gy * TILE_SIZE + TILE_SIZE / 2;
        const maxPlaceReach = REACH * (typeof window !== 'undefined' && window.devCheats?.reachMultiplier ? window.devCheats.reachMultiplier : 1.0);
        if (Math.hypot(pCX - bCX, pCY - bCY) / TILE_SIZE > maxPlaceReach) return false;

        const curBgMode = (typeof window !== 'undefined' && window.isBackgroundBuildMode !== undefined) ? window.isBackgroundBuildMode : isBackgroundBuildMode;
        if (curBgMode) {
            if (!isBackgroundBuildingBlock(sel.id)) {
                showToast('Only building blocks can be placed in the background!');
                return false;
            }
            if (!bgWorld || !bgWorld[gx] || bgWorld[gx][gy] !== IDS.AIR) return false;

            let placedBlockId = sel.id;
            if (sel.id === IDS.WOODEN_STAIRS || sel.id === IDS.WOODEN_STAIRS_RIGHT) {
                placedBlockId = player.facingRight ? IDS.WOODEN_STAIRS_RIGHT : IDS.WOODEN_STAIRS_LEFT;
            } else if (sel.id === IDS.COBBLESTONE_STAIRS || sel.id === IDS.COBBLESTONE_STAIRS_RIGHT) {
                placedBlockId = player.facingRight ? IDS.COBBLESTONE_STAIRS_RIGHT : IDS.COBBLESTONE_STAIRS_LEFT;
            }

            bgWorld[gx][gy] = placedBlockId;
            syncBlock(gx, gy, placedBlockId, { isBackground: true });
            invalidateTerrainChunk?.(gx, gy);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            if (!isMultiplayer) saveCurrentWorld();
            return true;
        }

        if (sel.id === IDS.TORCH) {
            let canPlace = false;
            if ((gy < WORLD_HEIGHT-1 && world[gx][gy+1] !== IDS.AIR && world[gx][gy+1] !== IDS.TORCH) || 
                (gx > 0 && world[gx-1][gy] !== IDS.AIR && world[gx-1][gy] !== IDS.TORCH) || 
                (gx < WORLD_WIDTH-1 && world[gx+1][gy] !== IDS.AIR && world[gx+1][gy] !== IDS.TORCH)) {
                canPlace = true;
            }
            if (!canPlace) return false; 
        }

        const isFragilePlantBlock = id => [
            IDS.SHORT_GRASS, IDS.TALL_GRASS, IDS.FLOWER_RED, IDS.FLOWER_YELLOW,
            IDS.SAPLING, IDS.JUNGLE_SAPLING, IDS.SAKURA_SAPLING, IDS.MANGROVE_SAPLING,
            IDS.FERN, IDS.MELON_STEM, IDS.PETAL_CARPET, IDS.CATTAIL,
            IDS.WHEAT_STAGE_1, IDS.WHEAT_STAGE_2, IDS.WHEAT_STAGE_3, IDS.WHEAT_STAGE_4, IDS.TORCH
        ].includes(id);

        // --- EMPTY BUCKET: SCOOP FLUID SOURCE ---
        if (sel.id === IDS.BUCKET && (!isMultiplayer || isMultiplayerAuthority())) {
            let scoopGx = gx;
            let scoopGy = gy;
            let scoopFluid = getFluid(gx, gy);

            // If clicked block is solid, search neighboring adjacent faces for fluid source
            if ((!scoopFluid || (!scoopFluid.source && scoopFluid.level !== 0)) && isSolidWorldBlock(gx, gy, world[gx]?.[gy])) {
                const neighbors = [
                    { x: gx, y: gy - 1 },
                    { x: gx - 1, y: gy },
                    { x: gx + 1, y: gy },
                    { x: gx, y: gy + 1 }
                ];
                for (const n of neighbors) {
                    if (n.x >= 0 && n.x < WORLD_WIDTH && n.y >= 0 && n.y < WORLD_HEIGHT) {
                        const nf = getFluid(n.x, n.y);
                        if (nf && (nf.source || nf.level === 0)) {
                            scoopGx = n.x;
                            scoopGy = n.y;
                            scoopFluid = nf;
                            break;
                        }
                    }
                }
            }

            if (scoopFluid && (scoopFluid.source || scoopFluid.level === 0)) {
                removeFluid(scoopGx, scoopGy);
                const filledBucketId = scoopFluid.type === IDS.WATER ? IDS.WATER_BUCKET : IDS.LAVA_BUCKET;
                playSound('bucket_fill');
                unlockAchievement('bucket_brigade');
                if (sel.count === 1) sel.id = filledBucketId;
                else {
                    sel.count--;
                    if (!giveItem(filledBucketId, 1)) {
                        sel.count++;
                        setFluid(scoopGx, scoopGy, scoopFluid);
                        return false;
                    }
                }
                wakeFluidsAround(scoopGx, scoopGy);
                if (isMultiplayer && isMultiplayerAuthority()) syncFluidState();
                updateUI();
                if (!isMultiplayer && typeof saveCurrentWorld === 'function') saveCurrentWorld();
                return true;
            }
        }

        // --- WATER / LAVA BUCKET: PLACE FLUID SOURCE ---
        if ((sel.id === IDS.WATER_BUCKET || sel.id === IDS.LAVA_BUCKET) && (!isMultiplayer || isMultiplayerAuthority())) {
            let placeGx = gx;
            let placeGy = gy;

            // If clicked block is solid, place against the adjacent open face closest to the cursor
            if (isSolidWorldBlock(gx, gy, world[gx]?.[gy])) {
                const candidates = [];
                const checkFace = (fx, fy, dist) => {
                    if (fx >= 0 && fx < WORLD_WIDTH && fy >= 0 && fy < WORLD_HEIGHT) {
                        if (world[fx][fy] === IDS.AIR || isFragilePlantBlock(world[fx][fy])) {
                            candidates.push({ x: fx, y: fy, dist });
                        }
                    }
                };
                checkFace(gx, gy - 1, Math.abs(mouse.worldY - gy * TILE_SIZE));
                checkFace(gx - 1, gy, Math.abs(mouse.worldX - gx * TILE_SIZE));
                checkFace(gx + 1, gy, Math.abs(mouse.worldX - (gx + 1) * TILE_SIZE));
                checkFace(gx, gy + 1, Math.abs(mouse.worldY - (gy + 1) * TILE_SIZE));

                if (candidates.length > 0) {
                    candidates.sort((a, b) => a.dist - b.dist);
                    placeGx = candidates[0].x;
                    placeGy = candidates[0].y;
                } else {
                    return false;
                }
            }

            const pDist = Math.hypot(pCX - (placeGx * TILE_SIZE + TILE_SIZE / 2), pCY - (placeGy * TILE_SIZE + TILE_SIZE / 2)) / TILE_SIZE;
            if (pDist <= maxPlaceReach && !intersectsEntity(placeGx, placeGy)) {
                const existingFluid = getFluid(placeGx, placeGy);
                const isWaterPlacing = (sel.id === IDS.WATER_BUCKET);
                let reactionHandled = false;

                // Handle direct Water + Lava bucket reactions
                if (isWaterPlacing && existingFluid && existingFluid.type === IDS.LAVA) {
                    const resultBlock = (existingFluid.source || existingFluid.level === 0) ? IDS.OBSIDIAN : IDS.COBBLESTONE;
                    removeFluid(placeGx, placeGy);
                    world[placeGx][placeGy] = resultBlock;
                    invalidateTerrainChunk?.(placeGx, placeGy);
                    syncBlock(placeGx, placeGy, resultBlock);
                    triggerSteamEffect(placeGx, placeGy);
                    playSound('fizz');
                    reactionHandled = true;
                } else if (!isWaterPlacing && existingFluid && existingFluid.type === IDS.WATER) {
                    removeFluid(placeGx, placeGy);
                    world[placeGx][placeGy] = IDS.STONE;
                    invalidateTerrainChunk?.(placeGx, placeGy);
                    syncBlock(placeGx, placeGy, IDS.STONE);
                    triggerSteamEffect(placeGx, placeGy);
                    playSound('fizz');
                    reactionHandled = true;
                }

                if (!reactionHandled) {
                    const placed = setFluid(placeGx, placeGy, {
                        type: isWaterPlacing ? IDS.WATER : IDS.LAVA,
                        level: 0,
                        source: true,
                        falling: false
                    });
                    if (!placed) return false;
                    playSound('bucket_empty');
                }

                if (sel.count === 1) sel.id = IDS.BUCKET;
                else {
                    sel.count--;
                    if (!giveItem(IDS.BUCKET, 1)) {
                        sel.count++;
                        if (!reactionHandled) removeFluid(placeGx, placeGy);
                        return false;
                    }
                }
                wakeFluidsAround(placeGx, placeGy);
                if (isMultiplayer && isMultiplayerAuthority()) syncFluidState();
                updateUI();
                if (!isMultiplayer && typeof saveCurrentWorld === 'function') saveCurrentWorld();
                return true;
            }
        }

        const targetFluid = getFluid(gx, gy);

        if (targetFluid && !HARDNESS[sel.id]) return false;

        if (sel.id === IDS.DOOR || sel.id === IDS.JUNGLE_DOOR) {
            if (gy < 1 || gy >= WORLD_HEIGHT - 1 || !isSolidWorldBlock(gx, gy + 1, world[gx][gy + 1]) || world[gx][gy] !== IDS.AIR || world[gx][gy - 1] !== IDS.AIR || intersectsEntity(gx, gy) || intersectsEntity(gx, gy - 1)) return false;
            const bottomId = (sel.id === IDS.JUNGLE_DOOR) ? IDS.JUNGLE_DOOR : IDS.DOOR;
            const topId = (sel.id === IDS.JUNGLE_DOOR) ? IDS.JUNGLE_DOOR_TOP : IDS.DOOR_TOP;
            world[gx][gy] = bottomId;
            world[gx][gy - 1] = topId;
            invalidateTerrainChunk?.(gx, gy);
            invalidateTerrainChunk?.(gx, gy - 1);
            syncBlock(gx, gy, bottomId);
            syncBlock(gx, gy - 1, topId);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            playSound('door');
            unlockAchievement('knock_knock');
            updateUI();
            return true;
        }

        if (sel.id === IDS.CHEST) {
            if (world[gx][gy] !== IDS.AIR || !isSolidWorldBlock(gx, gy + 1, world[gx][gy + 1]) || intersectsEntity(gx, gy)) return false;
            world[gx][gy] = IDS.CHEST;
            invalidateTerrainChunk?.(gx, gy);
            syncBlock(gx, gy, IDS.CHEST);
            syncChest(getChestGroup(gx, gy).key);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            if (!isMultiplayer) saveCurrentWorld();
            updateUI();
            return true;
        }

        if (sel.id === IDS.SIGN) {
            if (gy >= WORLD_HEIGHT - 1 || !isSolidWorldBlock(gx, gy + 1, world[gx]?.[gy + 1]) || (world[gx][gy] !== IDS.AIR && world[gx][gy] !== IDS.SHORT_GRASS && world[gx][gy] !== IDS.TALL_GRASS)) return false;
            if (world[gx][gy] === IDS.SHORT_GRASS || world[gx][gy] === IDS.TALL_GRASS) {
                if (Math.random() < 0.20) dropItemForWorld(IDS.SEEDS, gx * TILE_SIZE + TILE_SIZE / 2, gy * TILE_SIZE + TILE_SIZE / 2, 1);
            }
            removeFluid(gx, gy);
            world[gx][gy] = IDS.SIGN;
            invalidateTerrainChunk?.(gx, gy);
            wakeFluidsAround(gx, gy);
            syncBlock(gx, gy, IDS.SIGN);
            const liveSigns = (typeof window !== 'undefined' && window.signs) ? window.signs : null;
            if (liveSigns) {
                liveSigns.set(`${gx}_${gy}`, { text: '', lines: ['', '', '', ''] });
            }
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            playSound('step', { material: 'wood' });
            unlockAchievement('notice_board');
            updateUI();
            if (typeof UI !== 'undefined' && typeof UI.openSignEditor === 'function') {
                UI.openSignEditor(gx, gy, true);
            } else if (typeof window !== 'undefined' && typeof window.openSignEditor === 'function') {
                window.openSignEditor(gx, gy, true);
            }
            if (!isMultiplayer && typeof saveCurrentWorld === 'function') saveCurrentWorld();
            return true;
        }

        if (sel.id === IDS.SAPLING || sel.id === IDS.JUNGLE_SAPLING || sel.id === IDS.SAKURA_SAPLING || sel.id === IDS.MANGROVE_SAPLING) {
            const validSoil = [IDS.DIRT, IDS.GRASS, IDS.PLOWED_DIRT, IDS.MUD, IDS.MYCELIUM];
            if (gy >= WORLD_HEIGHT - 1 || world[gx][gy] !== IDS.AIR || !validSoil.includes(world[gx][gy + 1]) || intersectsEntity(gx, gy)) return false;
            const growthAt = dayCount + timeOfDay + SAPLING_GROWTH_DAYS;
            world[gx][gy] = sel.id;
            const hasClearGrowthSpace = canSaplingGrowAt(gx, gy);
            saplingGrowthQueue.set(`${gx}_${gy}`, growthAt);
            if (typeof window !== 'undefined') window.saplingGrowthQueue = saplingGrowthQueue;
            syncBlock(gx, gy, sel.id, { growthAt });
            invalidateTerrainChunk?.(gx, gy);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            if (hasClearGrowthSpace) showToast('Sapling planted. It will grow in 2 days.');
            else {
                saplingBlockedWarnings.add(`${gx}_${gy}`);
                showToast('Sapling planted, but it needs clear space above and around it before it can grow.');
            }
            updateUI();
            return true;
        }

        if (sel.id === IDS.LILY_PAD) {
            const waterBelow = gy < WORLD_HEIGHT - 1 && getFluid(gx, gy + 1)?.type === IDS.WATER;
            const solidBelow = gy < WORLD_HEIGHT - 1 && isSolidWorldBlock(gx, gy + 1, world[gx]?.[gy + 1]);
            if (gy >= WORLD_HEIGHT - 1 || world[gx][gy] !== IDS.AIR || getFluid(gx, gy) || (!waterBelow && !solidBelow)) return false;
            world[gx][gy] = IDS.LILY_PAD;
            syncBlock(gx, gy, IDS.LILY_PAD);
            invalidateTerrainChunk?.(gx, gy);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            return true;
        }

        if (sel.id === IDS.GLOW_MOSS) {
            const hasSupport = (gy < WORLD_HEIGHT - 1 && isSolidWorldBlock(gx, gy + 1, world[gx]?.[gy + 1])) ||
                               (gy > 0 && isSolidWorldBlock(gx, gy - 1, world[gx]?.[gy - 1])) ||
                               (gx > 0 && isSolidWorldBlock(gx - 1, gy, world[gx - 1]?.[gy])) ||
                               (gx < WORLD_WIDTH - 1 && isSolidWorldBlock(gx + 1, gy, world[gx + 1]?.[gy]));
            if (!hasSupport || world[gx][gy] !== IDS.AIR) return false;
            removeFluid(gx, gy);
            world[gx][gy] = IDS.GLOW_MOSS;
            syncBlock(gx, gy, IDS.GLOW_MOSS);
            invalidateTerrainChunk?.(gx, gy);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            return true;
        }

        if (sel.id === IDS.FLOWER_RED || sel.id === IDS.FLOWER_YELLOW || sel.id === IDS.SHORT_GRASS || sel.id === IDS.TALL_GRASS || sel.id === IDS.FERN || sel.id === IDS.PETAL_CARPET || sel.id === IDS.CATTAIL) {
            const ground = world[gx][gy + 1];
            const validFloraGround = [IDS.DIRT, IDS.GRASS, IDS.MUD, IDS.SAND, IDS.MYCELIUM].includes(ground);
            if (gy >= WORLD_HEIGHT - 1 || world[gx][gy] !== IDS.AIR || !validFloraGround || intersectsEntity(gx, gy)) return false;
            world[gx][gy] = sel.id;
            syncBlock(gx, gy, sel.id);
            invalidateTerrainChunk?.(gx, gy);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            return true;
        }

        if (sel.id === IDS.SEEDS || sel.id === IDS.MELON_SEEDS) {
            const liveWorld = (typeof window !== 'undefined' && window.world) ? window.world : world;
            let plantX = gx;
            let plantY = gy;

            // 1. If clicking directly on Farmland block:
            if (liveWorld[gx]?.[gy] === IDS.PLOWED_DIRT) {
                plantY = gy - 1;
            }
            // 2. Or clicking on the air space directly above Farmland:
            else if (liveWorld[gx]?.[gy + 1] === IDS.PLOWED_DIRT) {
                plantY = gy;
            }
            // 3. Or clicking within 1 block tolerance:
            else if (gy > 0 && liveWorld[gx]?.[gy - 1] === IDS.PLOWED_DIRT) {
                plantY = gy - 2;
            }

            if (plantY < 0 || plantY >= WORLD_HEIGHT - 1) return false;
            if (liveWorld[plantX]?.[plantY + 1] !== IDS.PLOWED_DIRT) return false;

            const targetSpace = liveWorld[plantX]?.[plantY];
            if (targetSpace !== IDS.AIR && targetSpace !== IDS.SHORT_GRASS && targetSpace !== IDS.TALL_GRASS && targetSpace !== IDS.FLOWER_RED && targetSpace !== IDS.FLOWER_YELLOW && targetSpace !== IDS.FERN) {
                return false;
            }

            if (targetSpace !== IDS.AIR) {
                liveWorld[plantX][plantY] = IDS.AIR;
                syncBlock(plantX, plantY, IDS.AIR);
            }

            const plantedCropId = (sel.id === IDS.MELON_SEEDS) ? IDS.MELON_STEM : IDS.WHEAT_STAGE_1;
            liveWorld[plantX][plantY] = plantedCropId;
            syncBlock(plantX, plantY, plantedCropId);
            const hasWater = registerPlantedCrop(plantX, plantY);
            if (hasWater) {
                showToast("Crops will grow faster near water! (3 days instead of 4)");
            }
            playSound('place');
            unlockAchievement('green_thumb');
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            if (!isMultiplayer) saveCurrentWorld();
            return true;
        }

        if (sel.id === IDS.LADDER) {
            if (world[gx][gy] !== IDS.AIR && world[gx][gy] !== IDS.SHORT_GRASS && world[gx][gy] !== IDS.TALL_GRASS) return false;
            let hasSupport = (gx > 0 && isSolidWorldBlock(gx - 1, gy, world[gx - 1][gy])) ||
                             (gx < WORLD_WIDTH - 1 && isSolidWorldBlock(gx + 1, gy, world[gx + 1][gy])) ||
                             (gy < WORLD_HEIGHT - 1 && (isSolidWorldBlock(gx, gy + 1, world[gx][gy + 1]) || world[gx][gy + 1] === IDS.LADDER)) ||
                             (gy > 0 && (isSolidWorldBlock(gx, gy - 1, world[gx][gy - 1]) || world[gx][gy - 1] === IDS.LADDER));
            if (!hasSupport) return false;
            removeFluid(gx, gy);
            world[gx][gy] = IDS.LADDER;
            invalidateTerrainChunk?.(gx, gy);
            wakeFluidsAround(gx, gy);
            syncBlock(gx, gy, IDS.LADDER);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            return true;
        }

        if (sel.id === IDS.VINES) {
            if (world[gx][gy] !== IDS.AIR && world[gx][gy] !== IDS.SHORT_GRASS && world[gx][gy] !== IDS.TALL_GRASS) return false;
            let hasSupport = (gx > 0 && isSolidWorldBlock(gx - 1, gy, world[gx - 1][gy])) ||
                             (gx < WORLD_WIDTH - 1 && isSolidWorldBlock(gx + 1, gy, world[gx + 1][gy])) ||
                             (gy > 0 && (isSolidWorldBlock(gx, gy - 1, world[gx][gy - 1]) || world[gx][gy - 1] === IDS.VINES || world[gx][gy - 1] === IDS.LEAVES || world[gx][gy - 1] === IDS.JUNGLE_LEAVES));
            if (!hasSupport) return false;
            removeFluid(gx, gy);
            world[gx][gy] = IDS.VINES;
            invalidateTerrainChunk?.(gx, gy);
            wakeFluidsAround(gx, gy);
            syncBlock(gx, gy, IDS.VINES);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            playSound('step', { material: 'grass' });
            updateUI();
            if (!isMultiplayer) saveCurrentWorld();
            return true;
        }

        if (sel.id === IDS.WOODEN_STAIRS || sel.id === IDS.WOODEN_STAIRS_RIGHT) {
            if (world[gx][gy] !== IDS.AIR || intersectsEntity(gx, gy)) return false;
            let placedBlockId = player.facingRight ? IDS.WOODEN_STAIRS_RIGHT : IDS.WOODEN_STAIRS_LEFT;
            removeFluid(gx, gy);
            world[gx][gy] = placedBlockId;
            invalidateTerrainChunk?.(gx, gy);
            wakeFluidsAround(gx, gy);
            syncBlock(gx, gy, placedBlockId);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            return true;
        }

        if (sel.id === IDS.COBBLESTONE_STAIRS || sel.id === IDS.COBBLESTONE_STAIRS_RIGHT) {
            if (world[gx][gy] !== IDS.AIR || intersectsEntity(gx, gy)) return false;
            let placedBlockId = player.facingRight ? IDS.COBBLESTONE_STAIRS_RIGHT : IDS.COBBLESTONE_STAIRS_LEFT;
            removeFluid(gx, gy);
            world[gx][gy] = placedBlockId;
            invalidateTerrainChunk?.(gx, gy);
            wakeFluidsAround(gx, gy);
            syncBlock(gx, gy, placedBlockId);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();
            return true;
        }

        if (sel.id === IDS.SAND || sel.id === IDS.RED_SAND) {
            if (world[gx][gy] !== IDS.AIR || intersectsEntity(gx, gy)) return false;
            const sandId = sel.id;
            removeFluid(gx, gy);
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            updateUI();

            if (!isSolidWorldBlock(gx, gy + 1, world[gx]?.[gy + 1])) {
                fallingBlocks.push(new FallingBlock(gx, gy, sandId));
            } else {
                world[gx][gy] = sandId;
                syncBlock(gx, gy, sandId);
                invalidateTerrainChunk?.(gx, gy);
                wakeFluidsAround(gx, gy);
            }
            checkSandFallAbove(gx, gy);
            if (isMultiplayer && isMultiplayerAuthority()) syncFluidState();
            return true;
        }

        let placementLength = sel.id === IDS.BED ? BED_LENGTH : 1;
        if (gx + placementLength > WORLD_WIDTH) return false;
        for (let offset = 0; offset < placementLength; offset++) {
            if (world[gx + offset][gy] !== IDS.AIR || intersectsEntity(gx + offset, gy)) return false;
        }

        const constructionBlocks = [
            IDS.DIRT, IDS.GRASS, IDS.STONE, IDS.COBBLESTONE, IDS.WOOD, IDS.LEAVES, IDS.PLANKS, IDS.SAND, IDS.SNOW,
            IDS.JUNGLE_WOOD, IDS.JUNGLE_PLANKS, IDS.JUNGLE_LEAVES, IDS.MELON, IDS.BAMBOO,
            IDS.BASALT, IDS.MAGMA_BLOCK, IDS.ASH_BLOCK, IDS.SAKURA_LOG, IDS.SAKURA_PLANKS, IDS.SAKURA_LEAVES,
            IDS.MUD, IDS.MANGROVE_LOG, IDS.MANGROVE_PLANKS, IDS.MANGROVE_LEAVES,
            IDS.TERRACOTTA, IDS.RED_SAND, IDS.MYCELIUM, IDS.GIANT_MUSHROOM_RED, IDS.GIANT_MUSHROOM_BROWN,
            IDS.GLOW_SPORE_CAP, IDS.MUSHROOM_STEM, IDS.PRISM_CRYSTAL, IDS.SLIME_BLOCK, IDS.OBSIDIAN,
            IDS.PRISM_GLASS, IDS.VOID_STONE_BRICK, IDS.LANTERN, IDS.GLOOM_LANTERN, IDS.WOOL
        ];
        const needsSupport = sel.id !== IDS.TORCH && !constructionBlocks.includes(sel.id);
        if (needsSupport) {
            if (gy >= WORLD_HEIGHT - 1) return false;
            for (let offset = 0; offset < placementLength; offset++) {
                if (!isSolidWorldBlock(gx + offset, gy + 1, world[gx + offset][gy + 1])) return false;
            }
        }

        if (HARDNESS[sel.id]) {
            nonCollidableTreeWood.delete(`${gx}_${gy}`);
            for (let offset = 0; offset < placementLength; offset++) {
                removeFluid(gx + offset, gy);
                world[gx + offset][gy] = sel.id;
                wakeFluidsAround(gx + offset, gy);
                syncBlock(gx + offset, gy, sel.id);
                invalidateTerrainChunk?.(gx + offset, gy);
                checkSandFallAbove(gx + offset, gy);
                if (sel.id === IDS.DIRT) scheduleDirtToGrass(gx + offset, gy);
                // If placed directly on top of a grass block, smother the grass into rich dirt
                if (gy < WORLD_HEIGHT - 1 && world[gx + offset]?.[gy + 1] === IDS.GRASS && isSolidWorldBlock(gx + offset, gy, sel.id)) {
                    world[gx + offset][gy + 1] = IDS.DIRT;
                    syncBlock(gx + offset, gy + 1, IDS.DIRT);
                    invalidateTerrainChunk?.(gx + offset, gy + 1);
                }
            }
            if (sel.id === IDS.FURNACE) {
                const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
                liveFurnaces.push({x: gx, y: gy, input: null, fuel: null, output: null, progress: 0, burnTime: 0, maxBurnTime: 0});
            }
            if (sel.id === IDS.JUKEBOX) {
                const liveJbs = (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : jukeboxes;
                liveJbs.push({ x: gx, y: gy, record: null, isPlaying: false });
            }
            if (sel.id === IDS.TECTONIC_FORGE) {
                unlockAchievement('tectonic_forge');
            }
            if (sel.id === IDS.WAYPOINT_BEACON) {
                unlockAchievement('waypoint_network');
            }
            if (sel.id === IDS.LANTERN) {
                unlockAchievement('frontier_lantern');
            }
            if (sel.id === IDS.PRISM_GLASS) {
                unlockAchievement('prism_glass_art');
            }
            if (sel.id === IDS.GLOOM_LANTERN) {
                unlockAchievement('gloom_lantern_placed');
            }
            if (typeof window !== 'undefined') {
                window.recordCareerStat?.('blocksPlaced', 1);
                window.onCodexDiscover?.('block', sel.id);
                window.trackBountyEvent?.('place_block', sel.id, 1);
            }
            sel.count--;
            if (sel.count <= 0) inventory[selectedIndex] = null;
            if (isMultiplayer && isMultiplayerAuthority()) syncFluidState();
            updateUI();
            return true;
        }

        return false;
    }
    

    export function recoverUnqueuedSaplings() {
        if (!world || !world.length) return;
        const activeQueue = (typeof window !== 'undefined' && window.saplingGrowthQueue) ? window.saplingGrowthQueue : saplingGrowthQueue;
        for (let x = 0; x < WORLD_WIDTH; x++) {
            if (!world[x]) continue;
            for (let y = 0; y < WORLD_HEIGHT; y++) {
                if (world[x][y] === IDS.SAPLING || world[x][y] === IDS.JUNGLE_SAPLING) {
                    const key = `${x}_${y}`;
                    if (!activeQueue.has(key)) {
                        const growthAt = dayCount + timeOfDay + SAPLING_GROWTH_DAYS;
                        activeQueue.set(key, growthAt);
                        saplingGrowthQueue.set(key, growthAt);
                    }
                }
            }
        }
        if (typeof window !== 'undefined') window.saplingGrowthQueue = activeQueue;
    }

    export function startGameplay() {
        if (typeof window !== 'undefined' && window.nonCollidableTreeWood && window.nonCollidableTreeWood.size > 0) {
            if (typeof setEngineNonCollidableTreeWood === 'function') setEngineNonCollidableTreeWood(window.nonCollidableTreeWood);
        } else if (typeof ensureTreeWoodNonCollidable === 'function') {
            ensureTreeWoodNonCollidable();
        }
        if (typeof sanitizeTreeWoodCollision === 'function') sanitizeTreeWoodCollision();
        else if (typeof window !== 'undefined' && typeof window.sanitizeTreeWoodCollision === 'function') window.sanitizeTreeWoodCollision();
        recoverUnqueuedSaplings();
        document.getElementById('main-menu').classList.add('hidden');
        document.getElementById('worlds-menu').classList.add('hidden'); 
        document.getElementById('shared-menu-bg').classList.add('hidden');
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) loadingScreen.classList.add('hidden');
        if (typeof hideSingleplayerLoading === 'function') hideSingleplayerLoading();
        const introEl = document.getElementById('game-intro');
        if (introEl) { introEl.classList.add('hidden'); introEl.setAttribute('aria-hidden', 'true'); }
        document.getElementById('hud').style.display = 'block';
        document.getElementById('gameCanvas').classList.remove('hidden');
        initCanvasMouseListeners();
        initJukeboxFileInput();

        if (canvas && (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight)) {
            if (typeof resizeCanvases === 'function') resizeCanvases();
        }

        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        const curCanvas = canvas || (typeof window !== 'undefined' ? window.canvas : null);
        if (curCanvas && curPlayer) {
            camera.x = curPlayer.x + (curPlayer.width || 24) / 2 - curCanvas.width / 2;
            camera.y = curPlayer.y + (curPlayer.height || 48) / 2 - curCanvas.height / 2;
            camera.x = Math.max(-curCanvas.width / 3, Math.min(camera.x, WORLD_WIDTH * TILE_SIZE - curCanvas.width + curCanvas.width / 3));
            camera.y = Math.max(0, Math.min(camera.y, WORLD_HEIGHT * TILE_SIZE - curCanvas.height));
        }

        caveSkyOpacity = typeof getPlayerCaveSkyOpacity === 'function' ? getPlayerCaveSkyOpacity() : 0;
        lastAutosaveTimestamp = Date.now();
        lastRenderTime = performance.now();
        lastFrameTime = performance.now();
        physicsAccumulator = 0;
        Object.keys(keys).forEach(k => delete keys[k]);

        setGameState('PLAYING'); updateUI(); updateHealthUI(); updateHungerUI(); updateTimeUI(); updateArmorUI(); updateHudArmorBar();
        if (typeof UI.syncTouchControlsVisibility === 'function') UI.syncTouchControlsVisibility();
        if (typeof window !== 'undefined' && typeof window.hydratePixelIcons === 'function') window.hydratePixelIcons(document.getElementById('hud'));
        if (typeof document !== 'undefined' && document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }
        if(!isMultiplayer) saveCurrentWorld();
    }


    export function pauseGame() {
        setGameState('PAUSED');
        document.getElementById('pause-menu').classList.remove('hidden');
        if (typeof UI.syncTouchControlsVisibility === 'function') UI.syncTouchControlsVisibility();
        if (typeof window !== 'undefined' && typeof window.hydratePixelIcons === 'function') window.hydratePixelIcons(document.getElementById('pause-menu'));
        Object.keys(keys).forEach(k => delete keys[k]);
        physicsAccumulator = 0;
    }
    export function resumeGame() { 
        setGameState('PLAYING'); 
        document.getElementById('pause-menu').classList.add('hidden'); 
        document.getElementById('settings-menu').classList.add('hidden'); 
        if (typeof UI.syncTouchControlsVisibility === 'function') UI.syncTouchControlsVisibility(); 
        if (typeof document !== 'undefined' && document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }
        Object.keys(keys).forEach(k => delete keys[k]); 
        lastRenderTime = performance.now(); 
        lastFrameTime = performance.now(); 
        physicsAccumulator = 0; 
    }
    export function setWorldDifficulty(newDiff) {
        if (currentDifficulty === 'hardcore') return;
        if (!DIFFICULTIES[newDiff]) return;

        setEngineCurrentDifficulty(newDiff);
        updateSettingsDifficultyUI();

        // Despawn or decrease mobs accordingly
        if (newDiff === 'peaceful') {
            setEngineEntities(entities.filter(e => !(e instanceof Zombie || e instanceof Creeper || e instanceof Scorpion || e instanceof Gloomstalker)));
        } else {
            let maxHostiles = (newDiff === 'easy') ? 8 : (newDiff === 'normal' ? 14 : 42);
            let hostileCount = 0;
            setEngineEntities(entities.filter(e => {
                if (e instanceof Zombie || e instanceof Creeper || e instanceof Scorpion || e instanceof Gloomstalker) {
                    hostileCount++;
                    return hostileCount <= maxHostiles;
                }
                return true;
            }));
        }

        // Persist new difficulty to world metadata without affecting achievements
        if (currentWorldId) {
            let savedWorlds = getSavedWorlds();
            let wInfo = savedWorlds.find(w => w.id === currentWorldId);
            if (wInfo) {
                wInfo.difficulty = currentDifficulty;
                try {
                    localStorage.setItem('webcraft_worlds', JSON.stringify(savedWorlds));
                } catch (e) {}
            }
            saveCurrentWorld();
        }

        if (isMultiplayer && isMultiplayerAuthority() && window.fbDb && window.fbModules) {
            const { doc, updateDoc } = window.fbModules;
            updateDoc(doc(window.fbDb, 'artifacts', window.fbAppId, 'public', 'data', 'rooms', currentMpRoom), {
                difficulty: currentDifficulty
            }).catch(() => {});
        }

        showToast(`Difficulty set to ${DIFFICULTIES[newDiff].name}`);
    }


    function snapshotSimPositionsForInterpolation() {
        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        if (curPlayer) {
            curPlayer._prevX = curPlayer.x;
            curPlayer._prevY = curPlayer.y;
        }
        for (let i = 0; i < entities.length; i++) {
            const e = entities[i];
            if (e) { e._prevX = e.x; e._prevY = e.y; }
        }
        if (Array.isArray(droppedItems)) {
            for (let i = 0; i < droppedItems.length; i++) {
                const d = droppedItems[i];
                if (d) { d._prevX = d.x; d._prevY = d.y; }
            }
        }
        for (let i = 0; i < fallingBlocks.length; i++) {
            const fb = fallingBlocks[i];
            if (fb) { fb._prevX = fb.x; fb._prevY = fb.y; }
        }
        for (let i = 0; i < activeProjectiles.length; i++) {
            const p = activeProjectiles[i];
            if (p) { p._prevX = p.x; p._prevY = p.y; }
        }
    }

    export function updateGameSimulation() {
        const updateT0 = performance.now();
        snapshotSimPositionsForInterpolation();
        setEngineFrameCount(frameCount + 1);

        let previousDayCount = dayCount;
        let activeTimeSpeed = 1.0;
        if (!isMultiplayer || isMultiplayerAuthority()) {
            activeTimeSpeed = (typeof window !== 'undefined' && window.devCheats && typeof window.devCheats.timeSpeed === 'number') ? window.devCheats.timeSpeed : 1.0;
            let newTimeOfDay = timeOfDay + (1 / DAY_LENGTH_FRAMES) * activeTimeSpeed;
            if (newTimeOfDay >= 1) {
                setEngineTimeOfDay(0);
                setEngineDayCount(dayCount + 1);
            } else {
                setEngineTimeOfDay(newTimeOfDay);
            }
        }
        if (dayCount !== previousDayCount && (!isMultiplayer || isMultiplayerAuthority())) {
            entities.forEach(e => { if (e instanceof Sheep) e.isSheared = false; });
            // Queue animal respawn deficit to be drained gradually (2/frame) rather than
            // spawning all animals at once, which causes a visible frame spike.
            const maxAnimals = typeof getMaxAnimals === 'function' ? getMaxAnimals() : 20;
            const currentAnimals = entities.filter(e =>
                e instanceof Pig || e instanceof Chicken || e instanceof Sheep || e instanceof Cow || e instanceof Pigeon
            ).length;
            const deficit = Math.max(0, maxAnimals - currentAnimals);
            if (deficit > 0) pendingAnimalSpawns += deficit;
            dayJustRolled = true;
        }
        if (!isMultiplayer || isMultiplayerAuthority()) {
            updateFluids();
            if (fluidTick % 12 === 0) syncFluidState();
        }
        if (frameCount % 60 === 0 || activeTimeSpeed !== 1.0) updateTimeUI();

        const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
        const curOpenedFurnace = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
        liveFurnaces.forEach(f => {
            let canSmelt = f.input && getSmeltResult(f.input.id) && (!f.output || (f.output.id === getSmeltResult(f.input.id) && f.output.count < 64));
            if (f.burnTime > 0) f.burnTime--;
            
            if (f.burnTime <= 0 && canSmelt && f.fuel && getFuelValue(f.fuel.id) > 0) {
                const consumedFuelId = f.fuel.id;
                f.maxBurnTime = getFuelValue(consumedFuelId); f.burnTime = f.maxBurnTime;
                f.fuel.count--;
                if (f.fuel.count <= 0) {
                    if (consumedFuelId === IDS.LAVA_BUCKET) {
                        f.fuel = { id: IDS.BUCKET, count: 1 };
                    } else {
                        f.fuel = null;
                    }
                } else if (consumedFuelId === IDS.LAVA_BUCKET) {
                    giveItem(IDS.BUCKET, 1);
                }
                if (curOpenedFurnace === f && isInventoryOpen) updateUI();
            }
            
            if (f.burnTime > 0 && canSmelt) {
                f.progress++;
                if (f.progress >= 200) {
                    f.progress = 0;
                    let resId = getSmeltResult(f.input.id);
                    f.input.count--; if (f.input.count <= 0) f.input = null;
                    if (f.output) f.output.count++; else f.output = { id: resId, count: 1 };
                    if (typeof UI !== 'undefined' && typeof UI.trackDailyQuestProgress === 'function') {
                        UI.trackDailyQuestProgress('smelt_item', { itemId: resId, count: 1 });
                    }
                    if (curOpenedFurnace === f && isInventoryOpen) updateUI();
                }
            } else { f.progress = 0; }
            
            updateFurnaceVisual(f);
            if (curOpenedFurnace === f && isInventoryOpen && frameCount % 10 === 0) updateUI();
        });
        
        checkAutosave(Date.now());
        // Skip minimap on the day-rollover frame to avoid coinciding with spawn queue init
        if (frameCount % 10 === 0 && !dayJustRolled) drawMinimap();

        if (isSleeping) {
            // Cancel sleep if player attempts to move
            const moved = keys['KeyA'] || keys['KeyD'] || keys['KeyW'] || keys['KeyS'] || keys['Space'] ||
                          keys['ArrowLeft'] || keys['ArrowRight'] || keys['ArrowUp'] || keys['ArrowDown'];
            if (moved) {
                setEngineIsSleeping(false);
                setEngineSleepStartTime(0);
                updateSleepStatus();
                showToast('Sleep cancelled.');
            }
        }

        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        if (curPlayer && typeof curPlayer.update === 'function') {
            curPlayer.update();
        }

        // Auto-save and close inline sign editor if player moves afar from the sign
        const isSignActive = (typeof UI !== 'undefined' && UI.isSignEditorOpen) || (typeof window !== 'undefined' && window.isSignEditorOpen);
        if (isSignActive && curPlayer) {
            const activeCoord = (typeof UI !== 'undefined' && typeof UI.getActiveSignCoord === 'function') ? UI.getActiveSignCoord() : (typeof window !== 'undefined' ? window.activeSignCoord : null);
            if (activeCoord) {
                const pCX = curPlayer.x + (curPlayer.width || 24) / 2;
                const pCY = curPlayer.y + (curPlayer.height || 48) / 2;
                const sCX = activeCoord.x * TILE_SIZE + TILE_SIZE / 2;
                const sCY = activeCoord.y * TILE_SIZE + TILE_SIZE / 2;
                if (Math.hypot(pCX - sCX, pCY - sCY) / TILE_SIZE > (typeof REACH !== 'undefined' ? REACH : 4.5) + 1.2) {
                    if (typeof UI !== 'undefined' && typeof UI.closeSignEditor === 'function') UI.closeSignEditor(true);
                    else if (typeof window !== 'undefined' && typeof window.closeSignEditor === 'function') window.closeSignEditor(true);
                } else {
                    if (typeof UI !== 'undefined' && typeof UI.updateSignInlinePosition === 'function') UI.updateSignInlinePosition();
                    else if (typeof window !== 'undefined' && typeof window.updateSignInlinePosition === 'function') window.updateSignInlinePosition();
                }
            }
        }

        // Drain deferred animal spawn queue at 2 per frame (set at day rollover)
        if (pendingAnimalSpawns > 0 && (!isMultiplayer || isMultiplayerAuthority())) {
            const batchSize = Math.min(2, pendingAnimalSpawns);
            spawnAnimals(batchSize, 0.40);
            pendingAnimalSpawns -= batchSize;
        }

        if (curPlayer && frameCount % 60 === 0) {
            if (typeof window !== 'undefined' && window.RiftExplorerSpawner && typeof window.RiftExplorerSpawner.checkCycle === 'function') {
                window.RiftExplorerSpawner.checkCycle(dayCount, timeOfDay, curPlayer);
            }
            let px = Math.floor((curPlayer.x + (curPlayer.width || 24) / 2) / TILE_SIZE);
            let py = Math.floor((curPlayer.y + (curPlayer.height || 48)) / TILE_SIZE);
            if (px >= 0 && px < WORLD_WIDTH) {
                let surfY = typeof getWorldSurfaceY === 'function' ? getWorldSurfaceY(px) : 0;
                if (py > surfY + 45) {
                    unlockAchievement('deep_diver');
                }
                if (py >= WORLD_HEIGHT - 12) {
                    unlockAchievement('deep_abyss');
                }
            }
        }

        syncLocalPlayerState(false);

        Object.values(remotePlayers).forEach(remotePlayer => {
            if (remotePlayer.damageCooldown > 0) remotePlayer.damageCooldown--;
            if (remotePlayer.isDead || remotePlayer.sleeping) return;

            const timeSincePacket = Date.now() - (remotePlayer.lastNetworkTimestamp || 0);
            const isPacketDelayed = timeSincePacket > 180;

            const vx = Number.isFinite(remotePlayer.vx) ? remotePlayer.vx : 0;
            let vy = Number.isFinite(remotePlayer.vy) ? remotePlayer.vy : 0;

            if (remotePlayer.targetX !== undefined && remotePlayer.targetY !== undefined) {
                const rpW = TILE_SIZE * 0.75;
                const rpH = TILE_SIZE * 1.8;

                if (isPacketDelayed && !remotePlayer.isClimbing) {
                    // Packet delayed > 180ms: local physics engine takeover & gravity simulation
                    vy += GRAVITY;
                    if (vy > TERMINAL_VELOCITY) vy = TERMINAL_VELOCITY;
                    remotePlayer.vy = vy;

                    let newTargetX = remotePlayer.targetX + vx;
                    let newTargetY = remotePlayer.targetY + vy;

                    // Terrain vertical collision check against ground
                    if (vy > 0 && Array.isArray(world)) {
                        const footY = Math.floor((newTargetY + rpH) / TILE_SIZE);
                        const leftTileX = Math.max(0, Math.floor((newTargetX + 2) / TILE_SIZE));
                        const rightTileX = Math.min(WORLD_WIDTH - 1, Math.floor((newTargetX + rpW - 2) / TILE_SIZE));
                        if (footY >= 0 && footY < WORLD_HEIGHT) {
                            let landed = false;
                            for (let tx = leftTileX; tx <= rightTileX; tx++) {
                                if (isSolidWorldBlock(tx, footY, world[tx]?.[footY])) {
                                    landed = true;
                                    break;
                                }
                            }
                            if (landed) {
                                newTargetY = footY * TILE_SIZE - rpH;
                                remotePlayer.vy = 0;
                                remotePlayer.isGrounded = true;
                            }
                        }
                    }

                    // Dampen horizontal velocity over time during packet loss
                    remotePlayer.vx = vx * 0.94;
                    if (Math.abs(remotePlayer.vx) < 0.05) remotePlayer.vx = 0;

                    remotePlayer.targetX = Math.max(0, Math.min(WORLD_WIDTH * TILE_SIZE - rpW, newTargetX));
                    remotePlayer.targetY = Math.max(0, Math.min(WORLD_HEIGHT * TILE_SIZE - rpH, newTargetY));
                } else if (remotePlayer.isMoving) {
                    // Normal dead-reckoning extrapolation between consecutive packets
                    if (Math.abs(vx) > 0.05) {
                        remotePlayer.targetX += vx * 0.95;
                    }
                    if (Math.abs(vy) > 0.05 && remotePlayer.isClimbing) {
                        remotePlayer.targetY += vy * 0.95;
                    }
                }
            }
        });

        if (!isMultiplayer || isMultiplayerAuthority()) {
            const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
            let pCount = 0;
            let p0 = 0, p1 = 0, p2 = 0, p3 = 0;
            if (curPlayer) { p0 = curPlayer.x + (curPlayer.width || 24) / 2; pCount = 1; }
            if (isMultiplayer && typeof remotePlayers === 'object' && remotePlayers) {
                for (const rpKey in remotePlayers) {
                    const rp = remotePlayers[rpKey];
                    const rx = rp && (rp.renderX ?? rp.targetX ?? rp.x);
                    if (Number.isFinite(rx)) {
                        if (pCount === 0) p0 = rx + 15;
                        else if (pCount === 1) p1 = rx + 15;
                        else if (pCount === 2) p2 = rx + 15;
                        else if (pCount === 3) p3 = rx + 15;
                        pCount++;
                    }
                }
            }
            if (typeof window === 'undefined' || !window.devCheats?.freezeMobs) {
                for (let ei = 0; ei < entities.length; ei++) {
                    const e = entities[ei];
                    if (!e) continue;
                    let isNearAnyPlayer = false;
                    if (pCount >= 1 && Math.abs(e.x - p0) < 1800) isNearAnyPlayer = true;
                    else if (pCount >= 2 && Math.abs(e.x - p1) < 1800) isNearAnyPlayer = true;
                    else if (pCount >= 3 && Math.abs(e.x - p2) < 1800) isNearAnyPlayer = true;
                    else if (pCount >= 4 && Math.abs(e.x - p3) < 1800) isNearAnyPlayer = true;
                    if (isNearAnyPlayer || !e.isGrounded || (frameCount & 5) === 0) {
                        e.update();
                    }
                }
            }
            if (!dayJustRolled) spawnMobs();
            dayJustRolled = false;
            updateTreeLeafDecay();
            processRemotePickupRequests();
            processRemoteDropRequests();
        }
        updateSaplingGrowth();
        updateCropGrowth();
        updateNaturalRegrowth();
        processDroppedItems();
        handleMiningLogic();
        handleContinuousPlacingLogic();
        for (let ci = 0; ci < clouds.length; ci++) clouds[ci].update();
        // Fallback status buffs + grapple tether zip + HUD bar ticks
        const curSimPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        if (curSimPlayer) {
            if (curSimPlayer.grappleState?.manualFallback && curSimPlayer.grappleState.active) {
                const gs = curSimPlayer.grappleState;
                gs.timer--;
                const pcx = curSimPlayer.x + (curSimPlayer.width || 24) * 0.5;
                const pcy = curSimPlayer.y + (curSimPlayer.height || 48) * 0.42;
                const gdx = gs.anchorX - pcx;
                const gdy = gs.anchorY - pcy;
                const gDist = Math.hypot(gdx, gdy);
                if (gDist < TILE_SIZE * 0.9 || gs.timer <= 0) {
                    gs.active = false;
                    gs.latched = false;
                } else {
                    curSimPlayer.vx = (gdx / gDist) * 10.5;
                    curSimPlayer.vy = (gdy / gDist) * 10.5;
                }
            }
            if (curSimPlayer.statusBuffs && typeof curSimPlayer.updateBuffs !== 'function') {
                const keysBuff = Object.keys(curSimPlayer.statusBuffs);
                for (let bi = 0; bi < keysBuff.length; bi++) {
                    const bk = keysBuff[bi];
                    if (curSimPlayer.statusBuffs[bk] > 0) {
                        curSimPlayer.statusBuffs[bk]--;
                        if (bk === 'regeneration' && frameCount % 90 === 0 && curSimPlayer.health < (curSimPlayer.maxHealth || 20)) {
                            curSimPlayer.health = Math.min(curSimPlayer.maxHealth || 20, curSimPlayer.health + 1);
                        }
                    }
                    if (curSimPlayer.statusBuffs[bk] <= 0) delete curSimPlayer.statusBuffs[bk];
                }
            }
        }

        if (typeof updateAllParticles === 'function') updateAllParticles();
        if (typeof updateNoteParticles === 'function') updateNoteParticles();

        if (typeof jukebox !== 'undefined' && jukebox.isPlaying && jukebox.getActiveJukebox()) {
            const aj = jukebox.getActiveJukebox();
            if (world[aj.x]?.[aj.y] !== IDS.JUKEBOX) {
                jukebox.stop();
                if (typeof updateMusicPlayerHUD === 'function') updateMusicPlayerHUD();
            } else if (frameCount % 14 === 0) {
                spawnNoteParticle(aj.x * TILE_SIZE + TILE_SIZE / 2, aj.y * TILE_SIZE + 4);
            }
        }
        for (let i = floatingTexts.length - 1; i >= 0; i--) {
            floatingTexts[i].update();
            if (floatingTexts[i].life <= 0) floatingTexts.splice(i, 1);
        }
        // Update and prune falling blocks (sand physics)
        for (let i = fallingBlocks.length - 1; i >= 0; i--) {
            fallingBlocks[i].update();
            if (!fallingBlocks[i].alive) fallingBlocks.splice(i, 1);
        }
        // Update and prune snowball projectiles
        for (let i = activeProjectiles.length - 1; i >= 0; i--) {
            activeProjectiles[i].update();
            if (!activeProjectiles[i].alive) activeProjectiles.splice(i, 1);
        }
        tryCompleteMultiplayerSleep();
        if (isSleeping && sleepStartTime && performance.now() - sleepStartTime >= (sleepTransitionMs || 2200)) {
            completeSleepTransition();
        } else {
            tryCompleteMultiplayerSleep();
        }
        if (frameCount % 10 === 0) updateSleepStatus();
        if (frameCount % 12 === 0 && typeof window !== 'undefined') {
            window.updateHudCompassBar?.();
            window.updateHudBuffBar?.();
        }
        checkAfkKick();
        syncMultiplayerWorldState();
        if (typeof setUpdateTimingMs === 'function') {
            setUpdateTimingMs(performance.now() - updateT0);
        }
    }

    export function handleGamepadInGameInputs() {
        if (typeof Gamepad === 'undefined' || !Gamepad.isUsingGamepad) return;

        const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
        if (!curPlayer) return;

        if (STATE === 'PLAYING') {
            if (typeof Gamepad.isGamepadUINavigating === 'function' && Gamepad.isGamepadUINavigating()) return;

            const pCX = curPlayer.x + (curPlayer.width || 24) / 2;
            const pCY = curPlayer.y + (curPlayer.height || 48) / 2;
            const aim = typeof Gamepad.getGamepadAimVector === 'function' ? Gamepad.getGamepadAimVector() : { x: 0, y: 0, active: false };
            const reachDist = REACH * TILE_SIZE * 0.95;

            if (aim.active) {
                mouse.worldX = pCX + aim.x * reachDist;
                mouse.worldY = pCY + aim.y * reachDist;
                mouse.x = mouse.worldX - camera.x;
                mouse.y = mouse.worldY - camera.y;
            } else if (Gamepad.gamepadSettings && Gamepad.gamepadSettings.autoAimFacing) {
                const dir = curPlayer.facingRight ? 1 : -1;
                mouse.worldX = pCX + dir * (TILE_SIZE * 1.8);
                mouse.worldY = pCY + 4;
                mouse.x = mouse.worldX - camera.x;
                mouse.y = mouse.worldY - camera.y;
            }

            // Attack / Mine trigger
            const isAttackDown = Gamepad.isGamepadActionActive('attack');
            if (isAttackDown && !mouse.isDownLeft && !isInventoryOpen) {
                mouse.isDownLeft = true;
                attackAnimationTimer = 12;
                handleMeleeAttack();
            } else if (!isAttackDown && mouse.isDownLeft) {
                mouse.isDownLeft = false;
                if (miningTarget) miningTarget.progress = 0;
            }

            // Place / Interact trigger
            const isPlaceDown = Gamepad.isGamepadActionActive('place');
            if (isPlaceDown && !mouse.isDownRight && !isInventoryOpen) {
                mouse.isDownRight = true;
                attackAnimationTimer = 12;
                continuousPlaceCooldown = 0;
                lastPlacedCell.x = -1;
                lastPlacedCell.y = -1;
                if (!handleBlockInteraction()) {
                    const placed = handleRightClickPlace();
                    if (placed) {
                        playSound('place');
                        lastPlacedCell.x = Math.floor(mouse.worldX / TILE_SIZE);
                        lastPlacedCell.y = Math.floor(mouse.worldY / TILE_SIZE);
                        continuousPlaceCooldown = 4;
                    }
                } else {
                    lastPlacedCell.x = Math.floor(mouse.worldX / TILE_SIZE);
                    lastPlacedCell.y = Math.floor(mouse.worldY / TILE_SIZE);
                    continuousPlaceCooldown = 12;
                }
            } else if (!isPlaceDown && mouse.isDownRight) {
                mouse.isDownRight = false;
                if (curPlayer && typeof curPlayer.resetEat === 'function') curPlayer.resetEat();
                continuousPlaceCooldown = 0;
                lastPlacedCell.x = -1;
                lastPlacedCell.y = -1;
            }

            // Hotbar cycling (LB / RB)
            if (Gamepad.isGamepadActionJustPressed('prev_item') && !isInventoryOpen) {
                const newIdx = (selectedHotbarIndex - 1 + 9) % 9;
                setSelectedHotbarIndex(newIdx);
                updateUI();
                triggerHotbarItemPopup();
                playSound('click', { isUI: true, vol: 0.5 });
            }
            if (Gamepad.isGamepadActionJustPressed('next_item') && !isInventoryOpen) {
                const newIdx = (selectedHotbarIndex + 1) % 9;
                setSelectedHotbarIndex(newIdx);
                updateUI();
                triggerHotbarItemPopup();
                playSound('click', { isUI: true, vol: 0.5 });
            }

            // Inventory toggle (Y)
            if (Gamepad.isGamepadActionJustPressed('inventory')) {
                if (typeof UI !== 'undefined' && typeof UI.toggleInventory === 'function') UI.toggleInventory();
                else if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') window.toggleInventory();
            }

            // World Map toggle (Back)
            if (Gamepad.isGamepadActionJustPressed('map')) {
                if (typeof UI !== 'undefined' && typeof UI.toggleWorldMap === 'function') UI.toggleWorldMap();
                else if (typeof window !== 'undefined' && typeof window.toggleWorldMap === 'function') window.toggleWorldMap();
            }

            // Background build toggle (L3)
            if (Gamepad.isGamepadActionJustPressed('bg_build') && !isInventoryOpen) {
                if (typeof Engine !== 'undefined' && typeof Engine.toggleBackgroundBuildMode === 'function') Engine.toggleBackgroundBuildMode();
                else if (typeof UI !== 'undefined' && typeof UI.toggleBackgroundBuildMode === 'function') UI.toggleBackgroundBuildMode();
                else if (typeof window !== 'undefined' && typeof window.toggleBackgroundBuildMode === 'function') window.toggleBackgroundBuildMode();
            }

            // Vault Hub toggle (D-Pad Down default)
            if (Gamepad.isGamepadActionJustPressed('vault') && !isInventoryOpen && !isWorldMapOpen) {
                const vaultModal = document.getElementById('emerald-vault-modal');
                if (vaultModal && !vaultModal.classList.contains('hidden') && vaultModal.style.display !== 'none') {
                    if (typeof UI !== 'undefined' && typeof UI.closeCurrencyHubModal === 'function') UI.closeCurrencyHubModal();
                } else {
                    if (typeof UI !== 'undefined' && typeof UI.openCurrencyHubModal === 'function') UI.openCurrencyHubModal();
                }
            }

            // Drop Hotbar Item (D-Pad Left default)
            if (Gamepad.isGamepadActionJustPressed('drop') && !isInventoryOpen) {
                let item = inventory[selectedHotbarIndex];
                if (item && item.id) {
                    dropItemForWorld(item.id, player.x + player.width/2 + (player.facingRight ? 16 : -16), player.y + 10, 1);
                    item.count--;
                    if (item.count <= 0) inventory[selectedHotbarIndex] = null;
                    playSound('pop');
                    updateUI();
                }
            }

            // Debug & Telemetry toggle (R3)
            if (Gamepad.isGamepadActionJustPressed('debug')) {
                if (typeof window !== 'undefined' && typeof window.toggleTelemetryOverlay === 'function') window.toggleTelemetryOverlay();
                if (typeof UI !== 'undefined' && typeof UI.toggleDebug === 'function') UI.toggleDebug();
                else if (typeof window !== 'undefined' && typeof window.toggleDebug === 'function') window.toggleDebug();
            }

            // Pause Menu (Start)
            if (Gamepad.isGamepadActionJustPressed('pause')) {
                closeForegroundScreen();
            }
        } else if (STATE === 'PAUSED' || isInventoryOpen) {
            // In pause menu / modal: Start or B closes foreground screen / resumes
            if (Gamepad.isGamepadActionJustPressed('pause') || Gamepad.isGamepadActionJustPressed('crouch')) {
                closeForegroundScreen();
            }
        }
    }

    export let isGameLoopRunning = false;
    let _lastStaticStateDrawMs = 0;
    let _lastLoopState = 'MENU';

    export function gameLoop(now = performance.now()) {
        try {
            const canvasResized = canvas && (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight);
            if (canvasResized) {
                if (typeof resizeCanvases === 'function') resizeCanvases();
            }

            const curFpsCap = (typeof window !== 'undefined' && Number.isFinite(window.fpsCap)) ? window.fpsCap : fpsCap;
            if (curFpsCap > 0 && curFpsCap < 240) {
                const minFrameDuration = 1000 / curFpsCap;
                const slack = curFpsCap >= 110 ? 2.2 : 1.1;
                if (lastRenderTime > 0 && (now - lastRenderTime) < (minFrameDuration - slack)) {
                    return;
                }
            }
            let rawDelta = lastRenderTime > 0 ? (now - lastRenderTime) : PHYSICS_TICK_MS;
            lastRenderTime = now;
            lastFrameTime = now;

            rawDelta = Math.min(120, Math.max(0, rawDelta));
            frameDeltaMs = rawDelta;
            if (typeof setFrameTimingMs === 'function') setFrameTimingMs(rawDelta);
            if (frameDeltaMs > 0) currentFps = Math.round(1000 / frameDeltaMs);

            // Poll Gamepad inputs & process controller actions
            if (typeof Gamepad !== 'undefined' && typeof Gamepad.updateGamepad === 'function') {
                Gamepad.updateGamepad();
                if (typeof Gamepad.handleGamepadUINavigation === 'function') {
                    Gamepad.handleGamepadUINavigation();
                }
                handleGamepadInGameInputs();
            }

            const stateChanged = (_lastLoopState !== STATE);
            _lastLoopState = STATE;

            if (STATE === 'MENU') {
                if (typeof drawMenuBackground === 'function') drawMenuBackground();
                if (typeof drawPlayerPreview === 'function') drawPlayerPreview();
            }
            else if (STATE === 'PLAYING') {
                const curWorld = world || (typeof window !== 'undefined' ? window.world : null);
                const curPlayer = player || (typeof window !== 'undefined' ? window.player : null);
                if (!curWorld || !curPlayer) {
                    if (typeof drawMenuBackground === 'function') drawMenuBackground();
                    return;
                }

                // Delta time snap for crisp 60/120Hz cadence
                let snappedDelta = rawDelta;
                const nearestTicks = Math.round(rawDelta / PHYSICS_TICK_MS);
                if (nearestTicks >= 1 && Math.abs(rawDelta - nearestTicks * PHYSICS_TICK_MS) < 2.2) {
                    snappedDelta = nearestTicks * PHYSICS_TICK_MS;
                }

                physicsAccumulator += snappedDelta;

                let maxSteps = 5;
                while (physicsAccumulator >= PHYSICS_TICK_MS - 0.05 && maxSteps > 0) {
                    updateGameSimulation();
                    physicsAccumulator -= PHYSICS_TICK_MS;
                    maxSteps--;
                }
                if (maxSteps === 0 || physicsAccumulator < 0.05) {
                    physicsAccumulator = 0;
                }

                // Sub-tick 120fps+ interpolation between fixed 60Hz steps
                const renderAlpha = Math.max(0, Math.min(1, physicsAccumulator / PHYSICS_TICK_MS));
                if (typeof window !== 'undefined') window._renderAlpha = renderAlpha;
                if (curPlayer._prevX !== undefined && Math.abs(curPlayer.x - curPlayer._prevX) < 128 && Math.abs(curPlayer.y - curPlayer._prevY) < 128) {
                    curPlayer.renderX = curPlayer._prevX + (curPlayer.x - curPlayer._prevX) * renderAlpha;
                    curPlayer.renderY = curPlayer._prevY + (curPlayer.y - curPlayer._prevY) * renderAlpha;
                } else {
                    curPlayer.renderX = curPlayer.x;
                    curPlayer.renderY = curPlayer.y;
                }

                const dtFactor = Math.max(0.15, Math.min(3.0, frameDeltaMs / PHYSICS_TICK_MS));
                if (typeof updateCamera === 'function') updateCamera(dtFactor);
                if (typeof drawWorld === 'function') drawWorld();
                if (typeof window !== 'undefined' && typeof window.updateTelemetryOverlay === 'function') {
                    window.updateTelemetryOverlay();
                }
            }
            else if (STATE === 'PAUSED' || STATE === 'DEAD') {
                physicsAccumulator = 0;
                if (typeof window !== 'undefined') window._renderAlpha = 1;
                if (stateChanged || canvasResized || (now - _lastStaticStateDrawMs >= 200)) {
                    _lastStaticStateDrawMs = now;
                    if (typeof drawWorld === 'function') drawWorld();
                    if (typeof window !== 'undefined' && typeof window.updateTelemetryOverlay === 'function') {
                        window.updateTelemetryOverlay();
                    }
                }
            }

            const curShowDebug = (typeof window !== 'undefined' && window.showDebug !== undefined) ? window.showDebug : showDebug;
            const dbgEl = document.getElementById('debug-info');
            if(curShowDebug && STATE === 'PLAYING' && player && (frameCount % 10 === 0 || (dbgEl && dbgEl.innerText === 'Debug Screen'))) {
                let px = player.x / TILE_SIZE;
                let py = WORLD_HEIGHT - (player.y + player.height) / TILE_SIZE;
                let gx = Math.floor(mouse.worldX / TILE_SIZE); let gy = Math.floor(mouse.worldY / TILE_SIZE);
                let curWorld = world || (typeof window !== 'undefined' ? window.world : null);
                let targetBlockName = (curWorld && gx >= 0 && gx < WORLD_WIDTH && gy >= 0 && gy < WORLD_HEIGHT && curWorld[gx]?.[gy] !== undefined && curWorld[gx][gy] !== IDS.AIR) ? ID_NAMES[curWorld[gx][gy]] : 'Air';
                let pigs = entities.filter(e => e instanceof Pig).length;
                let chickens = entities.filter(e => e instanceof Chicken).length;
                let sheep = entities.filter(e => e instanceof Sheep).length;
                let cows = entities.filter(e => e instanceof Cow).length;
                let pigeons = entities.filter(e => e instanceof Pigeon).length;
                let cats = (typeof Cat !== 'undefined') ? entities.filter(e => e instanceof Cat).length : 0;
                let hostiles = Math.max(0, entities.length - pigs - chickens - sheep - cows - pigeons - cats);
                
                let debugGridX = Math.max(0, Math.min(WORLD_WIDTH - 1, Math.floor(px)));
                let surfaceY = typeof getWorldSurfaceY === 'function' ? getWorldSurfaceY(debugGridX) : 0;
                let playerFeetGridY = (player.y + player.height) / TILE_SIZE;
                let isSnowy = typeof getSnowBiomeRatio === 'function' ? getSnowBiomeRatio(debugGridX, 8) > 0.35 : false;
                let rawBiome = typeof getActiveBiomeAt === 'function' ? getActiveBiomeAt(debugGridX) : (isSnowy ? 'snow' : 'plains');
                let biome = (caveSkyOpacity > 0.4 && playerFeetGridY > surfaceY + CAVE_SKY_START_TILES) ? 'Underground' : (rawBiome.charAt(0).toUpperCase() + rawBiome.slice(1) + ' Biome');

                if (dbgEl) {
                    const curGraphicsMode = (typeof window !== 'undefined' && window.graphicsMode) ? window.graphicsMode : graphicsMode;
                    let kaelStatus = 'Day 1';
                    const spawner = (typeof window !== 'undefined' && window.RiftExplorerSpawner) ? window.RiftExplorerSpawner : (typeof RiftExplorerSpawner !== 'undefined' ? RiftExplorerSpawner : null);
                    if (spawner) {
                        if (spawner.activeExplorer && !spawner.activeExplorer.isDeparted) {
                            kaelStatus = 'Present in World';
                        } else {
                            const nextDay = spawner.nextArrivalDay !== undefined ? spawner.nextArrivalDay : 1;
                            const diff = nextDay - dayCount;
                            if (diff > 1) {
                                kaelStatus = `Day ${nextDay} (in ${diff} days)`;
                            } else if (diff === 1) {
                                kaelStatus = `Day ${nextDay} (in 1 day)`;
                            } else if (diff === 0) {
                                kaelStatus = `Day ${nextDay} (Arriving Today!)`;
                            } else {
                                kaelStatus = `Day ${nextDay} (Imminent)`;
                            }
                        }
                    }

                    const activeVersion = (typeof UI !== 'undefined' && UI.GAME_VERSION) ? UI.GAME_VERSION : ((typeof window !== 'undefined' && window.GAME_VERSION) ? window.GAME_VERSION : '0.2.0');
                    dbgEl.innerText = 
                        `Webcraft2D (${activeVersion})\n` +
                        `Graphics: ${curGraphicsMode === 'fabulous' ? 'Fabulous (Shaders & VFX)' : (curGraphicsMode === 'advanced' ? 'Advanced' : 'Base')}\n` +
                        `FPS: ${currentFps} (${frameDeltaMs.toFixed(1)} ms) | Cap: ${curFpsCap === 0 ? 'Unlimited' : `${curFpsCap} FPS`}\n` +
                        `TPS: ${PHYSICS_TICK_RATE} (Fixed 60Hz)\n` +
                        `XYZ: ${px.toFixed(2)} / ${py.toFixed(2)} / 0.00\n` +
                        `RAM: ${typeof getMemoryUsageText === 'function' ? getMemoryUsageText() : 'N/A'}\n` +
                        `Block: ${Math.floor(px)} ${Math.floor(py)}\n` +
                        `Facing: ${player.facingRight ? 'East (+X)' : 'West (-X)'}\n` +
                        `Biome: ${biome} | Weather: ${weatherSystem?.getWeatherLabel?.() || 'Clear Skies'}\n` +
                        `Diff: ${currentDifficulty.toUpperCase()}\n` +
                        `Multiplayer: ${isMultiplayer ? currentMpRoom : 'Local'}\n` +
                        `Entities: ${entities.length}${window.devCheats?.freezeMobs ? ' [FROZEN]' : ''} (Pigs:${pigs}, Chk:${chickens}, Sheep:${sheep}, Cows:${cows}, Cats:${cats}, Pigeons:${pigeons}, Bad:${hostiles})\n` +
                        `Target: ${targetBlockName}\n` +
                        `Time: Day ${dayCount} (${(timeOfDay * 100).toFixed(0)}%)${(window.devCheats?.timeSpeed === 0) ? ' [PAUSED]' : (window.devCheats?.timeSpeed && window.devCheats.timeSpeed !== 1.0 ? ` [${window.devCheats.timeSpeed}x]` : '')} | Day Scale: ${typeof getDayDifficultyMultiplier === 'function' ? getDayDifficultyMultiplier().toFixed(2) : 1}x (Hunger: ${typeof getDayHungerDrainMultiplier === 'function' ? getDayHungerDrainMultiplier().toFixed(2) : 1}x)\n` +
                        `Kael: ${kaelStatus}`;
                }
            }
        } catch (loopErr) {
            if (!gameLoop._lastErrorLogged || Date.now() - gameLoop._lastErrorLogged > 2000) {
                console.error("Game loop error handled:", loopErr);
                gameLoop._lastErrorLogged = Date.now();
            }
        } finally {
            if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(gameLoop);
            } else if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
                window.requestAnimationFrame(gameLoop);
            }
        }
    }
// Boot sequence deferred to end of module


// Global Window Bridge for cross-module & HTML event compatibility
try { if (typeof BED_LENGTH !== "undefined") window.BED_LENGTH = BED_LENGTH; } catch(e) {}
try { if (typeof CAVE_SKY_FADE_TILES !== "undefined") window.CAVE_SKY_FADE_TILES = CAVE_SKY_FADE_TILES; } catch(e) {}
try { if (typeof CAVE_SKY_START_TILES !== "undefined") window.CAVE_SKY_START_TILES = CAVE_SKY_START_TILES; } catch(e) {}
try { if (typeof DAY_LENGTH_FRAMES !== "undefined") window.DAY_LENGTH_FRAMES = DAY_LENGTH_FRAMES; } catch(e) {}
try { if (typeof DIRT_TO_GRASS_DAYS !== "undefined") window.DIRT_TO_GRASS_DAYS = DIRT_TO_GRASS_DAYS; } catch(e) {}
try { if (typeof GRAVITY !== "undefined") window.GRAVITY = GRAVITY; } catch(e) {}
try { if (typeof INVENTORY_SIZE !== "undefined") window.INVENTORY_SIZE = INVENTORY_SIZE; } catch(e) {}
try { if (typeof JUMP_FORCE !== "undefined") window.JUMP_FORCE = JUMP_FORCE; } catch(e) {}
try { if (typeof LAVA_FLOW_INTERVAL !== "undefined") window.LAVA_FLOW_INTERVAL = LAVA_FLOW_INTERVAL; } catch(e) {}
try { if (typeof LAVA_FLOW_MAX !== "undefined") window.LAVA_FLOW_MAX = LAVA_FLOW_MAX; } catch(e) {}
try { if (typeof LEAF_DECAY_MIN_FRAMES !== "undefined") window.LEAF_DECAY_MIN_FRAMES = LEAF_DECAY_MIN_FRAMES; } catch(e) {}
try { if (typeof LEAF_DECAY_RANDOM_FRAMES !== "undefined") window.LEAF_DECAY_RANDOM_FRAMES = LEAF_DECAY_RANDOM_FRAMES; } catch(e) {}
try { if (typeof LIGHT_SCALE !== "undefined") window.LIGHT_SCALE = LIGHT_SCALE; } catch(e) {}
try { if (typeof MOVE_SPEED !== "undefined") window.MOVE_SPEED = MOVE_SPEED; } catch(e) {}
try { if (typeof REACH !== "undefined") window.REACH = REACH; } catch(e) {}
try { if (typeof SAPLING_GROWTH_DAYS !== "undefined") window.SAPLING_GROWTH_DAYS = SAPLING_GROWTH_DAYS; } catch(e) {}
try { if (typeof SNOW_REGROWTH_DAYS !== "undefined") window.SNOW_REGROWTH_DAYS = SNOW_REGROWTH_DAYS; } catch(e) {}
try { if (typeof STATE !== "undefined") window.STATE = STATE; } catch(e) {}
try { if (typeof TERMINAL_VELOCITY !== "undefined") window.TERMINAL_VELOCITY = TERMINAL_VELOCITY; } catch(e) {}
try { if (typeof TILE_SIZE !== "undefined") window.TILE_SIZE = TILE_SIZE; } catch(e) {}
try { if (typeof WATER_FLOW_INTERVAL !== "undefined") window.WATER_FLOW_INTERVAL = WATER_FLOW_INTERVAL; } catch(e) {}
try { if (typeof WATER_FLOW_MAX !== "undefined") window.WATER_FLOW_MAX = WATER_FLOW_MAX; } catch(e) {}
try { if (typeof WORLD_HEIGHT !== "undefined") window.WORLD_HEIGHT = WORLD_HEIGHT; } catch(e) {}
try { if (typeof WORLD_WIDTH !== "undefined") window.WORLD_WIDTH = WORLD_WIDTH; } catch(e) {}
try { if (typeof advancedGraphics !== "undefined") window.advancedGraphics = advancedGraphics; } catch(e) {}
try { if (typeof audioNoiseBuffer !== "undefined") window.audioNoiseBuffer = audioNoiseBuffer; } catch(e) {}
try { if (typeof auroraCanvas !== "undefined") window.auroraCanvas = auroraCanvas; } catch(e) {}
try { if (typeof auroraCtx !== "undefined") window.auroraCtx = auroraCtx; } catch(e) {}
try { if (typeof auroraImageData !== "undefined") window.auroraImageData = auroraImageData; } catch(e) {}
try { if (typeof auroraSnowOpacity !== "undefined") window.auroraSnowOpacity = auroraSnowOpacity; } catch(e) {}
try { if (typeof autoJumpEnabled !== "undefined") window.autoJumpEnabled = autoJumpEnabled; } catch(e) {}
try { if (typeof cachedFabulousVignetteCanvas !== "undefined") window.cachedFabulousVignetteCanvas = cachedFabulousVignetteCanvas; } catch(e) {}
try { if (typeof cachedLightVignette !== "undefined") window.cachedLightVignette = cachedLightVignette; } catch(e) {}
try { if (typeof cachedMoonGlowCanvas !== "undefined") window.cachedMoonGlowCanvas = cachedMoonGlowCanvas; } catch(e) {}
try { if (typeof cachedShadowCanvas !== "undefined") window.cachedShadowCanvas = cachedShadowCanvas; } catch(e) {}
try { if (typeof cachedSnowFogCanvas !== "undefined") window.cachedSnowFogCanvas = cachedSnowFogCanvas; } catch(e) {}
try { if (typeof cachedSunGlowDayCanvas !== "undefined") window.cachedSunGlowDayCanvas = cachedSunGlowDayCanvas; } catch(e) {}
try { if (typeof cachedSunGlowSunsetCanvas !== "undefined") window.cachedSunGlowSunsetCanvas = cachedSunGlowSunsetCanvas; } catch(e) {}
try { if (typeof cachedTorchGlowCanvas !== "undefined") window.cachedTorchGlowCanvas = cachedTorchGlowCanvas; } catch(e) {}
try { if (typeof cachedTorchLightCanvas !== "undefined") window.cachedTorchLightCanvas = cachedTorchLightCanvas; } catch(e) {}
try { if (typeof cachedVignetteH !== "undefined") window.cachedVignetteH = cachedVignetteH; } catch(e) {}
try { if (typeof cachedVignetteW !== "undefined") window.cachedVignetteW = cachedVignetteW; } catch(e) {}
try { if (typeof canvas !== "undefined") window.canvas = canvas; } catch(e) {}
try { if (typeof closeForegroundScreen !== "undefined") window.closeForegroundScreen = closeForegroundScreen; } catch(e) {}
try { if (typeof completeSleepTransition !== "undefined") window.completeSleepTransition = completeSleepTransition; } catch(e) {}
try { if (typeof continuousPlaceCooldown !== "undefined") window.continuousPlaceCooldown = continuousPlaceCooldown; } catch(e) {}
try { if (typeof ctx !== "undefined") window.ctx = ctx; } catch(e) {}
try { if (typeof currentDifficulty !== "undefined") window.currentDifficulty = currentDifficulty; } catch(e) {}
try { if (typeof currentMpRoom !== "undefined") window.currentMpRoom = currentMpRoom; } catch(e) {}
try { if (typeof currentMpWorldName !== "undefined") window.currentMpWorldName = currentMpWorldName; } catch(e) {}
try { if (typeof currentWorldId !== "undefined") window.currentWorldId = currentWorldId; } catch(e) {}
try { if (typeof currentWorldSize !== "undefined") window.currentWorldSize = currentWorldSize; } catch(e) {}
try { if (typeof dayCount !== "undefined") window.dayCount = dayCount; } catch(e) {}
try { if (typeof fabVigCtx !== "undefined") window.fabVigCtx = fabVigCtx; } catch(e) {}
try { if (typeof fabVigGrad !== "undefined") window.fabVigGrad = fabVigGrad; } catch(e) {}
try { if (typeof fabulousGraphics !== "undefined") window.fabulousGraphics = fabulousGraphics; } catch(e) {}
try { if (typeof footstepsEnabled !== "undefined" && window.footstepsEnabled === undefined) window.footstepsEnabled = footstepsEnabled; } catch(e) {}
try { if (typeof frameCount !== "undefined") window.frameCount = frameCount; } catch(e) {}
try { if (typeof gGrad !== "undefined") window.gGrad = gGrad; } catch(e) {}
try { if (typeof gameLoop !== "undefined") window.gameLoop = gameLoop; } catch(e) {}
try { if (typeof getAudioContext !== "undefined") window.getAudioContext = getAudioContext; } catch(e) {}
try { if (typeof getAudioNoiseBuffer !== "undefined") window.getAudioNoiseBuffer = getAudioNoiseBuffer; } catch(e) {}
try { if (typeof getMaxAnimals !== "undefined") window.getMaxAnimals = getMaxAnimals; } catch(e) {}
try { if (typeof globalAudioCtx !== "undefined") window.globalAudioCtx = globalAudioCtx; } catch(e) {}
try { if (typeof graphicsMode !== "undefined") window.graphicsMode = graphicsMode; } catch(e) {}
try { if (typeof handleBlockInteraction !== "undefined") window.handleBlockInteraction = handleBlockInteraction; } catch(e) {}
try { if (typeof handleContinuousPlacingLogic !== "undefined") window.handleContinuousPlacingLogic = handleContinuousPlacingLogic; } catch(e) {}
try { if (typeof handleMeleeAttack !== "undefined") window.handleMeleeAttack = handleMeleeAttack; } catch(e) {}
try { if (typeof handleMiningLogic !== "undefined") window.handleMiningLogic = handleMiningLogic; } catch(e) {}
try { if (typeof handleRightClickPlace !== "undefined") window.handleRightClickPlace = handleRightClickPlace; } catch(e) {}
try { if (typeof hotbarSize !== "undefined") window.hotbarSize = hotbarSize; } catch(e) {}
try { if (typeof intersectsEntity !== "undefined") window.intersectsEntity = intersectsEntity; } catch(e) {}
try { if (typeof introEnabled !== "undefined") window.introEnabled = introEnabled; } catch(e) {}
try { if (typeof introPhase !== "undefined") window.introPhase = introPhase; } catch(e) {}
try { if (typeof introTimer !== "undefined") window.introTimer = introTimer; } catch(e) {}
try { if (typeof inventory !== "undefined") window.inventory = inventory; } catch(e) {}
try { if (typeof isAudioMuted !== "undefined" && window.isAudioMuted === undefined) window.isAudioMuted = isAudioMuted; } catch(e) {}
try { if (typeof isMultiplayer !== "undefined") window.isMultiplayer = isMultiplayer; } catch(e) {}
try { if (typeof isSleeping !== "undefined") window.isSleeping = isSleeping; } catch(e) {}
try { if (typeof lastDamageEventId !== "undefined") window.lastDamageEventId = lastDamageEventId; } catch(e) {}
try { if (typeof lastFluidStateTimestamp !== "undefined") window.lastFluidStateTimestamp = lastFluidStateTimestamp; } catch(e) {}
try { if (typeof lastPickupResultId !== "undefined") window.lastPickupResultId = lastPickupResultId; } catch(e) {}
try { if (typeof lastPlacedCell !== "undefined") window.lastPlacedCell = lastPlacedCell; } catch(e) {}
try { if (typeof lastSentSkinData !== "undefined") window.lastSentSkinData = lastSentSkinData; } catch(e) {}
try { if (typeof lastSyncTime !== "undefined") window.lastSyncTime = lastSyncTime; } catch(e) {}
try { if (typeof lastWorldStateTimestamp !== "undefined") window.lastWorldStateTimestamp = lastWorldStateTimestamp; } catch(e) {}
try { if (typeof lastWorldSyncTime !== "undefined") window.lastWorldSyncTime = lastWorldSyncTime; } catch(e) {}
try { if (typeof lightCanvas !== "undefined") window.lightCanvas = lightCanvas; } catch(e) {}
try { if (typeof lightCtx !== "undefined") window.lightCtx = lightCtx; } catch(e) {}
try { if (typeof masterVolume !== "undefined" && window.masterVolume === undefined) window.masterVolume = masterVolume; } catch(e) {}
try { if (typeof menuBgCanvas !== "undefined") window.menuBgCanvas = menuBgCanvas; } catch(e) {}
try { if (typeof menuCtx !== "undefined") window.menuCtx = menuCtx; } catch(e) {}
try { if (typeof mg !== "undefined") window.mg = mg; } catch(e) {}
try { if (typeof moonGlowCtx !== "undefined") window.moonGlowCtx = moonGlowCtx; } catch(e) {}
try { if (typeof mpCreateDifficulty !== "undefined") window.mpCreateDifficulty = mpCreateDifficulty; } catch(e) {}
try { if (typeof mpPeerIds !== "undefined") window.mpPeerIds = mpPeerIds; } catch(e) {}
try { if (typeof mpPlayerSyncPending !== "undefined") window.mpPlayerSyncPending = mpPlayerSyncPending; } catch(e) {}
try { if (typeof mpPlayerSyncPendingStartTime !== "undefined") window.mpPlayerSyncPendingStartTime = mpPlayerSyncPendingStartTime; } catch(e) {}
try { if (typeof mpPlayerSyncQueued !== "undefined") window.mpPlayerSyncQueued = mpPlayerSyncQueued; } catch(e) {}
try { if (typeof mpWorldSyncPending !== "undefined") window.mpWorldSyncPending = mpWorldSyncPending; } catch(e) {}
try { if (typeof pauseGame !== "undefined") window.pauseGame = pauseGame; } catch(e) {}
try { if (typeof pendingPickupRequest !== "undefined") window.pendingPickupRequest = pendingPickupRequest; } catch(e) {}
try { if (typeof playFootstepSound !== "undefined") window.playFootstepSound = playFootstepSound; } catch(e) {}
try { if (typeof playNoise !== "undefined") window.playNoise = playNoise; } catch(e) {}
try { if (typeof playSound !== "undefined") window.playSound = playSound; } catch(e) {}
try { if (typeof playTone !== "undefined") window.playTone = playTone; } catch(e) {}
try { if (typeof playerName !== "undefined") window.playerName = playerName; } catch(e) {}
try { if (typeof remotePlayers !== "undefined") window.remotePlayers = remotePlayers; } catch(e) {}
try { if (typeof resumeGame !== "undefined") window.resumeGame = resumeGame; } catch(e) {}
try { if (typeof sFogGrad !== "undefined") window.sFogGrad = sFogGrad; } catch(e) {}
try { if (typeof seenEntityDamageEvents !== "undefined") window.seenEntityDamageEvents = seenEntityDamageEvents; } catch(e) {}
try { if (typeof selectMpWorldSize !== "undefined") window.selectMpWorldSize = selectMpWorldSize; } catch(e) {}
try { if (typeof selectWorldSize !== "undefined") window.selectWorldSize = selectWorldSize; } catch(e) {}
try { if (typeof selectedDiffChoice !== "undefined") window.selectedDiffChoice = selectedDiffChoice; } catch(e) {}
try { if (typeof selectedHotbarIndex !== "undefined") window.selectedHotbarIndex = selectedHotbarIndex; } catch(e) {}
try { if (typeof selectedJoinRoom !== "undefined") window.selectedJoinRoom = selectedJoinRoom; } catch(e) {}
try { if (typeof selectedMpWorldSize !== "undefined") window.selectedMpWorldSize = selectedMpWorldSize; } catch(e) {}
try { if (typeof selectedWorldSizeChoice !== "undefined") window.selectedWorldSizeChoice = selectedWorldSizeChoice; } catch(e) {}
try { if (typeof setWorldDifficulty !== "undefined") window.setWorldDifficulty = setWorldDifficulty; } catch(e) {}
try { if (typeof setWorldDimensions !== "undefined") window.setWorldDimensions = setWorldDimensions; } catch(e) {}
try { if (typeof settingsPreviousState !== "undefined") window.settingsPreviousState = settingsPreviousState; } catch(e) {}
try { if (typeof sfxVolume !== "undefined" && window.sfxVolume === undefined) window.sfxVolume = sfxVolume; } catch(e) {}
try { if (typeof sgDay !== "undefined") window.sgDay = sgDay; } catch(e) {}
try { if (typeof sgSunset !== "undefined") window.sgSunset = sgSunset; } catch(e) {}
try { if (typeof shGrad !== "undefined") window.shGrad = shGrad; } catch(e) {}
try { if (typeof shadowCtx !== "undefined") window.shadowCtx = shadowCtx; } catch(e) {}
try { if (typeof showClouds !== "undefined") window.showClouds = showClouds; } catch(e) {}
try { if (typeof showDebug !== "undefined") window.showDebug = showDebug; } catch(e) {}
try { if (typeof sleepWakeVersion !== "undefined") window.sleepWakeVersion = sleepWakeVersion; } catch(e) {}
try { if (typeof snowFogCtx !== "undefined") window.snowFogCtx = snowFogCtx; } catch(e) {}
try { if (typeof startGameplay !== "undefined") window.startGameplay = startGameplay; } catch(e) {}
try { if (typeof sunDayCtx !== "undefined") window.sunDayCtx = sunDayCtx; } catch(e) {}
try { if (typeof sunSunsetCtx !== "undefined") window.sunSunsetCtx = sunSunsetCtx; } catch(e) {}
try { if (typeof tGrad !== "undefined") window.tGrad = tGrad; } catch(e) {}
try { if (typeof timeOfDay !== "undefined") window.timeOfDay = timeOfDay; } catch(e) {}
try { if (typeof torchGlowCtx !== "undefined") window.torchGlowCtx = torchGlowCtx; } catch(e) {}
try { if (typeof torchLightCtx !== "undefined") window.torchLightCtx = torchLightCtx; } catch(e) {}
try { if (typeof uiVolume !== "undefined" && window.uiVolume === undefined) window.uiVolume = uiVolume; } catch(e) {}
try { if (typeof updateCachedVignette !== "undefined") window.updateCachedVignette = updateCachedVignette; } catch(e) {}
try { if (typeof updateGameSimulation !== "undefined") window.updateGameSimulation = updateGameSimulation; } catch(e) {}
try { if (typeof updateSleepStatus !== "undefined") window.updateSleepStatus = updateSleepStatus; } catch(e) {}
try { if (typeof handleGamepadInGameInputs !== "undefined") window.handleGamepadInGameInputs = handleGamepadInGameInputs; } catch(e) {}


// =============================================================================
// CLOSED BETA ACCESS CONTROLLER
// =============================================================================
let activeClosedBetaPasswordHash = Network.DEFAULT_BETA_PASSWORD_HASH;
let isClosedBetaAuthorized = false;

export async function checkClosedBetaAccess() {
    // 1. Check local authorization state (remembered passkey)
    let isUnlockedLocally = false;
    try {
        isUnlockedLocally = localStorage.getItem(Network.CLOSED_BETA_LOCALSTORAGE_KEY) === 'true';
    } catch (e) {}

    const isLocalHost = typeof window !== 'undefined' && (
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.protocol === 'file:'
    );

    // 2. Fetch remote lock configuration from Firebase Firestore
    let config = null;
    try {
        config = await Network.fetchClosedBetaConfig();
    } catch (err) {
        console.warn("[Closed Beta] Remote config fetch failed, using fallback:", err);
    }

    // If Firebase explicitly indicates locked === false, authorize and unlock immediately
    if (config && config.locked === false) {
        isClosedBetaAuthorized = true;
        try { localStorage.setItem(Network.CLOSED_BETA_LOCALSTORAGE_KEY, 'true'); } catch (e) {}
        return { allowed: true, locked: false };
    }

    // If remotely locked, but this user has already entered the passkey previously
    if (isUnlockedLocally) {
        isClosedBetaAuthorized = true;
        return { allowed: true, locked: config ? config.locked !== false : true };
    }

    // If running on local server (127.0.0.1/localhost) and no remote lock was enforced
    if (isLocalHost && (!config || config.locked === false)) {
        isClosedBetaAuthorized = true;
        return { allowed: true, locked: false };
    }

    const isLockedRemotely = config ? (config.locked !== false) : true;
    activeClosedBetaPasswordHash = (config && config.passwordHash) || Network.DEFAULT_BETA_PASSWORD_HASH;

    // If remotely unlocked, all users can enter without being prompted
    if (!isLockedRemotely) {
        isClosedBetaAuthorized = true;
        return { allowed: true, locked: false };
    }

    // Otherwise access is locked and requires entering the passkey
    isClosedBetaAuthorized = false;
    return {
        allowed: false,
        locked: true,
        passwordHash: activeClosedBetaPasswordHash
    };
}

export function showClosedBetaModal(expectedHash) {
    if (expectedHash) activeClosedBetaPasswordHash = expectedHash;
    const modal = document.getElementById('closed-beta-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
    }
    const input = document.getElementById('closed-beta-input');
    if (input) {
        input.value = '';
        setTimeout(() => input.focus(), 100);
    }
    const errorEl = document.getElementById('closed-beta-error');
    if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
    }
}

export function hideClosedBetaModal() {
    if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('closed-beta-pending');
        const modal = document.getElementById('closed-beta-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }
    }
}

export async function submitClosedBetaPassword() {
    const input = document.getElementById('closed-beta-input');
    const errorEl = document.getElementById('closed-beta-error');
    const cardEl = document.getElementById('closed-beta-card');
    const submitBtn = document.getElementById('closed-beta-submit-btn');

    if (!input) return;
    const entered = input.value.trim();

    if (!entered) {
        if (errorEl) {
            errorEl.textContent = 'Please enter your tester passkey to continue.';
            errorEl.classList.remove('hidden');
        }
        if (cardEl) {
            cardEl.classList.remove('closed-beta-shake');
            void cardEl.offsetWidth;
            cardEl.classList.add('closed-beta-shake');
        }
        input.focus();
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
    }

    try {
        const computedHash = await Network.hashStringSHA256(entered);
        const targetHash = activeClosedBetaPasswordHash || Network.DEFAULT_BETA_PASSWORD_HASH;

        if (computedHash === targetHash) {
            // Password verified successfully! Remember authorization in browser storage
            try {
                localStorage.setItem(Network.CLOSED_BETA_LOCALSTORAGE_KEY, 'true');
            } catch (e) {}

            isClosedBetaAuthorized = true;
            hideClosedBetaModal();
            proceedWithBoot();
        } else {
            if (errorEl) {
                errorEl.textContent = 'Access Denied: Invalid beta tester passkey.';
                errorEl.classList.remove('hidden');
            }
            if (cardEl) {
                cardEl.classList.remove('closed-beta-shake');
                void cardEl.offsetWidth;
                cardEl.classList.add('closed-beta-shake');
            }
            input.value = '';
            input.focus();
        }
    } catch (e) {
        console.error("[Closed Beta] Verification error:", e);
        if (errorEl) {
            errorEl.textContent = 'Verification error. Please try again.';
            errorEl.classList.remove('hidden');
        }
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.style.opacity = '';
        }
    }
}

export function toggleClosedBetaPasswordVisibility() {
    const input = document.getElementById('closed-beta-input');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

export function lockClosedBeta() {
    try {
        localStorage.removeItem(Network.CLOSED_BETA_LOCALSTORAGE_KEY);
    } catch (e) {}
    isClosedBetaAuthorized = false;
    showClosedBetaModal();
}

export function proceedWithBoot() {
    try {
        if (typeof DevConsole !== 'undefined' && typeof DevConsole.init === 'function') {
            DevConsole.init();
        }
    } catch (e) {
        console.warn('DevConsole init error:', e);
    }
    if (typeof UI !== 'undefined' && typeof UI.startIntro === 'function') {
        UI.startIntro();
    } else if (typeof startIntro === 'function') {
        startIntro();
    } else if (typeof UI !== 'undefined' && typeof UI.showMainMenu === 'function') {
        UI.showMainMenu();
    } else if (typeof showMainMenu === 'function') {
        showMainMenu();
    }
    if (!isGameLoopRunning) {
        isGameLoopRunning = true;
        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(gameLoop);
        } else if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(gameLoop);
        }
    }
}

// Safe Boot Sequence
export async function bootGame() {
    try {
        if (typeof WebcraftStorage !== 'undefined' && typeof WebcraftStorage.migrateLegacySaveAndSettings === 'function') {
            WebcraftStorage.migrateLegacySaveAndSettings();
        }
    } catch (e) {}
    if (typeof document !== 'undefined') {
        tooltipEl = document.getElementById('item-tooltip') || document.getElementById('tooltip');
        initCanvasMouseListeners();
        initJukeboxFileInput();
        const quitBtn = document.getElementById('btn-quit-to-menu');
        if (quitBtn) {
            quitBtn.addEventListener('click', (e) => {
                e.preventDefault();
                quitToMenu();
            });
        }
    }
    if (typeof initCanvases === 'function') initCanvases();
    if (typeof loadSavedSettings === 'function') loadSavedSettings();
    try {
        if (typeof WebcraftStorage !== 'undefined' && typeof WebcraftStorage.getPerfWeatherSettings === 'function') {
            const pw = WebcraftStorage.getPerfWeatherSettings();
            if (typeof window !== 'undefined') {
                if (pw.performanceMode !== undefined && window.performanceMode === undefined) window.performanceMode = !!pw.performanceMode;
                if (pw.veinMinerEnabled !== undefined && window.veinMinerEnabled === undefined) window.veinMinerEnabled = !!pw.veinMinerEnabled;
                if (weatherSystem) {
                    if (pw.dynamicWeather !== undefined && typeof weatherSystem.setEnabled === 'function') weatherSystem.setEnabled(!!pw.dynamicWeather);
                    if (pw.weatherOverride && typeof weatherSystem.setOverride === 'function') weatherSystem.setOverride(pw.weatherOverride);
                }
            }
        }
        if (typeof window !== 'undefined' && typeof window.applyMixerToEngine === 'function') {
            window.applyMixerToEngine();
        }
    } catch (e) {}
    if (typeof updateSettingsUI === 'function') updateSettingsUI();
    if (typeof initEmeraldSystem === 'function') initEmeraldSystem();
    try {
        if (typeof DevConsole !== 'undefined' && typeof DevConsole.init === 'function') {
            DevConsole.init();
        }
    } catch (e) {}

    // Closed Beta Authorization Gate: verify access before displaying intro or starting loop
    try {
        const access = await checkClosedBetaAccess();
        if (access.allowed) {
            hideClosedBetaModal();
            proceedWithBoot();
        } else {
            showClosedBetaModal(access.passwordHash);
        }
    } catch (err) {
        console.warn("[Closed Beta] Access evaluation error, presenting modal:", err);
        showClosedBetaModal(Network.DEFAULT_BETA_PASSWORD_HASH);
    }
}

if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', bootGame);
    } else {
        bootGame();
    }
}

try { if (typeof checkClosedBetaAccess !== "undefined") window.checkClosedBetaAccess = checkClosedBetaAccess; } catch(e) {}
try { if (typeof showClosedBetaModal !== "undefined") window.showClosedBetaModal = showClosedBetaModal; } catch(e) {}
try { if (typeof hideClosedBetaModal !== "undefined") window.hideClosedBetaModal = hideClosedBetaModal; } catch(e) {}
try { if (typeof submitClosedBetaPassword !== "undefined") window.submitClosedBetaPassword = submitClosedBetaPassword; } catch(e) {}
try { if (typeof toggleClosedBetaPasswordVisibility !== "undefined") window.toggleClosedBetaPasswordVisibility = toggleClosedBetaPasswordVisibility; } catch(e) {}
try { if (typeof lockClosedBeta !== "undefined") window.lockClosedBeta = lockClosedBeta; } catch(e) {}
try { if (typeof proceedWithBoot !== "undefined") window.proceedWithBoot = proceedWithBoot; } catch(e) {}
try { if (typeof promptUploadMusic !== "undefined") window.promptUploadMusic = promptUploadMusic; } catch(e) {}
try { if (typeof initJukeboxFileInput !== "undefined") window.initJukeboxFileInput = initJukeboxFileInput; } catch(e) {}
try { if (typeof returnVinylToPlayer !== "undefined") window.returnVinylToPlayer = returnVinylToPlayer; } catch(e) {}
try { if (typeof jukebox !== "undefined") window.jukebox = jukebox; } catch(e) {}
try { if (typeof updateMusicPlayerHUD !== "undefined") window.updateMusicPlayerHUD = updateMusicPlayerHUD; } catch(e) {}
try { if (typeof ejectActiveJukebox !== "undefined") window.ejectActiveJukebox = ejectActiveJukebox; } catch(e) {}
try { if (typeof respawnDailyAnimals !== "undefined") window.respawnDailyAnimals = respawnDailyAnimals; } catch(e) {}
try { if (typeof handleEntityInteraction !== "undefined") window.handleEntityInteraction = handleEntityInteraction; } catch(e) {}
try { if (typeof updateSignHoverTooltip !== "undefined") window.updateSignHoverTooltip = updateSignHoverTooltip; } catch(e) {}
try { if (typeof hideSignHoverTooltip !== "undefined") window.hideSignHoverTooltip = hideSignHoverTooltip; } catch(e) {}
try { if (typeof applyPotionBuff !== "undefined") window.applyPotionBuff = applyPotionBuff; } catch(e) {}
try { if (typeof fireGrapplingHook !== "undefined") window.fireGrapplingHook = fireGrapplingHook; } catch(e) {}
try { if (typeof triggerTectonicPickCharge !== "undefined") window.triggerTectonicPickCharge = triggerTectonicPickCharge; } catch(e) {}
try { if (typeof useActiveGadget !== "undefined") window.useActiveGadget = useActiveGadget; } catch(e) {}

