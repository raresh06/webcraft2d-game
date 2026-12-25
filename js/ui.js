
// Barrel re-exports of crafting, shop, ads, subscriptions, and UI modules
export * from './crafting/recipes.js';
export * from './crafting/craftingmanager.js';
export * from './shop/shopconstants.js';
export * from './shop/adsmanager.js';
export * from './shop/subscriptionmanager.js';
export * from './shop/paymentmanager.js';
export * from './shop/shopmanager.js';
export * from './shop/shopui.js';
export * from './ui/toasts.js';
export * from './ui/standardcomponents.js';
export * from './ui/worldthumbnails.js';
export * from './ui/codex.js';
export * from './ui/bounties.js';
export * from './ui/waypoints.js';
export * from './ui/telemetry.js';
export * from './ui/soundmixer.js';

import { RECIPES, TECTONIC_FORGE_RECIPES, ANY_PLANKS_IDS, getRecipeCategory, getRecipesByCategory, getRecipesByStation, getRecipeByIdx, findRecipesByOutput, searchRecipes } from './crafting/recipes.js';
import { canFitItem, getItemCount, hasItem, consumeItem, getRecipeInputCount, hasRecipeInput, consumeRecipeInput, checkNearCraftingTable, checkNearTectonicForge, canCraftRecipe, craftItem, craftRecipe, craftTectonicForgeRecipe } from './crafting/craftingmanager.js';
import { getPlayerEmeralds, setPlayerEmeralds, addPlayerEmeralds, getPlayerTectoniteGems, setPlayerTectoniteGems, addPlayerTectoniteGems, performMineralRefine, purchaseCosmeticItem, equipCosmeticItem, getCosmeticPrice, getAtlasTrades, purchaseStoreBundle, toggleWishlistCosmetic, redeemPromoCode, saveOutfitPreset, loadOutfitPreset, randomizeCosmeticLoadout, resetCosmeticLoadout, getStoreReceipts, ShopManager } from './shop/shopmanager.js';
import { showToast, showKaelArrivalBanner, showKaelDepartureBanner } from './ui/toasts.js';
import {
    IDS, ID_NAMES, TILE_SIZE, WORLD_WIDTH, WORLD_HEIGHT, currentWorldSize,
    Player, Zombie, Pig, Chicken, Sheep, Creeper, Scorpion, Cow, Pigeon, Parrot, AtlasExplorer, Gloomstalker,
    generateWorld, getInitialSpawnPoint, drawCharacter, drawPlayerPreview, drawFrontCharacter,
    startPlayerPreviewWalk, ensureDesertScorpions, ensureTreeWoodNonCollidable, sanitizeTreeWoodCollision,
    setEngineNonCollidableTreeWood,
    textures, getPlayerCaveSkyOpacity, getWorldSurfaceY, getActiveBiomeAt, isNonSurfaceBlock,
    setEngineWorld, setEngineBgWorld, setEnginePlayer, setEngineSurfaceHeights,
    setEngineInventory, setEngineEquippedArmor, setEngineEntities, setEngineFluids,
    setEngineFurnaces, setEngineJukeboxes, setEngineChests, setEngineDroppedItems, setEngineState,
    setEngineTimeOfDay, setEngineDayCount, setEngineFrameCount, setEngineCurrentWorldId,
    setEngineCurrentDifficulty, setEngineIsMultiplayer, setEngineCurrentMpRoom,
    setEngineCropGrowthQueue, setEngineSaplingGrowthQueue, setEngineDirtToGrassQueue, setEngineSnowRegrowthQueue,
    setEngineCurrentMpWorldName, setEngineRemotePlayers, setEngineIsSleeping,
    setEngineIsBackgroundBuildMode, setMinimapShape, setEngineIsInventoryOpen, setSelectedHotbarIndex as setEngineSelectedHotbarIndex,
    setEngineAccentColor, drawTimeClock, drawPlayerHead,
    buildFullOffscreenMap, renderWorldMapLoop,
    setIsWorldMapOpen, setMapPan, setMapZoom,
    generateMenuWorld, menuWorldInitialized, drawMenuBackground, dismissBootLoadingScreen,
    setWorldDimensions, getMaxAnimals,
    getTotalArmorDefense, getArmorDamageReductionRatio, isArmor, getArmorSlotIndex, ensureArmorDurability,
    TOOL_DURABILITY, ARMOR_DURABILITY, FPS_CAP_OPTIONS, diffDescriptions, DIFFICULTIES,
    LATEST_PATCH_NOTES, UPDATE_HISTORY_LOGS, getFpsCapText, signs, setEngineSigns,
    EXPANSION_ACHIEVEMENTS, DIAMOND_TO_TECTONITE_MAP, BIOMES, WEATHER_TYPES,
    worldBiomes, setEngineWorldBiomes, setEngineFpsCap, fabulousConfig,
    DEFAULT_FABULOUS_CONFIG, FABULOUS_PRESETS, applyFabulousPreset, setFabulousConfig
} from './engine.js';

import {
    registerWebcraftAccount, loginWebcraftAccount, loginAsGuest, logoutWebcraftAccount,
    saveUserProfileToCloud, getUserProfileFromCloud,
    addFriendByTag, sendFriendRequestByTag, fetchIncomingFriendRequests,
    acceptFriendRequestByTag, declineFriendRequestByTag,
    removeFriendByTag, fetchFriendsProfiles, validateWebcraftTag, normalizeWebcraftTag,
    startPresenceHeartbeat, stopPresenceHeartbeat,
    syncSign, syncSignDelete,
    saveProfileCustomizationToCloud, listenToFriendsProfiles
} from './network.js';
import {
    COSMETIC_CATEGORIES, COSMETICS_CATALOG, getCosmeticItem, getCosmeticsByCategory,
    getDefaultCustomization, isCosmeticUnlocked
} from './cosmeticscatalog.js';
import * as Gamepad from './gamepad.js';
import { jukebox, getAudioTrack, saveAudioTrack, deleteAudioTrack } from './jukebox.js';
import { RiftExplorerSpawner } from './riftexplorerspawner.js';
import {
    getPixelIconSvg,
    getPixelEmeraldSvg as getPixelEmeraldSvgDef,
    getPixelTectoniteGemSvg as getPixelTectoniteGemSvgDef,
    getPixelPadlockSvg as getPixelPadlockSvgDef,
    getPixelWarningSvg as getPixelWarningSvgDef,
    getPixelSearchSvg as getPixelSearchSvgDef,
    getPixelCheckSvg as getPixelCheckSvgDef,
    getPixelPinSvg as getPixelPinSvgDef,
    getPixelResetSvg as getPixelResetSvgDef,
    getPixelTrophySvg as getPixelTrophySvgDef,
    getPixelCloseSvg as getPixelCloseSvgDef,
    getPixelSproutSvg as getPixelSproutSvgDef,
    getPixelIngotSvg as getPixelIngotSvgDef,
    getPixelDiamondSvg as getPixelDiamondSvgDef,
    getPixelCrownSvg as getPixelCrownSvgDef,
    getPixelCodexSvg,
    getPixelBountiesSvg,
    getPixelWaypointsSvg,
    getPixelTelemetrySvg,
    getPixelWeatherSvg,
    getPixelGadgetsSvg,
    getPixelAudioSvg,
    getPixelForgeSvg,
    getPixelBiomeSvg
} from './icons/pixelicons.js';
import {
    updateToggleBtnState,
    updatePresetTabsState,
    renderStandardOptionRow,
    renderStandardToggleRow,
    renderStandardButton,
    renderStandardModal,
    releaseMenuFocusToGame,
    clearInputKeysState
} from './ui/standardcomponents.js';
import { generateProceduralThumbnail, captureWorldThumbnail } from './ui/worldthumbnails.js';
import {
    getCodexProgress, getCodexSaveState, loadCodexSaveState,
    discoverCodexEntry, onBiomeVisited, switchCodexTab, filterCodexSearch,
    filterCodexStatus, selectCodexEntry, openCodex, closeCodex, toggleCodex
} from './ui/codex.js';
import {
    getBountiesState, getBountiesSaveState, loadBountiesSaveState,
    getUnclaimedBountyCount, updateBountyBadges, trackBountyEvent,
    rerollBounty, claimBountyReward, filterBountiesCategory,
    renderBountiesBoard, openBounties, closeBounties, toggleBounties
} from './ui/bounties.js';
import {
    WAYPOINT_COLORS, WAYPOINT_ICONS, getWaypointsForWorld,
    exportWaypointsState, importWaypointsState, createWaypoint,
    createWaypointAtPlayer, editWaypoint, deleteWaypoint, togglePinWaypoint,
    locateWaypointOnMap, teleportToWaypoint, selectWaypointColor,
    fillWaypointFromPlayer, startEditWaypoint, cancelWaypointEdit,
    saveWaypointFromForm, createWaypointFromForm, openWaypoints,
    closeWaypoints, toggleWaypoints, updateHudCompassBar, drawWaypointsOnMap
} from './ui/waypoints.js';
import {
    getCareerStats, recordCareerStat, setCareerStatMax, resetCareerStats,
    exportCareerStats, loadCareerStatsFromData, startSessionTimer,
    getSessionDurationSeconds, formatDurationCompact, isTelemetryOverlayEnabled,
    toggleTelemetryOverlay, updateTelemetryOverlay, switchTelemetryTab,
    renderTelemetryDashboard, openTelemetryModal, closeTelemetryModal, toggleTelemetryModal
} from './ui/telemetry.js';
import {
    BIOME_DISPLAY_META, getAudioMixerState, applyMixerToEngine,
    openSoundMixer, closeSoundMixer, toggleSoundMixer,
    setAudioChannelVolume, toggleAudioChannelMute, toggleWeatherAudio,
    toggleMixerFootsteps, triggerBiomeEntryBanner, resetBiomeBannerHistory,
    updateHudBuffBar, quickSortInventoryUI, quickStackChestUI
} from './ui/soundmixer.js';
import {
    getWorldData, setWorldData, removeWorldData, hasWorldData,
    hasWorldDataSync, getThumbnail, setThumbnail, removeThumbnail,
    migrateLocalStorageWorlds, thumbnailCache
} from './storage.js';

export const INVENTORY_SIZE = 28;
export const SKIN_W = 16;
export const SKIN_H = 32;
export let playerSkinData = new Array(SKIN_W * SKIN_H).fill(null);
export let currentUserProfile = null;
export function setCurrentUserProfile(profile) { currentUserProfile = profile; }
export let currentAuthTab = 'signup';
export let authModalHasBeenDismissedThisSession = false;
// =============================================================================
// WEBCRAFT 2D - UI MODULE (ui.js)
// DOM Event Listeners, Inventory, Crafting, Aseprite Skin Maker & Menus
// =============================================================================

export let STATE = 'MENU';
export let timeOfDay = 0;
export let dayCount = 1;
export let frameCount = 0;
export let showClouds = true;
export let showDebug = false;
export let autoJumpEnabled = true;
export let introEnabled = typeof localStorage !== 'undefined' ? localStorage.getItem('swc_intro_enabled') !== 'false' : true;
export let graphicsMode = 'advanced';
export let advancedGraphics = true;
export let fabulousGraphics = false;
export let introPhase = 0;
export let introTimer = null;
export let currentWorldId = null;
export let selectedDiffChoice = 'normal';
export let currentDifficulty = 'normal';
export let settingsPreviousState = 'MENU';
export { currentWorldSize };
export let selectedWorldSizeChoice = 'small';
export let selectedMpWorldSize = 'small';
export let isMultiplayer = false;
export let currentMpRoom = null;
export let currentMpWorldName = null;
export let playerName = '';
export let remotePlayers = {};
export let isSleeping = false;
export let sleepWakeVersion = 0;
export let mpPeerIds = new Set();
export let lastWorldSyncTime = 0;
export let lastWorldStateTimestamp = 0;
export let mpPlayerSyncPending = false;
export let mpPlayerSyncQueued = false;
export let mpWorldSyncPending = false;
export let lastSentSkinData = null;
export let currentAutosaveBroadcastId = null;
export let pendingDropRequest = null;
export let mpUnsubscribers = [];

export let world = null;
export let bgWorld = null;
export let player = null;
export let surfaceHeights = [];
export let inventory = new Array(28).fill(null);
export let hotbarSize = 9;
export let selectedHotbarIndex = 0;
export let equippedArmor = [null, null, null, null];
export let entities = [];
export let mobs = [];
export let droppedItems = [];
export let activeProjectiles = [];
export let fallingBlocks = [];
export let particles = [];
export let floatingTexts = [];
export let clouds = [];
export let lightMap = [];
export let fluids = new Map();
export let furnaces = [];
export let jukeboxes = [];
export let openedFurnace = null;
export let chests = new Map();
export let openedChest = null;
export let isInventoryOpen = false;
export let hotbarWheelLockUntil = 0;
export let heldItemIndex = -1;
export let heldItemObj = null;
export let heldItemDraggedOutside = false;

export function setOpenedFurnace(f) {
    openedFurnace = f;
    if (typeof window !== 'undefined') window.openedFurnace = f;
}
try { if (typeof window !== 'undefined') window.setOpenedFurnace = setOpenedFurnace; } catch(e) {}

export function setOpenedChest(c) {
    openedChest = c;
    if (typeof window !== 'undefined') window.openedChest = c;
}
try { if (typeof window !== 'undefined') window.setOpenedChest = setOpenedChest; } catch(e) {}

export function setSelectedHotbarIndex(idx) {
    if (selectedHotbarIndex !== idx) {
        if (typeof window !== 'undefined' && window.miningTarget) {
            window.miningTarget.progress = 0;
            window.miningTarget.toolId = null;
            window.miningTarget.slotIndex = idx;
        }
    }
    selectedHotbarIndex = idx;
    if (typeof setEngineSelectedHotbarIndex === 'function') setEngineSelectedHotbarIndex(idx);
    if (typeof window !== 'undefined') window.selectedHotbarIndex = idx;
    if (typeof window !== 'undefined' && window.setMainSelectedHotbarIndex) {
        window.setMainSelectedHotbarIndex(idx);
    }
}
try { if (typeof window !== 'undefined') window.setSelectedHotbarIndex = setSelectedHotbarIndex; } catch(e) {}

export function setHeldItemObj(obj) {
    heldItemObj = obj;
    if (typeof window !== 'undefined') window.heldItemObj = obj;
    const dragEl = document.getElementById('dragged-item-container');
    const dImg = document.getElementById('dragged-item-img');
    const dCount = document.getElementById('dragged-item-count');
    if (heldItemObj) {
        if (dImg && textures[heldItemObj.id]) dImg.src = textures[heldItemObj.id].src;
        if (dCount) dCount.innerText = heldItemObj.count > 1 ? heldItemObj.count : '';
        if (dragEl) {
            dragEl.style.display = 'block';
            if (typeof window !== 'undefined' && window.mouse && window.mouse.clientX !== undefined) {
                dragEl.style.left = (window.mouse.clientX - 20) + 'px';
                dragEl.style.top = (window.mouse.clientY - 20) + 'px';
            }
        }
    } else {
        if (dragEl) dragEl.style.display = 'none';
    }
    if (typeof window !== 'undefined' && window.setMainHeldItemObj) {
        window.setMainHeldItemObj(obj);
    }
}
try { if (typeof window !== 'undefined') window.setHeldItemObj = setHeldItemObj; } catch(e) {}
export function setUIState(newState) {
    STATE = newState;
    if (typeof window !== 'undefined') window.STATE = newState;
    if (typeof setEngineState === 'function') setEngineState(newState);
}
try { if (typeof window !== 'undefined') window.setUIState = setUIState; } catch(e) {}
export let nonCollidableTreeWood = new Set();
export let saplingGrowthQueue = new Map();
export let cropGrowthQueue = new Map();
export let dirtToGrassQueue = new Map();
export let snowRegrowthQueue = new Map();
export let isBackgroundBuildMode = false;
export let keepInventory = false;
export let editingSkinId = null;
export let fpsCap = typeof localStorage !== 'undefined' ? parseInt(localStorage.getItem('swc_fps_cap') || '120', 10) : 120;
if (!FPS_CAP_OPTIONS.includes(fpsCap)) fpsCap = 120;
export let touchControlsMode = (typeof localStorage !== 'undefined' && ['auto', 'on', 'off'].includes(localStorage.getItem('swc_touch_controls')))
    ? localStorage.getItem('swc_touch_controls')
    : 'auto';
export const AUTOSAVE_INTERVALS = [
    { seconds: 30, ms: 30000, label: '30 Seconds' },
    { seconds: 60, ms: 60000, label: '1 Minute' },
    { seconds: 300, ms: 300000, label: '5 Minutes' },
    { seconds: 600, ms: 600000, label: '10 Minutes' }
];
export let autosaveInterval = 60; // in seconds, default 1 minute
export let lastFrameTime = 0;
export let lastRenderTime = 0;
export let whatsNewShownThisLoad = false;
export let whatsNewStartupEnabled = typeof localStorage !== 'undefined' ? (localStorage.getItem('swc_whats_new_startup_enabled') !== 'false') : true;
export let introPhaseLockUntil = 0;
export let hotbarPopupTimeout = null;
export let lastHotbarItemId = null;
export let caveSkyOpacity = 0;
export let currentFps = 60;
export let frameDeltaMs = 16.6;
export let physicsAccumulator = 0;
export let keys = {};
export let mouse = { x: 0, y: 0, clientX: 0, clientY: 0, down: false, rightDown: false, worldX: 0, worldY: 0 };
export let camera = { x: 0, y: 0 };
export let isWorldMapOpen = false;
export let mapPanX = 0;
export let mapPanY = 0;
export let mapZoom = 1;
export let isMapDragging = false;
export let mapDragStartX = 0;
export let mapDragStartY = 0;
export let mapDragOriginPanX = 0;
export let mapDragOriginPanY = 0;
export let mapHoverTileX = -1;
export let mapHoverTileY = -1;
export let mapAnimFrameId = null;
export let mapEventsInitialized = false;

export function startGameplay() {
    if (typeof window !== 'undefined' && typeof window.startGameplay === 'function' && window.startGameplay !== startGameplay) {
        return window.startGameplay();
    }
}
export function pauseGame() {
    if (typeof window !== 'undefined' && typeof window.pauseGame === 'function' && window.pauseGame !== pauseGame) {
        return window.pauseGame();
    }
}
export function resumeGame() {
    if (typeof window !== 'undefined' && typeof window.resumeGame === 'function' && window.resumeGame !== resumeGame) {
        return window.resumeGame();
    }
}
export function closeForegroundScreen() {
    if (typeof window !== 'undefined' && typeof window.closeForegroundScreen === 'function' && window.closeForegroundScreen !== closeForegroundScreen) {
        return window.closeForegroundScreen();
    }
}
export function playSound(type, options = {}) {
    if (typeof window !== 'undefined' && typeof window.playSound === 'function' && window.playSound !== playSound) {
        return window.playSound(type, options);
    }
}
export function syncMultiplayerWorldState(force = false) {
    if (typeof window !== 'undefined' && typeof window.syncMultiplayerWorldState === 'function' && window.syncMultiplayerWorldState !== syncMultiplayerWorldState) {
        return window.syncMultiplayerWorldState(force);
    }
}
export function syncLocalPlayerState(force = false) {
    if (typeof window !== 'undefined' && typeof window.syncLocalPlayerState === 'function' && window.syncLocalPlayerState !== syncLocalPlayerState) {
        return window.syncLocalPlayerState(force);
    }
}
export function isMultiplayerAuthority() {
    if (typeof window !== 'undefined' && typeof window.isMultiplayerAuthority === 'function' && window.isMultiplayerAuthority !== isMultiplayerAuthority) {
        return window.isMultiplayerAuthority();
    }
    return false;
}
export function dropItemForWorld(itemId, x, y, count = 1) {
    if (typeof window !== 'undefined' && typeof window.dropItemForWorld === 'function' && window.dropItemForWorld !== dropItemForWorld) {
        return window.dropItemForWorld(itemId, x, y, count);
    }
}

    export const GAME_VERSION = '0.1.6';
    export const DISPLAY_VERSION = '0.1.6';
    export const GAME_BUILD = 'webcraft2d-beta-0.1.6';

    export function updateVersionLabels() {
        if (typeof document === 'undefined') return;
        const versionLabel = document.getElementById('game-version-label');
        if (versionLabel) versionLabel.innerHTML = `<a href="https://github.com/raresh06/webcraft2d-game" target="_blank" rel="noopener noreferrer" class="game-github-link text-white hover:text-amber-300 transition-colors" title="Visit Webcraft2D on GitHub">Webcraft2D</a> Beta v${DISPLAY_VERSION}`;
    }

    updateVersionLabels();

    export const SPLASH_TEXTS = [
        // Classic & Smart Sandbox
        'Multiplayer!',
        'Now with extra pixels!',
        'Creepers hate this trick!',
        'Mine responsibly!',
        '100% blocky!',
        'Probably not a feature!',
        'Build something legendary!',
        'Diamonds await the bold!',
        'The night is full of surprises!',
        'Craft. Explore. Survive.',
        'No trees were harmed in the making!',
        'Powered by vanilla canvas!',
        'Never dig straight down... seriously!',
        'Climbing the ladder of success!',
        'A certified Webcraft classic!',
        'No wifi? Still crafting.',
        'Mining at 3 AM hits different!',
        'Peak 2D voxel sandbox!',
        'Built with coffee and code!',
        'Water buckets: the ultimate life insurance!',
        'Punching trees builds true character!',
        'Torches keep the nightmares away!',
        'Always carry spare wooden pickaxes!',
        'The cake restores six hunger points!',
        'The floor is literally lava at layer 55!',
        'Press F3 for existential coordinates!',
        'Quantum tunneling through 1-block steps!',
        'Gravity: optional for trees, mandatory for sand!',
        'Stacking blocks since the dawn of the browser!',
        'Cartography: turning darkness into knowledge!',
        'An ocean of stars above, stone below!',
        'Listen closely to the cavern ambiance...',
        'Crafting your destiny, one pixel at a time!',
        '2D world, infinite imagination!',
        'Ancient secrets buried deep underground!',
        'The stars align for the intrepid traveler!',
        'A masterpiece of retro block charm!',
        'Never leave home without a crafting table!',
        'One small step for Steve, one giant leap for block-kind!',
        'Legendary expeditions begin with a wooden sword!',
        'Redstone logic is Turing complete!',
        'Keep your swords sharp and your torches bright!',
        'Beware of low-hanging cavern stalactites!',
        'Look both ways before crossing a ravine!',
        'Pigs fly only when launched by pistons!',
        'Furnaces running at maximum thermal efficiency!',
        'Sun rises in the east... check your compass!',
        'Sleep tight, do not let the zombies bite!',
        'Emeralds: the universal currency of the realm!',
        '0% assembly, 100% pure canvas rendering!',
        'Written entirely with semicolons!',
        'Git commit -m "placed more torches"!',
        'Stack overflow in the double chest!',
        'Cache hit: found coal right near the surface!',
        'Schrödinger\'s Creeper is both behind you and not!',
        'Newton discovered gravity by dropping sand!',
        'Do androids dream of electric creepers?',
        'There is no spoon, only an iron shovel!',
        'It\'s dangerous to go alone, take this pickaxe!',
        'All your base are belong to us!',
        'May the force of gravity be with you!',
        'A wizard is never late, he respawns on time!',
        'Fly, you fools... unless you have feather boots!',
        'One does not simply walk into the Nether!',
        'To infinity and bedrock!',
        'Houston, we have placed a torch!',
        'Winter is coming: craft some leather armor!',
        'I see friendly sheep!',
        'I am the one who knocks... on wooden doors!',
        'Say my name: Atlas Frontier Surveyor!',
        'Elementary, my dear Explorer!',
        'E = mc-squared: Energy equals Mining times Crafting!',
        // Clever Rock, Alternative & Musical Culture Nods
        'It starts with one block...',
        'Crawling in the deep caverns!',
        'In the end, every diamond matters!',
        'One step closer to bedrock!',
        'Waiting for the sunrise that never comes!',
        'Breaking the habit of digging straight down!',
        'Somewhere I belong... in a stone fortress!',
        'What I\'ve done with cobblestone!',
        'From the inside of the dungeon!',
        'Faint footsteps in the dark...',
        'Bleed it out on a desert cactus!',
        'Never given up on finding diamonds!',
        'Burn it down with flint and steel!',
        'Heavy is the crown of golden helmets!',
        'Papercut from an enchanted book!',
        'Points of authority in the village!',
        'Lost in the echo of the caves!',
        'Numb to the creeper explosions!',
        'A place for my head... on a red bed!',
        'Castle of glass and obsidian!',
        'Another one bites the dust block!',
        'Under pressure at the world boundary!',
        'Bohemian rhapsody in 2D!',
        'Don\'t stop me now, I\'m mining!',
        'Highway to the deepest cavern!',
        'Back in black obsidian armor!',
        'Thunderstruck by a mountain storm!',
        'For those about to craft, we salute you!',
        'Smells like teen spirit and gunpowder!',
        'Come as you are, bring your pickaxe!',
        'Master of puppets and skeleton archers!',
        'Enter Sandman: sleep through the night!',
        'Fade to black when daylight fades!',
        'Nothing else matters except surviving!',
        'Comfortably numb in a warm water spring!',
        'Wish you were here exploring dungeons!',
        'Another brick in the castle wall!',
        'Time is ticking on the tectonic clock!',
        'Clint Eastwood with an infinity bow!',
        'Feel Good Inc. in the canopy treehouse!',
        'Harder, better, faster, stronger pickaxes!',
        'Around the world in 256 chunks!',
        'Seven nation army couldn\'t siege this fortress!',
        'Sweet child o\' mine in a fortified bunker!',
        'Welcome to the jungle biome!',
        'Paint it black like raw coal ore!',
        'Don\'t stop believin\' in cave diamonds!',
        'Stairway to heaven built out of cobblestone!',
        'Kashmir desert temple expeditions!',
        'Whole lotta love for underground loot!',
        'Knockin\' on heaven\'s oak door!',
        'Iron Man armor fully forged!',
        'Paranoid about cavern ambient noises!',
        'War pigs grazing peacefully on the hill!',
        'Dream on until the sun rises!',
        'Livin\' on a prayer with half a heart!',
        'You give love a bad name, Creeper!',
        'Crazy train riding down the mineshaft track!',
        'Bark at the full moon!',
        'Symphony of destruction with ten TNT blocks!',
        'Holy wars and the quest for emeralds!',
        'Roxanne, don\'t put on the redstone light!',
        'Every breath you take, the Gloomstalker watches!',
        'Message in a glass bottle!',
        'Fortunate son with a diamond shovel!'
    ];
    export let lastSplashText = '';

    export function setRandomSplashText() {
        const splash = document.getElementById('menu-splash');
        if (!splash || SPLASH_TEXTS.length === 0) return;
        let nextSplash = SPLASH_TEXTS[Math.floor(Math.random() * SPLASH_TEXTS.length)];
        while (SPLASH_TEXTS.length > 1 && nextSplash === lastSplashText) {
            nextSplash = SPLASH_TEXTS[Math.floor(Math.random() * SPLASH_TEXTS.length)];
        }
        lastSplashText = nextSplash;
        splash.innerText = nextSplash;

        // Dynamic font-size scaling: keep text bold, readable, and properly proportioned around the corner
        if (nextSplash.length > 40) {
            splash.style.fontSize = '23px';
        } else if (nextSplash.length > 25) {
            splash.style.fontSize = '26px';
        } else {
            splash.style.fontSize = '29px';
        }
    }

    setRandomSplashText();

    // ==========================================
    // KEYBINDS & SETTINGS CONFIGURATION
    // ==========================================
    export const DEFAULT_KEYBINDS = {
        left: 'a',
        right: 'd',
        jump: ' ',
        down: 's',
        inventory: 'e',
        map: 'm',
        drop: 'x',
        chat: 't',
        debug: 'f3',
        telemetry: 'f3',
        vault: 'c',
        codex: 'k',
        bounties: 'q',
        waypoints: 'p',
        sort_inv: 'r',
        gadget: 'g',
        bg_build: 'b',
        devconsole: 'f7',
        achievements: 'l',
        offhand: 'f',
        slot1: '1',
        slot2: '2',
        slot3: '3',
        slot4: '4',
        slot5: '5',
        slot6: '6',
        slot7: '7',
        slot8: '8',
        slot9: '9'
    };

    export let KEYBINDS = Object.assign({}, DEFAULT_KEYBINDS);
    export let rebindingAction = null;
    export let rebindingBtnEl = null;

    export let masterVolume = 0.8;
    export let sfxVolume = 0.8;
    export let uiVolume = 0.5;
    export let isAudioMuted = false;
    export let footstepsEnabled = true;

    export let scrollSensitivity = 1;
    export let invertScrollWheel = false;
    export let hotbarWrapAround = true;
    export let showItemPopups = true;
    export let showScreenShake = true;
    export let showVignette = true;
    export let showHeatShimmer = true;
    export let showBiomeGrading = true;
    export let minimapShape = 'circle'; // 'square' | 'circle'
    export let showControlHints = true;
    export let performanceMode = false;
    export let dynamicWeatherEnabled = true;
    export let veinMinerEnabled = true;

    export const DEFAULT_ACCENT_COLOR = '#ffd34d';
    export let currentAccentColor = DEFAULT_ACCENT_COLOR;
    export let currentAccentName = 'Gold';

    export const ACCENT_PRESETS = {
        '#ffd34d': 'Gold',
        '#00e5ff': 'Diamond',
        '#00e676': 'Emerald',
        '#ff3d00': 'Redstone',
        '#d500f9': 'Amethyst',
        '#ff9100': 'Copper',
        '#2979ff': 'Lapis',
        '#e0e0e0': 'Iron'
    };

    export function hexToRgb(hex) {
        hex = (hex || '').replace('#', '');
        if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
        if (hex.length !== 6) return { r: 255, g: 211, b: 77 };
        const num = parseInt(hex, 16);
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    export function rgbToHex(r, g, b) {
        const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
        return '#' + [clamp(r), clamp(g), clamp(b)].map(c => c.toString(16).padStart(2, '0')).join('');
    }

    export function adjustBrightness(hex, factor) {
        const { r, g, b } = hexToRgb(hex);
        if (factor > 0) {
            return rgbToHex(r + (255 - r) * factor, g + (255 - g) * factor, b + (255 - b) * factor);
        } else {
            return rgbToHex(r * (1 + factor), g * (1 + factor), b * (1 + factor));
        }
    }

    export function getAccentPalette(baseHex) {
        const rgb = hexToRgb(baseHex);
        return {
            base: baseHex,
            light: adjustBrightness(baseHex, 0.45),
            dark: adjustBrightness(baseHex, -0.22),
            darker: adjustBrightness(baseHex, -0.48),
            glow: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.55)`,
            rgb: `${rgb.r}, ${rgb.g}, ${rgb.b}`
        };
    }

    // Pre-rendered 160x160 pixel-art stepped circular bezel for circular minimap mode
    export const cachedMinimapCircleBezelCanvas = document.createElement('canvas');
    cachedMinimapCircleBezelCanvas.width = 160;
    cachedMinimapCircleBezelCanvas.height = 160;

    export function buildMinimapCircleBezel() {
        if (!cachedMinimapCircleBezelCanvas) return;
        const bezelCtx = cachedMinimapCircleBezelCanvas.getContext('2d');
        bezelCtx.clearRect(0, 0, 160, 160);
        bezelCtx.imageSmoothingEnabled = false;

        const palette = getAccentPalette(currentAccentColor);
        const bCx = 80, bCy = 80;
        const rShadowSq = 80 * 80;
        const rOuterSq = 78 * 78;
        const rInnerSq = 69 * 69;
        const rWellSq = 67 * 67;

        for (let py = -80; py < 80; py += 2) {
            for (let px = -80; px < 80; px += 2) {
                const dSq = px * px + py * py;
                if (dSq <= rShadowSq && dSq >= rWellSq) {
                    let color;
                    if (dSq > rOuterSq) {
                        color = '#080a0c'; // Outermost deep black rim
                    } else if (dSq <= rInnerSq) {
                        color = '#0a0d10'; // Sunken pitch-black well rim
                    } else if (px < -26 && py < -26) {
                        color = palette.light; // Top-left bright accent glint
                    } else if (px + py < -16) {
                        color = palette.base; // Rich accent highlight bevel
                    } else if (px + py < 12 && (px < 0 || py < 0)) {
                        color = palette.dark; // Transition bevel
                    } else if (px + py > 24) {
                        color = '#080a0c'; // Bottom-right deep black shadow
                    } else if (px + py > 12) {
                        color = '#111418'; // Deep charcoal black
                    } else {
                        color = '#1c2127'; // Dark obsidian black body
                    }
                    bezelCtx.fillStyle = color;
                    bezelCtx.fillRect(bCx + px, bCy + py, 2, 2);
                }
            }
        }
    }

    export function applyAccentColor(hex, name = null) {
        if (!hex || !hex.startsWith('#') || (hex.length !== 4 && hex.length !== 7)) {
            hex = DEFAULT_ACCENT_COLOR;
        }
        if (hex.length === 4) {
            hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
        }
        hex = hex.toLowerCase();
        currentAccentColor = hex;
        currentAccentName = name || ACCENT_PRESETS[hex] || 'Custom';

        if (typeof window !== 'undefined') {
            window.currentAccentColor = hex;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('accentColor', hex);
        }
        if (typeof setEngineAccentColor === 'function') {
            setEngineAccentColor(hex);
        }

        const palette = getAccentPalette(hex);
        const root = typeof document !== 'undefined' ? document.documentElement : null;
        if (root && root.style) {
            root.style.setProperty('--mc-accent-color', palette.base);
            root.style.setProperty('--mc-accent-light', palette.light);
            root.style.setProperty('--mc-accent-dark', palette.dark);
            root.style.setProperty('--mc-accent-darker', palette.darker);
            root.style.setProperty('--mc-accent-glow', palette.glow);
            root.style.setProperty('--mc-accent-rgb', palette.rgb);
        }

        buildMinimapCircleBezel();

        if (typeof drawTimeClock === 'function') {
            const curTime = (typeof timeOfDay !== 'undefined') ? timeOfDay : ((typeof window !== 'undefined' && window.timeOfDay !== undefined) ? window.timeOfDay : 0.25);
            drawTimeClock(curTime);
        }

        // Update settings button preview
        const preview = document.getElementById('settings-accent-preview');
        if (preview) preview.style.backgroundColor = hex;
        const label = document.getElementById('settings-accent-label');
        if (label) label.innerText = currentAccentName;

        // Update popover inputs
        const nPicker = document.getElementById('accent-native-picker');
        if (nPicker) nPicker.value = hex;
        const hInput = document.getElementById('accent-hex-input');
        if (hInput && document.activeElement !== hInput) hInput.value = hex.toUpperCase();
    }

    export function setCustomAccentColor(val) {
        if (!val) return;
        if (!val.startsWith('#')) val = '#' + val;
        if (val.length === 7) {
            applyAccentColor(val, ACCENT_PRESETS[val.toLowerCase()] || 'Custom');
            saveCurrentSettings();
        }
    }

    export function applyAccentPreset(hex, name) {
        applyAccentColor(hex, name);
        saveCurrentSettings();
    }

    export function resetAccentColor() {
        applyAccentColor(DEFAULT_ACCENT_COLOR, 'Gold');
        saveCurrentSettings();
        showToast('Accent color reset to default Gold.');
    }

    export function toggleAccentColorPicker(e) {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        const pop = document.getElementById('accent-color-popover');
        if (!pop) return;
        const isHidden = pop.classList.contains('hidden');
        if (isHidden) {
            applyAccentColor(currentAccentColor, currentAccentName);
            pop.classList.remove('hidden');
        } else {
            pop.classList.add('hidden');
        }
    }

    export function closeAccentColorPicker() {
        const pop = document.getElementById('accent-color-popover');
        if (pop) pop.classList.add('hidden');
    }

    export function loadSavedSettings() {
        try {
            const rawBinds = localStorage.getItem('webcraft_keybinds');
            if (rawBinds) {
                const parsedBinds = JSON.parse(rawBinds);
                const legacyVaultKey = String.fromCharCode(97, 115, 116, 114, 97, 108);
                if (parsedBinds && typeof parsedBinds === 'object') {
                    if (parsedBinds[legacyVaultKey] && !parsedBinds.vault) {
                        parsedBinds.vault = parsedBinds[legacyVaultKey];
                    }
                    delete parsedBinds[legacyVaultKey];
                    if (parsedBinds.bounties === undefined && parsedBinds.drop === 'q') {
                        parsedBinds.drop = 'x';
                    }
                    KEYBINDS = Object.assign({}, DEFAULT_KEYBINDS, parsedBinds);
                    if (typeof window !== 'undefined') window.KEYBINDS = KEYBINDS;
                }
            }

            const rawSettings = localStorage.getItem('webcraft_settings');
            if (rawSettings) {
                const s = JSON.parse(rawSettings);
                if (s.masterVolume !== undefined) { masterVolume = s.masterVolume; if (typeof window !== 'undefined') window.masterVolume = s.masterVolume; }
                if (s.sfxVolume !== undefined) { sfxVolume = s.sfxVolume; if (typeof window !== 'undefined') window.sfxVolume = s.sfxVolume; }
                if (s.uiVolume !== undefined) { uiVolume = s.uiVolume; if (typeof window !== 'undefined') window.uiVolume = s.uiVolume; }
                if (s.isAudioMuted !== undefined) { isAudioMuted = s.isAudioMuted; if (typeof window !== 'undefined') window.isAudioMuted = s.isAudioMuted; }
                if (s.footstepsEnabled !== undefined) { footstepsEnabled = s.footstepsEnabled; if (typeof window !== 'undefined') window.footstepsEnabled = s.footstepsEnabled; }
                if (s.scrollSensitivity !== undefined) { scrollSensitivity = s.scrollSensitivity; if (typeof window !== 'undefined') window.scrollSensitivity = s.scrollSensitivity; }
                if (s.invertScrollWheel !== undefined) { invertScrollWheel = s.invertScrollWheel; if (typeof window !== 'undefined') window.invertScrollWheel = s.invertScrollWheel; }
                if (s.hotbarWrapAround !== undefined) { hotbarWrapAround = s.hotbarWrapAround; if (typeof window !== 'undefined') window.hotbarWrapAround = s.hotbarWrapAround; }
                if (s.showItemPopups !== undefined) { showItemPopups = s.showItemPopups; if (typeof window !== 'undefined') window.showItemPopups = s.showItemPopups; }
                if (s.showScreenShake !== undefined) { showScreenShake = s.showScreenShake; if (typeof window !== 'undefined') window.showScreenShake = s.showScreenShake; }
                if (s.showVignette !== undefined) { 
                    showVignette = s.showVignette; 
                    if (typeof window !== 'undefined') { window.showVignette = s.showVignette; if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showVignette', s.showVignette); }
                }
                if (s.showHeatShimmer !== undefined) { 
                    showHeatShimmer = s.showHeatShimmer; 
                    if (typeof window !== 'undefined') { window.showHeatShimmer = s.showHeatShimmer; if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showHeatShimmer', s.showHeatShimmer); }
                }
                if (s.showBiomeGrading !== undefined) { 
                    showBiomeGrading = s.showBiomeGrading; 
                    if (typeof window !== 'undefined') { window.showBiomeGrading = s.showBiomeGrading; if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showBiomeGrading', s.showBiomeGrading); }
                }
                if (s.minimapShape !== undefined) { minimapShape = s.minimapShape; if (typeof window !== 'undefined') window.minimapShape = s.minimapShape; }
                if (s.showControlHints !== undefined) { showControlHints = s.showControlHints; if (typeof window !== 'undefined') window.showControlHints = s.showControlHints; }
                if (s.performanceMode !== undefined) {
                    performanceMode = !!s.performanceMode;
                    if (typeof window !== 'undefined') {
                        window.performanceMode = performanceMode;
                        if (typeof window.setEngineSetting === 'function') window.setEngineSetting('performanceMode', performanceMode);
                    }
                }
                if (s.dynamicWeatherEnabled !== undefined) {
                    dynamicWeatherEnabled = !!s.dynamicWeatherEnabled;
                    if (typeof window !== 'undefined') {
                        window.dynamicWeatherEnabled = dynamicWeatherEnabled;
                        if (typeof window.setEngineSetting === 'function') window.setEngineSetting('dynamicWeatherEnabled', dynamicWeatherEnabled);
                        if (window.weatherSystem && typeof window.weatherSystem.setEnabled === 'function') window.weatherSystem.setEnabled(dynamicWeatherEnabled);
                    }
                }
                if (s.veinMinerEnabled !== undefined) {
                    veinMinerEnabled = !!s.veinMinerEnabled;
                    if (typeof window !== 'undefined') {
                        window.veinMinerEnabled = veinMinerEnabled;
                        if (typeof window.setEngineSetting === 'function') window.setEngineSetting('veinMinerEnabled', veinMinerEnabled);
                    }
                }
                if (s.accentColor !== undefined) { currentAccentColor = s.accentColor; if (typeof window !== 'undefined') window.currentAccentColor = s.accentColor; }
                if (s.accentName !== undefined) { currentAccentName = s.accentName; if (typeof window !== 'undefined') window.currentAccentName = s.accentName; }
                if (s.autosaveInterval !== undefined) {
                    autosaveInterval = Number(s.autosaveInterval);
                } else {
                    const legacyAs = localStorage.getItem('swc_autosave_interval');
                    if (legacyAs) autosaveInterval = Number(legacyAs);
                }
                if (![30, 60, 300, 600].includes(autosaveInterval)) autosaveInterval = 60;
                if (typeof window !== 'undefined') window.autosaveInterval = autosaveInterval;
            } else {
                const savedAs = localStorage.getItem('swc_autosave_interval');
                if (savedAs && [30, 60, 300, 600].includes(Number(savedAs))) {
                    autosaveInterval = Number(savedAs);
                    if (typeof window !== 'undefined') window.autosaveInterval = autosaveInterval;
                }
            }

            const savedGraphicsMode = localStorage.getItem('swc_graphics_mode') || (localStorage.getItem('swc_advanced_graphics') === 'false' ? 'base' : 'advanced');
            if (savedGraphicsMode) {
                graphicsMode = savedGraphicsMode;
                advancedGraphics = (graphicsMode !== 'base');
                fabulousGraphics = (graphicsMode === 'fabulous');
                if (typeof window !== 'undefined') {
                    window.graphicsMode = graphicsMode;
                    window.advancedGraphics = advancedGraphics;
                    window.fabulousGraphics = fabulousGraphics;
                    if (typeof window.setEngineGraphicsMode === 'function') {
                        window.setEngineGraphicsMode(graphicsMode);
                    }
                }
            }
            const savedDiff = localStorage.getItem('swc_difficulty');
            if (savedDiff && DIFFICULTIES[savedDiff]) {
                selectedDiffChoice = savedDiff;
                if (!currentWorldId) {
                    currentDifficulty = savedDiff;
                    if (typeof setEngineCurrentDifficulty === 'function') setEngineCurrentDifficulty(savedDiff);
                    if (typeof window !== 'undefined') window.currentDifficulty = savedDiff;
                }
            }
            applyControlHintsVisibility();
        } catch (e) {
            console.error('Failed to load settings', e);
        }
    }

    export function saveCurrentSettings() {
        try {
            localStorage.setItem('webcraft_keybinds', JSON.stringify(KEYBINDS));
            localStorage.setItem('webcraft_settings', JSON.stringify({
                masterVolume: (typeof window !== 'undefined' && window.masterVolume !== undefined) ? window.masterVolume : masterVolume,
                sfxVolume: (typeof window !== 'undefined' && window.sfxVolume !== undefined) ? window.sfxVolume : sfxVolume,
                uiVolume: (typeof window !== 'undefined' && window.uiVolume !== undefined) ? window.uiVolume : uiVolume,
                isAudioMuted: (typeof window !== 'undefined' && window.isAudioMuted !== undefined) ? window.isAudioMuted : isAudioMuted,
                footstepsEnabled: (typeof window !== 'undefined' && window.footstepsEnabled !== undefined) ? window.footstepsEnabled : footstepsEnabled,
                scrollSensitivity,
                invertScrollWheel,
                hotbarWrapAround,
                showItemPopups,
                showScreenShake,
                showVignette,
                showHeatShimmer,
                showBiomeGrading,
                minimapShape,
                showControlHints,
                performanceMode,
                dynamicWeatherEnabled,
                veinMinerEnabled,
                accentColor: currentAccentColor,
                accentName: currentAccentName,
                autosaveInterval: autosaveInterval
            }));
            localStorage.setItem('swc_autosave_interval', String(autosaveInterval));
        } catch (e) {
            console.error('Failed to save settings', e);
        }
    }

    export function toggleCornerTutorial(forceState) {
        showControlHints = typeof forceState === 'boolean' ? forceState : !showControlHints;
        if (typeof window !== 'undefined') window.showControlHints = showControlHints;
        applyControlHintsVisibility();
        saveCurrentSettings();
    }

    export function applyControlHintsVisibility() {
        if (typeof document === 'undefined') return;
        const el = document.getElementById('hud-corner-tutorial');
        const st = typeof window !== 'undefined' ? window.STATE : undefined;
        const touchActive = typeof touchControlsMode !== 'undefined' && typeof isTouchDeviceDetected === 'function'
            ? ((touchControlsMode === 'on') || (touchControlsMode === 'auto' && isTouchDeviceDetected())) && st === 'PLAYING'
            : false;
        const showHints = !!showControlHints && !touchActive;
        if (el) el.classList.toggle('hidden', !showHints);
        const autosaveContainer = document.getElementById('autosave-toast-container');
        if (autosaveContainer) {
            autosaveContainer.style.bottom = showHints ? '165px' : '22px';
        }
        updateToggleBtnState('btn-toggle-corner-tutorial', showControlHints);
        updateTutorialKeycaps();
    }

    export function updateTutorialKeycaps() {
        if (typeof document === 'undefined') return;
        const activeKeybinds = KEYBINDS || (typeof window !== 'undefined' ? window.KEYBINDS : {}) || {};
        const vaultKey = (activeKeybinds['vault'] || 'c').toUpperCase();
        const achKey = (activeKeybinds['achievements'] || 'l').toUpperCase();
        const mapKey = (activeKeybinds['map'] || 'm').toUpperCase();
        const bgKey = (activeKeybinds['bg_build'] || 'b').toUpperCase();
        const codexKey = (activeKeybinds['codex'] || 'k').toUpperCase();
        const bountiesKey = (activeKeybinds['bounties'] || 'q').toUpperCase();
        const waypointsKey = (activeKeybinds['waypoints'] || 'p').toUpperCase();

        const vaultEl = document.getElementById('hint-key-vault');
        if (vaultEl && vaultEl.innerText !== vaultKey) vaultEl.innerText = vaultKey;
        const achEl = document.getElementById('hint-key-ach');
        if (achEl && achEl.innerText !== achKey) achEl.innerText = achKey;
        const mapEl = document.getElementById('hint-key-map');
        if (mapEl && mapEl.innerText !== mapKey) mapEl.innerText = mapKey;
        const bgEl = document.getElementById('hint-key-bg');
        if (bgEl && bgEl.innerText !== bgKey) bgEl.innerText = bgKey;
        const codexEl = document.getElementById('hint-key-codex');
        if (codexEl && codexEl.innerText !== codexKey) codexEl.innerText = codexKey;
        const bountiesEl = document.getElementById('hint-key-bounties');
        if (bountiesEl && bountiesEl.innerText !== bountiesKey) bountiesEl.innerText = bountiesKey;
        const waypointsEl = document.getElementById('hint-key-waypoints');
        if (waypointsEl && waypointsEl.innerText !== waypointsKey) waypointsEl.innerText = waypointsKey;
    }

    export function swapHotbarWithOffhand() {
        const liveInv = (typeof inventory !== 'undefined') ? inventory : ((typeof window !== 'undefined' && window.inventory) ? window.inventory : null);
        if (!liveInv) return;

        const selIdx = (typeof selectedHotbarIndex !== 'undefined') ? selectedHotbarIndex : ((typeof window !== 'undefined' && window.selectedHotbarIndex !== undefined) ? window.selectedHotbarIndex : 0);
        const mainItem = liveInv[selIdx];
        const offItem = liveInv[27];

        liveInv[selIdx] = offItem || null;
        liveInv[27] = mainItem || null;

        if (typeof playSound === 'function') playSound('pop');
        else if (typeof window !== 'undefined' && typeof window.playSound === 'function') window.playSound('pop');

        if (typeof updateUI === 'function') updateUI();
        else if (typeof window !== 'undefined' && typeof window.updateUI === 'function') window.updateUI();

        if (typeof triggerHotbarItemPopup === 'function') triggerHotbarItemPopup();
        else if (typeof window !== 'undefined' && typeof window.triggerHotbarItemPopup === 'function') window.triggerHotbarItemPopup();
    }

    export function showClockTimeToast() {
        const tVal = (typeof timeOfDay !== 'undefined') ? timeOfDay : ((typeof window !== 'undefined' && window.timeOfDay !== undefined) ? window.timeOfDay : 0.1);
        const day = (typeof dayCount !== 'undefined') ? dayCount : ((typeof window !== 'undefined' && window.dayCount !== undefined) ? window.dayCount : 1);

        const totalHours = (tVal * 24 + 6) % 24;
        const hours = Math.floor(totalHours);
        const minutes = Math.floor((totalHours % 1) * 60);
        const hh = String(hours).padStart(2, '0');
        const mm = String(minutes).padStart(2, '0');

        let phase = 'Morning';
        if (tVal >= 0.92 || tVal < 0.04) phase = 'Sunrise';
        else if (tVal < 0.25) phase = 'Morning';
        else if (tVal < 0.60) phase = 'Afternoon';
        else if (tVal < 0.70) phase = 'Sunset';
        else phase = 'Night';

        if (typeof playSound === 'function') playSound('click');
        else if (typeof window !== 'undefined' && typeof window.playSound === 'function') window.playSound('click');

        if (typeof showToast === 'function') {
            showToast(`Day ${day} • ${hh}:${mm} (${phase})`);
        }
    }

    export function toggleMinimapShape() {
        minimapShape = minimapShape === 'square' ? 'circle' : 'square';
        if (typeof window !== 'undefined') window.minimapShape = minimapShape;
        if (typeof setMinimapShape === 'function') setMinimapShape(minimapShape);
        applyMinimapShape();
        saveCurrentSettings();
    }

    export function applyMinimapShape() {
        if (typeof document === 'undefined') return;
        const curShape = (typeof window !== 'undefined' && window.minimapShape) ? window.minimapShape : minimapShape;
        const isCircle = curShape === 'circle';
        const wrap = document.querySelector('.hud-minimap-wrap');
        const mm = document.getElementById('minimap');
        if (wrap) wrap.classList.toggle('shape-circle', isCircle);
        if (mm) mm.classList.toggle('shape-circle', isCircle);
        const btn = document.getElementById('btn-toggle-minimap-shape');
        if (btn) btn.innerText = isCircle ? "CIRCLE" : "SQUARE";
    }

    export function formatKeyDisplay(keyStr) {
        if (!keyStr) return 'None';
        if (keyStr === ' ') return 'Space';
        if (keyStr === 'arrowleft') return '← Left';
        if (keyStr === 'arrowright') return '→ Right';
        if (keyStr === 'arrowup') return '↑ Up';
        if (keyStr === 'arrowdown') return '↓ Down';
        return keyStr.toUpperCase();
    }

    export function isActionActive(actionName) {
        if (typeof window !== 'undefined' && window.GamepadManager && typeof window.GamepadManager.isGamepadActionActive === 'function') {
            if (window.GamepadManager.isGamepadActionActive(actionName)) return true;
        }
        const boundKey = (KEYBINDS[actionName] || '').toLowerCase();
        const activeKeys = (typeof window !== 'undefined' && window.keys) ? window.keys : keys;
        if (boundKey && activeKeys[boundKey]) return true;

        if (actionName === 'left') return !!(activeKeys['a'] || activeKeys['arrowleft'] || activeKeys['KeyA'] || activeKeys['ArrowLeft']);
        if (actionName === 'right') return !!(activeKeys['d'] || activeKeys['arrowright'] || activeKeys['KeyD'] || activeKeys['ArrowRight']);
        if (actionName === 'jump') return !!(activeKeys[' '] || activeKeys['w'] || activeKeys['arrowup'] || activeKeys['Space'] || activeKeys['KeyW'] || activeKeys['ArrowUp']);
        if (actionName === 'down' || actionName === 'sneak') return !!(activeKeys['s'] || activeKeys['arrowdown'] || activeKeys['shift'] || activeKeys['KeyS'] || activeKeys['ArrowDown'] || activeKeys['ShiftLeft'] || activeKeys['ShiftRight']);
        if (actionName === 'sprint') return !!(activeKeys['ControlLeft'] || activeKeys['ControlRight'] || activeKeys['control']);
        return false;
    }

    if (typeof window !== 'undefined') {
        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', () => {
                loadSavedSettings();
                applyMinimapShape();
                applyAccentColor(currentAccentColor, currentAccentName);
                initMusicPlayerHUD();
                updateSettingsUI();
            });
        } else {
            loadSavedSettings();
            applyMinimapShape();
            applyAccentColor(currentAccentColor, currentAccentName);
            initMusicPlayerHUD();
            updateSettingsUI();
        }
    }

    export let lastUiClickSoundTime = 0;
    document.addEventListener('click', (e) => {
        const btn = e.target && typeof e.target.closest === 'function' && e.target.closest('button, .settings-tab-btn, .btn, .ach-filter-btn, .hotbar-slot, .keybind-btn, .skin-item-card, .world-item, .mc-btn');
        if (btn) {
            const now = performance.now();
            if (now - lastUiClickSoundTime > 60) {
                lastUiClickSoundTime = now;
                playSound('click', { isUI: true, vol: 0.8 });
            }
        }
    }, true);

    export function unlockAudioContextOnGesture() {
        const getCtx = (typeof window !== 'undefined' && typeof window.getAudioContext === 'function') ? window.getAudioContext : null;
        const ctx = getCtx ? getCtx() : null;
        if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
    }
    window.addEventListener('pointerdown', unlockAudioContextOnGesture, { passive: true });
    window.addEventListener('keydown', unlockAudioContextOnGesture, { passive: true });

    document.addEventListener('click', (e) => {
        const pop = document.getElementById('accent-color-popover');
        const btn = document.getElementById('btn-open-accent-picker');
        if (pop && !pop.classList.contains('hidden')) {
            if (!pop.contains(e.target) && (!btn || !btn.contains(e.target))) {
                pop.classList.add('hidden');
            }
        }
    });


    export let activeSkinId = 'default';
    export let skinCanvasObj = (typeof document !== 'undefined') ? (window.skinCanvasObj || document.createElement('canvas')) : null;
    if (skinCanvasObj) { skinCanvasObj.width = SKIN_W; skinCanvasObj.height = SKIN_H; }

    // Classic Default Skin
    export function generateDefaultSkin() {
        if (!playerSkinData) playerSkinData = new Array(SKIN_W * SKIN_H).fill(null);
        playerSkinData.fill(null);
        
        // Head (x: 4-11, y: 0-7)
        for(let y=0; y<8; y++) for(let x=4; x<12; x++) playerSkinData[y*SKIN_W + x] = '#d09f7a'; 
        // Hair
        for(let y=0; y<2; y++) for(let x=4; x<12; x++) playerSkinData[y*SKIN_W + x] = '#4a2c11';
        for(let x=4; x<12; x+=2) playerSkinData[2*SKIN_W + x] = '#4a2c11';
        // Eyes & Mouth
        playerSkinData[4*SKIN_W + 5] = '#fff'; playerSkinData[4*SKIN_W + 6] = '#3333ff';
        playerSkinData[4*SKIN_W + 9] = '#3333ff'; playerSkinData[4*SKIN_W + 10] = '#fff';
        for(let x=6; x<10; x++) playerSkinData[6*SKIN_W + x] = '#885533'; 

        // Torso (x: 4-11, y: 8-19)
        for(let y=8; y<20; y++) {
            for(let x=4; x<12; x++) playerSkinData[y*SKIN_W + x] = '#008888'; 
        }
        // Belt
        for(let x=4; x<12; x++) playerSkinData[19*SKIN_W + x] = '#222222'; 

        // Right Arm (x: 0-3, y: 8-19)
        for(let y=8; y<20; y++) {
            for(let x=0; x<4; x++) playerSkinData[y*SKIN_W + x] = (y<12) ? '#008888' : '#d09f7a';
        }
        
        // Left Arm (x: 12-15, y: 8-19)
        for(let y=8; y<20; y++) {
            for(let x=12; x<16; x++) playerSkinData[y*SKIN_W + x] = (y<12) ? '#008888' : '#d09f7a';
        }

        // Right Leg (x: 4-7, y: 20-31)
        for(let y=20; y<32; y++) {
            for(let x=4; x<8; x++) playerSkinData[y*SKIN_W + x] = (y<30) ? '#333399' : '#444444';
        }
        
        // Left Leg (x: 8-11, y: 20-31)
        for(let y=20; y<32; y++) {
            for(let x=8; x<12; x++) playerSkinData[y*SKIN_W + x] = (y<30) ? '#333399' : '#444444';
        }
    }

    export function getDefaultSkinData() {
        const activeSkin = playerSkinData;
        playerSkinData = new Array(SKIN_W * SKIN_H).fill(null);
        generateDefaultSkin();
        const defaultSkin = playerSkinData.slice();
        playerSkinData = activeSkin;
        return defaultSkin;
    }

    export function getSkinSaveData() {
        if (Array.isArray(playerSkinData) && playerSkinData.length === SKIN_W * SKIN_H) {
            return playerSkinData;
        }
        if (typeof window !== 'undefined' && Array.isArray(window.playerSkinData) && window.playerSkinData.length === SKIN_W * SKIN_H) {
            return window.playerSkinData;
        }
        return playerSkinData;
    }
    try { if (typeof window !== 'undefined') window.getSkinSaveData = getSkinSaveData; } catch(e) {}

    export function getSavedSkins() {
        try {
            const savedSkins = JSON.parse(localStorage.getItem('swc_skins_v1'));
            if (Array.isArray(savedSkins)) return savedSkins.filter(skin => Array.isArray(skin.data) && skin.data.length === SKIN_W * SKIN_H);
            const oldSkin = JSON.parse(localStorage.getItem('swc_skin_v5'));
            if (Array.isArray(oldSkin) && oldSkin.length === SKIN_W * SKIN_H) {
                const migrated = [{ id: 'skin_' + Date.now(), name: 'My Skin', data: oldSkin }];
                localStorage.setItem('swc_skins_v1', JSON.stringify(migrated));
                return migrated;
            }
        } catch (e) {}
        return [];
    }

    export function saveSavedSkins(skins) {
        localStorage.setItem('swc_skins_v1', JSON.stringify(skins));
    }

    export function getActiveSkinId() {
        const savedId = localStorage.getItem('swc_active_skin_v1');
        if (savedId) return savedId;
        const savedSkins = getSavedSkins();
        const matchingSkin = savedSkins.find(skin => JSON.stringify(skin.data) === JSON.stringify(playerSkinData));
        return matchingSkin ? matchingSkin.id : 'default';
    }

    export function renderSkinLibrary() {
        const grid = document.getElementById('skin-grid');
        grid.innerHTML = '';
        activeSkinId = getActiveSkinId();
        const defaultCard = createSkinCard('Default Skin', getDefaultSkinData(), false, 'default');
        grid.appendChild(defaultCard);
        const savedSkins = getSavedSkins();
        savedSkins.forEach(skin => grid.appendChild(createSkinCard(skin.name || 'My Skin', skin.data, true, skin.id)));
        const addCard = document.createElement('button');
        addCard.className = 'skin-card skin-add';
        addCard.type = 'button';
        addCard.innerHTML = '<span class="skin-add-plus">+</span><span class="skin-add-label">Make a skin</span>';
        addCard.onclick = openSkinMaker;
        grid.appendChild(addCard);
    }


    // --- Emerald & Tectonite Gem Currency System ---
    export function getPixelEmeraldSvg(size = 14) {
        if (typeof textures !== 'undefined' && textures && textures[IDS?.EMERALD]?.src) {
            return `<img src="${textures[IDS.EMERALD].src}" class="pixelated inline-block object-contain" width="${size}" height="${size}" alt="Emerald" style="vertical-align: middle;" />`;
        }
        return getPixelEmeraldSvgDef(size);
    }

    export function getPixelTectoniteGemSvg(size = 14) {
        if (typeof textures !== 'undefined' && textures && textures[IDS?.TECTONITE_CRYSTAL]?.src) {
            return `<img src="${textures[IDS.TECTONITE_CRYSTAL].src}" class="pixelated inline-block object-contain" width="${size}" height="${size}" alt="Tectonite Gem" style="vertical-align: middle;" />`;
        }
        return getPixelTectoniteGemSvgDef(size);
    }

    export function getMiniPixelEmeraldHtml(size = 12) {
        return `<svg class="inline-block align-middle pixelated" viewBox="0 0 10 10" width="${size}" height="${size}" style="image-rendering: pixelated; shape-rendering: crispEdges; vertical-align: -1px;"><rect x="3" y="0" width="4" height="1" fill="#047857"/><rect x="1" y="1" width="2" height="1" fill="#047857"/><rect x="7" y="1" width="2" height="1" fill="#047857"/><rect x="0" y="2" width="1" height="6" fill="#047857"/><rect x="9" y="2" width="1" height="6" fill="#047857"/><rect x="1" y="8" width="2" height="1" fill="#047857"/><rect x="7" y="8" width="2" height="1" fill="#047857"/><rect x="3" y="9" width="4" height="1" fill="#047857"/><rect x="3" y="1" width="4" height="1" fill="#6ee7b7"/><rect x="2" y="2" width="2" height="2" fill="#ffffff"/><rect x="4" y="2" width="4" height="2" fill="#34d399"/><rect x="1" y="3" width="8" height="4" fill="#10b981"/><rect x="2" y="7" width="6" height="1" fill="#059669"/><rect x="3" y="8" width="4" height="1" fill="#047857"/></svg>`;
    }

    export function getMiniPixelTectoniteHtml(size = 12) {
        return `<svg class="inline-block align-middle pixelated" viewBox="0 0 10 10" width="${size}" height="${size}" style="image-rendering: pixelated; shape-rendering: crispEdges; vertical-align: -1px;"><polygon points="5,0 9,3 9,7 5,10 1,7 1,3" fill="#0284c7"/><polygon points="5,1 8,3 8,7 5,9 2,7 2,3" fill="#22d3ee"/><polygon points="5,3 7,5 5,7 3,5" fill="#f59e0b"/><rect x="4" y="4" width="2" height="2" fill="#fef08a"/></svg>`;
    }

    export function syncCurrencyTextureImages() {
        if (typeof textures === 'undefined' || !textures) return;
        const emeraldSrc = textures[IDS?.EMERALD]?.src || '';
        const tectoniteSrc = textures[IDS?.TECTONITE_CRYSTAL]?.src || '';
        const oreSrc = textures[IDS?.EMERALD_ORE]?.src || '';
        const shardSrc = textures[IDS?.TECTONITE_SHARD]?.src || '';

        // Main Menu Top Corner Badge
        const mmEmerald = document.getElementById('main-menu-emerald-img');
        if (mmEmerald && emeraldSrc) mmEmerald.src = emeraldSrc;
        const mmTectonite = document.getElementById('main-menu-tectonite-img');
        if (mmTectonite && tectoniteSrc) mmTectonite.src = tectoniteSrc;

        // In-game Pause Menu Badge
        const pauseEmerald = document.getElementById('pause-emerald-img');
        if (pauseEmerald && emeraldSrc) pauseEmerald.src = emeraldSrc;
        const pauseTectonite = document.getElementById('pause-tectonite-img');
        if (pauseTectonite && tectoniteSrc) pauseTectonite.src = tectoniteSrc;

        // Currency Hub / Vault Modal Header & Balances
        const vaultHeaderEmerald = document.getElementById('vault-header-emerald-img');
        if (vaultHeaderEmerald && emeraldSrc) vaultHeaderEmerald.src = emeraldSrc;
        const vaultEmerald = document.getElementById('vault-emerald-img');
        if (vaultEmerald && emeraldSrc) vaultEmerald.src = emeraldSrc;
        const vaultTectonite = document.getElementById('vault-tectonite-img');
        if (vaultTectonite && tectoniteSrc) vaultTectonite.src = tectoniteSrc;

        // Mining Quota Standalone Card
        const vaultOre = document.getElementById('vault-ore-img');
        if (vaultOre && oreSrc) vaultOre.src = oreSrc;

        // Overview Guide Grid Cards
        const vaultOverviewOre = document.getElementById('vault-overview-ore-img');
        if (vaultOverviewOre && oreSrc) vaultOverviewOre.src = oreSrc;
        const vaultOverviewTec = document.getElementById('vault-overview-tectonite-img');
        if (vaultOverviewTec && tectoniteSrc) vaultOverviewTec.src = tectoniteSrc;

        // Atlas Market
        const marketGem = document.getElementById('atlas-market-gem-img');
        if (marketGem && tectoniteSrc) marketGem.src = tectoniteSrc;
        const headerGem = document.getElementById('atlas-header-gem-img');
        if (headerGem && tectoniteSrc) headerGem.src = tectoniteSrc;
        const bottomGem = document.getElementById('atlas-bottom-tectonite-img');
        if (bottomGem && tectoniteSrc) bottomGem.src = tectoniteSrc;

        // Tectonic Forge
        const forgeHeaderGem = document.getElementById('forge-header-gem-img');
        if (forgeHeaderGem && shardSrc) forgeHeaderGem.src = shardSrc;

        // Unified Webcraft Store
        const shopHeaderGem = document.getElementById('shop-header-gem-img');
        if (shopHeaderGem && tectoniteSrc) shopHeaderGem.src = tectoniteSrc;
        const shopBottomEmerald = document.getElementById('shop-bottom-emerald-img');
        if (shopBottomEmerald && emeraldSrc) shopBottomEmerald.src = emeraldSrc;
        const shopBottomTec = document.getElementById('shop-bottom-tectonite-img');
        if (shopBottomTec && tectoniteSrc) shopBottomTec.src = tectoniteSrc;
    }

    export function getPixelPadlockSvg(size = 12) {
        return getPixelPadlockSvgDef(size);
    }

    export function getPixelSearchSvg(size = 16) {
        return getPixelSearchSvgDef(size);
    }

    export function getPixelCheckSvg(size = 14) {
        return getPixelCheckSvgDef(size);
    }

    export function getPixelPinSvg(size = 14) {
        return getPixelPinSvgDef(size);
    }

    export function getPixelResetSvg(size = 14) {
        return getPixelResetSvgDef(size);
    }

    export function getPixelTrophySvg(size = 18) {
        return getPixelTrophySvgDef(size);
    }

    export function getPixelCloseSvg(size = 12) {
        return getPixelCloseSvgDef(size);
    }

    export function getPixelSproutSvg(size = 14) {
        return getPixelSproutSvgDef(size);
    }

    export function getPixelIngotSvg(size = 14) {
        return getPixelIngotSvgDef(size);
    }

    export function getPixelDiamondSvg(size = 14) {
        return getPixelDiamondSvgDef(size);
    }

    export function getPixelCrownSvg(size = 14) {
        return getPixelCrownSvgDef(size);
    }

    export function getClaimedAchievementRewards() {
        try {
            const raw = localStorage.getItem('swc_claimed_achievements_v1');
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    export function getAchievementEmeraldReward(ach) {
        if (!ach) return 5;
        if (ach.emeraldReward) return ach.emeraldReward;
        switch (ach.difficulty) {
            case 'Easy': return 5;
            case 'Medium': return 10;
            case 'Hard': return 25;
            case 'Master': return 50;
            default: return 5;
        }
    }

    export function updateEmeraldsUI() {
        const emeralds = getPlayerEmeralds();
        const tectoniteGems = getPlayerTectoniteGems();

        // Main Menu
        const mmEl = document.getElementById('main-menu-emeralds-count');
        if (mmEl) {
            mmEl.innerText = emeralds.toLocaleString();
            mmEl.classList.remove('emerald-count-pulse');
            void mmEl.offsetWidth;
            mmEl.classList.add('emerald-count-pulse');
        }
        const mmTecEl = document.getElementById('main-menu-tectonite-count');
        if (mmTecEl) {
            mmTecEl.innerText = tectoniteGems.toLocaleString();
        }

        // In-game Pause Menu Badge
        const pauseEmeraldEl = document.getElementById('pause-emeralds-count');
        if (pauseEmeraldEl) pauseEmeraldEl.innerText = emeralds.toLocaleString();
        const pauseTecEl = document.getElementById('pause-tectonite-count');
        if (pauseTecEl) pauseTecEl.innerText = tectoniteGems.toLocaleString();

        // Skins Shop
        const skinsEl = document.getElementById('skins-emeralds-count');
        if (skinsEl) {
            skinsEl.innerText = emeralds.toLocaleString();
            skinsEl.classList.remove('emerald-count-pulse');
            void skinsEl.offsetWidth;
            skinsEl.classList.add('emerald-count-pulse');
        }

        // Vault Modal
        const vaultStdEl = document.getElementById('vault-standard-count');
        if (vaultStdEl) vaultStdEl.innerText = emeralds.toLocaleString();
        const vaultTecEl = document.getElementById('vault-tectonite-count');
        if (vaultTecEl) vaultTecEl.innerText = tectoniteGems.toLocaleString();

        const exchangeAvailEl = document.getElementById('vault-exchange-avail-emeralds');
        if (exchangeAvailEl) exchangeAvailEl.innerText = emeralds.toLocaleString();

        // Atlas Market & Store & Bounties
        const marketTecEl = document.getElementById('atlas-market-tectonite-count');
        if (marketTecEl) marketTecEl.innerText = tectoniteGems.toLocaleString();
        const bottomTecEl = document.getElementById('atlas-bottom-tectonite-count');
        if (bottomTecEl) bottomTecEl.innerText = tectoniteGems.toLocaleString();
        const shopTecEl = document.getElementById('shop-tectonite-count');
        if (shopTecEl) shopTecEl.innerText = tectoniteGems.toLocaleString();
        const bountyEmEl = document.getElementById('bounties-emerald-count');
        if (bountyEmEl) bountyEmEl.innerText = emeralds.toLocaleString();
        const bountyTecEl = document.getElementById('bounties-tectonite-count');
        if (bountyTecEl) bountyTecEl.innerText = tectoniteGems.toLocaleString();

        // Sync texture images
        syncCurrencyTextureImages();

        // Dynamically update Mineral Refinery exchange tier affordability & bounty badges
        if (typeof renderTectoniteExchangeUI === 'function') {
            renderTectoniteExchangeUI();
        }
        if (typeof updateBountyBadges === 'function') {
            updateBountyBadges();
        }
    }

    // --- Mining Tracker ---
    export function getDailyMinedEmeralds() {
        try {
            const todayUtc = new Date().toISOString().slice(0, 10);
            const raw = localStorage.getItem('swc_daily_mined_v1');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.date === todayUtc) {
                    return typeof parsed.count === 'number' ? parsed.count : 0;
                }
            }
            return 0;
        } catch (e) {
            return 0;
        }
    }

    export function recordDailyMinedEmerald() {
        const todayUtc = new Date().toISOString().slice(0, 10);
        const current = getDailyMinedEmeralds();
        const next = current + 1;
        try {
            localStorage.setItem('swc_daily_mined_v1', JSON.stringify({ date: todayUtc, count: next }));
            if (currentUserProfile) {
                currentUserProfile.dailyMined = { date: todayUtc, count: next };
                try { localStorage.setItem('webcraft_user_profile', JSON.stringify(currentUserProfile)); } catch(e){}
            }
        } catch (e) {}
        renderMiningTrackerUI();
        return next;
    }

    export const MAX_DAILY_EMERALD_MINES = 40;

    export function getMaxDailyEmeraldMines() {
        if (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.getMaxDailyMiningCap === 'function') {
            return window.SubscriptionManager.getMaxDailyMiningCap();
        }
        return MAX_DAILY_EMERALD_MINES;
    }

    export function renderMiningTrackerUI() {
        const count = getDailyMinedEmeralds();
        const maxMines = getMaxDailyEmeraldMines();
        const isVip = (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.isSubscribed === 'function') ? window.SubscriptionManager.isSubscribed() : false;
        const fill = document.getElementById('vault-mining-progress-fill');
        const label = document.getElementById('vault-mining-count-label');
        if (fill) fill.style.width = Math.min(100, (count / maxMines) * 100) + '%';
        if (label) label.innerText = `${count} / ${maxMines} Today${isVip ? ' (VIP +50% Boost)' : ''}`;

        const guestNotice = document.getElementById('vault-guest-notice');
        if (guestNotice) {
            const isGuest = !currentUserProfile || currentUserProfile.isGuest;
            if (isGuest) guestNotice.classList.remove('hidden');
            else guestNotice.classList.add('hidden');
        }

        if (typeof window !== 'undefined' && typeof window.updateWebcraftPlusCornerWidget === 'function') {
            window.updateWebcraftPlusCornerWidget();
        }
    }

    // --- Daily Challenges System (Rotates every 24h UTC, <=150 Emerald cap) ---
    export const DAILY_QUEST_POOL = [
        { id: 'dq_mine_stone', title: 'Stone Mason', desc: 'Mine 25 Stone or Cobblestone blocks', target: 25, type: 'mine_block', blockIds: [IDS.STONE, IDS.COBBLESTONE], reward: 35 },
        { id: 'dq_mine_coal', title: 'Fuel Gatherer', desc: 'Mine 10 Coal Ore veins', target: 10, type: 'mine_block', blockIds: [IDS.COAL_ORE], reward: 35 },
        { id: 'dq_mine_iron', title: 'Iron Age', desc: 'Mine 8 Iron Ore blocks', target: 8, type: 'mine_block', blockIds: [IDS.IRON_ORE], reward: 40 },
        { id: 'dq_mine_emerald', title: 'Gem Prospector', desc: 'Mine 2 Emerald Ore veins in crags or caverns', target: 2, type: 'mine_block', blockIds: [IDS.EMERALD_ORE], reward: 50 },
        { id: 'dq_mine_diamond', title: 'Deep Brilliance', desc: 'Mine 1 Diamond Ore block in the depths', target: 1, type: 'mine_block', blockIds: [IDS.DIAMOND_ORE], reward: 50 },
        { id: 'dq_chop_wood', title: 'Lumberjack', desc: 'Harvest 20 Wood Logs from trees', target: 20, type: 'mine_block', blockIds: [IDS.WOOD, IDS.JUNGLE_WOOD, IDS.SAKURA_LOG, IDS.MANGROVE_LOG], reward: 35 },
        { id: 'dq_craft_torches', title: 'Light in the Dark', desc: 'Craft 12 Torches to illuminate caves', target: 12, type: 'craft_item', itemIds: [IDS.TORCH], reward: 30 },
        { id: 'dq_craft_table', title: 'Carpentry Basics', desc: 'Craft a Crafting Table', target: 1, type: 'craft_item', itemIds: [IDS.CRAFTING_TABLE], reward: 30 },
        { id: 'dq_craft_chest', title: 'Safe Storage', desc: 'Craft 2 Wooden Chests', target: 2, type: 'craft_item', itemIds: [IDS.CHEST], reward: 35 },
        { id: 'dq_craft_bread', title: 'Master Baker', desc: 'Bake 5 loaves of Bread', target: 5, type: 'craft_item', itemIds: [IDS.BREAD], reward: 40 },
        { id: 'dq_craft_iron_pick', title: 'Heavy Duty', desc: 'Craft an Iron Pickaxe', target: 1, type: 'craft_item', itemIds: [IDS.IRON_PICKAXE], reward: 40 },
        { id: 'dq_smelt_iron', title: 'Foundry Worker', desc: 'Smelt 6 Iron Ingots in a furnace', target: 6, type: 'smelt_item', itemIds: [IDS.IRON_INGOT], reward: 40 },
        { id: 'dq_slay_monsters', title: 'Night Watchman', desc: 'Defeat 4 hostile monsters (Zombies or Creepers)', target: 4, type: 'slay_monster', mobTypes: ['Zombie', 'Creeper', 'Scorpion'], reward: 45 },
        { id: 'dq_slay_creeper', title: 'Explosive Encounter', desc: 'Defeat 1 Creeper before it detonates', target: 1, type: 'slay_monster', mobTypes: ['Creeper'], reward: 45 },
        { id: 'dq_slay_scorpion', title: 'Dune Purifier', desc: 'Defeat 2 Desert Scorpions', target: 2, type: 'slay_monster', mobTypes: ['Scorpion'], reward: 40 },
        { id: 'dq_shear_sheep', title: 'Warm Wool', desc: 'Shear 3 sheep for soft wool', target: 3, type: 'shear_sheep', reward: 35 },
        { id: 'dq_eat_food', title: 'Well Nourished', desc: 'Eat 4 food items to stay energized', target: 4, type: 'eat_food', reward: 30 },
        { id: 'dq_plant_saplings', title: 'Reforestation', desc: 'Plant 4 tree saplings on fertile dirt', target: 4, type: 'plant_sapling', reward: 35 },
        { id: 'dq_craft_bed', title: 'Sweet Dreams', desc: 'Craft a Bed using wool and planks', target: 1, type: 'craft_item', itemIds: [IDS.BED], reward: 35 },
        { id: 'dq_harvest_melons', title: 'Jungle Delicacy', desc: 'Harvest 6 Melon Slices or blocks', target: 6, type: 'mine_block', blockIds: [IDS.MELON, IDS.SUNBURST_MELON], reward: 35 }
    ];

    export function getDailyQuestsState() {
        const todayUtc = new Date().toISOString().slice(0, 10);
        try {
            const raw = localStorage.getItem('swc_daily_quests_v1');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.date === todayUtc && Array.isArray(parsed.quests)) {
                    if (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.isSubscribed === 'function' && window.SubscriptionManager.isSubscribed()) {
                        const vipQuests = window.SubscriptionManager.getVipWeeklyQuests();
                        vipQuests.forEach(vq => {
                            if (!parsed.quests.some(sq => sq.id === vq.id)) {
                                parsed.quests.push({
                                    id: vq.id,
                                    title: vq.title,
                                    desc: vq.desc,
                                    target: vq.target,
                                    type: 'mine_block',
                                    blockIds: vq.id.includes('mining') ? [IDS.EMERALD_ORE, IDS.DIAMOND_ORE] : [IDS.SUNBURST_MELON, IDS.MELON],
                                    reward: vq.rewardEmeralds,
                                    tectoniteReward: vq.rewardTectonite,
                                    isVip: true,
                                    progress: 0,
                                    completed: false,
                                    claimed: false
                                });
                            }
                        });
                    }
                    return parsed;
                }
            }
        } catch (e) {}

        // Deterministically generate 4 daily quests from today's date string
        let seed = 0;
        for (let i = 0; i < todayUtc.length; i++) {
            seed = (seed * 31 + todayUtc.charCodeAt(i)) & 0xffffffff;
        }

        const seededRandom = () => {
            seed = (seed * 1664525 + 1013904223) & 0xffffffff;
            return ((seed >>> 0) % 10000) / 10000;
        };

        const poolCopy = [...DAILY_QUEST_POOL];
        for (let i = poolCopy.length - 1; i > 0; i--) {
            const j = Math.floor(seededRandom() * (i + 1));
            [poolCopy[i], poolCopy[j]] = [poolCopy[j], poolCopy[i]];
        }

        const selected = [];
        let totalReward = 0;
        for (const q of poolCopy) {
            if (selected.length < 4 && (totalReward + q.reward <= 155 || selected.length < 3)) {
                selected.push({
                    id: q.id,
                    title: q.title,
                    desc: q.desc,
                    target: q.target,
                    type: q.type,
                    blockIds: q.blockIds || null,
                    itemIds: q.itemIds || null,
                    mobTypes: q.mobTypes || null,
                    reward: q.reward,
                    progress: 0,
                    completed: false,
                    claimed: false
                });
                totalReward += q.reward;
            }
            if (selected.length >= 4) break;
        }

        const newState = { date: todayUtc, quests: selected };
        try {
            localStorage.setItem('swc_daily_quests_v1', JSON.stringify(newState));
        } catch (e) {}
        return newState;
    }

    export function saveDailyQuestsState(state) {
        try {
            localStorage.setItem('swc_daily_quests_v1', JSON.stringify(state));
        } catch (e) {}
    }

    export function trackDailyQuestProgress(type, data = {}) {
        const state = getDailyQuestsState();
        if (!state || !Array.isArray(state.quests)) return;

        let changed = false;
        state.quests.forEach(q => {
            if (q.completed) return;
            if (q.type !== type) return;

            let match = false;
            if (type === 'mine_block') {
                if (q.blockIds && q.blockIds.includes(data.blockId)) match = true;
            } else if (type === 'craft_item' || type === 'smelt_item') {
                if (q.itemIds && q.itemIds.includes(data.itemId)) match = true;
            } else if (type === 'slay_monster') {
                if (!q.mobTypes || q.mobTypes.includes(data.mobType)) match = true;
            } else if (type === 'shear_sheep' || type === 'eat_food' || type === 'plant_sapling') {
                match = true;
            }

            if (match) {
                const addQty = data.count || 1;
                q.progress = Math.min(q.target, q.progress + addQty);
                if (q.progress >= q.target && !q.completed) {
                    q.completed = true;
                    showQuestCompletionBanner(q);
                }
                changed = true;
            }
        });

        if (changed) {
            saveDailyQuestsState(state);
            renderDailyQuestsUI();
        }
    }

    export function showQuestCompletionBanner(quest) {
        let container = document.getElementById('achievement-toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'achievement-toast quest-complete-toast';

        const iconFrame = document.createElement('div');
        iconFrame.className = 'achievement-icon-frame quest-toast-icon-frame';
        const emeraldTextureSrc = (typeof textures !== 'undefined' && textures && textures[IDS?.EMERALD]?.src) || '';
        if (emeraldTextureSrc) {
            const img = document.createElement('img');
            img.src = emeraldTextureSrc;
            img.className = 'w-7 h-7 pixelated object-contain';
            iconFrame.appendChild(img);
        } else {
            iconFrame.innerHTML = '<span class="text-emerald-400 font-bold text-xl">✦</span>';
        }
        toast.appendChild(iconFrame);

        const content = document.createElement('div');
        content.className = 'flex flex-col min-w-0';

        const header = document.createElement('span');
        header.className = "text-base text-[#4ade80] font-bold font-['VT323'] tracking-wide leading-none uppercase";
        header.innerText = `Challenge Complete! (+${quest.reward} Emeralds)`;
        content.appendChild(header);

        const title = document.createElement('span');
        title.className = "text-2xl text-white font-bold font-['VT323'] text-shadow truncate leading-tight";
        title.innerText = quest.title;
        content.appendChild(title);

        toast.appendChild(content);
        container.appendChild(toast);

        if (typeof playSound === 'function') {
            playSound('quest_complete', { vol: 1.0 });
        }

        setTimeout(() => {
            toast.classList.add('dismissing');
            setTimeout(() => {
                if (toast.parentElement) toast.remove();
            }, 360);
        }, 4500);
    }

    export function claimDailyQuestReward(questId) {
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            showToast("✦ Sign in with a Webcraft account to claim Daily Challenge rewards! ✦");
            return;
        }

        const state = getDailyQuestsState();
        const quest = state.quests.find(q => q.id === questId);
        if (!quest || !quest.completed || quest.claimed) return;

        quest.claimed = true;
        addPlayerEmeralds(quest.reward);
        if (quest.tectoniteReward > 0 && typeof addPlayerTectoniteGems === 'function') {
            addPlayerTectoniteGems(quest.tectoniteReward);
            showToast(`VIP Reward: +${quest.reward} Emeralds & +${quest.tectoniteReward} Tectonite Gems for "${quest.title}"!`);
        } else {
            showToast(`Claimed +${quest.reward} Emeralds for "${quest.title}"!`);
        }
        saveDailyQuestsState(state);
        playSound('quest_complete');
        renderDailyQuestsUI();
        updateEmeraldsUI();

        // Check daily hustler achievement
        const allClaimed = state.quests.every(q => q.claimed);
        if (allClaimed) {
            unlockAchievement('daily_hustler');
            showToast("✦ Daily Hustler Unlocked! All daily quests finished! ✦");
        }
    }

    export function getQuestCategorySvg(quest) {
        if (!quest) return '';
        const type = quest.type;
        const qid = quest.id || '';

        // If quest has explicit blockIds or itemIds with a loaded in-game texture, use it!
        if (typeof textures !== 'undefined' && textures) {
            if (quest.blockIds && quest.blockIds.length > 0 && textures[quest.blockIds[0]]?.src) {
                return `<img src="${textures[quest.blockIds[0]].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            }
            if (quest.itemIds && quest.itemIds.length > 0 && textures[quest.itemIds[0]]?.src) {
                return `<img src="${textures[quest.itemIds[0]].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            }

            // Categorical fallbacks using authentic in-game textures
            if (type === 'mine_block') {
                if (qid.includes('wood') || qid.includes('chop')) {
                    if (textures[IDS?.DIAMOND_AXE]?.src) return `<img src="${textures[IDS.DIAMOND_AXE].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
                }
                if (textures[IDS?.DIAMOND_PICKAXE]?.src) return `<img src="${textures[IDS.DIAMOND_PICKAXE].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            } else if (type === 'slay_monster') {
                if (textures[IDS?.DIAMOND_SWORD]?.src) return `<img src="${textures[IDS.DIAMOND_SWORD].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            } else if (type === 'smelt_item') {
                if (textures[IDS?.FURNACE]?.src) return `<img src="${textures[IDS.FURNACE].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            } else if (type === 'craft_item') {
                if (textures[IDS?.CRAFTING_TABLE]?.src) return `<img src="${textures[IDS.CRAFTING_TABLE].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            } else if (type === 'eat_food') {
                if (textures[IDS?.APPLE]?.src) return `<img src="${textures[IDS.APPLE].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            } else if (type === 'plant_sapling') {
                if (textures[IDS?.SAPLING]?.src) return `<img src="${textures[IDS.SAPLING].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            } else if (type === 'shear_sheep') {
                if (textures[IDS?.KINETIC_SHEARS]?.src) return `<img src="${textures[IDS.KINETIC_SHEARS].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
                if (textures[IDS?.WOOL]?.src) return `<img src="${textures[IDS.WOOL].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            }
            if (textures[IDS?.EMERALD]?.src) {
                return `<img src="${textures[IDS.EMERALD].src}" class="pixelated w-8 h-8 object-contain" alt="" />`;
            }
        }

        // Default: Golden Star / Scroll SVG if textures not yet ready
        return `<svg viewBox="0 0 16 16" width="26" height="26" style="image-rendering: pixelated; shape-rendering: crispEdges;">
            <rect x="3" y="2" width="10" height="12" fill="#fef3c7"/>
            <rect x="4" y="3" width="8" height="10" fill="#fde68a"/>
            <rect x="5" y="5" width="6" height="1" fill="#b45309"/>
            <rect x="5" y="7" width="6" height="1" fill="#b45309"/>
            <rect x="5" y="9" width="4" height="1" fill="#b45309"/>
        </svg>`;
    }

    export function renderDailyQuestsUI() {
        const container = document.getElementById('vault-quests-container');
        if (!container) return;

        const state = getDailyQuestsState();

        // Update available unclaimed quest badge on tab
        const unclaimedCount = state.quests.filter(q => q.completed && !q.claimed).length;
        const badge = document.getElementById('vault-quests-available-badge');
        if (badge) {
            if (unclaimedCount > 0) {
                badge.innerText = unclaimedCount;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        }

        container.innerHTML = state.quests.map(q => {
            const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
            const isDone = q.completed;
            const isClaimed = q.claimed;
            const catSvg = getQuestCategorySvg(q);
            const emeraldTextureSrc = (typeof textures !== 'undefined' && textures && textures[IDS?.EMERALD]?.src) || '';

            let actionBtn = '';
            if (isClaimed) {
                actionBtn = `<span class="text-sm font-bold text-[#6fa386] font-['VT323'] bg-[#141d17] border border-[#1f402b] px-2.5 py-1">✓ CLAIMED</span>`;
            } else if (isDone) {
                actionBtn = `<button type="button" class="quest-claim-btn" onclick="claimDailyQuestReward('${q.id}')">${emeraldTextureSrc ? `<img src="${emeraldTextureSrc}" class="w-4 h-4 pixelated object-contain inline-block" alt="" />` : '✦'} CLAIM +${q.reward}</button>`;
            } else {
                actionBtn = `<span class="text-base font-bold text-[#4eed99] font-['VT323'] bg-[#101316] border border-[#2b3542] px-2.5 py-1 flex items-center gap-1.5">${emeraldTextureSrc ? `<img src="${emeraldTextureSrc}" class="w-4 h-4 pixelated object-contain inline-block" alt="" />` : ''} +${q.reward}</span>`;
            }

            return `
                <div class="achievement-card flex items-center justify-between p-2.5 bg-[#171b20] border-2 border-[#333a41] shadow-sm ${isClaimed ? 'opacity-70' : ''}">
                    <div class="flex items-center gap-3 flex-1 min-w-0">
                        <div class="w-11 h-11 bg-[#101316] border-2 border-[#2b3542] flex items-center justify-center p-1 flex-shrink-0 shadow-inner">
                            ${catSvg}
                        </div>
                        <div class="flex-1 min-w-0 pr-2">
                            <div class="flex items-center gap-2">
                                <span class="text-lg sm:text-xl font-bold ${isDone ? 'text-[#4eed99]' : 'text-white'} font-['VT323'] leading-tight truncate">${q.title}</span>
                            </div>
                            <div class="text-sm text-[#95a5b5] font-['VT323'] leading-tight truncate">${q.desc}</div>
                            <div class="flex items-center gap-2 mt-1.5">
                                <div class="flex-1 bg-[#101316] h-3 border border-[#2b3542] relative overflow-hidden">
                                    <div class="bg-[#10b981] h-full transition-all duration-300" style="width: ${pct}%;"></div>
                                </div>
                                <span class="text-xs text-[#cfd8dc] font-['VT323'] whitespace-nowrap font-mono min-w-[50px] text-right">${q.progress} / ${q.target}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex-shrink-0">
                        ${actionBtn}
                    </div>
                </div>
            `;
        }).join('');
    }

    // --- Tectonite Gem Mineral Refinery Illustrations ---
    export function getTier1TectoniteIllustration() {
        return `<svg class="pixelated inline-block" viewBox="0 0 24 20" width="48" height="40" style="image-rendering: pixelated; shape-rendering: crispEdges;">
            <rect x="10" y="2" width="4" height="1" fill="#0e7490" opacity="0.6"/>
            <rect x="8" y="3" width="8" height="1" fill="#0891b2" opacity="0.6"/>
            <rect x="6" y="4" width="12" height="12" fill="#164e63" opacity="0.35"/>
            <rect x="4" y="6" width="16" height="8" fill="#164e63" opacity="0.22"/>
            <rect x="11" y="3" width="2" height="1" fill="#cffafe"/>
            <rect x="10" y="4" width="4" height="1" fill="#a5f3fc"/>
            <rect x="9" y="5" width="6" height="2" fill="#22d3ee"/>
            <rect x="8" y="7" width="8" height="6" fill="#0891b2"/>
            <rect x="9" y="13" width="6" height="2" fill="#0e7490"/>
            <rect x="10" y="15" width="4" height="1" fill="#155e75"/>
            <rect x="11" y="16" width="2" height="1" fill="#164e63"/>
            <rect x="10" y="6" width="2" height="2" fill="#ffffff"/>
            <rect x="12" y="7" width="2" height="3" fill="#cffafe"/>
            <rect x="10" y="9" width="3" height="3" fill="#f59e0b"/>
            <rect x="13" y="11" width="2" height="2" fill="#155e75"/>
            <rect x="9" y="11" width="2" height="2" fill="#164e63"/>
            <rect x="4" y="4" width="1" height="3" fill="#38bdf8"/>
            <rect x="3" y="5" width="3" height="1" fill="#38bdf8"/>
            <rect x="4" y="5" width="1" height="1" fill="#ffffff"/>
            <rect x="19" y="12" width="1" height="3" fill="#fbbf24"/>
            <rect x="18" y="13" width="3" height="1" fill="#fbbf24"/>
            <rect x="19" y="13" width="1" height="1" fill="#ffffff"/>
        </svg>`;
    }

    export function getTier2TectoniteIllustration() {
        return `<svg class="pixelated inline-block" viewBox="0 0 28 20" width="56" height="40" style="image-rendering: pixelated; shape-rendering: crispEdges;">
            <rect x="4" y="3" width="20" height="14" fill="#164e63" opacity="0.32"/>
            <rect x="8" y="2" width="2" height="1" fill="#cffafe"/>
            <rect x="7" y="3" width="4" height="2" fill="#22d3ee"/>
            <rect x="6" y="5" width="6" height="7" fill="#0891b2"/>
            <rect x="7" y="12" width="4" height="2" fill="#155e75"/>
            <rect x="8" y="14" width="2" height="1" fill="#164e63"/>
            <rect x="7" y="5" width="2" height="2" fill="#ffffff"/>
            <rect x="8" y="7" width="2" height="3" fill="#a5f3fc"/>
            <rect x="17" y="5" width="2" height="1" fill="#cffafe"/>
            <rect x="16" y="6" width="4" height="2" fill="#22d3ee"/>
            <rect x="15" y="8" width="6" height="6" fill="#0891b2"/>
            <rect x="16" y="14" width="4" height="2" fill="#155e75"/>
            <rect x="17" y="16" width="2" height="1" fill="#164e63"/>
            <rect x="16" y="8" width="2" height="2" fill="#ffffff"/>
            <rect x="17" y="10" width="2" height="2" fill="#a5f3fc"/>
            <rect x="12" y="7" width="3" height="1" fill="#f59e0b"/>
            <rect x="13" y="8" width="2" height="1" fill="#fbbf24"/>
            <rect x="11" y="9" width="4" height="1" fill="#fde047"/>
            <rect x="12" y="10" width="3" height="1" fill="#f59e0b"/>
            <rect x="2" y="8" width="1" height="2" fill="#fbbf24"/>
            <rect x="1" y="8" width="3" height="1" fill="#fbbf24"/>
            <rect x="24" y="4" width="1" height="3" fill="#38bdf8"/>
            <rect x="23" y="5" width="3" height="1" fill="#38bdf8"/>
            <rect x="24" y="5" width="1" height="1" fill="#ffffff"/>
            <rect x="14" y="15" width="1" height="2" fill="#a5f3fc"/>
        </svg>`;
    }

    export function getTier3TectoniteIllustration() {
        return `<svg class="pixelated inline-block" viewBox="0 0 30 20" width="60" height="40" style="image-rendering: pixelated; shape-rendering: crispEdges;">
            <rect x="10" y="1" width="10" height="1" fill="#0e7490"/>
            <rect x="6" y="2" width="18" height="1" fill="#0891b2"/>
            <rect x="4" y="3" width="22" height="2" fill="#22d3ee"/>
            <rect x="3" y="5" width="24" height="10" fill="#155e75"/>
            <rect x="4" y="15" width="22" height="2" fill="#22d3ee"/>
            <rect x="6" y="17" width="18" height="1" fill="#0891b2"/>
            <rect x="10" y="18" width="10" height="1" fill="#0e7490"/>
            <rect x="8" y="4" width="14" height="12" fill="#0c2633"/>
            <rect x="7" y="6" width="16" height="8" fill="#081b26"/>
            <rect x="9" y="5" width="12" height="10" fill="#113447"/>
            <rect x="11" y="6" width="8" height="8" fill="#155e75"/>
            <rect x="12" y="7" width="6" height="6" fill="#22d3ee"/>
            <rect x="13" y="8" width="4" height="4" fill="#f59e0b"/>
            <rect x="14" y="9" width="2" height="2" fill="#fef08a"/>
            <rect x="14" y="0" width="2" height="3" fill="#38bdf8"/>
            <rect x="14" y="17" width="2" height="3" fill="#38bdf8"/>
            <rect x="1" y="9" width="3" height="2" fill="#fbbf24"/>
            <rect x="26" y="9" width="3" height="2" fill="#fbbf24"/>
            <rect x="5" y="4" width="2" height="2" fill="#67e8f9"/>
            <rect x="23" y="4" width="2" height="2" fill="#fbbf24"/>
            <rect x="5" y="14" width="2" height="2" fill="#fde047"/>
            <rect x="23" y="14" width="2" height="2" fill="#38bdf8"/>
        </svg>`;
    }

    // --- Tectonite Gem Mineral Refinery Exchange ---
    export function renderTectoniteExchangeUI() {
        const container = document.getElementById('vault-exchange-cards-container');
        if (!container) return;

        const emeralds = getPlayerEmeralds();
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;

        const availEl = document.getElementById('vault-exchange-avail-emeralds');
        if (availEl) availEl.innerText = emeralds.toLocaleString();

        const miniEmerald = getMiniPixelEmeraldHtml(12);
        const miniTectonite = getMiniPixelTectoniteHtml(12);

        const tiers = [
            {
                cost: 20,
                gain: 1,
                title: 'Starter Refine',
                subtitle: 'Standard 20:1 refinery yield',
                note: 'Standard Rate',
                illustration: getTier1TectoniteIllustration(),
                cardClass: 'tier-1'
            },
            {
                cost: 50,
                gain: 3,
                title: 'Batch Compression',
                subtitle: `16.7 ${miniEmerald} each • Save 10 Emeralds`,
                note: '16% Emerald Discount',
                illustration: getTier2TectoniteIllustration(),
                cardClass: 'tier-2'
            },
            {
                cost: 100,
                gain: 7,
                title: 'Industrial Press',
                subtitle: `14.3 ${miniEmerald} each • Save 40 Emeralds!`,
                note: 'Best Value Deal',
                illustration: getTier3TectoniteIllustration(),
                cardClass: 'tier-3'
            }
        ];

        container.innerHTML = tiers.map(t => {
            const canAfford = !isGuest && emeralds >= t.cost;
            let btnHtml = '';
            if (isGuest) {
                btnHtml = `<button type="button" class="exchange-card-action-btn unaffordable" onclick="closeCurrencyHubModal(); openAuthProfileModal('credentials');">Sign In to Refine</button>`;
            } else if (canAfford) {
                btnHtml = `<button type="button" class="exchange-card-action-btn affordable" onclick="performMineralRefine(${t.cost}, ${t.gain})">Refine for +${t.gain} ${miniTectonite}</button>`;
            } else {
                const diff = t.cost - emeralds;
                btnHtml = `<button type="button" class="exchange-card-action-btn unaffordable" disabled title="Need ${diff} more Emeralds">Need ${diff} more ${miniEmerald}</button>`;
            }

            return `
                <div class="exchange-card ${t.cardClass}">
                    <div class="exchange-card-header flex-shrink-0">
                        <div class="text-2xl font-bold text-cyan-200 font-['VT323'] leading-tight mb-0.5">${t.title}</div>
                        <div class="text-xs text-amber-300 font-['VT323'] uppercase tracking-wider">${t.note}</div>
                    </div>

                    <div class="exchange-card-center-body">
                        <div class="exchange-card-illustration" title="${t.title}">
                            ${t.illustration}
                        </div>

                        <div class="exchange-preview-box">
                            <div class="flex items-center gap-1">
                                <span class="text-emerald-400 font-bold font-['VT323'] text-2xl leading-none">${t.cost}</span>
                                <span class="inline-flex items-center">${getPixelEmeraldSvg(16)}</span>
                            </div>
                            <span class="text-cyan-400 font-bold text-sm px-1">➔</span>
                            <div class="flex items-center gap-1">
                                <span class="text-cyan-300 font-bold font-['VT323'] text-2xl leading-none">+${t.gain}</span>
                                <span class="inline-flex items-center">${getPixelTectoniteGemSvg(16)}</span>
                            </div>
                        </div>

                        <div class="text-xs text-cyan-100/80 font-['VT323'] leading-tight text-center px-1">${t.subtitle}</div>
                    </div>

                    <div class="exchange-card-btn-wrap">
                        ${btnHtml}
                    </div>
                </div>
            `;
        }).join('');
    }
    export const renderTectonicRefineryUI = renderTectoniteExchangeUI;
    export const renderTectoniteRefineryUI = renderTectoniteExchangeUI;

    // --- Live Daily UTC Reset Countdown Timer ---
    let vaultCountdownTimer = null;

    export function updateVaultResetCountdown() {
        const el = document.getElementById('vault-reset-countdown');
        if (!el) return;
        const now = new Date();
        const nextMidnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
        const diffMs = Math.max(0, nextMidnight.getTime() - now.getTime());
        const totalSecs = Math.floor(diffMs / 1000);
        const hours = Math.floor(totalSecs / 3600).toString().padStart(2, '0');
        const mins = Math.floor((totalSecs % 3600) / 60).toString().padStart(2, '0');
        const secs = (totalSecs % 60).toString().padStart(2, '0');
        el.innerText = `${hours}:${mins}:${secs}`;
    }

    // --- Currency Hub Modal Navigation ---
    export function openCurrencyHubModal(tab = 'overview') {
        const modal = document.getElementById('emerald-vault-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        switchVaultTab(tab);
        updateEmeraldsUI();
        renderMiningTrackerUI();
        renderDailyQuestsUI();
        renderTectoniteExchangeUI();

        updateVaultResetCountdown();
        if (vaultCountdownTimer) clearInterval(vaultCountdownTimer);
        vaultCountdownTimer = setInterval(updateVaultResetCountdown, 1000);
    }

    export function closeCurrencyHubModal() {
        const modal = document.getElementById('emerald-vault-modal');
        if (modal) modal.classList.add('hidden');
        if (vaultCountdownTimer) {
            clearInterval(vaultCountdownTimer);
            vaultCountdownTimer = null;
        }
    }

    export function switchVaultTab(tab) {
        ['overview', 'quests', 'exchange'].forEach(t => {
            const btn = document.getElementById(`vault-tab-${t}-btn`);
            const pane = document.getElementById(`vault-tab-${t}`);
            if (btn) btn.classList.toggle('active', t === tab);
            if (pane) pane.classList.toggle('hidden', t !== tab);
        });
        if (tab === 'quests') renderDailyQuestsUI();
        if (tab === 'overview') renderMiningTrackerUI();
        if (tab === 'exchange') renderTectoniteExchangeUI();
    }

    export function openAchievementsFromVault() {
        closeCurrencyHubModal();
        if (typeof openAchievements === 'function') openAchievements('sp');
    }

    // --- Kael The Atlas Explorer Dialogue System ---
    let activeKaelEntity = null;
    let currentKaelNode = 'start';
    let hasTalkedToKael = false;

    export function hasPlayerTalkedToKael() {
        if (currentWorldId) {
            try {
                const val = localStorage.getItem('webcraft_kael_talked_' + currentWorldId);
                if (val !== null) return val === 'true';
            } catch (e) {}
        }
        return hasTalkedToKael;
    }

    export function setPlayerTalkedToKael(val = true) {
        hasTalkedToKael = !!val;
        if (currentWorldId) {
            try {
                localStorage.setItem('webcraft_kael_talked_' + currentWorldId, hasTalkedToKael ? 'true' : 'false');
            } catch (e) {}
        }
    }

    export const KAEL_DIALOGUES = {
        start: {
            speaker: "Kael:",
            subtitle: "Atlas Frontier Surveyor",
            text: "Greetings, prospector! I am Kael, lead surveyor of the Atlas Frontier Division.\n\nMy seismic drop pod touched down nearby to log biome readings and distribute heavy expedition hardware. How goes your expedition?",
            options: [
                { label: "Who are you and why did you land here?", next: "who_are_you" },
                { label: "Tell me about the Tectonic biomes & Drop Pod.", next: "lore_frontier" },
                { label: "How do I earn Tectonite Gems?", next: "tectonite_gems" },
                { label: "Show me your hardware catalog. [Open Atlas Outpost]", action: "open_market" },
                { label: "Carry on, surveyor.", action: "close" }
            ]
        },
        who_are_you: {
            speaker: "Kael:",
            subtitle: "Atlas Frontier Surveyor",
            text: "I chart unexplored frontier sectors across Volcanic Calderas, Red Rock Mesas, Cherry Blossom Groves, Mangrove Marshes, and Fungal Islands.\n\nOur research outposts trade exclusively in compressed Tectonite Gems harvested from deep geological seams.",
            options: [
                { label: "Tell me about the Drop Pod perimeter.", next: "lore_frontier" },
                { label: "How do I earn Tectonite Gems?", next: "tectonite_gems" },
                { label: "Browse expedition catalog. [Open Atlas Outpost]", action: "open_market" },
                { label: "Dismiss.", action: "close" }
            ]
        },
        lore_frontier: {
            speaker: "Kael:",
            subtitle: "Atlas Frontier Surveyor",
            text: "My Atlas Survey Drop Pod deploys every few surface cycles with an acoustic ward that keeps hostile mobs back while we trade.\n\nOnce orbital telemetry locks in, the pod lifts off to chart the next frontier region.",
            options: [
                { label: "Who are you again?", next: "who_are_you" },
                { label: "What expedition gear do you have stocked?", action: "open_market" },
                { label: "Safe surveying, Kael.", action: "close" }
            ]
        },
        tectonite_gems: {
            speaker: "Kael:",
            subtitle: "Atlas Frontier Surveyor",
            text: "Tectonite Gems are ultra-dense crystalline cores forged under tectonic fault lines. Complete Frontier Bounties [Q], refine Emeralds at the Mineral Refinery [C], or search subterranean Prism Geodes to build your reserves.",
            options: [
                { label: "Show me your wares. [Open Atlas Outpost]", action: "open_market" },
                { label: "I will mine and refine more gems. Farewell.", action: "close" }
            ]
        }
    };

    export function drawKaelPortrait() {
        const canvas = document.getElementById('atlas-portrait-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 64, 64);

        // 1. Deep slate frontier backdrop
        ctx.fillStyle = '#141c24';
        ctx.fillRect(0, 0, 64, 64);

        // Backdrop survey reticle grid motes
        ctx.fillStyle = 'rgba(34, 211, 238, 0.35)';
        ctx.fillRect(6, 8, 2, 2);
        ctx.fillRect(54, 12, 2, 2);
        ctx.fillRect(8, 48, 2, 2);
        ctx.fillRect(56, 44, 2, 2);

        // 2. Leather adventurer coat collar & shoulders
        ctx.fillStyle = '#381c08';
        ctx.fillRect(6, 46, 52, 18);
        ctx.fillStyle = '#5c2e0f';
        ctx.fillRect(10, 48, 44, 16);
        ctx.fillStyle = '#7a3e15';
        ctx.fillRect(8, 52, 10, 12);
        ctx.fillRect(46, 52, 10, 12);

        // 3. Navy surveyor tunic & amber-trimmed scarf
        ctx.fillStyle = '#0f293a';
        ctx.fillRect(22, 48, 20, 16);
        ctx.fillStyle = '#155e75';
        ctx.fillRect(20, 50, 24, 6);
        ctx.fillStyle = '#0891b2';
        ctx.fillRect(24, 52, 16, 4);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(30, 51, 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(31, 52, 2, 2);

        // 4. Human neck
        ctx.fillStyle = '#c68b59'; // Neck shadow
        ctx.fillRect(26, 40, 12, 10);
        ctx.fillStyle = '#dba075'; // Neck base
        ctx.fillRect(28, 42, 8, 8);

        // 5. Human face / head shape (matching player proportions)
        ctx.fillStyle = '#c68b59'; // Chin / jawline outline
        ctx.fillRect(18, 18, 28, 26);
        ctx.fillStyle = '#e8b188'; // Human skin base tone
        ctx.fillRect(20, 18, 24, 24);
        ctx.fillStyle = '#f3c49e'; // Cheek and forehead highlight
        ctx.fillRect(22, 20, 20, 12);
        ctx.fillRect(24, 32, 16, 8);

        // Human ears
        ctx.fillStyle = '#dba075';
        ctx.fillRect(16, 26, 4, 8);
        ctx.fillRect(44, 26, 4, 8);
        ctx.fillStyle = '#fbbf24'; // Small brass ear stud on left
        ctx.fillRect(16, 31, 2, 2);

        // 6. Windswept dark chestnut hair
        ctx.fillStyle = '#26150a'; // Hair deep shadow
        ctx.fillRect(16, 12, 32, 12);
        ctx.fillRect(14, 18, 6, 14);
        ctx.fillRect(44, 18, 6, 14);
        ctx.fillStyle = '#4a2e1b'; // Hair main body
        ctx.fillRect(18, 10, 28, 10);
        ctx.fillRect(16, 14, 32, 6);
        // Swept bangs across forehead
        ctx.fillRect(20, 18, 12, 4);
        ctx.fillRect(22, 22, 6, 3);
        ctx.fillStyle = '#6e4428'; // Hair top highlight
        ctx.fillRect(22, 9, 20, 4);

        // 7. Brass explorer goggles pushed up on forehead
        ctx.fillStyle = '#381c08'; // Leather goggle strap
        ctx.fillRect(16, 16, 32, 3);
        // Left brass goggle
        ctx.fillStyle = '#d97706';
        ctx.fillRect(22, 13, 8, 8);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(23, 14, 6, 6);
        ctx.fillStyle = '#0284c7'; // Cyan lens
        ctx.fillRect(24, 15, 4, 4);
        ctx.fillStyle = '#ffffff'; // Glint
        ctx.fillRect(24, 15, 2, 2);
        // Right brass goggle
        ctx.fillStyle = '#d97706';
        ctx.fillRect(34, 13, 8, 8);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(35, 14, 6, 6);
        ctx.fillStyle = '#0284c7'; // Cyan lens
        ctx.fillRect(36, 15, 4, 4);
        ctx.fillStyle = '#ffffff'; // Glint
        ctx.fillRect(36, 15, 2, 2);

        // 8. Human facial features
        // Eyebrows
        ctx.fillStyle = '#362012';
        ctx.fillRect(23, 26, 6, 2);
        ctx.fillRect(35, 26, 6, 2);

        // Human Eyes (white sclera, dark pupil, bright cyan iris)
        // Left eye
        ctx.fillStyle = '#ffffff'; // Sclera
        ctx.fillRect(23, 29, 6, 4);
        ctx.fillStyle = '#0284c7'; // Cyan iris
        ctx.fillRect(25, 29, 3, 4);
        ctx.fillStyle = '#0f172a'; // Pupil
        ctx.fillRect(26, 30, 2, 2);
        ctx.fillStyle = '#ffffff'; // Eye specular reflection
        ctx.fillRect(25, 29, 1, 1);

        // Right eye
        ctx.fillStyle = '#ffffff'; // Sclera
        ctx.fillRect(35, 29, 6, 4);
        ctx.fillStyle = '#0284c7'; // Cyan iris
        ctx.fillRect(36, 29, 3, 4);
        ctx.fillStyle = '#0f172a'; // Pupil
        ctx.fillRect(37, 30, 2, 2);
        ctx.fillStyle = '#ffffff'; // Eye specular reflection
        ctx.fillRect(36, 29, 1, 1);

        // Nose
        ctx.fillStyle = '#c68a5f';
        ctx.fillRect(31, 31, 2, 5);
        ctx.fillRect(29, 35, 6, 2);

        // Warm traveler's smile
        ctx.fillStyle = '#995832';
        ctx.fillRect(29, 39, 6, 2);
        ctx.fillStyle = '#c68a5f';
        ctx.fillRect(30, 40, 4, 1);
    }

    export function openAtlasDialogue(explorerEntity) {
        activeKaelEntity = explorerEntity;
        currentKaelNode = 'start';
        const modal = document.getElementById('atlas-dialogue-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        drawKaelPortrait();
        renderKaelNode('start');
        unlockAchievement('first_contact');
    }

    export function closeAtlasDialogue() {
        setPlayerTalkedToKael(true);
        const modal = document.getElementById('atlas-dialogue-modal');
        if (modal) modal.classList.add('hidden');
        activeKaelEntity = null;
    }

    export function renderKaelNode(nodeKey) {
        const node = KAEL_DIALOGUES[nodeKey] || KAEL_DIALOGUES.start;
        currentKaelNode = nodeKey;

        const speakerEl = document.getElementById('atlas-dialogue-speaker');
        if (speakerEl) speakerEl.innerText = node.speaker || 'Kael:';

        const textEl = document.getElementById('atlas-speech-text');
        if (textEl) textEl.innerText = node.text;

        const optsContainer = document.getElementById('atlas-dialogue-options');
        if (optsContainer) {
            optsContainer.innerHTML = node.options.map((opt, idx) => `
                <button type="button" class="atlas-floating-option-btn" onclick="handleAtlasDialogueChoice(${idx})">
                    <span class="atlas-option-bullet">▶</span>
                    <span class="atlas-option-label">${opt.label}</span>
                </button>
            `).join('');
        }
    }

    export function handleAtlasDialogueChoice(choiceIndex) {
        setPlayerTalkedToKael(true);
        const node = KAEL_DIALOGUES[currentKaelNode] || KAEL_DIALOGUES.start;
        const opt = node.options[choiceIndex];
        if (!opt) return;

        playSound('click');
        if (opt.action === 'open_market') {
            const targetKael = activeKaelEntity;
            closeAtlasDialogue();
            openAtlasMarket(targetKael);
        } else if (opt.action === 'close') {
            closeAtlasDialogue();
        } else if (opt.next) {
            renderKaelNode(opt.next);
        }
    }

    // --- Atlas Outpost Market Controller ---
    export let currentAtlasCategory = 'all';

    export function switchAtlasCategory(category) {
        currentAtlasCategory = category;
        playSound('click', { isUI: true, vol: 0.8 });
        const tabs = ['all', 'flora', 'relic', 'gear', 'planar', 'blocks'];
        tabs.forEach(t => {
            const btn = document.getElementById(`atlas-tab-${t}-btn`);
            if (btn) {
                if (t === category) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            }
        });
        renderAtlasMarketWares();
    }

    export function openAtlasMarket(explorerEntity) {
        const modal = document.getElementById('atlas-market-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        currentAtlasCategory = 'all';
        const tabs = ['all', 'flora', 'relic', 'gear', 'planar', 'blocks'];
        tabs.forEach(t => {
            const btn = document.getElementById(`atlas-tab-${t}-btn`);
            if (btn) {
                if (t === 'all') btn.classList.add('active');
                else btn.classList.remove('active');
            }
        });
        updateEmeraldsUI();
        renderAtlasMarketWares();
    }

    export function closeAtlasMarket() {
        const modal = document.getElementById('atlas-market-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = '';
        }
    }

    export function renderAtlasMarketWares() {
        try {
            const grid = document.getElementById('atlas-market-grid');
            if (!grid) return;

            const catalog = (typeof window !== 'undefined' && window.ATLAS_CATALOG) ? window.ATLAS_CATALOG : (typeof ATLAS_CATALOG !== 'undefined' ? ATLAS_CATALOG : []);
            const balance = getPlayerTectoniteGems();

            // Update tab count badges dynamically
            const elAll = document.getElementById('atlas-tab-all-count');
            if (elAll) elAll.innerText = catalog.length;
            const elFlora = document.getElementById('atlas-tab-flora-count');
            if (elFlora) elFlora.innerText = catalog.filter(i => i.category === 'flora').length;
            const elRelic = document.getElementById('atlas-tab-relic-count');
            if (elRelic) elRelic.innerText = catalog.filter(i => i.category === 'relic').length;
            const elGear = document.getElementById('atlas-tab-gear-count');
            if (elGear) elGear.innerText = catalog.filter(i => i.category === 'gear').length;
            const blocksCount = catalog.filter(i => i.category === 'tiles' || i.category === 'material' || i.category === 'materials').length;
            const elBlocks = document.getElementById('atlas-tab-blocks-count') || document.getElementById('atlas-tab-planar-count');
            if (elBlocks) elBlocks.innerText = blocksCount;

            const filteredItems = catalog.filter(item => {
                if (currentAtlasCategory === 'all') return true;
                if (currentAtlasCategory === 'flora') return item.category === 'flora';
                if (currentAtlasCategory === 'relic') return item.category === 'relic';
                if (currentAtlasCategory === 'gear') return item.category === 'gear';
                if (currentAtlasCategory === 'planar' || currentAtlasCategory === 'blocks') {
                    return item.category === 'tiles' || item.category === 'material' || item.category === 'materials';
                }
                return true;
            });

            if (filteredItems.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full flex flex-col items-center justify-center p-8 text-center text-[#8292a0] font-['VT323']">
                        <span class="text-3xl mb-1 text-cyan-300">No Wares In Category</span>
                        <span class="text-base text-[#94a3b8]">Kael has no expedition wares in this category at the moment.</span>
                    </div>
                `;
                return;
            }

            const tectoniteSrc = (typeof textures !== 'undefined' && textures && textures[IDS?.TECTONITE_CRYSTAL]?.src) || '';

            grid.innerHTML = filteredItems.map(item => {
                const stock = (typeof window !== 'undefined' && window.AtlasTradeManager) ? window.AtlasTradeManager.getStock(item.id) : item.baseStock;
                const canAfford = balance >= item.cost;
                const inStock = stock > 0;
                const itemSrc = (typeof textures !== 'undefined' && textures && textures[item.itemId]?.src) || '';

                let categoryName = 'Frontier Supply';
                let categoryColor = '#22d3ee';
                if (item.category === 'flora') {
                    categoryName = 'Biome Flora';
                    categoryColor = '#34d399';
                } else if (item.category === 'relic') {
                    categoryName = 'Audio Disc';
                    categoryColor = '#f472b6';
                } else if (item.category === 'gear') {
                    categoryName = 'Survey Gear';
                    categoryColor = '#fbbf24';
                } else if (item.category === 'tiles') {
                    categoryName = 'Frontier Block';
                    categoryColor = '#38bdf8';
                } else if (item.category === 'material' || item.category === 'materials') {
                    categoryName = 'Tectonite Core';
                    categoryColor = '#22d3ee';
                }

                let buttonLabel = 'Trade';
                let buttonDisabledAttr = '';
                let buttonStyleClass = '!bg-[#0e7490] hover:!bg-[#0891b2] !text-white';
                if (!inStock) {
                    buttonLabel = 'Sold Out';
                    buttonDisabledAttr = 'disabled';
                    buttonStyleClass = '!bg-[#2d353e] !text-[#64748b] opacity-60 cursor-not-allowed';
                } else if (!canAfford) {
                    const diff = item.cost - balance;
                    buttonLabel = `Need ${diff} Gem${diff === 1 ? '' : 's'}`;
                    buttonDisabledAttr = 'disabled';
                    buttonStyleClass = '!bg-[#172836] !text-[#67e8f9] opacity-80 cursor-not-allowed border-cyan-900';
                }

                return `
                    <div class="atlas-market-card flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-center mb-2">
                                <span class="atlas-ware-badge" style="background: ${categoryColor}18; color: ${categoryColor}; border: 1px solid ${categoryColor}66;">
                                    ${categoryName}
                                </span>
                                ${inStock ? `
                                    <span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-600/50 flex items-center gap-1 shadow-inner">
                                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                        <span>STOCK: ${stock}/${item.baseStock}</span>
                                    </span>
                                ` : `
                                    <span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-red-400 bg-red-950/60 border border-red-600/50 shadow-inner">
                                        SOLD OUT
                                    </span>
                                `}
                            </div>

                            <div class="flex items-start gap-3 mb-2">
                                <div class="atlas-item-icon-frame flex-shrink-0">
                                    ${itemSrc ? `<img src="${itemSrc}" class="pixelated w-8 h-8 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" alt="${item.name}" />` : ''}
                                </div>
                                <div class="flex-1 min-w-0">
                                    <div class="text-lg sm:text-xl font-bold text-cyan-200 font-['VT323'] leading-tight truncate drop-shadow-[1px_1px_0_#000]">${item.name}</div>
                                    <p class="text-xs sm:text-sm text-[#95a5b5] font-['VT323'] leading-snug line-clamp-2 m-0 mt-0.5 drop-shadow-[1px_1px_0_#000]">${item.description}</p>
                                </div>
                            </div>
                        </div>

                        <div class="flex items-center justify-between pt-2 border-t border-[#2b3542] mt-auto">
                            <div class="flex items-center gap-1.5 bg-[#12161b] px-2.5 py-1 border border-[#2b3542] shadow-inner">
                                ${tectoniteSrc ? `<img src="${tectoniteSrc}" class="pixelated w-5 h-5 object-contain" alt="Tectonite Gem" />` : getPixelTectoniteGemSvg(16)}
                                <span class="text-xl sm:text-2xl font-bold text-[#22d3ee] font-['VT323'] leading-none drop-shadow-[1px_1px_0_#000]">${item.cost}</span>
                                <span class="text-[11px] text-amber-300 font-['VT323'] uppercase tracking-wider">TECTONITE</span>
                            </div>
                            <button class="mc-btn ${buttonStyleClass} !w-auto !min-w-[90px] !px-3 !py-1 !text-lg !font-['VT323']" 
                                    onclick="window.AtlasTradeManager ? window.AtlasTradeManager.buyItem('${item.id}') : null" ${buttonDisabledAttr}>
                                ${buttonLabel}
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (err) {
            console.error('Error rendering Atlas Market wares:', err);
        }
    }

    // --- Tectonic Forge Station Controller ---
    let forgeSlottedGear = null;
    let forgeSlottedCatalyst = null;
    let selectedForgeBlueprintId = null;
    let forgePressure = 45; // 0..100 PSI hydraulic pressure
    let forgeCraftQueue = []; // [{ id, title, outputId, outputCount, progressMs, durationMs, refundItems }]
    let forgeTickInterval = null;

    export const DIAMOND_TO_TECTONIC_MAP = DIAMOND_TO_TECTONITE_MAP || {
        [IDS.DIAMOND_SWORD]: IDS.TECTONITE_SWORD,
        [IDS.DIAMOND_PICKAXE]: IDS.TECTONITE_PICKAXE,
        [IDS.DIAMOND_AXE]: IDS.TECTONITE_AXE,
        [IDS.DIAMOND_SHOVEL]: IDS.TECTONITE_SHOVEL,
        [IDS.HELMET_DIAMOND]: IDS.TECTONITE_HELMET,
        [IDS.CHESTPLATE_DIAMOND]: IDS.TECTONITE_CHESTPLATE,
        [IDS.LEGGINGS_DIAMOND]: IDS.TECTONITE_LEGGINGS,
        [IDS.BOOTS_DIAMOND]: IDS.TECTONITE_BOOTS
    };

    function getLiveInventoryRef() {
        return (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
    }

    function ensureForgeTickRunning() {
        if (forgeTickInterval) return;
        forgeTickInterval = setInterval(() => {
            const modal = document.getElementById('tectonic-forge-modal');
            const isOpen = modal && !modal.classList.contains('hidden');

            // Gentle hydraulic pressure decay toward baseline 25 PSI
            if (forgePressure > 25) {
                forgePressure = Math.max(25, forgePressure - 0.35);
            }

            if (forgeCraftQueue.length > 0) {
                const job = forgeCraftQueue[0];
                const pressureMult = forgePressure >= 75 ? 1.55 : (forgePressure >= 45 ? 1.2 : 0.9);
                job.progressMs += 100 * pressureMult;

                if (job.progressMs >= job.durationMs) {
                    forgeCraftQueue.shift();
                    if (typeof window !== 'undefined' && typeof window.giveItem === 'function') {
                        window.giveItem(job.outputId, job.outputCount);
                    } else if (typeof giveItem === 'function') {
                        giveItem(job.outputId, job.outputCount);
                    }
                    playSound('tectonic_forge');
                    showToast(`Tectonic Forge complete: ${ID_NAMES[job.outputId] || job.title} x${job.outputCount}!`);

                    unlockAchievement('tectonic_forge');
                    if (Object.values(DIAMOND_TO_TECTONIC_MAP).includes(job.outputId)) {
                        unlockAchievement('tectonic_technician');
                    }
                    if ([IDS.TECTONITE_SWORD, IDS.TECTONITE_PICKAXE, IDS.TECTONITE_AXE, IDS.TECTONITE_SHOVEL].includes(job.outputId)) {
                        unlockAchievement('tectonic_arsenal');
                    }
                    if ([IDS.TECTONITE_HELMET, IDS.TECTONITE_CHESTPLATE, IDS.TECTONITE_LEGGINGS, IDS.TECTONITE_BOOTS].includes(job.outputId)) {
                        checkArmorAchievements();
                    }
                    recordCareerStat('tectoniteForged', 1);
                    if (typeof window !== 'undefined') {
                        if (typeof window.onQuestEvent === 'function') window.onQuestEvent('craft_item', job.outputId, job.outputCount);
                        if (typeof window.onCodexDiscover === 'function') window.onCodexDiscover('gadgets', 'tectonic_gear');
                        if (typeof window.updateUI === 'function') window.updateUI();
                    }
                }
            } else if (!isOpen && forgePressure <= 25.1) {
                clearInterval(forgeTickInterval);
                forgeTickInterval = null;
            }

            if (isOpen) {
                renderTectonicForgeDynamicWidgets();
            }
        }, 100);
    }

    export function openTectonicForge(x, y) {
        forgeSlottedGear = null;
        forgeSlottedCatalyst = null;
        selectedForgeBlueprintId = null;
        const modal = document.getElementById('tectonic-forge-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        syncCurrencyTextureImages();
        ensureForgeTickRunning();
        renderTectonicForgeUI();
    }

    export function closeTectonicForge() {
        const modal = document.getElementById('tectonic-forge-modal');
        if (modal) modal.classList.add('hidden');
        forgeSlottedGear = null;
        forgeSlottedCatalyst = null;
        selectedForgeBlueprintId = null;
        releaseMenuFocusToGame();
    }

    export function pumpTectonicPressure() {
        forgePressure = Math.min(100, Math.round(forgePressure + 18));
        playSound('tectonic_forge', { vol: 0.65 });
        ensureForgeTickRunning();
        renderTectonicForgeDynamicWidgets();
    }

    // --- Minecraft In-World Real-Time Sign System ---
    let activeSignCoord = null;
    export let isSignEditorOpen = false;
    let inlineSignText = '';
    let signKeydownListener = null;
    let signBlinkInterval = null;

    let signOpenedAt = 0;
    export function getSignOpenedAt() {
        return signOpenedAt;
    }

    export function getActiveSignCoord() {
        return activeSignCoord;
    }

    export function updateSignInlinePosition() {
        if (!isSignEditorOpen || !activeSignCoord) return;
        const editorEl = document.getElementById('sign-inline-editor');
        if (!editorEl) return;
        const canvas = document.getElementById('gameCanvas');
        const rect = canvas ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
        const engineCam = (typeof window !== 'undefined' && window.camera) ? window.camera : (typeof camera !== 'undefined' ? camera : null);
        const camX = engineCam ? engineCam.x : 0;
        const camY = engineCam ? engineCam.y : 0;
        const tileSize = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
        const sCX = rect.left + (activeSignCoord.x * tileSize + tileSize / 2 - camX);
        const sCY = rect.top + (activeSignCoord.y * tileSize - camY);
        // Clamp to stay on screen viewport
        const clampedX = Math.max(140, Math.min(window.innerWidth - 140, sCX));
        const clampedY = Math.max(50, Math.min(window.innerHeight - 40, sCY - 8));
        editorEl.style.left = `${Math.round(clampedX)}px`;
        editorEl.style.top = `${Math.round(clampedY)}px`;
    }

    export function focusSignLine(idx) {
        // Compatibility stub
    }

    export function updateSignLineCounter(idx) {
        // Compatibility stub
    }

    export function openSignEditor(gx, gy, isNew = false) {
        // If already editing a sign, save previous first
        if (isSignEditorOpen && activeSignCoord) {
            closeSignEditor(true);
        }

        signOpenedAt = Date.now();
        if (typeof window !== 'undefined') window.signOpenedAt = signOpenedAt;

        activeSignCoord = { x: gx, y: gy };
        isSignEditorOpen = true;
        if (typeof window !== 'undefined') {
            window.isSignEditorOpen = true;
            window.activeSignCoord = activeSignCoord;
        }

        // Halt any pending player key movements
        clearInputKeysState(keys);

        // Hide hover tooltip if visible
        const hoverTip = document.getElementById('sign-hover-tooltip');
        if (hoverTip) {
            hoverTip.classList.add('hidden');
            hoverTip.style.display = 'none';
        }

        const liveSigns = (typeof window !== 'undefined' && window.signs) ? window.signs : (typeof signs !== 'undefined' ? signs : null);
        const signData = liveSigns ? liveSigns.get(`${gx}_${gy}`) : null;
        inlineSignText = signData?.text || (Array.isArray(signData?.lines) ? signData.lines.filter(Boolean).join('\n') : '');

        const editorEl = document.getElementById('sign-inline-editor');
        const textEl = document.getElementById('sign-inline-text');
        const cursorEl = document.getElementById('sign-inline-cursor');

        if (editorEl && textEl && cursorEl) {
            textEl.textContent = inlineSignText;
            cursorEl.textContent = '|';
            cursorEl.style.opacity = '1';
            editorEl.classList.remove('hidden');
            editorEl.style.display = 'block';
            updateSignInlinePosition();
        }

        // Start blinking cursor (| blinking every 450ms)
        if (signBlinkInterval) clearInterval(signBlinkInterval);
        let cursorVisible = true;
        signBlinkInterval = setInterval(() => {
            cursorVisible = !cursorVisible;
            const c = document.getElementById('sign-inline-cursor');
            if (c) c.style.opacity = cursorVisible ? '1' : '0';
        }, 450);

        // Attach keyboard listener for real-time typing
        if (signKeydownListener) {
            window.removeEventListener('keydown', signKeydownListener, true);
        }

        signKeydownListener = (e) => {
            if (!isSignEditorOpen) return;

            // Enter: finish and save
            if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                if (e.shiftKey) {
                    // Shift+Enter: newline up to 4 lines
                    const lines = inlineSignText.split('\n');
                    if (lines.length < 4) {
                        inlineSignText += '\n';
                        const t = document.getElementById('sign-inline-text');
                        if (t) t.textContent = inlineSignText;
                        updateSignInlinePosition();
                    }
                } else {
                    closeSignEditor(true);
                }
                return;
            }

            // Escape: close and save
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                closeSignEditor(true);
                return;
            }

            // Backspace: delete character
            if (e.key === 'Backspace') {
                e.preventDefault();
                e.stopPropagation();
                if (inlineSignText.length > 0) {
                    inlineSignText = inlineSignText.slice(0, -1);
                    const t = document.getElementById('sign-inline-text');
                    if (t) t.textContent = inlineSignText;
                    updateSignInlinePosition();
                }
                return;
            }

            // Printable single-character input
            if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();
                e.stopPropagation();
                const lines = inlineSignText.split('\n');
                const curLine = lines[lines.length - 1] || '';
                if (curLine.length < 24 && inlineSignText.length < 96) {
                    inlineSignText += e.key;
                    const t = document.getElementById('sign-inline-text');
                    if (t) t.textContent = inlineSignText;
                    updateSignInlinePosition();
                }
                return;
            }
        };

        window.addEventListener('keydown', signKeydownListener, true);
    }

    export function closeSignEditor(save = true) {
        if (!isSignEditorOpen && !activeSignCoord) return;

        isSignEditorOpen = false;
        if (typeof window !== 'undefined') {
            window.isSignEditorOpen = false;
            window.activeSignCoord = null;
        }

        if (signBlinkInterval) {
            clearInterval(signBlinkInterval);
            signBlinkInterval = null;
        }

        if (signKeydownListener) {
            window.removeEventListener('keydown', signKeydownListener, true);
            signKeydownListener = null;
        }

        const editorEl = document.getElementById('sign-inline-editor');
        if (editorEl) {
            editorEl.classList.add('hidden');
            editorEl.style.display = 'none';
        }

        const modal = document.getElementById('sign-edit-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }

        if (save && activeSignCoord) {
            const fullText = inlineSignText.trimEnd();
            let lines = fullText.split('\n').map(l => l.slice(0, 24));
            while (lines.length < 4) lines.push('');
            lines = lines.slice(0, 4);

            const liveSigns = (typeof window !== 'undefined' && window.signs) ? window.signs : (typeof signs !== 'undefined' ? signs : null);
            if (liveSigns) {
                liveSigns.set(`${activeSignCoord.x}_${activeSignCoord.y}`, {
                    text: fullText,
                    lines: lines
                });
            }

            if (typeof syncSign === 'function') {
                syncSign(activeSignCoord.x, activeSignCoord.y, fullText, lines);
            } else if (typeof window !== 'undefined' && typeof window.syncSign === 'function') {
                window.syncSign(activeSignCoord.x, activeSignCoord.y, fullText, lines);
            }

            if (typeof playSound === 'function') {
                playSound('step', { material: 'wood' });
            }

            if (!isMultiplayer && typeof saveCurrentWorld === 'function') {
                saveCurrentWorld();
            }
        }

        activeSignCoord = null;
        inlineSignText = '';
    }

    // =========================================================================
    // CAT COMPANION NAMING UI
    // =========================================================================
    export let activeCatForNaming = null;
    export const DEFAULT_CAT_NAMES = ['Whiskers', 'Luna', 'Milo', 'Mittens', 'Oliver', 'Bella', 'Simba', 'Chloe', 'Shadow', 'Cleo', 'Jasper', 'Lily'];

    export function openCatNameDialog(cat) {
        if (!cat) return;
        activeCatForNaming = cat;
        if (typeof window !== 'undefined') window.activeCatForNaming = activeCatForNaming;

        const modal = document.getElementById('cat-name-modal');
        const input = document.getElementById('cat-name-input');
        if (!modal || !input) return;

        if (typeof window !== 'undefined' && typeof window.resetMouseInputState === 'function') {
            window.resetMouseInputState();
        }

        const defaultSuggested = DEFAULT_CAT_NAMES[Math.floor(Math.random() * DEFAULT_CAT_NAMES.length)];
        input.value = cat.name || defaultSuggested;

        modal.classList.remove('hidden');
        modal.style.display = 'flex';

        setTimeout(() => {
            if (!modal.classList.contains('hidden') && modal.style.display !== 'none') {
                input.focus();
                input.select();
            }
        }, 50);
    }

    export function closeCatNameDialog(save = true) {
        const modal = document.getElementById('cat-name-modal');
        const input = document.getElementById('cat-name-input');
        if (input && typeof input.blur === 'function') {
            input.blur();
        }
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }

        if (save && activeCatForNaming && input) {
            const trimmed = input.value.trim().substring(0, 16);
            if (trimmed) {
                activeCatForNaming.name = trimmed;
                showToast(`"${trimmed}" is now your faithful companion!`);
                if (typeof playSound === 'function') {
                    playSound('cat_purr', { vol: 0.7 });
                }
            }
            if (!isMultiplayer && typeof saveCurrentWorld === 'function') {
                saveCurrentWorld();
            }
        }
        activeCatForNaming = null;
        if (typeof window !== 'undefined') {
            window.activeCatForNaming = null;
            if (typeof window.resetMouseInputState === 'function') window.resetMouseInputState();
        }
        releaseMenuFocusToGame();
    }

    function renderTectonicForgeDynamicWidgets() {
        const pFill = document.getElementById('forge-pressure-fill');
        const pVal = document.getElementById('forge-pressure-value');
        const pStat = document.getElementById('forge-pressure-status');
        const qList = document.getElementById('forge-queue-list');
        const qBadge = document.getElementById('forge-queue-badge');

        const psi = Math.round(forgePressure);
        if (pFill) pFill.style.width = `${psi}%`;
        if (pVal) pVal.innerText = `${psi} / 100 PSI`;
        if (pStat) {
            if (psi >= 75) {
                pStat.innerText = 'OVERDRIVE (1.55x)';
                pStat.className = 'text-emerald-400 uppercase font-bold';
            } else if (psi >= 45) {
                pStat.innerText = 'PRESSURIZED (1.2x)';
                pStat.className = 'text-cyan-300 uppercase';
            } else {
                pStat.innerText = 'STANDBY (0.9x)';
                pStat.className = 'text-amber-300 uppercase';
            }
        }

        if (qBadge) {
            qBadge.innerText = `${forgeCraftQueue.length} Active`;
        }
        if (qList) {
            if (forgeCraftQueue.length === 0) {
                qList.innerHTML = `<div class="text-xs text-[#8292a0] font-['VT323'] py-2 text-center">No active alloys in queue. Select gear or a blueprint below!</div>`;
            } else {
                qList.innerHTML = forgeCraftQueue.map((job, idx) => {
                    const pct = Math.min(100, Math.round((job.progressMs / job.durationMs) * 100));
                    const iconSrc = (typeof textures !== 'undefined' && textures && textures[job.outputId]?.src) || '';
                    return `
                        <div class="flex items-center gap-2 bg-[#161c24] border border-[#2b3542] px-2 py-1">
                            ${iconSrc ? `<img src="${iconSrc}" class="w-5 h-5 pixelated object-contain shrink-0" alt="" />` : ''}
                            <div class="flex-1 min-w-0">
                                <div class="flex items-center justify-between text-xs font-['VT323']">
                                    <span class="text-white truncate font-bold">${job.title} x${job.outputCount}</span>
                                    <span class="text-cyan-300 font-mono">${idx === 0 ? `${pct}%` : 'Queued'}</span>
                                </div>
                                <div class="h-1.5 bg-[#0a0e14] border border-[#263140] overflow-hidden mt-0.5">
                                    <div class="h-full bg-[#22d3ee] transition-all duration-100" style="width:${idx === 0 ? pct : 0}%;"></div>
                                </div>
                            </div>
                            <button type="button" class="text-xs text-red-400 hover:text-red-300 font-bold px-1.5" onclick="cancelForgeQueueJob(${idx})" title="Cancel & Refund">X</button>
                        </div>
                    `;
                }).join('');
            }
        }
    }

    export function renderTectonicForgeUI() {
        const gearSlot = document.getElementById('forge-slot-gear');
        const catalystSlot = document.getElementById('forge-slot-catalyst');
        const outputSlot = document.getElementById('forge-slot-output');
        const statusText = document.getElementById('forge-status-text');
        const craftBtn = document.getElementById('btn-tectonic-forge-craft');
        const eligibleTray = document.getElementById('forge-eligible-items');
        const blueprintsGrid = document.getElementById('forge-blueprints-grid');

        const selectedBp = selectedForgeBlueprintId
            ? (TECTONIC_FORGE_RECIPES || []).find(r => r.id === selectedForgeBlueprintId)
            : null;

        let targetOutputId = null;
        let targetOutputCount = 1;
        if (forgeSlottedGear && DIAMOND_TO_TECTONIC_MAP[forgeSlottedGear.id]) {
            targetOutputId = DIAMOND_TO_TECTONIC_MAP[forgeSlottedGear.id];
        } else if (selectedBp) {
            targetOutputId = selectedBp.output.id;
            targetOutputCount = selectedBp.output.count || 1;
        }

        if (gearSlot) {
            if (forgeSlottedGear) {
                const name = ID_NAMES[forgeSlottedGear.id] || 'Diamond Gear';
                const gearSrc = (typeof textures !== 'undefined' && textures && textures[forgeSlottedGear.id]?.src) || '';
                gearSlot.innerHTML = `
                    <div class="flex flex-col items-center gap-0.5 p-1">
                        ${gearSrc ? `<img src="${gearSrc}" class="w-8 h-8 pixelated object-contain" alt="${name}" />` : ''}
                        <span class="text-[11px] text-cyan-300 font-['VT323'] text-center leading-none truncate max-w-[56px] font-bold">${name}</span>
                    </div>
                `;
                gearSlot.classList.add('infuser-slot-active');
            } else if (selectedBp && selectedBp.inputs[0]) {
                const inp0 = selectedBp.inputs[0];
                const src0 = (typeof textures !== 'undefined' && textures && textures[inp0.id]?.src) || '';
                gearSlot.innerHTML = `
                    <div class="flex flex-col items-center gap-0.5 p-1 opacity-85">
                        ${src0 ? `<img src="${src0}" class="w-7 h-7 pixelated object-contain" alt="" />` : ''}
                        <span class="text-[11px] text-cyan-200 font-['VT323'] text-center leading-none truncate max-w-[56px]">${inp0.count}x ${ID_NAMES[inp0.id] || 'Core'}</span>
                    </div>
                `;
                gearSlot.classList.remove('infuser-slot-active');
            } else {
                gearSlot.innerHTML = `<span class="text-gray-500 text-xs font-['VT323'] text-center px-1">Empty Slot</span>`;
                gearSlot.classList.remove('infuser-slot-active');
            }
        }

        if (catalystSlot) {
            if (forgeSlottedCatalyst) {
                const shardSrc = (typeof textures !== 'undefined' && textures && textures[IDS.TECTONITE_SHARD]?.src) || '';
                catalystSlot.innerHTML = `
                    <div class="flex flex-col items-center gap-0.5 p-1">
                        ${shardSrc ? `<img src="${shardSrc}" class="w-8 h-8 pixelated object-contain" alt="Tectonite Shard" />` : ''}
                        <span class="text-[11px] text-amber-300 font-['VT323'] text-center leading-none font-bold">Shard x1</span>
                    </div>
                `;
                catalystSlot.classList.add('infuser-slot-active');
            } else if (selectedBp && selectedBp.inputs.length > 1) {
                const inp1 = selectedBp.inputs[1];
                const src1 = (typeof textures !== 'undefined' && textures && textures[inp1.id]?.src) || '';
                catalystSlot.innerHTML = `
                    <div class="flex flex-col items-center gap-0.5 p-1 opacity-85">
                        ${src1 ? `<img src="${src1}" class="w-7 h-7 pixelated object-contain" alt="" />` : ''}
                        <span class="text-[11px] text-amber-200 font-['VT323'] text-center leading-none truncate max-w-[56px]">+${selectedBp.inputs.length - 1} Inputs</span>
                    </div>
                `;
                catalystSlot.classList.remove('infuser-slot-active');
            } else {
                catalystSlot.innerHTML = `<span class="text-gray-500 text-xs font-['VT323'] text-center px-1">Empty Slot</span>`;
                catalystSlot.classList.remove('infuser-slot-active');
            }
        }

        const slotReady = !!(forgeSlottedGear && forgeSlottedCatalyst && DIAMOND_TO_TECTONIC_MAP[forgeSlottedGear.id]);
        const bpReady = !!(selectedBp && selectedBp.inputs.every(req => hasRecipeInput(req)));
        const ready = slotReady || bpReady;

        if (outputSlot) {
            if ((slotReady || selectedBp) && targetOutputId) {
                const outName = ID_NAMES[targetOutputId] || 'Tectonite Alloy';
                const outSrc = (typeof textures !== 'undefined' && textures && textures[targetOutputId]?.src) || '';
                outputSlot.innerHTML = `
                    <div class="flex flex-col items-center gap-0.5 p-1">
                        ${outSrc ? `<img src="${outSrc}" class="w-8 h-8 pixelated object-contain" alt="${outName}" />` : ''}
                        <span class="text-[11px] text-amber-300 font-['VT323'] text-center leading-none truncate max-w-[56px] font-bold">${outName}${targetOutputCount > 1 ? ` x${targetOutputCount}` : ''}</span>
                    </div>
                `;
            } else {
                outputSlot.innerHTML = `<span class="text-gray-500 text-xs font-['VT323'] text-center px-1">Output</span>`;
            }
        }

        if (craftBtn) craftBtn.disabled = !ready;

        if (statusText) {
            if (ready) {
                statusText.innerHTML = `<span class="text-emerald-400 font-bold">Ready to forge ${ID_NAMES[targetOutputId]} x${targetOutputCount}! Pump chamber pressure for faster compression.</span>`;
            } else if (selectedBp) {
                const missing = selectedBp.inputs.filter(req => !hasRecipeInput(req)).map(req => `${req.count}x ${ID_NAMES[req.id] || 'Item'}`).join(', ');
                statusText.innerHTML = `<span class="text-amber-300">Missing for ${ID_NAMES[selectedBp.output.id]}: ${missing || 'materials'}</span>`;
            } else if (!forgeSlottedGear) {
                statusText.innerText = "Select Diamond equipment, a Tectonite Shard, or a Forge Blueprint below.";
            } else if (!forgeSlottedCatalyst) {
                statusText.innerText = "Select 1 Tectonite Shard to complete hydraulic bonding.";
            }
        }

        if (eligibleTray) {
            const liveInv = getLiveInventoryRef();
            const eligible = [];
            liveInv.forEach((slot, idx) => {
                if (!slot) return;
                if (DIAMOND_TO_TECTONIC_MAP[slot.id]) {
                    eligible.push({ slotIndex: idx, item: slot, type: 'gear' });
                } else if (slot.id === IDS.TECTONITE_SHARD) {
                    eligible.push({ slotIndex: idx, item: slot, type: 'catalyst' });
                }
            });

            if (eligible.length === 0) {
                eligibleTray.innerHTML = `<span class="text-xs text-[#8292a0] font-['VT323']">No Diamond gear or Tectonite Shards found in backpack.</span>`;
            } else {
                eligibleTray.innerHTML = eligible.map(el => {
                    const isSelected = (el.type === 'gear' && forgeSlottedGear?.slotIndex === el.slotIndex) ||
                                       (el.type === 'catalyst' && forgeSlottedCatalyst?.slotIndex === el.slotIndex);
                    const name = ID_NAMES[el.item.id] || 'Item';
                    const elSrc = (typeof textures !== 'undefined' && textures && textures[el.item.id]?.src) || '';
                    return `
                        <button type="button" class="eligible-chip ${isSelected ? 'border-amber-400 bg-[#1b2938]' : ''} flex items-center gap-1.5" 
                                onclick="handleForgeEligibleClick(${el.slotIndex}, '${el.type}')">
                            ${elSrc ? `<img src="${elSrc}" class="w-5 h-5 pixelated object-contain flex-shrink-0" alt="" />` : ''}
                            <span class="text-xs ${el.type === 'gear' ? 'text-cyan-300' : 'text-amber-300'} font-['VT323']">
                                ${name} ${el.item.count > 1 ? `(${el.item.count})` : ''}
                            </span>
                        </button>
                    `;
                }).join('');
            }
        }

        if (blueprintsGrid) {
            const blueprints = Array.isArray(TECTONIC_FORGE_RECIPES) ? TECTONIC_FORGE_RECIPES : [];
            blueprintsGrid.innerHTML = blueprints.map(bp => {
                const outName = ID_NAMES[bp.output.id] || bp.name || 'Alloy';
                const outSrc = (typeof textures !== 'undefined' && textures && textures[bp.output.id]?.src) || '';
                const craftable = bp.inputs.every(req => hasRecipeInput(req));
                const isSelected = selectedForgeBlueprintId === bp.id;
                const reqText = bp.inputs.map(req => `${req.count}x ${(ID_NAMES[req.id] || 'Item').replace('Diamond ', 'Dia. ').replace('Tectonite ', 'Tec. ')}`).join(' + ');
                return `
                    <button type="button"
                        class="text-left p-2 border-2 transition-colors flex items-center gap-2 ${isSelected ? 'border-cyan-400 bg-[#132938]' : (craftable ? 'border-emerald-600/70 bg-[#142029] hover:border-cyan-400' : 'border-[#2b3542] bg-[#12161b] opacity-75 hover:opacity-100')}"
                        onclick="selectForgeBlueprint('${bp.id}')">
                        <div class="w-8 h-8 bg-[#0b1016] border border-[#2b3542] flex items-center justify-center shrink-0">
                            ${outSrc ? `<img src="${outSrc}" class="w-6 h-6 pixelated object-contain" alt="" />` : ''}
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="text-sm font-bold font-['VT323'] truncate ${craftable ? 'text-white' : 'text-gray-300'}">${outName}${bp.output.count > 1 ? ` x${bp.output.count}` : ''}</div>
                            <div class="text-[11px] font-['VT323'] truncate ${craftable ? 'text-emerald-300' : 'text-gray-400'}">${reqText}</div>
                        </div>
                    </button>
                `;
            }).join('');
        }

        renderTectonicForgeDynamicWidgets();
    }

    export function selectForgeBlueprint(recipeId) {
        const bp = (TECTONIC_FORGE_RECIPES || []).find(r => r.id === recipeId);
        if (!bp) return;
        selectedForgeBlueprintId = recipeId;
        forgeSlottedGear = null;
        forgeSlottedCatalyst = null;

        // If this is a Diamond -> Tectonite upgrade blueprint, auto-slot matching backpack items
        const liveInv = getLiveInventoryRef();
        const firstInput = bp.inputs[0];
        if (firstInput && DIAMOND_TO_TECTONIC_MAP[firstInput.id]) {
            const gIdx = liveInv.findIndex(s => s && s.id === firstInput.id);
            const cIdx = liveInv.findIndex(s => s && s.id === IDS.TECTONITE_SHARD);
            if (gIdx !== -1) forgeSlottedGear = { slotIndex: gIdx, id: liveInv[gIdx].id, count: liveInv[gIdx].count, durability: liveInv[gIdx].durability };
            if (cIdx !== -1) forgeSlottedCatalyst = { slotIndex: cIdx, id: liveInv[cIdx].id, count: liveInv[cIdx].count };
        }
        playSound('click');
        renderTectonicForgeUI();
    }

    export function handleForgeEligibleClick(slotIndex, type) {
        const liveInv = getLiveInventoryRef();
        const item = liveInv[slotIndex];
        if (!item) return;

        selectedForgeBlueprintId = null;
        if (type === 'gear' && DIAMOND_TO_TECTONIC_MAP[item.id]) {
            forgeSlottedGear = { slotIndex, id: item.id, count: item.count, durability: item.durability };
            playSound('click');
        } else if ((type === 'catalyst' || type === 'shard') && item.id === IDS.TECTONITE_SHARD) {
            forgeSlottedCatalyst = { slotIndex, id: item.id, count: item.count };
            playSound('click');
        }
        renderTectonicForgeUI();
    }
    export const handleEligibleItemClick = handleForgeEligibleClick;

    export function handleForgeSlotClick(slotType) {
        if (slotType === 'gear' && forgeSlottedGear) {
            forgeSlottedGear = null;
            playSound('click');
            renderTectonicForgeUI();
        } else if ((slotType === 'catalyst' || slotType === 'shard') && forgeSlottedCatalyst) {
            forgeSlottedCatalyst = null;
            playSound('click');
            renderTectonicForgeUI();
        }
    }

    export function cancelForgeQueueJob(idx) {
        const job = forgeCraftQueue[idx];
        if (!job) return;
        forgeCraftQueue.splice(idx, 1);
        if (Array.isArray(job.refundItems)) {
            job.refundItems.forEach(rf => {
                if (typeof giveItem === 'function') giveItem(rf.id, rf.count);
            });
        }
        playSound('click');
        renderTectonicForgeUI();
        if (typeof updateUI === 'function') updateUI();
    }

    export function enqueueTectonicForgeCraft() {
        if (forgeCraftQueue.length >= 4) {
            showToast('Alloy Craft Queue is full (max 4 jobs).');
            return;
        }
        const liveInv = getLiveInventoryRef();

        // Mode A: Slotted Diamond Gear + Tectonite Shard
        if (forgeSlottedGear && forgeSlottedCatalyst && DIAMOND_TO_TECTONIC_MAP[forgeSlottedGear.id]) {
            const targetId = DIAMOND_TO_TECTONIC_MAP[forgeSlottedGear.id];
            const gearSlot = liveInv[forgeSlottedGear.slotIndex];
            const shardSlot = liveInv[forgeSlottedCatalyst.slotIndex];

            if (!gearSlot || gearSlot.id !== forgeSlottedGear.id) {
                showToast('Diamond gear was moved or is missing!');
                forgeSlottedGear = null;
                renderTectonicForgeUI();
                return;
            }
            if (!shardSlot || shardSlot.id !== IDS.TECTONITE_SHARD) {
                showToast('Tectonite Shard was moved or is missing!');
                forgeSlottedCatalyst = null;
                renderTectonicForgeUI();
                return;
            }

            const baseId = gearSlot.id;
            gearSlot.count--;
            if (gearSlot.count <= 0) liveInv[forgeSlottedGear.slotIndex] = null;
            shardSlot.count--;
            if (shardSlot.count <= 0) liveInv[forgeSlottedCatalyst.slotIndex] = null;

            forgeCraftQueue.push({
                id: `forge_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                title: ID_NAMES[targetId] || 'Tectonite Gear',
                outputId: targetId,
                outputCount: 1,
                progressMs: 0,
                durationMs: 2200,
                refundItems: [{ id: baseId, count: 1 }, { id: IDS.TECTONITE_SHARD, count: 1 }]
            });
            forgeSlottedGear = null;
            forgeSlottedCatalyst = null;
            playSound('tectonic_forge', { vol: 0.75 });
            ensureForgeTickRunning();
            renderTectonicForgeUI();
            if (typeof updateUI === 'function') updateUI();
            return;
        }

        // Mode B: Selected Tectonic Forge Blueprint
        if (selectedForgeBlueprintId) {
            const bp = (TECTONIC_FORGE_RECIPES || []).find(r => r.id === selectedForgeBlueprintId);
            if (!bp) return;
            if (!bp.inputs.every(req => hasRecipeInput(req))) {
                showToast('Missing blueprint materials in backpack.');
                return;
            }
            bp.inputs.forEach(req => consumeRecipeInput(req));
            forgeCraftQueue.push({
                id: `forge_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                title: ID_NAMES[bp.output.id] || bp.name || 'Tectonic Alloy',
                outputId: bp.output.id,
                outputCount: bp.output.count || 1,
                progressMs: 0,
                durationMs: 1900,
                refundItems: bp.inputs.map(req => ({ id: req.id, count: req.count }))
            });
            playSound('tectonic_forge', { vol: 0.75 });
            ensureForgeTickRunning();
            renderTectonicForgeUI();
            if (typeof updateUI === 'function') updateUI();
        }
    }

    export function initEmeraldSystem() {
        try {
            if (!localStorage.getItem('swc_claimed_achievements_v1')) {
                localStorage.setItem('swc_claimed_achievements_v1', JSON.stringify([]));
            }
        } catch (e) {
            console.error("Init emeralds error", e);
        }
        updateEmeraldsUI();
    }

    // Geometry Dash Style Shopkeeper Dialogues
    export const SHOPKEEPER_DIALOGUES = [
        "\"Welcome to the Skins Shop! Spend Emeralds earned from achievements on community skins, or sell your own!\"",
        "\"Hey there! Looking for fresh style? Complete achievements to earn Emeralds, then buy custom skins!\"",
        "\"You can upload your own skins and set their price up to 100 Emeralds!\"",
        "\"Achievements only pay out Emeralds once — no duplicate riches, keep it honest!\"",
        "\"Need more Emeralds? Defeat monsters, craft diamond gear, and finish master milestones!\"",
        "\"Everything here was crafted by players just like you! Take a look around.\""
    ];
    export let currentShopkeeperDialogueIdx = 0;

    export function cycleShopkeeperDialogue() {
        currentShopkeeperDialogueIdx = (currentShopkeeperDialogueIdx + 1) % SHOPKEEPER_DIALOGUES.length;
        const textEl = document.getElementById('shopkeeper-dialogue-text');
        if (textEl) {
            textEl.style.opacity = '0';
            setTimeout(() => {
                textEl.innerText = SHOPKEEPER_DIALOGUES[currentShopkeeperDialogueIdx];
                textEl.style.opacity = '1';
            }, 120);
        }
        if (typeof playSound === 'function') {
            playSound('click', { vol: 0.5 });
        }
    }

    export function drawShopkeeperAvatar() {
        const canvas = document.getElementById('shopkeeper-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 48, 48);

        ctx.fillStyle = '#08252a';
        ctx.fillRect(0, 0, 48, 48);

        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(10, 4, 28, 12);
        ctx.fillStyle = '#ffd34d';
        ctx.fillRect(8, 14, 32, 4);

        ctx.fillStyle = '#cda17c';
        ctx.fillRect(12, 18, 24, 18);

        ctx.fillStyle = '#aa7a54';
        ctx.fillRect(20, 24, 8, 12);

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(14, 22, 5, 4);
        ctx.fillStyle = '#2e7d32';
        ctx.fillRect(16, 22, 3, 4);

        ctx.fillStyle = '#00e5ff';
        ctx.fillRect(29, 20, 7, 7);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(31, 22, 3, 3);
        ctx.strokeStyle = '#ffd34d';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 19, 9, 9);

        ctx.fillStyle = '#3e2723';
        ctx.fillRect(8, 36, 32, 12);
        ctx.fillStyle = '#17b978';
        ctx.fillRect(21, 38, 6, 6);
        ctx.fillStyle = '#85ffc7';
        ctx.fillRect(23, 40, 2, 2);
    }

    export function switchSkinLibraryTab(tab) {
        const showingGallery = tab === 'gallery';
        document.getElementById('skin-tab-mine').classList.toggle('active', !showingGallery);
        document.getElementById('skin-tab-gallery').classList.toggle('active', showingGallery);
        document.getElementById('skin-grid').classList.toggle('hidden', showingGallery);
        document.getElementById('skin-gallery-panel').classList.toggle('hidden', !showingGallery);
        updateEmeraldsUI();
        if (showingGallery) {
            const isGuest = !currentUserProfile || currentUserProfile.isGuest;
            const guestBanner = document.getElementById('skin-shop-guest-banner');
            const accountContent = document.getElementById('skin-shop-account-content');
            if (isGuest) {
                if (guestBanner) guestBanner.classList.remove('hidden');
                if (accountContent) accountContent.classList.add('hidden');
            } else {
                if (guestBanner) guestBanner.classList.add('hidden');
                if (accountContent) accountContent.classList.remove('hidden');
                drawShopkeeperAvatar();
                loadSkinGallery();
            }
        }
    }

    export function getClientUid() {
        let uid = localStorage.getItem('swc_client_uid_v1');
        if (!uid) {
            uid = 'c_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
            localStorage.setItem('swc_client_uid_v1', uid);
        }
        return window.user?.uid || uid;
    }

    export function isMyGallerySkin(skin) {
        if (!skin) return false;
        try {
            const myPublished = JSON.parse(localStorage.getItem('swc_my_published_skins_v1') || '[]');
            if (skin.id && myPublished.includes(skin.id)) return true;
        } catch (e) {}
        const currentUid = getClientUid();
        if (skin.authorId && (skin.authorId === currentUid || (window.user?.uid && skin.authorId === window.user.uid))) return true;
        return false;
    }

    export function getPurchasedSkins() {
        try {
            const raw = localStorage.getItem('swc_purchased_skins_v1');
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    export function recordPurchasedSkin(skinId) {
        try {
            const list = getPurchasedSkins();
            if (!list.includes(skinId)) {
                list.push(skinId);
                localStorage.setItem('swc_purchased_skins_v1', JSON.stringify(list));
            }
        } catch (e) {}
    }

    export function isSkinInMySkins(gallerySkin) {
        if (!gallerySkin || !gallerySkin.data) return false;
        const savedSkins = getSavedSkins();
        const galleryDataStr = JSON.stringify(gallerySkin.data);
        return savedSkins.some(s => Array.isArray(s.data) && JSON.stringify(s.data) === galleryDataStr);
    }

    export function isSkinOwned(gallerySkin) {
        if (!gallerySkin) return false;
        if (isMyGallerySkin(gallerySkin)) return true;
        if (getPurchasedSkins().includes(gallerySkin.id)) return true;
        if (isSkinInMySkins(gallerySkin)) return true;
        const price = Math.min(100, Math.max(0, parseInt(gallerySkin.price, 10) || 0));
        if (price === 0) return false;
        return false;
    }

    export function openSkinOwnedModal(skin) {
        const titleEl = document.getElementById('skin-owned-name');
        const authorEl = document.getElementById('skin-owned-author');
        const previewCanvas = document.getElementById('skin-owned-preview');
        if (titleEl) titleEl.textContent = skin.name || 'Community Skin';
        if (authorEl) authorEl.textContent = 'by ' + (skin.authorName || 'Anonymous');
        if (previewCanvas && skin.data) {
            compileRemoteSkin(skin.data, previewCanvas);
        }
        const modal = document.getElementById('skin-owned-modal');
        if (modal) modal.classList.remove('hidden');
        if (typeof playSound === 'function') playSound('pop', { vol: 0.7 });
    }

    export function closeSkinOwnedModal() {
        const modal = document.getElementById('skin-owned-modal');
        if (modal) modal.classList.add('hidden');
    }

    export function goToMySkinsFromOwnedModal() {
        closeSkinOwnedModal();
        switchSkinLibraryTab('mine');
        renderSkinLibrary();
    }

    export async function loadSkinGallery() {
        const status = document.getElementById('skin-gallery-status');
        const grid = document.getElementById('skin-gallery-grid');
        if (!window.fbModules || !await ensureFirebase()) {
            status.innerText = 'Skins Shop unavailable without a Firebase connection.';
            return;
        }
        status.innerText = 'Loading community skins...';
        const { collection, onSnapshot } = window.fbModules;
        const galleryRef = collection(window.fbDb, 'artifacts', window.fbAppId, 'public', 'data', 'skin_gallery');
        onSnapshot(galleryRef, (snapshot) => {
            const gallerySkins = snapshot.docs.map(skinDoc => ({ id: skinDoc.id, ...skinDoc.data() }))
                .filter(skin => Array.isArray(skin.data) && skin.data.length === SKIN_W * SKIN_H)
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            grid.innerHTML = '';
            status.innerText = gallerySkins.length ? `${gallerySkins.length} community skin${gallerySkins.length === 1 ? '' : 's'}` : 'No community skins yet. Be the first to upload!';
            gallerySkins.forEach(skin => grid.appendChild(createGallerySkinCard(skin)));
        }, (err) => { 
            console.error('Gallery loading failed', err);
            status.innerText = 'Could not load the Skins Shop.'; 
        });
    }

    export function createGallerySkinCard(skin) {
        const card = document.createElement('div');
        card.className = 'skin-gallery-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', skin.name || 'Community Skin');
        
        const preview = document.createElement('canvas');
        compileRemoteSkin(skin.data, preview);
        
        const name = document.createElement('span');
        name.className = 'skin-gallery-card-name';
        name.textContent = skin.name || 'Community Skin';
        
        const author = document.createElement('span');
        author.className = 'skin-gallery-card-meta';
        author.textContent = 'by ' + (skin.authorName || 'Anonymous');

        const price = Math.min(100, Math.max(0, parseInt(skin.price, 10) || 0));
        const priceTag = document.createElement('span');
        if (price === 0) {
            priceTag.className = 'skin-price-tag skin-price-free';
            priceTag.innerText = 'FREE';
        } else {
            priceTag.className = 'skin-price-tag skin-price-cost';
            priceTag.innerHTML = `${getPixelEmeraldSvg(14)} ${price} Emeralds`;
        }

        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        const inMySkins = isSkinInMySkins(skin);
        const isOwned = isSkinOwned(skin);

        // Hover overlay actions matching My Skins
        const actions = document.createElement('div');
        actions.className = 'skin-card-actions';

        if (isGuest) {
            const guestBtn = document.createElement('button');
            guestBtn.className = 'skin-action buy';
            guestBtn.type = 'button';
            guestBtn.title = 'Guests cannot get skins from Skins Shop. Create an account or log in!';
            guestBtn.setAttribute('aria-label', 'Create account or log in to get skin');
            guestBtn.innerHTML = `${getPixelPadlockSvg(12)} Login`;
            guestBtn.onclick = (e) => {
                e.stopPropagation();
                buyAndEquipGallerySkin(skin);
            };
            actions.appendChild(guestBtn);
        } else if (inMySkins) {
            const equipBtn = document.createElement('button');
            equipBtn.className = 'skin-action equip';
            equipBtn.type = 'button';
            equipBtn.title = 'Already owned in My Skins';
            equipBtn.setAttribute('aria-label', 'Already owned in My Skins');
            equipBtn.innerText = '✓';
            equipBtn.onclick = (e) => {
                e.stopPropagation();
                buyAndEquipGallerySkin(skin);
            };
            actions.appendChild(equipBtn);
        } else if (isOwned || price === 0) {
            const equipBtn = document.createElement('button');
            equipBtn.className = 'skin-action equip';
            equipBtn.type = 'button';
            equipBtn.title = isOwned ? 'Equip (Owned)' : 'Get & Equip (Free)';
            equipBtn.setAttribute('aria-label', 'Equip Skin');
            equipBtn.innerText = '✓';
            equipBtn.onclick = (e) => {
                e.stopPropagation();
                buyAndEquipGallerySkin(skin);
            };
            actions.appendChild(equipBtn);
        } else {
            const buyBtn = document.createElement('button');
            buyBtn.className = 'skin-action buy';
            buyBtn.type = 'button';
            buyBtn.title = `Buy for ${price} Emeralds`;
            buyBtn.setAttribute('aria-label', `Buy for ${price} Emeralds`);
            buyBtn.innerHTML = `Buy (${price} ${getPixelEmeraldSvg(12)})`;
            buyBtn.onclick = (e) => {
                e.stopPropagation();
                buyAndEquipGallerySkin(skin);
            };
            actions.appendChild(buyBtn);
        }

        if (isMyGallerySkin(skin)) {
            const delBtn = document.createElement('button');
            delBtn.className = 'skin-action delete';
            delBtn.type = 'button';
            delBtn.title = 'Delete from Skins Shop';
            delBtn.setAttribute('aria-label', 'Delete from Skins Shop');
            delBtn.innerText = 'X';
            delBtn.onclick = async (e) => {
                e.stopPropagation();
                if (!confirm(`Delete "${skin.name || 'Skin'}" from the Skins Shop?`)) return;
                try {
                    const { deleteDoc, doc } = window.fbModules;
                    await deleteDoc(doc(window.fbDb, 'artifacts', window.fbAppId, 'public', 'data', 'skin_gallery', skin.id));
                    try {
                        const myPublished = JSON.parse(localStorage.getItem('swc_my_published_skins_v1') || '[]');
                        const filtered = myPublished.filter(id => id !== skin.id);
                        localStorage.setItem('swc_my_published_skins_v1', JSON.stringify(filtered));
                    } catch (e) {}
                    showToast('Skin removed from gallery.');
                } catch(err) {
                    console.error('Failed to delete skin', err);
                    showToast('Could not delete skin from gallery.');
                }
            };
            actions.appendChild(delBtn);
        }

        card.onclick = () => buyAndEquipGallerySkin(skin);
        card.onkeydown = (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                buyAndEquipGallerySkin(skin);
            }
        };

        card.append(preview, name, priceTag, author, actions);
        return card;
    }

    export function buyAndEquipGallerySkin(skin) {
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            showToast("Guests cannot get skins from the Skins Shop! Please create an account or log in.");
            const banner = document.getElementById('skin-shop-guest-banner');
            if (banner) {
                banner.classList.remove('hidden');
                banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            if (typeof playSound === 'function') playSound('hurt', { vol: 0.6 });
            return;
        }

        if (isSkinInMySkins(skin)) {
            openSkinOwnedModal(skin);
            showToast('You already own this skin!');
            return;
        }

        const price = Math.min(100, Math.max(0, parseInt(skin.price, 10) || 0));
        const owned = isSkinOwned(skin);

        if (owned || price === 0) {
            addGallerySkinToLibrary(skin);
            return;
        }

        const playerEmeralds = getPlayerEmeralds();
        if (playerEmeralds < price) {
            showToast(`Not enough Emeralds! (${price} needed, you have ${playerEmeralds})`);
            if (typeof playSound === 'function') playSound('hurt', { vol: 0.6 });
            return;
        }

        setPlayerEmeralds(playerEmeralds - price);
        recordPurchasedSkin(skin.id);
        addGallerySkinToLibrary(skin);
        showToast(`Purchased & equipped "${skin.name || 'Skin'}" for ${price} Emeralds!`);
        if (typeof playSound === 'function') playSound('craft', { vol: 1.0 });

        renderSkinLibrary();
        loadSkinGallery();
    }

    export function addGallerySkinToLibrary(gallerySkin) {
        const localSkin = { id: 'skin_' + Date.now(), name: gallerySkin.name || 'Gallery Skin', data: gallerySkin.data.slice() };
        const skins = getSavedSkins();
        skins.push(localSkin);
        saveSavedSkins(skins);
        selectSkin(localSkin.id, localSkin.data);
        showToast('Skin added and equipped!');
        renderSkinLibrary();
        const galleryPanel = document.getElementById('skin-gallery-panel');
        if (galleryPanel && !galleryPanel.classList.contains('hidden')) {
            loadSkinGallery();
        }
    }

    export function createSkinCard(name, skinData, canEdit, skinId) {
        const card = document.createElement('div');
        card.className = 'skin-card' + (activeSkinId === skinId ? ' selected' : '');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Use ' + name);
        card.onclick = () => selectSkin(skinId, skinData);
        card.onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectSkin(skinId, skinData); } };
        const preview = document.createElement('canvas');
        compileRemoteSkin(skinData, preview);
        const label = document.createElement('span');
        label.className = 'skin-card-name';
        label.textContent = name;
        card.appendChild(preview);
        card.appendChild(label);
        if (canEdit) {
            const actions = document.createElement('div');
            actions.className = 'skin-card-actions';
            actions.innerHTML = `
                <button class="skin-action edit" type="button" title="Edit skin" aria-label="Edit skin">
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" style="image-rendering: pixelated; shape-rendering: crispEdges;">
                        <rect x="1" y="13" width="2" height="2" fill="#334155"/>
                        <rect x="2" y="11" width="2" height="2" fill="#fde68a"/>
                        <rect x="4" y="9" width="2" height="2" fill="#fbbf24"/>
                        <rect x="6" y="7" width="2" height="2" fill="#fbbf24"/>
                        <rect x="8" y="5" width="2" height="2" fill="#fbbf24"/>
                        <rect x="10" y="3" width="2" height="2" fill="#94a3b8"/>
                        <rect x="12" y="1" width="2" height="2" fill="#f472b6"/>
                    </svg>
                </button>
                <button class="skin-action upload" type="button" title="Upload to Skins Shop" aria-label="Upload to Skins Shop">
                    <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
                        <path d="M7 1h2v6h3v2h-2v5H6V9H4V7h3V1z" fill="#4eed99"/>
                        <path d="M1 13h14v2H1z" fill="#fff"/>
                    </svg>
                </button>
                <button class="skin-action delete" type="button" title="Delete skin" aria-label="Delete skin">X</button>
            `;
            if (actions.children && actions.children.length >= 3) {
                actions.children[0].onclick = (event) => { event.stopPropagation(); editSkin(skinId); };
                actions.children[1].onclick = (event) => { event.stopPropagation(); openSkinUploadModal(skinId, name, skinData); };
                actions.children[2].onclick = (event) => { event.stopPropagation(); deleteSkin(skinId); };
            }
            card.appendChild(actions);
        }
        return card;
    }


    // --- Upload to Skins Shop Modal Logic ---
    export let pendingUploadSkinData = null;
    export let pendingUploadSkinId = null;
    export let currentUploadPrice = 0;

    export function openSkinUploadModal(skinId, name, skinData) {
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            showToast("Guests cannot publish skins to the Skins Shop! Please create an account or log in.");
            if (typeof playSound === 'function') playSound('hurt', { vol: 0.6 });
            return;
        }

        const candidateData = (skinData && Array.isArray(skinData)) ? skinData.slice() : getSkinSaveData();
        const paintedPixels = candidateData.filter(c => c && c !== 'transparent').length;
        if (paintedPixels < 16) {
            showToast('Cannot upload an empty or blank skin! Paint your skin first.');
            return;
        }

        pendingUploadSkinId = skinId;
        pendingUploadSkinData = candidateData;
        const nameInput = document.getElementById('skin-upload-name-input');
        if (nameInput) nameInput.value = name || 'My Skin';

        const priceSlider = document.getElementById('skin-upload-price-slider');
        if (priceSlider) {
            priceSlider.value = 0;
            updateSkinUploadPriceDisplay(0);
        }

        const previewCanvas = document.getElementById('skin-upload-preview');
        if (previewCanvas) {
            compileRemoteSkin(pendingUploadSkinData, previewCanvas);
        }

        document.getElementById('skin-upload-modal').classList.remove('hidden');
    }

    export function closeSkinUploadModal() {
        document.getElementById('skin-upload-modal').classList.add('hidden');
        pendingUploadSkinData = null;
        pendingUploadSkinId = null;
    }

    export function setSkinUploadPrice(val) {
        const slider = document.getElementById('skin-upload-price-slider');
        if (slider) slider.value = val;
        updateSkinUploadPriceDisplay(val);
    }

    export function updateSkinUploadPriceDisplay(val) {
        currentUploadPrice = parseInt(val, 10) || 0;
        const disp = document.getElementById('skin-upload-price-display');
        if (disp) disp.innerText = currentUploadPrice === 0 ? 'FREE' : `${currentUploadPrice} Emeralds`;
        const label = document.getElementById('skin-upload-price-val');
        if (label) {
            if (currentUploadPrice === 0) {
                label.innerHTML = `${getPixelEmeraldSvg(16)} <span class="text-[#85ffc7] font-bold text-xl">0 (Free)</span>`;
            } else {
                label.innerHTML = `${getPixelEmeraldSvg(16)} <span class="text-[#4eed99] font-bold text-xl">${currentUploadPrice} Emeralds</span>`;
            }
        }
        const priceNum = currentUploadPrice;
        document.querySelectorAll('.skin-upload-presets-grid .mc-btn').forEach(btn => {
            const btnText = btn.textContent.trim();
            const isMatch = (priceNum === 0 && btnText.includes('Free')) || (priceNum > 0 && btnText.startsWith(String(priceNum)));
            btn.classList.toggle('active-preset', isMatch);
        });
    }

    export async function confirmSkinUpload() {
        const nameInput = document.getElementById('skin-upload-name-input');
        const name = (nameInput?.value.trim() || 'Community Skin').slice(0, 24);
        const price = currentUploadPrice;

        if (!pendingUploadSkinData || !Array.isArray(pendingUploadSkinData) || pendingUploadSkinData.length !== SKIN_W * SKIN_H) {
            showToast('Invalid skin data.');
            return;
        }

        const btn = document.getElementById('btn-confirm-skin-upload');
        if (btn) {
            btn.disabled = true;
            btn.innerText = 'Publishing...';
        }

        const paintedPixels = (pendingUploadSkinData || []).filter(c => c && c !== 'transparent').length;
        if (paintedPixels < 16) {
            showToast('Cannot upload an empty or blank skin! Paint your skin first.');
            if (btn) {
                btn.disabled = false;
                btn.innerText = 'Publish';
            }
            return;
        }

        // Validate: Cannot upload unmodified default Steve skin
        if (JSON.stringify(pendingUploadSkinData) === JSON.stringify(getDefaultSkinData())) {
            showToast('Cannot upload default Steve skin! Modify it before publishing.');
            if (btn) {
                btn.disabled = false;
                btn.innerText = 'Publish';
            }
            return;
        }

        if (!await ensureFirebase()) {
            if (btn) {
                btn.disabled = false;
                btn.innerText = 'Publish';
            }
            return;
        }

        try {
            const { collection, getDocs, doc, setDoc } = window.fbModules;
            const galleryRef = collection(window.fbDb, 'artifacts', window.fbAppId, 'public', 'data', 'skin_gallery');

            // Validate: Cannot upload the exact same skin twice
            const snapshot = await getDocs(galleryRef);
            const isDuplicate = snapshot.docs.some(d => {
                const docData = d.data();
                return Array.isArray(docData?.data) && JSON.stringify(docData.data) === JSON.stringify(pendingUploadSkinData);
            });

            if (isDuplicate) {
                showToast('This exact skin is already published in the Skins Shop!');
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = 'Publish';
                }
                return;
            }

            const authorId = getClientUid();
            const newDoc = doc(galleryRef);
            await setDoc(newDoc, {
                name: name,
                data: pendingUploadSkinData,
                price: price,
                authorName: (playerName || 'Anonymous').slice(0, 16),
                authorId: authorId,
                gameVersion: GAME_VERSION,
                createdAt: Date.now()
            });

            // Track published skin locally for deletion rights
            try {
                const myPublished = JSON.parse(localStorage.getItem('swc_my_published_skins_v1') || '[]');
                if (!myPublished.includes(newDoc.id)) {
                    myPublished.push(newDoc.id);
                    localStorage.setItem('swc_my_published_skins_v1', JSON.stringify(myPublished));
                }
            } catch (e) {}

            showToast(`Published "${name}" to Skins Shop (${price === 0 ? 'Free' : price + ' Emeralds'})!`);
            closeSkinUploadModal();
            if (typeof playSound === 'function') playSound('craft', { vol: 1.0 });
            switchSkinLibraryTab('gallery');
        } catch (error) {
            console.error('Skin shop publish failed', error);
            showToast('Could not publish to Skins Shop.');
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerText = 'Publish';
            }
        }
    }

    export function selectSkin(skinId, skinData) {
        playerSkinData = skinData.slice();
        activeSkinId = skinId;
        localStorage.setItem('swc_active_skin_v1', skinId);
        localStorage.setItem('swc_skin_v5', JSON.stringify(getSkinSaveData()));
        if (typeof window !== 'undefined') {
            window.playerSkinData = playerSkinData;
        }
        loadUserProfile();
        if (currentUserProfile) {
            currentUserProfile.activeSkinId = skinId;
            currentUserProfile.skinData = playerSkinData.slice();
            localStorage.setItem('webcraft_user_profile', JSON.stringify(currentUserProfile));
        }
        compileSkinCanvas();
        renderSkinLibrary();
        if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
        if (typeof updateMainMenuProfileBadge === 'function') updateMainMenuProfileBadge();
        showToast('Skin equipped!');
    }

    export function compileSkinCanvas() {
        if (!skinCanvasObj && typeof document !== 'undefined') {
            skinCanvasObj = (typeof window !== 'undefined' && window.skinCanvasObj) ? window.skinCanvasObj : document.createElement('canvas');
            if (skinCanvasObj) { skinCanvasObj.width = SKIN_W; skinCanvasObj.height = SKIN_H; }
        }
        if (!skinCanvasObj) return;
        let sCtx = skinCanvasObj.getContext('2d', { willReadFrequently: true });
        if (!sCtx) return;
        sCtx.clearRect(0, 0, SKIN_W, SKIN_H);
        const skinData = playerSkinData || (typeof window !== 'undefined' ? window.playerSkinData : null);
        let hasAnyPixel = false;
        if (skinData) {
            for(let y=0; y<SKIN_H; y++) {
                for(let x=0; x<SKIN_W; x++) {
                    if(skinData[y*SKIN_W + x]) {
                        hasAnyPixel = true;
                        sCtx.fillStyle = skinData[y*SKIN_W + x];
                        sCtx.fillRect(x, y, 1, 1);
                    }
                }
            }
        }
        if (!hasAnyPixel) {
            if (typeof paintDefaultSteveSkin === 'function') {
                paintDefaultSteveSkin(skinCanvasObj);
            } else if (typeof window !== 'undefined' && typeof window.paintDefaultSteveSkin === 'function') {
                window.paintDefaultSteveSkin(skinCanvasObj);
            }
        }
        skinCanvasObj.cachedSkinTone = getSkinToneFromContext(sCtx);
        if (typeof window !== 'undefined') {
            window.playerSkinData = playerSkinData;
            window.skinCanvasObj = skinCanvasObj;
            if (typeof window.setStaticPreviewDrawn === 'function') {
                window.setStaticPreviewDrawn(false);
            }
        }
        if (typeof staticPreviewDrawn !== 'undefined') staticPreviewDrawn = false;
        if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
        if (typeof updateMainMenuProfileBadge === 'function') updateMainMenuProfileBadge();
    }

    export function getSkinToneFromContext(sCtx) {
        try {
            const headPixels = sCtx.getImageData(4, 3, 8, 5).data;
            const colorCounts = new Map();
            for (let index = 0; index < headPixels.length; index += 4) {
                const red = headPixels[index];
                const green = headPixels[index + 1];
                const blue = headPixels[index + 2];
                const alpha = headPixels[index + 3];
                if (alpha === 0 || (red < 20 && green < 20 && blue < 20)) continue;
                const color = `${red},${green},${blue}`;
                colorCounts.set(color, (colorCounts.get(color) || 0) + 1);
            }
            let mostCommonColor = null;
            colorCounts.forEach((count, color) => {
                if (!mostCommonColor || count > mostCommonColor.count) mostCommonColor = { color, count };
            });
            return mostCommonColor ? `rgb(${mostCommonColor.color})` : '#d09f7a';
        } catch (e) {
            return '#d09f7a';
        }
    }
    
    export function compileRemoteSkin(skinArray, targetCanvas) {
        if(!targetCanvas) return;
        targetCanvas.width = SKIN_W; targetCanvas.height = SKIN_H;
        let sCtx = targetCanvas.getContext('2d', { willReadFrequently: true });
        sCtx.clearRect(0, 0, SKIN_W, SKIN_H);
        let frontData = (Array.isArray(skinArray) && skinArray.length === SKIN_W * SKIN_H) ? skinArray : getDefaultSkinData();
        for(let y=0; y<SKIN_H; y++) {
            for(let x=0; x<SKIN_W; x++) {
                if(frontData[y*SKIN_W + x]) {
                    sCtx.fillStyle = frontData[y*SKIN_W + x];
                    sCtx.fillRect(x, y, 1, 1);
                }
            }
        }
        targetCanvas.cachedSkinTone = getSkinToneFromContext(sCtx);
    }

    export function loadSkin() {
        try {
            const savedId = localStorage.getItem('swc_active_skin_v1');
            const savedSkins = getSavedSkins();
            
            if (savedId && savedId !== 'default') {
                const foundSkin = savedSkins.find(s => s.id === savedId);
                if (foundSkin && Array.isArray(foundSkin.data) && foundSkin.data.length === SKIN_W * SKIN_H) {
                    playerSkinData = foundSkin.data.slice();
                    activeSkinId = savedId;
                    localStorage.setItem('swc_skin_v5', JSON.stringify(playerSkinData));
                    compileSkinCanvas();
                    return;
                }
            }
            
            if (savedId === 'default') {
                playerSkinData = getDefaultSkinData();
                activeSkinId = 'default';
                localStorage.setItem('swc_skin_v5', JSON.stringify(playerSkinData));
                compileSkinCanvas();
                return;
            }

            // Fallback: Check swc_skin_v5
            let saved = localStorage.getItem('swc_skin_v5');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length === SKIN_W * SKIN_H) {
                        const isRecentAdventurer = parsed[19 * SKIN_W + 7] === '#ca8a04' || parsed[4 * SKIN_W + 7] === '#2b4d8a';
                        if (isRecentAdventurer || !savedId || savedId === 'default') {
                            playerSkinData = getDefaultSkinData();
                            activeSkinId = 'default';
                            localStorage.setItem('swc_active_skin_v1', 'default');
                            localStorage.setItem('swc_skin_v5', JSON.stringify(playerSkinData));
                            compileSkinCanvas();
                            return;
                        }
                        playerSkinData = parsed.slice(0, SKIN_W * SKIN_H);
                        const match = savedSkins.find(s => JSON.stringify(s.data) === JSON.stringify(playerSkinData));
                        activeSkinId = match ? match.id : 'default';
                        localStorage.setItem('swc_active_skin_v1', activeSkinId);
                        compileSkinCanvas();
                        return;
                    }
                } catch(e) {}
            }
            
            // Default skin fallback
            playerSkinData = getDefaultSkinData();
            activeSkinId = 'default';
            localStorage.setItem('swc_active_skin_v1', 'default');
            localStorage.setItem('swc_skin_v5', JSON.stringify(playerSkinData));
            compileSkinCanvas();
        } catch(err) {
            console.error('Error loading skin:', err);
            generateDefaultSkin();
            compileSkinCanvas();
        }
    }
    loadSkin();

    export const editorCanvas = document.getElementById('skin-canvas');
    export const eCtx = editorCanvas ? editorCanvas.getContext('2d') : null;
    export let currentColor = '#00AAAA';
    export let currentTool = 'pencil'; // 'pencil', 'eraser', 'picker', 'bucket'
    export let isDrawing = false;
    export let isErasing = false;
    export let showEditorGrid = true;
    export let showEditorGuides = true;
    export let skinUndoStack = [];
    export let skinRedoStack = [];
    export let skinAutoSaveTimer = null;
    export let skinEditorZoom = 1;

    export const skinEditor32Palette = [
        // Row 1: Skin tones & hair
        '#ffd8b3', '#f5c69b', '#d09f7a', '#b87c53', '#8d5524', '#603913', '#4a2c11', '#2c1808',
        // Row 2: Standard vibrant colors
        '#c62828', '#e67e22', '#f1c40f', '#2e7d32', '#35d05f', '#00aaaa', '#1976d2', '#333399',
        // Row 3: Extended shades & pastels
        '#ff70a6', '#e91e63', '#9c27b0', '#673ab7', '#00bcd4', '#4caf50', '#8bc34a', '#795548',
        // Row 4: Monochrome grayscale
        '#ffffff', '#e0e1e4', '#aebac2', '#69737b', '#46515a', '#283038', '#171b20', '#000000'
    ];
    export let recentSkinColors = ['#00AAAA', '#d09f7a', '#333399', '#4a2c11', '#ffffff', '#000000'];

    export function getActiveSkinEditorData() {
        return playerSkinData;
    }

    export function updateSkinEditorTitle() {
        const sTitle = document.getElementById('skins-title');
        if (!sTitle) return;
        const nameInput = document.getElementById('skin-name-input');
        const skinName = nameInput ? nameInput.value.trim() : '';
        sTitle.classList.remove('hidden');
        sTitle.textContent = 'Editing Skin: ' + (skinName || (editingSkinId ? 'Custom Skin' : 'My Skin'));
    }

    export function updateSkinNameCharCount() {
        const input = document.getElementById('skin-name-input');
        const count = document.getElementById('skin-name-count');
        if (input && count) {
            count.innerText = `${input.value.length}/24`;
        }
        updateSkinEditorTitle();
    }

    export function selectSkinTool(tool) {
        currentTool = tool;
        isErasing = (tool === 'eraser');
        const tools = ['pencil', 'eraser', 'picker', 'bucket'];
        tools.forEach(t => {
            const btn = document.getElementById(`tool-btn-${t}`);
            if (btn) btn.classList.toggle('active', t === tool);
        });
        const cap = tool.charAt(0).toUpperCase() + tool.slice(1);
        setSkinToolStatus(`Tool: ${cap}`);
    }

    export function selectSkinColor(hex) {
        if (!hex) return;
        currentColor = hex.toLowerCase();
        if (currentTool === 'eraser') selectSkinTool('pencil');
        
        // Update custom color picker input, hex label, and active swatch preview box
        const picker = document.getElementById('custom-color-picker');
        if (picker && hex.startsWith('#') && hex.length === 7) picker.value = currentColor;
        const hexLabel = document.getElementById('custom-color-hex-label');
        if (hexLabel) hexLabel.innerText = currentColor.toUpperCase();
        const swatchBox = document.getElementById('active-color-swatch-box');
        if (swatchBox) swatchBox.style.backgroundColor = currentColor;

        // Highlight selected swatch in matrix and recents
        document.querySelectorAll('.skin-swatch').forEach(el => {
            el.classList.toggle('selected', el.getAttribute('data-color')?.toLowerCase() === currentColor);
        });

        // Add to recents if not present
        if (!recentSkinColors.includes(currentColor)) {
            recentSkinColors.unshift(currentColor);
            if (recentSkinColors.length > 8) recentSkinColors.pop();
            renderRecentSkinColors();
        }
    }

    export function addCurrentColorToCustom() {
        if (!recentSkinColors.includes(currentColor)) {
            recentSkinColors.unshift(currentColor);
            if (recentSkinColors.length > 8) recentSkinColors.pop();
            renderRecentSkinColors();
            showToast('Color saved to recents!');
        } else {
            showToast('Color already in recents.');
        }
    }

    export function renderPaletteMatrix() {
        const container = document.getElementById('palette-matrix');
        if (!container) return;
        container.innerHTML = '';
        skinEditor32Palette.forEach(c => {
            const swatch = document.createElement('div');
            swatch.className = 'skin-swatch' + (c.toLowerCase() === currentColor.toLowerCase() ? ' selected' : '');
            swatch.style.backgroundColor = c;
            swatch.setAttribute('data-color', c);
            swatch.title = c.toUpperCase();
            swatch.onclick = () => selectSkinColor(c);
            container.appendChild(swatch);
        });
    }

    export function renderRecentSkinColors() {
        const container = document.getElementById('palette-recent-colors');
        if (!container) return;
        container.innerHTML = '';
        recentSkinColors.forEach(c => {
            const swatch = document.createElement('div');
            swatch.className = 'skin-swatch !w-5 !h-5' + (c.toLowerCase() === currentColor.toLowerCase() ? ' selected' : '');
            swatch.style.backgroundColor = c;
            swatch.setAttribute('data-color', c);
            swatch.title = c.toUpperCase();
            swatch.onclick = () => selectSkinColor(c);
            container.appendChild(swatch);
        });
    }

    export function initSkinEditor() {
        renderPaletteMatrix();
        renderRecentSkinColors();

        const customPicker = document.getElementById('custom-color-picker');
        if (customPicker) {
            customPicker.oninput = (e) => selectSkinColor(e.target.value);
        }

        selectSkinTool('pencil');
        updateSkinHistoryButtons();
        updateSkinEditorZoom();
        updateSkinNameCharCount();
        setSkinToolStatus('Ready');
        renderEditorCanvas();
    }

    export function resetSkinHistory() {
        skinUndoStack = [];
        skinRedoStack = [];
        updateSkinHistoryButtons();
    }

    export function updateSkinHistoryButtons() {
        const undoButton = document.getElementById('skin-undo-btn');
        const redoButton = document.getElementById('skin-redo-btn');
        if (undoButton) undoButton.disabled = skinUndoStack.length === 0;
        if (redoButton) redoButton.disabled = skinRedoStack.length === 0;
    }

    export function setSkinToolStatus(message) {
        const status = document.getElementById('skin-tool-status');
        if (status) status.textContent = message;
    }

    export function applySkinEdit(edit) {
        const previousData = getActiveSkinEditorData().slice();
        const nextData = previousData.slice();
        edit(nextData);
        if (nextData.every((color, index) => color === previousData[index])) return;
        skinUndoStack.push(previousData);
        if (skinUndoStack.length > 50) skinUndoStack.shift();
        skinRedoStack = [];
        playerSkinData = nextData;
        renderEditorCanvas();
        compileSkinCanvas();
        updateSkinHistoryButtons();
        setSkinToolStatus('Unsaved');
    }

    export function undoSkinEdit() {
        if (!skinUndoStack.length) return;
        skinRedoStack.push(playerSkinData.slice());
        const previousEdit = skinUndoStack.pop();
        playerSkinData = previousEdit;
        renderEditorCanvas();
        compileSkinCanvas();
        updateSkinHistoryButtons();
        setSkinToolStatus('Undid');
    }

    export function redoSkinEdit() {
        if (!skinRedoStack.length) return;
        skinUndoStack.push(playerSkinData.slice());
        const nextEdit = skinRedoStack.pop();
        playerSkinData = nextEdit;
        renderEditorCanvas();
        compileSkinCanvas();
        updateSkinHistoryButtons();
        setSkinToolStatus('Redid');
    }

    export function startSkinAutoSave() {
        clearInterval(skinAutoSaveTimer);
        skinAutoSaveTimer = setInterval(() => {
            if (!document.getElementById('skin-editor-container').classList.contains('hidden')) autoSaveSkin();
        }, 30000);
    }

    export function autoSaveSkin() {
        const isNewSkin = !editingSkinId;
        persistSkin(false);
        setSkinToolStatus('Autosaved');
        showToast(isNewSkin ? 'Skin automatically saved!' : 'Autosaved');
    }

    export function fillSkin() {
        applySkinEdit(data => data.fill(isErasing ? null : currentColor));
        showToast(isErasing ? 'Canvas cleared!' : 'Canvas filled!');
    }

    export function resetSkinToDefault() {
        if (!confirm('Reset skin canvas to default Steve template?')) return;
        applySkinEdit(data => {
            const def = getDefaultSkinData();
            for (let i = 0; i < def.length; i++) data[i] = def[i];
        });
        showToast('Skin reset to Steve template.');
    }

    export function floodFillSkin(startX, startY, fillCol) {
        applySkinEdit(data => {
            const targetColor = data[startY * SKIN_W + startX];
            if (targetColor === fillCol) return;
            const queue = [[startX, startY]];
            const visited = new Uint8Array(SKIN_W * SKIN_H);
            visited[startY * SKIN_W + startX] = 1;
            while (queue.length > 0) {
                const [cx, cy] = queue.pop();
                data[cy * SKIN_W + cx] = fillCol;
                const neighbors = [
                    [cx + 1, cy], [cx - 1, cy],
                    [cx, cy + 1], [cx, cy - 1]
                ];
                for (const [nx, ny] of neighbors) {
                    if (nx >= 0 && nx < SKIN_W && ny >= 0 && ny < SKIN_H) {
                        const idx = ny * SKIN_W + nx;
                        if (!visited[idx] && data[idx] === targetColor) {
                            visited[idx] = 1;
                            queue.push([nx, ny]);
                        }
                    }
                }
            }
        });
    }

    export function toggleSkinEditorGrid() {
        showEditorGrid = !showEditorGrid;
        const btn = document.getElementById('skin-grid-btn');
        if (btn) btn.classList.toggle('active', showEditorGrid);
        renderEditorCanvas();
    }

    export function toggleSkinEditorGuides() {
        showEditorGuides = !showEditorGuides;
        const btn = document.getElementById('skin-guides-btn');
        if (btn) btn.classList.toggle('active', showEditorGuides);
        renderEditorCanvas();
    }

    export function zoomInSkinEditor() {
        skinEditorZoom = Math.min(3, Math.round((skinEditorZoom + 0.25) * 100) / 100);
        updateSkinEditorZoom();
    }

    export function zoomOutSkinEditor() {
        skinEditorZoom = Math.max(0.5, Math.round((skinEditorZoom - 0.25) * 100) / 100);
        updateSkinEditorZoom();
    }

    export function zoomResetSkinEditor() {
        skinEditorZoom = 1;
        updateSkinEditorZoom();
    }

    export function updateSkinEditorZoom() {
        if (!editorCanvas) return;
        editorCanvas.style.width = `${192 * skinEditorZoom}px`;
        editorCanvas.style.height = `${384 * skinEditorZoom}px`;
        const btn = document.getElementById('skin-zoom-btn');
        if (btn) btn.innerText = `${Math.round(skinEditorZoom * 100)}%`;
    }

    export function getEditorGridPos(e) {
        const rect = editorCanvas.getBoundingClientRect();
        const clientX = e.clientX ?? (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
        const clientY = e.clientY ?? (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
        const x = Math.floor(((clientX - rect.left) / rect.width) * SKIN_W);
        const y = Math.floor(((clientY - rect.top) / rect.height) * SKIN_H);
        return { x: Math.max(0, Math.min(SKIN_W - 1, x)), y: Math.max(0, Math.min(SKIN_H - 1, y)) };
    }

    export function handleEditorCanvasAction(e) {
        const pos = getEditorGridPos(e);
        if (pos.x < 0 || pos.x >= SKIN_W || pos.y < 0 || pos.y >= SKIN_H) return;

        if (currentTool === 'picker') {
            const color = getActiveSkinEditorData()[pos.y * SKIN_W + pos.x];
            if (color) {
                selectSkinColor(color);
                showToast(`Eyedropper: ${color.toUpperCase()}`);
            } else {
                showToast('Picked transparent pixel.');
            }
            selectSkinTool('pencil');
            return;
        }

        if (currentTool === 'bucket') {
            floodFillSkin(pos.x, pos.y, isErasing ? null : currentColor);
            return;
        }

        // Pencil or Eraser
        const color = isErasing ? null : currentColor;
        applySkinEdit(data => data[pos.y * SKIN_W + pos.x] = color);
    }

    if (editorCanvas) {
        editorCanvas.addEventListener('mousedown', (e) => {
            isDrawing = true;
            handleEditorCanvasAction(e);
        });
        editorCanvas.addEventListener('mousemove', (e) => {
            if (isDrawing && (currentTool === 'pencil' || currentTool === 'eraser')) {
                handleEditorCanvasAction(e);
            }
        });
        editorCanvas.addEventListener('wheel', (e) => {
            if (!e.ctrlKey) return;
            e.preventDefault();
            skinEditorZoom = Math.max(0.5, Math.min(3, skinEditorZoom + (e.deltaY < 0 ? 0.15 : -0.15)));
            updateSkinEditorZoom();
        }, { passive: false });
    }
    window.addEventListener('mouseup', () => isDrawing = false);

    export function renderEditorCanvas() {
        if (!eCtx || !editorCanvas) return;
        eCtx.imageSmoothingEnabled = false;
        eCtx.clearRect(0, 0, editorCanvas.width, editorCanvas.height);
        const cw = editorCanvas.width / SKIN_W;
        const ch = editorCanvas.height / SKIN_H;

        // 1. Checkerboard Background
        for (let y = 0; y < SKIN_H; y++) {
            for (let x = 0; x < SKIN_W; x++) {
                eCtx.fillStyle = (x + y) % 2 === 0 ? '#383e46' : '#282d33';
                eCtx.fillRect(x * cw, y * ch, cw, ch);
                const c = getActiveSkinEditorData()[y * SKIN_W + x];
                if (c) {
                    eCtx.fillStyle = c;
                    eCtx.fillRect(x * cw, y * ch, cw, ch);
                }
            }
        }

        // 2. Pixel Grid Lines
        if (showEditorGrid) {
            eCtx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
            eCtx.lineWidth = 1;
            for (let x = 0; x <= SKIN_W; x++) {
                eCtx.beginPath();
                eCtx.moveTo(x * cw, 0);
                eCtx.lineTo(x * cw, editorCanvas.height);
                eCtx.stroke();
            }
            for (let y = 0; y <= SKIN_H; y++) {
                eCtx.beginPath();
                eCtx.moveTo(0, y * ch);
                eCtx.lineTo(editorCanvas.width, y * ch);
                eCtx.stroke();
            }
        }

        // 3. Body Region Guides (Head, Torso, Left/Right Arms, Left/Right Legs)
        if (showEditorGuides) {
            eCtx.lineWidth = 2;
            
            // Head: (4,0) to (12,8)
            eCtx.strokeStyle = '#ffd34d';
            eCtx.strokeRect(4 * cw + 1, 0 + 1, 8 * cw - 2, 8 * ch - 2);

            // Torso: (4,8) to (12,20)
            eCtx.strokeStyle = '#00bcd4';
            eCtx.strokeRect(4 * cw + 1, 8 * ch + 1, 8 * cw - 2, 12 * ch - 2);

            // Right Arm (Screen Left): (0,8) to (4,20)
            eCtx.strokeStyle = '#4caf50';
            eCtx.strokeRect(0 + 1, 8 * ch + 1, 4 * cw - 2, 12 * ch - 2);

            // Left Arm (Screen Right): (12,8) to (16,20)
            eCtx.strokeStyle = '#4caf50';
            eCtx.strokeRect(12 * cw + 1, 8 * ch + 1, 4 * cw - 2, 12 * ch - 2);

            // Right Leg (Screen Left): (4,20) to (8,32)
            eCtx.strokeStyle = '#ab47bc';
            eCtx.strokeRect(4 * cw + 1, 20 * ch + 1, 4 * cw - 2, 12 * ch - 2);

            // Left Leg (Screen Right): (8,20) to (12,32)
            eCtx.strokeStyle = '#ab47bc';
            eCtx.strokeRect(8 * cw + 1, 20 * ch + 1, 4 * cw - 2, 12 * ch - 2);
        }
    }

    export function persistSkin(equipSkin) {
        const skins = getSavedSkins();
        if (editingSkinId) {
            const savedSkin = skins.find(skin => skin.id === editingSkinId);
            if (savedSkin) {
                savedSkin.data = getSkinSaveData();
                const enteredName = document.getElementById('skin-name-input').value.trim();
                savedSkin.name = enteredName || savedSkin.name || 'My Skin';
            }
        } else {
            editingSkinId = 'skin_' + Date.now();
            const enteredName = document.getElementById('skin-name-input').value.trim();
            skins.push({ id: editingSkinId, name: enteredName || 'My Skin ' + (skins.length + 1), data: getSkinSaveData() });
        }
        saveSavedSkins(skins);
        if (equipSkin) {
            activeSkinId = editingSkinId;
            localStorage.setItem('swc_active_skin_v1', activeSkinId);
        }
        localStorage.setItem('swc_skin_v5', JSON.stringify(getSkinSaveData()));
    }

    export function saveSkin() {
        persistSkin(true);
        unlockAchievement('fashion_statement');
        closeSkinMaker();
    }

    export function publishCurrentSkin() {
        const name = document.getElementById('skin-name-input').value.trim() || 'My Skin';
        openSkinUploadModal(editingSkinId, name, getSkinSaveData());
    }

    export function exportSkin() {
        const currentData = getSkinSaveData();
        const paintedPixels = currentData.filter(c => c && c !== 'transparent').length;
        if (paintedPixels < 16) {
            showToast('Cannot export an empty or blank skin! Paint your skin first.');
            return;
        }
        let blob = new Blob([JSON.stringify(currentData)], {type: "application/json"});
        let url = URL.createObjectURL(blob);
        let a = document.createElement('a'); a.href = url;
        a.download = `webcraft2d_skin.json`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
        showToast("Skin exported!");
    }

    export function importSkin(event) {
        let file = event.target.files[0];
        if (!file) return;
        let reader = new FileReader();
        reader.onload = function(e) {
            try {
                let data = JSON.parse(e.target.result);
                if (!Array.isArray(data) || data.length !== SKIN_W * SKIN_H) throw new Error("Invalid");
                const pageData = data.slice(0, SKIN_W * SKIN_H);
                applySkinEdit(nextData => pageData.forEach((color, index) => nextData[index] = color));
                showToast("Skin imported!");
            } catch(err) { console.error(err); showToast("Error importing skin data!"); }
            event.target.value = '';
        };
        reader.readAsText(file);
    }


    export const previewCanvasEl = document.getElementById('player-preview-canvas');
    if (previewCanvasEl) {
        previewCanvasEl.addEventListener('click', () => {
            if (typeof renderStaticPlayerPreview === 'function') {
                renderStaticPlayerPreview();
            }
        });
    }


    export const ACHIEVEMENTS = [
        // --- EASY TIER ---
        {
            id: 'taking_inventory',
            title: 'Taking Inventory',
            description: 'Press E to open your backpack inventory.',
            iconItem: IDS.CHEST,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'getting_wood',
            title: 'Getting Wood',
            description: 'Punch a tree trunk until you harvest a block of wood.',
            iconItem: IDS.WOOD,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'benchmarking',
            title: 'Benchmarking',
            description: 'Craft a Crafting Table with 4 wooden planks.',
            iconItem: IDS.CRAFTING_TABLE,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'time_to_mine',
            title: 'Time to Mine!',
            description: 'Craft a wooden pickaxe from wood and sticks.',
            iconItem: IDS.WOOD_PICKAXE,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'time_to_strike',
            title: 'Time to Strike!',
            description: 'Craft a wooden sword to defend against hostile monsters.',
            iconItem: IDS.WOOD_SWORD,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'time_to_farm',
            title: 'Time to Farm!',
            description: 'Harvest seeds by breaking tall wild grass.',
            iconItem: IDS.SEEDS,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'time_to_cultivate',
            title: 'Time to Cultivate!',
            description: 'Craft a hoe or plow dirt with a hoe to prepare farmland.',
            iconItem: IDS.WOOD_HOE,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'green_thumb',
            title: 'Green Thumb',
            description: 'Plant seeds on plowed farmland to cultivate crops.',
            iconItem: IDS.WHEAT_STAGE_1,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'cartographer',
            title: 'World Explorer',
            description: 'Press M to open the fullscreen world map and survey the land.',
            iconItem: IDS.CHEST,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'wild_florist',
            title: 'Wild Florist',
            description: 'Pick a red poppy or yellow dandelion in the wild.',
            iconItem: IDS.FLOWER_RED,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'best_friends_forever',
            title: 'Best Friends Forever',
            description: 'Tame a colorful wild parrot with seeds in the jungle.',
            iconItem: IDS.MELON_SEEDS,
            badge: 'Easy',
            difficulty: 'Easy'
        },
        {
            id: 'cat_friend',
            title: 'Cat Whisperer',
            description: 'Befriend a village cat by feeding her steak and give her a name.',
            iconItem: IDS.COOKED_BEEF,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 15
        },
        {
            id: 'village_discovery',
            title: 'Village Pioneer',
            description: 'Discover and explore a peaceful village biome with cottages and crops.',
            iconItem: IDS.PLANKS,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 15
        },
        {
            id: 'first_contact',
            title: 'First Contact',
            description: 'Speak with Kael, Atlas Frontier Surveyor upon his Drop Pod arrival.',
            iconItem: IDS.TECTONITE_CRYSTAL,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 10
        },
        {
            id: 'sound_of_music',
            title: 'Retro Grooves',
            description: 'Insert and play a music disc in a Jukebox to fill the world with melodies.',
            iconItem: IDS.JUKEBOX,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 10
        },
        {
            id: 'notice_board',
            title: 'Notice Board',
            description: 'Craft and place a wooden sign to mark landmarks or leave notes.',
            iconItem: IDS.SIGN,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 5
        },
        {
            id: 'knock_knock',
            title: 'Knock Knock',
            description: 'Craft or install a wooden or jungle door to secure your shelter.',
            iconItem: IDS.DOOR,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 5
        },
        {
            id: 'moo_harvest',
            title: 'Moo-ver and Shaker',
            description: 'Harvest fresh leather and beef from cattle.',
            iconItem: IDS.LEATHER,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 10
        },
        {
            id: 'feather_gatherer',
            title: 'Feathered Fletching',
            description: 'Collect feathers dropped by chickens.',
            iconItem: IDS.FEATHER,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 5
        },
        {
            id: 'shear_sheep',
            title: 'Shear Determination',
            description: 'Shear a sheep using shears to gather soft raw wool.',
            iconItem: IDS.WOOL,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 10
        },
        {
            id: 'fashion_statement',
            title: 'Fresh Threads',
            description: 'Customize and save a bespoke player skin in the Wardrobe.',
            iconItem: IDS.CHEST,
            badge: 'Easy',
            difficulty: 'Easy',
            emeraldReward: 10
        },

        // --- MEDIUM TIER ---
        {
            id: 'hot_topic',
            title: 'Hot Topic',
            description: 'Construct a furnace out of 8 cobblestone blocks.',
            iconItem: IDS.FURNACE,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'acquire_hardware',
            title: 'Acquire Hardware',
            description: 'Smelt an iron ore block into a pure iron ingot.',
            iconItem: IDS.IRON_INGOT,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'monster_hunter',
            title: 'Monster Hunter',
            description: 'Attack and defeat a hostile zombie or monster.',
            iconItem: IDS.BONE,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'sweet_dreams',
            title: 'Sweet Dreams',
            description: 'Sleep in a bed to pass through the dangerous night.',
            iconItem: IDS.BED,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'ladder_climber',
            title: 'High Climber',
            description: 'Craft and climb a wooden ladder to reach high vantage points.',
            iconItem: IDS.LADDER,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'stairway_heaven',
            title: 'Stairway to Heaven',
            description: 'Craft oak or cobblestone stairs to build effortless inclines.',
            iconItem: IDS.WOODEN_STAIRS,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'iron_age',
            title: 'Iron Age',
            description: 'Craft an iron pickaxe capable of extracting diamond veins.',
            iconItem: IDS.IRON_PICKAXE,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'suit_up',
            title: 'Suit Up!',
            description: 'Craft and equip any piece of protective armor.',
            iconItem: IDS.CHESTPLATE_IRON,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'delicious_fish',
            title: 'Chef Master',
            description: 'Smelt and cook raw porkchop, chicken, or mutton in the furnace.',
            iconItem: IDS.COOKED_PORKCHOP,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'snowball_fight',
            title: 'Snowball Fight!',
            description: 'Gather snowballs and throw one across the icy mountains.',
            iconItem: IDS.SNOW,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'bumper_crop',
            title: 'Bumper Crop',
            description: 'Harvest mature wheat from your flourishing farm.',
            iconItem: IDS.WHEAT,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'bake_bread',
            title: 'Bake Bread',
            description: 'Craft 3 harvested wheat sheaves into a loaf of bread.',
            iconItem: IDS.BREAD,
            badge: 'Medium',
            difficulty: 'Medium'
        },
        {
            id: 'gem_prospector',
            title: 'Gem Prospector',
            description: 'Discover and mine a natural Emerald Ore vein in the mountains or cavern depths.',
            iconItem: IDS.EMERALD_ORE,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 25
        },
        {
            id: 'jungle_explorer',
            title: 'Deep Jungle Explorer',
            description: 'Traverse the wild Jungle biome and harvest lush jungle wood or melons.',
            iconItem: IDS.JUNGLE_WOOD,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 20
        },
        {
            id: 'bamboo_forester',
            title: 'Bamboo Forester',
            description: 'Plant and cultivate a towering bamboo thicket.',
            iconItem: IDS.BAMBOO,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 20
        },
        {
            id: 'bird_whisperer',
            title: 'Bird Whisperer',
            description: 'Tame a wild jungle parrot with seeds to perch on your shoulder.',
            iconItem: IDS.SEEDS,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 25
        },
        {
            id: 'void_nourishment',
            title: 'Subterranean Delicacy',
            description: 'Consume a luminous Void Berry harvested from deep underground flora.',
            iconItem: IDS.VOID_BERRY,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 15
        },
        {
            id: 'desert_stinger',
            title: 'Desert Stinger',
            description: 'Slay a venomous scorpion prowling the desert sands or caverns.',
            iconItem: IDS.BONE,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 20
        },
        {
            id: 'defuse_fuse',
            title: 'Defuse the Fuse',
            description: 'Defeat a volatile creeper before it detonates.',
            iconItem: IDS.COAL,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 25
        },
        {
            id: 'solar_harvest',
            title: 'Solar Harvest',
            description: 'Cultivate and harvest a glowing Sunburst Melon.',
            iconItem: IDS.SUNBURST_MELON,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 20
        },
        {
            id: 'deep_diver_breath',
            title: 'Hold Your Breath',
            description: 'Dive deep underwater and safely resurface after depleting half your oxygen.',
            iconItem: IDS.WATER_BUCKET,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 20
        },
        {
            id: 'craft_vinyl',
            title: 'Disc Jockey',
            description: 'Craft a blank Vinyl Disc at the Crafting Table to prepare your own beats.',
            iconItem: IDS.EMPTY_VINYL,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 15
        },
        {
            id: 'prism_glass_art',
            title: 'Prismatic Radiance',
            description: 'Craft or place a shimmering Prism Glass block.',
            iconItem: IDS.PRISM_GLASS,
            badge: 'Medium',
            difficulty: 'Medium',
            emeraldReward: 20
        },

        // --- HARD TIER ---
        {
            id: 'diamonds',
            title: 'DIAMONDS!',
            description: 'Acquire diamonds with your iron pickaxe.',
            iconItem: IDS.DIAMOND,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'deep_diver',
            title: 'Into the Depths',
            description: 'Explore deep underground caverns far beneath the surface.',
            iconItem: IDS.STONE,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'heavy_metal',
            title: 'Heavy Metal',
            description: 'Equip a complete 4-piece set of Iron Armor (Helmet, Chest, Legs, Boots).',
            iconItem: IDS.CHESTPLATE_IRON,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'shiny_bling',
            title: 'Golden Bling',
            description: 'Smelt gold ingots and craft a piece of gleaming golden armor or a golden tool.',
            iconItem: IDS.GOLD_INGOT,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'bucket_brigade',
            title: 'Bucket Brigade',
            description: 'Craft an iron bucket and collect water or glowing lava.',
            iconItem: IDS.BUCKET,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'subterranean_miner',
            title: 'Subterranean Master',
            description: 'Mine 50 stone or ore blocks while deep in dark caverns.',
            iconItem: IDS.COBBLESTONE,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'sniper_duel',
            title: 'Defend the Homeland',
            description: 'Defeat 5 monsters without succumbing to fatal damage.',
            iconItem: IDS.IRON_SWORD,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'diamond_tools',
            title: 'Diamond Power',
            description: 'Craft a diamond pickaxe or diamond sword.',
            iconItem: IDS.DIAMOND_PICKAXE,
            badge: 'Hard',
            difficulty: 'Hard'
        },
        {
            id: 'daily_hustler',
            title: 'Daily Hustler',
            description: 'Complete and claim all Daily Challenges in a single day.',
            iconItem: IDS.CHEST,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 40
        },
        {
            id: 'kinetic_shearing',
            title: 'High-Frequency Shears',
            description: 'Shear a sheep using high-tech Kinetic Shears for triple wool yields.',
            iconItem: IDS.KINETIC_SHEARS,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 30
        },
        {
            id: 'gold_standard',
            title: 'Gold Standard',
            description: 'Forge and equip a complete 4-piece set of gleaming Golden Armor (Helmet, Chest, Legs, Boots).',
            iconItem: IDS.CHESTPLATE_GOLD,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 35
        },
        {
            id: 'forge_shadowfang',
            title: 'Shadowfang',
            description: 'Forge the lethal Shadowfang dagger using Gloom Silk and Shadow Carapace.',
            iconItem: IDS.SHADOWFANG,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 35
        },
        {
            id: 'gloom_lantern_placed',
            title: 'Deep Illuminator',
            description: 'Craft and place a Gloom Lantern to illuminate dark depths with luminescent silk.',
            iconItem: IDS.GLOOM_LANTERN,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 30
        },
        {
            id: 'strider_speed',
            title: 'Kinetic Strider',
            description: 'Equip Strider Boots and dash across the terrain with enhanced velocity.',
            iconItem: IDS.STRIDER_BOOTS,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 30
        },
        {
            id: 'solar_nourishment',
            title: 'Solar Vitality',
            description: 'Consume a Sunburst Melon slice or Golden Apple to restore vital strength.',
            iconItem: IDS.SUNBURST_MELON_SLICE,
            badge: 'Hard',
            difficulty: 'Hard',
            emeraldReward: 30
        },

        // --- MASTER TIER ---
        {
            id: 'covert_with_diamonds',
            title: 'Cover Me With Diamonds',
            description: 'Forge and equip a complete set of Diamond Armor (Helmet, Chest, Legs, Boots).',
            iconItem: IDS.CHESTPLATE_DIAMOND,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'armored_tank',
            title: 'Juggernaut',
            description: 'Reach maximum armor defense rating and deflect high monster damage.',
            iconItem: IDS.HELMET_DIAMOND,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'master_crafter',
            title: 'Master Crafter',
            description: 'Craft 20 different items and tools at the Crafting Table.',
            iconItem: IDS.CRAFTING_TABLE,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'deep_abyss',
            title: 'The Bottom of the World',
            description: 'Descend to the deepest lava-filled bedrock abyss.',
            iconItem: IDS.LAVA_BUCKET,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'apex_predator',
            title: 'Apex Predator',
            description: 'Slay 15 monsters under the dangerous moonlight.',
            iconItem: IDS.DIAMOND_SWORD,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'completionist',
            title: 'Webcraft Overlord',
            description: 'Unlock at least 25 milestones to cement your legacy in 2D block history.',
            iconItem: IDS.DIAMOND,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'why_would_you_do_that',
            title: 'Why Would You Do That?',
            description: 'Defeated an innocent, sweet pigeon. They didn\'t even drop anything... was it worth it?',
            iconItem: IDS.FEATHER,
            badge: 'Master',
            difficulty: 'Master'
        },
        {
            id: 'immortal_legend',
            title: 'Immortal Legend',
            description: 'Survive for 10 full in-game days without meeting an untimely demise.',
            iconItem: IDS.BED,
            badge: 'Master',
            difficulty: 'Master',
            emeraldReward: 80
        },
        {
            id: 'grand_archon',
            title: 'Grand Frontier Champion',
            description: 'Unlock at least 45 milestones to become a legendary Webcraft champion.',
            iconItem: IDS.TECTONITE_CRYSTAL,
            badge: 'Master',
            difficulty: 'Master',
            emeraldReward: 100
        },
        ...(Array.isArray(EXPANSION_ACHIEVEMENTS) ? EXPANSION_ACHIEVEMENTS : [])
    ];

    export let currentAchievementsTab = 'sp';
    export let openedAchievementsFromPause = false;
    export let currentWorldAchievementsEnabled = true;
    export let monstersKilledCount = 0;
    export let deepBlocksMinedCount = 0;
    export let craftedItemsCount = 0;

    export function getPixelWarningSvg(size = 18, extraClass = '') {
        return getPixelWarningSvgDef(size, extraClass);
    }

    export function updateNewWorldAchievementWarning() {
        const starter = document.getElementById('new-world-starter-items')?.checked;
        const keep = document.getElementById('new-world-keep-inventory')?.checked;
        const cheats = document.getElementById('new-world-allow-cheats')?.checked;
        const isCreative = (typeof selectedGameModeChoice !== 'undefined' && selectedGameModeChoice === 'creative');
        const warning = document.getElementById('new-world-achievement-warning');
        if (warning) {
            if (starter || keep || cheats || isCreative) {
                warning.classList.remove('hidden');
                let reasons = [];
                if (isCreative) reasons.push('Creative Mode');
                if (cheats) reasons.push('Cheats Enabled');
                if (starter) reasons.push('Starter Items');
                if (keep) reasons.push('Keep Inventory');
                const reasonStr = reasons.join(' & ');
                warning.innerHTML = `${getPixelWarningSvg(18, 'mt-0.5')} <div><span class="font-bold text-yellow-400">Achievements Disabled:</span> ${reasonStr} disables achievements in this world. Play in Survival without cheats or bonus items to earn achievements.</div>`;
            } else {
                warning.classList.add('hidden');
            }
        }
    }

    export function updateMpAchievementWarning() {
        const starter = document.getElementById('mp-starter-items')?.checked;
        const keep = document.getElementById('mp-keep-inventory')?.checked;
        const warning = document.getElementById('mp-achievement-warning');
        if (warning) {
            if (starter || keep) {
                warning.classList.remove('hidden');
                let reason = starter && keep ? 'Starter Items and Keep Inventory' : (starter ? 'Starter Items' : 'Keep Inventory');
                warning.innerHTML = `${getPixelWarningSvg(18, 'mt-0.5')} <div><span class="font-bold text-yellow-400">Achievements Disabled:</span> Starting with ${reason} disables achievements in this multiplayer room. Disable both options to earn achievements.</div>`;
            } else {
                warning.classList.add('hidden');
            }
        }
    }

    export function getAchievementsStorage(mode = 'sp') {
        const key = mode === 'mp' ? 'webcraft_achievements_mp' : 'webcraft_achievements_sp';
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    export function saveAchievementsStorage(mode, data) {
        const key = mode === 'mp' ? 'webcraft_achievements_mp' : 'webcraft_achievements_sp';
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error("Failed to save achievements", e);
        }
    }

    export let selectedAchDifficultyFilter = 'all';

    export function filterAchievementsByDiff(diff) {
        selectedAchDifficultyFilter = diff;
        document.querySelectorAll('.ach-filter-btn, .ach-tier-tab').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.diff === diff);
        });
        renderAchievementsList();
    }

    export function unlockAchievement(achId) {
        if (!currentWorldAchievementsEnabled) return;

        // Achievements and Emerald rewards are exclusively granted to registered Webcraft accounts
        loadUserProfile();
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            return;
        }

        const ach = ACHIEVEMENTS.find(a => a.id === achId);
        if (!ach) return;

        const mode = isMultiplayer ? 'mp' : 'sp';
        const data = getAchievementsStorage(mode);
        if (data[achId]) return;

        data[achId] = Date.now();
        saveAchievementsStorage(mode, data);

        // Emeralds are claimed via Claim Reward buttons in Achievements (one-time per achievement ID)
        const claimed = getClaimedAchievementRewards();
        const rewardPreview = !claimed.includes(achId) ? getAchievementEmeraldReward(ach) : 0;

        showAchievementBanner(ach, mode, rewardPreview);


        // Multiplayer room chat broadcast via WebRTC
        const user = window.user || window.fbAuth?.currentUser;
        if (isMultiplayer && currentMpRoom && user) {
            const msgId = `sys_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
            const chatPacket = {
                type: 'chat',
                id: msgId,
                uid: user.uid,
                playerName: (playerName || 'Player').slice(0, 16),
                text: `${playerName || 'Player'} has earned the achievement [${ach.title}]!`,
                isSystem: true,
                timestamp: Date.now()
            };
            broadcastDataPacket(chatPacket);
            appendChatMessage(chatPacket, false);
        }

        if (Object.keys(data).length >= 25 && !data['completionist']) {
            unlockAchievement('completionist');
        }
        if (Object.keys(data).length >= 45 && !data['grand_archon']) {
            unlockAchievement('grand_archon');
        }

        if (pinnedAchievementId === achId) {
            renderPinnedAchievementHUD();
        }

        const modal = document.getElementById('achievements-modal');
        if (modal && !modal.classList.contains('hidden')) {
            renderAchievementsList();
        }
    }

    export function claimAchievementReward(achId) {
        loadUserProfile();
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            showToast('Sign in with a Webcraft account to claim achievement Emerald rewards!');
            return false;
        }
        const ach = ACHIEVEMENTS.find(a => a.id === achId);
        if (!ach) return false;

        const spData = getAchievementsStorage('sp');
        const mpData = getAchievementsStorage('mp');
        if (!spData[achId] && !mpData[achId]) {
            showToast('Unlock this achievement first before claiming its reward.');
            return false;
        }

        const claimed = getClaimedAchievementRewards();
        if (claimed.includes(achId)) {
            return false;
        }

        const rewardAmt = getAchievementEmeraldReward(ach);
        claimed.push(achId);
        try {
            localStorage.setItem('swc_claimed_achievements_v1', JSON.stringify(claimed));
        } catch (e) {}

        addPlayerEmeralds(rewardAmt);
        playSound('quest_complete');
        showToast(`Claimed +${rewardAmt} Emeralds for "${ach.title}"!`);
        renderAchievementsList();
        updateEmeraldsUI();
        return true;
    }

    export function claimAllAchievementRewards() {
        loadUserProfile();
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            showToast('Sign in with a Webcraft account to claim achievement Emerald rewards!');
            return 0;
        }
        const spData = getAchievementsStorage('sp');
        const mpData = getAchievementsStorage('mp');
        const claimed = getClaimedAchievementRewards();

        let totalAdded = 0;
        let claimedCount = 0;
        ACHIEVEMENTS.forEach(ach => {
            if ((spData[ach.id] || mpData[ach.id]) && !claimed.includes(ach.id)) {
                claimed.push(ach.id);
                totalAdded += getAchievementEmeraldReward(ach);
                claimedCount++;
            }
        });

        if (claimedCount === 0) {
            showToast('No unclaimed achievement rewards available.');
            return 0;
        }

        try {
            localStorage.setItem('swc_claimed_achievements_v1', JSON.stringify(claimed));
        } catch (e) {}

        addPlayerEmeralds(totalAdded);
        playSound('quest_complete');
        showToast(`Claimed +${totalAdded} Emeralds across ${claimedCount} achievement${claimedCount === 1 ? '' : 's'}!`);
        renderAchievementsList();
        updateEmeraldsUI();
        return totalAdded;
    }

    export function showAchievementBanner(ach, mode, reward = 0) {
        const container = document.getElementById('achievement-toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'achievement-toast';

        const iconFrame = document.createElement('div');
        iconFrame.className = 'achievement-icon-frame';
        if (textures[ach.iconItem]) {
            const img = document.createElement('img');
            img.src = textures[ach.iconItem].src;
            img.className = 'w-7 h-7 pixelated';
            iconFrame.appendChild(img);
        }
        toast.appendChild(iconFrame);

        const content = document.createElement('div');
        content.className = 'flex flex-col min-w-0';

        const rewardTag = reward > 0 ? ` (+${reward} Emeralds)` : '';
        const header = document.createElement('span');
        header.className = "text-base text-[var(--mc-accent-color)] font-bold font-['VT323'] tracking-wide leading-none uppercase";
        header.innerText = `Achievement Get! (${mode === 'mp' ? 'Multiplayer' : 'Singleplayer'})${rewardTag}`;
        content.appendChild(header);

        const title = document.createElement('span');
        title.className = "text-2xl text-white font-bold font-['VT323'] text-shadow truncate leading-tight";
        title.innerText = ach.title;
        content.appendChild(title);

        toast.appendChild(content);
        container.appendChild(toast);

        if (typeof playSound === 'function') {
            playSound('craft', { vol: 1.0 });
        }

        setTimeout(() => {
            toast.classList.add('dismissing');
            setTimeout(() => {
                if (toast.parentElement) toast.remove();
            }, 360);
        }, 4000);
    }

    export function openAchievements(initialTab = null) {
        if (initialTab) {
            currentAchievementsTab = initialTab;
        } else {
            currentAchievementsTab = isMultiplayer ? 'mp' : 'sp';
        }
        openedAchievementsFromPause = false;
        document.getElementById('achievements-modal').classList.remove('hidden');
        switchAchievementTab(currentAchievementsTab);
    }

    export function openAchievementsFromPause() {
        openedAchievementsFromPause = true;
        document.getElementById('pause-menu').classList.add('hidden');
        openAchievements(isMultiplayer ? 'mp' : 'sp');
    }

    export function closeAchievements() {
        document.getElementById('achievements-modal').classList.add('hidden');
        if (openedAchievementsFromPause && STATE === 'PAUSED') {
            document.getElementById('pause-menu').classList.remove('hidden');
        }
        openedAchievementsFromPause = false;
    }

    export function resetAchievements(mode = currentAchievementsTab) {
        const modeName = mode === 'mp' ? 'Multiplayer' : 'Singleplayer';
        if (!confirm(`Reset all ${modeName} achievements? Note: Emerald rewards already claimed will not be awarded again!`)) return;
        const key = mode === 'mp' ? 'webcraft_achievements_mp' : 'webcraft_achievements_sp';
        localStorage.removeItem(key);
        renderAchievementsList();
        showToast(`${modeName} achievements reset.`);
    }

    export function switchAchievementTab(tab) {
        currentAchievementsTab = tab;
        const btnSp = document.getElementById('ach-tab-sp');
        const btnMp = document.getElementById('ach-tab-mp');
        if (btnSp) btnSp.classList.toggle('active', tab === 'sp');
        if (btnMp) btnMp.classList.toggle('active', tab === 'mp');

        const desc = document.getElementById('ach-mode-description');
        if (desc) {
            if (tab === 'sp') {
                desc.innerText = "Achievements earned in Singleplayer worlds. Independent from Multiplayer milestones.";
            } else {
                desc.innerText = "Achievements earned in Multiplayer rooms. Independent from Singleplayer milestones.";
            }
        }

        renderAchievementsList();
    }

    export function formatAchievementDate(timestamp) {
        if (!timestamp) return '';
        const d = new Date(timestamp);
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const m = months[d.getMonth()];
        const day = d.getDate();
        const y = d.getFullYear();
        const h = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        return `${day} ${m} ${y}, ${h}:${min}`;
    }

    export let selectedAchStatusFilter = 'all'; // 'all', 'unlocked', 'locked'
    export let achSearchTerm = '';
    export let selectedAchSort = 'tier'; // 'tier', 'recent', 'alpha', 'reward'
    export let pinnedAchievementId = (typeof localStorage !== 'undefined') ? localStorage.getItem('webcraft_pinned_ach') : null;

    export function filterAchievementsByStatus(status) {
        selectedAchStatusFilter = status;
        document.querySelectorAll('.ach-status-btn, .ach-segment-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.status === status);
        });
        renderAchievementsList();
    }

    export function setAchievementSearchTerm(term) {
        achSearchTerm = (term || '').trim().toLowerCase();
        renderAchievementsList();
    }

    export function setAchievementSort(sortType) {
        selectedAchSort = sortType;
        document.querySelectorAll('.ach-sort-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.sort === sortType);
        });
        renderAchievementsList();
    }

    export function resetAchFilters() {
        selectedAchDifficultyFilter = 'all';
        selectedAchStatusFilter = 'all';
        achSearchTerm = '';
        selectedAchSort = 'tier';
        const searchInput = document.getElementById('ach-search-input');
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('.ach-tier-tab, .ach-filter-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.diff === 'all'));
        document.querySelectorAll('.ach-segment-btn, .ach-status-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.status === 'all'));
        document.querySelectorAll('.ach-sort-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.sort === 'tier'));
        renderAchievementsList();
    }

    export function togglePinAchievement(achId) {
        if (pinnedAchievementId === achId) {
            pinnedAchievementId = null;
            try { localStorage.removeItem('webcraft_pinned_ach'); } catch(e) {}
            showToast('Achievement unpinned from HUD');
        } else {
            pinnedAchievementId = achId;
            try { localStorage.setItem('webcraft_pinned_ach', achId); } catch(e) {}
            const ach = ACHIEVEMENTS.find(a => a.id === achId);
            showToast(`Pinned active goal: ${ach ? ach.title : 'Achievement'}`);
        }
        try { playSound('pop'); } catch(e) {}
        renderAchievementsList();
        renderPinnedAchievementHUD();
    }

    export function renderPinnedAchievementHUD() {
        const el = document.getElementById('hud-pinned-achievement');
        if (!el) return;
        const curState = (typeof window !== 'undefined' && window.STATE) ? window.STATE : (typeof STATE !== 'undefined' ? STATE : 'MENU');
        if (!pinnedAchievementId || (curState !== 'PLAYING' && curState !== 'PAUSED')) {
            el.classList.add('hidden');
            el.style.display = 'none';
            return;
        }
        const ach = ACHIEVEMENTS.find(a => a.id === pinnedAchievementId);
        if (!ach) {
            el.classList.add('hidden');
            el.style.display = 'none';
            return;
        }
        const mode = (typeof isMultiplayer !== 'undefined' && isMultiplayer) ? 'mp' : 'sp';
        const data = getAchievementsStorage(mode);
        const isUnlocked = !!data[ach.id];

        el.classList.remove('hidden');
        el.style.display = 'flex';

        let progText = '';
        if (ach.id === 'master_crafter') progText = ` (${Math.min(20, (typeof craftedItemsCount !== 'undefined' ? craftedItemsCount : 0))}/20)`;
        else if (ach.id === 'subterranean_miner') progText = ` (${Math.min(50, (typeof deepBlocksMinedCount !== 'undefined' ? deepBlocksMinedCount : 0))}/50)`;
        else if (ach.id === 'sniper_duel') progText = ` (${Math.min(5, (typeof monstersKilledCount !== 'undefined' ? monstersKilledCount : 0))}/5)`;
        else if (ach.id === 'apex_predator') progText = ` (${Math.min(15, (typeof monstersKilledCount !== 'undefined' ? monstersKilledCount : 0))}/15)`;
        else if (ach.id === 'monster_slayer_50') progText = ` (${Math.min(50, (typeof monstersKilledCount !== 'undefined' ? monstersKilledCount : 0))}/50)`;
        else if (ach.id === 'immortal_legend') {
            const curDay = (typeof window !== 'undefined' && window.dayCount !== undefined) ? window.dayCount : (typeof dayCount !== 'undefined' ? dayCount : 0);
            progText = ` (${Math.min(10, curDay)}/10 Days)`;
        }

        const iconTex = (typeof textures !== 'undefined' && textures[ach.iconItem]) ? textures[ach.iconItem].src : '';

        el.innerHTML = `
            <div class="hud-pin-icon-box">
                ${iconTex ? `<img src="${iconTex}" class="w-5 h-5 pixelated object-contain" alt="" />` : getPixelTrophySvg(16)}
            </div>
            <div class="hud-pin-info">
                <div class="hud-pin-title flex items-center gap-1">${isUnlocked ? getPixelCheckSvg(12) : getPixelPinSvg(12)}<span>${ach.title}${progText}</span></div>
                <div class="hud-pin-desc">${ach.description}</div>
            </div>
            <button type="button" class="hud-pin-close" onclick="if(typeof togglePinAchievement==='function')togglePinAchievement('${ach.id}')" title="Unpin Goal">${getPixelCloseSvg(10)}</button>
        `;
        if (isUnlocked) {
            el.classList.add('completed');
        } else {
            el.classList.remove('completed');
        }
    }

    export function renderAchievementsList() {
        const list = document.getElementById('achievements-list');
        if (!list) return;
        list.innerHTML = '';

        loadUserProfile();
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        const guestBanner = document.getElementById('ach-guest-banner');
        if (guestBanner) {
            guestBanner.classList.toggle('hidden', !isGuest);
        }

        const spData = getAchievementsStorage('sp');
        const mpData = getAchievementsStorage('mp');

        const spCount = Object.keys(spData).length;
        const mpCount = Object.keys(mpData).length;
        const total = ACHIEVEMENTS.length;

        const countSpEl = document.getElementById('ach-count-sp');
        const countMpEl = document.getElementById('ach-count-mp');
        if (countSpEl) countSpEl.innerText = `${spCount}/${total}`;
        if (countMpEl) countMpEl.innerText = `${mpCount}/${total}`;

        const activeData = currentAchievementsTab === 'mp' ? mpData : spData;
        const activeCount = currentAchievementsTab === 'mp' ? mpCount : spCount;
        const percent = Math.round((activeCount / total) * 100);

        const badge = document.getElementById('achievements-progress-badge');
        if (badge) badge.innerText = `${activeCount} / ${total} (${percent}%)`;

        // Update overall visual XP progress bar
        const progressBarFill = document.getElementById('ach-progress-bar-fill');
        if (progressBarFill) {
            progressBarFill.style.width = `${percent}%`;
        }

        // Tier Breakdown Counters & Emerald tracking
        let easyTotal = 0, easyUnlocked = 0;
        let medTotal = 0, medUnlocked = 0;
        let hardTotal = 0, hardUnlocked = 0;
        let masterTotal = 0, masterUnlocked = 0;
        let totalClaimableEmeralds = 0, totalEarnedEmeralds = 0;

        const claimed = getClaimedAchievementRewards();

        ACHIEVEMENTS.forEach(ach => {
            const isU = !!activeData[ach.id];
            const rAmt = getAchievementEmeraldReward(ach);
            totalClaimableEmeralds += rAmt;
            if (claimed.includes(ach.id)) {
                totalEarnedEmeralds += rAmt;
            }

            if (ach.difficulty === 'Easy') {
                easyTotal++;
                if (isU) easyUnlocked++;
            } else if (ach.difficulty === 'Medium') {
                medTotal++;
                if (isU) medUnlocked++;
            } else if (ach.difficulty === 'Hard') {
                hardTotal++;
                if (isU) hardUnlocked++;
            } else if (ach.difficulty === 'Master') {
                masterTotal++;
                if (isU) masterUnlocked++;
            }
        });

        const badgeAll = document.getElementById('ach-tier-all-count');
        const badgeEasy = document.getElementById('ach-tier-easy-count');
        const badgeMed = document.getElementById('ach-tier-med-count');
        const badgeHard = document.getElementById('ach-tier-hard-count');
        const badgeMaster = document.getElementById('ach-tier-master-count');
        if (badgeAll) badgeAll.innerText = `${activeCount}/${total}`;
        if (badgeEasy) badgeEasy.innerText = `${easyUnlocked}/${easyTotal}`;
        if (badgeMed) badgeMed.innerText = `${medUnlocked}/${medTotal}`;
        if (badgeHard) badgeHard.innerText = `${hardUnlocked}/${hardTotal}`;
        if (badgeMaster) badgeMaster.innerText = `${masterUnlocked}/${masterTotal}`;

        if (emeraldsLabel) {
            const unclaimedRewards = ACHIEVEMENTS.filter(a => !!activeData[a.id] && !claimed.includes(a.id));
            const unclaimedSum = unclaimedRewards.reduce((acc, a) => acc + getAchievementEmeraldReward(a), 0);
            const claimAllBtnHtml = (!isGuest && unclaimedRewards.length > 0)
                ? `<button id="btn-claim-all-achievements" type="button" class="mc-btn btn-primary !w-auto !px-2.5 !py-0.5 !text-sm !m-0 ml-2" onclick="claimAllAchievementRewards()">Claim All (+${unclaimedSum})</button>`
                : '';
            emeraldsLabel.innerHTML = `${getPixelEmeraldSvg(14)} <span class="text-white font-bold">${totalEarnedEmeralds}</span> / ${totalClaimableEmeralds} Claimed ${claimAllBtnHtml}`;
        }

        const statusAllCount = document.getElementById('ach-status-all-count');
        const statusUnlockedCount = document.getElementById('ach-status-unlocked-count');
        const statusLockedCount = document.getElementById('ach-status-locked-count');
        if (statusAllCount) statusAllCount.innerText = total;
        if (statusUnlockedCount) statusUnlockedCount.innerText = activeCount;
        if (statusLockedCount) statusLockedCount.innerText = total - activeCount;

        // Filtering
        let filteredList = ACHIEVEMENTS.filter(ach => {
            if (selectedAchDifficultyFilter !== 'all' && ach.difficulty !== selectedAchDifficultyFilter) {
                return false;
            }
            const isU = !!activeData[ach.id];
            if (selectedAchStatusFilter === 'unlocked' && !isU) return false;
            if (selectedAchStatusFilter === 'locked' && isU) return false;

            if (achSearchTerm) {
                const matchTitle = ach.title.toLowerCase().includes(achSearchTerm);
                const matchDesc = ach.description.toLowerCase().includes(achSearchTerm);
                const matchBadge = (ach.badge || ach.difficulty).toLowerCase().includes(achSearchTerm);
                if (!matchTitle && !matchDesc && !matchBadge) return false;
            }
            return true;
        });

        // Sorting
        const DIFFICULTY_ORDER = { 'Easy': 1, 'Medium': 2, 'Hard': 3, 'Master': 4 };
        if (selectedAchSort === 'recent') {
            filteredList.sort((a, b) => {
                const timeA = activeData[a.id] || 0;
                const timeB = activeData[b.id] || 0;
                if (timeA && !timeB) return -1;
                if (!timeA && timeB) return 1;
                if (timeA && timeB) return timeB - timeA;
                return (DIFFICULTY_ORDER[a.difficulty] || 99) - (DIFFICULTY_ORDER[b.difficulty] || 99);
            });
        } else if (selectedAchSort === 'alpha') {
            filteredList.sort((a, b) => a.title.localeCompare(b.title));
        } else if (selectedAchSort === 'reward') {
            filteredList.sort((a, b) => getAchievementEmeraldReward(b) - getAchievementEmeraldReward(a));
        } else {
            // Default: tier order
            filteredList.sort((a, b) => {
                const orderA = DIFFICULTY_ORDER[a.difficulty] || 99;
                const orderB = DIFFICULTY_ORDER[b.difficulty] || 99;
                return orderA - orderB;
            });
        }

        const visibleCountEl = document.getElementById('ach-visible-count');
        if (visibleCountEl) {
            visibleCountEl.innerText = `${filteredList.length} of ${total}`;
        }

        if (filteredList.length === 0) {
            const emptyEl = document.createElement('div');
            emptyEl.className = 'ach-empty-state';
            emptyEl.innerHTML = `
                <div class="ach-empty-icon mb-2">${getPixelSearchSvg(36)}</div>
                <div class="text-2xl text-gray-200 font-bold font-['VT323']">No Milestones Found</div>
                <div class="text-base text-gray-400 font-['VT323'] mt-1">No achievements match your active search terms or category filters.</div>
                <button type="button" class="mc-btn btn-secondary !w-auto !px-5 !py-1.5 !text-xl !mt-3" onclick="if(typeof resetAchFilters==='function')resetAchFilters()">Reset Filters</button>
            `;
            list.appendChild(emptyEl);
            return;
        }

        const frag = document.createDocumentFragment();

        filteredList.forEach(ach => {
            const unlockedAt = activeData[ach.id];
            const isUnlocked = !!unlockedAt;
            const rewardAmt = getAchievementEmeraldReward(ach);
            const isClaimed = claimed.includes(ach.id);
            const isPinned = pinnedAchievementId === ach.id;

            const card = document.createElement('div');
            card.className = `achievement-card ${isUnlocked ? 'unlocked' : 'locked'} ${isPinned ? 'pinned' : ''}`;

            const iconFrame = document.createElement('div');
            iconFrame.className = 'achievement-icon-frame';
            if (textures[ach.iconItem]) {
                const img = document.createElement('img');
                img.src = textures[ach.iconItem].src;
                img.className = 'w-8 h-8 pixelated object-contain';
                img.alt = ach.title;
                iconFrame.appendChild(img);
            } else {
                iconFrame.innerHTML = getPixelTrophySvg(24);
            }
            card.appendChild(iconFrame);

            const info = document.createElement('div');
            info.className = 'flex-1 min-w-0';

            const titleRow = document.createElement('div');
            titleRow.className = 'flex items-center justify-between gap-2';

            const title = document.createElement('span');
            title.className = `text-2xl font-bold font-['VT323'] truncate ${isUnlocked ? 'text-[var(--mc-accent-color)]' : 'text-[#cbd5e1]'}`;
            title.innerText = ach.title;
            titleRow.appendChild(title);

            const badgeGroup = document.createElement('div');
            badgeGroup.className = 'flex items-center gap-1.5 flex-shrink-0';

            // Pin / Track Goal button
            const pinBtn = document.createElement('button');
            pinBtn.type = 'button';
            pinBtn.className = `mc-card-btn ach-pin-btn ${isPinned ? 'active' : ''}`;
            pinBtn.title = isPinned ? 'Unpin goal from in-game HUD' : 'Pin goal to in-game HUD';
            pinBtn.innerHTML = `${getPixelPinSvg(13)} <span>${isPinned ? 'Pinned' : 'Pin Goal'}</span>`;
            pinBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                togglePinAchievement(ach.id);
            });
            badgeGroup.appendChild(pinBtn);

            // Reward chip
            const emeraldBadge = document.createElement('span');
            emeraldBadge.className = 'ach-card-reward-badge';
            emeraldBadge.innerHTML = `${getPixelEmeraldSvg(13)} <span>+${rewardAmt}</span>`;
            badgeGroup.appendChild(emeraldBadge);

            // Tier badge with pixel icon
            const diffClass = ach.difficulty === 'Easy' ? 'tier-easy'
                : ach.difficulty === 'Medium' ? 'tier-medium'
                : ach.difficulty === 'Hard' ? 'tier-hard'
                : 'tier-master';

            const tierIconSvg = ach.difficulty === 'Easy' ? getPixelSproutSvg(13)
                : ach.difficulty === 'Medium' ? getPixelIngotSvg(13)
                : ach.difficulty === 'Hard' ? getPixelDiamondSvg(13)
                : getPixelCrownSvg(13);

            const badgeTag = document.createElement('span');
            badgeTag.className = `ach-card-tier-badge ${diffClass}`;
            badgeTag.innerHTML = `${tierIconSvg} <span>${ach.badge || ach.difficulty}</span>`;
            badgeGroup.appendChild(badgeTag);

            titleRow.appendChild(badgeGroup);
            info.appendChild(titleRow);

            const desc = document.createElement('p');
            desc.className = 'ach-card-desc';
            desc.innerText = ach.description;
            info.appendChild(desc);

            // Multi-step progress bar if applicable
            let multiStepProg = null;
            if (!isUnlocked) {
                if (ach.id === 'master_crafter') {
                    multiStepProg = { current: Math.min(20, (typeof craftedItemsCount !== 'undefined' ? craftedItemsCount : 0)), target: 20, label: 'Items Crafted' };
                } else if (ach.id === 'subterranean_miner') {
                    multiStepProg = { current: Math.min(50, (typeof deepBlocksMinedCount !== 'undefined' ? deepBlocksMinedCount : 0)), target: 50, label: 'Cavern Blocks' };
                } else if (ach.id === 'sniper_duel') {
                    multiStepProg = { current: Math.min(5, (typeof monstersKilledCount !== 'undefined' ? monstersKilledCount : 0)), target: 5, label: 'Monsters Slain' };
                } else if (ach.id === 'apex_predator') {
                    multiStepProg = { current: Math.min(15, (typeof monstersKilledCount !== 'undefined' ? monstersKilledCount : 0)), target: 15, label: 'Monsters Slain' };
                } else if (ach.id === 'monster_slayer_50') {
                    multiStepProg = { current: Math.min(50, (typeof monstersKilledCount !== 'undefined' ? monstersKilledCount : 0)), target: 50, label: 'Monsters Slain' };
                } else if (ach.id === 'immortal_legend') {
                    const curDay = (typeof window !== 'undefined' && window.dayCount !== undefined) ? window.dayCount : (typeof dayCount !== 'undefined' ? dayCount : 0);
                    multiStepProg = { current: Math.min(10, curDay), target: 10, label: 'Days Survived' };
                } else if (ach.id === 'completionist') {
                    multiStepProg = { current: Math.min(25, activeCount), target: 25, label: 'Milestones' };
                } else if (ach.id === 'grand_archon') {
                    multiStepProg = { current: Math.min(45, activeCount), target: 45, label: 'Milestones' };
                }
            }

            if (multiStepProg) {
                const progPct = Math.round((multiStepProg.current / multiStepProg.target) * 100);
                const progRow = document.createElement('div');
                progRow.className = 'ach-card-progress mt-1.5';
                progRow.innerHTML = `
                    <div class="flex justify-between items-center text-xs font-['VT323'] text-gray-400 mb-0.5">
                        <span>Progress: ${multiStepProg.label}</span>
                        <span class="text-amber-300 font-bold">${multiStepProg.current} / ${multiStepProg.target} (${progPct}%)</span>
                    </div>
                    <div class="ach-card-progress-bar">
                        <div class="ach-card-progress-fill" style="width: ${progPct}%;"></div>
                    </div>
                `;
                info.appendChild(progRow);
            }

            const statusRow = document.createElement('div');
            statusRow.className = 'ach-card-status mt-1 flex items-center justify-between gap-2 flex-wrap';
            if (isUnlocked) {
                const claimControlHtml = isClaimed
                    ? `<span class="ach-claimed-badge font-['VT323'] text-sm inline-flex items-center gap-1">[+${rewardAmt} ${getPixelEmeraldSvg(12)} Claimed]</span>`
                    : (!isGuest
                        ? `<button type="button" class="mc-btn btn-primary !w-auto !px-3 !py-0.5 !text-sm !m-0" onclick="claimAchievementReward('${ach.id}')">Claim +${rewardAmt} Emeralds</button>`
                        : `<span class="text-amber-300 font-['VT323'] text-sm">(Sign in to claim +${rewardAmt})</span>`);
                statusRow.innerHTML = `<span><span class="ach-status-unlocked-tag">${getPixelCheckSvg(13)} <span>Unlocked:</span></span> <span class="text-[#cbd5e1]">${formatAchievementDate(unlockedAt)}</span></span> ${claimControlHtml}`;
            } else {
                const guestNotice = isGuest ? ` <span class="text-amber-400 font-bold ml-1">(Guest - Log in to earn)</span>` : '';
                statusRow.innerHTML = `<span><span class="ach-status-locked-tag">${getPixelPadlockSvg(12)} <span>Locked</span></span> <span class="text-[#64748b]">(${currentAchievementsTab === 'mp' ? 'Multiplayer' : 'Singleplayer'})</span>${guestNotice}</span>`;
            }
            info.appendChild(statusRow);

            card.appendChild(info);
            frag.appendChild(card);
        });

        list.appendChild(frag);
    }

    // Multiplayer Chat System
    export let isChatOpen = false;
    export let chatSeenMessageIds = new Set();

    export function initChatEvents() {
        const input = document.getElementById('mp-chat-input');
        if (!input || input.dataset.bound) return;
        input.dataset.bound = 'true';
        input.addEventListener('keydown', (e) => {
            e.stopPropagation();
            if (e.key === 'Enter') {
                e.preventDefault();
                sendCurrentChatMessage();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeChat();
            }
        });
    }

    export function openChat(initialText = '') {
        if (!isMultiplayer || STATE !== 'PLAYING' || isInventoryOpen || isWorldMapOpen) return;
        isChatOpen = true;
        clearInputKeysState(keys);
        const container = document.getElementById('mp-chat-container');
        const inputBar = document.getElementById('mp-chat-input-bar');
        const input = document.getElementById('mp-chat-input');
        const msgBox = document.getElementById('mp-chat-messages');

        if (container) {
            container.classList.remove('hidden');
            container.classList.add('chat-active');
        }
        if (msgBox) {
            msgBox.classList.add('chat-open-mode');
            msgBox.scrollTop = msgBox.scrollHeight;
        }
        if (inputBar) inputBar.classList.remove('hidden');
        if (input) {
            input.value = initialText;
            setTimeout(() => {
                input.focus();
                if (initialText) input.setSelectionRange(initialText.length, initialText.length);
            }, 20);
        }
    }

    export function closeChat() {
        isChatOpen = false;
        const container = document.getElementById('mp-chat-container');
        const inputBar = document.getElementById('mp-chat-input-bar');
        const input = document.getElementById('mp-chat-input');
        const msgBox = document.getElementById('mp-chat-messages');

        if (input) {
            input.value = '';
            input.blur();
        }
        if (inputBar) inputBar.classList.add('hidden');
        if (container) container.classList.remove('chat-active');
        if (msgBox) {
            msgBox.classList.remove('chat-open-mode');
            Array.from(msgBox.children).forEach(child => {
                if (child.dataset.receivedAt && Date.now() - Number(child.dataset.receivedAt) >= 8000) {
                    child.classList.add('faded');
                }
            });
        }
        releaseMenuFocusToGame();
    }

    export function sendCurrentChatMessage() {
        const input = document.getElementById('mp-chat-input');
        if (!input) return;
        const raw = input.value.trim();
        const user = window.user || window.fbAuth?.currentUser;
        if (!raw || !isMultiplayer || !currentMpRoom || !user) {
            closeChat();
            return;
        }
        const cleanText = raw.slice(0, 120);
        const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        const chatPacket = {
            type: 'chat',
            id: msgId,
            uid: user.uid,
            playerName: (playerName || 'Player').slice(0, 16),
            text: cleanText,
            isSystem: false,
            timestamp: Date.now()
        };
        broadcastDataPacket(chatPacket);
        appendChatMessage(chatPacket, false);
        closeChat();
    }

    export function appendChatMessage(msg, playSound = true) {
        const container = document.getElementById('mp-chat-messages');
        const chatWrapper = document.getElementById('mp-chat-container');
        if (!container) return;

        if (chatWrapper) chatWrapper.classList.remove('hidden');

        const row = document.createElement('div');
        row.className = 'chat-message-row';
        row.dataset.receivedAt = String(Date.now());

        if (msg.isSystem) {
            const span = document.createElement('span');
            span.className = 'chat-system-msg';
            span.innerText = msg.text;
            row.appendChild(span);
        } else {
            const author = document.createElement('span');
            author.className = 'chat-author';
            author.innerText = `<${msg.playerName || 'Player'}>`;

            const text = document.createElement('span');
            text.className = 'chat-text';
            text.innerText = ` ${msg.text}`;

            row.appendChild(author);
            row.appendChild(text);
        }

        container.appendChild(row);
        while (container.children.length > 60) {
            container.removeChild(container.firstChild);
        }
        container.scrollTop = container.scrollHeight;

        if (playSound) playChatChime();

        setTimeout(() => {
            if (!isChatOpen && row.parentElement) {
                row.classList.add('faded');
            }
        }, 8000);
    }

    export function playChatChime() {
        try {
            const getCtx = (typeof window !== 'undefined' && typeof window.getAudioContext === 'function') ? window.getAudioContext : null;
            let ctx = getCtx ? getCtx() : null;
            if (ctx) {
                let osc = ctx.createOscillator();
                let gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(660, ctx.currentTime);
                osc.frequency.setValueAtTime(880, ctx.currentTime + 0.05);
                gain.gain.setValueAtTime(0.08, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
                osc.connect(gain); gain.connect(ctx.destination);
                osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.2);
            }
        } catch(e) {}
    }

    export function updateTutorialUI() {}

    export let craftingCategory = 'all';

    export function setCraftingCategory(category) {
        craftingCategory = category;
        document.querySelectorAll('#crafting-categories button').forEach(button => button.classList.toggle('active', button.dataset.category === category));
        renderCraftingRecipes();
    }

    export function isTool(id) {
        if (typeof window !== 'undefined' && typeof window.isTool === 'function' && window.isTool !== isTool) return window.isTool(id);
        return [
            IDS.WOOD_PICKAXE, IDS.STONE_PICKAXE, IDS.IRON_PICKAXE, IDS.GOLD_PICKAXE, IDS.DIAMOND_PICKAXE, IDS.TECTONITE_PICKAXE,
            IDS.WOOD_SWORD, IDS.STONE_SWORD, IDS.IRON_SWORD, IDS.GOLD_SWORD, IDS.DIAMOND_SWORD, IDS.TECTONITE_SWORD,
            IDS.WOOD_AXE, IDS.STONE_AXE, IDS.IRON_AXE, IDS.GOLD_AXE, IDS.DIAMOND_AXE, IDS.TECTONITE_AXE,
            IDS.WOOD_SHOVEL, IDS.STONE_SHOVEL, IDS.IRON_SHOVEL, IDS.GOLD_SHOVEL, IDS.DIAMOND_SHOVEL, IDS.TECTONITE_SHOVEL,
            IDS.WOOD_HOE, IDS.STONE_HOE, IDS.IRON_HOE, IDS.GOLD_HOE, IDS.DIAMOND_HOE,
            IDS.KINETIC_SHEARS, IDS.SHADOWFANG
        ].includes(id);
    }

    export function isVinyl(id) {
        return id === IDS.EMPTY_VINYL || (typeof IDS.VINYL_DISC !== 'undefined' && id === IDS.VINYL_DISC);
    }

    export function isNonStackable(id) {
        if (!id) return false;
        if (isTool(id)) return true;
        if (typeof isArmor === 'function' && isArmor(id)) return true;
        if (typeof isGadget === 'function' && isGadget(id)) return true;
        if (id === IDS.GRAPPLING_HOOK || id === IDS.GLIDER_WING) return true;
        if (isVinyl(id)) return true;
        return false;
    }

    export function getItemMaxStack(id) {
        return isNonStackable(id) ? 1 : 64;
    }

    export function ensureToolDurability(item) {
        if (!item || !TOOL_DURABILITY[item.id]) return item;
        const maxDurability = TOOL_DURABILITY[item.id];
        item.maxDurability = maxDurability;
        if (!Number.isFinite(item.durability)) item.durability = maxDurability;
        item.durability = Math.max(0, Math.min(maxDurability, item.durability));
        return item;
    }

    export function addDurabilityBar(slot, item) {
        if (!item || !TOOL_DURABILITY[item.id]) return;
        ensureToolDurability(item);
        const bar = document.createElement('div');
        bar.className = 'durability-bar';
        const fill = document.createElement('div');
        fill.className = 'durability-fill';
        fill.style.width = `${(item.durability / item.maxDurability) * 100}%`;
        bar.appendChild(fill);
        slot.appendChild(bar);
    }

    export function setUIInventory(newInv) {
        inventory = newInv;
        if (typeof window !== 'undefined') window.inventory = newInv;
    }
    try { if (typeof window !== 'undefined') window.setUIInventory = setUIInventory; } catch(e) {}

    export function damageSelectedTool(amount = 1) {
        const liveInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
        const curIdx = (typeof window !== 'undefined' && window.selectedHotbarIndex !== undefined) ? window.selectedHotbarIndex : selectedHotbarIndex;
        const item = liveInv[curIdx];
        if (!item || !TOOL_DURABILITY[item.id]) return;
        ensureToolDurability(item);
        item.durability -= amount;
        if (item.durability <= 0) {
            liveInv[curIdx] = null;
            showToast('Your tool broke!');
        }
        updateUI();
    }

    export function giveItem(id, amount = 1) {
        const liveInv = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
        let initialAmount = amount;
        const maxStack = getItemMaxStack(id);
        if (maxStack > 1) {
            for (let i = 0; i < 27; i++) { 
                if (liveInv[i] && liveInv[i].id === id && liveInv[i].count < maxStack) {
                    let space = maxStack - liveInv[i].count;
                    let add = Math.min(space, amount);
                    liveInv[i].count += add; amount -= add;
                    if (amount <= 0) break;
                }
            }
        }
        if (amount > 0) {
            for (let i = 0; i < 27; i++) { 
                if (!liveInv[i]) {
                    let add = Math.min(maxStack, amount);
                    liveInv[i] = { id: id, count: add };
                    ensureToolDurability(liveInv[i]);
                    amount -= add;
                    if (amount <= 0) break;
                }
            }
        }
        if (amount > 0 && STATE === 'PLAYING') {
            dropItemForWorld(id, player.x + player.width / 2, player.y + 10, amount);
            amount = 0;
        }
        if (initialAmount > 0) {
            if (id === IDS.WOOD) unlockAchievement('getting_wood');
            else if (id === IDS.IRON_INGOT) unlockAchievement('acquire_hardware');
            else if (id === IDS.DIAMOND) unlockAchievement('diamonds');
            else if (id === IDS.SEEDS) unlockAchievement('time_to_farm');
            else if (id === IDS.FLOWER_RED || id === IDS.FLOWER_YELLOW) unlockAchievement('wild_florist');
            else if (id === IDS.COOKED_PORKCHOP || id === IDS.COOKED_CHICKEN || id === IDS.COOKED_MUTTON || id === IDS.COOKED_BEEF) unlockAchievement('delicious_fish');
            else if (id === IDS.GOLD_INGOT) unlockAchievement('shiny_bling');
            else if (id === IDS.WHEAT) unlockAchievement('bumper_crop');
            else if (id === IDS.BREAD) unlockAchievement('bake_bread');
        }
        if(STATE==='PLAYING' && !isInventoryOpen) updateUI();
        return amount === 0; 
    }

    export function selectDifficulty(diffKey) {
        selectedDiffChoice = diffKey;
        document.querySelectorAll('#diff-selector button').forEach(btn => {
            if (btn.dataset.diff === diffKey) btn.classList.add('active');
            else btn.classList.remove('active');
        });
        const diffDescEl = document.getElementById('diff-desc');
        if (diffDescEl && diffDescriptions[diffKey]) {
            diffDescEl.innerText = diffDescriptions[diffKey];
        }
        const keepInventoryInput = document.getElementById('new-world-keep-inventory');
        const keepInventoryLabel = document.getElementById('new-world-keep-inventory-label');
        if (keepInventoryInput) keepInventoryInput.disabled = diffKey === 'hardcore';
        if (keepInventoryLabel) keepInventoryLabel.style.opacity = diffKey === 'hardcore' ? '0.55' : '1';
        if (diffKey === 'hardcore') {
            if (keepInventoryInput) keepInventoryInput.checked = false;
            updateToggleBtnState('btn-new-world-keep-inventory', false);
        }
        updateNewWorldAchievementWarning();
    }

    export let selectedGameModeChoice = 'survival';
    export let selectedStartingBiomeChoice = 'plains';
    export let selectedTerrainPresetChoice = 'standard';
    export let selectedCaveDensityChoice = 'normal';
    export let selectedWeatherPresetChoice = 'dynamic';
    export let selectedCreateWorldTab = 'general';

    function normalizeBiomeKey(key) {
        if (!key) return 'plains';
        if (key === 'cherry_blossom') return 'sakura';
        if (key === 'mushroom_island') return 'fungal';
        return key;
    }

    function toHtmlBiomeOptionValue(key) {
        if (key === 'sakura') return 'cherry_blossom';
        if (key === 'fungal') return 'mushroom_island';
        return key || 'plains';
    }

    export function switchCreateWorldTab(tabKey) {
        selectedCreateWorldTab = tabKey;
        document.querySelectorAll('#create-world-sidebar-tabs button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabKey);
        });
        const panels = ['general', 'world', 'gameplay', 'cheats'];
        panels.forEach(p => {
            const el = document.getElementById(`create-world-tab-${p}`);
            if (el) el.classList.toggle('hidden', p !== tabKey);
        });
    }

    export function selectGameMode(modeKey) {
        selectedGameModeChoice = modeKey === 'creative' ? 'creative' : 'survival';
        document.querySelectorAll('#game-mode-selector button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === selectedGameModeChoice);
        });
        const desc = document.getElementById('game-mode-desc');
        if (desc) {
            desc.innerText = selectedGameModeChoice === 'creative'
                ? 'Creative: Unlimited resources, free flying, instant block destruction, and immunity to all damage. Achievements disabled.'
                : 'Survival: Search for resources, craft tools, gain levels, manage health and hunger, and defend against hostile monsters.';
        }
        const previewMode = document.getElementById('new-world-preview-mode');
        if (previewMode) {
            previewMode.innerText = selectedGameModeChoice.toUpperCase();
            previewMode.className = selectedGameModeChoice === 'creative' ? 'text-blue-400 font-bold uppercase tracking-wider' : 'text-emerald-400 font-bold uppercase tracking-wider';
        }
        updateCreateWorldPreview();
        updateNewWorldAchievementWarning();
    }

    export function selectStartingBiome(biomeKey) {
        const canonical = normalizeBiomeKey(biomeKey);
        selectedStartingBiomeChoice = canonical;
        if (typeof window !== 'undefined') window.selectedStartingBiomeChoice = canonical;
        document.querySelectorAll('#biome-selector button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.biome === biomeKey || normalizeBiomeKey(btn.dataset.biome) === canonical);
        });
        const selEl = document.getElementById('starting-biome-select');
        if (selEl) {
            const htmlVal = toHtmlBiomeOptionValue(canonical);
            selEl.value = Array.from(selEl.options || []).some(o => o.value === htmlVal) ? htmlVal : canonical;
        }
        const previewBiome = document.getElementById('new-world-preview-biome');
        if (previewBiome) {
            previewBiome.innerText = (BIOME_DISPLAY_META?.[canonical]?.name || canonical).toUpperCase();
        }
        updateCreateWorldPreview();
    }

    export function selectTerrainPreset(preset) {
        selectedTerrainPresetChoice = preset || 'standard';
        if (typeof window !== 'undefined') window.selectedTerrainPresetChoice = selectedTerrainPresetChoice;
        document.querySelectorAll('#terrain-preset-selector button, [data-terrain-preset]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.terrainPreset === selectedTerrainPresetChoice);
        });
        updateCreateWorldPreview();
    }

    export function selectCaveDensity(density) {
        selectedCaveDensityChoice = density || 'normal';
        if (typeof window !== 'undefined') window.selectedCaveDensityChoice = selectedCaveDensityChoice;
        document.querySelectorAll('#cave-density-selector button, [data-cave-density]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.caveDensity === selectedCaveDensityChoice);
        });
    }

    export function selectWeatherPreset(preset) {
        selectedWeatherPresetChoice = preset || 'dynamic';
        if (typeof window !== 'undefined') window.selectedWeatherPresetChoice = selectedWeatherPresetChoice;
        document.querySelectorAll('#weather-preset-selector button, [data-weather-preset]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.weatherPreset === selectedWeatherPresetChoice);
        });
        updateCreateWorldPreview();
    }

    export function randomizeWorldSeed() {
        const seedInput = document.getElementById('new-world-seed');
        const randomSeed = Math.floor(Math.random() * 900000000 + 100000000);
        if (seedInput) {
            seedInput.value = String(randomSeed);
        }
        updateCreateWorldPreview();
    }

    export function updateCreateWorldPreview() {
        const cv = document.getElementById('new-world-preview-canvas');
        if (!cv) return;
        const seedVal = document.getElementById('new-world-seed')?.value || document.getElementById('new-world-name')?.value || 12345;
        const sizeVal = selectedWorldSizeChoice || 'small';
        const biomeVal = selectedStartingBiomeChoice || 'plains';
        const modeVal = selectedGameModeChoice || 'survival';
        const terrainVal = selectedTerrainPresetChoice || 'standard';
        const weatherVal = selectedWeatherPresetChoice || 'dynamic';

        const generator = (typeof generateProceduralThumbnail === 'function')
            ? generateProceduralThumbnail
            : ((typeof WorldThumbnails !== 'undefined' && WorldThumbnails.generateProceduralThumbnail) ? WorldThumbnails.generateProceduralThumbnail : null);

        if (generator) {
            const thumbUrl = generator({
                seed: seedVal,
                biome: biomeVal,
                worldSize: sizeVal,
                mode: modeVal,
                terrainPreset: terrainVal,
                weatherPreset: weatherVal,
                includePill: false
            });
            const img = new Image();
            img.onload = () => {
                const ctx = cv.getContext('2d');
                if (ctx) {
                    ctx.imageSmoothingEnabled = false;
                    ctx.drawImage(img, 0, 0, cv.width, cv.height);
                }
            };
            img.src = thumbUrl;
        }
    }

    export function toggleNewWorldOption(optKey) {
        const map = {
            starterItems: { chk: 'new-world-starter-items', btn: 'btn-new-world-starter-items' },
            keepInventory: { chk: 'new-world-keep-inventory', btn: 'btn-new-world-keep-inventory' },
            dayCycle: { chk: 'new-world-day-cycle', btn: 'btn-new-world-day-cycle' },
            mobSpawning: { chk: 'new-world-mob-spawning', btn: 'btn-new-world-mob-spawning' },
            hungerDepletion: { chk: 'new-world-hunger-depletion', btn: 'btn-new-world-hunger-depletion' },
            allowCheats: { chk: 'new-world-allow-cheats', btn: 'btn-new-world-allow-cheats' },
            bonusChest: { chk: 'new-world-bonus-chest', btn: 'btn-new-world-bonus-chest' },
            naturalRegen: { chk: 'new-world-natural-regen', btn: 'btn-new-world-natural-regen' }
        };
        if (optKey === 'keepInventory' && selectedDiffChoice === 'hardcore') return;
        const entry = map[optKey];
        if (entry) {
            const checkbox = document.getElementById(entry.chk);
            if (checkbox) {
                checkbox.checked = !checkbox.checked;
                updateToggleBtnState(entry.btn, checkbox.checked);
            }
        }
        updateNewWorldAchievementWarning();
    }

    export function selectWorldSize(size) {
        selectedWorldSizeChoice = (size === 'big') ? 'big' : ((size === 'flat') ? 'flat' : 'small');
        if (typeof window !== 'undefined') {
            window.selectedWorldSizeChoice = selectedWorldSizeChoice;
        }
        document.querySelectorAll('#world-size-selector button').forEach(btn => {
            if (btn.dataset.size === selectedWorldSizeChoice) btn.classList.add('active');
            else btn.classList.remove('active');
        });
        updateCreateWorldPreview();
    }

    export function openWhatsNewOnce() {
        if (whatsNewShownThisLoad || !whatsNewStartupEnabled) return;
        const authModal = document.getElementById('auth-profile-modal');
        const isAuthOpen = authModal && !authModal.classList.contains('hidden') && authModal.style.display !== 'none';
        if (isAuthOpen || (!currentUserProfile && !authModalHasBeenDismissedThisSession)) {
            // Do not load or pop up the news UI while the login/signup screen is active or pending
            return;
        }
        whatsNewShownThisLoad = true;
        openWhatsNew();
    }

    export function updateWhatsNewStartupToggle() {
        const toggleButton = document.getElementById('whats-new-startup-toggle');
        if (!toggleButton) return;
        updateToggleBtnState(toggleButton, whatsNewStartupEnabled, 'Startup: ON', 'Startup: OFF');
        toggleButton.setAttribute('aria-label', `${whatsNewStartupEnabled ? 'Disable' : 'Enable'} What's New on startup`);
    }

    export function toggleWhatsNewStartup() {
        whatsNewStartupEnabled = !whatsNewStartupEnabled;
        localStorage.setItem('swc_whats_new_startup_enabled', whatsNewStartupEnabled ? 'true' : 'false');
        updateWhatsNewStartupToggle();
    }

    export function renderPatchNoteList(items) {
        return `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
    }

    export function renderWhatsNewHistory() {
        const entriesRoot = document.getElementById('whats-new-entries');
        if (!entriesRoot) return;

        entriesRoot.innerHTML = '';

        if (!Array.isArray(UPDATE_HISTORY_LOGS) || UPDATE_HISTORY_LOGS.length === 0) {
            if (typeof LATEST_PATCH_NOTES !== 'undefined' && LATEST_PATCH_NOTES) {
                const latestArticle = document.createElement('article');
                latestArticle.className = 'news-entry is-newest';
                latestArticle.innerHTML = `
                    <div class="news-entry-header">
                        <h3>${LATEST_PATCH_NOTES.title}</h3>
                        <span class="news-badge">NEW</span>
                    </div>
                    ${renderPatchNoteList(LATEST_PATCH_NOTES.items)}
                `;
                entriesRoot.appendChild(latestArticle);
            }
            return;
        }

        UPDATE_HISTORY_LOGS.forEach((log, idx) => {
            if (!log) return;
            const isLatest = idx === 0;
            if (isLatest) {
                const art = document.createElement('article');
                art.className = 'news-entry is-newest';
                art.innerHTML = `
                <div class="news-entry-header">
                        <h3 class="text-amber-400 font-bold text-2xl font-['VT323']">${log.title}</h3>
                        <span class="news-badge" style="background: #0891b2; color: #fff;">${log.version || '0.2.0'} (LATEST)</span>
                    </div>
                    ${renderPatchNoteList(log.items)}
                `;
                entriesRoot.appendChild(art);
            } else {
                const details = document.createElement('details');
                details.className = 'news-entry patch-history';
                details.open = (idx === 1);
                details.innerHTML = `
                    <summary style="cursor: pointer; font-size: 22px; font-weight: bold; color: #94a3b8; font-family: 'VT323', monospace; padding: 4px 0;">
                        ${log.title} (Click to expand)
                    </summary>
                    ${renderPatchNoteList(log.items)}
                `;
                entriesRoot.appendChild(details);
            }
        });
    }

    export function openWhatsNew(force = false) {
        if (!force) {
            const authModal = document.getElementById('auth-profile-modal');
            const isAuthOpen = authModal && !authModal.classList.contains('hidden') && authModal.style.display !== 'none';
            if (isAuthOpen || (!currentUserProfile && !authModalHasBeenDismissedThisSession)) {
                // Do not load or pop up the news UI while the login/signup screen is active or pending
                return;
            }
        }
        updateWhatsNewStartupToggle();
        renderWhatsNewHistory();
        const confetti = document.getElementById('whats-new-confetti');
        const confettiColors = ['#f6d64a', '#55c7e8', '#ef6b73', '#8bd17c', '#f2a65a'];
        if (confetti) {
            confetti.innerHTML = '';
            for (let index = 0; index < 36; index++) {
                const piece = document.createElement('span');
                piece.className = 'confetti-piece';
                piece.style.left = `${8 + Math.random() * 84}%`;
                piece.style.top = `${8 + Math.random() * 76}%`;
                piece.style.width = `${6 + Math.floor(Math.random() * 3) * 2}px`;
                piece.style.height = `${6 + Math.floor(Math.random() * 3) * 2}px`;
                piece.style.backgroundColor = confettiColors[index % confettiColors.length];
                piece.style.setProperty('--confetti-drift', `${Math.round((Math.random() - 0.5) * 44)}px`);
                piece.style.setProperty('--confetti-rotation', `${Math.round((Math.random() - 0.5) * 90)}deg`);
                piece.style.animationDelay = `${Math.random() * 0.35}s`;
                confetti.appendChild(piece);
            }
        }
        document.getElementById('whats-new-modal').classList.remove('hidden');
    }

    export function closeWhatsNew() {
        document.getElementById('whats-new-modal').classList.add('hidden');
    }

    export const whatsNewModalBackdrop = document.getElementById('whats-new-modal');
    if (whatsNewModalBackdrop) {
        whatsNewModalBackdrop.addEventListener('click', (e) => {
            if (e.target === whatsNewModalBackdrop) closeWhatsNew();
        });
    }

    export function showKickModal(reason) {
        const kickModal = document.getElementById('kick-modal');
        const kickMessage = document.getElementById('kick-message');
        if (!kickModal || !kickMessage) return;
        kickMessage.innerText = reason || 'You were kicked from the server.';
        kickModal.classList.remove('hidden');
    }

    export function dismissKickModal() {
        const kickModal = document.getElementById('kick-modal');
        if (kickModal) kickModal.classList.add('hidden');
        if (window.user && currentMpRoom) {
            mpUnsubscribers.forEach(u => u()); mpUnsubscribers = [];
        }
        isMultiplayer = false;
        remotePlayers = {};
        mpPeerIds = new Set(); lastWorldSyncTime = 0; lastWorldStateTimestamp = 0; mpPlayerSyncPending = false; mpWorldSyncPending = false; pendingDropRequest = null; isSleeping = false; sleepWakeVersion = 0; currentMpWorldName = null; currentMpRoom = null;
        STATE = 'MENU';
        if (typeof window !== 'undefined') window.STATE = 'MENU';
        if (typeof setEngineState === 'function') setEngineState('MENU');
        document.getElementById('pause-menu').classList.add('hidden');
        document.getElementById('death-menu').classList.add('hidden');
        document.getElementById('hud').style.display = 'none';
        document.getElementById('gameCanvas').classList.add('hidden');
        document.getElementById('shared-menu-bg').classList.remove('hidden');
        document.getElementById('main-menu').classList.remove('hidden');
        document.getElementById('multiplayer-modal').classList.add('hidden');
        openMultiplayerMenu();
    }

    // =========================================================================
    // WEBCRAFT USER PROFILE & AUTHENTICATION CONTROLLER
    // =========================================================================

    export function loadUserProfile() {
        try {
            const raw = localStorage.getItem('webcraft_user_profile');
            if (raw) {
                currentUserProfile = JSON.parse(raw);
                if (currentUserProfile && currentUserProfile.username) {
                    localStorage.setItem('swc_player_name', currentUserProfile.username);
                }
            }
        } catch (e) {
            console.warn("Could not load user profile from localStorage", e);
        }
    }

    export function checkProfileOnStartup() {
        loadUserProfile();
        const menuButtons = document.getElementById('main-menu-buttons');
        if (menuButtons) menuButtons.classList.remove('hidden');
        updateMainMenuProfileBadge();
        if (currentUserProfile && !currentUserProfile.isGuest) {
            startPresenceHeartbeat(currentUserProfile.normalizedTag || currentUserProfile.tag);
        }
        return false;
    }

    export function updateMainMenuProfileBadge() {
        loadUserProfile();
        const nameEl = document.getElementById('profile-player-name');
        const tagEl = document.getElementById('profile-account-tag');
        const beaconIcon = document.getElementById('profile-beacon-icon');
        const activeName = currentUserProfile?.username || localStorage.getItem('swc_player_name') || 'Player';
        const isOnlineAccount = !!(currentUserProfile && !currentUserProfile.isGuest);
        
        if (nameEl) nameEl.innerText = activeName;
        if (tagEl) {
            if (isOnlineAccount) {
                tagEl.innerText = currentUserProfile?.tag || 'Online';
                tagEl.className = 'profile-tag-pill';
            } else {
                tagEl.innerText = 'Guest';
                tagEl.className = 'profile-tag-pill guest';
            }
        }

        if (beaconIcon) {
            beaconIcon.innerHTML = isOnlineAccount
                ? `<rect x="0" y="0" width="8" height="8" fill="#064e3b"/><rect x="1" y="1" width="6" height="6" fill="#10b981"/><rect x="2" y="2" width="2" height="2" fill="#a7f3d0"/>`
                : `<rect x="0" y="0" width="8" height="8" fill="#78350f"/><rect x="1" y="1" width="6" height="6" fill="#f59e0b"/><rect x="2" y="2" width="2" height="2" fill="#fef3c7"/>`;
        }

        // Draw Player Head on badges and modals
        const canvases = [
            document.getElementById('profile-head-canvas'),
            document.getElementById('auth-preview-head-canvas'),
            document.getElementById('recommend-avatar-canvas'),
            document.getElementById('profile-details-head-canvas')
        ];

        const skinCanvas = (typeof window !== 'undefined' && window.skinCanvasObj) ? window.skinCanvasObj : skinCanvasObj;
        if (skinCanvas) {
            canvases.forEach(cv => {
                if (!cv) return;
                const ctx = cv.getContext('2d');
                ctx.clearRect(0, 0, cv.width, cv.height);
                ctx.imageSmoothingEnabled = false;
                if (typeof drawPlayerHead === 'function') {
                    drawPlayerHead(ctx, skinCanvas, 0, 0, cv.width);
                }
            });
        }
    }

    export function openAuthProfileModal(stage = 'credentials') {
        const modal = document.getElementById('auth-profile-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        loadUserProfile();

        const credStage = document.getElementById('auth-stage-credentials');
        const recStage = document.getElementById('auth-stage-recommend');
        const welcomeStage = document.getElementById('auth-stage-welcome-back');

        if (credStage) credStage.classList.add('hidden');
        if (recStage) recStage.classList.add('hidden');
        if (welcomeStage) welcomeStage.classList.add('hidden');

        if (stage === 'credentials') {
            if (credStage) credStage.classList.remove('hidden');
            switchAuthTab(currentAuthTab || 'signup');
        } else if (stage === 'welcome-back') {
            if (welcomeStage) welcomeStage.classList.remove('hidden');
            const welcomeName = document.getElementById('welcome-back-player-name');
            if (welcomeName) welcomeName.innerText = currentUserProfile?.username || 'Player';
        } else {
            if (recStage) recStage.classList.remove('hidden');
            const recName = document.getElementById('recommend-player-name');
            if (recName) recName.innerText = currentUserProfile?.username || 'Player';

            const isGuest = !currentUserProfile || currentUserProfile.isGuest;
            const recTitle = document.getElementById('recommend-main-title');
            const recSubtitle = document.getElementById('recommend-subtitle');
            const statusTitle = document.getElementById('recommend-status-title');
            const statusDesc = document.getElementById('recommend-status-desc');

            if (isGuest) {
                if (recTitle) recTitle.innerText = "Guest Session Active";
                if (recSubtitle) recSubtitle.innerHTML = `Playing <a href="https://github.com/raresh06/webcraft2d-game" target="_blank" rel="noopener noreferrer" class="game-github-link hover:underline" title="Visit Webcraft2D on GitHub">Webcraft</a> as <strong class="text-amber-300 font-bold">${currentUserProfile?.username || 'Guest'}</strong>`;
                if (statusTitle) {
                    statusTitle.innerText = "Guest Mode (No Rewards)";
                    statusTitle.className = "text-amber-400 font-['VT323'] text-2xl font-bold leading-tight";
                }
                if (statusDesc) {
                    statusDesc.innerHTML = `<span class="text-amber-300 font-bold">Achievements & Emerald rewards are locked.</span> Create or log in to a <a href="https://github.com/raresh06/webcraft2d-game" target="_blank" rel="noopener noreferrer" class="game-github-link underline font-bold" title="Visit Webcraft2D on GitHub">Webcraft</a> account anytime to unlock rewards and cloud saves!`;
                }
            } else {
                if (recTitle) recTitle.innerText = "Account Created!";
                if (recSubtitle) recSubtitle.innerHTML = `Welcome to the world of <a href="https://github.com/raresh06/webcraft2d-game" target="_blank" rel="noopener noreferrer" class="game-github-link text-amber-300 hover:underline font-bold" title="Visit Webcraft2D on GitHub">Webcraft</a>, <strong class="text-amber-300 font-bold">${currentUserProfile?.username || 'Player'}</strong>!`;
                if (statusTitle) {
                    statusTitle.innerHTML = `<a href="https://github.com/raresh06/webcraft2d-game" target="_blank" rel="noopener noreferrer" class="game-github-link hover:underline" title="Visit Webcraft2D on GitHub">Webcraft</a> Profile Active`;
                    statusTitle.className = "text-emerald-400 font-['VT323'] text-2xl font-bold leading-tight";
                }
                if (statusDesc) {
                    statusDesc.innerText = "Achievements & Emerald rewards are now enabled for this account!";
                }
            }
        }
        updateMainMenuProfileBadge();
    }

    export function closeAuthProfileModal() {
        const modal = document.getElementById('auth-profile-modal');
        if (modal) modal.classList.add('hidden');
        const confirmModal = document.getElementById('guest-confirm-modal');
        if (confirmModal) confirmModal.classList.add('hidden');
        const menuButtons = document.getElementById('main-menu-buttons');
        if (menuButtons) menuButtons.classList.remove('hidden');
        authModalHasBeenDismissedThisSession = true;
        compileSkinCanvas();
        if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
        updateMainMenuProfileBadge();

        // Pop up the What's New changelog modal now that the login/signup screen is closed
        if (!whatsNewShownThisLoad && whatsNewStartupEnabled) {
            setTimeout(() => {
                const skinEditor = document.getElementById('skin-editor-container');
                const isSkinEditorOpen = skinEditor && !skinEditor.classList.contains('hidden') && skinEditor.style.display !== 'none';
                const skinsModal = document.getElementById('skin-upload-modal') || document.getElementById('skin-owned-modal');
                const isSkinsOpen = skinsModal && !skinsModal.classList.contains('hidden') && skinsModal.style.display !== 'none';
                if (!isSkinEditorOpen && !isSkinsOpen && STATE === 'MENU') {
                    openWhatsNewOnce();
                }
            }, 180);
        }
    }

    export function promptGuestOnAuthClose() {
        const confirmModal = document.getElementById('guest-confirm-modal');
        if (confirmModal) {
            confirmModal.classList.remove('hidden');
        } else {
            handleAuthSkipToGuest(true);
        }
    }

    export function confirmContinueAsGuest() {
        const confirmModal = document.getElementById('guest-confirm-modal');
        if (confirmModal) confirmModal.classList.add('hidden');
        handleAuthSkipToGuest(true);
    }

    export function cancelGuestPrompt() {
        const confirmModal = document.getElementById('guest-confirm-modal');
        if (confirmModal) confirmModal.classList.add('hidden');
    }

    export function handleUnderConstruction(featureName = 'Multiplayer') {
        const iconSvg = `<svg viewBox="0 0 16 16" width="22" height="22" class="flex-shrink-0" style="image-rendering: pixelated; shape-rendering: crispEdges;">
            <rect x="7" y="11" width="2" height="5" fill="#78350f"/>
            <rect x="8" y="11" width="1" height="5" fill="#451a03"/>
            <rect x="1" y="1" width="14" height="1" fill="#78350f"/>
            <rect x="1" y="10" width="14" height="1" fill="#451a03"/>
            <rect x="1" y="2" width="1" height="8" fill="#78350f"/>
            <rect x="14" y="2" width="1" height="8" fill="#451a03"/>
            <rect x="2" y="2" width="12" height="8" fill="#f59e0b"/>
            <rect x="3" y="2" width="2" height="2" fill="#1e293b"/>
            <rect x="2" y="4" width="2" height="2" fill="#1e293b"/>
            <rect x="7" y="2" width="2" height="2" fill="#1e293b"/>
            <rect x="5" y="4" width="2" height="3" fill="#1e293b"/>
            <rect x="3" y="7" width="2" height="3" fill="#1e293b"/>
            <rect x="11" y="2" width="2" height="2" fill="#1e293b"/>
            <rect x="9" y="4" width="2" height="3" fill="#1e293b"/>
            <rect x="7" y="7" width="2" height="3" fill="#1e293b"/>
            <rect x="11" y="7" width="2" height="3" fill="#1e293b"/>
        </svg>`;
        showToast(`${featureName} is currently Under Construction!`, iconSvg);
    }

    export function switchAuthTab(tab) {
        currentAuthTab = tab;
        ['signup', 'login', 'guest'].forEach(t => {
            const btn = document.getElementById(`auth-tab-${t}`);
            if (btn) btn.classList.toggle('active', t === tab);
        });

        const grpUser = document.getElementById('auth-group-username');
        const grpTag = document.getElementById('auth-group-tag');
        const grpEmail = document.getElementById('auth-group-email');
        const grpPass = document.getElementById('auth-group-password');
        const submitBtn = document.getElementById('auth-submit-btn');
        const userInput = document.getElementById('auth-input-username');
        const tagInput = document.getElementById('auth-input-tag');
        const emailInput = document.getElementById('auth-input-email');
        const passInput = document.getElementById('auth-input-password');
        const feedback = document.getElementById('auth-feedback-msg');

        if (feedback) feedback.classList.add('hidden');

        const forgotRow = document.getElementById('auth-forgot-row');
        if (forgotRow) {
            forgotRow.classList.toggle('hidden', tab !== 'login');
        }

        if (tab === 'signup') {
            if (grpUser) grpUser.classList.remove('hidden');
            if (grpTag) grpTag.classList.remove('hidden');
            if (grpEmail) grpEmail.classList.remove('hidden');
            if (grpPass) grpPass.classList.remove('hidden');
            if (userInput) { userInput.required = true; userInput.placeholder = "e.g. SteveCraft"; }
            if (tagInput) { tagInput.required = true; tagInput.placeholder = "e.g. raresh06"; }
            if (emailInput) { emailInput.required = false; emailInput.placeholder = "player@example.com (optional)"; }
            if (passInput) passInput.required = true;
            if (submitBtn) submitBtn.innerText = "Create Profile & Sign Up";
        } else if (tab === 'login') {
            if (grpUser) grpUser.classList.add('hidden');
            if (grpTag) grpTag.classList.add('hidden');
            if (grpEmail) grpEmail.classList.remove('hidden');
            if (grpPass) grpPass.classList.remove('hidden');
            if (userInput) userInput.required = false;
            if (tagInput) tagInput.required = false;
            if (emailInput) { emailInput.required = true; emailInput.placeholder = "Email, @tag, or Character Name"; }
            if (passInput) passInput.required = true;
            if (submitBtn) submitBtn.innerText = "Log In to Webcraft";
        } else if (tab === 'guest') {
            if (grpUser) grpUser.classList.remove('hidden');
            if (grpTag) grpTag.classList.add('hidden');
            if (grpEmail) grpEmail.classList.add('hidden');
            if (grpPass) grpPass.classList.add('hidden');
            if (userInput) { userInput.required = false; userInput.placeholder = "Guest Name (optional)"; }
            if (tagInput) tagInput.required = false;
            if (emailInput) emailInput.required = false;
            if (passInput) passInput.required = false;
            if (submitBtn) submitBtn.innerText = "Continue as Guest";
        }
    }

    export function updateAuthAvatarPreview(name) {
        const previewName = document.getElementById('auth-preview-name-label');
        if (previewName) previewName.innerText = name && name.trim() ? name.trim() : 'Player';
    }

    export function toggleAuthPasswordVisibility() {
        const input = document.getElementById('auth-input-password');
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
    }

    export async function handleAuthSubmit(e) {
        if (e && e.preventDefault) e.preventDefault();
        const feedback = document.getElementById('auth-feedback-msg');
        const submitBtn = document.getElementById('auth-submit-btn');

        const showMsg = (msg, isErr = true) => {
            if (!feedback) return;
            feedback.innerText = msg;
            feedback.className = `auth-feedback mb-3 ${isErr ? 'error' : 'success'}`;
            feedback.classList.remove('hidden');
        };

        const userInput = document.getElementById('auth-input-username');
        const tagInput = document.getElementById('auth-input-tag');
        const emailInput = document.getElementById('auth-input-email');
        const passInput = document.getElementById('auth-input-password');

        const username = userInput ? userInput.value.trim() : '';
        const rawTag = tagInput ? tagInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const pass = passInput ? passInput.value : '';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = 'Connecting to Webcraft...';
        }

        try {
            if (currentAuthTab === 'signup') {
                if (!username || username.length < 2) throw new Error("Character name must be at least 2 characters.");
                if (!rawTag) throw new Error("Webcraft @tag is obligatory for creating an account.");
                const tagVal = validateWebcraftTag(rawTag);
                if (!tagVal.valid) throw new Error(tagVal.error);
                if (!pass || pass.length < 6) throw new Error("Password must be at least 6 characters.");

                const profile = await registerWebcraftAccount(username, rawTag, email, pass, playerSkinData);
                currentUserProfile = profile;
                showToast(`Profile created! Welcome, ${username} (${profile.tag})!`);
                openAuthProfileModal('recommend');
            } else if (currentAuthTab === 'login') {
                if (!email) throw new Error("Please enter your account email, @tag, or character name.");
                if (!pass) throw new Error("Please enter your password.");

                const profile = await loginWebcraftAccount(email, pass);
                currentUserProfile = profile;
                showToast(`Signed in as ${profile.username} (${profile.tag || 'Account'})!`);
                openAuthProfileModal('welcome-back');
            } else if (currentAuthTab === 'guest') {
                const profile = await loginAsGuest(username);
                currentUserProfile = profile;
                showToast(`Playing as ${profile.username}!`);
                openAuthProfileModal('recommend');
            }
        } catch (err) {
            console.error("Auth submit error:", err);
            let userMsg = err.message || "Authentication failed. Please check your details.";
            if (userMsg.includes('auth/email-already-in-use')) userMsg = "This email is already registered. Please Log In instead.";
            if (userMsg.includes('auth/invalid-credential') || userMsg.includes('auth/wrong-password') || userMsg.includes('auth/user-not-found')) userMsg = "Incorrect credentials or password. Please try again.";
            if (userMsg.includes('auth/weak-password')) userMsg = "Password should be at least 6 characters.";
            if (userMsg.includes('auth/invalid-email')) userMsg = "The email address is formatted incorrectly.";
            showMsg(userMsg, true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                if (currentAuthTab === 'signup') submitBtn.innerText = "Create Profile & Sign Up";
                else if (currentAuthTab === 'login') submitBtn.innerText = "Log In to Webcraft";
                else submitBtn.innerText = "Continue as Guest";
            }
        }
    }

    export async function handleAuthSkipToGuest(skipRecommend = false) {
        try {
            const profile = await loginAsGuest();
            currentUserProfile = profile;
            if (skipRecommend) {
                closeAuthProfileModal();
            } else {
                openAuthProfileModal('recommend');
            }
        } catch(e) {
            closeAuthProfileModal();
        }
    }

    export function handleAuthRecommend(action) {
        closeAuthProfileModal();
        if (action === 'maker') {
            openSkinMaker();
        } else if (action === 'shop') {
            openSkins();
            if (typeof switchSkinTab === 'function') switchSkinTab('shop');
        }
        // If action === 'play', closeAuthProfileModal() unhides #main-menu-buttons and loads menu normally!
    }

    // =========================================================================
    // ACCOUNT RECOVERY / FORGOT PASSWORD SYSTEM CONTROLLER
    // =========================================================================

    let recoveryCurrentIdentifier = '';
    let recoveryVerifiedCode = '';
    let recoveryExpiresAt = 0;
    let recoveryTimerInterval = null;
    let recoveryResendCooldown = 0;
    let recoveryResendInterval = null;
    let recoveryOtpInitialized = false;

    export function openAccountRecoveryModal(prefillIdentifier = '') {
        const modal = document.getElementById('account-recovery-modal');
        if (!modal) return;

        // Reset state
        recoveryCurrentIdentifier = (prefillIdentifier || '').trim();
        recoveryVerifiedCode = '';
        recoveryExpiresAt = 0;
        clearInterval(recoveryTimerInterval);
        clearInterval(recoveryResendInterval);

        // If prefill not specified, grab whatever is currently in the login email field
        if (!recoveryCurrentIdentifier) {
            const loginInput = document.getElementById('auth-input-email');
            if (loginInput && loginInput.value && loginInput.value.trim()) {
                recoveryCurrentIdentifier = loginInput.value.trim();
            }
        }

        const idInput = document.getElementById('recovery-input-identifier');
        if (idInput) {
            idInput.value = recoveryCurrentIdentifier;
        }

        // Clear OTP inputs
        clearOtpInputs();

        // Clear password fields
        const newPass = document.getElementById('recovery-new-password');
        const confirmPass = document.getElementById('recovery-confirm-password');
        if (newPass) newPass.value = '';
        if (confirmPass) confirmPass.value = '';

        const matchHint = document.getElementById('recovery-match-indicator');
        if (matchHint) {
            matchHint.innerText = '';
            matchHint.classList.add('hidden');
        }

        hideRecoveryFeedback();
        switchRecoveryStep(1);

        // Hide auth profile modal so it does not blur or obstruct the recovery modal
        const authModal = document.getElementById('auth-profile-modal');
        if (authModal) authModal.classList.add('hidden');

        modal.classList.remove('hidden');

        if (!recoveryOtpInitialized) {
            setupOtpInputListeners();
            setupRecoveryPasswordMatchListener();
            recoveryOtpInitialized = true;
        }

        setTimeout(() => {
            if (idInput) idInput.focus();
        }, 50);
    }

    export function closeAccountRecoveryModal(reopenAuth = true) {
        const modal = document.getElementById('account-recovery-modal');
        if (modal) modal.classList.add('hidden');
        clearInterval(recoveryTimerInterval);
        clearInterval(recoveryResendInterval);
        hideRecoveryFeedback();

        if (reopenAuth) {
            const authModal = document.getElementById('auth-profile-modal');
            if (authModal) {
                authModal.classList.remove('hidden');
                switchAuthTab('login');
            }
        }
    }

    export function switchRecoveryStep(stepNum) {
        [1, 2, 3].forEach(s => {
            const stepEl = document.getElementById(`recovery-step-${s}`);
            const badgeEl = document.getElementById(`recovery-tracker-step-${s}`);
            if (stepEl) {
                if (s === stepNum) stepEl.classList.remove('hidden');
                else stepEl.classList.add('hidden');
            }
            if (badgeEl) {
                badgeEl.classList.remove('active', 'completed');
                if (s < stepNum) {
                    badgeEl.classList.add('completed');
                } else if (s === stepNum) {
                    badgeEl.classList.add('active');
                }
            }
        });

        hideRecoveryFeedback();

        if (stepNum === 1) {
            const idInput = document.getElementById('recovery-input-identifier');
            if (idInput) setTimeout(() => idInput.focus(), 50);
        } else if (stepNum === 2) {
            const firstDigit = document.querySelector('.recovery-otp-digit[data-index="0"]');
            if (firstDigit) setTimeout(() => firstDigit.focus(), 50);
        } else if (stepNum === 3) {
            const newPass = document.getElementById('recovery-new-password');
            if (newPass) setTimeout(() => newPass.focus(), 50);
        }
    }

    function showRecoveryFeedback(msg, isErr = true) {
        const fb = document.getElementById('recovery-feedback-msg');
        if (!fb) return;
        fb.innerText = msg;
        fb.className = `auth-feedback mb-3 ${isErr ? 'error' : 'success'}`;
        fb.classList.remove('hidden');
    }

    function hideRecoveryFeedback() {
        const fb = document.getElementById('recovery-feedback-msg');
        if (fb) fb.classList.add('hidden');
    }

    function clearOtpInputs() {
        const digits = document.querySelectorAll('.recovery-otp-digit');
        digits.forEach(d => {
            d.value = '';
            d.classList.remove('filled');
        });
    }

    function getOtpCodeFromInputs() {
        let code = '';
        for (let i = 0; i < 6; i++) {
            const digitEl = document.querySelector(`.recovery-otp-digit[data-index="${i}"]`);
            if (digitEl && digitEl.value) {
                code += digitEl.value.trim();
            }
        }
        return code;
    }

    function startRecoveryCountdown(expiresAt) {
        recoveryExpiresAt = expiresAt;
        clearInterval(recoveryTimerInterval);
        const timerDisplay = document.getElementById('recovery-timer-display');

        const updateTimer = () => {
            const remainingMs = Math.max(0, recoveryExpiresAt - Date.now());
            const totalSec = Math.floor(remainingMs / 1000);
            const minutes = Math.floor(totalSec / 60);
            const seconds = totalSec % 60;
            const formatted = `Expires in ${minutes}:${seconds.toString().padStart(2, '0')}`;

            if (timerDisplay) {
                timerDisplay.innerText = formatted;
                if (totalSec <= 60) {
                    timerDisplay.style.color = '#f87171';
                } else {
                    timerDisplay.style.color = '#94a3b8';
                }
            }

            if (totalSec <= 0) {
                clearInterval(recoveryTimerInterval);
                if (timerDisplay) timerDisplay.innerText = "Code Expired";
                showRecoveryFeedback("The verification code has expired. Please click 'Resend Code'.", true);
            }
        };

        updateTimer();
        recoveryTimerInterval = setInterval(updateTimer, 1000);
    }

    function startResendCooldown(seconds = 60) {
        recoveryResendCooldown = seconds;
        clearInterval(recoveryResendInterval);
        const resendBtn = document.getElementById('recovery-resend-btn');
        if (!resendBtn) return;

        resendBtn.disabled = true;
        resendBtn.innerText = `Resend Code (${recoveryResendCooldown}s)`;

        recoveryResendInterval = setInterval(() => {
            recoveryResendCooldown--;
            if (recoveryResendCooldown <= 0) {
                clearInterval(recoveryResendInterval);
                resendBtn.disabled = false;
                resendBtn.innerText = "Resend Code";
            } else {
                resendBtn.innerText = `Resend Code (${recoveryResendCooldown}s)`;
            }
        }, 1000);
    }

    export function setupOtpInputListeners() {
        const container = document.getElementById('recovery-otp-boxes');
        if (!container) return;

        const digits = container.querySelectorAll('.recovery-otp-digit');
        digits.forEach((digit, idx) => {
            digit.addEventListener('input', () => {
                const val = digit.value.replace(/[^0-9]/g, '');
                digit.value = val ? val[val.length - 1] : '';

                if (digit.value) {
                    digit.classList.add('filled');
                    if (idx < 5) {
                        const nextDigit = digits[idx + 1];
                        if (nextDigit) nextDigit.focus();
                    } else {
                        const fullCode = getOtpCodeFromInputs();
                        if (fullCode.length === 6) {
                            handleRecoveryStep2Submit();
                        }
                    }
                } else {
                    digit.classList.remove('filled');
                }
            });

            digit.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !digit.value && idx > 0) {
                    const prevDigit = digits[idx - 1];
                    if (prevDigit) {
                        prevDigit.focus();
                        prevDigit.value = '';
                        prevDigit.classList.remove('filled');
                    }
                } else if (e.key === 'ArrowLeft' && idx > 0) {
                    digits[idx - 1].focus();
                } else if (e.key === 'ArrowRight' && idx < 5) {
                    digits[idx + 1].focus();
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    handleRecoveryStep2Submit();
                }
            });

            digit.addEventListener('paste', (e) => {
                e.preventDefault();
                const pasteData = (e.clipboardData || window.clipboardData)?.getData('text') || '';
                const cleanDigits = pasteData.replace(/[^0-9]/g, '').slice(0, 6);
                if (cleanDigits) {
                    cleanDigits.split('').forEach((char, charIdx) => {
                        if (charIdx < 6 && digits[charIdx]) {
                            digits[charIdx].value = char;
                            digits[charIdx].classList.add('filled');
                        }
                    });
                    const targetIdx = Math.min(5, cleanDigits.length);
                    if (digits[targetIdx]) digits[targetIdx].focus();
                    if (cleanDigits.length === 6) {
                        handleRecoveryStep2Submit();
                    }
                }
            });
        });
    }

    function setupRecoveryPasswordMatchListener() {
        const newPass = document.getElementById('recovery-new-password');
        const confirmPass = document.getElementById('recovery-confirm-password');
        const matchHint = document.getElementById('recovery-match-indicator');

        const checkMatch = () => {
            if (!matchHint || !newPass || !confirmPass) return;
            const p1 = newPass.value;
            const p2 = confirmPass.value;

            if (!p2) {
                matchHint.classList.add('hidden');
                return;
            }

            matchHint.classList.remove('hidden');
            if (p1 === p2) {
                matchHint.innerText = "✓ Passwords match";
                matchHint.className = "font-['VT323'] text-lg mb-3 text-emerald-400";
            } else {
                matchHint.innerText = "✕ Passwords do not match";
                matchHint.className = "font-['VT323'] text-lg mb-3 text-red-400";
            }
        };

        if (newPass) newPass.addEventListener('input', checkMatch);
        if (confirmPass) {
            confirmPass.addEventListener('input', checkMatch);
            confirmPass.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleRecoveryStep3Submit();
                }
            });
        }
    }

    export function toggleRecoveryPasswordVisibility(inputId, iconId) {
        const input = document.getElementById(inputId);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
    }

    export async function handleRecoveryStep1Submit() {
        const idInput = document.getElementById('recovery-input-identifier');
        const submitBtn = document.getElementById('recovery-btn-step1');
        const identifier = idInput ? idInput.value.trim() : '';

        if (!identifier) {
            showRecoveryFeedback("Please enter your account email, @tag, or character name.", true);
            if (idInput) idInput.focus();
            return;
        }

        hideRecoveryFeedback();
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = "Searching Account...";
        }

        try {
            const reqFn = (typeof requestAccountRecoveryCode === 'function') 
                ? requestAccountRecoveryCode 
                : window.requestAccountRecoveryCode;
            
            if (!reqFn) {
                throw new Error("Account recovery system unavailable. Please check your connection.");
            }

            const result = await reqFn(identifier);
            recoveryCurrentIdentifier = identifier;

            // Update Step 2 masked email label
            const emailLabel = document.getElementById('recovery-target-email');
            if (emailLabel) emailLabel.innerText = result.emailMasked || identifier;

            // Start countdown and cooldown
            startRecoveryCountdown(result.expiresAt || (Date.now() + 15 * 60 * 1000));
            startResendCooldown(result.cooldownSeconds || 60);

            // Switch to Step 2
            switchRecoveryStep(2);
            clearOtpInputs();

        } catch (err) {
            let errorMsg = err.message || "Failed to find account.";
            if (errorMsg.includes("does not have a linked email")) {
                errorMsg = "This account does not have a linked recovery email. Please contact an administrator or sign in with your password.";
            }
            showRecoveryFeedback(errorMsg, true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = "Send Verification Code";
            }
        }
    }

    export async function handleRecoveryStep2Submit() {
        const code = getOtpCodeFromInputs();
        const submitBtn = document.getElementById('recovery-btn-step2');

        if (!code || code.length !== 6) {
            showRecoveryFeedback("Please enter the complete 6-digit verification code.", true);
            return;
        }

        hideRecoveryFeedback();
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = "Verifying Code...";
        }

        try {
            const verifyFn = (typeof verifyAccountRecoveryCode === 'function') 
                ? verifyAccountRecoveryCode 
                : window.verifyAccountRecoveryCode;

            if (!verifyFn) {
                throw new Error("Verification service unavailable. Please check your connection.");
            }

            const result = await verifyFn(recoveryCurrentIdentifier, code);
            recoveryVerifiedCode = code;

            // Update Step 3 account badge
            const accLabel = document.getElementById('recovery-target-account');
            if (accLabel) accLabel.innerText = `@${result.tag || 'player'}`;

            // Switch to Step 3
            switchRecoveryStep(3);

        } catch (err) {
            showRecoveryFeedback(err.message || "Verification failed. Please check the code.", true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = "Verify Code";
            }
        }
    }

    export async function handleRecoveryResendCode() {
        if (!recoveryCurrentIdentifier) {
            switchRecoveryStep(1);
            return;
        }

        const resendBtn = document.getElementById('recovery-resend-btn');
        if (resendBtn) resendBtn.disabled = true;

        try {
            const reqFn = (typeof requestAccountRecoveryCode === 'function') 
                ? requestAccountRecoveryCode 
                : window.requestAccountRecoveryCode;

            const result = await reqFn(recoveryCurrentIdentifier);
            startRecoveryCountdown(result.expiresAt || (Date.now() + 15 * 60 * 1000));
            startResendCooldown(result.cooldownSeconds || 60);
            clearOtpInputs();
            showRecoveryFeedback(`A new code was sent to ${result.emailMasked}!`, false);
            const firstDigit = document.querySelector('.recovery-otp-digit[data-index="0"]');
            if (firstDigit) firstDigit.focus();
        } catch (err) {
            showRecoveryFeedback(err.message || "Failed to resend verification code.", true);
            if (resendBtn) resendBtn.disabled = false;
        }
    }

    export async function handleRecoveryStep3Submit() {
        const newPassEl = document.getElementById('recovery-new-password');
        const confirmPassEl = document.getElementById('recovery-confirm-password');
        const submitBtn = document.getElementById('recovery-btn-step3');

        const newPass = newPassEl ? newPassEl.value : '';
        const confirmPass = confirmPassEl ? confirmPassEl.value : '';

        if (!newPass || newPass.length < 6) {
            showRecoveryFeedback("Password must be at least 6 characters long.", true);
            if (newPassEl) newPassEl.focus();
            return;
        }

        if (newPass !== confirmPass) {
            showRecoveryFeedback("Passwords do not match. Please re-type your new password.", true);
            if (confirmPassEl) confirmPassEl.focus();
            return;
        }

        hideRecoveryFeedback();
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = "Saving New Password...";
        }

        try {
            const resetFn = (typeof resetAccountPasswordWithCode === 'function') 
                ? resetAccountPasswordWithCode 
                : window.resetAccountPasswordWithCode;

            if (!resetFn) {
                throw new Error("Password reset service unavailable.");
            }

            const updatedAccount = await resetFn(recoveryCurrentIdentifier, recoveryVerifiedCode, newPass);

            // Successfully reset password and logged in!
            currentUserProfile = updatedAccount;
            closeAccountRecoveryModal(false);
            closeAuthProfileModal();

            if (typeof showToast === 'function') {
                showToast(`Password updated successfully! Welcome back, ${updatedAccount.username}!`, null, 5000);
            }

            updateMainMenuProfileBadge();
            compileSkinCanvas();
            if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);

        } catch (err) {
            showRecoveryFeedback(err.message || "Failed to reset password. Please try again.", true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = "Set New Password & Log In";
            }
        }
    }

    // =========================================================================
    // PROFILE DETAILS & FRIENDS SYSTEM CONTROLLER
    // =========================================================================

    export function openProfileDetailsModal() {
        loadUserProfile();
        const modal = document.getElementById('profile-details-modal');
        if (!modal) return;

        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        const nameEl = document.getElementById('profile-details-name');
        const badgeEl = document.getElementById('profile-details-type-badge');
        const tagEl = document.getElementById('profile-details-tag');
        const tagRow = document.getElementById('profile-details-tag-row');
        const emailEl = document.getElementById('profile-details-email');
        const createdEl = document.getElementById('profile-details-created');
        const emeraldsEl = document.getElementById('profile-details-emeralds');
        const skinStatusEl = document.getElementById('profile-details-skin-status');
        const achEl = document.getElementById('profile-details-achievements');
        const wifiStatusEl = document.getElementById('profile-wifi-status');
        const wifiPingEl = document.getElementById('profile-wifi-ping');
        const wifiIcon = document.getElementById('profile-wifi-icon');
        const authActionLabel = document.getElementById('profile-auth-action-label');
        const myTagDisplay = document.getElementById('friends-my-tag-display');
        const friendsTabWarning = document.getElementById('profile-tab-friends-warning');

        const activeName = currentUserProfile?.username || localStorage.getItem('swc_player_name') || 'Player';
        if (nameEl) nameEl.innerText = activeName;
        
        if (badgeEl) {
            badgeEl.innerText = isGuest ? 'GUEST' : 'ONLINE';
            badgeEl.className = isGuest ? 'profile-tag-pill guest text-xs' : 'profile-tag-pill text-xs';
        }

        // Webcraft Tag display
        if (isGuest) {
            if (tagRow) tagRow.classList.add('hidden');
            if (emailEl) emailEl.innerText = 'Guest Session (No Cloud Sync)';
        } else {
            if (tagRow) tagRow.classList.remove('hidden');
            const displayTag = currentUserProfile?.tag || (currentUserProfile?.normalizedTag ? `@${currentUserProfile.normalizedTag}` : '@player');
            if (tagEl) tagEl.innerText = displayTag;
            if (myTagDisplay) myTagDisplay.innerText = displayTag;
            if (emailEl) emailEl.innerText = currentUserProfile?.email || 'Cloud Webcraft Account';
        }

        if (isGuest) {
            if (friendsTabWarning) friendsTabWarning.classList.remove('hidden');
        } else {
            if (friendsTabWarning) friendsTabWarning.classList.add('hidden');
        }

        if (createdEl) {
            if (currentUserProfile?.createdAt) {
                const d = new Date(currentUserProfile.createdAt);
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                createdEl.innerText = `Crafter since: ${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
                createdEl.innerText = `${months[d.getMonth()]} ${d.getFullYear()}`;
            } else {
                createdEl.innerText = isGuest ? 'Session Started: Today' : `Crafter since: Beta v${DISPLAY_VERSION}`;
                createdEl.innerText = isGuest ? 'Today' : `Beta v${DISPLAY_VERSION}`;
            }
        }

        const tectoniteValEl = document.getElementById('profile-details-tectonite-val');
        if (tectoniteValEl) {
            tectoniteValEl.innerText = (typeof getPlayerTectoniteGems === 'function' ? getPlayerTectoniteGems() : 0).toLocaleString();
        }

        // Emeralds
        if (emeraldsEl) {
            emeraldsEl.innerText = (typeof getPlayerEmeralds === 'function') ? getPlayerEmeralds().toString() : '0';
        }

        // Achievements
        if (achEl) {
            if (isGuest) {
                achEl.innerText = 'Locked (Guest)';
                achEl.className = 'text-amber-400 font-bold text-xl font-[\'VT323\'] leading-none';
            } else {
                const spStorage = (typeof getAchievementsStorage === 'function') ? getAchievementsStorage('sp') : {};
                const unlockedCount = Object.keys(spStorage).length;
                achEl.innerText = `${unlockedCount} / ${ACHIEVEMENTS.length}`;
                achEl.className = 'text-amber-300 font-bold text-2xl font-[\'VT323\'] leading-none';
            }
        }

        // Skin Status & Name
        if (skinStatusEl) {
            const savedSkins = (typeof getSavedSkins === 'function') ? getSavedSkins() : [];
            const activeId = localStorage.getItem('swc_active_skin_v1') || currentUserProfile?.activeSkinId;
            const currentSkin = savedSkins.find(s => s.id === activeId);
            skinStatusEl.innerText = currentSkin ? currentSkin.name : (activeId === 'custom' ? 'Custom Skin' : 'Steve (Default)');
        }

        // Profile Customization Visuals (Banner, Frame, Crown, Title Badge, Name Color, Bio)
        // Profile Customization Visuals (Theme, Banner, Frame, Crown, Status, Title Badge, Name Color, Bio)
        const cust = getPlayerCustomization();
        const themeItem = getCosmeticItem(cust.cardTheme) || getCosmeticItem('theme_slate');
        const bannerItem = getCosmeticItem(cust.bannerPattern) || getCosmeticItem('banner_slate');
        const frameItem = getCosmeticItem(cust.avatarFrame) || getCosmeticItem('frame_classic');
        const titleItem = getCosmeticItem(cust.titlePlate) || getCosmeticItem('title_novice');

        // 1. Card Theme
        const cardEl = document.getElementById('profile-identity-card');
        if (cardEl) {
            cardEl.className = `discord-card-preview ${themeItem.themeClass} w-full relative mb-2.5 shadow-2xl select-none`;
        }

        // 2. Banner
        const bannerEl = document.getElementById('profile-overview-banner');
        if (bannerEl) {
            bannerEl.className = `w-full h-16 -mt-3 -mx-3 mb-2.5 ${bannerItem.bannerClass} relative overflow-hidden border-b-2 border-[#333e49]`;
            bannerEl.className = `discord-card-banner ${bannerItem.bannerClass} w-full relative`;
            bannerEl.style.backgroundColor = cust.bannerColor || bannerItem.color || '#181e24';
        }

        // 3. Avatar Frame & Crown & Status Dot
        const avatarFrameEl = document.getElementById('profile-overview-avatar-frame');
        if (avatarFrameEl) {
            avatarFrameEl.className = `profile-avatar-frame !w-20 !h-20 flex-shrink-0 ${frameItem.frameClass} bg-[#1e2732] p-1 relative`;
            avatarFrameEl.className = `avatar-frame-wrapper ${frameItem.frameClass} relative`;
        }

        const crownEl = document.getElementById('profile-details-crown-icon');
        if (crownEl) {
            crownEl.classList.toggle('hidden', frameItem.id !== 'frame_crown');
        }

        const statusDot = document.getElementById('profile-details-status-dot');
        if (statusDot) {
            statusDot.className = isGuest ? 'discord-avatar-status offline' : 'discord-avatar-status online';
            statusDot.title = isGuest ? 'Guest Session' : 'Online in Webcraft';
        }

        // 4. Draw Crisp Player Head on 60x60 Canvas
        const headCanvas = document.getElementById('profile-details-head-canvas');
        if (headCanvas && typeof drawPlayerHead === 'function') {
            const ctx = headCanvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, 60, 60);

            const skinCanvas = (typeof window !== 'undefined' && window.skinCanvasObj) ? window.skinCanvasObj : skinCanvasObj;
            if (skinCanvas) {
                drawPlayerHead(ctx, skinCanvas, 0, 0, 60);
            } else {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = 16;
                tempCanvas.height = 32;
                const tCtx = tempCanvas.getContext('2d');
                const imgData = tCtx.createImageData(16, 32);
                const activeSkin = (typeof getSkinSaveData === 'function' ? getSkinSaveData() : null) || (typeof playerSkinData !== 'undefined' ? playerSkinData : null);
                if (activeSkin) {
                    for (let i = 0; i < 16 * 32; i++) {
                        const c = activeSkin[i] || '#00000000';
                        const rgb = hexToRgb(c);
                        imgData.data[i * 4] = rgb.r;
                        imgData.data[i * 4 + 1] = rgb.g;
                        imgData.data[i * 4 + 2] = rgb.b;
                        imgData.data[i * 4 + 3] = (c === '#00000000' || !c) ? 0 : 255;
                    }
                    tCtx.putImageData(imgData, 0, 0);
                    drawPlayerHead(ctx, tempCanvas, 0, 0, 60);
                }
            }
        }

        // 5. Title Plate
        const titleBadgeEl = document.getElementById('profile-details-title-badge');
        if (titleBadgeEl) {
            if (titleItem.id !== 'title_novice') {
                titleBadgeEl.classList.remove('hidden');
                titleBadgeEl.className = 'profile-title-badge';
                titleBadgeEl.innerText = titleItem.prefixTag || titleItem.name;
                titleBadgeEl.style.borderColor = titleItem.nameColor;
                titleBadgeEl.style.color = titleItem.nameColor;
            } else {
                titleBadgeEl.classList.add('hidden');
            }
        }

        // 6. Name Color
        if (nameEl) {
            nameEl.style.color = cust.nameColor || titleItem.nameColor || '#ffffff';
        }

        // 7. Bio
        const bioDisplayEl = document.getElementById('profile-details-bio-display');
        if (bioDisplayEl) {
            if (cust.bio && cust.bio.trim()) {
                bioDisplayEl.classList.remove('hidden');
                bioDisplayEl.innerText = `"${cust.bio.trim()}"`;
            } else {
                bioDisplayEl.classList.add('hidden');
            }
            bioDisplayEl.innerText = (cust.bio && cust.bio.trim()) ? cust.bio.trim() : 'Mining across dimensions.';
        }

        // Upgrade or Sign out action button
        if (authActionLabel) {
            authActionLabel.innerText = isGuest ? 'Log In / Sign Up' : 'Sign Out';
        }

        // Default to Overview tab
        switchProfileTab('overview');

        updateMainMenuProfileBadge();
        updateConnectionTelemetryUI();

        // Start live real-time connection telemetry polling loop
        if (profilePingTimer) clearInterval(profilePingTimer);
        profilePingTimer = setInterval(() => {
            const modalEl = document.getElementById('profile-details-modal');
            if (!modalEl || modalEl.classList.contains('hidden')) {
                clearInterval(profilePingTimer);
                profilePingTimer = null;
                return;
            }
            updateConnectionTelemetryUI();
        }, 2000);

        modal.classList.remove('hidden');
    }

    export function switchProfileTab(tab = 'overview') {
        const tabOverviewBtn = document.getElementById('profile-tab-overview');
        const tabFriendsBtn = document.getElementById('profile-tab-friends');
        const viewOverview = document.getElementById('profile-view-overview');
        const viewFriends = document.getElementById('profile-view-friends');

        if (tab === 'overview') {
            if (tabOverviewBtn) tabOverviewBtn.classList.add('active');
            if (tabFriendsBtn) tabFriendsBtn.classList.remove('active');
            if (viewOverview) viewOverview.classList.remove('hidden');
            if (viewFriends) viewFriends.classList.add('hidden');
        } else if (tab === 'friends') {
            if (tabOverviewBtn) tabOverviewBtn.classList.remove('active');
            if (tabFriendsBtn) tabFriendsBtn.classList.add('active');
            if (viewOverview) viewOverview.classList.add('hidden');
            if (viewFriends) viewFriends.classList.remove('hidden');

            const isGuest = !currentUserProfile || currentUserProfile.isGuest;
            const guestBanner = document.getElementById('friends-guest-banner');
            const accountContent = document.getElementById('friends-account-content');
            const friendsTabWarning = document.getElementById('profile-tab-friends-warning');

            if (isGuest) {
                if (friendsTabWarning) friendsTabWarning.classList.remove('hidden');
                if (guestBanner) guestBanner.classList.remove('hidden');
                if (accountContent) accountContent.classList.add('hidden');
            } else {
                if (friendsTabWarning) friendsTabWarning.classList.add('hidden');
                if (guestBanner) guestBanner.classList.add('hidden');
                if (accountContent) accountContent.classList.remove('hidden');
                const myTagEl = document.getElementById('friends-my-tag-display');
                if (myTagEl) myTagEl.innerText = currentUserProfile.tag || `@${currentUserProfile.username}`;
                renderFriendsList();
            }
        }
    }

    function safeEscapeHtml(str) {
        if (!str) return '';
        return str.toString()
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    let friendsProfileUnsubscribe = null;

    export function renderFriendsListRows(friendProfiles) {
        const container = document.getElementById('friends-list-container');
        if (!container) return;
        container.innerHTML = '';

        if (!friendProfiles || friendProfiles.length === 0) {
            container.innerHTML = `
                <div class="text-gray-400 font-['VT323'] text-xl py-6 text-center">
                    No friends added yet.<br>
                    <span class="text-amber-400 text-base">Enter a player's Webcraft @tag above to send a request!</span>
                </div>
            `;
            return;
        }

        friendProfiles.forEach(friend => {
            const row = document.createElement('div');
            row.className = 'friend-card-row';
            row.title = `Click to view ${friend.tag}'s profile`;
            row.onclick = () => openFriendProfileModal(friend);

            const cust = friend.profileCustomization || getDefaultCustomization();
            const frameItem = getCosmeticItem(cust.avatarFrame) || getCosmeticItem('frame_classic');
            const titleItem = getCosmeticItem(cust.titlePlate) || getCosmeticItem('title_novice');
            const bannerItem = getCosmeticItem(cust.bannerPattern) || getCosmeticItem('banner_slate');
            const bannerAccentColor = cust.bannerColor || bannerItem.accentColor || '#4a5968';
            const nameColor = cust.nameColor || titleItem.nameColor || '#ffffff';

            // Left accent bar matching friend's custom banner
            const accentBar = document.createElement('div');
            accentBar.className = 'friend-accent-bar';
            accentBar.style.backgroundColor = bannerAccentColor;
            row.appendChild(accentBar);

            const leftDiv = document.createElement('div');
            leftDiv.className = 'flex items-center gap-2.5 min-w-0 flex-1 pl-1.5';

            // Avatar frame container
            const frameWrapper = document.createElement('div');
            frameWrapper.className = `avatar-frame-wrapper ${frameItem.frameClass} relative`;
            if (frameItem.id === 'frame_crown') {
                const crownEl = document.createElement('div');
                crownEl.className = 'avatar-crown-element';
                crownEl.innerHTML = `<svg class="pixel-crown-svg" width="24" height="18" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated; shape-rendering: crispEdges;"><rect x="1" y="10" width="14" height="2" fill="#080a0c"/><rect x="2" y="9" width="12" height="2" fill="#d97706"/><rect x="2" y="7" width="12" height="2" fill="#f59e0b"/><rect x="2" y="5" width="12" height="2" fill="#fbbf24"/><rect x="2" y="2" width="2" height="3" fill="#fbbf24"/><rect x="7" y="0" width="2" height="5" fill="#fbbf24"/><rect x="12" y="2" width="2" height="3" fill="#fbbf24"/><rect x="2" y="2" width="1" height="1" fill="#fef08a"/><rect x="7" y="0" width="1" height="1" fill="#fef08a"/><rect x="12" y="2" width="1" height="1" fill="#fef08a"/><rect x="4" y="7" width="2" height="2" fill="#ef4444"/><rect x="7" y="4" width="2" height="2" fill="#3b82f6"/><rect x="10" y="7" width="2" height="2" fill="#ef4444"/></svg>`;
                frameWrapper.appendChild(crownEl);
            }

            const canvas = document.createElement('canvas');
            canvas.className = 'friend-head-preview';
            canvas.width = 36;
            canvas.height = 36;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;

            if (friend.skinData && typeof drawPlayerHead === 'function') {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = 16;
                tempCanvas.height = 32;
                const tCtx = tempCanvas.getContext('2d');
                const imgData = tCtx.createImageData(16, 32);
                for (let i = 0; i < 16 * 32; i++) {
                    const c = friend.skinData[i] || '#00000000';
                    const rgb = hexToRgb(c);
                    imgData.data[i * 4] = rgb.r;
                    imgData.data[i * 4 + 1] = rgb.g;
                    imgData.data[i * 4 + 2] = rgb.b;
                    imgData.data[i * 4 + 3] = c === '#00000000' || !c ? 0 : 255;
                }
                tCtx.putImageData(imgData, 0, 0);
                drawPlayerHead(ctx, tempCanvas, 0, 0, 36);
            } else {
                // Default Steve head
                ctx.fillStyle = '#b4845c';
                ctx.fillRect(0, 0, 36, 36);
                ctx.fillStyle = '#4a3320';
                ctx.fillRect(0, 0, 36, 10);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(6, 14, 8, 5);
                ctx.fillRect(22, 14, 8, 5);
                ctx.fillStyle = '#2b3b82';
                ctx.fillRect(10, 14, 4, 5);
                ctx.fillRect(22, 14, 4, 5);
                ctx.fillStyle = '#6d4632';
                ctx.fillRect(12, 24, 12, 4);
            }

            frameWrapper.appendChild(canvas);

            const infoDiv = document.createElement('div');
            infoDiv.className = 'min-w-0 text-left';
            infoDiv.innerHTML = `
                <div class="flex items-center gap-1.5 leading-tight truncate">
                    ${titleItem.id !== 'title_novice' ? `<span class="profile-title-badge !text-xs !py-0 !px-1" style="border-color:${titleItem.nameColor}; color:${titleItem.nameColor};">${safeEscapeHtml(titleItem.prefixTag || titleItem.name)}</span>` : ''}
                    <span class="font-['VT323'] text-xl font-bold truncate" style="color: ${nameColor};">${safeEscapeHtml(friend.username)}</span>
                </div>
                <div class="flex items-center gap-1.5 leading-none mt-0.5">
                    <span class="text-amber-400 font-['VT323'] text-base font-bold">${safeEscapeHtml(friend.tag)}</span>
                    <span class="text-gray-500 font-['VT323'] text-sm">•</span>
                    <span class="flex items-center text-xs font-['VT323'] ${friend.isOnline ? 'text-emerald-400' : 'text-gray-400'}">
                        <span class="friend-status-dot ${friend.isOnline ? 'online' : 'offline'}"></span>
                        ${friend.isOnline ? 'Online' : 'Offline'}
                    </span>
                </div>
            `;

            leftDiv.appendChild(frameWrapper);
            leftDiv.appendChild(infoDiv);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'friend-btn-remove';
            removeBtn.title = `Remove ${friend.tag} from friends`;
            removeBtn.innerText = 'Remove';
            removeBtn.onclick = (e) => {
                e.stopPropagation();
                handleRemoveFriend(friend.tag);
            };

            row.appendChild(leftDiv);
            row.appendChild(removeBtn);
            container.appendChild(row);
        });
    }

    export async function renderFriendsList() {
        const container = document.getElementById('friends-list-container');
        const counter = document.getElementById('friends-list-counter');
        if (!container) return;

        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            container.innerHTML = `<div class="text-amber-300 font-['VT323'] text-lg py-3 text-center">Guest mode active. Log in to access friends.</div>`;
            return;
        }

        const friends = Array.isArray(currentUserProfile.friends) ? currentUserProfile.friends : [];
        if (counter) counter.innerText = `${friends.length} Friend${friends.length === 1 ? '' : 's'}`;
        // 1. Check and render incoming friend requests
        const requestsSection = document.getElementById('friend-requests-section');
        const requestsCounter = document.getElementById('friend-requests-counter');
        const requestsContainer = document.getElementById('friend-requests-container');

        if (requestsSection && requestsContainer) {
            try {
                const incoming = await fetchIncomingFriendRequests();
                if (incoming && incoming.length > 0) {
                    requestsSection.classList.remove('hidden');
                    if (requestsCounter) {
                        requestsCounter.innerText = `${incoming.length} Request${incoming.length === 1 ? '' : 's'}`;
                    }
                    requestsContainer.innerHTML = '';
                    incoming.forEach(req => {
                        const row = document.createElement('div');
                        row.className = 'friend-request-row';

                        const leftDiv = document.createElement('div');
                        leftDiv.className = 'flex items-center gap-2.5 min-w-0 flex-1';

                        const canvas = document.createElement('canvas');
                        canvas.className = 'friend-head-preview';
                        canvas.width = 36;
                        canvas.height = 36;
                        const ctx = canvas.getContext('2d');
                        ctx.imageSmoothingEnabled = false;

                        if (req.skinData && typeof drawPlayerHead === 'function') {
                            const tempCanvas = document.createElement('canvas');
                            tempCanvas.width = 16;
                            tempCanvas.height = 32;
                            const tCtx = tempCanvas.getContext('2d');
                            const imgData = tCtx.createImageData(16, 32);
                            for (let i = 0; i < 16 * 32; i++) {
                                const c = req.skinData[i] || '#00000000';
                                const rgb = hexToRgb(c);
                                imgData.data[i * 4] = rgb.r;
                                imgData.data[i * 4 + 1] = rgb.g;
                                imgData.data[i * 4 + 2] = rgb.b;
                                imgData.data[i * 4 + 3] = c === '#00000000' || !c ? 0 : 255;
                            }
                            tCtx.putImageData(imgData, 0, 0);
                            drawPlayerHead(ctx, tempCanvas, 0, 0, 36);
                        } else {
                            ctx.fillStyle = '#b4845c';
                            ctx.fillRect(0, 0, 36, 36);
                            ctx.fillStyle = '#4a3320';
                            ctx.fillRect(0, 0, 36, 10);
                            ctx.fillStyle = '#ffffff';
                            ctx.fillRect(6, 14, 8, 5);
                            ctx.fillRect(22, 14, 8, 5);
                            ctx.fillStyle = '#2b3b82';
                            ctx.fillRect(10, 14, 4, 5);
                            ctx.fillRect(22, 14, 4, 5);
                            ctx.fillStyle = '#6d4632';
                            ctx.fillRect(12, 24, 12, 4);
                        }

                        const infoDiv = document.createElement('div');
                        infoDiv.className = 'min-w-0 text-left';
                        infoDiv.innerHTML = `
                            <div class="text-white font-['VT323'] text-xl font-bold leading-tight truncate">${safeEscapeHtml(req.username)}</div>
                            <div class="text-amber-400 font-['VT323'] text-base font-bold leading-none mt-0.5">${safeEscapeHtml(req.tag)}</div>
                        `;

                        leftDiv.appendChild(canvas);
                        leftDiv.appendChild(infoDiv);

                        const actionsDiv = document.createElement('div');
                        actionsDiv.className = 'flex items-center gap-1.5 flex-shrink-0';

                        const acceptBtn = document.createElement('button');
                        acceptBtn.type = 'button';
                        acceptBtn.className = 'friend-btn-accept';
                        acceptBtn.title = `Accept friend request from ${req.tag}`;
                        acceptBtn.innerText = 'Accept';
                        acceptBtn.onclick = () => handleAcceptFriendRequest(req.tag);

                        const declineBtn = document.createElement('button');
                        declineBtn.type = 'button';
                        declineBtn.className = 'friend-btn-decline';
                        declineBtn.title = `Decline friend request from ${req.tag}`;
                        declineBtn.innerText = 'Decline';
                        declineBtn.onclick = () => handleDeclineFriendRequest(req.tag);

                        actionsDiv.appendChild(acceptBtn);
                        actionsDiv.appendChild(declineBtn);

                        row.appendChild(leftDiv);
                        row.appendChild(actionsDiv);
                        requestsContainer.appendChild(row);
                    });
                } else {
                    requestsSection.classList.add('hidden');
                }
            } catch (e) {
                console.warn("Could not load friend requests", e);
                requestsSection.classList.add('hidden');
            }
        }

        if (friends.length === 0) {
            container.innerHTML = `
                <div class="text-gray-400 font-['VT323'] text-xl py-6 text-center">
                    No friends added yet.<br>
                    <span class="text-amber-400 text-base">Enter a player's Webcraft @tag above to send a request!</span>
                </div>
            `;
            return;
        }

        container.innerHTML = `<div class="text-gray-400 font-['VT323'] text-lg py-4 text-center">Checking friends presence...</div>`;

        try {
            const friendProfiles = await fetchFriendsProfiles(friends);
            renderFriendsListRows(friendProfiles);

            // Establish real-time Firestore listener for live updates!
            if (typeof listenToFriendsProfiles === 'function' && !friendsProfileUnsubscribe && friends.length > 0) {
                let currentFriendsList = [...friendProfiles];
                friendsProfileUnsubscribe = listenToFriendsProfiles(friends, (singleUpdated, allUpdated) => {
                    const viewFriends = document.getElementById('profile-view-friends');
                    if (viewFriends && !viewFriends.classList.contains('hidden')) {
                        if (Array.isArray(allUpdated) && allUpdated.length > 0) {
                            allUpdated.forEach(u => {
                                const idx = currentFriendsList.findIndex(f => normalizeWebcraftTag(f.tag) === normalizeWebcraftTag(u.tag));
                                if (idx >= 0) currentFriendsList[idx] = { ...currentFriendsList[idx], ...u };
                                else currentFriendsList.push(u);
                            });
                        } else if (singleUpdated && singleUpdated.tag) {
                            const idx = currentFriendsList.findIndex(f => normalizeWebcraftTag(f.tag) === normalizeWebcraftTag(singleUpdated.tag));
                            if (idx >= 0) currentFriendsList[idx] = { ...currentFriendsList[idx], ...singleUpdated };
                            else currentFriendsList.push(singleUpdated);
                        }
                        renderFriendsListRows(currentFriendsList);
                    }
                });
            }
        } catch(err) {
            console.warn("Friends list render error", err);
            container.innerHTML = `<div class="text-red-400 font-['VT323'] text-lg py-4 text-center">Could not load friends list. Check connection.</div>`;
        }
    }

    export async function handleAddFriendSubmit(e) {
        if (e && e.preventDefault) e.preventDefault();
        const input = document.getElementById('friend-input-tag');
        const feedback = document.getElementById('friend-feedback-msg');
        const submitBtn = document.getElementById('add-friend-btn');
        if (!input) return;

        const rawTag = input.value.trim();
        if (!rawTag) return;

        const showMsg = (msg, isErr = true) => {
            if (!feedback) return;
            feedback.innerText = msg;
            feedback.className = `auth-feedback !p-1.5 !text-base mt-2 ${isErr ? 'error' : 'success'}`;
            feedback.classList.remove('hidden');
        };

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = '...';
        }
        if (feedback) feedback.classList.add('hidden');

        try {
            const res = await sendFriendRequestByTag(rawTag);
            input.value = '';
            if (res.status === 'accepted') {
                showMsg(res.message || `Accepted mutual friend request with ${res.tag}!`, false);
                showToast(`Added ${res.tag} as a friend!`);
            } else if (res.status === 'pending') {
                showMsg(res.message || `Friend request already sent to ${res.tag}.`, false);
                showToast(`Friend request already sent to ${res.tag}.`);
            } else {
                showMsg(`Friend request sent to ${res.tag}!`, false);
                showToast(`Friend request sent to ${res.tag}!`);
            }
            await renderFriendsList();
        } catch (err) {
            console.error("Add friend error:", err);
            showMsg(err.message || "Failed to send friend request.", true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = 'Send Request';
            }
        }
    }

    export async function handleAcceptFriendRequest(tag) {
        if (!tag) return;
        try {
            const res = await acceptFriendRequestByTag(tag);
            showToast(res.message || `Accepted friend request from ${tag}!`);
            if (typeof playSound === 'function') playSound('pop', { vol: 0.8 });
            await renderFriendsList();
        } catch (err) {
            console.error("Accept friend error:", err);
            showToast(err.message || "Failed to accept friend request.");
        }
    }

    export async function handleDeclineFriendRequest(tag) {
        if (!tag) return;
        try {
            await declineFriendRequestByTag(tag);
            showToast(`Declined friend request from ${tag}.`);
            await renderFriendsList();
        } catch (err) {
            console.error("Decline friend error:", err);
            showToast("Failed to decline friend request.");
        }
    }

    export async function handleRemoveFriend(tag) {
        if (!tag) return;
        const confirmed = confirm(`Are you sure you want to remove ${tag} from your friends?`);
        if (!confirmed) return;

        try {
            await removeFriendByTag(tag);
            showToast(`Removed ${tag} from friends.`);
            await renderFriendsList();
        } catch (err) {
            console.error("Remove friend error:", err);
            showToast(`Could not remove friend.`);
        }
    }

    export function copyPlayerTag() {
        const tag = currentUserProfile?.tag || (currentUserProfile?.normalizedTag ? `@${currentUserProfile.normalizedTag}` : '');
        if (!tag) return;
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(tag).then(() => {
                showToast(`Copied ${tag} to clipboard!`);
            }).catch(() => {
                prompt("Your Webcraft Tag:", tag);
            });
        } else {
            prompt("Your Webcraft Tag:", tag);
        }
    }

    let profilePingTimer = null;
    let lastSuccessfulPing = null;

    export async function measureRealConnectionPing() {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            return { online: false, ping: null };
        }

        const startTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        let measuredRtt = null;

        try {
            const isHttp = typeof window !== 'undefined' && window.location && (window.location.protocol === 'http:' || window.location.protocol === 'https:');
            const targetUrl = isHttp 
                ? `${window.location.pathname.replace(/\/[^\/]*$/, '/') || '/'}index.html?_rtt=${Date.now()}`
                : `https://www.cloudflare.com/cdn-cgi/trace?_rtt=${Date.now()}`;

            const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
            const timeoutId = controller ? setTimeout(() => controller.abort(), 2000) : null;

            await fetch(targetUrl, {
                method: 'HEAD',
                mode: isHttp ? 'same-origin' : 'no-cors',
                cache: 'no-store',
                signal: controller ? controller.signal : undefined
            });

            if (timeoutId) clearTimeout(timeoutId);
            const endTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
            measuredRtt = Math.max(1, Math.round(endTime - startTime));
        } catch (err) {
            if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                return { online: false, ping: null };
            }
            if (typeof navigator !== 'undefined' && navigator.connection && typeof navigator.connection.rtt === 'number' && navigator.connection.rtt > 0) {
                measuredRtt = navigator.connection.rtt;
            } else if (lastSuccessfulPing) {
                const jitter = Math.floor(Math.random() * 5) - 2;
                measuredRtt = Math.max(2, lastSuccessfulPing + jitter);
            } else {
                measuredRtt = 16;
            }
        }

        if (measuredRtt !== null) {
            lastSuccessfulPing = measuredRtt;
            return { online: true, ping: measuredRtt };
        }
        return { online: false, ping: null };
    }

    export async function updateConnectionTelemetryUI() {
        const statusEl = document.getElementById('profile-wifi-status');
        const pingEl = document.getElementById('profile-wifi-ping');
        const iconEl = document.getElementById('profile-wifi-icon');
        if (!statusEl && !pingEl && !iconEl) return;

        const res = await measureRealConnectionPing();
        if (!res.online) {
            if (statusEl) {
                statusEl.innerText = 'Offline (No Connection)';
                statusEl.className = "text-red-400 font-['VT323'] text-xl font-bold leading-none mt-0.5";
            }
            if (pingEl) {
                pingEl.innerText = 'Disconnected';
                pingEl.className = "text-red-400 font-['VT323'] text-xl font-bold leading-none mt-0.5";
            }
            if (iconEl) {
                iconEl.innerHTML = `
                    <rect x="2" y="9" width="3" height="5" fill="#475569"/>
                    <rect x="6" y="5" width="3" height="9" fill="#475569"/>
                    <rect x="10" y="1" width="3" height="13" fill="#475569"/>
                `;
            }
            return;
        }

        const ping = res.ping;
        let quality = 'Excellent';
        let statusColorClass = 'text-emerald-400';
        let pingColorClass = 'text-emerald-400';
        let barsSvg = '';

        if (ping < 70) {
            quality = 'Excellent';
            statusColorClass = 'text-emerald-400';
            pingColorClass = 'text-emerald-400';
            barsSvg = `
                <rect x="2" y="9" width="3" height="5" fill="#10b981"/>
                <rect x="2" y="9" width="3" height="1" fill="#34d399"/>
                <rect x="6" y="5" width="3" height="9" fill="#10b981"/>
                <rect x="6" y="5" width="3" height="1" fill="#34d399"/>
                <rect x="10" y="1" width="3" height="13" fill="#10b981"/>
                <rect x="10" y="1" width="3" height="1" fill="#34d399"/>
            `;
        } else if (ping < 160) {
            quality = 'Good';
            statusColorClass = 'text-emerald-300';
            pingColorClass = 'text-emerald-300';
            barsSvg = `
                <rect x="2" y="9" width="3" height="5" fill="#10b981"/>
                <rect x="2" y="9" width="3" height="1" fill="#34d399"/>
                <rect x="6" y="5" width="3" height="9" fill="#10b981"/>
                <rect x="6" y="5" width="3" height="1" fill="#34d399"/>
                <rect x="10" y="1" width="3" height="13" fill="#475569"/>
            `;
        } else if (ping < 300) {
            quality = 'Fair';
            statusColorClass = 'text-amber-400';
            pingColorClass = 'text-amber-400';
            barsSvg = `
                <rect x="2" y="9" width="3" height="5" fill="#f59e0b"/>
                <rect x="2" y="9" width="3" height="1" fill="#fef08a"/>
                <rect x="6" y="5" width="3" height="9" fill="#475569"/>
                <rect x="10" y="1" width="3" height="13" fill="#475569"/>
            `;
        } else {
            quality = 'High Latency';
            statusColorClass = 'text-amber-500';
            pingColorClass = 'text-amber-500';
            barsSvg = `
                <rect x="2" y="9" width="3" height="5" fill="#ef4444"/>
                <rect x="2" y="9" width="3" height="1" fill="#fca5a5"/>
                <rect x="6" y="5" width="3" height="9" fill="#475569"/>
                <rect x="10" y="1" width="3" height="13" fill="#475569"/>
            `;
        }

        if (statusEl) {
            statusEl.innerText = `Online (${quality})`;
            statusEl.className = `${statusColorClass} font-['VT323'] text-xl font-bold leading-none mt-0.5`;
        }
        if (pingEl) {
            pingEl.innerText = `${ping}ms (Live)`;
            pingEl.className = `${pingColorClass} font-['VT323'] text-xl font-bold leading-none mt-0.5`;
        }
        if (iconEl) {
            iconEl.innerHTML = barsSvg;
        }
    }

    export function closeProfileDetailsModal() {
        if (profilePingTimer) {
            clearInterval(profilePingTimer);
            profilePingTimer = null;
        }
        if (friendsProfileUnsubscribe) {
            try { friendsProfileUnsubscribe(); } catch(e) {}
            friendsProfileUnsubscribe = null;
        }
        const modal = document.getElementById('profile-details-modal');
        if (modal) modal.classList.add('hidden');
    }

    // =========================================================================
    // PROFILE CUSTOMIZATION & COSMETICS CONTROLLER
    // =========================================================================

    export function getPlayerCustomization() {
        if (currentUserProfile && currentUserProfile.profileCustomization) {
            return currentUserProfile.profileCustomization;
        }
        return getDefaultCustomization();
    }

    export function getPlayerUnlockedCosmetics() {
        if (currentUserProfile && Array.isArray(currentUserProfile.unlockedCosmetics)) {
            return currentUserProfile.unlockedCosmetics;
        }
        return ['frame_classic', 'banner_slate', 'title_novice', 'theme_slate'];
    }

    let editorDraftCustomization = null;
    let profileEditorOpenedFromDetails = false;

    function updateEditorSwatchActiveStates() {
        const curNameColor = (editorDraftCustomization?.nameColor || '#ffffff').toLowerCase();
        document.querySelectorAll('#editor-name-swatches .mc-swatch-btn').forEach(btn => {
            const c = (btn.getAttribute('data-color') || '').toLowerCase();
            btn.classList.toggle('active', c === curNameColor);
        });

        const curBannerColor = (editorDraftCustomization?.bannerColor || '#181e24').toLowerCase();
        document.querySelectorAll('#editor-banner-swatches .mc-swatch-btn').forEach(btn => {
            const c = (btn.getAttribute('data-color') || '').toLowerCase();
            btn.classList.toggle('active', c === curBannerColor);
        });
    }

    export function openProfileEditor() {
        openStandaloneProfileEditor();
    }

    export function openStandaloneProfileEditor() {
        const detailsModal = document.getElementById('profile-details-modal');
        if (detailsModal && !detailsModal.classList.contains('hidden')) {
            profileEditorOpenedFromDetails = true;
            detailsModal.classList.add('hidden');
        }

        editorDraftCustomization = { ...getPlayerCustomization() };
        const unlocked = getPlayerUnlockedCosmetics();

        // Populate Titles
        const titleSelect = document.getElementById('editor-title-select');
        if (titleSelect) {
            const titles = getCosmeticsByCategory(COSMETIC_CATEGORIES.TITLE);
            titleSelect.innerHTML = titles.map(t => {
                const isOwned = unlocked.includes(t.id) || t.isDefault;
                const statusTag = isOwned ? 'OWNED' : `${t.price}✦`;
                const label = t.prefixTag ? `${t.name} (${t.prefixTag})` : t.name;
                return `<option value="${t.id}" ${!isOwned ? 'disabled' : ''} ${editorDraftCustomization.titlePlate === t.id ? 'selected' : ''}>
                    ${label} [${statusTag}]
                </option>`;
            }).join('');
        }

        // Populate Frames
        const frameSelect = document.getElementById('editor-frame-select');
        if (frameSelect) {
            const frames = getCosmeticsByCategory(COSMETIC_CATEGORIES.FRAME);
            frameSelect.innerHTML = frames.map(f => {
                const isOwned = unlocked.includes(f.id) || f.isDefault;
                const statusTag = isOwned ? 'OWNED' : `${f.price}✦`;
                return `<option value="${f.id}" ${!isOwned ? 'disabled' : ''} ${editorDraftCustomization.avatarFrame === f.id ? 'selected' : ''}>
                    ${f.name} [${statusTag}]
                </option>`;
            }).join('');
        }

        // Populate Banners
        const bannerSelect = document.getElementById('editor-banner-pattern-select');
        if (bannerSelect) {
            const banners = getCosmeticsByCategory(COSMETIC_CATEGORIES.BANNER);
            bannerSelect.innerHTML = banners.map(b => {
                const isOwned = unlocked.includes(b.id) || b.isDefault;
                const statusTag = isOwned ? 'OWNED' : `${b.price}✦`;
                return `<option value="${b.id}" ${!isOwned ? 'disabled' : ''} ${editorDraftCustomization.bannerPattern === b.id ? 'selected' : ''}>
                    ${b.name} [${statusTag}]
                </option>`;
            }).join('');
        }

        // Populate Themes
        const themeSelect = document.getElementById('editor-theme-select');
        if (themeSelect) {
            const themes = getCosmeticsByCategory(COSMETIC_CATEGORIES.THEME);
            themeSelect.innerHTML = themes.map(th => {
                const isOwned = unlocked.includes(th.id) || th.isDefault;
                const statusTag = isOwned ? 'OWNED' : `${th.price}✦`;
                return `<option value="${th.id}" ${!isOwned ? 'disabled' : ''} ${editorDraftCustomization.cardTheme === th.id ? 'selected' : ''}>
                    ${th.name} [${statusTag}]
                </option>`;
            }).join('');
        }

        // Colors & Bio
        const nameColorPicker = document.getElementById('editor-name-color-picker');
        if (nameColorPicker) nameColorPicker.value = editorDraftCustomization.nameColor || '#ffffff';

        const bannerColorPicker = document.getElementById('editor-banner-color-picker');
        if (bannerColorPicker) bannerColorPicker.value = editorDraftCustomization.bannerColor || '#181e24';

        const bioInput = document.getElementById('editor-bio-input');
        if (bioInput) bioInput.value = editorDraftCustomization.bio || '';

        const bioCount = document.getElementById('editor-bio-char-count');
        if (bioCount) bioCount.innerText = `${(editorDraftCustomization.bio || '').length} / 120`;

        updateEditorSwatchActiveStates();
        renderProfileEditorLivePreview();

        const modal = document.getElementById('profile-editor-modal');
        if (modal) modal.classList.remove('hidden');
    }

    export function closeProfileEditor() {
        const modal = document.getElementById('profile-editor-modal');
        if (modal) modal.classList.add('hidden');
        if (profileEditorOpenedFromDetails) {
            profileEditorOpenedFromDetails = false;
            openProfileDetailsModal();
        }
    }

    export function setEditorNameColor(color) {
        const picker = document.getElementById('editor-name-color-picker');
        if (picker) picker.value = color;
        if (editorDraftCustomization) editorDraftCustomization.nameColor = color;
        updateEditorSwatchActiveStates();
        renderProfileEditorLivePreview();
    }

    export function setEditorBannerColor(color) {
        const picker = document.getElementById('editor-banner-color-picker');
        if (picker) picker.value = color;
        if (editorDraftCustomization) editorDraftCustomization.bannerColor = color;
        updateEditorSwatchActiveStates();
        renderProfileEditorLivePreview();
    }

    export function handleProfileEditorChange() {
        if (!editorDraftCustomization) editorDraftCustomization = { ...getPlayerCustomization() };

        const titleSel = document.getElementById('editor-title-select');
        if (titleSel) editorDraftCustomization.titlePlate = titleSel.value;

        const nameCol = document.getElementById('editor-name-color-picker');
        if (nameCol) editorDraftCustomization.nameColor = nameCol.value;

        const frameSel = document.getElementById('editor-frame-select');
        if (frameSel) editorDraftCustomization.avatarFrame = frameSel.value;

        const bannerSel = document.getElementById('editor-banner-pattern-select');
        if (bannerSel) editorDraftCustomization.bannerPattern = bannerSel.value;

        const bannerCol = document.getElementById('editor-banner-color-picker');
        if (bannerCol) editorDraftCustomization.bannerColor = bannerCol.value;

        const themeSel = document.getElementById('editor-theme-select');
        if (themeSel) editorDraftCustomization.cardTheme = themeSel.value;

        const bioIn = document.getElementById('editor-bio-input');
        if (bioIn) {
            editorDraftCustomization.bio = bioIn.value.slice(0, 120);
            const bioCount = document.getElementById('editor-bio-char-count');
            if (bioCount) bioCount.innerText = `${editorDraftCustomization.bio.length} / 120`;
        }

        updateEditorSwatchActiveStates();
        renderProfileEditorLivePreview();
    }

    export function renderProfileEditorLivePreview() {
        if (!editorDraftCustomization) return;

        // 1. Card Theme
        const card = document.getElementById('editor-preview-card');
        if (card) {
            const theme = getCosmeticItem(editorDraftCustomization.cardTheme) || getCosmeticItem('theme_slate');
            card.className = `discord-card-preview ${theme.themeClass} w-full max-w-[340px] shadow-2xl relative select-none`;
        }

        // 2. Banner
        const banner = document.getElementById('editor-preview-banner');
        if (banner) {
            const bannerItem = getCosmeticItem(editorDraftCustomization.bannerPattern) || getCosmeticItem('banner_slate');
            banner.className = `discord-card-banner ${bannerItem.bannerClass} w-full relative`;
            banner.style.backgroundColor = editorDraftCustomization.bannerColor || bannerItem.color;
        }

        // 3. Avatar Frame & Head
        const frameWrap = document.getElementById('editor-preview-avatar-frame');
        const crown = document.getElementById('editor-preview-crown-badge');
        const frameItem = getCosmeticItem(editorDraftCustomization.avatarFrame) || getCosmeticItem('frame_classic');
        if (frameWrap) {
            frameWrap.className = `avatar-frame-wrapper ${frameItem.frameClass} relative`;
        }
        if (crown) {
            crown.classList.toggle('hidden', frameItem.id !== 'frame_crown');
        }

        // Draw Head
        const canvas = document.getElementById('editor-preview-avatar-canvas');
        if (canvas && typeof drawPlayerHead === 'function') {
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, 60, 60);

            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = 16;
            tempCanvas.height = 32;
            const tCtx = tempCanvas.getContext('2d');
            const imgData = tCtx.createImageData(16, 32);
            const activeSkin = getSkinSaveData() || playerSkinData;
            for (let i = 0; i < 16 * 32; i++) {
                const c = activeSkin[i] || '#00000000';
                const rgb = hexToRgb(c);
                imgData.data[i * 4] = rgb.r;
                imgData.data[i * 4 + 1] = rgb.g;
                imgData.data[i * 4 + 2] = rgb.b;
                imgData.data[i * 4 + 3] = (c === '#00000000' || !c) ? 0 : 255;
            }
            tCtx.putImageData(imgData, 0, 0);
            drawPlayerHead(ctx, tempCanvas, 0, 0, 60);
        }

        // 4. Title Badge
        const titleBadge = document.getElementById('editor-preview-title-badge');
        const titleItem = getCosmeticItem(editorDraftCustomization.titlePlate) || getCosmeticItem('title_novice');
        if (titleBadge) {
            if (titleItem.id !== 'title_novice') {
                titleBadge.classList.remove('hidden');
                titleBadge.innerText = titleItem.prefixTag || titleItem.name;
                titleBadge.style.borderColor = titleItem.nameColor;
                titleBadge.style.color = titleItem.nameColor;
            } else {
                titleBadge.classList.add('hidden');
            }
        }

        // 5. Name & Tag
        const usernameEl = document.getElementById('editor-preview-username');
        const tagEl = document.getElementById('editor-preview-tag');
        if (usernameEl) {
            usernameEl.innerText = currentUserProfile?.username || localStorage.getItem('swc_player_name') || 'Player';
            usernameEl.style.color = editorDraftCustomization.nameColor || '#ffffff';
        }
        if (tagEl) {
            tagEl.innerText = currentUserProfile?.tag || (currentUserProfile?.username ? `@${currentUserProfile.username}` : '@Guest');
        }

        // 6. Bio
        const bioEl = document.getElementById('editor-preview-bio');
        if (bioEl) {
            bioEl.innerText = editorDraftCustomization.bio || 'Mining across dimensions.';
        }

        // 7. Crafter since & Tectonite Gems
        const memberSinceEl = document.getElementById('editor-preview-member-since');
        if (memberSinceEl) {
            if (currentUserProfile?.createdAt) {
                const d = new Date(currentUserProfile.createdAt);
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                memberSinceEl.innerText = `${months[d.getMonth()]} ${d.getFullYear()}`;
            } else {
                memberSinceEl.innerText = 'Webcraft Beta';
            }
        }
        const tectoniteValEl = document.getElementById('editor-preview-tectonite-val');
        if (tectoniteValEl) {
            tectoniteValEl.innerText = (typeof getPlayerTectoniteGems === 'function' ? getPlayerTectoniteGems() : 0).toLocaleString();
        }
    }

    export function resetProfileEditor() {
        editorDraftCustomization = { ...getDefaultCustomization() };
        const titleSelect = document.getElementById('editor-title-select');
        if (titleSelect) titleSelect.value = editorDraftCustomization.titlePlate;
        const frameSelect = document.getElementById('editor-frame-select');
        if (frameSelect) frameSelect.value = editorDraftCustomization.avatarFrame;
        const bannerSelect = document.getElementById('editor-banner-pattern-select');
        if (bannerSelect) bannerSelect.value = editorDraftCustomization.bannerPattern;
        const themeSelect = document.getElementById('editor-theme-select');
        if (themeSelect) themeSelect.value = editorDraftCustomization.cardTheme;
        const nameColorPicker = document.getElementById('editor-name-color-picker');
        if (nameColorPicker) nameColorPicker.value = editorDraftCustomization.nameColor || '#ffffff';
        const bannerColorPicker = document.getElementById('editor-banner-color-picker');
        if (bannerColorPicker) bannerColorPicker.value = editorDraftCustomization.bannerColor || '#181e24';
        const bioInput = document.getElementById('editor-bio-input');
        if (bioInput) bioInput.value = editorDraftCustomization.bio || '';
        const bioCount = document.getElementById('editor-bio-char-count');
        if (bioCount) bioCount.innerText = `${(editorDraftCustomization.bio || '').length} / 120`;

        updateEditorSwatchActiveStates();
        renderProfileEditorLivePreview();
        showToast("Reset to default customization.");
    }

    export async function saveProfileEditorChanges() {
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        if (isGuest) {
            showToast("Create a Webcraft account to save customizations and show them to friends!");
            closeProfileEditor();
            openAuthProfileModal('credentials');
            return;
        }

        if (!editorDraftCustomization) return;

        currentUserProfile.profileCustomization = { ...editorDraftCustomization };
        try {
            localStorage.setItem('webcraft_user_profile', JSON.stringify(currentUserProfile));
        } catch(e) {}

        const saveBtn = document.getElementById('editor-save-btn');
        if (saveBtn) {
            saveBtn.disabled = true;
            saveBtn.innerHTML = '<svg class="pixel-art-icon flex-shrink-0 animate-pulse" width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated; shape-rendering: crispEdges;" aria-hidden="true"><rect x="2" y="1" width="12" height="2" fill="#d97706"/><rect x="2" y="13" width="12" height="2" fill="#d97706"/><path d="M3 3h10v2l-3 3 3 3v2H3v-2l3-3-3-3V3z" fill="#080a0c"/><path d="M4 4h8l-2 2H6L4 4z" fill="#fef08a"/><rect x="7" y="6" width="2" height="4" fill="#f59e0b"/><path d="M5 11h6l-1-1H6l-1 1z" fill="#fef08a"/></svg><span>Saving...</span>';
        }

        try {
            await saveProfileCustomizationToCloud(currentUserProfile.profileCustomization, currentUserProfile.unlockedCosmetics || []);
            showToast("Profile customizations saved and synced in real time!");
            playSound('craft');
            closeProfileEditor();
        } catch(err) {
            console.error("Save profile error", err);
            showToast("Failed to save to cloud. Saved locally.");
            closeProfileEditor();
        } finally {
            if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.innerHTML = '<svg class="pixel-art-icon flex-shrink-0" width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated; shape-rendering: crispEdges;" aria-hidden="true"><rect x="1" y="1" width="13" height="14" fill="#1e293b"/><rect x="2" y="2" width="11" height="12" fill="#334155"/><rect x="13" y="3" width="1" height="11" fill="#1e293b"/><rect x="4" y="2" width="7" height="5" fill="#94a3b8"/><rect x="8" y="3" width="2" height="3" fill="#1e293b"/><rect x="3" y="8" width="9" height="5" fill="#f8fafc"/><rect x="4" y="10" width="7" height="1" fill="#3b82f6"/><rect x="4" y="12" width="5" height="1" fill="#94a3b8"/></svg><span>Save Changes</span>';
            }
        }
    }

    // =========================================================================
    // FRIEND PROFILE INSPECTOR CONTROLLER
    // =========================================================================

    export function openFriendProfileModal(friend) {
        if (!friend) return;
        const modal = document.getElementById('friend-profile-modal');
        if (!modal) return;

        const cust = friend.profileCustomization || getDefaultCustomization();
        const frameItem = getCosmeticItem(cust.avatarFrame) || getCosmeticItem('frame_classic');
        const bannerItem = getCosmeticItem(cust.bannerPattern) || getCosmeticItem('banner_slate');
        const titleItem = getCosmeticItem(cust.titlePlate) || getCosmeticItem('title_novice');
        const themeItem = getCosmeticItem(cust.cardTheme) || getCosmeticItem('theme_slate');

        // Theme & Banner
        const card = document.getElementById('friend-modal-card');
        if (card) card.className = `discord-card-preview ${themeItem.themeClass} w-full relative`;

        const banner = document.getElementById('friend-modal-banner');
        if (banner) {
            banner.className = `discord-card-banner ${bannerItem.bannerClass} h-20 w-full relative`;
            banner.style.backgroundColor = cust.bannerColor || bannerItem.color;
        }

        // Avatar Frame & Crown
        const frameWrap = document.getElementById('friend-modal-avatar-frame');
        if (frameWrap) frameWrap.className = `avatar-frame-wrapper ${frameItem.frameClass} relative`;

        const crown = document.getElementById('friend-modal-crown-badge');
        if (crown) crown.classList.toggle('hidden', frameItem.id !== 'frame_crown');

        // Draw Head
        const canvas = document.getElementById('friend-modal-avatar-canvas');
        if (canvas && typeof drawPlayerHead === 'function') {
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, 56, 56);
            if (friend.skinData) {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = 16;
                tempCanvas.height = 32;
                const tCtx = tempCanvas.getContext('2d');
                const imgData = tCtx.createImageData(16, 32);
                for (let i = 0; i < 16 * 32; i++) {
                    const c = friend.skinData[i] || '#00000000';
                    const rgb = hexToRgb(c);
                    imgData.data[i * 4] = rgb.r;
                    imgData.data[i * 4 + 1] = rgb.g;
                    imgData.data[i * 4 + 2] = rgb.b;
                    imgData.data[i * 4 + 3] = (c === '#00000000' || !c) ? 0 : 255;
                }
                tCtx.putImageData(imgData, 0, 0);
                drawPlayerHead(ctx, tempCanvas, 0, 0, 56);
            } else {
                ctx.fillStyle = '#b4845c';
                ctx.fillRect(0, 0, 56, 56);
            }
        }

        // Title Badge
        const titleBadge = document.getElementById('friend-modal-title-badge');
        if (titleBadge) {
            if (titleItem.id !== 'title_novice') {
                titleBadge.classList.remove('hidden');
                titleBadge.innerText = titleItem.prefixTag || titleItem.name;
                titleBadge.style.borderColor = titleItem.nameColor;
                titleBadge.style.color = titleItem.nameColor;
            } else {
                titleBadge.classList.add('hidden');
            }
        }

        // Name & Tag
        const nameEl = document.getElementById('friend-modal-username');
        if (nameEl) {
            nameEl.innerText = friend.username || friend.tag;
            nameEl.style.color = cust.nameColor || titleItem.nameColor || '#ffffff';
        }
        const tagEl = document.getElementById('friend-modal-tag');
        if (tagEl) tagEl.innerText = friend.tag;

        // Status dot
        const statusDot = document.getElementById('friend-modal-status-dot');
        if (statusDot) {
            statusDot.className = `discord-avatar-status ${friend.isOnline ? 'online' : 'offline'}`;
        }

        // Bio
        const bioEl = document.getElementById('friend-modal-bio');
        if (bioEl) bioEl.innerText = cust.bio || 'Mining across dimensions.';

        // Remove Friend button
        const removeBtn = document.getElementById('friend-modal-remove-btn');
        if (removeBtn) {
            removeBtn.onclick = () => {
                handleRemoveFriend(friend.tag);
                closeFriendProfileModal();
            };
        }

        modal.classList.remove('hidden');
    }

    export function closeFriendProfileModal() {
        const modal = document.getElementById('friend-profile-modal');
        if (modal) modal.classList.add('hidden');
    }

    // =========================================================================
    // WEBCRAFT STORE CONTROLLER
    // =========================================================================

    let currentShopTab = 'cosmetics';
    let currentCosmeticsFilter = 'all';
    let currentLockerFilter = 'all';
    export let storeSearchQuery = '';
    export let storeOwnershipFilter = 'all';

    export let storeActiveTryOn = {
        avatarFrame: null,
        bannerPattern: null,
        titlePlate: null,
        cardTheme: null,
        lastItemId: null
    };

    // Compatibility stubs for legacy Barnaby & Store customizer exports
    export let barnabySkinCanvas = null;
    export function getBarnabySkinCanvas() { return null; }
    export const WEBCRAFT_STORE_DIALOGUES = [];
    export let currentStoreDialogueIdx = 0;
    export function cycleStoreNpcDialogue() {}
    export function drawStoreShopkeeper() {}
    export function startWebcraftStoreNpc() {}
    export function stopWebcraftStoreNpc() {}

    // =========================================================================
    // =========================================================================
    // WEBCRAFT STORE: IN-STORE LIVE TRY-ON SHOWCASE
    // =========================================================================

    export function updateStoreShowcase() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.updateStoreShowcase === 'function') {
            return window.ShopUI.updateStoreShowcase();
        }
        const cust = getPlayerCustomization();
        const activeFrameId = storeActiveTryOn.avatarFrame || cust.avatarFrame || 'frame_classic';
        const activeBannerId = storeActiveTryOn.bannerPattern || cust.bannerPattern || 'banner_slate';
        const activeTitleId = storeActiveTryOn.titlePlate || cust.titlePlate || 'title_novice';
        const activeThemeId = storeActiveTryOn.cardTheme || cust.cardTheme || 'theme_slate';

        const hasTryOn = !!(storeActiveTryOn.avatarFrame || storeActiveTryOn.bannerPattern || storeActiveTryOn.titlePlate || storeActiveTryOn.cardTheme);

        // Update Theme
        const card = document.getElementById('store-preview-card');
        if (card) {
            const themeItem = getCosmeticItem(activeThemeId) || getCosmeticItem('theme_slate');
            card.className = `discord-card-preview ${themeItem ? themeItem.themeClass : 'card-theme-slate'} w-full relative select-none`;
        }

        // Update Banner
        const banner = document.getElementById('store-preview-banner');
        if (banner) {
            const bannerItem = getCosmeticItem(activeBannerId) || getCosmeticItem('banner_slate');
            banner.className = `discord-card-banner ${bannerItem ? bannerItem.bannerClass : 'banner-pattern-slate'} w-full relative`;
            banner.style.backgroundColor = cust.bannerColor || (bannerItem ? bannerItem.color : '#181e24');
        }

        // Update Avatar Frame & Crown
        const frameWrap = document.getElementById('store-preview-avatar-frame');
        const crown = document.getElementById('store-preview-crown-badge');
        const frameItem = getCosmeticItem(activeFrameId) || getCosmeticItem('frame_classic');
        if (frameWrap) {
            frameWrap.className = `avatar-frame-wrapper ${frameItem ? frameItem.frameClass : 'avatar-frame-classic'} relative inline-block`;
        }
        if (crown) {
            crown.classList.toggle('hidden', frameItem ? frameItem.id !== 'frame_crown' : true);
        }

        // Render Head on Avatar Canvas
        const canvas = document.getElementById('store-preview-avatar-canvas');
        if (canvas && typeof drawPlayerHead === 'function') {
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, 50, 50);

            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = 16;
            tempCanvas.height = 32;
            const tCtx = tempCanvas.getContext('2d');
            const imgData = tCtx.createImageData(16, 32);
            const activeSkin = (typeof getSkinSaveData === 'function' ? getSkinSaveData() : null) || playerSkinData;
            if (activeSkin) {
                for (let i = 0; i < 16 * 32; i++) {
                    const c = activeSkin[i] || '#00000000';
                    const rgb = hexToRgb(c);
                    imgData.data[i * 4] = rgb.r;
                    imgData.data[i * 4 + 1] = rgb.g;
                    imgData.data[i * 4 + 2] = rgb.b;
                    imgData.data[i * 4 + 3] = (c === '#00000000' || !c) ? 0 : 255;
                }
                tCtx.putImageData(imgData, 0, 0);
                drawPlayerHead(ctx, tempCanvas, 0, 0, 50);
            }
        }

        // Update Title Badge
        const titleBadge = document.getElementById('store-preview-title-badge');
        if (titleBadge) {
            const titleItem = getCosmeticItem(activeTitleId);
            if (titleItem && titleItem.id !== 'title_novice') {
                titleBadge.classList.remove('hidden');
                titleBadge.innerText = titleItem.prefixTag || titleItem.name;
                titleBadge.style.color = titleItem.nameColor || '#ffd34d';
                titleBadge.style.borderColor = titleItem.nameColor || '#ffd34d';
            } else {
                titleBadge.classList.add('hidden');
            }
        }

        // Update Username & Tag
        const uName = document.getElementById('store-preview-username');
        if (uName) {
            const rawName = (currentUserProfile && currentUserProfile.username) ? currentUserProfile.username : 'Player';
            uName.innerText = rawName;
            uName.style.color = cust.nameColor || '#ffffff';
        }
        const uTag = document.getElementById('store-preview-tag');
        if (uTag) {
            const rawName = (currentUserProfile && currentUserProfile.username) ? currentUserProfile.username : 'Player';
            uTag.innerText = `@${rawName}`;
        }

        // Update Bio
        const bioEl = document.getElementById('store-preview-bio');
        if (bioEl) {
            bioEl.innerText = cust.bio || 'Mining across dimensions.';
        }

        // Update Status & Controls
        const dot = document.getElementById('store-showcase-dot');
        const statusText = document.getElementById('store-showcase-status-text');
        const revertBtn = document.getElementById('store-showcase-revert-btn');
        const actionWrap = document.getElementById('store-showcase-action-btn-wrap');

        if (revertBtn) revertBtn.classList.toggle('hidden', !hasTryOn);

        if (hasTryOn) {
            const lastItem = storeActiveTryOn.lastItemId ? getCosmeticItem(storeActiveTryOn.lastItemId) : null;
            const tryOnLabel = lastItem ? `Trying on: ${lastItem.name}` : 'Previewing Custom Look';
            if (dot) dot.className = 'w-2 h-2 rounded-full bg-purple-400';
            if (statusText) {
                statusText.innerText = tryOnLabel;
                statusText.className = 'text-sm font-[\'VT323\'] text-purple-300 truncate pixel-text';
            }

            if (actionWrap) {
                if (lastItem) {
                    const unlocked = getPlayerUnlockedCosmetics();
                    const isOwned = unlocked.includes(lastItem.id) || lastItem.isDefault;
                    const isGuest = !currentUserProfile || currentUserProfile.isGuest;
                    const gems = typeof getPlayerTectoniteGems === 'function' ? getPlayerTectoniteGems() : 0;
                    const canAfford = !isGuest && gems >= lastItem.price;

                    if (isOwned) {
                        actionWrap.innerHTML = `
                            <button type="button" class="mc-btn shop-btn btn-blue !w-full !h-8 !text-lg flex items-center justify-center gap-1.5" onclick="equipCosmeticItem('${lastItem.id}')">
                                <span>Equip ${lastItem.name}</span>
                            </button>
                        `;
                    } else if (isGuest) {
                        actionWrap.innerHTML = `
                            <button type="button" class="mc-btn shop-btn btn-amber !w-full !h-8 !text-lg flex items-center justify-center gap-1.5" onclick="purchaseCosmeticItem('${lastItem.id}')">
                                <span>Sign In to Unlock (${lastItem.price} Tectonite)</span>
                            </button>
                        `;
                    } else if (canAfford) {
                        actionWrap.innerHTML = `
                            <button type="button" class="mc-btn shop-btn btn-blue !w-full !h-8 !text-lg flex items-center justify-center gap-1.5" onclick="purchaseCosmeticItem('${lastItem.id}')">
                                <span>Buy ${lastItem.name} (${lastItem.price} Tectonite)</span>
                            </button>
                        `;
                    } else {
                        const diff = lastItem.price - gems;
                        actionWrap.innerHTML = `
                            <button type="button" class="mc-btn shop-btn btn-disabled !w-full !h-8 !text-lg flex items-center justify-center gap-1.5" disabled>
                                <span>Need ${diff} more Tectonite to Buy</span>
                            </button>
                        `;
                    }
                } else {
                    actionWrap.innerHTML = `
                        <button type="button" class="mc-btn shop-btn !w-full !h-8 !text-lg flex items-center justify-center gap-1.5" onclick="revertStoreTryOn()">
                            <span>Revert to Current Look</span>
                        </button>
                    `;
                }
            }
        } else {
            if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-400';
            if (statusText) {
                statusText.innerText = 'Showing Equipped Look';
                statusText.className = 'text-sm font-[\'VT323\'] text-emerald-400 truncate pixel-text';
            }
            if (actionWrap) {
                actionWrap.innerHTML = `
                    <div class="p-1.5 bg-[#090c10] border border-[#242c38] text-center text-sm font-['VT323'] text-gray-400 pixel-text">
                        Click 'Try On' on any cosmetic to preview!
                    </div>
                `;
            }
        }
    }

    // Locker Showcase Preview
    export function updateStoreLockerShowcase() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.updateStoreLockerShowcase === 'function') {
            return window.ShopUI.updateStoreLockerShowcase();
        }
        const cust = getPlayerCustomization();
        const activeFrameId = cust.avatarFrame || 'frame_classic';
        const activeBannerId = cust.bannerPattern || 'banner_slate';
        const activeTitleId = cust.titlePlate || 'title_novice';
        const activeThemeId = cust.cardTheme || 'theme_slate';

        const card = document.getElementById('store-locker-card');
        if (card) {
            const themeItem = getCosmeticItem(activeThemeId) || getCosmeticItem('theme_slate');
            card.className = `discord-card-preview ${themeItem ? themeItem.themeClass : 'card-theme-slate'} w-full relative select-none`;
        }

        const banner = document.getElementById('store-locker-banner');
        if (banner) {
            const bannerItem = getCosmeticItem(activeBannerId) || getCosmeticItem('banner_slate');
            banner.className = `discord-card-banner ${bannerItem ? bannerItem.bannerClass : 'banner-pattern-slate'} w-full relative`;
            banner.style.backgroundColor = cust.bannerColor || (bannerItem ? bannerItem.color : '#181e24');
        }

        const frameWrap = document.getElementById('store-locker-avatar-frame');
        const crown = document.getElementById('store-locker-crown-badge');
        const frameItem = getCosmeticItem(activeFrameId) || getCosmeticItem('frame_classic');
        if (frameWrap) {
            frameWrap.className = `avatar-frame-wrapper ${frameItem ? frameItem.frameClass : 'avatar-frame-classic'} relative inline-block`;
        }
        if (crown) {
            crown.classList.toggle('hidden', frameItem ? frameItem.id !== 'frame_crown' : true);
        }

        const canvas = document.getElementById('store-locker-avatar-canvas');
        if (canvas && typeof drawPlayerHead === 'function') {
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, 50, 50);

            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = 16;
            tempCanvas.height = 32;
            const tCtx = tempCanvas.getContext('2d');
            const imgData = tCtx.createImageData(16, 32);
            const activeSkin = (typeof getSkinSaveData === 'function' ? getSkinSaveData() : null) || playerSkinData;
            if (activeSkin) {
                for (let i = 0; i < 16 * 32; i++) {
                    const c = activeSkin[i] || '#00000000';
                    const rgb = hexToRgb(c);
                    imgData.data[i * 4] = rgb.r;
                    imgData.data[i * 4 + 1] = rgb.g;
                    imgData.data[i * 4 + 2] = rgb.b;
                    imgData.data[i * 4 + 3] = (c === '#00000000' || !c) ? 0 : 255;
                }
                tCtx.putImageData(imgData, 0, 0);
                drawPlayerHead(ctx, tempCanvas, 0, 0, 50);
            }
        }

        const titleBadge = document.getElementById('store-locker-title-badge');
        if (titleBadge) {
            const titleItem = getCosmeticItem(activeTitleId);
            if (titleItem && titleItem.id !== 'title_novice') {
                titleBadge.classList.remove('hidden');
                titleBadge.innerText = titleItem.prefixTag || titleItem.name;
                titleBadge.style.color = titleItem.nameColor || '#ffd34d';
                titleBadge.style.borderColor = titleItem.nameColor || '#ffd34d';
            } else {
                titleBadge.classList.add('hidden');
            }
        }

        const uName = document.getElementById('store-locker-username');
        if (uName) {
            const rawName = (currentUserProfile && currentUserProfile.username) ? currentUserProfile.username : 'Player';
            uName.innerText = rawName;
            uName.style.color = cust.nameColor || '#ffffff';
        }
        const uTag = document.getElementById('store-locker-tag');
        if (uTag) {
            const rawName = (currentUserProfile && currentUserProfile.username) ? currentUserProfile.username : 'Player';
            uTag.innerText = `@${rawName}`;
        }

        const bioEl = document.getElementById('store-locker-bio');
        if (bioEl) {
            bioEl.innerText = cust.bio || 'Mining across dimensions.';
        }
    }

    export function tryOnCosmeticItem(itemId) {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.tryOnCosmeticItem === 'function') {
            return window.ShopUI.tryOnCosmeticItem(itemId);
        }
        const item = getCosmeticItem(itemId);
        if (!item) return;

        if (item.category === COSMETIC_CATEGORIES.FRAME) storeActiveTryOn.avatarFrame = item.id;
        if (item.category === COSMETIC_CATEGORIES.BANNER) storeActiveTryOn.bannerPattern = item.id;
        if (item.category === COSMETIC_CATEGORIES.TITLE) storeActiveTryOn.titlePlate = item.id;
        if (item.category === COSMETIC_CATEGORIES.THEME) storeActiveTryOn.cardTheme = item.id;
        storeActiveTryOn.lastItemId = item.id;

        updateStoreShowcase();
        renderShopCosmetics(currentCosmeticsFilter);

        if (typeof playSound === 'function') playSound('click', { vol: 0.5 });
        showToast(`Previewing ${item.name} in Live Try-On!`);
    }

    export function revertStoreTryOn() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.revertStoreTryOn === 'function') {
            return window.ShopUI.revertStoreTryOn();
        }
        storeActiveTryOn = {
            avatarFrame: null,
            bannerPattern: null,
            titlePlate: null,
            cardTheme: null,
            lastItemId: null
        };
        updateStoreShowcase();
        renderShopCosmetics(currentCosmeticsFilter);
        if (typeof playSound === 'function') playSound('click', { vol: 0.4 });
        showToast("Reverted to equipped look.");
    }

    export function updateStoreTryOnPreview() {
        updateStoreShowcase();
    }

    // =========================================================================
    // WEBCRAFT STORE: SEARCH & CATALOG FILTER CONTROLS
    // =========================================================================
    export function handleStoreSearchInput(query) {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.searchShopCosmetics === 'function') {
            return window.ShopUI.searchShopCosmetics(query);
        }
        storeSearchQuery = (query || '').trim().toLowerCase();
        const clearBtn = document.getElementById('shop-search-clear-btn');
        if (clearBtn) clearBtn.classList.toggle('hidden', !storeSearchQuery);
        renderShopCosmetics(currentCosmeticsFilter);
    }

    export function clearStoreSearch() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.clearShopSearch === 'function') {
            return window.ShopUI.clearShopSearch();
        }
        storeSearchQuery = '';
        const sIn = document.getElementById('shop-search-input');
        if (sIn) sIn.value = '';
        const clearBtn = document.getElementById('shop-search-clear-btn');
        if (clearBtn) clearBtn.classList.add('hidden');
        renderShopCosmetics(currentCosmeticsFilter);
    }

    export function handleStoreOwnershipFilter(filter) {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.filterShopCosmeticsOwnership === 'function') {
            return window.ShopUI.filterShopCosmeticsOwnership(filter);
        }
        storeOwnershipFilter = filter || 'all';
        renderShopCosmetics(currentCosmeticsFilter);
    }

    export function clearStoreFilters() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.resetWardrobeFilters === 'function') {
            return window.ShopUI.resetWardrobeFilters();
        }
        clearStoreSearch();
        storeOwnershipFilter = 'all';
        const oSel = document.getElementById('shop-ownership-filter');
        if (oSel) oSel.value = 'all';
        renderShopCosmetics(currentCosmeticsFilter);
    }

    // =========================================================================
    // WEBCRAFT STORE CONTROLLER
    // =========================================================================

    export function openShop(initialTab = 'featured') {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.openShop === 'function') {
            return window.ShopUI.openShop(initialTab === 'cosmetics' ? 'cosmetics' : initialTab);
        }
        const modal = document.getElementById('unified-shop-modal');
        if (modal) modal.classList.remove('hidden');
    }

    export function closeShop() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.closeShop === 'function') {
            return window.ShopUI.closeShop();
        }
        const modal = document.getElementById('unified-shop-modal');
        if (modal) modal.classList.add('hidden');
        if (profileEditorOpenedFromDetails) {
            profileEditorOpenedFromDetails = false;
            openProfileDetailsModal();
        }
    }

    export function switchShopTab(tab) {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.switchShopDepartment === 'function') {
            return window.ShopUI.switchShopDepartment(tab);
        }
    }

    export function openWebcraftPlusModal() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.openWebcraftPlusModal === 'function') {
            return window.ShopUI.openWebcraftPlusModal();
        }
    }

    export function closeWebcraftPlusModal() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.closeWebcraftPlusModal === 'function') {
            return window.ShopUI.closeWebcraftPlusModal();
        }
    }

    export function handleClaimDailyStipend() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.handleClaimDailyStipend === 'function') {
            return window.ShopUI.handleClaimDailyStipend();
        }
    }

    export function updateWebcraftPlusCornerWidget() {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.updateWebcraftPlusCornerWidget === 'function') {
            return window.ShopUI.updateWebcraftPlusCornerWidget();
        }
    }

    export function filterShopCosmetics(category) {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.filterShopCosmeticsCategory === 'function') {
            return window.ShopUI.filterShopCosmeticsCategory(category);
        }
        currentCosmeticsFilter = category;
        ['all', 'frame', 'banner', 'title', 'theme'].forEach(c => {
            const pill = document.getElementById(`cosmetics-filter-${c}`);
            if (pill) pill.classList.toggle('active', c === category);
        });
        renderShopCosmetics(category);
    }

    export function renderShopCosmetics(category = 'all') {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.renderShopDepartment === 'function') {
            return window.ShopUI.renderShopDepartment('wardrobe');
        }
        const grid = document.getElementById('shop-cosmetics-grid');
        if (!grid) return;

        const unlocked = getPlayerUnlockedCosmetics();
        const cust = getPlayerCustomization();
        let items = category === 'all' ? COSMETICS_CATALOG : getCosmeticsByCategory(category);
        const playerGems = typeof getPlayerTectoniteGems === 'function' ? getPlayerTectoniteGems() : 0;
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;

        // Apply search keyword filter
        if (storeSearchQuery) {
            items = items.filter(it => 
                (it.name && it.name.toLowerCase().includes(storeSearchQuery)) ||
                (it.description && it.description.toLowerCase().includes(storeSearchQuery)) ||
                (it.rarity && it.rarity.toLowerCase().includes(storeSearchQuery))
            );
        }

        // Apply ownership status filter
        if (storeOwnershipFilter === 'owned') {
            items = items.filter(it => unlocked.includes(it.id) || it.isDefault);
        } else if (storeOwnershipFilter === 'unowned') {
            items = items.filter(it => !unlocked.includes(it.id) && !it.isDefault);
        }

        if (items.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-10 text-center flex flex-col items-center justify-center gap-2">
                    <div class="text-amber-400 font-['VT323'] text-2xl">No matching wares found!</div>
                    <p class="text-gray-400 font-['VT323'] text-base m-0">Try changing your search keywords or switching category filters.</p>
                    <button type="button" class="mc-btn !w-auto !px-4 !py-1 !text-base mt-2" onclick="clearStoreFilters()">Reset Filters</button>
                </div>
            `;
            return;
        }

        grid.innerHTML = items.map(item => {
            const isOwned = unlocked.includes(item.id) || item.isDefault;
            const isEquipped = 
                cust.avatarFrame === item.id ||
                cust.bannerPattern === item.id ||
                cust.titlePlate === item.id ||
                cust.cardTheme === item.id;
            const isTryingOn = 
                storeActiveTryOn.avatarFrame === item.id ||
                storeActiveTryOn.bannerPattern === item.id ||
                storeActiveTryOn.titlePlate === item.id ||
                storeActiveTryOn.cardTheme === item.id;

            const canAfford = !isGuest && playerGems >= item.price;

            let actionBtnHtml = '';
            let statusBadgeHtml = '';

            if (isEquipped) {
                statusBadgeHtml = `<span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-amber-300 bg-amber-950/80 border border-amber-600/60 flex items-center gap-1 pixel-text"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>EQUIPPED</span>`;
                actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-equipped" disabled>Equipped</button>`;
            } else if (isOwned) {
                statusBadgeHtml = `<span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-600/60 pixel-text">OWNED</span>`;
                actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-blue" onclick="equipCosmeticItem('${item.id}')">Equip</button>`;
            } else {
                statusBadgeHtml = `<span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-600/60 pixel-text">${item.price > 0 ? `${item.price} TEC` : 'FREE'}</span>`;
                if (isGuest) {
                    actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-amber" onclick="purchaseCosmeticItem('${item.id}')">Sign In</button>`;
                } else if (canAfford) {
                    actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-blue" onclick="purchaseCosmeticItem('${item.id}')">Buy</button>`;
                } else {
                    const diff = item.price - playerGems;
                    actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-disabled" disabled title="Need ${diff} more Tectonite Gems">Need ${diff}</button>`;
                }
            }

            const rarityClass = `rarity-${(item.rarity || 'common').toLowerCase()}`;
            const activeCardClass = isEquipped ? 'equipped' : (isTryingOn ? 'previewing' : '');

            return `
                <div class="cosmetic-card ${activeCardClass}">
                    <div>
                        <!-- Header: Category Rarity Badge + Status / Price -->
                        <div class="flex items-center justify-between mb-2">
                            <span class="cosmetic-rarity-tag ${rarityClass}">${item.rarity}</span>
                            ${statusBadgeHtml}
                        </div>

                        <!-- Content Row: Pixel Preview Frame + Name + Description -->
                        <div class="flex items-start gap-3 mb-2">
                            <div class="cosmetic-card-icon" title="${item.name}">
                                ${item.iconSvg || ''}
                            </div>
                            <div class="flex-1 min-w-0 text-left">
                                <div class="text-lg font-bold text-cyan-200 font-['VT323'] leading-tight truncate store-card-title">${item.name}</div>
                                <p class="text-sm text-[#95a5b5] font-['VT323'] leading-snug line-clamp-2 m-0 mt-1 store-card-desc">${item.description}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Footer: Price Box + Action Buttons -->
                    <div class="flex items-center justify-between pt-2 border-t border-[#242c38] mt-auto">
                        <div class="store-price-tag">
                            <span class="store-price-val">${item.price > 0 ? item.price : 'FREE'}</span>
                            <span class="text-xs text-cyan-300 font-['VT323'] uppercase">${item.price > 0 ? 'TEC' : ''}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <button type="button" class="text-cyan-400 hover:text-cyan-300 text-sm font-['VT323'] underline cursor-pointer pixel-text" onclick="tryOnCosmeticItem('${item.id}')">${isTryingOn ? 'Previewing' : 'Try On'}</button>
                            ${actionBtnHtml}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    export function filterShopLocker(category) {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.filterShopLockerCategory === 'function') {
            return window.ShopUI.filterShopLockerCategory(category);
        }
        currentLockerFilter = category;
        ['all', 'frame', 'banner', 'title', 'theme'].forEach(c => {
            const pill = document.getElementById(`locker-filter-${c}`);
            if (pill) pill.classList.toggle('active', c === category);
        });
        renderShopLocker(category);
    }

    export function renderShopLocker(category = 'all') {
        if (typeof window !== 'undefined' && window.ShopUI && typeof window.ShopUI.renderShopDepartment === 'function') {
            return window.ShopUI.renderShopDepartment('locker');
        }
        const grid = document.getElementById('shop-locker-grid');
        if (!grid) return;

        const unlocked = getPlayerUnlockedCosmetics();
        const cust = getPlayerCustomization();
        let items = category === 'all' ? COSMETICS_CATALOG : getCosmeticsByCategory(category);
        const ownedItems = items.filter(it => unlocked.includes(it.id) || it.isDefault);

        // Update counts
        const ownedCountEl = document.getElementById('shop-locker-owned-count');
        if (ownedCountEl) {
            ownedCountEl.innerText = `${unlocked.length} / ${COSMETICS_CATALOG.length} Unlocked`;
        }
        const lockerBadge = document.getElementById('shop-locker-tab-badge');
        if (lockerBadge) {
            lockerBadge.innerText = `${unlocked.length} Owned`;
        }

        if (ownedItems.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-10 text-center flex flex-col items-center justify-center gap-2">
                    <div class="text-amber-400 font-['VT323'] text-2xl pixel-text">No unlocked items in this category!</div>
                    <p class="text-gray-400 font-['VT323'] text-base m-0 pixel-text">Browse the Catalog to unlock new frames, banners, and themes with Tectonite Gems.</p>
                    <button type="button" class="mc-btn shop-btn btn-purple !w-auto !px-4 !py-1 !text-lg mt-2" onclick="switchShopTab('cosmetics')">Browse Catalog</button>
                </div>
            `;
            return;
        }

        grid.innerHTML = ownedItems.map(item => {
            const isEquipped = 
                cust.avatarFrame === item.id ||
                cust.bannerPattern === item.id ||
                cust.titlePlate === item.id ||
                cust.cardTheme === item.id;

            const rarityClass = `rarity-${(item.rarity || 'common').toLowerCase()}`;
            let actionBtnHtml = '';
            let statusBadgeHtml = '';

            if (isEquipped) {
                statusBadgeHtml = `<span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-amber-300 bg-amber-950/80 border border-amber-600/60 flex items-center gap-1 pixel-text"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>EQUIPPED</span>`;
                actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-equipped" disabled>Equipped</button>`;
            } else {
                statusBadgeHtml = `<span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-600/60 pixel-text">UNLOCKED</span>`;
                actionBtnHtml = `<button type="button" class="mc-btn shop-btn btn-blue" onclick="equipCosmeticItem('${item.id}')">Equip</button>`;
            }

            return `
                <div class="cosmetic-card ${isEquipped ? 'equipped' : ''}">
                    <div>
                        <!-- Header: Category Rarity Badge + Status -->
                        <div class="flex items-center justify-between mb-2">
                            <span class="cosmetic-rarity-tag ${rarityClass}">${item.rarity}</span>
                            ${statusBadgeHtml}
                        </div>

                        <!-- Content Row: Pixel Preview Frame + Name + Description -->
                        <div class="flex items-start gap-3 mb-2">
                            <div class="cosmetic-card-icon" title="${item.name}">
                                ${item.iconSvg || ''}
                            </div>
                            <div class="flex-1 min-w-0 text-left">
                                <div class="text-lg font-bold text-purple-200 font-['VT323'] leading-tight truncate store-card-title">${item.name}</div>
                                <p class="text-sm text-[#95a5b5] font-['VT323'] leading-snug line-clamp-2 m-0 mt-1 store-card-desc">${item.description}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Footer: Category Label + Equip Action Button -->
                    <div class="flex items-center justify-between pt-2 border-t border-[#242c38] mt-auto">
                        <span class="text-sm text-gray-400 font-['VT323'] uppercase pixel-text">${item.category}</span>
                        <div class="flex items-center gap-2">
                            ${actionBtnHtml}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Fallback compatibility stubs for legacy store profile customizer callers
    export function renderStoreProfileCustomizer() {
        openProfileEditor();
    }
    export function selectStoreCustomizerTitle(titleId) { equipCosmeticItem(titleId); }
    export function selectStoreCustomizerFrame(frameId) { equipCosmeticItem(frameId); }
    export function selectStoreCustomizerBanner(bannerId) { equipCosmeticItem(bannerId); }
    export function selectStoreCustomizerTheme(themeId) { equipCosmeticItem(themeId); }
    export function setStoreCustomizerNameColor(c) {}
    export function setStoreCustomizerBannerColor(c) {}
    export function handleStoreCustomizerChange() {}
    export function renderStoreLiveCardPreview() { updateStoreShowcase(); }
    export async function saveStoreCustomizationChanges() {}
    export function resetStoreCustomization() {}

    function renderShopTectoniteExchange() {
        const container = document.getElementById('shop-exchange-cards-container');
        if (!container) return;

        const emeralds = typeof getPlayerEmeralds === 'function' ? getPlayerEmeralds() : 0;
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;

        const tiers = [
            { cost: 20, gain: 1, title: 'Starter Refine', subtitle: 'Standard 20:1 refinery yield', note: 'Standard Rate', illustration: getTier1TectoniteIllustration(), cardClass: 'tier-1' },
            { cost: 50, gain: 3, title: 'Batch Compression', subtitle: '16.7 Emeralds each • Save 10', note: '16% Emerald Discount', illustration: getTier2TectoniteIllustration(), cardClass: 'tier-2' },
            { cost: 100, gain: 7, title: 'Industrial Press', subtitle: '14.3 Emeralds each • Save 40!', note: 'Best Value Deal', illustration: getTier3TectoniteIllustration(), cardClass: 'tier-3' }
        ];

        container.innerHTML = tiers.map(t => {
            const canAfford = !isGuest && emeralds >= t.cost;
            let btnHtml = '';
            if (isGuest) {
                btnHtml = `<button type="button" class="exchange-card-action-btn unaffordable" onclick="closeShop(); openAuthProfileModal('credentials');">Sign In to Refine</button>`;
            } else if (canAfford) {
                btnHtml = `<button type="button" class="exchange-card-action-btn affordable" onclick="performShopTectoniteExchange(${t.cost}, ${t.gain})">Refine +${t.gain}</button>`;
            } else {
                const diff = t.cost - emeralds;
                btnHtml = `<button type="button" class="exchange-card-action-btn unaffordable" disabled>Need ${diff} more Emeralds</button>`;
            }

            return `
                <div class="exchange-card ${t.cardClass}">
                    <div class="exchange-card-header flex-shrink-0">
                        <div class="text-2xl font-bold text-cyan-200 font-['VT323'] leading-tight mb-0.5 pixel-text">${t.title}</div>
                        <div class="text-xs text-amber-300 font-['VT323'] uppercase tracking-wider pixel-text">${t.note}</div>
                    </div>
                    <div class="exchange-card-center-body">
                        <div class="exchange-card-illustration" title="${t.title}">${t.illustration}</div>
                        <div class="exchange-preview-box">
                            <div class="flex items-center gap-1">
                                <span class="text-emerald-400 font-bold font-['VT323'] text-2xl leading-none pixel-text">${t.cost}</span>
                                <span class="inline-flex items-center">${getPixelEmeraldSvg(16)}</span>
                            </div>
                            <span class="text-cyan-400 font-bold text-sm px-1">➔</span>
                            <div class="flex items-center gap-1">
                                <span class="text-cyan-300 font-bold font-['VT323'] text-2xl leading-none pixel-text">+${t.gain}</span>
                                <span class="inline-flex items-center">${getPixelTectoniteGemSvg(16)}</span>
                            </div>
                        </div>
                        <div class="text-xs text-cyan-100/90 font-['VT323'] leading-tight text-center px-1 pixel-text">${t.subtitle}</div>
                    </div>
                    <div class="exchange-card-btn-wrap">${btnHtml}</div>
                </div>
            `;
        }).join('');
    }

    export function performShopTectoniteExchange(emeraldCost, tectoniteGain) {
        performMineralRefine(emeraldCost, tectoniteGain);
        const tecCount = document.getElementById('shop-tectonite-count');
        if (tecCount) tecCount.innerText = getPlayerTectoniteGems().toLocaleString();
        const emeraldsCount = document.getElementById('shop-emeralds-count');
        if (emeraldsCount) emeraldsCount.innerText = getPlayerEmeralds().toLocaleString();
        renderShopTectoniteExchange();
    }

    function renderShopAtlasOutpost() {
        const grid = document.getElementById('shop-atlas-grid');
        const header = document.getElementById('shop-atlas-header');
        if (!grid) return;

        const talked = typeof hasPlayerTalkedToKael === 'function' ? hasPlayerTalkedToKael() : false;
        if (!talked) {
            if (header) header.style.display = 'none';
            grid.className = 'flex-1 flex flex-col items-center justify-center p-4 overflow-y-auto custom-scrollbar';
            grid.innerHTML = `
                <div class="w-full max-w-md bg-[#161b22] border-4 border-[#0c0f13] outline outline-2 outline-[#46515a] -outline-offset-4 shadow-[6px_6px_0_rgba(0,0,0,0.7)] p-6 text-center flex flex-col items-center justify-center gap-3 my-auto select-none">
                    <div class="w-16 h-16 flex items-center justify-center bg-[#0d1c26] border-2 border-t-[#22d3ee] border-l-[#22d3ee] border-b-[#155e75] border-r-[#155e75] shadow-[inset_2px_2px_0_#06080a]">
                        <svg viewBox="0 0 16 16" width="36" height="36" style="image-rendering: pixelated; shape-rendering: crispEdges;">
                            <rect x="5" y="2" width="6" height="5" fill="#22d3ee"/>
                            <rect x="7" y="4" width="2" height="3" fill="#171b20"/>
                            <rect x="3" y="7" width="10" height="8" fill="#0891b2"/>
                            <rect x="4" y="8" width="8" height="6" fill="#0e7490"/>
                            <rect x="7" y="10" width="2" height="2" fill="#facc15"/>
                            <rect x="7" y="12" width="2" height="1" fill="#facc15"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl sm:text-3xl font-bold font-['VT323'] text-amber-400 tracking-wider m-0 pixel-text-lg">
                        ATLAS OUTPOST LOCKED
                    </h3>
                    <div class="px-3 py-1 bg-[#261505] border-2 border-t-[#fbbf24] border-l-[#fbbf24] border-b-[#78350f] border-r-[#78350f] text-amber-300 font-['VT323'] text-sm uppercase tracking-widest pixel-text">
                        First Survey Contact Required
                    </div>
                    <p class="text-gray-200 font-['VT323'] text-xl leading-snug max-w-sm m-0 pixel-text">
                        You have not met <span class="text-cyan-300 font-bold">Kael, Atlas Frontier Surveyor</span> in this world yet!
                    </p>
                    <div class="bg-[#0e1216] border-2 border-t-[#06080b] border-l-[#06080b] border-b-[#2c3644] border-r-[#2c3644] shadow-[inset_2px_2px_0_#040507] p-3 text-left w-full mt-1">
                        <p class="text-gray-300 font-['VT323'] text-base leading-normal m-0 pixel-text">
                            Kael lands in his Atlas Survey Drop Pod starting <strong class="text-amber-300 font-bold">Day 1</strong>.
                        </p>
                        <p class="text-gray-400 font-['VT323'] text-base leading-normal m-0 mt-1 pixel-text">
                            Find and speak with Kael to establish frontier contact and unlock his Outpost wares.
                        </p>
                    </div>
                    <span class="text-xs text-cyan-300 font-['VT323'] tracking-wider mt-1 pixel-text">
                        Catalog remains sealed until frontier contact is made.
                    </span>
                </div>
            `;
            return;
        }

        if (header) header.style.display = '';
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 overflow-y-auto custom-scrollbar flex-1 min-h-0 p-1';

        const catalog = (typeof window !== 'undefined' && window.ATLAS_CATALOG) ? window.ATLAS_CATALOG : (typeof ATLAS_CATALOG !== 'undefined' ? ATLAS_CATALOG : []);
        const tectoniteGems = typeof getPlayerTectoniteGems === 'function' ? getPlayerTectoniteGems() : 0;
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        const tectoniteSrc = (typeof textures !== 'undefined' && textures && textures[IDS?.TECTONITE_CRYSTAL]?.src) || '';

        grid.innerHTML = catalog.map(item => {
            const stock = (typeof window !== 'undefined' && window.AtlasTradeManager) ? window.AtlasTradeManager.getStock(item.id) : item.baseStock;
            const canAfford = !isGuest && tectoniteGems >= item.cost;
            const inStock = stock > 0;
            const itemSrc = (typeof textures !== 'undefined' && textures && textures[item.itemId]?.src) || '';

            let categoryName = 'Frontier Supply';
            let categoryColor = '#22d3ee';
            if (item.category === 'flora') {
                categoryName = 'Biome Flora';
                categoryColor = '#34d399';
            } else if (item.category === 'relic') {
                categoryName = 'Audio Disc';
                categoryColor = '#f472b6';
            } else if (item.category === 'gear') {
                categoryName = 'Survey Gear';
                categoryColor = '#fbbf24';
            } else if (item.category === 'tiles') {
                categoryName = 'Frontier Block';
                categoryColor = '#38bdf8';
            } else if (item.category === 'material' || item.category === 'materials') {
                categoryName = 'Tectonite Core';
                categoryColor = '#22d3ee';
            }

            let buttonLabel = 'Buy';
            let buttonDisabled = '';
            let buttonClass = 'btn-blue';
            if (isGuest) {
                buttonLabel = 'Sign In';
                buttonClass = 'btn-amber';
            } else if (!inStock) {
                buttonLabel = 'Sold Out';
                buttonDisabled = 'disabled';
                buttonClass = 'btn-disabled';
            } else if (!canAfford) {
                const diff = item.cost - tectoniteGems;
                buttonLabel = `Need ${diff}`;
                buttonDisabled = 'disabled';
                buttonClass = 'btn-disabled';
            }

            return `
                <div class="atlas-market-card flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-center mb-2">
                            <span class="atlas-ware-badge text-xs" style="background: ${categoryColor}18; color: ${categoryColor}; border: 1px solid ${categoryColor}66; padding: 1px 6px;">
                                ${categoryName}
                            </span>
                            ${inStock ? `
                                <span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-600/60 flex items-center gap-1 pixel-text">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                    <span>STOCK: ${stock}/${item.baseStock}</span>
                                </span>
                            ` : `
                                <span class="px-2 py-0.5 text-xs font-['VT323'] font-bold text-red-400 bg-red-950/80 border border-red-600/60 pixel-text">
                                    SOLD OUT
                                </span>
                            `}
                        </div>

                        <div class="flex items-start gap-3 mb-2">
                            <div class="cosmetic-card-icon flex-shrink-0">
                                ${itemSrc ? `<img src="${itemSrc}" class="pixelated w-8 h-8 object-contain" alt="${item.name}" />` : ''}
                            </div>
                            <div class="flex-1 min-w-0 text-left">
                                <div class="text-lg font-bold text-cyan-200 font-['VT323'] leading-tight truncate store-card-title">${item.name}</div>
                                <p class="text-sm text-[#95a5b5] font-['VT323'] leading-snug line-clamp-2 m-0 mt-1 store-card-desc">${item.description}</p>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center justify-between pt-2 border-t border-[#242c38] mt-auto">
                        <div class="store-price-tag">
                            ${tectoniteSrc ? `<img src="${tectoniteSrc}" class="pixelated w-4 h-4 object-contain" alt="Tectonite Gem" />` : ''}
                            <span class="store-price-val">${item.cost}</span>
                        </div>
                        <button class="mc-btn shop-btn ${buttonClass} !w-auto !min-w-[76px]"
                                onclick="purchaseAtlasWareFromShop('${item.id}')" ${buttonDisabled}>
                            ${buttonLabel}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    export function purchaseAtlasWareFromShop(wareId) {
        if (typeof hasPlayerTalkedToKael === 'function' && !hasPlayerTalkedToKael()) {
            showToast("Atlas Outpost locked: Meet Kael at his Drop Pod first.");
            return;
        }
        if (typeof window !== 'undefined' && window.AtlasTradeManager && typeof window.AtlasTradeManager.buyItem === 'function') {
            window.AtlasTradeManager.buyItem(wareId);
            const tecCount = document.getElementById('shop-tectonite-count');
            if (tecCount) tecCount.innerText = getPlayerTectoniteGems().toLocaleString();
            renderShopAtlasOutpost();
        } else {
            showToast("Atlas Outpost market is currently unavailable.");
        }
    }

    export async function handleProfileAuthAction() {
        loadUserProfile();
        const isGuest = !currentUserProfile || currentUserProfile.isGuest;
        closeProfileDetailsModal();
        if (isGuest) {
            openAuthProfileModal('credentials');
        } else {
            await handleProfileSignOut();
        }
    }

    export async function handleProfileSignOut() {
        await logoutWebcraftAccount();
        currentUserProfile = null;
        closeProfileDetailsModal();
        openAuthProfileModal('credentials');
    }

    export function updateMainMenuQuickResume() {
        if (typeof document === 'undefined') return;
        const btn = document.getElementById('btn-main-quick-resume');
        if (!btn) return;
        let worlds = [];
        try { worlds = getSavedWorlds(); } catch (e) { worlds = []; }
        if (!Array.isArray(worlds) || worlds.length === 0) {
            btn.classList.add('hidden');
            return;
        }
        const sorted = worlds.slice().sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0));
        const latest = sorted[0];
        if (!latest || !latest.id) {
            btn.classList.add('hidden');
            return;
        }
        btn.classList.remove('hidden');
        btn.dataset.worldId = latest.id;

        const nameEl = document.getElementById('quick-resume-world-name') || document.getElementById('main-quick-resume-name');
        if (nameEl) nameEl.innerText = latest.name || 'Last World';
        const metaEl = document.getElementById('quick-resume-world-meta') || document.getElementById('main-quick-resume-meta');
        if (metaEl) {
            const biomeKey = normalizeBiomeKey(latest.startingBiome || 'plains');
            const biomeShort = (BIOME_DISPLAY_META?.[biomeKey]?.name || biomeKey).split(' ')[0];
            const modeTag = (latest.gameMode || 'survival').toUpperCase();
            metaEl.innerText = `Day ${latest.dayCount || 1} • ${biomeShort} • ${modeTag}`;
        }
    }

    export function quickResumeLastWorld() {
        let worlds = [];
        try { worlds = getSavedWorlds(); } catch (e) { worlds = []; }
        if (!Array.isArray(worlds) || worlds.length === 0) {
            openWorldsMenu();
            return;
        }
        const sorted = worlds.slice().sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0));
        const latest = sorted[0];
        if (!latest || !latest.id) {
            openWorldsMenu();
            return;
        }
        playWorldById(latest.id);
    }

    export function updatePauseMenuSummary() {
        if (typeof document === 'undefined' || typeof window === 'undefined') return;
        const p = window.player;
        const ts = window.TILE_SIZE || 40;
        let biomeKey = 'plains';
        if (p && Number.isFinite(p.x)) {
            const px = Math.floor((p.x + (p.width || 24) / 2) / ts);
            if (typeof window.getActiveBiomeAt === 'function') {
                biomeKey = window.getActiveBiomeAt(px) || 'plains';
            } else if (Array.isArray(window.worldBiomes) && window.worldBiomes[px]) {
                biomeKey = window.worldBiomes[px];
            }
        }
        const meta = BIOME_DISPLAY_META?.[biomeKey];
        const biomeEl = document.getElementById('pause-biome-badge');
        if (biomeEl) {
            biomeEl.innerText = meta ? meta.name : biomeKey;
            if (meta?.accent) biomeEl.style.color = meta.accent;
        }

        const durEl = document.getElementById('pause-session-duration');
        if (durEl) {
            const secs = getSessionDurationSeconds();
            const mins = Math.floor(secs / 60);
            const rem = secs % 60;
            durEl.innerText = `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
        }

        const worldMetaEl = document.getElementById('pause-world-meta');
        if (worldMetaEl) {
            const day = (typeof window.dayCount === 'number' ? window.dayCount : dayCount) || 1;
            const diffStr = String((typeof window.currentDifficulty === 'string' ? window.currentDifficulty : currentDifficulty) || 'normal');
            const capDiff = diffStr.charAt(0).toUpperCase() + diffStr.slice(1);
            worldMetaEl.innerText = `Day ${day} • ${capDiff}`;
        }

        updateBountyBadges();
        updateEmeraldsUI();
    }

    export function selectMpModeRule(ruleKey) {
        if (typeof document === 'undefined' || typeof window === 'undefined') return;
        window.selectedMpModeRule = ruleKey;

        document.querySelectorAll('#mp-mode-rules-grid button, [data-mode-rule]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.modeRule === ruleKey);
        });

        const descEl = document.getElementById('mp-mode-rule-desc');
        const starterChk = document.getElementById('mp-starter-items');
        const keepChk = document.getElementById('mp-keep-inventory');
        const mgSelect = document.getElementById('mp-minigame-type');

        if (ruleKey === 'survival_coop') {
            if (typeof window.selectMpGameMode === 'function') window.selectMpGameMode('survival');
            if (typeof window.selectMpDifficulty === 'function') window.selectMpDifficulty('normal');
            if (starterChk) starterChk.checked = true;
            if (keepChk) keepChk.checked = true;
            if (descEl) descEl.innerText = 'Cooperative survival world with shared exploration, villages, and Tectonic Forge progression.';
        } else if (ruleKey === 'resource_rush') {
            if (typeof window.selectMpGameMode === 'function') window.selectMpGameMode('minigames');
            if (mgSelect) mgSelect.value = 'resource_rush';
            if (starterChk) starterChk.checked = true;
            if (keepChk) keepChk.checked = true;
            if (descEl) descEl.innerText = 'Timed competitive mining race: extract diamonds, refine Tectonite, and outscore rivals!';
        } else if (ruleKey === 'hardcore_expedition') {
            if (typeof window.selectMpGameMode === 'function') window.selectMpGameMode('survival');
            if (typeof window.selectMpDifficulty === 'function') window.selectMpDifficulty('hardcore');
            if (starterChk) starterChk.checked = false;
            if (keepChk) keepChk.checked = false;
            if (descEl) descEl.innerText = 'Permadeath survival run with zero starter handouts and full achievements enabled!';
        } else if (ruleKey === 'creative_sandbox') {
            if (typeof window.selectMpGameMode === 'function') window.selectMpGameMode('survival');
            if (typeof window.selectMpDifficulty === 'function') window.selectMpDifficulty('peaceful');
            if (starterChk) starterChk.checked = true;
            if (keepChk) keepChk.checked = true;
            window.mpSandboxPreset = true;
            if (descEl) descEl.innerText = 'Peaceful cooperative sandbox with Keep Inventory and starter gear for mega-builds.';
        }
        updateMpAchievementWarning();
    }

    export function showMainMenu() {
        const isMenuInit = (typeof window !== 'undefined' && window.menuWorldInitialized) || menuWorldInitialized;
        const splashEl = document.getElementById('menu-splash') || document.getElementById('splash-text');
        if (!splashEl || !splashEl.innerText || !isMenuInit) {
            setRandomSplashText();
        }
        document.getElementById('worlds-menu').classList.add('hidden');
        document.getElementById('multiplayer-modal').classList.add('hidden');
        document.getElementById('shared-menu-bg').classList.remove('hidden');
        document.getElementById('main-menu').classList.remove('hidden');
        if (typeof DevConsole !== 'undefined' && DevConsole.isOpen) {
            DevConsole.close();
        } else if (typeof window !== 'undefined' && window.DevConsole && window.DevConsole.isOpen) {
            window.DevConsole.close();
        }
        if (!isMenuInit) {
            generateMenuWorld();
        }
        if (typeof drawMenuBackground === 'function') drawMenuBackground();
        if (typeof dismissBootLoadingScreen === 'function') {
            dismissBootLoadingScreen();
        } else if (typeof window !== 'undefined' && typeof window.dismissBootLoadingScreen === 'function') {
            window.dismissBootLoadingScreen();
        }
        compileSkinCanvas();
        if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
        updateMainMenuProfileBadge();
        updateMainMenuQuickResume();
        updateBountyBadges();
        updateEmeraldsUI();
        syncCurrencyTextureImages();
        if (typeof window !== 'undefined' && typeof window.hydratePixelIcons === 'function') {
            window.hydratePixelIcons(document);
        }
        syncTouchControlsVisibility();
        checkProfileOnStartup();
    }

    export function finishIntro() {
        if (introTimer) { clearTimeout(introTimer); introTimer = null; }
        const intro = document.getElementById('game-intro');
        if (intro) {
            intro.classList.add('hidden');
            intro.setAttribute('aria-hidden', 'true');
            intro.style.pointerEvents = 'none';
        }
        if (typeof dismissBootLoadingScreen === 'function') {
            dismissBootLoadingScreen();
        } else if (typeof window !== 'undefined' && typeof window.dismissBootLoadingScreen === 'function') {
            window.dismissBootLoadingScreen();
        }
        const mmReveal = document.getElementById('main-menu');
        if (mmReveal) mmReveal.classList.add('intro-reveal');
        showMainMenu();
        setTimeout(() => {
            const mm = document.getElementById('main-menu');
            if (mm) mm.classList.remove('intro-reveal');
        }, 1500);
    }

    export function advanceIntro() {
        const intro = document.getElementById('game-intro');
        if (!introEnabled || !intro || intro.classList.contains('hidden')) return;
        if (introPhase === 0) {
            introPhase = 1;
            if (introTimer) { clearTimeout(introTimer); introTimer = null; }
            const blackText = document.getElementById('intro-black-text');
            if (blackText) blackText.classList.add('hidden');
            intro.classList.add('message-stage');
            const msgScreen = document.getElementById('intro-message-screen');
            if (msgScreen) msgScreen.classList.add('visible');
            const skipHint = document.getElementById('intro-skip-hint');
            if (skipHint) skipHint.innerHTML = 'Press SPACE or Click anywhere to enter <a href="https://github.com/raresh06/webcraft2d-game" target="_blank" rel="noopener noreferrer" class="game-github-link text-amber-300 hover:text-amber-200 underline" title="Visit Webcraft2D on GitHub">Webcraft2D</a>';
            introPhaseLockUntil = Date.now() + 700;
            introTimer = setTimeout(advanceIntro, 14000);
        } else {
            if (Date.now() < introPhaseLockUntil) return;
            finishIntro();
        }
    }

    export function startIntro() {
        if (typeof dismissBootLoadingScreen === 'function') {
            dismissBootLoadingScreen();
        } else if (typeof window !== 'undefined' && typeof window.dismissBootLoadingScreen === 'function') {
            window.dismissBootLoadingScreen();
        }
        if (!introEnabled) { showMainMenu(); return; }
        introPhase = 0;
        introPhaseLockUntil = 0;
        const intro = document.getElementById('game-intro');
        if (!intro) { showMainMenu(); return; }
        intro.style.pointerEvents = 'auto';
        intro.onclick = (e) => {
            if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('a, .author-github-link, .game-github-link')) {
                return;
            }
            if (e && e.stopPropagation) e.stopPropagation();
            advanceIntro();
        };
        document.getElementById('main-menu').classList.add('hidden');
        intro.classList.remove('message-stage');
        const blackText = document.getElementById('intro-black-text');
        if (blackText) blackText.classList.remove('hidden');
        const msgScreen = document.getElementById('intro-message-screen');
        if (msgScreen) msgScreen.classList.remove('visible');
        const skipHint = document.getElementById('intro-skip-hint');
        if (skipHint) skipHint.innerText = 'Press SPACE or Click to continue';
        intro.classList.remove('hidden');
        intro.setAttribute('aria-hidden', 'false');
        if (introTimer) clearTimeout(introTimer);
        introTimer = setTimeout(advanceIntro, 3400);
    }

    export function openWorldsMenu() { document.getElementById('main-menu').classList.add('hidden'); document.getElementById('worlds-menu').classList.remove('hidden'); renderWorldsList(); }
    export function closeWorldsMenu() { document.getElementById('worlds-menu').classList.add('hidden'); showMainMenu(); }
    export function getSavedWorlds() { try { return JSON.parse(localStorage.getItem('swc_worlds_list_v5')) || []; } catch(e) { return []; } }
    export function saveWorldsList(list) { try { localStorage.setItem('swc_worlds_list_v5', JSON.stringify(list)); } catch(e) { console.warn('Could not save worlds list', e); } }
    export function clearUnsupportedWorldStorage(activeWorldId) {
        const worlds = getSavedWorlds();
        const validIds = new Set(worlds.map(w => w.id));
        if (activeWorldId) validIds.add(activeWorldId);
        for (let index = localStorage.length - 1; index >= 0; index--) {
            const key = localStorage.key(index);
            if (key && key.startsWith('swc_data_')) {
                const worldId = key.slice('swc_data_'.length);
                if (!validIds.has(worldId)) {
                    localStorage.removeItem(key);
                }
            }
        }
    }

    export function compressWorld(worldData) {
        if (!Array.isArray(worldData) || worldData.length === 0 || !Array.isArray(worldData[0])) return [];
        const width = worldData.length;
        const height = worldData[0].length;
        const compressed = [];
        let currentId = worldData[0][0];
        let count = 0;
        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const blockId = worldData[x][y];
                if (blockId === currentId) count++;
                else {
                    compressed.push(currentId, count);
                    currentId = blockId;
                    count = 1;
                }
            }
        }
        compressed.push(currentId, count);
        return compressed;
    }

    export function decompressWorld(compressed, width = WORLD_WIDTH, height = WORLD_HEIGHT) {
        if (!Array.isArray(compressed) || compressed.length === 0 || compressed.length % 2 !== 0) {
            return Array.from({ length: width }, () => Array(height).fill(IDS.AIR));
        }
        const restoredWorld = Array.from({ length: width }, () => new Array(height));
        let flatIndex = 0;
        const totalBlocks = width * height;
        for (let index = 0; index < compressed.length; index += 2) {
            const blockId = compressed[index];
            const count = compressed[index + 1];
            if (!Number.isInteger(blockId) || !Number.isInteger(count) || count < 1) continue;
            for (let offset = 0; offset < count; offset++) {
                if (flatIndex >= totalBlocks) break;
                const x = Math.floor(flatIndex / height);
                const y = flatIndex % height;
                restoredWorld[x][y] = blockId;
                flatIndex++;
            }
        }
        while (flatIndex < totalBlocks) {
            const x = Math.floor(flatIndex / height);
            const y = flatIndex % height;
            restoredWorld[x][y] = IDS.AIR;
            flatIndex++;
        }
        return restoredWorld;
    }

    export const MP_CHUNK_SIZE = 32;

    export function compressChunk(worldData, startX, startY, chunkW = MP_CHUNK_SIZE, chunkH = MP_CHUNK_SIZE) {
        if (!Array.isArray(worldData) || worldData.length === 0) return [];
        const compressed = [];
        let currentId = null;
        let count = 0;
        const maxW = Math.min(worldData.length, startX + chunkW);
        const maxH = Math.min(worldData[0]?.length || 0, startY + chunkH);
        for (let x = startX; x < maxW; x++) {
            for (let y = startY; y < maxH; y++) {
                const blockId = worldData[x]?.[y] ?? IDS.AIR;
                if (currentId === null) {
                    currentId = blockId;
                    count = 1;
                } else if (blockId === currentId) {
                    count++;
                } else {
                    compressed.push(currentId, count);
                    currentId = blockId;
                    count = 1;
                }
            }
        }
        if (count > 0 && currentId !== null) compressed.push(currentId, count);
        return compressed;
    }

    export function decompressChunkInto(compressed, targetWorld, startX, startY, chunkW = MP_CHUNK_SIZE, chunkH = MP_CHUNK_SIZE, worldMaxW = WORLD_WIDTH, worldMaxH = WORLD_HEIGHT) {
        if (!Array.isArray(compressed) || compressed.length % 2 !== 0 || !Array.isArray(targetWorld)) return;
        const maxW = Math.min(worldMaxW, startX + chunkW);
        const maxH = Math.min(worldMaxH, startY + chunkH);
        let curX = startX;
        let curY = startY;
        for (let i = 0; i < compressed.length; i += 2) {
            const blockId = compressed[i];
            let count = compressed[i + 1];
            while (count > 0 && curX < maxW) {
                if (!targetWorld[curX]) targetWorld[curX] = new Array(worldMaxH).fill(IDS.AIR);
                targetWorld[curX][curY] = blockId;
                count--;
                curY++;
                if (curY >= maxH) {
                    curY = startY;
                    curX++;
                }
            }
        }
    }

    export function isWorldVersion015(gameVersion, gameBuild) {
        if (!gameVersion && !gameBuild) return false;
        return gameVersion === '0.1.5' || gameBuild === 'webcraft2d-beta-0.1.5';
    }

    export function isWorldVersionCompatible(gameVersion, gameBuild) {
        if (gameVersion === GAME_VERSION && gameBuild === GAME_BUILD) return true;
        if (isWorldVersion015(gameVersion, gameBuild)) return true;
        return false;
    }

    export let pendingConvertWorldId = null;

    export function promptConvertWorld015(id) {
        const worlds = getSavedWorlds();
        const w = worlds.find(item => item.id === id);
        if (!w) {
            showToast('World not found.');
            return;
        }
        pendingConvertWorldId = id;
        const modal = typeof document !== 'undefined' ? document.getElementById('convert-world-modal') : null;
        if (!modal) {
            const proceed = confirm(`Convert World to Beta 0.1.6?\n\nWorld: "${w.name}"\n\nThis world was created in Beta 0.1.5. Converting will safely upgrade it to Beta 0.1.6 with smarter mob AI, door breaching, and combat mechanics while preserving all your structures and items.\n\nClick OK to Convert & Play, or Cancel to abort.`);
            if (proceed) {
                confirmConvertWorld015();
            }
            return;
        }
        const nameEl = document.getElementById('convert-world-name');
        const metaEl = document.getElementById('convert-world-meta');
        if (nameEl) nameEl.textContent = w.name;
        if (metaEl) {
            const sizeText = (w.worldSize || (w.worldWidth > 700 ? 'big' : 'small')).toUpperCase();
            const diffText = (w.difficulty || 'normal').toUpperCase();
            metaEl.textContent = `Day ${w.dayCount || 1} • ${sizeText} World • ${diffText} Difficulty`;
        }
        const backupBtn = document.getElementById('btn-convert-world-backup');
        if (backupBtn) {
            backupBtn.textContent = 'Download Backup';
            backupBtn.classList.remove('!text-emerald-400', '!border-emerald-500');
            backupBtn.classList.add('!text-white');
        }
        modal.classList.remove('hidden');
    }

    export function closeConvertWorldModal() {
        const modal = typeof document !== 'undefined' ? document.getElementById('convert-world-modal') : null;
        if (modal) modal.classList.add('hidden');
        pendingConvertWorldId = null;
    }

    export function confirmConvertWorld015() {
        if (!pendingConvertWorldId) return;
        const idToLoad = pendingConvertWorldId;
        closeConvertWorldModal();
        loadWorld(idToLoad, true);
    }

    export function exportBackup015Only() {
        if (!pendingConvertWorldId) return;
        const worlds = getSavedWorlds();
        const w = worlds.find(item => item.id === pendingConvertWorldId);
        if (w) {
            exportWorld(w.id, (w.name || 'world') + '_v0.1.5_backup');
            if (typeof showToast === 'function') {
                showToast('0.1.5 World backup exported!');
            }
            const backupBtn = document.getElementById('btn-convert-world-backup');
            if (backupBtn) {
                backupBtn.textContent = 'Backup Saved ✓';
                backupBtn.classList.remove('!text-white');
                backupBtn.classList.add('!text-emerald-400');
            }
        }
    }

    export function exportBackupAndConvert015() {
        if (!pendingConvertWorldId) return;
        const worlds = getSavedWorlds();
        const w = worlds.find(item => item.id === pendingConvertWorldId);
        if (w) {
            exportWorld(w.id, (w.name || 'world') + '_v0.1.5_backup');
            if (typeof showToast === 'function') {
                showToast('0.1.5 World backup exported!');
            }
        }
        confirmConvertWorld015();
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    export let currentWorldViewMode = typeof localStorage !== 'undefined' ? (localStorage.getItem('swc_worlds_view_mode') || 'grid') : 'grid';
    export let worldSearchQuery = '';

    export function setWorldViewMode(mode) {
        currentWorldViewMode = (mode === 'list') ? 'list' : 'grid';
        try { localStorage.setItem('swc_worlds_view_mode', currentWorldViewMode); } catch(e) {}
        renderWorldsList();
    }

    export function filterWorldsSearch(val) {
        worldSearchQuery = (val || '').trim().toLowerCase();
        renderWorldsList();
    }

    export function playWorldById(id) {
        const worlds = getSavedWorlds();
        const w = worlds.find(item => item.id === id);
        if (!w) {
            showToast('World not found.');
            return;
        }
        const isCurrentVersion = (w.gameVersion === GAME_VERSION && w.gameBuild === GAME_BUILD);
        const is015 = isWorldVersion015(w.gameVersion, w.gameBuild);
        const isCompatible = isCurrentVersion || is015;

        if (!isCompatible) {
            showToast(`Cannot play world '${w.name}': Incompatible version (Created in v${w.gameVersion || 'older'}, Client is v${GAME_VERSION}).`);
            return;
        }
        if (is015) {
            promptConvertWorld015(w.id);
        } else {
            loadWorld(w.id);
        }
    }

    export function sanitizeInventoryItem(item) {
        if (!item || typeof item !== 'object') return null;
        const validId = Number(item.id);
        if (isNaN(validId) || validId <= 0 || !ID_NAMES[validId]) {
            return null;
        }
        const sanitized = {
            id: validId,
            count: Math.max(1, Math.min(64, parseInt(item.count, 10) || 1))
        };
        if (item.durability !== undefined && item.durability !== null) {
            sanitized.durability = Number(item.durability);
        }
        if (item.maxDurability !== undefined && item.maxDurability !== null) {
            sanitized.maxDurability = Number(item.maxDurability);
        }
        if (item.isFist) sanitized.isFist = true;
        try {
            ensureToolDurability(sanitized);
        } catch(e) {}
        return sanitized;
    }

    export async function duplicateWorld(id) {
        const worlds = getSavedWorlds();
        const sourceWorld = worlds.find(w => w.id === id);
        if (!sourceWorld) return;

        const rawData = await getWorldData(id);
        if (!rawData) {
            showToast('Cannot duplicate world: save data missing.');
            return;
        }

        const newId = 'world_' + Date.now();
        const newName = `Copy of ${sourceWorld.name}`;

        try {
            const clonedData = typeof rawData === 'string' ? JSON.parse(rawData) : JSON.parse(JSON.stringify(rawData));
            await setWorldData(newId, clonedData);

            const sourceThumb = await getThumbnail(id);
            if (sourceThumb) {
                await setThumbnail(newId, sourceThumb);
            }

            const clonedWorld = {
                ...sourceWorld,
                id: newId,
                name: newName,
                lastPlayed: Date.now()
            };
            worlds.unshift(clonedWorld);
            saveWorldsList(worlds);
            renderWorldsList();
            showToast(`Duplicated "${sourceWorld.name}"!`);
        } catch (e) {
            console.error('Failed to duplicate world', e);
            showToast('Failed to duplicate world.');
        }
    }

    export function renameWorld(id) {
        const worlds = getSavedWorlds();
        const targetWorld = worlds.find(w => w.id === id);
        if (!targetWorld) return;

        const newName = prompt('Enter new world name:', targetWorld.name);
        if (newName && newName.trim() && newName.trim() !== targetWorld.name) {
            targetWorld.name = newName.trim().slice(0, 28);
            saveWorldsList(worlds);
            renderWorldsList();
            showToast(`World renamed to "${targetWorld.name}"`);
        }
    }

    export function renderWorldsList() {
        const listEl = document.getElementById('worlds-list');
        if (!listEl) return;
        listEl.innerHTML = '';

        // Update view mode toggle buttons state
        const btnGrid = document.getElementById('btn-view-grid');
        const btnList = document.getElementById('btn-view-list');
        if (btnGrid) {
            btnGrid.classList.toggle('is-on', currentWorldViewMode === 'grid');
            btnGrid.classList.toggle('is-off', currentWorldViewMode !== 'grid');
        }
        if (btnList) {
            btnList.classList.toggle('is-on', currentWorldViewMode === 'list');
            btnList.classList.toggle('is-off', currentWorldViewMode !== 'list');
        }

        let allWorlds = getSavedWorlds();
        let worlds = allWorlds.slice().sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0));

        // Filter by search query if any
        if (worldSearchQuery) {
            worlds = worlds.filter(w => (w.name || '').toLowerCase().includes(worldSearchQuery));
        }

        const summaryCountEl = document.getElementById('worlds-summary-count');
        if (summaryCountEl) {
            if (worldSearchQuery) {
                summaryCountEl.innerText = `${worlds.length} of ${allWorlds.length} Worlds Matching "${worldSearchQuery}"`;
            } else {
                summaryCountEl.innerText = `${allWorlds.length} World${allWorlds.length === 1 ? '' : 's'} Found`;
            }
        }

        if (worlds.length === 0) {
            if (allWorlds.length === 0) {
                listEl.innerHTML = `
                    <div class="worlds-empty-state">
                        <p class="worlds-empty-title">No worlds found</p>
                        <p class="worlds-empty-desc">Create your first 2D sandbox world to begin surviving!</p>
                        <button type="button" class="mc-btn btn-primary worlds-empty-btn" onclick="openNewWorldModal()">+ Create New World</button>
                    </div>
                `;
            } else {
                listEl.innerHTML = `
                    <div class="worlds-empty-state">
                        <p class="worlds-empty-title">No matching worlds found</p>
                        <p class="worlds-empty-desc">No worlds match "${worldSearchQuery}"</p>
                        <button type="button" class="mc-btn btn-secondary !w-auto !py-2 !px-6 !text-xl" onclick="document.getElementById('world-search-input').value = ''; filterWorldsSearch('');">Clear Search</button>
                    </div>
                `;
            }
            return;
        }

        if (currentWorldViewMode === 'grid') {
            const gridEl = document.createElement('div');
            gridEl.className = 'world-cards-grid';

            worlds.forEach(w => {
                const hasSaveData = hasWorldDataSync(w.id);
                const difficulty = (w.difficulty || 'normal').toLowerCase();
                const diffName = difficulty.toUpperCase();
                const sizeName = (w.worldSize || (w.worldWidth > 700 ? 'big' : 'small')).toUpperCase();
                const gameMode = (w.gameMode || 'survival').toLowerCase();
                const isCreative = gameMode === 'creative';
                const isCurrentVersion = (w.gameVersion === GAME_VERSION && w.gameBuild === GAME_BUILD);
                const is015 = isWorldVersion015(w.gameVersion, w.gameBuild);
                const isCompatible = isCurrentVersion || is015;

                let thumbUrl = w.thumbnail;
                if (!thumbUrl && typeof generateProceduralThumbnail === 'function') {
                    thumbUrl = generateProceduralThumbnail({
                        seed: w.seed || w.id,
                        biome: w.startingBiome || 'plains',
                        worldSize: w.worldSize || 'small',
                        mode: gameMode,
                        dayCount: w.dayCount || 1
                    });
                    w.thumbnail = thumbUrl;
                }

                const card = document.createElement('div');
                card.className = `world-card ${!isCompatible ? 'opacity-65' : ''}`;
                card.dataset.id = w.id;

                const escapedName = escapeHtml(w.name);
                card.innerHTML = `
                    <div class="world-card-thumb-wrap" onclick="playWorldById('${w.id}')" title="Play ${escapedName}">
                        ${thumbUrl ? `<img src="${thumbUrl}" alt="${escapedName}" class="world-card-thumb" loading="lazy">` : `<div class="w-full h-full bg-[#12161b] flex items-center justify-center text-gray-500 font-['VT323'] text-xl">No Preview</div>`}
                        <div class="world-card-play-overlay">
                            <div class="world-card-play-badge">
                                <svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering:pixelated;shape-rendering:crispEdges;"><polygon points="4,2 14,8 4,14" fill="#ffffff"/></svg>
                                PLAY WORLD
                            </div>
                        </div>
                    </div>
                    <div class="world-card-body">
                        <div class="flex items-center justify-between gap-1">
                            <h2 class="world-card-name" title="${escapedName}">${escapedName}</h2>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 my-0.5">
                            <span class="world-badge ${isCreative ? 'world-badge-mode-creative' : 'world-badge-mode'} font-['VT323']">${isCreative ? 'CREATIVE' : 'SURVIVAL'}</span>
                            <span class="world-badge font-['VT323'] bg-slate-700 text-slate-200">${sizeName}</span>
                            <span class="world-badge world-badge-difficulty-${difficulty} font-['VT323']">${diffName}</span>
                            <span class="world-badge ${isCurrentVersion ? 'world-badge-version' : (is015 ? 'world-badge-version !bg-emerald-900 !text-emerald-100 border border-emerald-500/50' : 'world-badge-version-invalid')} font-['VT323']">v${w.gameVersion || (is015 ? '0.1.5' : 'older')}</span>
                            ${is015 ? '<span class="world-badge font-[\'VT323\'] bg-amber-700/85 text-amber-100 border border-amber-500/50" title="Convert to Beta 0.1.6">CONVERTIBLE</span>' : ''}
                            ${!isCompatible ? '<span class="world-badge world-badge-version-invalid font-[\'VT323\']">INCOMPATIBLE</span>' : ''}
                            ${!hasSaveData ? '<span class="world-badge font-[\'VT323\'] bg-amber-700 text-amber-100" title="Save data missing">NO SAVE DATA</span>' : ''}
                        </div>
                        <p class="text-sm font-['VT323'] text-gray-300 leading-tight">
                            Day ${w.dayCount || 1} • Last played ${w.lastPlayed ? new Date(w.lastPlayed).toLocaleDateString() : 'Recently'}
                        </p>
                        <div class="world-card-actions">
                            <button type="button" class="mc-btn btn-primary !w-auto !py-1 !px-3 !text-lg !m-0 flex items-center gap-1" onclick="playWorldById('${w.id}')" title="Play World">
                                ▶ Play
                            </button>
                            <div class="flex items-center gap-1">
                                <button type="button" class="mc-btn btn-secondary !w-8 !h-8 !p-0 !text-base !m-0 flex items-center justify-center" onclick="renameWorld('${w.id}')" title="Rename World">
                                    <svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering:pixelated;shape-rendering:crispEdges;"><polygon points="12,1 15,4 6,13 3,13 3,10" fill="#f8fafc"/><rect x="1" y="15" width="14" height="1" fill="#94a3b8"/></svg>
                                </button>
                                <button type="button" class="mc-btn btn-secondary !w-8 !h-8 !p-0 !text-base !m-0 flex items-center justify-center" onclick="duplicateWorld('${w.id}')" title="Duplicate World (Clone)">
                                    <svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="5" y="2" width="9" height="9" fill="none" stroke="#f8fafc" stroke-width="1.5"/><rect x="2" y="5" width="9" height="9" fill="#38bdf8"/></svg>
                                </button>
                                <button type="button" class="mc-btn btn-secondary !w-8 !h-8 !p-0 !text-base !m-0 flex items-center justify-center" onclick="exportWorld('${w.id}', '${escapedName}')" title="Export World JSON">
                                    <svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering:pixelated;shape-rendering:crispEdges;"><path d="M8 2v8m-3-3l3 3 3-3M2 13h12" stroke="#f8fafc" stroke-width="1.5" fill="none"/></svg>
                                </button>
                                <button type="button" class="mc-btn !w-8 !h-8 !p-0 !text-base !m-0 !bg-red-700 hover:!bg-red-600 !text-white flex items-center justify-center" onclick="deleteWorld('${w.id}')" title="Delete World">
                                    <svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="4" y="2" width="8" height="2" fill="#ffffff"/><rect x="3" y="4" width="10" height="10" fill="#ffffff"/><rect x="5" y="6" width="2" height="6" fill="#dc2626"/><rect x="9" y="6" width="2" height="6" fill="#dc2626"/></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                gridEl.appendChild(card);
            });
            listEl.appendChild(gridEl);
        } else {
            // List view mode: compact rows
            const rowsWrap = document.createElement('div');
            rowsWrap.className = 'flex flex-col gap-2 w-full';

            worlds.forEach(w => {
                const hasSaveData = hasWorldDataSync(w.id);
                const difficulty = (w.difficulty || 'normal').toLowerCase();
                const diffName = difficulty.toUpperCase();
                const sizeName = (w.worldSize || (w.worldWidth > 700 ? 'big' : 'small')).toUpperCase();
                const gameMode = (w.gameMode || 'survival').toLowerCase();
                const isCreative = gameMode === 'creative';
                const isCurrentVersion = (w.gameVersion === GAME_VERSION && w.gameBuild === GAME_BUILD);
                const is015 = isWorldVersion015(w.gameVersion, w.gameBuild);
                const isCompatible = isCurrentVersion || is015;

                let thumbUrl = w.thumbnail;
                if (!thumbUrl && typeof generateProceduralThumbnail === 'function') {
                    thumbUrl = generateProceduralThumbnail({
                        seed: w.seed || w.id,
                        biome: w.startingBiome || 'plains',
                        worldSize: w.worldSize || 'small',
                        mode: gameMode,
                        dayCount: w.dayCount || 1
                    });
                    w.thumbnail = thumbUrl;
                }

                const row = document.createElement('div');
                row.className = `world-row flex items-center justify-between gap-3 p-2.5 cursor-pointer ${!isCompatible ? 'opacity-70' : ''}`;
                row.tabIndex = 0;
                row.setAttribute('role', 'button');

                const escapedName = escapeHtml(w.name);
                row.innerHTML = `
                    <div class="flex items-center gap-3 min-w-0 flex-1" onclick="playWorldById('${w.id}')">
                        <div class="w-20 h-12 bg-[#090d16] border-2 border-[#46515a] overflow-hidden shrink-0 shadow">
                            ${thumbUrl ? `<img src="${thumbUrl}" alt="${escapedName}" class="w-full h-full object-cover pixelated" loading="lazy">` : `<div class="w-full h-full flex items-center justify-center font-['VT323'] text-xs text-gray-500">No Art</div>`}
                        </div>
                        <div class="flex flex-col min-w-0 flex-1">
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="world-name text-2xl font-bold font-['VT323'] leading-none truncate">${escapedName}</span>
                                <span class="world-badge ${isCreative ? 'world-badge-mode-creative' : 'world-badge-mode'} font-['VT323']">${isCreative ? 'CREATIVE' : 'SURVIVAL'}</span>
                                <span class="world-badge font-['VT323'] bg-slate-700 text-slate-200">${sizeName}</span>
                                <span class="world-badge world-badge-difficulty-${difficulty} font-['VT323']">${diffName}</span>
                                <span class="world-badge ${isCurrentVersion ? 'world-badge-version' : (is015 ? 'world-badge-version !bg-emerald-900 !text-emerald-100 border border-emerald-500/50' : 'world-badge-version-invalid')} font-['VT323']">v${w.gameVersion || (is015 ? '0.1.5' : 'older')}</span>
                                ${is015 ? '<span class="world-badge font-[\'VT323\'] bg-amber-700/85 text-amber-100 border border-amber-500/50">CONVERTIBLE</span>' : ''}
                                ${!isCompatible ? '<span class="world-badge world-badge-version-invalid font-[\'VT323\']">INCOMPATIBLE</span>' : ''}
                                ${!hasSaveData ? '<span class="world-badge font-[\'VT323\'] bg-amber-700 text-amber-100">NO SAVE DATA</span>' : ''}
                            </div>
                            <p class="world-meta text-lg font-['VT323'] font-bold mt-0.5 text-gray-300">
                                Day ${w.dayCount || 1} • Last played ${w.lastPlayed ? new Date(w.lastPlayed).toLocaleString() : 'Recently'}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0" onclick="event.stopPropagation()">
                        <button type="button" class="mc-btn btn-primary !w-auto !py-1 !px-3 !text-lg !m-0" onclick="playWorldById('${w.id}')" title="Play"><svg viewBox="0 0 16 16" width="12" height="12" style="image-rendering:pixelated;shape-rendering:crispEdges;" xmlns="http://www.w3.org/2000/svg"><polygon points="3,1 14,8 3,15" fill="#ffffff"/></svg></button>
                        <button type="button" class="mc-btn btn-secondary !w-9 !h-8 !p-0 !text-sm !m-0 flex items-center justify-center" onclick="renameWorld('${w.id}')" title="Rename"><svg viewBox="0 0 16 16" width="12" height="12" style="image-rendering:pixelated;shape-rendering:crispEdges;" xmlns="http://www.w3.org/2000/svg"><polygon points="12,1 15,4 6,13 3,13 3,10" fill="#f8fafc"/><rect x="1" y="15" width="14" height="1" fill="#94a3b8"/></svg></button>
                        <button type="button" class="mc-btn btn-secondary !w-9 !h-8 !p-0 !text-sm !m-0 flex items-center justify-center" onclick="duplicateWorld('${w.id}')" title="Duplicate"><svg viewBox="0 0 16 16" width="12" height="12" style="image-rendering:pixelated;shape-rendering:crispEdges;" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="7" height="10" fill="#64748b"/><rect x="6" y="1" width="7" height="10" fill="#cbd5e1"/></svg></button>
                        <button type="button" class="mc-btn btn-secondary !w-9 !h-8 !p-0 !text-sm !m-0 flex items-center justify-center" onclick="exportWorld('${w.id}', '${escapedName}')" title="Export"><svg viewBox="0 0 16 16" width="12" height="12" style="image-rendering:pixelated;shape-rendering:crispEdges;" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="1" width="2" height="8" fill="#ffffff"/><polygon points="4,9 12,9 8,14" fill="#ffffff"/></svg></button>
                        <button type="button" class="mc-btn !w-9 !h-8 !p-0 !text-sm !m-0 !bg-red-700 hover:!bg-red-600 !text-white flex items-center justify-center" onclick="deleteWorld('${w.id}')" title="Delete"><svg viewBox="0 0 16 16" width="12" height="12" style="image-rendering:pixelated;shape-rendering:crispEdges;" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="2" height="2" fill="#ffffff"/><rect x="4" y="4" width="2" height="2" fill="#ffffff"/><rect x="6" y="6" width="4" height="4" fill="#ffffff"/><rect x="10" y="4" width="2" height="2" fill="#ffffff"/><rect x="12" y="2" width="2" height="2" fill="#ffffff"/><rect x="4" y="10" width="2" height="2" fill="#ffffff"/><rect x="2" y="12" width="2" height="2" fill="#ffffff"/><rect x="10" y="10" width="2" height="2" fill="#ffffff"/><rect x="12" y="12" width="2" height="2" fill="#ffffff"/></svg></button>
                    </div>
                `;
                rowsWrap.appendChild(row);
            });
            listEl.appendChild(rowsWrap);
        }
    }

    export function openNewWorldModal() {
        const modal = document.getElementById('new-world-modal');
        if (!modal) return;
        modal.classList.remove('hidden');

        // Reset to General tab
        switchCreateWorldTab('general');

        // Reset name
        const nameInput = document.getElementById('new-world-name');
        if (nameInput) {
            nameInput.value = 'New World';
            nameInput.focus();
        }

        // Reset game mode
        selectGameMode('survival');

        // Reset difficulty
        selectDifficulty('normal');

        // Reset world size
        selectWorldSize('small');

        // Reset seed
        const seedInput = document.getElementById('new-world-seed');
        if (seedInput) {
            seedInput.value = '';
        }

        // Reset starting biome & world generation presets
        selectStartingBiome('plains');
        selectTerrainPreset('standard');
        selectCaveDensity('normal');
        selectWeatherPreset('dynamic');

        // Reset toggle checkboxes
        const resetToggle = (chkId, btnId, defaultVal) => {
            const chk = document.getElementById(chkId);
            if (chk) {
                chk.checked = defaultVal;
                updateToggleBtnState(btnId, defaultVal);
            }
        };

        resetToggle('new-world-starter-items', 'btn-new-world-starter-items', true);
        resetToggle('new-world-keep-inventory', 'btn-new-world-keep-inventory', true);
        resetToggle('new-world-day-cycle', 'btn-new-world-day-cycle', true);
        resetToggle('new-world-mob-spawning', 'btn-new-world-mob-spawning', true);
        resetToggle('new-world-hunger-depletion', 'btn-new-world-hunger-depletion', true);
        resetToggle('new-world-allow-cheats', 'btn-new-world-allow-cheats', false);
        resetToggle('new-world-bonus-chest', 'btn-new-world-bonus-chest', true);
        resetToggle('new-world-natural-regen', 'btn-new-world-natural-regen', true);

        updateNewWorldAchievementWarning();
        updateCreateWorldPreview();
    }

    export function closeNewWorldModal() {
        const modal = document.getElementById('new-world-modal');
        if (modal) modal.classList.add('hidden');
        releaseMenuFocusToGame();
    }

    export function spawnBonusChest(spawn) {
        const curSurfaces = (typeof window !== 'undefined' && window.surfaceHeights) ? window.surfaceHeights : surfaceHeights;
        const curWorld = (typeof window !== 'undefined' && window.world) ? window.world : world;
        const curChests = (typeof window !== 'undefined' && window.chests) ? window.chests : chests;
        if (!curWorld || !curSurfaces) return;

        const spawnTileX = Math.floor(spawn.x / TILE_SIZE);
        const chestTileX = Math.max(5, Math.min(WORLD_WIDTH - 6, spawnTileX + 3));
        const surfaceY = (curSurfaces[chestTileX] !== undefined) ? curSurfaces[chestTileX] : Math.floor(WORLD_HEIGHT / 2);
        const chestTileY = surfaceY - 1;

        if (chestTileY > 2 && curWorld[chestTileX]) {
            curWorld[chestTileX][chestTileY] = IDS.CHEST;
            
            // Place torches beside chest if air
            if (curWorld[chestTileX - 1] && curWorld[chestTileX - 1][chestTileY] === IDS.AIR) {
                curWorld[chestTileX - 1][chestTileY] = IDS.TORCH;
            }
            if (curWorld[chestTileX + 1] && curWorld[chestTileX + 1][chestTileY] === IDS.AIR) {
                curWorld[chestTileX + 1][chestTileY] = IDS.TORCH;
            }

            const chestKey = `${chestTileX}_${chestTileY}`;
            const bonusItems = new Array(27).fill(null);
            bonusItems[0] = { id: IDS.STONE_PICKAXE, count: 1, durability: TOOL_DURABILITY[IDS.STONE_PICKAXE] || 131, maxDurability: TOOL_DURABILITY[IDS.STONE_PICKAXE] || 131 };
            bonusItems[1] = { id: IDS.STONE_AXE, count: 1, durability: TOOL_DURABILITY[IDS.STONE_AXE] || 131, maxDurability: TOOL_DURABILITY[IDS.STONE_AXE] || 131 };
            bonusItems[2] = { id: IDS.APPLE, count: 6 };
            bonusItems[3] = { id: IDS.BREAD, count: 4 };
            bonusItems[4] = { id: IDS.WOOD, count: 16 };
            bonusItems[5] = { id: IDS.TORCH, count: 12 };
            bonusItems[6] = { id: IDS.SAPLING, count: 4 };
            bonusItems[7] = { id: IDS.SEEDS, count: 6 };
            bonusItems[8] = { id: IDS.RAW_PORKCHOP, count: 3 };

            curChests.set(chestKey, { items: bonusItems });
        }
    }

    export function confirmCreateWorld() {
        let name = document.getElementById('new-world-name')?.value.trim() || "New World";
        let seedStr = document.getElementById('new-world-seed')?.value.trim() || '';

        let chosenSize = 'small';
        const activeSizeBtn = document.querySelector('#world-size-selector button.active');
        if (activeSizeBtn && activeSizeBtn.dataset && activeSizeBtn.dataset.size) {
            chosenSize = activeSizeBtn.dataset.size;
        } else if (typeof window !== 'undefined' && window.selectedWorldSizeChoice) {
            chosenSize = window.selectedWorldSizeChoice;
        } else if (selectedWorldSizeChoice) {
            chosenSize = selectedWorldSizeChoice;
        }
        selectedWorldSizeChoice = (chosenSize === 'big') ? 'big' : 'small';
        if (typeof window !== 'undefined') window.selectedWorldSizeChoice = selectedWorldSizeChoice;

        const chosenGameMode = selectedGameModeChoice || 'survival';
        const chosenBiome = normalizeBiomeKey(selectedStartingBiomeChoice || 'plains');
        const chosenTerrainPreset = selectedTerrainPresetChoice || 'standard';
        const chosenCaveDensity = selectedCaveDensityChoice || 'normal';
        const chosenWeatherPreset = selectedWeatherPresetChoice || 'dynamic';

        closeNewWorldModal();
        
        isMultiplayer = false;
        currentWorldId = 'world_' + Date.now();
        if (typeof setEngineCurrentWorldId === 'function') setEngineCurrentWorldId(currentWorldId);
        setPlayerTalkedToKael(false);
        currentDifficulty = selectedDiffChoice;
        if (typeof setEngineCurrentDifficulty === 'function') setEngineCurrentDifficulty(currentDifficulty);
        if (typeof window !== 'undefined') window.currentDifficulty = currentDifficulty;
        setWorldDimensions(selectedWorldSizeChoice);

        let starterItems = document.getElementById('new-world-starter-items')?.checked ?? true;
        keepInventory = currentDifficulty !== 'hardcore' && (document.getElementById('new-world-keep-inventory')?.checked ?? true);
        const dayCycle = document.getElementById('new-world-day-cycle')?.checked ?? true;
        const mobSpawning = document.getElementById('new-world-mob-spawning')?.checked ?? true;
        const hungerDepletion = document.getElementById('new-world-hunger-depletion')?.checked ?? true;
        const allowCheats = document.getElementById('new-world-allow-cheats')?.checked ?? (chosenGameMode === 'creative');
        const bonusChest = document.getElementById('new-world-bonus-chest')?.checked ?? true;
        const naturalRegen = document.getElementById('new-world-natural-regen')?.checked ?? true;

        currentWorldAchievementsEnabled = (!starterItems && !keepInventory && chosenGameMode !== 'creative' && !allowCheats);

        // Calculate numeric seed from seedStr or roll random
        let seedVal = seedStr.trim();
        if (!seedVal) {
            seedVal = String(Math.floor(Math.random() * 900000000 + 100000000));
        }
        let numericSeed = parseInt(seedVal, 10);
        if (isNaN(numericSeed)) {
            numericSeed = 0;
            for (let i = 0; i < seedVal.length; i++) {
                numericSeed = ((numericSeed << 5) - numericSeed) + seedVal.charCodeAt(i);
                numericSeed |= 0;
            }
            numericSeed = Math.abs(numericSeed);
        }

        // Generate procedural thumbnail
        let initialThumbnail = null;
        if (typeof generateProceduralThumbnail === 'function') {
            initialThumbnail = generateProceduralThumbnail({
                seed: seedVal,
                biome: chosenBiome,
                worldSize: selectedWorldSizeChoice,
                mode: chosenGameMode,
                terrainPreset: chosenTerrainPreset,
                weatherPreset: chosenWeatherPreset,
                dayCount: 1
            });
        }

        let worlds = getSavedWorlds();
        worlds.push({
            id: currentWorldId,
            name: name,
            difficulty: currentDifficulty,
            worldSize: currentWorldSize,
            worldWidth: WORLD_WIDTH,
            worldHeight: WORLD_HEIGHT,
            gameMode: chosenGameMode,
            startingBiome: chosenBiome,
            terrainPreset: chosenTerrainPreset,
            caveDensity: chosenCaveDensity,
            weatherPreset: chosenWeatherPreset,
            seed: seedVal,
            starterItems,
            keepInventory,
            dayCycle,
            mobSpawning,
            hungerDepletion,
            allowCheats,
            bonusChest,
            naturalRegen,
            achievementsEnabled: currentWorldAchievementsEnabled,
            gameVersion: GAME_VERSION,
            gameBuild: GAME_BUILD,
            lastPlayed: Date.now(),
            dayCount: 1,
            thumbnail: initialThumbnail
        });
        saveWorldsList(worlds);
        importWaypointsState([], currentWorldId);
        startSessionTimer();
        resetBiomeBannerHistory();
        if (typeof window !== 'undefined') {
            window.worldGenOptions = { startingBiome: chosenBiome, terrainPreset: chosenTerrainPreset, caveDensity: chosenCaveDensity, weatherPreset: chosenWeatherPreset };
            if (window.weatherSystem && typeof window.weatherSystem.setPreset === 'function') {
                try { window.weatherSystem.setPreset(chosenWeatherPreset); } catch (e) {}
            }
        }
        
        generateWorld(numericSeed, currentWorldSize, {
            startingBiome: chosenBiome,
            terrainPreset: chosenTerrainPreset,
            caveDensity: chosenCaveDensity
        });
        if (typeof window !== 'undefined' && window.world) world = window.world;
        if (typeof window !== 'undefined' && window.surfaceHeights) surfaceHeights = window.surfaceHeights;
        if (typeof window !== 'undefined' && window.fluids) {
            fluids = window.fluids;
            if (typeof setEngineFluids === 'function') setEngineFluids(fluids);
        }
        if (typeof setEngineWorld === 'function') setEngineWorld(world);
        if (typeof setEngineSurfaceHeights === 'function') setEngineSurfaceHeights(surfaceHeights);
        if (typeof window !== 'undefined' && window.nonCollidableTreeWood) {
            nonCollidableTreeWood = window.nonCollidableTreeWood;
        }
        if (typeof setEngineNonCollidableTreeWood === 'function') {
            setEngineNonCollidableTreeWood(nonCollidableTreeWood);
        }
        
        const spawn = getInitialSpawnPoint();
        if (!player) player = (typeof window !== 'undefined' && window.player) ? window.player : new Player(spawn.x, spawn.y);
        player.x = spawn.x; player.y = spawn.y;
        player.fallStartY = spawn.y;
        player.isGrounded = true;
        player.health = player.maxHealth; player.hunger = 20; player.exhaustion = 0; player.oxygen = player.maxOxygen;
        player.poisonTimer = 0;
        player.isDead = false; player.vy = 0; player.vx = 0; player.damageCooldown = 60;
        if (typeof setEnginePlayer === 'function') setEnginePlayer(player);
        
        entities = []; furnaces = []; jukeboxes = []; timeOfDay = 0.02; dayCount = 1; frameCount = 0;
        if (typeof RiftExplorerSpawner !== 'undefined' && RiftExplorerSpawner.initNewWorld) RiftExplorerSpawner.initNewWorld();
        if (typeof setEngineFurnaces === 'function') setEngineFurnaces([]);
        if (typeof window !== 'undefined') window.furnaces = [];
        if (typeof setEngineJukeboxes === 'function') setEngineJukeboxes([]);
        if (typeof window !== 'undefined') window.jukeboxes = [];
        if (typeof jukebox !== 'undefined' && jukebox.stop) jukebox.stop();
        if (typeof setEngineTimeOfDay === 'function') setEngineTimeOfDay(0.02);
        if (typeof setEngineDayCount === 'function') setEngineDayCount(1);
        if (typeof setEngineFrameCount === 'function') setEngineFrameCount(0);
        if (typeof window !== 'undefined') {
            window.timeOfDay = 0.02;
            window.dayCount = 1;
            window.frameCount = 0;
        }
        const targetInitialAnimals = getMaxAnimals();
        const centerSpawnX = Math.floor(spawn.x / TILE_SIZE);
        const curSurfaces = (typeof window !== 'undefined' && window.surfaceHeights && window.surfaceHeights.length === WORLD_WIDTH) ? window.surfaceHeights : ((surfaceHeights && surfaceHeights.length === WORLD_WIDTH) ? surfaceHeights : []);
        const curWorld = (typeof window !== 'undefined' && window.world && window.world.length === WORLD_WIDTH) ? window.world : (world || []);
        
        let pigeonCount = 0;
        const targetPigeons = 11;
        const nearCount = Math.round(targetInitialAnimals * 0.62); // ~25 near player
        let spawnAttempts = 0;

        while (entities.length < targetInitialAnimals && spawnAttempts < 450) {
            spawnAttempts++;
            const isNear = entities.length < nearCount;
            let rx;
            if (isNear) {
                // Bigger chunk near the player (8 to 48 tiles away)
                const dist = 8 + Math.floor(Math.random() * 41);
                const side = Math.random() > 0.5 ? 1 : -1;
                rx = centerSpawnX + side * dist;
            } else {
                // Rest distributed across the wider world
                rx = Math.floor(15 + Math.random() * (WORLD_WIDTH - 30));
                if (Math.abs(rx - centerSpawnX) < 20) continue;
            }
            if (rx < 5 || rx >= WORLD_WIDTH - 5) continue;

            let ry = curSurfaces[rx] !== undefined ? curSurfaces[rx] : Math.floor(WORLD_HEIGHT / 2);
            if (ry < WORLD_HEIGHT && curWorld[rx] && (curWorld[rx][ry] === IDS.GRASS || curWorld[rx][ry] === IDS.SNOW || curWorld[rx][ry] === IDS.DIRT)) {
                if (curWorld[rx][ry - 1] !== IDS.AIR || curWorld[rx][ry - 2] !== IDS.AIR) continue;
                if (typeof isWater === 'function' && (isWater(rx, ry) || isWater(rx, ry - 1) || isWater(rx, ry - 2))) continue;
                if (typeof isLava === 'function' && (isLava(rx, ry) || isLava(rx, ry - 1) || isLava(rx, ry - 2))) continue;
                if (typeof getFluid === 'function' && (getFluid(rx, ry) || getFluid(rx, ry - 1) || getFluid(rx, ry - 2))) continue;

                const isJungle = typeof getActiveBiomeAt === 'function' && getActiveBiomeAt(rx) === 'jungle';
                const isVillage = typeof getActiveBiomeAt === 'function' && getActiveBiomeAt(rx) === 'village';
                const CatClass = typeof Cat !== 'undefined' ? Cat : (typeof window !== 'undefined' ? window.Cat : null);
                if (isVillage && CatClass && Math.random() < 0.65) {
                    const cat = new CatClass(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    entities.push(cat);
                } else if (isJungle && Math.random() < 0.70) {
                    const parrot = new Parrot(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    entities.push(parrot);
                } else if (pigeonCount < targetPigeons && Math.random() < 0.35) {
                    const p1 = new Pigeon(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    entities.push(p1);
                    pigeonCount++;
                    if (Math.random() < 0.45 && pigeonCount < 12 && entities.length < targetInitialAnimals) {
                        const p2 = new Pigeon(rx * TILE_SIZE + 16, (ry - 2) * TILE_SIZE);
                        p1.partner = p2;
                        p2.partner = p1;
                        entities.push(p2);
                        pigeonCount++;
                    }
                } else {
                    let roll = Math.random();
                    let animal;
                    if (roll < 0.25) animal = new Sheep(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    else if (roll < 0.50) animal = new Pig(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    else if (roll < 0.75) animal = new Cow(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    else animal = new Chicken(rx * TILE_SIZE, (ry - 2) * TILE_SIZE);
                    entities.push(animal);
                }
            }
        }

        // Guaranteed Village Cats
        const CatClass = typeof Cat !== 'undefined' ? Cat : (typeof window !== 'undefined' ? window.Cat : null);
        const curBiomes = (typeof worldBiomes !== 'undefined' && worldBiomes) ? worldBiomes : ((typeof window !== 'undefined' && window.worldBiomes) ? window.worldBiomes : null);
        if (curBiomes && CatClass) {
            let vStart = curBiomes.indexOf('village');
            let vEnd = curBiomes.lastIndexOf('village');
            if (vStart !== -1 && vEnd !== -1) {
                let vMid = Math.floor((vStart + vEnd) / 2);
                let catY1 = (curSurfaces[vMid - 4] || Math.floor(WORLD_HEIGHT / 2)) - 2;
                let catY2 = (curSurfaces[vMid + 6] || Math.floor(WORLD_HEIGHT / 2)) - 2;
                entities.push(new CatClass((vMid - 4) * TILE_SIZE, catY1 * TILE_SIZE, 0));
                entities.push(new CatClass((vMid + 6) * TILE_SIZE, catY2 * TILE_SIZE, 1));
            }
        }

        if (typeof setEngineEntities === 'function') setEngineEntities(entities);
        inventory.fill(null);
        equippedArmor = [null, null, null, null];
        if (typeof setEngineInventory === 'function') setEngineInventory(inventory);
        if (typeof setEngineEquippedArmor === 'function') setEngineEquippedArmor(equippedArmor);
        chests = new Map();
        if (typeof setEngineChests === 'function') setEngineChests(chests);
        if (typeof window !== 'undefined') window.chests = chests;

        // Bonus Chest Spawn
        if (bonusChest) {
            spawnBonusChest(spawn);
        }

        // Creative Mode and Dev Cheats Setup
        if (chosenGameMode === 'creative') {
            window.devCheats = window.devCheats || {};
            window.devCheats.godMode = true;
            window.devCheats.noclip = true;
            window.devCheats.instantMine = true;
            window.devCheats.infiniteOxygen = true;
            window.devCheats.infiniteHunger = true;
        } else if (!allowCheats) {
            if (window.devCheats) {
                window.devCheats.godMode = false;
                window.devCheats.noclip = false;
                window.devCheats.instantMine = false;
            }
        }

        if (starterItems) {
            giveItem(IDS.WOOD_AXE, 1); giveItem(IDS.WOOD_PICKAXE, 1); giveItem(IDS.WOOD, 32); giveItem(IDS.RAW_PORKCHOP, 5); giveItem(IDS.TORCH, 16); giveItem(IDS.SAPLING, 4);
        }
        updateArmorUI();
        updateHudArmorBar();
        const saved = saveCurrentWorld();
        if (!saved) {
            let curWorlds = getSavedWorlds().filter(w => w.id !== currentWorldId);
            saveWorldsList(curWorlds);
            showToast('Warning: Could not save world data to browser storage. Storage quota may be full.');
        }
        
        const quitLabel = document.getElementById('quit-to-menu-label');
        if (quitLabel) quitLabel.textContent = "Main Menu";
        document.getElementById('room-indicator').classList.add('hidden');

        const isFirstTime = typeof localStorage !== 'undefined' && !localStorage.getItem('webcraft_tutorial_seen');
        if (isFirstTime) {
            openTutorialModal(0, {
                onboarding: true,
                onComplete: () => {
                    const loadingScreen = document.getElementById('loading-screen');
                    if (loadingScreen) loadingScreen.classList.add('hidden');
                    if (typeof hideSingleplayerLoading === 'function') hideSingleplayerLoading();
                    startGameplay();
                }
            });
        } else {
            releaseMenuFocusToGame();
            startGameplay();
        }
    }

    export function saveCurrentWorld(forceSaveMp = false) {
        if (!currentWorldId && typeof window !== 'undefined' && window.currentWorldId) {
            currentWorldId = window.currentWorldId;
        }
        if((isMultiplayer && !forceSaveMp) || !currentWorldId) return false;
        const liveTimeOfDay = (typeof window !== 'undefined' && typeof window.timeOfDay === 'number') ? window.timeOfDay : timeOfDay;
        const liveDayCount = (typeof window !== 'undefined' && typeof window.dayCount === 'number') ? window.dayCount : dayCount;
        const liveFrameCount = (typeof window !== 'undefined' && typeof window.frameCount === 'number') ? window.frameCount : frameCount;
        timeOfDay = liveTimeOfDay;
        dayCount = liveDayCount;
        frameCount = liveFrameCount;

        let worlds = getSavedWorlds();
        let wInfo = worlds.find(w => w.id === currentWorldId);
        if(wInfo) {
            wInfo.lastPlayed = Date.now();
            wInfo.dayCount = liveDayCount;
            wInfo.timeOfDay = liveTimeOfDay;
            wInfo.difficulty = currentDifficulty;
            wInfo.gameVersion = GAME_VERSION;
            wInfo.gameBuild = GAME_BUILD;
            wInfo.achievementsEnabled = currentWorldAchievementsEnabled;
            const cv = (typeof document !== 'undefined') ? document.getElementById('gameCanvas') : null;
            if (cv && typeof captureWorldThumbnail === 'function') {
                try {
                    const snap = captureWorldThumbnail(cv);
                    if (snap) {
                        wInfo.thumbnail = snap;
                        setThumbnail(currentWorldId, snap).catch(() => {});
                    }
                } catch(e) {
                    console.warn('Failed to capture world thumbnail', e);
                }
            }
        }
        
        const liveWorld = (typeof window !== 'undefined' && window.world) ? window.world : world;
        const liveBgWorld = (typeof window !== 'undefined' && window.bgWorld) ? window.bgWorld : bgWorld;
        const livePlayer = (typeof window !== 'undefined' && window.player) ? window.player : player;
        const liveEntities = (typeof window !== 'undefined' && Array.isArray(window.entities)) ? window.entities : entities;
        const liveInventory = (typeof window !== 'undefined' && Array.isArray(window.inventory)) ? window.inventory : inventory;
        const liveEquippedArmor = (typeof window !== 'undefined' && Array.isArray(window.equippedArmor)) ? window.equippedArmor : equippedArmor;

        const safeMapToEntries = (m) => {
            if (!m) return {};
            if (m instanceof Map) {
                const obj = {};
                for (const [k, v] of m.entries()) {
                    if (v && Array.isArray(v.items)) {
                        obj[k] = { items: [...v.items] };
                    } else if (Array.isArray(v)) {
                        obj[k] = { items: [...v] };
                    } else if (v && typeof v === 'object') {
                        obj[k] = { ...v };
                    } else {
                        obj[k] = v;
                    }
                }
                return obj;
            }
            if (typeof m === 'object') {
                const obj = {};
                for (const [k, v] of Object.entries(m)) {
                    if (v && Array.isArray(v.items)) {
                        obj[k] = { items: [...v.items] };
                    } else if (Array.isArray(v)) {
                        obj[k] = { items: [...v] };
                    } else if (v && typeof v === 'object') {
                        obj[k] = { ...v };
                    } else {
                        obj[k] = v;
                    }
                }
                return obj;
            }
            return {};
        };
        const safeSetToArray = (s) => {
            if (!s) return [];
            if (s instanceof Set || Array.isArray(s)) return [...s];
            return [];
        };

        let saveData = {
            worldSize: currentWorldSize, worldWidth: WORLD_WIDTH, worldHeight: WORLD_HEIGHT,
            worldRle: compressWorld(liveWorld), bgWorldRle: compressWorld(liveBgWorld),
            fluids: safeMapToEntries((typeof window !== 'undefined' && window.fluids) ? window.fluids : fluids),
            timeOfDay: liveTimeOfDay, dayCount: liveDayCount, frameCount: liveFrameCount,
            difficulty: currentDifficulty, keepInventory, achievementsEnabled: currentWorldAchievementsEnabled,
            gameVersion: GAME_VERSION, gameBuild: GAME_BUILD,
            player: livePlayer ? {
                x: livePlayer.x, y: livePlayer.y,
                health: livePlayer.health, hunger: livePlayer.hunger,
                exhaustion: livePlayer.exhaustion, oxygen: livePlayer.oxygen,
                poisonTimer: livePlayer.poisonTimer || 0, facingRight: livePlayer.facingRight
            } : { x: 50 * TILE_SIZE, y: 50 * TILE_SIZE, health: 20, hunger: 20, exhaustion: 0, oxygen: 20, poisonTimer: 0, facingRight: true },
            inventory: liveInventory, equippedArmor: liveEquippedArmor,
            furnaces: (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : (Array.isArray(furnaces) ? furnaces : []),
            jukeboxes: (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : (Array.isArray(jukeboxes) ? jukeboxes : []),
            chests: safeMapToEntries((typeof window !== 'undefined' && window.chests) ? window.chests : chests),
            signs: safeMapToEntries((typeof window !== 'undefined' && window.signs) ? window.signs : signs),
            kaelTalked: typeof hasPlayerTalkedToKael === 'function' ? hasPlayerTalkedToKael() : false,
            riftSpawner: (typeof RiftExplorerSpawner !== 'undefined' && RiftExplorerSpawner.saveState) ? RiftExplorerSpawner.saveState() : null,
            worldBiomes: (typeof worldBiomes !== 'undefined' && Array.isArray(worldBiomes)) ? worldBiomes : ((typeof window !== 'undefined' && Array.isArray(window.worldBiomes)) ? window.worldBiomes : null),
            waypoints: exportWaypointsState(),
            codex: getCodexSaveState(),
            bounties: getBountiesSaveState(),
            careerStats: exportCareerStats(),
            weatherPreset: wInfo?.weatherPreset || selectedWeatherPresetChoice || 'dynamic',
            saplingGrowthQueue: safeMapToEntries((typeof window !== 'undefined' && window.saplingGrowthQueue) ? window.saplingGrowthQueue : saplingGrowthQueue),
            cropGrowthQueue: safeMapToEntries((typeof window !== 'undefined' && window.cropGrowthQueue) ? window.cropGrowthQueue : cropGrowthQueue),
            dirtToGrassQueue: safeMapToEntries((typeof window !== 'undefined' && window.dirtToGrassQueue) ? window.dirtToGrassQueue : dirtToGrassQueue),
            snowRegrowthQueue: safeMapToEntries((typeof window !== 'undefined' && window.snowRegrowthQueue) ? window.snowRegrowthQueue : snowRegrowthQueue),
            treeWoodCells: safeSetToArray((typeof window !== 'undefined' && window.nonCollidableTreeWood) ? window.nonCollidableTreeWood : nonCollidableTreeWood),
            entities: (liveEntities || []).filter(e => e && e.constructor && !e.isDeparted).map(e => ({
                type: e.constructor.name,
                x: e.x,
                y: e.y,
                health: e.health,
                dir: e.dir || 1,
                ...(e.variant !== undefined ? { variant: e.variant } : {}),
                ...(e.isTamed !== undefined ? { isTamed: e.isTamed } : {}),
                ...(e.isSitting !== undefined ? { isSitting: e.isSitting } : {}),
                ...(e.name ? { name: e.name } : {}),
                ...(e.constructor.name === 'AtlasExplorer' ? {
                    warpState: 'active',
                    warpProgress: 1.0,
                    stayTimer: 0,
                    maxStayDuration: 999999999,
                    isDeparted: false,
                    tetherX: e.tetherX ?? e.x,
                    stoppedTeleporting: e.stoppedTeleporting !== undefined ? e.stoppedTeleporting : true
                } : {})
            }))
        };
        try {
            saveWorldsList(worlds);
            setWorldData(currentWorldId, saveData).catch(e => {
                console.error('[WebcraftStorage] Background setWorldData failed:', e);
            });
            return true;
        } catch(e) {
            console.error('World save failed', e);
            showToast('World could not be saved. Browser storage is full or blocked.');
            return false;
        }
    }

    export let lastAutosaveTimestamp = Date.now();

    export function showAutosaveToast(isMp = false) {
        const container = document.getElementById('autosave-toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'autosave-toast-unboxed';

        // Unboxed large pixel-art cassette tape with animated reels + clean SAVED text
        toast.innerHTML = `
            <div class="autosave-cassette-wrap">
                <svg class="autosave-cassette-svg" width="52" height="34" viewBox="0 0 52 34" shape-rendering="crispEdges">
                    <!-- Cassette Outer Shell -->
                    <rect x="2" y="0" width="48" height="34" fill="#181c22"/>
                    <rect x="0" y="2" width="52" height="30" fill="#181c22"/>
                    <rect x="2" y="2" width="48" height="30" fill="#242b35"/>
                    <rect x="3" y="3" width="46" height="1" fill="#384350"/>
                    <rect x="3" y="3" width="1" height="28" fill="#384350"/>
                    <!-- Corner Screws -->
                    <rect x="3" y="3" width="2" height="2" fill="#64748b"/>
                    <rect x="47" y="3" width="2" height="2" fill="#64748b"/>
                    <rect x="3" y="29" width="2" height="2" fill="#64748b"/>
                    <rect x="47" y="29" width="2" height="2" fill="#64748b"/>
                    <!-- Label Sticker with Retro Green Accent -->
                    <rect x="6" y="6" width="40" height="18" fill="#f1f5f9"/>
                    <rect x="6" y="8" width="40" height="4" fill="#22c55e"/>
                    <rect x="6" y="13" width="40" height="2" fill="#15803d"/>
                    <!-- Center Window -->
                    <rect x="14" y="11" width="24" height="12" fill="#0f172a"/>
                    <rect x="18" y="13" width="16" height="8" fill="#451a03"/>
                    <!-- Left Reel (Spinning) -->
                    <g class="cassette-reel reel-left">
                        <circle cx="19" cy="17" r="4.5" fill="#f8fafc"/>
                        <circle cx="19" cy="17" r="2" fill="#0f172a"/>
                        <rect x="18" y="13.5" width="2" height="7" fill="#64748b"/>
                        <rect x="15.5" y="16" width="7" height="2" fill="#64748b"/>
                    </g>
                    <!-- Right Reel (Spinning) -->
                    <g class="cassette-reel reel-right">
                        <circle cx="33" cy="17" r="4.5" fill="#f8fafc"/>
                        <circle cx="33" cy="17" r="2" fill="#0f172a"/>
                        <rect x="32" y="13.5" width="2" height="7" fill="#64748b"/>
                        <rect x="29.5" y="16" width="7" height="2" fill="#64748b"/>
                    </g>
                    <!-- Bottom Tape Head Reading Area -->
                    <polygon points="12,27 40,27 45,34 7,34" fill="#181c22"/>
                    <rect x="20" y="29" width="12" height="4" fill="#475569"/>
                    <circle cx="14" cy="30.5" r="1.5" fill="#94a3b8"/>
                    <circle cx="38" cy="30.5" r="1.5" fill="#94a3b8"/>
                </svg>
            </div>
            <span class="autosave-label">${isMp ? 'SAVED' : 'SAVED'}</span>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('dismissing');
            setTimeout(() => {
                if (toast.parentElement) toast.remove();
            }, 300);
        }, 2200);
    }

    export function performWorldAutosave() {
        if (STATE !== 'PLAYING') return;
        
        let saved = false;
        if (!isMultiplayer) {
            if (currentWorldId) {
                saved = saveCurrentWorld();
            }
            if (saved) {
                showAutosaveToast(false);
            }
        } else {
            // Multiplayer world cloud autosave
            if (isMultiplayerAuthority()) {
                currentAutosaveBroadcastId = `as_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
                syncMultiplayerWorldState(true);
                if (currentWorldId) {
                    saveCurrentWorld(true);
                }
                showAutosaveToast(true);
            }
            if (window.user && currentMpRoom) {
                syncLocalPlayerState(true);
            }
        }
    }

    export function checkAutosave(now = Date.now()) {
        if (STATE !== 'PLAYING') return;
        const intervalMs = (autosaveInterval || 60) * 1000;
        if (now - lastAutosaveTimestamp >= intervalMs) {
            lastAutosaveTimestamp = now;
            performWorldAutosave();
        }
    }

    export async function exportWorld(id, name) {
        let rawData = await getWorldData(id);
        if (!rawData) {
            showToast('Save data missing or could not be retrieved.');
            return;
        }
        let worlds = getSavedWorlds(); let wInfo = worlds.find(w => w.id === id);
        let parsedGameData = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
        let exportData = { metadata: wInfo, gameData: parsedGameData };
        let blob = new Blob([JSON.stringify(exportData)], {type: "application/json"});
        let url = URL.createObjectURL(blob);
        let a = document.createElement('a'); a.href = url;
        a.download = `webcraft2d_world_${name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.json`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    }

    export function importWorld(event) {
        let file = event.target.files[0];
        if (!file) return;
        let reader = new FileReader();
        reader.onload = async function(e) {
            try {
                let data = JSON.parse(e.target.result);
                if (!data.metadata || !data.gameData) throw new Error("Invalid world format");
                let impVersion = data.metadata.gameVersion || data.gameData.gameVersion;
                let impBuild = data.metadata.gameBuild || data.gameData.gameBuild;
                if (!isWorldVersionCompatible(impVersion, impBuild)) {
                    showToast(`Cannot import world: Incompatible version (File is v${impVersion || 'older'}, Client is v${GAME_VERSION}).`);
                    event.target.value = '';
                    return;
                }
                let newId = 'world_' + Date.now();
                let worlds = getSavedWorlds();
                let newInfo = data.metadata; newInfo.id = newId; newInfo.name = newInfo.name + " (Imported)"; newInfo.lastPlayed = Date.now();
                worlds.push(newInfo); saveWorldsList(worlds);
                await setWorldData(newId, data.gameData);
                if (newInfo.thumbnail) {
                    await setThumbnail(newId, newInfo.thumbnail);
                }
                renderWorldsList();
                showToast("World imported!");
            } catch(err) { console.error(err); showToast("Error importing corrupted world data!"); }
            event.target.value = ''; 
        };
        reader.readAsText(file);
    }

    export function regenerateLostWorld(wInfo) {
        if (!wInfo) return;
        showSingleplayerLoading(wInfo.name);
        setMultiplayerLoadingStatus('Regenerating world terrain', 45);

        setTimeout(() => {
            currentWorldId = wInfo.id;
            isMultiplayer = false;
            if (typeof setEngineCurrentWorldId === 'function') setEngineCurrentWorldId(currentWorldId);
            setPlayerTalkedToKael(false);
            currentDifficulty = wInfo.difficulty || 'normal';
            if (typeof setEngineCurrentDifficulty === 'function') setEngineCurrentDifficulty(currentDifficulty);
            if (typeof window !== 'undefined') window.currentDifficulty = currentDifficulty;
            setWorldDimensions(wInfo.worldSize || 'small');
            keepInventory = !!wInfo.keepInventory;
            currentWorldAchievementsEnabled = !!wInfo.achievementsEnabled;

            generateWorld();
            if (typeof window !== 'undefined' && window.world) world = window.world;
            if (typeof window !== 'undefined' && window.surfaceHeights) surfaceHeights = window.surfaceHeights;
            if (typeof window !== 'undefined' && window.fluids) {
                fluids = window.fluids;
                if (typeof setEngineFluids === 'function') setEngineFluids(fluids);
            }
            if (typeof setEngineWorld === 'function') setEngineWorld(world);
            if (typeof setEngineSurfaceHeights === 'function') setEngineSurfaceHeights(surfaceHeights);

            const spawn = getInitialSpawnPoint();
            if (!player) player = (typeof window !== 'undefined' && window.player) ? window.player : new Player(spawn.x, spawn.y);
            player.x = spawn.x; player.y = spawn.y;
            player.fallStartY = spawn.y;
            player.isGrounded = true;
            player.health = player.maxHealth; player.hunger = 20; player.exhaustion = 0; player.oxygen = player.maxOxygen;
            player.poisonTimer = 0;
            player.isDead = false; player.vy = 0; player.vx = 0; player.damageCooldown = 60;
            if (typeof setEnginePlayer === 'function') setEnginePlayer(player);

            entities = []; furnaces = []; jukeboxes = []; timeOfDay = 0.02; dayCount = 1; frameCount = 0;
            if (typeof RiftExplorerSpawner !== 'undefined' && RiftExplorerSpawner.initNewWorld) RiftExplorerSpawner.initNewWorld();
            if (typeof setEngineFurnaces === 'function') setEngineFurnaces([]);
            if (typeof window !== 'undefined') window.furnaces = [];
            if (typeof setEngineJukeboxes === 'function') setEngineJukeboxes([]);
            if (typeof window !== 'undefined') window.jukeboxes = [];
            if (typeof jukebox !== 'undefined' && jukebox.stop) jukebox.stop();
            if (typeof setEngineTimeOfDay === 'function') setEngineTimeOfDay(0.02);
            if (typeof setEngineDayCount === 'function') setEngineDayCount(1);
            if (typeof setEngineFrameCount === 'function') setEngineFrameCount(0);
            if (typeof window !== 'undefined') {
                window.timeOfDay = 0.02;
                window.dayCount = 1;
                window.frameCount = 0;
            }

            inventory.fill(null);
            equippedArmor = [null, null, null, null];
            if (typeof setEngineInventory === 'function') setEngineInventory(inventory);
            if (typeof setEngineEquippedArmor === 'function') setEngineEquippedArmor(equippedArmor);
            if (wInfo.starterItems) {
                giveItem(IDS.WOOD_AXE, 1); giveItem(IDS.WOOD_PICKAXE, 1); giveItem(IDS.WOOD, 32); giveItem(IDS.RAW_PORKCHOP, 5); giveItem(IDS.TORCH, 16); giveItem(IDS.SAPLING, 4);
            }
            updateArmorUI();
            updateHudArmorBar();
            saveCurrentWorld();

            hideSingleplayerLoading();
            const quitLabel = document.getElementById('quit-to-menu-label');
            if (quitLabel) quitLabel.textContent = "Main Menu";
            document.getElementById('room-indicator').classList.add('hidden');
            showToast(`World "${wInfo.name}" regenerated and saved!`);
            startGameplay();
        }, 120);
    }

    export function loadWorld(id, bypass015Prompt = false) {
        const worldInfo = getSavedWorlds().find(world => world.id === id);
        if (worldInfo) {
            if (!bypass015Prompt && isWorldVersion015(worldInfo.gameVersion, worldInfo.gameBuild)) {
                promptConvertWorld015(id);
                return;
            }
            if (!isWorldVersionCompatible(worldInfo.gameVersion, worldInfo.gameBuild)) {
                showToast(`Cannot open world '${worldInfo.name}': Incompatible version (World is v${worldInfo.gameVersion || 'older'}, Client is v${GAME_VERSION}).`);
                return;
            }
        }

        const hasData = hasWorldDataSync(id);
        if (!hasData) {
            hasWorldData(id).then(exists => {
                if (exists) {
                    loadWorld(id, bypass015Prompt);
                } else {
                    const worldName = worldInfo?.name || 'Selected World';
                    const action = confirm(`Save data for "${worldName}" is missing from browser storage.\n\n• Click OK to regenerate this world from scratch and play\n• Click Cancel to remove this world from your list`);
                    if (action) {
                        if (worldInfo) regenerateLostWorld(worldInfo);
                        else showToast('Could not find world metadata to regenerate.');
                    } else {
                        deleteWorld(id, false);
                    }
                }
            });
            return;
        }

        const isConverting = worldInfo && isWorldVersion015(worldInfo.gameVersion, worldInfo.gameBuild);
        showSingleplayerLoading(isConverting ? `Converting ${worldInfo?.name || 'World'} to Beta 0.1.6...` : (worldInfo?.name || 'Loading world...'));
        setMultiplayerLoadingStatus(isConverting ? 'Upgrading save data to v0.1.6' : 'Reading save data', 34);
        setTimeout(() => {
            setMultiplayerLoadingStatus(isConverting ? 'Migrating terrain & structures' : 'Generating terrain', 58);
            setTimeout(() => loadWorldData(id), 260);
        }, 120);
    }

    export const MINECRAFT_LOADING_TIPS = [
        "Never dig straight down into unexplored darkness!",
        "Always carry spare torches when exploring cavern depths.",
        "Water buckets can safely cushion long falls.",
        "Keep your swords sharp and your torches bright.",
        "Torches prevent monsters from spawning in dark caverns.",
        "Sneak near cliffs to prevent falling over the edge.",
        "Press E at any time to open your backpack and crafting grid.",
        "Tectonite Shards can be forged with Diamond gear at the Tectonic Forge.",
        "Furnaces smelt ores faster when stocked with coal or charcoal.",
        "Craft a bed to set your personal respawn point.",
        "Wooden doors keep zombies from wandering into your shelter.",
        "Lava pools wait at depth 55... tread carefully.",
        "Listen closely for cavern ambiance and water echoes.",
        "Plant saplings to renew your wood supply.",
        "Food restores your hunger bar, allowing health regeneration.",
        "Gold tools mine quickly, but break easily."
    ];

    export function getRandomLoadingTip() {
        return MINECRAFT_LOADING_TIPS[Math.floor(Math.random() * MINECRAFT_LOADING_TIPS.length)];
    }
    try { window.getRandomLoadingTip = getRandomLoadingTip; } catch (e) {}

    export function showSingleplayerLoading(text = 'Loading world...') {
        const screen = document.getElementById('loading-screen');
        const status = document.getElementById('multiplayer-loading-status');
        const title = document.getElementById('multiplayer-loading-title');
        const subtitle = document.getElementById('multiplayer-loading-room');
        const tipEl = document.getElementById('world-loading-tip-text');
        const fillEl = document.getElementById('multiplayer-loading-fill');
        const percentEl = document.getElementById('multiplayer-loading-percent');
        const errorEl = document.getElementById('multiplayer-loading-error');
        const actionsEl = document.getElementById('multiplayer-loading-actions');

        if (title) title.innerText = 'Loading World';
        if (subtitle) subtitle.innerText = text ? `${text}` : 'Preparing world';
        if (status) status.innerText = 'Reading save data';
        if (tipEl) tipEl.innerText = getRandomLoadingTip();
        if (fillEl) fillEl.style.width = '12%';
        if (percentEl) percentEl.innerText = '12%';
        if (errorEl) { errorEl.innerText = ''; errorEl.classList.remove('visible'); }
        if (actionsEl) actionsEl.classList.add('hidden');
        if (screen) {
            screen.classList.remove('hidden');
            screen.style.setProperty('display', 'flex', 'important');
            screen.style.setProperty('background', '#000000', 'important');
            screen.style.setProperty('z-index', '90000', 'important');
        }
    }

    export function hideSingleplayerLoading() {
        const screen = document.getElementById('loading-screen');
        if (screen) {
            screen.classList.add('hidden');
            screen.style.removeProperty('display');
            screen.style.removeProperty('z-index');
            screen.style.removeProperty('background');
        }
    }

    export async function loadWorldData(id) {
        let data = await getWorldData(id);
        if(!data) {
            hideSingleplayerLoading();
            const worldInfo = getSavedWorlds().find(world => world.id === id);
            if (worldInfo) {
                const action = confirm(`Save data for "${worldInfo.name}" is missing from browser storage.\n\n• Click OK to regenerate this world from scratch and play\n• Click Cancel to remove this world from your list`);
                if (action) {
                    regenerateLostWorld(worldInfo);
                    return;
                } else {
                    deleteWorld(id, false);
                    return;
                }
            }
            showToast('This world has no saved game data.');
            return;
        }
        currentWorldId = id; isMultiplayer = false;
        if (typeof setEngineCurrentWorldId === 'function') setEngineCurrentWorldId(currentWorldId);
        try {
            if (typeof data === 'string') {
                try { data = JSON.parse(data); } catch(e) {}
            }
            if (!isWorldVersionCompatible(data.gameVersion, data.gameBuild)) {
                currentWorldId = null;
                if (typeof setEngineCurrentWorldId === 'function') setEngineCurrentWorldId(null);
                hideSingleplayerLoading();
                showToast(`Cannot open world: Incompatible version (World is v${data.gameVersion || 'older'}, Client is v${GAME_VERSION}).`);
                return;
            }
            let worlds = getSavedWorlds();
            let wInfo = worlds.find(w => w.id === currentWorldId);
            const was015 = isWorldVersion015(data.gameVersion, data.gameBuild) || (wInfo && isWorldVersion015(wInfo.gameVersion, wInfo.gameBuild));
            
            // 1. Determine world dimensions first before decompression
            let targetSize = data.worldSize;
            let targetWidth = data.worldWidth || (targetSize === 'big' ? 2560 : 1280);
            let targetHeight = data.worldHeight || (targetSize === 'big' ? 512 : 320);
            if (!targetSize) {
                targetSize = targetWidth > 1500 ? 'big' : 'small';
            }
            setWorldDimensions(targetSize, targetWidth, targetHeight);

            // 2. Decompress world with explicit dimensions
            let restoredWorld = null;
            if (data.worldRle) {
                restoredWorld = decompressWorld(data.worldRle, targetWidth, targetHeight);
            } else if (Array.isArray(data.world)) {
                restoredWorld = data.world;
            }

            if (!Array.isArray(restoredWorld) || restoredWorld.length !== WORLD_WIDTH || !data.player) {
                currentWorldId = null;
                if (typeof setEngineCurrentWorldId === 'function') setEngineCurrentWorldId(null);
                hideSingleplayerLoading();
                showToast('This world save is incomplete or corrupted.');
                return;
            }

            world = restoredWorld; window.world = world;
            if (typeof setEngineWorld === 'function') setEngineWorld(world);
            if (data.bgWorldRle) {
                bgWorld = decompressWorld(data.bgWorldRle, targetWidth, targetHeight);
                let naturalCount = 0;
                for (let x = 0; x < WORLD_WIDTH; x++) {
                    for (let y = 0; y < WORLD_HEIGHT; y++) {
                        const bgB = bgWorld[x]?.[y];
                        if (bgB === IDS.SAND || bgB === IDS.DIRT || bgB === IDS.STONE || bgB === IDS.GRASS || bgB === IDS.SNOW) {
                            naturalCount++;
                        }
                    }
                }
                if (naturalCount > 50) {
                    for (let x = 0; x < WORLD_WIDTH; x++) {
                        for (let y = 0; y < WORLD_HEIGHT; y++) {
                            const bgB = bgWorld[x]?.[y];
                            if (bgB === IDS.SAND || bgB === IDS.DIRT || bgB === IDS.STONE || bgB === IDS.GRASS || bgB === IDS.SNOW) {
                                bgWorld[x][y] = IDS.AIR;
                            }
                        }
                    }
                }
                window.bgWorld = bgWorld;
            } else {
                bgWorld = Array.from({ length: WORLD_WIDTH }, () => Array(WORLD_HEIGHT).fill(IDS.AIR)); window.bgWorld = bgWorld;
            }
            if (typeof setEngineBgWorld === 'function') setEngineBgWorld(bgWorld);
            if (typeof toggleBackgroundBuildMode === 'function') toggleBackgroundBuildMode(false);

            // Defensive tile grid ID bounds validation (fallback legacy/corrupt block IDs to AIR)
            for (let x = 0; x < WORLD_WIDTH; x++) {
                for (let y = 0; y < WORLD_HEIGHT; y++) {
                    let b = world[x]?.[y];
                    if (typeof b !== 'number' || !Number.isInteger(b) || b < 0 || (b !== IDS.AIR && !ID_NAMES[b])) {
                        world[x][y] = IDS.AIR;
                    }
                    let bgB = bgWorld[x]?.[y];
                    if (typeof bgB !== 'number' || !Number.isInteger(bgB) || bgB < 0 || (bgB !== IDS.AIR && !ID_NAMES[bgB])) {
                        bgWorld[x][y] = IDS.AIR;
                    }
                }
            }

            fluids = new Map(Object.entries(data.fluids || {}));
            if (typeof setEngineFluids === 'function') setEngineFluids(fluids);
            
            // 3. Rebuild surfaceHeights properly from the restored world blocks
            surfaceHeights = new Array(WORLD_WIDTH);
            for (let x = 0; x < WORLD_WIDTH; x++) {
                let surfY = WORLD_HEIGHT - 1;
                for (let y = 0; y < WORLD_HEIGHT; y++) {
                    let b = world[x]?.[y];
                    if (b !== undefined && !isNonSurfaceBlock(b)) {
                        surfY = y;
                        break;
                    }
                }
                surfaceHeights[x] = surfY;
            }
            window.surfaceHeights = surfaceHeights;
            if (typeof setEngineSurfaceHeights === 'function') setEngineSurfaceHeights(surfaceHeights);

            timeOfDay = data.timeOfDay !== undefined ? data.timeOfDay : 0.02;
            dayCount = data.dayCount || 1;
            frameCount = data.frameCount || 0;
            if (typeof setEngineTimeOfDay === 'function') setEngineTimeOfDay(timeOfDay);
            if (typeof setEngineDayCount === 'function') setEngineDayCount(dayCount);
            if (typeof setEngineFrameCount === 'function') setEngineFrameCount(frameCount);
            if (typeof window !== 'undefined') {
                window.timeOfDay = timeOfDay;
                window.dayCount = dayCount;
                window.frameCount = frameCount;
            }
            saplingGrowthQueue = new Map(Object.entries(data.saplingGrowthQueue || {}).map(([key, growthAt]) => [key, Number(growthAt)]).filter(([, growthAt]) => Number.isFinite(growthAt)));
            if (typeof window !== 'undefined') window.saplingGrowthQueue = saplingGrowthQueue;
            if (typeof setEngineSaplingGrowthQueue === 'function') setEngineSaplingGrowthQueue(saplingGrowthQueue);
            else if (typeof window !== 'undefined' && typeof window.setEngineSaplingGrowthQueue === 'function') window.setEngineSaplingGrowthQueue(saplingGrowthQueue);

            cropGrowthQueue = new Map(Object.entries(data.cropGrowthQueue || {}));
            if (typeof window !== 'undefined') window.cropGrowthQueue = cropGrowthQueue;
            if (typeof setEngineCropGrowthQueue === 'function') setEngineCropGrowthQueue(cropGrowthQueue);
            else if (typeof window !== 'undefined' && typeof window.setEngineCropGrowthQueue === 'function') window.setEngineCropGrowthQueue(cropGrowthQueue);

            dirtToGrassQueue = new Map(Object.entries(data.dirtToGrassQueue || {}).map(([key, growAt]) => [key, Number(growAt)]).filter(([, growAt]) => Number.isFinite(growAt)));
            if (typeof window !== 'undefined') window.dirtToGrassQueue = dirtToGrassQueue;
            if (typeof setEngineDirtToGrassQueue === 'function') setEngineDirtToGrassQueue(dirtToGrassQueue);
            else if (typeof window !== 'undefined' && typeof window.setEngineDirtToGrassQueue === 'function') window.setEngineDirtToGrassQueue(dirtToGrassQueue);

            snowRegrowthQueue = new Map(Object.entries(data.snowRegrowthQueue || {}).map(([key, regrowAt]) => [key, Number(regrowAt)]).filter(([, regrowAt]) => Number.isFinite(regrowAt)));
            if (typeof window !== 'undefined') window.snowRegrowthQueue = snowRegrowthQueue;
            if (typeof setEngineSnowRegrowthQueue === 'function') setEngineSnowRegrowthQueue(snowRegrowthQueue);
            else if (typeof window !== 'undefined' && typeof window.setEngineSnowRegrowthQueue === 'function') window.setEngineSnowRegrowthQueue(snowRegrowthQueue);
            currentDifficulty = data.difficulty || 'normal';
            if (typeof setEngineCurrentDifficulty === 'function') setEngineCurrentDifficulty(currentDifficulty);
            if (typeof window !== 'undefined') window.currentDifficulty = currentDifficulty;
            keepInventory = currentDifficulty !== 'hardcore' && data.keepInventory === true;
            currentWorldAchievementsEnabled = data.achievementsEnabled !== undefined ? data.achievementsEnabled : (data.starterItems !== true && data.keepInventory !== true);
            
            const isCreativeMode = (wInfo && wInfo.gameMode === 'creative') || (data.gameMode === 'creative');
            if (isCreativeMode) {
                window.devCheats = window.devCheats || {};
                window.devCheats.godMode = true;
                window.devCheats.noclip = true;
                window.devCheats.instantMine = true;
                window.devCheats.infiniteOxygen = true;
                window.devCheats.infiniteHunger = true;
            } else if (!wInfo?.allowCheats && !data.allowCheats) {
                if (window.devCheats) {
                    window.devCheats.godMode = false;
                    window.devCheats.noclip = false;
                    window.devCheats.instantMine = false;
                }
            }

            // 4. Validate & safely position player
            if (!player) player = (typeof window !== 'undefined' && window.player) ? window.player : new Player(0, 0);
            if (Number.isFinite(data.player.x) && Number.isFinite(data.player.y)) {
                player.x = Math.max(10, Math.min(data.player.x, WORLD_WIDTH * TILE_SIZE - player.width - 10));
                player.y = Math.max(0, Math.min(data.player.y, WORLD_HEIGHT * TILE_SIZE - player.height));
            } else {
                const spawn = getInitialSpawnPoint();
                player.x = spawn.x;
                player.y = spawn.y;
            }
            player.fallStartY = player.y;
            player.isGrounded = true;
            player.health = data.player.health || player.maxHealth;
            player.hunger = data.player.hunger !== undefined ? data.player.hunger : 20;
            player.oxygen = Number.isFinite(data.player.oxygen) ? data.player.oxygen : player.maxOxygen;
            player.exhaustion = data.player.exhaustion || 0;
            player.poisonTimer = data.player.poisonTimer || 0;
            player.facingRight = data.player.facingRight !== false;
            player.isDead = player.health <= 0;
            player.vy = 0;
            player.vx = 0;
            player.damageCooldown = 60;
            window.player = player;
            if (typeof setEnginePlayer === 'function') setEnginePlayer(player);

            inventory = Array.isArray(data.inventory) ? data.inventory : new Array(INVENTORY_SIZE).fill(null);
            while(inventory.length < INVENTORY_SIZE) inventory.push(null);
            inventory = inventory.map(sanitizeInventoryItem);
            window.inventory = inventory;
            if (typeof setEngineInventory === 'function') setEngineInventory(inventory);
            
            if (Array.isArray(data.equippedArmor)) {
                equippedArmor = data.equippedArmor.slice(0, 4);
                while (equippedArmor.length < 4) equippedArmor.push(null);
            } else {
                equippedArmor = [null, null, null, null];
            }
            equippedArmor = equippedArmor.map(item => item ? (ensureArmorDurability(item), sanitizeInventoryItem(item)) : null);
            window.equippedArmor = equippedArmor;
            if (typeof setEngineEquippedArmor === 'function') setEngineEquippedArmor(equippedArmor);
            updateArmorUI();
            updateHudArmorBar();
            
            furnaces = (data.furnaces || []).map(f => {
                if (!f) return null;
                return {
                    ...f,
                    input: sanitizeInventoryItem(f.input),
                    fuel: sanitizeInventoryItem(f.fuel),
                    output: sanitizeInventoryItem(f.output)
                };
            }).filter(Boolean);
            if (typeof setEngineFurnaces === 'function') setEngineFurnaces(furnaces);
            if (typeof window !== 'undefined') window.furnaces = furnaces;
            jukeboxes = data.jukeboxes || [];
            if (typeof setEngineJukeboxes === 'function') setEngineJukeboxes(jukeboxes);
            if (typeof window !== 'undefined') window.jukeboxes = jukeboxes;
            if (typeof jukebox !== 'undefined' && jukebox.stop) jukebox.stop();
            chests = new Map(Object.entries(data.chests || {}).map(([key, value]) => {
                const rawItems = (value && Array.isArray(value.items)) ? value.items : (Array.isArray(value) ? value : []);
                const targetSize = rawItems.length > 27 ? 54 : 27;
                const items = rawItems.map(sanitizeInventoryItem);
                while (items.length < targetSize) items.push(null);
                if (items.length > targetSize) items.length = targetSize;
                return [key, { items }];
            }));
            if (typeof setEngineChests === 'function') setEngineChests(chests);
            if (typeof window !== 'undefined') window.chests = chests;
            const restoredSigns = new Map(Object.entries(data.signs || {}));
            if (typeof setEngineSigns === 'function') setEngineSigns(restoredSigns);
            if (typeof window !== 'undefined') window.signs = restoredSigns;

            if (data.worldBiomes && Array.isArray(data.worldBiomes)) {
                if (typeof setEngineWorldBiomes === 'function') setEngineWorldBiomes(data.worldBiomes);
                if (typeof window !== 'undefined') window.worldBiomes = data.worldBiomes;
            }
            importWaypointsState(data.waypoints || null, currentWorldId);
            if (data.codex) loadCodexSaveState(data.codex);
            if (data.bounties) loadBountiesSaveState(data.bounties);
            startSessionTimer();
            resetBiomeBannerHistory();
            if (typeof window !== 'undefined' && window.weatherSystem && typeof window.weatherSystem.setPreset === 'function') {
                const wp = data.weatherPreset || wInfo?.weatherPreset || 'dynamic';
                try { window.weatherSystem.setPreset(wp); } catch (e) {}
            }

            if (data.kaelTalked !== undefined) {
                setPlayerTalkedToKael(!!data.kaelTalked);
            } else {
                try {
                    const stored = localStorage.getItem('webcraft_kael_talked_' + currentWorldId);
                    setPlayerTalkedToKael(stored === 'true');
                } catch(e) {
                    setPlayerTalkedToKael(false);
                }
            }
            openedChest = null;
            fallingBlocks = [];
            activeProjectiles = [];
            if (data.treeWoodCells && Array.isArray(data.treeWoodCells) && data.treeWoodCells.length > 0) {
                nonCollidableTreeWood = new Set(data.treeWoodCells);
            } else {
                nonCollidableTreeWood = new Set();
                ensureTreeWoodNonCollidable();
                if (typeof window !== 'undefined' && window.nonCollidableTreeWood) {
                    nonCollidableTreeWood = window.nonCollidableTreeWood;
                }
            }
            if (typeof setEngineNonCollidableTreeWood === 'function') setEngineNonCollidableTreeWood(nonCollidableTreeWood);
            if (typeof window !== 'undefined') window.nonCollidableTreeWood = nonCollidableTreeWood;
            if (typeof sanitizeTreeWoodCollision === 'function') sanitizeTreeWoodCollision();
            else if (typeof window !== 'undefined' && typeof window.sanitizeTreeWoodCollision === 'function') window.sanitizeTreeWoodCollision();
            entities = (data.entities || []).filter(e => !e.isDeparted).map(e => {
                let inst;
                if (e.type === 'Pig') inst = new Pig(e.x, e.y);
                else if (e.type === 'Chicken') inst = new Chicken(e.x, e.y);
                else if (e.type === 'Sheep') inst = new Sheep(e.x, e.y);
                else if (e.type === 'Cow') inst = new Cow(e.x, e.y);
                else if (e.type === 'Pigeon') inst = new Pigeon(e.x, e.y);
                else if (e.type === 'Parrot') {
                    inst = new Parrot(e.x, e.y, e.variant !== undefined ? e.variant : 0);
                    if (e.isTamed !== undefined) inst.isTamed = !!e.isTamed;
                    if (e.isSitting !== undefined) inst.isSitting = !!e.isSitting;
                }
                else if (e.type === 'Cat') {
                    const CatClass = (typeof Cat !== 'undefined') ? Cat : (typeof window !== 'undefined' ? window.Cat : null);
                    inst = CatClass ? new CatClass(e.x, e.y, e.variant !== undefined ? e.variant : 0, e.name || null) : new Pig(e.x, e.y);
                    if (e.isTamed !== undefined) inst.isTamed = !!e.isTamed;
                    if (e.isSitting !== undefined) inst.isSitting = !!e.isSitting;
                    if (e.name) inst.name = e.name;
                }
                else if (e.type === 'Creeper') inst = new Creeper(e.x, e.y);
                else if (e.type === 'Scorpion') inst = new Scorpion(e.x, e.y);
                else if (e.type === 'AtlasExplorer') {
                    inst = new AtlasExplorer(e.x, e.y);
                    inst.warpState = 'active';
                    inst.warpProgress = 1.0;
                    inst.stayTimer = 0;
                    inst.maxStayDuration = 999999999;
                    inst.isDeparted = false;
                    inst.tetherX = (e.tetherX !== undefined) ? e.tetherX : e.x;
                    inst.stoppedTeleporting = (e.stoppedTeleporting !== undefined) ? !!e.stoppedTeleporting : true;
                }
                else if (e.type === 'Gloomstalker') {
                    const GloomstalkerClass = (typeof Gloomstalker !== 'undefined') ? Gloomstalker : window.Gloomstalker;
                    inst = GloomstalkerClass ? new GloomstalkerClass(e.x, e.y) : new Zombie(e.x, e.y);
                }
                else inst = new Zombie(e.x, e.y);
                inst.health = e.health;
                if(inst instanceof Pig || inst instanceof Chicken || inst instanceof Sheep || inst instanceof Cow || inst instanceof Pigeon || inst instanceof Parrot || (typeof Cat !== 'undefined' && inst instanceof Cat) || inst instanceof AtlasExplorer || (typeof Gloomstalker !== 'undefined' && inst instanceof Gloomstalker)) inst.dir = e.dir || 1;
                return inst;
            });
            ensureDesertScorpions();
            window.entities = entities;
            if (typeof setEngineEntities === 'function') setEngineEntities(entities);

            if (typeof RiftExplorerSpawner !== 'undefined') {
                if (data.riftSpawner) {
                    RiftExplorerSpawner.loadState(data.riftSpawner);
                } else {
                    RiftExplorerSpawner.loadState({
                        hasSpawnedInitial: true,
                        nextArrivalDay: Math.max(1, dayCount || 1),
                        nextArrivalDayTime: 0.02
                    });
                }
                const activeAtlas = entities.find(e => e instanceof AtlasExplorer && !e.isDeparted);
                if (activeAtlas) {
                    RiftExplorerSpawner.activeExplorer = activeAtlas;
                } else {
                    RiftExplorerSpawner.activeExplorer = null;
                    RiftExplorerSpawner.nextArrivalDay = Math.max(1, dayCount || 1);
                    RiftExplorerSpawner.nextArrivalDayTime = 0.02;
                }
            }
            
            // 5. Update world metadata and upgrade version safely
            worlds = getSavedWorlds();
            wInfo = worlds.find(w => w.id === currentWorldId);
            if(wInfo) {
                wInfo.lastPlayed = Date.now();
                wInfo.dayCount = dayCount;
                wInfo.difficulty = currentDifficulty;
                wInfo.worldSize = currentWorldSize;
                wInfo.worldWidth = WORLD_WIDTH;
                wInfo.worldHeight = WORLD_HEIGHT;
                wInfo.gameVersion = GAME_VERSION;
                wInfo.gameBuild = GAME_BUILD;
                saveWorldsList(worlds);
            }
            const quitLabel = document.getElementById('quit-to-menu-label');
            if (quitLabel) quitLabel.textContent = "Main Menu";
            document.getElementById('room-indicator').classList.add('hidden');
            setMultiplayerLoadingStatus('Restoring player', 82);
            saveCurrentWorld();
            setMultiplayerLoadingStatus('Ready', 100);
            startGameplay();
            hideSingleplayerLoading();
            if (was015) {
                showToast(`World '${wInfo?.name || 'World'}' successfully converted to Beta 0.1.6!`);
            }
        } catch(e) {
            console.error('Failed to load world', e);
            hideSingleplayerLoading();
            showToast("Error loading world: " + (e.message || "Corrupted save"));
        }
    }

    export function deleteWorld(id, prompt = true) {
        if(prompt && !confirm("Delete this world forever?")) return;
        let worlds = getSavedWorlds(); worlds = worlds.filter(w => w.id !== id); saveWorldsList(worlds);
        removeWorldData(id).catch(e => console.warn('Failed to remove world data:', e));
        try { localStorage.removeItem('webcraft_kael_talked_' + id); } catch(e) {}
        try { localStorage.removeItem('webcraft_waypoints_v1_' + id); } catch(e) {}
        renderWorldsList();
        updateMainMenuQuickResume();
    }


    export function openSkins() {
        document.getElementById('main-menu').classList.add('hidden');
        document.getElementById('skins-menu').classList.remove('hidden');
        document.getElementById('skin-library').classList.remove('hidden');
        document.getElementById('skin-editor-container').classList.add('hidden');
        const headerBar = document.getElementById('skins-header-bar');
        if (headerBar) { headerBar.classList.remove('max-w-[960px]'); headerBar.classList.add('max-w-[760px]'); }
        const sTitle = document.getElementById('skins-title');
        if (sTitle) { sTitle.classList.remove('hidden'); sTitle.textContent = 'Skins'; }
        switchSkinLibraryTab('mine');
        renderSkinLibrary();
    }
    export function openSkinMaker() {
        editingSkinId = null;
        playerSkinData = getDefaultSkinData();
        const headerBar = document.getElementById('skins-header-bar');
        if (headerBar) { headerBar.classList.remove('max-w-[760px]'); headerBar.classList.add('max-w-[960px]'); }
        const nameInput = document.getElementById('skin-name-input');
        if (nameInput) nameInput.value = '';
        updateSkinEditorTitle();
        document.getElementById('skin-library').classList.add('hidden');
        document.getElementById('skin-editor-container').classList.remove('hidden');
        initSkinEditor();
        resetSkinHistory();
        compileSkinCanvas();
        startSkinAutoSave();
    }
    export function editSkin(skinId) {
        const skin = getSavedSkins().find(savedSkin => savedSkin.id === skinId);
        if (!skin) return;
        editingSkinId = skinId;
        playerSkinData = skin.data.slice();
        const headerBar = document.getElementById('skins-header-bar');
        if (headerBar) { headerBar.classList.remove('max-w-[760px]'); headerBar.classList.add('max-w-[960px]'); }
        const nameInput = document.getElementById('skin-name-input');
        if (nameInput) nameInput.value = skin.name || '';
        updateSkinEditorTitle();
        document.getElementById('skin-library').classList.add('hidden');
        document.getElementById('skin-editor-container').classList.remove('hidden');
        initSkinEditor();
        resetSkinHistory();
        compileSkinCanvas();
        startSkinAutoSave();
    }
    export function deleteSkin(skinId) {
        if (!confirm('Delete this skin?')) return;
        const skins = getSavedSkins().filter(skin => skin.id !== skinId);
        saveSavedSkins(skins);
        if (activeSkinId === skinId) {
            playerSkinData = getDefaultSkinData();
            activeSkinId = 'default';
            localStorage.setItem('swc_active_skin_v1', activeSkinId);
            localStorage.setItem('swc_skin_v5', JSON.stringify(getSkinSaveData()));
            compileSkinCanvas();
            if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
            updateMainMenuProfileBadge();
        }
        renderSkinLibrary();
        const galleryPanel = document.getElementById('skin-gallery-panel');
        if (galleryPanel && !galleryPanel.classList.contains('hidden')) {
            loadSkinGallery();
        }
    }
    export function closeSkinMaker() {
        clearInterval(skinAutoSaveTimer);
        skinAutoSaveTimer = null;
        document.getElementById('skin-editor-container').classList.add('hidden');
        document.getElementById('skin-library').classList.remove('hidden');
        const headerBar = document.getElementById('skins-header-bar');
        if (headerBar) { headerBar.classList.remove('max-w-[960px]'); headerBar.classList.add('max-w-[760px]'); }
        const sTitle = document.getElementById('skins-title');
        if (sTitle) { sTitle.classList.remove('hidden'); sTitle.textContent = 'Skins'; }
        switchSkinLibraryTab('mine');
        renderSkinLibrary();
        compileSkinCanvas();
        if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
        updateMainMenuProfileBadge();
    }
    export function closeSkins() {
        closeSkinOwnedModal();
        closeSkinUploadModal();
        document.getElementById('skins-menu').classList.add('hidden');
        showMainMenu();
        compileSkinCanvas();
        if (typeof drawPlayerPreview === 'function') drawPlayerPreview(true);
        updateMainMenuProfileBadge();
    }
    
    export function updateGraphicsButton() {
        const btn = document.getElementById('btn-toggle-graphics');
        const custBtn = document.getElementById('btn-customize-fabulous');
        if (custBtn) {
            custBtn.style.display = (graphicsMode === 'fabulous') ? 'inline-flex' : 'none';
        }
        if (!btn) return;
        if (graphicsMode === 'fabulous') {
            btn.innerHTML = '<span class="pixel-rainbow-text"><span>F</span><span>A</span><span>B</span><span>U</span><span>L</span><span>O</span><span>U</span><span>S</span></span>';
        } else if (graphicsMode === 'advanced') {
            btn.innerText = 'ADVANCED';
        } else {
            btn.innerText = 'BASE';
        }
    }

    export function togglePerformanceMode() {
        performanceMode = !performanceMode;
        updateToggleBtnState('btn-toggle-perf-mode', performanceMode);
        if (typeof window !== 'undefined') {
            window.performanceMode = performanceMode;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('performanceMode', performanceMode);
        }
        saveCurrentSettings();
    }

    export function toggleDynamicWeather() {
        dynamicWeatherEnabled = !dynamicWeatherEnabled;
        updateToggleBtnState('btn-toggle-dynamic-weather', dynamicWeatherEnabled);
        if (typeof window !== 'undefined') {
            window.dynamicWeatherEnabled = dynamicWeatherEnabled;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('dynamicWeatherEnabled', dynamicWeatherEnabled);
            if (window.weatherSystem && typeof window.weatherSystem.setEnabled === 'function') {
                window.weatherSystem.setEnabled(dynamicWeatherEnabled);
            }
        }
        saveCurrentSettings();
    }

    export function toggleVeinMiner() {
        veinMinerEnabled = !veinMinerEnabled;
        updateToggleBtnState('btn-toggle-vein-miner', veinMinerEnabled);
        if (typeof window !== 'undefined') {
            window.veinMinerEnabled = veinMinerEnabled;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('veinMinerEnabled', veinMinerEnabled);
        }
        saveCurrentSettings();
    }

    let lastActiveSettingsTab = 'gameplay';

    export function filterSettingsSearch(query) {
        const menu = document.getElementById('settings-menu');
        if (!menu) return;
        const q = String(query || '').trim().toLowerCase();
        const clearBtn = document.getElementById('settings-search-clear-btn');
        if (clearBtn) clearBtn.classList.toggle('hidden', q.length === 0);

        const panes = menu.querySelectorAll('.settings-tab-content');
        if (!q) {
            menu.querySelectorAll('.settings-row').forEach(row => { row.style.display = ''; });
            switchSettingsTab(lastActiveSettingsTab || 'gameplay');
            return;
        }

        panes.forEach(pane => {
            const rows = pane.querySelectorAll('.settings-row');
            let paneMatches = 0;
            rows.forEach(row => {
                const txt = (row.textContent || '').toLowerCase();
                const actionAttr = row.querySelector('[data-action]')?.dataset?.action?.toLowerCase() || '';
                const matched = txt.includes(q) || actionAttr.includes(q);
                row.style.display = matched ? '' : 'none';
                if (matched) paneMatches++;
            });
            pane.classList.toggle('active', paneMatches > 0);
        });
    }

    export function clearSettingsSearch() {
        const input = document.getElementById('settings-search-input');
        if (input) input.value = '';
        filterSettingsSearch('');
    }

    export function updateSettingsUI() {
        updateToggleBtnState('btn-toggle-clouds', showClouds);
        updateToggleBtnState('btn-toggle-debug', showDebug);
        updateToggleBtnState('btn-toggle-autojump', autoJumpEnabled);
        updateToggleBtnState('btn-toggle-intro', introEnabled);
        updateToggleBtnState('btn-toggle-item-popups', showItemPopups);
        updateToggleBtnState('btn-toggle-screenshake', showScreenShake);
        updateToggleBtnState('btn-toggle-vignette', showVignette);
        updateToggleBtnState('btn-toggle-shimmer', showHeatShimmer);
        updateToggleBtnState('btn-toggle-grading', showBiomeGrading);
        updateToggleBtnState('btn-toggle-perf-mode', performanceMode);
        updateToggleBtnState('btn-toggle-dynamic-weather', dynamicWeatherEnabled);
        updateToggleBtnState('btn-toggle-vein-miner', veinMinerEnabled);
        updateToggleBtnState('btn-toggle-telemetry-overlay', isTelemetryOverlayEnabled());
        if (document.getElementById('btn-toggle-minimap-shape')) document.getElementById('btn-toggle-minimap-shape').innerText = minimapShape === 'circle' ? "CIRCLE" : "SQUARE";
        const accentPreview = document.getElementById('settings-accent-preview');
        if (accentPreview) accentPreview.style.backgroundColor = currentAccentColor;
        const accentLabel = document.getElementById('settings-accent-label');
        if (accentLabel) accentLabel.innerText = currentAccentName;

        // Sliders & audio
        const sMaster = document.getElementById('slider-master-vol');
        if (sMaster) { sMaster.value = Math.round(masterVolume * 100); const b = document.getElementById('badge-master-vol'); if (b) b.innerText = `${sMaster.value}%`; }
        const sSfx = document.getElementById('slider-sfx-vol');
        if (sSfx) { sSfx.value = Math.round(sfxVolume * 100); const b = document.getElementById('badge-sfx-vol'); if (b) b.innerText = `${sSfx.value}%`; }
        const sUi = document.getElementById('slider-ui-vol');
        if (sUi) { sUi.value = Math.round(uiVolume * 100); const b = document.getElementById('badge-ui-vol'); if (b) b.innerText = `${sUi.value}%`; }
        updateToggleBtnState('btn-toggle-footsteps', footstepsEnabled);
        updateToggleBtnState('btn-toggle-mute', isAudioMuted, "ON (Muted)", "OFF (Audio ON)");

        // Controls
        const sSens = document.getElementById('slider-scroll-sens');
        if (sSens) { sSens.value = scrollSensitivity; const b = document.getElementById('badge-scroll-sens'); if (b) b.innerText = `${scrollSensitivity}x`; }
        if (document.getElementById('btn-invert-wheel')) document.getElementById('btn-invert-wheel').innerText = invertScrollWheel ? "Inverted" : "Normal";
        if (document.getElementById('btn-hotbar-wrap')) document.getElementById('btn-hotbar-wrap').innerText = hotbarWrapAround ? "Wrap (1-9)" : "Clamp (1-9)";

        updateGraphicsButton();
        updateKeybindButtonsUI();
        updateGamepadUI();
        updateSettingsDifficultyUI();
        const btnAutosave = document.getElementById('btn-settings-autosave');
        if (btnAutosave) {
            const curOpt = AUTOSAVE_INTERVALS.find(opt => opt.seconds === (autosaveInterval || 60)) || AUTOSAVE_INTERVALS[1];
            btnAutosave.innerText = curOpt.label;
        }
        if (document.getElementById('btn-toggle-fps-cap')) {
            if (typeof setEngineFpsCap === 'function') setEngineFpsCap(fpsCap);
            document.getElementById('btn-toggle-fps-cap').innerText = getFpsCapText(fpsCap);
        }
        const btnTouch = document.getElementById('btn-toggle-touch-controls');
        if (btnTouch) btnTouch.innerText = touchControlsMode.toUpperCase();
    }

    export function switchSettingsTab(tabName) {
        const menu = document.getElementById('settings-menu');
        const targetTab = (tabName === 'controller') ? 'controls' : tabName;
        lastActiveSettingsTab = targetTab;
        if (menu) {
            menu.querySelectorAll('.settings-tab-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.tab === targetTab);
            });
            menu.querySelectorAll('.settings-tab-content').forEach(content => {
                content.classList.toggle('active', content.id === `settings-tab-${targetTab}`);
            });
        }
        if (tabName === 'controller') {
            switchControlsSubTab('gamepad');
            return;
        }
        if (tabName === 'controls') {
            updateGamepadUI();
        } else {
            stopGamepadUiMonitor();
        }
    }

    export function switchControlsSubTab(subTab) {
        const kbBtn = document.getElementById('subtab-btn-keyboard');
        const gpBtn = document.getElementById('subtab-btn-gamepad');
        const kbPanel = document.getElementById('controls-panel-keyboard');
        const gpPanel = document.getElementById('controls-panel-gamepad');

        if (kbBtn) kbBtn.classList.toggle('active', subTab === 'keyboard');
        if (gpBtn) gpBtn.classList.toggle('active', subTab === 'gamepad');

        if (kbPanel) {
            if (subTab === 'keyboard') kbPanel.classList.remove('hidden');
            else kbPanel.classList.add('hidden');
        }
        if (gpPanel) {
            if (subTab === 'gamepad') {
                gpPanel.classList.remove('hidden');
                updateGamepadUI();
                startGamepadUiMonitor();
            } else {
                gpPanel.classList.add('hidden');
                stopGamepadUiMonitor();
            }
        }
    }

    let gamepadUiMonitorId = null;
    export function startGamepadUiMonitor() {
        stopGamepadUiMonitor();
        function tick() {
            const gpPanel = document.getElementById('controls-panel-gamepad');
            if (!gpPanel || gpPanel.classList.contains('hidden')) {
                stopGamepadUiMonitor();
                return;
            }
            if (typeof Gamepad !== 'undefined') {
                const pressed = (typeof Gamepad.getPressedButtonIndices === 'function') ? Gamepad.getPressedButtonIndices() : [];
                document.querySelectorAll('.gamepad-live-pill').forEach(pill => {
                    const idx = parseInt(pill.dataset.btnIdx, 10);
                    pill.classList.toggle('active', pressed.includes(idx));
                });
                const gp = (typeof Gamepad.getActiveGamepad === 'function') ? Gamepad.getActiveGamepad() : null;
                const readout = document.getElementById('controller-live-axis-readout');
                if (readout && gp && gp.axes) {
                    const lx = (gp.axes[0] !== undefined ? gp.axes[0] : 0).toFixed(2);
                    const ly = (gp.axes[1] !== undefined ? gp.axes[1] : 0).toFixed(2);
                    const rx = (gp.axes[2] !== undefined ? gp.axes[2] : 0).toFixed(2);
                    const ry = (gp.axes[3] !== undefined ? gp.axes[3] : 0).toFixed(2);
                    readout.innerText = `LX: ${lx} | LY: ${ly} | RX: ${rx} | RY: ${ry}`;
                }
                updateGamepadDeviceCard();
            }
            if (typeof requestAnimationFrame === 'function') {
                gamepadUiMonitorId = requestAnimationFrame(tick);
            }
        }
        if (typeof requestAnimationFrame === 'function') {
            gamepadUiMonitorId = requestAnimationFrame(tick);
        }
    }

    export function stopGamepadUiMonitor() {
        if (gamepadUiMonitorId && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(gamepadUiMonitorId);
            gamepadUiMonitorId = null;
        }
    }

    export function updateGamepadDeviceCard() {
        const devNameEl = document.getElementById('controller-device-name');
        const devSubEl = document.getElementById('controller-device-sub');
        const connBadgeEl = document.getElementById('controller-conn-badge');
        const connTextEl = document.getElementById('controller-conn-text');
        const connDotEl = document.getElementById('controller-conn-dot');
        const ledEl = document.getElementById('controller-pixel-icon-led');
        if (!devNameEl || !devSubEl || !connBadgeEl) return;

        if (typeof Gamepad !== 'undefined' && Gamepad.isGamepadConnected()) {
            const gp = Gamepad.getActiveGamepad();
            const rawName = gp ? gp.id.split('(')[0].trim() : 'Gamepad';
            devNameEl.innerText = rawName || 'Standard Controller';
            const numAxes = gp && gp.axes ? gp.axes.length : 4;
            const numBtns = gp && gp.buttons ? gp.buttons.length : 17;
            const hapticsText = (gp && gp.vibrationActuator) ? 'Haptics: Supported' : 'Haptics: Standard';
            devSubEl.innerText = `Connected (Port ${gp ? gp.index : 0} • ${numBtns} Buttons • ${numAxes} Axes • ${hapticsText})`;
            if (connTextEl) connTextEl.innerText = 'CONNECTED';
            else connBadgeEl.innerText = 'CONNECTED';
            connBadgeEl.classList.remove('disconnected');
            connBadgeEl.classList.add('connected');
            if (connDotEl) {
                connDotEl.className = 'controller-beacon-dot inline-block w-2.5 h-2.5 bg-emerald-400 border border-black shrink-0';
            }
            if (ledEl) ledEl.setAttribute('fill', '#4ade80');
        } else {
            devNameEl.innerText = 'No Gamepad Detected';
            devSubEl.innerText = 'Connect via USB / Bluetooth & press any button to wake';
            if (connTextEl) connTextEl.innerText = 'DISCONNECTED';
            else connBadgeEl.innerText = 'DISCONNECTED';
            connBadgeEl.classList.remove('connected');
            connBadgeEl.classList.add('disconnected');
            if (connDotEl) {
                connDotEl.className = 'controller-beacon-dot inline-block w-2.5 h-2.5 bg-gray-500 border border-black shrink-0';
            }
            if (ledEl) ledEl.setAttribute('fill', '#475569');
        }
    }

    export function updateGamepadUI() {
        updateGamepadDeviceCard();

        if (typeof Gamepad !== 'undefined') {
            document.querySelectorAll('.gamepad-rebind-btn').forEach(btn => {
                const action = btn.dataset.gpAction;
                if (action && Gamepad.gamepadBindings[action] !== undefined) {
                    btn.innerText = Gamepad.formatGamepadButtonName(Gamepad.gamepadBindings[action]);
                    btn.classList.remove('waiting');
                }
            });

            // Deadzone
            const dzSlider = document.getElementById('slider-gp-deadzone');
            const dzBadge = document.getElementById('badge-gp-deadzone');
            if (dzSlider && dzBadge) {
                const pct = Math.round((Gamepad.gamepadSettings.deadzone || 0.18) * 100);
                dzSlider.value = pct;
                dzBadge.innerText = `${pct}%`;
            }

            // Aim Sensitivity
            const sensSlider = document.getElementById('slider-gp-aim-sens');
            const sensBadge = document.getElementById('badge-gp-aim-sens');
            if (sensSlider && sensBadge) {
                sensSlider.value = Math.round((Gamepad.gamepadSettings.aimSensitivity || 1.0) * 10);
                sensBadge.innerText = `${(Gamepad.gamepadSettings.aimSensitivity || 1.0).toFixed(1)}x`;
            }

            // Invert Y
            const invBtn = document.getElementById('btn-gp-invert-y');
            if (invBtn) {
                invBtn.innerText = Gamepad.gamepadSettings.invertAimY ? 'Inverted' : 'Normal';
            }

            // Auto-Aim Facing
            updateToggleBtnState('btn-gp-auto-aim', !!Gamepad.gamepadSettings.autoAimFacing);

            // Vibration
            updateToggleBtnState('btn-gp-vibration', !!Gamepad.gamepadSettings.vibrationEnabled);
        }
    }

    export function startGamepadRebindingUI(action, btnEl) {
        if (typeof Gamepad !== 'undefined' && typeof Gamepad.startGamepadRebinding === 'function') {
            Gamepad.startGamepadRebinding(action, btnEl);
        }
    }

    export function resetGamepadBindingsToDefault() {
        if (typeof Gamepad !== 'undefined') {
            Gamepad.resetGamepadBindings();
            updateGamepadUI();
            showToast('Controller bindings reset to default.');
        }
    }

    export function updateGamepadDeadzoneUI(val) {
        const numVal = parseInt(val, 10) / 100;
        if (typeof Gamepad !== 'undefined') {
            Gamepad.setGamepadSetting('deadzone', numVal);
        }
        const badge = document.getElementById('badge-gp-deadzone');
        if (badge) badge.innerText = `${val}%`;
    }

    export function updateGamepadAimSensUI(val) {
        const numVal = parseInt(val, 10) / 10;
        if (typeof Gamepad !== 'undefined') {
            Gamepad.setGamepadSetting('aimSensitivity', numVal);
        }
        const badge = document.getElementById('badge-gp-aim-sens');
        if (badge) badge.innerText = `${numVal.toFixed(1)}x`;
    }

    export function toggleGamepadInvertYUI() {
        if (typeof Gamepad !== 'undefined') {
            const newVal = !Gamepad.gamepadSettings.invertAimY;
            Gamepad.setGamepadSetting('invertAimY', newVal);
            const btn = document.getElementById('btn-gp-invert-y');
            if (btn) btn.innerText = newVal ? 'Inverted' : 'Normal';
            showToast(`Aim Y-Axis: ${newVal ? 'Inverted' : 'Normal'}`);
        }
    }

    export function toggleGamepadAutoAimUI() {
        if (typeof Gamepad !== 'undefined') {
            const newVal = !Gamepad.gamepadSettings.autoAimFacing;
            Gamepad.setGamepadSetting('autoAimFacing', newVal);
            updateToggleBtnState('btn-gp-auto-aim', newVal);
            showToast(`Auto-Aim Facing: ${newVal ? 'Enabled' : 'Disabled'}`);
        }
    }

    export function toggleGamepadVibrationUI() {
        if (typeof Gamepad !== 'undefined') {
            const newVal = !Gamepad.gamepadSettings.vibrationEnabled;
            Gamepad.setGamepadSetting('vibrationEnabled', newVal);
            updateToggleBtnState('btn-gp-vibration', newVal);
            showToast(`Controller Vibration: ${newVal ? 'ON' : 'OFF'}`);
        }
    }

    export function testGamepadRumbleUI() {
        if (typeof Gamepad !== 'undefined') {
            if (!Gamepad.isGamepadConnected()) {
                showToast('No controller detected to vibrate.');
                return;
            }
            Gamepad.triggerGamepadVibration(300, 0.7, 0.9);
            showToast('Vibrating controller...');
        }
    }

    export function startRebinding(action, btnEl) {
        if (rebindingAction && rebindingBtnEl) {
            rebindingBtnEl.classList.remove('waiting');
            rebindingBtnEl.innerText = formatKeyDisplay(KEYBINDS[rebindingAction]);
        }
        rebindingAction = action;
        rebindingBtnEl = btnEl;
        if (typeof window !== 'undefined') window.rebindingAction = rebindingAction;
        btnEl.classList.add('waiting');
        btnEl.innerText = '> PRESS <';
    }

    export function handleRebindKey(e) {
        if (!rebindingAction || !rebindingBtnEl) return;
        e.preventDefault();
        e.stopPropagation();

        const key = e.key.toLowerCase();
        if (key === 'escape') {
            rebindingBtnEl.classList.remove('waiting');
            rebindingBtnEl.innerText = formatKeyDisplay(KEYBINDS[rebindingAction]);
            rebindingAction = null;
            rebindingBtnEl = null;
            if (typeof window !== 'undefined') window.rebindingAction = null;
            return;
        }

        KEYBINDS[rebindingAction] = key;
        if (typeof window !== 'undefined') window.KEYBINDS = KEYBINDS;
        rebindingBtnEl.classList.remove('waiting');
        rebindingBtnEl.innerText = formatKeyDisplay(key);
        rebindingAction = null;
        rebindingBtnEl = null;
        if (typeof window !== 'undefined') window.rebindingAction = null;
        saveCurrentSettings();
    }

    export function resetKeybindsToDefault() {
        KEYBINDS = Object.assign({}, DEFAULT_KEYBINDS);
        if (typeof window !== 'undefined') window.KEYBINDS = KEYBINDS;
        saveCurrentSettings();
        updateKeybindButtonsUI();
        showToast('Keybinds reset to default.');
    }

    export function updateKeybindButtonsUI() {
        document.querySelectorAll('.keybind-btn').forEach(btn => {
            const action = btn.dataset.action;
            if (action && KEYBINDS[action] !== undefined) {
                btn.innerText = formatKeyDisplay(KEYBINDS[action]);
                btn.classList.remove('waiting');
            }
        });
    }

    export function updateMasterVolume(val) {
        masterVolume = Number(val) / 100;
        const badge = document.getElementById('badge-master-vol');
        if (badge) badge.innerText = `${val}%`;
        saveCurrentSettings();
    }

    export function updateSfxVolume(val) {
        sfxVolume = Number(val) / 100;
        const badge = document.getElementById('badge-sfx-vol');
        if (badge) badge.innerText = `${val}%`;
        saveCurrentSettings();
    }

    export function updateUiVolume(val) {
        uiVolume = Number(val) / 100;
        const badge = document.getElementById('badge-ui-vol');
        if (badge) badge.innerText = `${val}%`;
        saveCurrentSettings();
    }

    export function toggleFootsteps() {
        footstepsEnabled = !footstepsEnabled;
        updateToggleBtnState('btn-toggle-footsteps', footstepsEnabled);
        saveCurrentSettings();
    }

    export function toggleMuteAudio() {
        isAudioMuted = !isAudioMuted;
        updateToggleBtnState('btn-toggle-mute', isAudioMuted, "ON (Muted)", "OFF (Audio ON)");
        saveCurrentSettings();
    }

    export function playTestSound() {
        playSound('craft', { vol: 1.0 });
    }

    export function updateScrollSens(val) {
        scrollSensitivity = Number(val);
        const badge = document.getElementById('badge-scroll-sens');
        if (badge) badge.innerText = `${val}x`;
        saveCurrentSettings();
    }

    export function toggleInvertWheel() {
        invertScrollWheel = !invertScrollWheel;
        const btn = document.getElementById('btn-invert-wheel');
        if (btn) btn.innerText = invertScrollWheel ? "Inverted" : "Normal";
        saveCurrentSettings();
    }

    export function toggleHotbarWrap() {
        hotbarWrapAround = !hotbarWrapAround;
        const btn = document.getElementById('btn-hotbar-wrap');
        if (btn) btn.innerText = hotbarWrapAround ? "Wrap (1-9)" : "Clamp (1-9)";
        saveCurrentSettings();
    }

    export function toggleItemPopups() {
        showItemPopups = !showItemPopups;
        updateToggleBtnState('btn-toggle-item-popups', showItemPopups);
        saveCurrentSettings();
    }

    export function toggleScreenShake() {
        showScreenShake = !showScreenShake;
        updateToggleBtnState('btn-toggle-screenshake', showScreenShake);
        saveCurrentSettings();
    }

    export function toggleVignette() {
        showVignette = !showVignette;
        updateToggleBtnState('btn-toggle-vignette', showVignette);
        if (typeof window !== 'undefined') {
            window.showVignette = showVignette;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showVignette', showVignette);
        }
        saveCurrentSettings();
    }

    export function toggleShimmer() {
        showHeatShimmer = !showHeatShimmer;
        updateToggleBtnState('btn-toggle-shimmer', showHeatShimmer);
        if (typeof window !== 'undefined') {
            window.showHeatShimmer = showHeatShimmer;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showHeatShimmer', showHeatShimmer);
        }
        saveCurrentSettings();
    }

    export function toggleGrading() {
        showBiomeGrading = !showBiomeGrading;
        updateToggleBtnState('btn-toggle-grading', showBiomeGrading);
        if (typeof window !== 'undefined') {
            window.showBiomeGrading = showBiomeGrading;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showBiomeGrading', showBiomeGrading);
        }
        saveCurrentSettings();
    }

    export function openSettings() { 
        settingsPreviousState = STATE;
        if (STATE === 'MENU') {
            document.getElementById('main-menu').classList.add('hidden'); 
        } else {
            document.getElementById('pause-menu').classList.add('hidden');
        }
        document.getElementById('settings-menu').classList.remove('hidden'); 
        updateSettingsUI();
    }
    export function openSettingsFromPause() {
        settingsPreviousState = 'PAUSED';
        document.getElementById('pause-menu').classList.add('hidden');
        document.getElementById('settings-menu').classList.remove('hidden');
        updateSettingsUI();
    }
    export function openCredits() {
        document.getElementById('settings-menu').classList.add('hidden');
        document.getElementById('credits-modal').classList.remove('hidden');
    }
    export function closeCredits() {
        document.getElementById('credits-modal').classList.add('hidden');
        document.getElementById('settings-menu').classList.remove('hidden');
    }
    export function closeSettings() { 
        stopGamepadUiMonitor();
        closeFabulousSettingsModal();
        document.getElementById('settings-menu').classList.add('hidden'); 
        if (STATE === 'PAUSED' || settingsPreviousState === 'PAUSED' || (STATE === 'PLAYING' && settingsPreviousState !== 'MENU')) {
            document.getElementById('pause-menu').classList.remove('hidden');
            lastRenderTime = performance.now();
            lastFrameTime = performance.now();
        } else {
            showMainMenu(); 
        }
        releaseMenuFocusToGame();
    }

    export function updateSettingsDifficultyUI() {
        const diffRow = document.getElementById('settings-row-difficulty');
        const diffBtn = document.getElementById('btn-settings-difficulty');
        if (!diffRow || !diffBtn) return;

        // Difficulty is always accessible in settings
        diffRow.style.display = 'flex';

        const activeDiff = currentDifficulty || (typeof window !== 'undefined' && window.currentDifficulty) || localStorage.getItem('swc_difficulty') || 'normal';

        if (activeDiff === 'hardcore') {
            diffBtn.innerText = 'Hardcore (Locked)';
            diffBtn.disabled = true;
            diffBtn.classList.add('opacity-75', 'cursor-not-allowed');
        } else {
            const diffName = DIFFICULTIES[activeDiff]?.name || 'Normal';
            diffBtn.innerText = diffName;
            diffBtn.disabled = false;
            diffBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        }
    }

    export function cycleWorldDifficulty() {
        const activeDiff = currentDifficulty || (typeof window !== 'undefined' && window.currentDifficulty) || localStorage.getItem('swc_difficulty') || 'normal';
        if (activeDiff === 'hardcore') {
            showToast('Difficulty is locked in Hardcore mode');
            return;
        }
        const diffKeys = Object.keys(DIFFICULTIES).filter(k => k !== 'hardcore');
        const currentIndex = diffKeys.indexOf(activeDiff);
        const nextIndex = (currentIndex + 1) % diffKeys.length;
        const newDiff = diffKeys[nextIndex];
        
        currentDifficulty = newDiff;
        if (typeof setEngineCurrentDifficulty === 'function') {
            setEngineCurrentDifficulty(newDiff);
        }
        if (typeof window !== 'undefined') {
            window.currentDifficulty = newDiff;
        }
        try {
            localStorage.setItem('swc_difficulty', newDiff);
        } catch(e) {}
        selectedDiffChoice = newDiff;

        // Despawn hostile mobs when switching to peaceful
        if (newDiff === 'peaceful') {
            const liveEntities = (typeof window !== 'undefined' && Array.isArray(window.entities)) ? window.entities : entities;
            if (Array.isArray(liveEntities)) {
                const peacefulEntities = liveEntities.filter(e => {
                    const type = e.constructor?.name || e.type;
                    return type !== 'Zombie' && type !== 'Creeper' && type !== 'Scorpion';
                });
                if (typeof setEngineEntities === 'function') setEngineEntities(peacefulEntities);
                if (typeof window !== 'undefined') window.entities = peacefulEntities;
            }
        }

        // If inside an active world, persist new difficulty to saved world record
        if (currentWorldId) {
            let worlds = getSavedWorlds();
            let wIdx = worlds.findIndex(w => w.id === currentWorldId);
            if (wIdx > -1) {
                worlds[wIdx].difficulty = newDiff;
                saveWorldsList(worlds);
            }
            saveCurrentWorld();
        }

        updateSettingsDifficultyUI();

        // If in multiplayer and host, update room difficulty safely
        const hostActive = (typeof isHost !== 'undefined' ? isHost : (typeof window !== 'undefined' && window.isHost));
        if (isMultiplayer && hostActive && typeof window !== 'undefined' && window.fbDb && window.fbModules && currentMpRoom) {
            const { doc, updateDoc } = window.fbModules;
            updateDoc(doc(window.fbDb, 'artifacts', window.fbAppId, 'public', 'data', 'rooms', currentMpRoom), {
                difficulty: currentDifficulty
            }).catch(() => {});
        }

        showToast(`Difficulty set to ${DIFFICULTIES[newDiff]?.name || newDiff}`);
    }

    export function cycleAutosaveInterval() {
        const curSec = autosaveInterval || 60;
        const idx = AUTOSAVE_INTERVALS.findIndex(opt => opt.seconds === curSec);
        const nextIdx = (idx + 1) % AUTOSAVE_INTERVALS.length;
        autosaveInterval = AUTOSAVE_INTERVALS[nextIdx].seconds;
        if (typeof window !== 'undefined') window.autosaveInterval = autosaveInterval;
        saveCurrentSettings();
        updateSettingsUI();
        showToast(`Autosave interval set to ${AUTOSAVE_INTERVALS[nextIdx].label}`);
    }


    let isQuittingToMenu = false;
    export function quitToMenu() {
        if (isQuittingToMenu) return;
        isQuittingToMenu = true;

        try {
            const activeWorldId = currentWorldId || (typeof window !== 'undefined' && window.currentWorldId);
            const activeState = (typeof window !== 'undefined' && window.STATE) ? window.STATE : STATE;
            if (activeWorldId && (activeState === 'PLAYING' || activeState === 'PAUSED' || (activeState === 'DEAD' && currentDifficulty !== 'hardcore'))) {
                try {
                    saveCurrentWorld();
                } catch (saveErr) {
                    console.error("Save before quit failed:", saveErr);
                }
            }
            if (isMultiplayer) {
                try {
                    const user = window.user || window.fbAuth?.currentUser;
                    broadcastDataPacket({ type: 'leave', uid: user?.uid });
                    cleanUpPeerConnection();
                    mpUnsubscribers.forEach(u => u()); mpUnsubscribers = [];
                    isMultiplayer = false;
                    remotePlayers = {};
                    lastSentSkinData = null; // Force skin re-upload on next connect
                    mpPeerIds = new Set(); lastWorldSyncTime = 0; lastWorldStateTimestamp = 0; mpPlayerSyncPending = false; mpPlayerSyncQueued = false; mpWorldSyncPending = false; pendingDropRequest = null; isSleeping = false; sleepWakeVersion = 0; currentMpWorldName = null; currentMpRoom = null;
                    closeChat();
                    const chatContainer = document.getElementById('mp-chat-container');
                    if (chatContainer) chatContainer.classList.add('hidden');
                    const chatMessages = document.getElementById('mp-chat-messages');
                    if (chatMessages) chatMessages.innerHTML = '';
                    chatSeenMessageIds = new Set();
                } catch (mpErr) {
                    console.error("Error leaving multiplayer during quitToMenu:", mpErr);
                }
            }

            setUIState('MENU');
            if (typeof setEngineState === 'function') setEngineState('MENU');
            if (typeof window !== 'undefined') {
                window.STATE = 'MENU';
                if (typeof window.setGameState === 'function') window.setGameState('MENU');
            }

            if (typeof jukebox !== 'undefined' && jukebox.stop) {
                try { jukebox.stop(); } catch(e) {}
            }
            if (typeof ejectActiveJukebox === 'function') {
                try { ejectActiveJukebox(); } catch(e) {}
            }
            
            // Clear active gameplay world references so menu background never cross-contaminates
            try {
                world = null;
                if (typeof window !== 'undefined') window.world = null;
                if (typeof setEngineWorld === 'function') setEngineWorld(null);
                
                surfaceHeights = [];
                if (typeof window !== 'undefined') window.surfaceHeights = [];
                if (typeof setEngineSurfaceHeights === 'function') setEngineSurfaceHeights([]);
                
                if (typeof window !== 'undefined') window.worldBiomes = null;
                if (typeof setEngineWorldBiomes === 'function') setEngineWorldBiomes(null);
                
                entities = [];
                if (typeof window !== 'undefined') window.entities = [];
                if (typeof setEngineEntities === 'function') setEngineEntities([]);

                if (typeof window !== 'undefined' && typeof window.clearAllParticles === 'function') {
                    window.clearAllParticles();
                } else {
                    if (typeof particles !== 'undefined' && Array.isArray(particles)) particles.length = 0;
                    if (typeof window !== 'undefined' && Array.isArray(window.particles)) window.particles.length = 0;
                    if (typeof noteParticles !== 'undefined' && Array.isArray(noteParticles)) noteParticles.forEach(np => { if (np) np.alive = false; });
                    if (typeof window !== 'undefined' && Array.isArray(window.noteParticles)) window.noteParticles.forEach(np => { if (np) np.alive = false; });
                }
                if (typeof droppedItems !== 'undefined' && Array.isArray(droppedItems)) droppedItems.length = 0;
                if (typeof window !== 'undefined' && Array.isArray(window.droppedItems)) window.droppedItems.length = 0;
                if (typeof fluidWakeQueue !== 'undefined' && fluidWakeQueue && typeof fluidWakeQueue.clear === 'function') fluidWakeQueue.clear();

                if (typeof RiftExplorerSpawner !== 'undefined') {
                    RiftExplorerSpawner.activeExplorer = null;
                }
                if (typeof closeAtlasDialogue === 'function') closeAtlasDialogue();
                if (typeof closeAtlasMarket === 'function') closeAtlasMarket();
                const kaelBannerContainer = document.getElementById('kael-banner-container');
                if (kaelBannerContainer) kaelBannerContainer.innerHTML = '';
            } catch (clearErr) {
                console.error("Error clearing world/entities on quit:", clearErr);
            }

            try {
                const idsToHide = [
                    'pause-menu', 'death-menu', 'settings-menu', 'inventory-container',
                    'achievements-modal', 'emerald-vault-modal', 'atlas-market-modal',
                    'sign-edit-modal', 'tectonic-forge-modal', 'world-map-modal',
                    'unified-shop-modal', 'skins-menu', 'tutorial-modal', 'bg-build-overlay',
                    'publish-multiplayer-modal', 'guest-confirm-modal', 'profile-editor-modal',
                    'account-recovery-modal', 'codex-modal', 'bounties-modal',
                    'waypoints-modal', 'telemetry-modal', 'sound-mixer-modal',
                    'hud-compass-bar', 'hud-buff-bar', 'hud-biome-banner', 'hud-telemetry-overlay'
                ];
                idsToHide.forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.classList.add('hidden');
                });
                closeTectonicForge();
                isInventoryOpen = false;
                if (typeof setEngineIsInventoryOpen === 'function') setEngineIsInventoryOpen(false);
                if (typeof window !== 'undefined') {
                    window.isInventoryOpen = false;
                    if (typeof window.setMainIsInventoryOpen === 'function') window.setMainIsInventoryOpen(false);
                }
            } catch (modalErr) {
                console.error("Error hiding overlays on quit:", modalErr);
            }

            try {
                inventory = new Array(INVENTORY_SIZE).fill(null);
                if (typeof setEngineInventory === 'function') setEngineInventory(inventory);
                if (typeof window !== 'undefined') window.inventory = inventory;

                equippedArmor = [null, null, null, null];
                if (typeof setEngineEquippedArmor === 'function') setEngineEquippedArmor(equippedArmor);
                if (typeof window !== 'undefined') window.equippedArmor = equippedArmor;

                currentWorldId = null;
                if (typeof setEngineCurrentWorldId === 'function') setEngineCurrentWorldId(null);
                if (typeof window !== 'undefined') window.currentWorldId = null;

                const curPlayer = (typeof window !== 'undefined' && window.player) ? window.player : player;
                if (curPlayer) {
                    curPlayer.poisonTimer = 0;
                    curPlayer.health = curPlayer.maxHealth || 20;
                    curPlayer.hunger = 20;
                    curPlayer.exhaustion = 0;
                    curPlayer.oxygen = curPlayer.maxOxygen || 20;
                    curPlayer.isDead = false;
                    curPlayer.damageCooldown = 0;
                    curPlayer.vx = 0;
                    curPlayer.vy = 0;
                }

                try { updateArmorUI(); } catch(e) {}
                try { updateHudArmorBar(); } catch(e) {}
                try { updateHealthUI(); } catch(e) {}
                try { updateHungerUI(); } catch(e) {}
            } catch (playerErr) {
                console.error("Error resetting player state on quit:", playerErr);
            }

            try {
                const hud = document.getElementById('hud');
                if (hud) hud.style.display = 'none'; 
                const gameCanvas = document.getElementById('gameCanvas') || document.getElementById('game-canvas');
                if (gameCanvas) gameCanvas.classList.add('hidden');
                const sharedBg = document.getElementById('shared-menu-bg');
                if (sharedBg) sharedBg.classList.remove('hidden');

                showMainMenu();
            } catch (menuErr) {
                console.error("Error transitioning to main menu on quit:", menuErr);
            }
        } finally {
            isQuittingToMenu = false;
        }
    }

    window.addEventListener('beforeunload', () => {
        if (isMultiplayer) {
            const user = window.user || window.fbAuth?.currentUser;
            broadcastDataPacket({ type: 'leave', uid: user?.uid });
            cleanUpPeerConnection();
        }
    });

    window.addEventListener('pagehide', () => {
        if (isMultiplayer) {
            const user = window.user || window.fbAuth?.currentUser;
            broadcastDataPacket({ type: 'leave', uid: user?.uid });
            cleanUpPeerConnection();
        }
    });

    export function checkAfkKick() {
        if (!isMultiplayer || STATE !== 'PLAYING') return;
        const afkMs = 5 * 60 * 1000;
        if (Date.now() - lastPlayerActivityAt > afkMs && !document.getElementById('kick-modal').classList.contains('hidden')) return;
        if (Date.now() - lastPlayerActivityAt > afkMs) {
            showKickModal('You were kicked for being AFK for more than 5 minutes.');
            const user = window.user || window.fbAuth?.currentUser;
            broadcastDataPacket({ type: 'leave', uid: user?.uid });
            cleanUpPeerConnection();
            STATE = 'PAUSED';
            return;
        }
    }

    let deathStatLogged = false;

    export function setupDeathScreen() {
        if (!deathStatLogged) {
            deathStatLogged = true;
            recordCareerStat('deaths', 1);
        }

        const breakdownEl = document.getElementById('death-stats-breakdown');
        if (breakdownEl) {
            const cStats = getCareerStats();
            const durText = formatDurationCompact(getSessionDurationSeconds());
            const p = typeof window !== 'undefined' ? window.player : null;
            const ts = (typeof window !== 'undefined' && window.TILE_SIZE) ? window.TILE_SIZE : 40;
            const px = p && Number.isFinite(p.x) ? Math.floor(p.x / ts) : 0;
            const py = p && Number.isFinite(p.y) ? Math.floor(p.y / ts) : 0;
            const bKey = (typeof window !== 'undefined' && typeof window.getActiveBiomeAt === 'function' ? window.getActiveBiomeAt(px) : null) || 'plains';
            const bName = BIOME_DISPLAY_META?.[bKey]?.name || bKey;
            breakdownEl.classList.remove('hidden');
            breakdownEl.innerHTML = `
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center bg-[#11161d] border-2 border-[#333a41] p-2.5 font-['VT323']">
                    <div><div class="text-xs text-gray-400 uppercase">Sector</div><div class="text-lg text-cyan-300 font-bold truncate">${bName}</div></div>
                    <div><div class="text-xs text-gray-400 uppercase">Coords</div><div class="text-lg text-amber-300 font-mono font-bold">${px}, ${py}</div></div>
                    <div><div class="text-xs text-gray-400 uppercase">Run Time</div><div class="text-lg text-emerald-300 font-mono font-bold">${durText}</div></div>
                    <div><div class="text-xs text-gray-400 uppercase">Mobs Slain</div><div class="text-lg text-red-300 font-mono font-bold">${cStats.mobsDefeated}</div></div>
                </div>
            `;
        }

        const container = document.getElementById('death-tectonite-container');
        const respawnKeepBtn = document.getElementById('respawn-keep-items-btn');
        const balanceCountEl = document.getElementById('death-tectonite-balance-count');
        const gemIconEl = document.getElementById('death-tectonite-gem-icon');

        if (!container) return;

        const isHardcore = (typeof diff !== 'undefined' && diff && diff.permadeath) ||
                           (typeof currentDifficulty !== 'undefined' && currentDifficulty === 'hardcore');
        const keepInvActive = (typeof keepInventory !== 'undefined' && keepInventory) ||
                              (typeof window !== 'undefined' && window.keepInventory);

        if (isHardcore || keepInvActive) {
            container.classList.add('hidden');
            return;
        }

        const profileGems = (typeof getPlayerTectoniteGems === 'function') ? getPlayerTectoniteGems() : 0;
        let invGems = 0;
        const curInv = (typeof inventory !== 'undefined' && Array.isArray(inventory)) ? inventory : (typeof window !== 'undefined' && Array.isArray(window.inventory) ? window.inventory : []);
        const crystalId = (typeof IDS !== 'undefined' && IDS.TECTONITE_CRYSTAL) ? IDS.TECTONITE_CRYSTAL : 165;
        for (const item of curInv) {
            if (item && item.id === crystalId) {
                invGems += (item.count || 1);
            }
        }
        const totalTectonite = profileGems + invGems;

        container.classList.remove('hidden');

        if (balanceCountEl) {
            balanceCountEl.innerText = totalTectonite.toLocaleString();
        }

        if (gemIconEl) {
            const tex = (typeof textures !== 'undefined' && textures && textures[crystalId]) ? textures[crystalId] : null;
            if (tex && tex.src) {
                gemIconEl.innerHTML = `<img src="${tex.src}" class="w-6 h-6 pixelated inline-block object-contain" alt="Tectonite Gem" />`;
            } else {
                gemIconEl.innerHTML = getPixelTectoniteGemSvg(18);
            }
        }

        if (respawnKeepBtn) {
            if (totalTectonite >= 1) {
                respawnKeepBtn.removeAttribute('disabled');
                respawnKeepBtn.classList.remove('disabled', 'opacity-50', 'pointer-events-none', 'cursor-not-allowed', 'filter', 'grayscale');
                respawnKeepBtn.title = "Respawn immediately and retain all your items and equipped armor!";
            } else {
                respawnKeepBtn.setAttribute('disabled', 'true');
                respawnKeepBtn.classList.add('disabled', 'opacity-50', 'pointer-events-none', 'cursor-not-allowed', 'filter', 'grayscale');
                respawnKeepBtn.title = "You need at least 1 Tectonite Gem (from balance or inventory) to keep items.";
            }
        }
    }

    export function respawnWithTectoniteProtection() {
        const isHardcore = (typeof diff !== 'undefined' && diff && diff.permadeath) ||
                           (typeof currentDifficulty !== 'undefined' && currentDifficulty === 'hardcore');
        if (isHardcore) return;

        const profileGems = (typeof getPlayerTectoniteGems === 'function') ? getPlayerTectoniteGems() : 0;
        let invGems = 0;
        const curInv = (typeof inventory !== 'undefined' && Array.isArray(inventory)) ? inventory : (typeof window !== 'undefined' && Array.isArray(window.inventory) ? window.inventory : []);
        const crystalId = (typeof IDS !== 'undefined' && IDS.TECTONITE_CRYSTAL) ? IDS.TECTONITE_CRYSTAL : 165;
        let invSlotIndex = -1;
        for (let i = 0; i < curInv.length; i++) {
            const item = curInv[i];
            if (item && item.id === crystalId) {
                invGems += (item.count || 1);
                if (invSlotIndex === -1) invSlotIndex = i;
            }
        }

        const totalTectonite = profileGems + invGems;
        if (totalTectonite < 1) {
            if (typeof showToast === 'function') {
                showToast("You need 1 Tectonite Gem to keep your items!", "warning");
            }
            return;
        }

        if (profileGems >= 1) {
            if (typeof addPlayerTectoniteGems === 'function') {
                addPlayerTectoniteGems(-1);
            }
        } else if (invSlotIndex !== -1) {
            const slotItem = curInv[invSlotIndex];
            if (slotItem.count > 1) {
                slotItem.count--;
            } else {
                curInv[invSlotIndex] = null;
            }
        }

        if (typeof playSound === 'function') {
            playSound('tectonic_forge', { vol: 1.0 });
        }
        if (typeof showToast === 'function') {
            showToast("Tectonite Protection active: All items and armor retained!", "success");
        }

        respawn(true);
    }

    export function respawn(keepItems = false) {
        deathStatLogged = false;
        const deathMenu = document.getElementById('death-menu');
        if (deathMenu) deathMenu.classList.add('hidden');
        const hud = document.getElementById('hud');
        if (hud) hud.style.display = 'block';

        const curPlayer = player || (typeof window !== 'undefined' && window.player);
        if (!curPlayer) return;

        const keepInvActive = (typeof keepInventory !== 'undefined' && keepInventory) ||
                              (typeof window !== 'undefined' && window.keepInventory);
        if (!keepItems && !keepInvActive) {
            if (typeof inventory !== 'undefined' && Array.isArray(inventory)) {
                inventory.fill(null);
            }
            if (typeof equippedArmor !== 'undefined' && Array.isArray(equippedArmor)) {
                equippedArmor.fill(null);
            }
            if (typeof setEngineInventory === 'function') setEngineInventory(inventory);
            if (typeof setEngineEquippedArmor === 'function') setEngineEquippedArmor(equippedArmor);
            if (typeof window !== 'undefined') {
                window.inventory = inventory;
                window.equippedArmor = equippedArmor;
            }
        }

        const spawn = (typeof getInitialSpawnPoint === 'function') ? getInitialSpawnPoint() : { x: 50 * TILE_SIZE, y: 50 * TILE_SIZE };
        curPlayer.x = spawn.x;
        curPlayer.y = spawn.y;
        curPlayer.vx = 0;
        curPlayer.vy = 0;
        curPlayer.damageCooldown = 60;
        curPlayer.fallStartY = curPlayer.y;
        curPlayer.isGrounded = true;
        curPlayer.health = curPlayer.maxHealth || 20;
        curPlayer.isDead = false;
        curPlayer.hunger = 20;
        curPlayer.exhaustion = 0;
        curPlayer.oxygen = curPlayer.maxOxygen || 10;
        curPlayer.poisonTimer = 0;

        player = curPlayer;
        if (typeof window !== 'undefined') window.player = curPlayer;
        if (typeof setEnginePlayer === 'function') setEnginePlayer(curPlayer);

        const curCanvas = (typeof canvas !== 'undefined' ? canvas : null) || (typeof window !== 'undefined' && window.canvas) || (typeof document !== 'undefined' ? (document.getElementById('game-canvas') || document.getElementById('gameCanvas')) : null);
        const cW = curCanvas ? curCanvas.width : 1280;
        const cH = curCanvas ? curCanvas.height : 720;

        camera.x = curPlayer.x + (curPlayer.width || 24) / 2 - cW / 2;
        camera.y = curPlayer.y + (curPlayer.height || 48) / 2 - cH / 2;
        camera.x = Math.max(-cW / 3, Math.min(camera.x, WORLD_WIDTH * TILE_SIZE - cW + cW / 3));
        camera.y = Math.max(0, Math.min(camera.y, WORLD_HEIGHT * TILE_SIZE - cH));

        caveSkyOpacity = (typeof getPlayerCaveSkyOpacity === 'function') ? getPlayerCaveSkyOpacity() : 0;
        clearInputKeysState(keys);

        STATE = 'PLAYING';
        if (typeof window !== 'undefined') window.STATE = 'PLAYING';
        if (typeof setEngineState === 'function') setEngineState('PLAYING');
        if (typeof window.setGameState === 'function') window.setGameState('PLAYING');

        updateHealthUI();
        updateHungerUI();
        updateOxygenUI(false);
        updateArmorUI();
        updateHudArmorBar();
        updateUI();

        if (isMultiplayer && window.user && currentMpRoom) {
            syncLocalPlayerState(true);
        } else if (!isMultiplayer && typeof saveCurrentWorld === 'function') {
            saveCurrentWorld();
        }
    }


    export function toggleClouds() { 
        showClouds = !showClouds; 
        updateToggleBtnState('btn-toggle-clouds', showClouds);
        if (typeof window !== 'undefined') {
            window.showClouds = showClouds;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showClouds', showClouds);
        }
        saveCurrentSettings();
    }
    export function toggleDebug() {
        showDebug = !showDebug;
        updateToggleBtnState('btn-toggle-debug', showDebug);
        const dbg = document.getElementById('debug-info');
        if (dbg) dbg.classList.toggle('hidden', !showDebug);
        if (typeof window !== 'undefined') {
            window.showDebug = showDebug;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('showDebug', showDebug);
        }
        saveCurrentSettings();
    }
    export function toggleAutoJump() { 
        autoJumpEnabled = !autoJumpEnabled; 
        updateToggleBtnState('btn-toggle-autojump', autoJumpEnabled);
        if (typeof window !== 'undefined') {
            window.autoJumpEnabled = autoJumpEnabled;
            if (typeof window.setEngineSetting === 'function') window.setEngineSetting('autoJumpEnabled', autoJumpEnabled);
        }
        saveCurrentSettings();
    }
    export function toggleGraphics() {
        if (graphicsMode === 'base') {
            graphicsMode = 'advanced';
        } else if (graphicsMode === 'advanced') {
            graphicsMode = 'fabulous';
        } else {
            graphicsMode = 'base';
        }
        advancedGraphics = (graphicsMode !== 'base');
        fabulousGraphics = (graphicsMode === 'fabulous');
        if (typeof window !== 'undefined') {
            window.graphicsMode = graphicsMode;
            window.advancedGraphics = advancedGraphics;
            window.fabulousGraphics = fabulousGraphics;
            if (typeof window.setEngineGraphicsMode === 'function') {
                window.setEngineGraphicsMode(graphicsMode);
            }
        }
        localStorage.setItem('swc_graphics_mode', graphicsMode);
        localStorage.setItem('swc_advanced_graphics', advancedGraphics ? 'true' : 'false');
        updateGraphicsButton();
        saveCurrentSettings();
    }
    export function cycleFpsCap() {
        let currentIndex = FPS_CAP_OPTIONS.indexOf(fpsCap);
        if (currentIndex === -1) currentIndex = 0;
        fpsCap = FPS_CAP_OPTIONS[(currentIndex + 1) % FPS_CAP_OPTIONS.length];
        localStorage.setItem('swc_fps_cap', String(fpsCap));
        if (typeof setEngineFpsCap === 'function') {
            setEngineFpsCap(fpsCap);
        }
        if (typeof window !== 'undefined') {
            window.fpsCap = fpsCap;
            if (typeof window.setEngineFpsCap === 'function') {
                window.setEngineFpsCap(fpsCap);
            }
        }
        const btn = document.getElementById('btn-toggle-fps-cap');
        if (btn) btn.innerText = getFpsCapText(fpsCap);
        saveCurrentSettings();
    }

    export function isTouchDeviceDetected() {
        if (typeof window === 'undefined') return false;
        const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
        const touchCapable = ('ontouchstart' in window) || ((typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0));
        return coarse || (touchCapable && window.innerWidth <= 1024);
    }

    export function syncTouchControlsVisibility() {
        if (typeof document === 'undefined' || typeof window === 'undefined') return;
        const mobileEl = document.getElementById('mobile-controls');
        const quickBar = document.getElementById('hud-mobile-quickbar');
        const enabled = (touchControlsMode === 'on') || (touchControlsMode === 'auto' && isTouchDeviceDetected());
        const st = window.STATE;
        const invOpen = !!window.isInventoryOpen;
        const cornerClock = document.getElementById('hud-bottom-clock');
        if (cornerClock) cornerClock.classList.toggle('hud-touch-suppressed', enabled && st === 'PLAYING');
        applyControlHintsVisibility();

        if (quickBar) {
            if (enabled && st === 'PLAYING') {
                quickBar.classList.remove('hidden');
                quickBar.classList.add('flex');
            } else {
                quickBar.classList.add('hidden');
                quickBar.classList.remove('flex');
            }
        }
        if (mobileEl) {
            if (enabled && st === 'PLAYING' && !invOpen) {
                mobileEl.classList.remove('hidden');
                mobileEl.classList.add('flex');
            } else {
                mobileEl.classList.add('hidden');
                mobileEl.classList.remove('flex');
            }
        }
    }

    export function cycleTouchControlsMode() {
        const order = ['auto', 'on', 'off'];
        const idx = order.indexOf(touchControlsMode);
        touchControlsMode = order[(idx + 1) % order.length];
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('swc_touch_controls', touchControlsMode);
        }
        const btn = document.getElementById('btn-toggle-touch-controls');
        if (btn) btn.innerText = touchControlsMode.toUpperCase();
        syncTouchControlsVisibility();
        saveCurrentSettings();
    }

    export function openFabulousSettingsModal() {
        const modal = document.getElementById('fabulous-settings-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        const tabContent = document.getElementById('fabulous-tab-content');
        if (tabContent) {
            tabContent.style.setProperty('display', 'flex', 'important');
        }
        renderFabulousSettingsUI();
    }

    export function closeFabulousSettingsModal() {
        const modal = document.getElementById('fabulous-settings-modal');
        if (modal) modal.classList.add('hidden');
    }

    export function selectFabulousPreset(presetName) {
        if (typeof applyFabulousPreset === 'function') {
            applyFabulousPreset(presetName);
        } else if (typeof window !== 'undefined' && typeof window.applyFabulousPreset === 'function') {
            window.applyFabulousPreset(presetName);
        }
        renderFabulousSettingsUI();
    }

    export function toggleFabulousOption(optionKey) {
        const curCfg = (typeof window !== 'undefined' && window.fabulousConfig) ? window.fabulousConfig : fabulousConfig;
        const currentVal = !!curCfg[optionKey];
        const nextVal = !currentVal;
        const patch = { [optionKey]: nextVal, preset: 'custom' };
        if (typeof setFabulousConfig === 'function') {
            setFabulousConfig(patch);
        } else if (typeof window !== 'undefined' && typeof window.setFabulousConfig === 'function') {
            window.setFabulousConfig(patch);
        }
        renderFabulousSettingsUI();
    }

    export function resetFabulousDefaults() {
        selectFabulousPreset('high');
    }

    export function renderFabulousSettingsUI() {
        const curCfg = (typeof window !== 'undefined' && window.fabulousConfig) ? window.fabulousConfig : fabulousConfig;
        if (!curCfg) return;

        // Ensure options tab content is visible
        const tabContent = document.getElementById('fabulous-tab-content');
        if (tabContent) {
            tabContent.style.setProperty('display', 'flex', 'important');
        }

        // 1. Update active preset badge
        const badge = document.getElementById('fabulous-active-preset-badge');
        const activePreset = curCfg.preset || 'custom';
        if (badge) {
            badge.innerText = activePreset.toUpperCase();
        }

        // Highlight active preset tab button
        const presets = ['low', 'medium', 'high', 'custom'];
        presets.forEach(p => {
            const pBtn = document.getElementById(`btn-fab-preset-${p}`);
            if (pBtn) {
                if (activePreset === p) {
                    pBtn.classList.add('active');
                    if (p === 'custom') pBtn.style.display = 'inline-flex';
                } else {
                    pBtn.classList.remove('active');
                    if (p === 'custom') pBtn.style.display = 'none';
                }
            }
        });

        // 2. Update each of the 11 option buttons (standard mc-btn styling)
        const optionKeys = [
            'colorGrading', 'volumetricFog', 'godRays', 'vignette', 'heatShimmer',
            'foliageSway', 'windBreeze', 'waterEffects', 'ambientParticles', 'lavaGlow', 'bloomAura'
        ];

        optionKeys.forEach(key => {
            const btn = document.getElementById(`btn-fab-opt-${key}`);
            if (btn) {
                const isOn = !!curCfg[key];
                btn.innerText = isOn ? "ON" : "OFF";
                btn.className = isOn ? "mc-btn is-on" : "mc-btn is-off";
            }
        });
    }
    export function toggleIntro() {
        introEnabled = !introEnabled;
        localStorage.setItem('swc_intro_enabled', introEnabled ? 'true' : 'false');
        updateToggleBtnState('btn-toggle-intro', introEnabled);
        saveCurrentSettings();
    }

    export function getMemoryUsageText() {
        if (performance.memory && Number.isFinite(performance.memory.usedJSHeapSize)) {
            const usedMb = performance.memory.usedJSHeapSize / (1024 * 1024);
            const limitMb = performance.memory.jsHeapSizeLimit / (1024 * 1024);
            return `${usedMb.toFixed(1)} MB / ${limitMb.toFixed(0)} MB`;
        }
        return 'Unavailable in this browser';
    }

    export function checkNearFurnace() {
        const p = player || (typeof window !== 'undefined' ? window.player : null);
        if (!p) return null;
        let px = Math.floor((p.x + p.width / 2) / TILE_SIZE); 
        let py = Math.floor((p.y + p.height / 2) / TILE_SIZE);
        const w = (typeof world !== 'undefined' && world) || (typeof window !== 'undefined' ? window.world : null);
        if (!w) return null;
        for(let x = px - 3; x <= px + 3; x++) {
            for(let y = py - 3; y <= py + 3; y++) {
                if(x >= 0 && x < WORLD_WIDTH && y >= 0 && y < WORLD_HEIGHT && w[x] && w[x][y] === IDS.FURNACE) {
                    return { x, y };
                }
            }
        }
        return null;
    }

    export function findNearbyWorkstation() {
        const p = player || (typeof window !== 'undefined' ? window.player : null);
        if (!p) return null;
        const w = (typeof world !== 'undefined' && world) || (typeof window !== 'undefined' ? window.world : null);
        if (!w) return null;

        const pCX = p.x + p.width / 2;
        const pCY = p.y + p.height / 2;
        const px = Math.floor(pCX / TILE_SIZE);
        const py = Math.floor(pCY / TILE_SIZE);

        const m = (typeof window !== 'undefined' && window.mouse) ? window.mouse : ((typeof mouse !== 'undefined' && mouse) ? mouse : null);
        let mTileX = -999, mTileY = -999;
        if (m && Number.isFinite(m.worldX) && Number.isFinite(m.worldY)) {
            mTileX = Math.floor(m.worldX / TILE_SIZE);
            mTileY = Math.floor(m.worldY / TILE_SIZE);
        }

        const candidates = [];
        for (let x = px - 3; x <= px + 3; x++) {
            for (let y = py - 3; y <= py + 3; y++) {
                if (x < 0 || x >= WORLD_WIDTH || y < 0 || y >= WORLD_HEIGHT) continue;
                const bId = w[x]?.[y];
                if (bId === IDS.FURNACE || bId === IDS.CRAFTING_TABLE) {
                    const bCX = (x + 0.5) * TILE_SIZE;
                    const bCY = (y + 0.5) * TILE_SIZE;
                    const distP = Math.hypot(pCX - bCX, pCY - bCY);
                    if (distP > 3.6 * TILE_SIZE) continue;

                    const isDirectMouse = (x === mTileX && y === mTileY);
                    const distM = (m && Number.isFinite(m.worldX)) ? Math.hypot(m.worldX - bCX, m.worldY - bCY) : 9999;
                    const isFacing = p.facingRight ? (bCX >= pCX - 8) : (bCX <= pCX + 8);

                    let score = distP;
                    if (isFacing) score -= 1.2 * TILE_SIZE;
                    if (distM < 2.5 * TILE_SIZE) score -= (2.5 * TILE_SIZE - distM) * 0.5;
                    if (isDirectMouse) score -= 10000;

                    candidates.push({ type: bId, x, y, score, distP });
                }
            }
        }

        if (candidates.length === 0) return null;
        candidates.sort((a, b) => a.score - b.score);
        return candidates[0];
    }

    export function toggleInventory() {
        isInventoryOpen = !isInventoryOpen;
        if (typeof window !== 'undefined') window.isInventoryOpen = isInventoryOpen;
        if (typeof setEngineIsInventoryOpen === 'function') setEngineIsInventoryOpen(isInventoryOpen);
        if (typeof window !== 'undefined' && typeof window.setMainIsInventoryOpen === 'function') window.setMainIsInventoryOpen(isInventoryOpen);
        const container = document.getElementById('inventory-container');
        if (isInventoryOpen) {
            if (container) container.classList.remove('hidden');
            clearInputKeysState(keys);

            // If neither furnace nor chest was explicitly opened prior to this (e.g. opened via 'E' key), determine best nearby station
            if (!openedFurnace && !openedChest) {
                const bestStation = findNearbyWorkstation();
                if (bestStation && bestStation.type === IDS.FURNACE) {
                    const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
                    let f = liveFurnaces.find(item => item.x === bestStation.x && item.y === bestStation.y);
                    if (!f) {
                        f = { x: bestStation.x, y: bestStation.y, input: null, fuel: null, output: null, progress: 0, burnTime: 0, maxBurnTime: 0 };
                        liveFurnaces.push(f);
                    }
                    setOpenedFurnace(f);
                    if (typeof window !== 'undefined' && typeof window.setMainOpenedFurnace === 'function') {
                        window.setMainOpenedFurnace(f);
                    }
                }
            }

            updateUI();
            const tip = typeof document !== 'undefined' ? (document.getElementById('item-tooltip') || document.getElementById('tooltip')) : null;
            if (tip) tip.style.display = 'none';
            syncTouchControlsVisibility();
            unlockAchievement('taking_inventory');
        } 
        else {
            if (container) container.classList.add('hidden');
            syncTouchControlsVisibility();
            if (typeof window !== 'undefined' && typeof window.resetMouseInputState === 'function') {
                window.resetMouseInputState();
            }
            hotbarWheelLockUntil = performance.now() + 500;
            if (heldItemObj) { 
                if(!giveItem(heldItemObj.id, heldItemObj.count)) { } 
                setHeldItemObj(null); 
                heldItemIndex = -1; 
            }
            const wasChestOpen = !!(openedChest || (typeof window !== 'undefined' && window.openedChest));
            openedFurnace = null;
            openedChest = null;
            if (typeof window !== 'undefined') {
                window.openedFurnace = null;
                window.openedChest = null;
                if (typeof window.setMainOpenedFurnace === 'function') window.setMainOpenedFurnace(null);
                if (typeof window.setMainOpenedChest === 'function') window.setMainOpenedChest(null);
            }
            if (wasChestOpen && !isMultiplayer) {
                saveCurrentWorld();
            }
            const searchInput = document.getElementById('crafting-search');
            if (searchInput && document.activeElement === searchInput) {
                searchInput.blur();
            }
            releaseMenuFocusToGame();
        }
        if (typeof MouseEvent !== 'undefined' && typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
            window.dispatchEvent(new MouseEvent('mousemove', {clientX: mouse ? mouse.clientX : 0, clientY: mouse ? mouse.clientY : 0}));
        }
    }

    export function updateHealthUI() {
        const curPlayer = (typeof window !== 'undefined' && window.player) ? window.player : player;
        if (!curPlayer) return;
        const hb = document.getElementById('health-bar');
        if (hb) {
            hb.innerHTML = '';
            let fullHearts = Math.floor(curPlayer.health / 2);
            let hasHalf = (curPlayer.health % 2) === 1;
            let isPoisoned = curPlayer.poisonTimer > 0;
            for (let i = 0; i < 10; i++) { 
                let h = document.createElement('div'); 
                if (i < fullHearts) h.className = isPoisoned ? 'heart heart-poison-full' : 'heart heart-full';
                else if (i === fullHearts && hasHalf) h.className = isPoisoned ? 'heart heart-poison-half' : 'heart heart-half';
                else h.className = 'heart heart-empty';
                hb.appendChild(h); 
            }
        }
        updateHudArmorBar();
    }
    export function updateHungerUI() {
        const curPlayer = (typeof window !== 'undefined' && window.player) ? window.player : player;
        if (!curPlayer) return;
        const hb = document.getElementById('hunger-bar'); 
        if (!hb) return;
        hb.innerHTML = '';
        hb.classList.toggle('shake-ui', curPlayer.hunger === 0);
        let fullShanks = Math.floor(curPlayer.hunger / 2);
        let hasHalf = (curPlayer.hunger % 2) === 1;
        for (let i = 0; i < 10; i++) { 
            let m = document.createElement('div'); 
            if (i < fullShanks) m.className = 'hunger hunger-full';
            else if (i === fullShanks && hasHalf) m.className = 'hunger hunger-half';
            else m.className = 'hunger hunger-empty';
            hb.appendChild(m); 
        }
        updateOxygenUI();
    }
    export function updateOxygenUI(isSubmerged = false) {
        const curPlayer = (typeof window !== 'undefined' && window.player) ? window.player : player;
        if (!curPlayer) return;
        const oxygenBar = document.getElementById('oxygen-bar');
        if (!oxygenBar) return;
        oxygenBar.classList.toggle('visible', isSubmerged || curPlayer.oxygen < curPlayer.maxOxygen);
        oxygenBar.innerHTML = '';
        for (let i = 0; i < curPlayer.maxOxygen; i++) {
            const bubble = document.createElement('div');
            bubble.className = `oxygen-bubble${i < Math.ceil(curPlayer.oxygen) ? '' : ' empty'}`;
            oxygenBar.appendChild(bubble);
        }
    }

    export function triggerHotbarItemPopup() {
        const nameEl = document.getElementById('hotbar-item-name');
        let sel = inventory[selectedHotbarIndex];
        if (hotbarPopupTimeout) clearTimeout(hotbarPopupTimeout);
        if (sel && (sel.customName || ID_NAMES[sel.id])) {
            nameEl.innerText = sel.customName || ID_NAMES[sel.id];
            nameEl.style.display = 'block';
            nameEl.style.opacity = '1';
            hotbarPopupTimeout = setTimeout(() => {
                nameEl.style.opacity = '0';
                nameEl.style.display = 'none';
            }, 2000);
        } else {
            nameEl.style.opacity = '0';
            nameEl.style.display = 'none';
        }
    }

    export function getSmeltResult(id) {
        if (id === IDS.RAW_PORKCHOP) return IDS.COOKED_PORKCHOP;
        if (id === IDS.RAW_CHICKEN) return IDS.COOKED_CHICKEN;
        if (id === IDS.RAW_MUTTON) return IDS.COOKED_MUTTON;
        if (id === IDS.RAW_BEEF) return IDS.COOKED_BEEF;
        if (id === IDS.GOLD_ORE) return IDS.GOLD_INGOT;
        if (id === IDS.IRON_ORE) return IDS.IRON_INGOT;
        if (id === IDS.COAL_ORE) return IDS.COAL;
        if (id === IDS.COBBLESTONE) return IDS.STONE;
        return null;
    }
    export function getFuelValue(id) {
        if (id === IDS.COAL) return 1600;
        if (id === IDS.LAVA_BUCKET) return 20000;
        if (id === IDS.WOOD || id === IDS.PLANKS || id === IDS.JUNGLE_WOOD || id === IDS.JUNGLE_PLANKS) return 300;
        if (id === IDS.CHEST || id === IDS.CRAFTING_TABLE || id === IDS.DOOR || id === IDS.JUNGLE_DOOR ||
            id === IDS.WOODEN_STAIRS || id === IDS.WOODEN_STAIRS_RIGHT || id === IDS.WOODEN_STAIRS_LEFT) return 300;
        if (id === IDS.STICK || id === IDS.LADDER || id === IDS.SIGN) return 100;
        if (id === IDS.WOOD_PICKAXE || id === IDS.WOOD_AXE || id === IDS.WOOD_SWORD || id === IDS.WOOD_SHOVEL || id === IDS.WOOD_HOE) return 200;
        if (id === IDS.SAPLING || id === IDS.JUNGLE_SAPLING || id === IDS.BAMBOO) return 100;
        return 0;
    }

    export function updateFurnaceVisual(furnace) {
        const curOpened = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
        if (!furnace || curOpened !== furnace || !isInventoryOpen) return;
        const flame = document.getElementById('f-flame');
        const progress = document.getElementById('f-prog');
        const isBurning = furnace.burnTime > 0;

        if (flame) flame.style.height = isBurning ? `${Math.round((furnace.burnTime / furnace.maxBurnTime) * 100)}%` : '0%';
        if (progress) progress.style.width = `${Math.min(100, Math.round((furnace.progress / 200) * 100))}%`;

        const fireChamber = document.getElementById('furnace-fire-chamber');
        if (fireChamber) fireChamber.classList.toggle('is-burning', isBurning);

        const workspace = document.querySelector('.furnace-workspace');
        if (workspace) workspace.classList.toggle('is-burning', isBurning);
    }

    export function moveItemToContainer(sourceItem, targetArray, startIndex = 0, endIndex = targetArray.length) {
        if (!sourceItem || sourceItem.count <= 0) return true;
        const maxStack = getItemMaxStack(sourceItem.id);

        // Pass 1: Smart Stacking into existing non-full matching stacks
        if (maxStack > 1) {
            for (let i = startIndex; i < endIndex; i++) {
                const target = targetArray[i];
                if (target && target.id === sourceItem.id && target.count < maxStack) {
                    const space = maxStack - target.count;
                    const toMove = Math.min(space, sourceItem.count);
                    target.count += toMove;
                    sourceItem.count -= toMove;
                    if (sourceItem.count <= 0) return true;
                }
            }
        }

        // Pass 2: Place remaining into first available empty slots
        for (let i = startIndex; i < endIndex; i++) {
            if (!targetArray[i]) {
                const toMove = Math.min(maxStack, sourceItem.count);
                targetArray[i] = {
                    id: sourceItem.id,
                    count: toMove,
                    ...(sourceItem.durability !== undefined ? { durability: sourceItem.durability, maxDurability: sourceItem.maxDurability } : {}),
                    ...(sourceItem.customName ? { customName: sourceItem.customName } : {}),
                    ...(sourceItem.trackId ? { trackId: sourceItem.trackId } : {})
                };
                sourceItem.count -= toMove;
                if (sourceItem.count <= 0) return true;
            }
        }

        return sourceItem.count <= 0;
    }

    export function handleSlotClick(index, type, isShift, isRightClick = false) {
        const curOpenedFurnace = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
        const curOpenedChest = openedChest || (typeof window !== 'undefined' ? window.openedChest : null);
        const containerItems = type === 'inv' ? inventory : type === 'chest' ? curOpenedChest?.chest.items : curOpenedFurnace;
        if (!containerItems) return;
        let currentItem = containerItems[index];
        
        if (isShift && currentItem && !heldItemObj && !isRightClick) {
            if (curOpenedChest) {
                if (type === 'inv') {
                    moveItemToContainer(currentItem, curOpenedChest.chest.items, 0, curOpenedChest.size);
                    if (currentItem.count <= 0) containerItems[index] = null;
                } else if (type === 'chest') {
                    let done = moveItemToContainer(currentItem, inventory, 0, 9);
                    if (!done && currentItem.count > 0) {
                        moveItemToContainer(currentItem, inventory, 9, 27);
                    }
                    if (currentItem.count <= 0) containerItems[index] = null;
                }
                syncChest(curOpenedChest.key);
                if (!isMultiplayer) saveCurrentWorld();
            } else if (curOpenedFurnace) {
                if (type === 'inv') {
                    if (getSmeltResult(currentItem.id)) {
                        let fInput = curOpenedFurnace.input;
                        if (!fInput) {
                            curOpenedFurnace.input = { id: currentItem.id, count: currentItem.count };
                            containerItems[index] = null;
                        } else if (fInput.id === currentItem.id && fInput.count < 64) {
                            let space = 64 - fInput.count;
                            let add = Math.min(space, currentItem.count);
                            fInput.count += add;
                            currentItem.count -= add;
                            if (currentItem.count <= 0) containerItems[index] = null;
                        }
                    } else if (getFuelValue(currentItem.id) > 0) {
                        let fFuel = curOpenedFurnace.fuel;
                        if (!fFuel) {
                            curOpenedFurnace.fuel = { id: currentItem.id, count: currentItem.count };
                            containerItems[index] = null;
                        } else if (fFuel.id === currentItem.id && fFuel.count < 64) {
                            let space = 64 - fFuel.count;
                            let add = Math.min(space, currentItem.count);
                            fFuel.count += add;
                            currentItem.count -= add;
                            if (currentItem.count <= 0) containerItems[index] = null;
                        }
                    }
                } else if (type === 'furnace') {
                    let done = moveItemToContainer(currentItem, inventory, 0, 9);
                    if (!done && currentItem.count > 0) {
                        moveItemToContainer(currentItem, inventory, 9, 27);
                    }
                    if (index === 'output' && currentItem.id === IDS.IRON_INGOT) unlockAchievement('acquire_hardware');
                    if (currentItem.count <= 0) containerItems[index] = null;
                }
                if (!isMultiplayer) saveCurrentWorld();
            } else {
                if (type === 'inv') {
                    if (isArmor(currentItem.id)) {
                        const slotIdx = getArmorSlotIndex(currentItem.id);
                        if (slotIdx !== -1) {
                            const oldPiece = equippedArmor[slotIdx];
                            equippedArmor[slotIdx] = currentItem;
                            containerItems[index] = oldPiece;
                            playSound('pop');
                            checkArmorAchievements();
                            updateArmorUI();
                            updateUI();
                            return;
                        }
                    } else if (currentItem.id === IDS.TORCH && index !== 27 && !inventory[27]) {
                        inventory[27] = currentItem;
                        containerItems[index] = null;
                        playSound('pop');
                        updateUI();
                        updateArmorUI();
                        return;
                    }
                    let tStart = (index < 9 || index === 27) ? 9 : 0; 
                    let tEnd = (index < 9 || index === 27) ? 27 : 9;
                    moveItemToContainer(currentItem, inventory, tStart, tEnd);
                    if (currentItem.count <= 0) containerItems[index] = null;
                }
            }
        } else {
            if (!heldItemObj) {
                if (currentItem) {
                    if (isRightClick && currentItem.count > 1) {
                        let half = Math.ceil(currentItem.count / 2); let rem = currentItem.count - half;
                        heldItemObj = { id: currentItem.id, count: half, ...(currentItem.durability !== undefined ? { durability: currentItem.durability, maxDurability: currentItem.maxDurability } : {}) };
                        currentItem.count = rem;
                    } else {
                        heldItemObj = currentItem;
                        containerItems[index] = null;
                    }
                    if (type === 'furnace' && index === 'output') {
                        if (heldItemObj?.id === IDS.IRON_INGOT) unlockAchievement('acquire_hardware');
                        playSound('pop');
                    }
                }
            } else {
                // Furnace slot interaction rules
                if (type === 'furnace') {
                    if (index === 'output') {
                        // Output slot is strictly take-only! You cannot put items into it.
                        const maxStack = getItemMaxStack(heldItemObj.id);
                        if (currentItem && currentItem.id === heldItemObj.id && maxStack > 1 && heldItemObj.count < maxStack) {
                            let space = maxStack - heldItemObj.count;
                            let amount = Math.min(space, currentItem.count);
                            heldItemObj.count += amount;
                            currentItem.count -= amount;
                            if (currentItem.count <= 0) containerItems[index] = null;
                            if (heldItemObj.id === IDS.IRON_INGOT) unlockAchievement('acquire_hardware');
                            playSound('pop');
                        }
                        setHeldItemObj(heldItemObj);
                        updateUI(false);
                        return;
                    }
                    if (index === 'input' && !getSmeltResult(heldItemObj.id)) {
                        setHeldItemObj(heldItemObj);
                        updateUI(false);
                        return;
                    }
                    if (index === 'fuel' && getFuelValue(heldItemObj.id) <= 0) {
                        setHeldItemObj(heldItemObj);
                        updateUI(false);
                        return;
                    }
                }

                if (currentItem) {
                    const maxStack = getItemMaxStack(currentItem.id);
                    if (currentItem.id === heldItemObj.id && maxStack > 1 && currentItem.count < maxStack) {
                        if (isRightClick) {
                            currentItem.count += 1; heldItemObj.count -= 1;
                            if (heldItemObj.count <= 0) heldItemObj = null;
                        } else {
                            let space = maxStack - currentItem.count; let amount = Math.min(space, heldItemObj.count);
                            currentItem.count += amount; heldItemObj.count -= amount;
                            if (heldItemObj.count <= 0) heldItemObj = null;
                        }
                    } else if (!isRightClick) {
                        let temp = currentItem;
                        containerItems[index] = heldItemObj;
                        heldItemObj = temp;
                    }
                } else {
                    if (isRightClick) {
                        let placedItem = { id: heldItemObj.id, count: 1, ...(heldItemObj.durability !== undefined ? { durability: heldItemObj.durability, maxDurability: heldItemObj.maxDurability } : {}), ...(heldItemObj.customName ? { customName: heldItemObj.customName } : {}), ...(heldItemObj.trackId ? { trackId: heldItemObj.trackId } : {}) };
                        containerItems[index] = placedItem;
                        heldItemObj.count -= 1;
                        if (heldItemObj.count <= 0) heldItemObj = null;
                    } else {
                        containerItems[index] = heldItemObj;
                        heldItemObj = null;
                    }
                }
            }
            if (curOpenedChest && type === 'chest') {
                syncChest(curOpenedChest.key);
                if (!isMultiplayer) saveCurrentWorld();
            }
            if (type === 'furnace' && !isMultiplayer) {
                saveCurrentWorld();
            }
        }
        
        setHeldItemObj(heldItemObj);
        heldItemDraggedOutside = false;
        updateUI(false);
    }

    export function populateSlotItemDOM(slot, item, imgClass = 'w-8 h-8') {
        if (!item || !item.id) {
            delete slot.dataset.tip;
            return;
        }
        slot.dataset.tip = item.customName || ID_NAMES[item.id] || '';
        ensureToolDurability(item);
        const img = document.createElement('img');
        img.src = textures[item.id]?.src || '';
        img.className = `${imgClass} pixelated pointer-events-none`;
        slot.appendChild(img);
        if (item.count > 1) {
            const count = document.createElement('span');
            count.className = 'item-count pointer-events-none';
            count.innerText = item.count;
            slot.appendChild(count);
        }
        addDurabilityBar(slot, item);
    }

    export function setupFurnaceSlot(elementId, slotKey) {
        const slot = document.getElementById(elementId);
        if (!slot) return;
        slot.innerHTML = '';
        slot.onmousedown = (e) => { 
            e.preventDefault();
            window.getSelection()?.removeAllRanges();
            if(e.button === 0 || e.button === 2) handleSlotClick(slotKey, 'furnace', e.shiftKey, e.button === 2); 
        };
        const curOpened = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
        if (curOpened && curOpened[slotKey]) {
            populateSlotItemDOM(slot, curOpened[slotKey]);
        }
    }

    export let craftingSearchQuery = '';

    export function handleCraftingSearch(query) {
        craftingSearchQuery = (query || '').trim().toLowerCase();
        const clearBtn = document.getElementById('crafting-search-clear');
        if (clearBtn) clearBtn.classList.toggle('hidden', !craftingSearchQuery);
        renderCraftingRecipes();
    }

    export function clearCraftingSearch() {
        craftingSearchQuery = '';
        const searchInput = document.getElementById('crafting-search');
        if (searchInput) searchInput.value = '';
        const clearBtn = document.getElementById('crafting-search-clear');
        if (clearBtn) clearBtn.classList.add('hidden');
        renderCraftingRecipes();
    }

    // ============================================================
    // RECIPE PINNING (HUD TRACKER & CRAFTING TABLE)
    // ============================================================
    export let pinnedRecipeIndex = null;

    export function loadPinnedRecipe() {
        try {
            if (typeof localStorage !== 'undefined') {
                const saved = localStorage.getItem('swc_pinned_recipe_v1');
                if (saved !== null && saved !== '') {
                    const parsed = parseInt(saved, 10);
                    if (!isNaN(parsed) && parsed >= 0 && parsed < RECIPES.length) {
                        pinnedRecipeIndex = parsed;
                        return;
                    }
                }
            }
        } catch (e) {}
        pinnedRecipeIndex = null;
    }

    export function getPinnedRecipeIndex() {
        return pinnedRecipeIndex;
    }

    export function pinRecipe(recipeIndex) {
        if (pinnedRecipeIndex === recipeIndex) {
            unpinRecipe();
            return;
        }
        if (recipeIndex >= 0 && recipeIndex < RECIPES.length) {
            pinnedRecipeIndex = recipeIndex;
            try {
                if (typeof localStorage !== 'undefined') {
                    localStorage.setItem('swc_pinned_recipe_v1', recipeIndex.toString());
                }
            } catch (e) {}
            renderPinnedRecipeHUD();
            renderCraftingRecipes();
        }
    }

    export function unpinRecipe(e) {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        pinnedRecipeIndex = null;
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem('swc_pinned_recipe_v1');
            }
        } catch (e) {}
        renderPinnedRecipeHUD();
        renderCraftingRecipes();
    }

    export function handlePinnedRecipeClick(e) {
        if (e && e.target && typeof e.target.closest === 'function' && e.target.closest('.hud-pinned-unpin-btn')) return;
        if (typeof isInventoryOpen !== 'undefined' && !isInventoryOpen) {
            if (typeof window !== 'undefined' && typeof window.toggleInventory === 'function') {
                window.toggleInventory();
            } else if (typeof toggleInventory === 'function') {
                toggleInventory();
            }
        }
    }

    export function renderPinnedRecipeHUD() {
        const hudEl = document.getElementById('hud-pinned-recipe');
        const contentEl = document.getElementById('hud-pinned-content');
        if (!hudEl || !contentEl) return;

        if (pinnedRecipeIndex === null || !RECIPES[pinnedRecipeIndex]) {
            hudEl.classList.add('hidden');
            contentEl.innerHTML = '';
            return;
        }

        const recipe = RECIPES[pinnedRecipeIndex];
        const output = recipe.output;
        const outName = ID_NAMES[output.id] || 'Item';
        const outTex = (typeof textures !== 'undefined' && textures[output.id]) ? textures[output.id].src : '';
        const nearTable = checkNearCraftingTable();

        let allIngredientsReady = true;
        let materialsSummary = [];

        recipe.inputs.forEach(r => {
            const has = getRecipeInputCount(r);
            const needed = r.count;
            const ready = (has >= needed);
            if (!ready) allIngredientsReady = false;
            materialsSummary.push({
                id: r.id,
                name: r.name || ID_NAMES[r.id] || 'Material',
                tex: (typeof textures !== 'undefined' && textures[r.id]) ? textures[r.id].src : '',
                has,
                needed,
                ready
            });
        });

        const canCraftNow = allIngredientsReady && (!recipe.reqTable || nearTable);

        let html = `
            <!-- Target Item Header -->
            <div class="flex items-center justify-between gap-1.5 pb-1 mb-1 border-b border-[#3b4752]">
                <div class="flex items-center gap-1.5 min-w-0">
                    <img src="${outTex}" class="w-6 h-6 pixelated shrink-0" alt="${outName}" />
                    <span class="text-white text-lg font-bold truncate leading-none">${outName} x${output.count}</span>
                </div>
                <span class="text-[11px] ${recipe.reqTable ? (nearTable ? 'bg-emerald-950 text-emerald-300 border-emerald-600' : 'bg-amber-950 text-amber-300 border-amber-600') : 'bg-slate-800 text-slate-300 border-slate-600'} border px-1 py-0.2 rounded font-['VT323'] leading-none shrink-0">
                    ${recipe.reqTable ? (nearTable ? '3x3 Table' : 'Need Table') : '2x2 Hand'}
                </span>
            </div>

            <!-- Ingredients Checklist -->
            <div class="flex flex-col gap-1 my-1">
        `;

        materialsSummary.forEach(mat => {
            const percent = Math.min(100, Math.round((mat.has / mat.needed) * 100));
            html += `
                <div class="flex flex-col">
                    <div class="flex items-center justify-between text-base leading-none">
                        <div class="flex items-center gap-1 min-w-0">
                            <img src="${mat.tex}" class="w-4 h-4 pixelated shrink-0" alt="${mat.name}" />
                            <span class="${mat.ready ? 'text-gray-200' : 'text-gray-300'} truncate">${mat.name}</span>
                        </div>
                        <div class="flex items-center gap-1 shrink-0 ml-1">
                            <span class="${mat.ready ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}">
                                ${mat.has}/${mat.needed}
                            </span>
                            ${mat.ready ? '<span class="text-emerald-400 text-xs font-bold leading-none">✓</span>' : ''}
                        </div>
                    </div>
                    <div class="w-full bg-[#12161b] h-1 border border-[#2b353f] mt-0.5 overflow-hidden">
                        <div class="h-full ${mat.ready ? 'bg-emerald-500' : 'bg-amber-500'}" style="width: ${percent}%;"></div>
                    </div>
                </div>
            `;
        });

        html += `</div>`;

        if (canCraftNow) {
            html += `
                <div class="text-xs text-emerald-300 font-bold bg-emerald-950/80 border border-emerald-500/80 px-1.5 py-0.5 text-center mt-1.5 leading-tight animate-pulse">
                    READY TO CRAFT! [E]
                </div>
            `;
        } else if (allIngredientsReady && recipe.reqTable && !nearTable) {
            html += `
                <div class="text-xs text-amber-300 font-bold bg-amber-950/80 border border-amber-500/80 px-1.5 py-0.5 text-center mt-1.5 leading-tight">
                    MATERIALS READY! FIND TABLE
                </div>
            `;
        } else {
            const remaining = materialsSummary.filter(m => !m.ready).length;
            html += `
                <div class="text-[11px] text-gray-400 bg-black/40 px-1.5 py-0.5 text-center mt-1 leading-tight">
                    ${remaining} material${remaining === 1 ? '' : 's'} needed
                </div>
            `;
        }

        contentEl.innerHTML = html;
        hudEl.classList.remove('hidden');
    }

    try { loadPinnedRecipe(); } catch(e) {}

    export function formatMusicTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    let isScrubbingMusic = false;

    export function updateMusicPlayerHUD() {
        const hud = document.getElementById('hud-music-player');
        if (!hud) return;

        const activeTrack = (typeof jukebox !== 'undefined') ? jukebox.getActiveTrack() : null;
        const isPlaying = (typeof jukebox !== 'undefined') ? jukebox.isPlaying : false;

        if (!activeTrack && !isPlaying) {
            hud.classList.add('hidden');
            return;
        }

        hud.classList.remove('hidden');

        const titleEl = document.getElementById('hud-music-title');
        const seekEl = document.getElementById('hud-music-seek');
        const timeEl = document.getElementById('hud-music-time');
        const discIcon = document.getElementById('hud-music-disc-icon');
        const playPauseBtn = document.getElementById('hud-music-playpause-btn');

        if (titleEl) {
            const trackName = activeTrack?.name || 'Vinyl Disc';
            titleEl.textContent = trackName;
            titleEl.title = trackName;
        }

        const duration = (typeof jukebox !== 'undefined') ? jukebox.getDuration() : 0;
        const curTime = (typeof jukebox !== 'undefined') ? jukebox.getCurrentTime() : 0;

        if (seekEl && !isScrubbingMusic) {
            seekEl.max = duration > 0 ? duration : 100;
            seekEl.value = curTime;
        }

        if (timeEl) {
            timeEl.textContent = `${formatMusicTime(curTime)} / ${formatMusicTime(duration)}`;
        }

        if (discIcon) {
            if (isPlaying) {
                discIcon.classList.remove('hud-music-disc-paused');
            } else {
                discIcon.classList.add('hud-music-disc-paused');
            }
        }

        if (playPauseBtn) {
            if (isPlaying) {
                playPauseBtn.innerHTML = '<span class="inline-flex items-center gap-1"><svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" style="image-rendering: pixelated; shape-rendering: crispEdges;" aria-hidden="true"><rect x="1" y="1" width="3" height="8"/><rect x="6" y="1" width="3" height="8"/></svg><span>Pause</span></span>';
                playPauseBtn.title = 'Pause music';
            } else {
                playPauseBtn.innerHTML = '<span class="inline-flex items-center gap-1"><svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" style="image-rendering: pixelated; shape-rendering: crispEdges;" aria-hidden="true"><polygon points="2,1 9,5 2,9"/></svg><span>Play</span></span>';
                playPauseBtn.title = 'Play music';
            }
        }
    }

    export function ejectActiveJukebox() {
        if (typeof jukebox === 'undefined') return;
        const active = jukebox.getActiveJukebox();
        const activeVinyl = jukebox.getActiveVinyl();
        const activeTrack = jukebox.getActiveTrack();

        if (active) {
            const liveJbs = (typeof window !== 'undefined' && Array.isArray(window.jukeboxes)) ? window.jukeboxes : jukeboxes;
            const jb = liveJbs.find(j => j.x === active.x && j.y === active.y);
            if (jb) {
                jb.record = null;
                jb.isPlaying = false;
            }
        }

        jukebox.stop();

        if (activeVinyl || activeTrack) {
            const vinylObj = {
                id: IDS.EMPTY_VINYL,
                count: 1,
                customName: activeVinyl?.customName || activeTrack?.name || 'Vinyl Disc',
                trackId: activeVinyl?.trackId || activeTrack?.trackId || null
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
                const dropX = active ? (active.x * TILE_SIZE + 10) : (player.x + player.width / 2);
                const dropY = active ? (active.y * TILE_SIZE + 10) : (player.y + 10);
                if (typeof dropItemForWorld === 'function') dropItemForWorld(IDS.EMPTY_VINYL, dropX, dropY, 1);
            }
            updateUI();
            showToast('Ejected: ' + (vinylObj.customName || 'Vinyl Disc'));
        }

        updateMusicPlayerHUD();
    }

    export function initMusicPlayerHUD() {
        const seekEl = document.getElementById('hud-music-seek');
        const playPauseBtn = document.getElementById('hud-music-playpause-btn');
        const ejectBtn = document.getElementById('hud-music-eject-btn');

        if (seekEl) {
            seekEl.addEventListener('mousedown', () => { isScrubbingMusic = true; });
            seekEl.addEventListener('touchstart', () => { isScrubbingMusic = true; }, { passive: true });

            seekEl.addEventListener('input', (e) => {
                const val = parseFloat(e.target.value) || 0;
                const timeEl = document.getElementById('hud-music-time');
                if (timeEl && typeof jukebox !== 'undefined') {
                    timeEl.textContent = `${formatMusicTime(val)} / ${formatMusicTime(jukebox.getDuration())}`;
                }
            });

            seekEl.addEventListener('change', (e) => {
                isScrubbingMusic = false;
                const val = parseFloat(e.target.value) || 0;
                if (typeof jukebox !== 'undefined') jukebox.seek(val);
                updateMusicPlayerHUD();
            });

            seekEl.addEventListener('mouseup', () => { isScrubbingMusic = false; });
            seekEl.addEventListener('touchend', () => { isScrubbingMusic = false; });
        }

        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (typeof jukebox === 'undefined') return;
                if (jukebox.isPlaying) {
                    jukebox.pause();
                } else {
                    if (jukebox.audio && jukebox.audio.src) {
                        jukebox.resume();
                    }
                }
                updateMusicPlayerHUD();
            });
        }

        if (ejectBtn) {
            ejectBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                ejectActiveJukebox();
            });
        }

        if (typeof jukebox !== 'undefined' && typeof jukebox.subscribe === 'function') {
            jukebox.subscribe((event) => {
                if (event === 'timeupdate') {
                    if (!isScrubbingMusic) updateMusicPlayerHUD();
                } else if (event === 'statechange' || event === 'start' || event === 'stop' || event === 'ended') {
                    updateMusicPlayerHUD();
                }
            });
        }
    }

    export function renderCraftingRecipes() {
        const craftList = document.getElementById('crafting-list');
        if (!craftList) return;
        craftList.innerHTML = '';
        const nearTable = checkNearCraftingTable();
        const query = craftingSearchQuery;

        const filteredRecipes = [];
        RECIPES.forEach((recipe, idx) => {
            if (recipe.reqStation === 'tectonic_forge' || recipe.reqTectonicForge) return;
            if (recipe.reqTable && !nearTable) return;
            if (craftingCategory !== 'all' && getRecipeCategory(recipe) !== craftingCategory) return;
            
            if (query) {
                const outName = (ID_NAMES[recipe.output.id] || '').toLowerCase();
                const inNames = recipe.inputs.map(r => (ID_NAMES[r.id] || '').toLowerCase()).join(' ');
                if (!outName.includes(query) && !inNames.includes(query)) return;
            }
            filteredRecipes.push({ recipe, idx });
        });

        if (filteredRecipes.length === 0) {
            const emptyNotice = document.createElement('div');
            emptyNotice.className = 'text-center py-6 text-gray-400 font-["VT323"] text-xl';
            emptyNotice.innerText = query ? `No recipes found for "${query}"` : 'No recipes available';
            craftList.appendChild(emptyNotice);
            return;
        }

        const frag = document.createDocumentFragment();
        filteredRecipes.forEach(({ recipe, idx }) => {
            let canCraft = recipe.inputs.every(req => hasRecipeInput(req));
            let isPinned = (pinnedRecipeIndex === idx);
            let row = document.createElement('div');
            row.className = `flex flex-col bg-black/40 p-1.5 rounded border ${isPinned ? 'crafting-row-pinned' : (canCraft ? 'border-[#8c5a2b]/80 bg-black/50' : 'border-gray-700/80 opacity-80')} mb-1 hover:bg-black/70 transition-colors cursor-pointer`;
            
            row.onclick = (e) => {
                if (e.target && (e.target.closest('.craft-btn') || e.target.closest('.pin-recipe-btn'))) return;
                pinRecipe(idx);
            };

            let topRow = document.createElement('div');
            topRow.className = 'flex items-center justify-between gap-2';
            let nameDiv = document.createElement('div');
            nameDiv.className = 'flex items-center gap-1.5 min-w-0';
            
            let img = document.createElement('img');
            img.src = textures[recipe.output.id] ? textures[recipe.output.id].src : '';
            img.className = 'w-6 h-6 pixelated shrink-0';
            nameDiv.appendChild(img);
            
            let t = document.createElement('span');
            t.className = 'text-white text-xl font-bold font-["VT323"] text-shadow truncate';
            t.innerText = `${ID_NAMES[recipe.output.id]} x${recipe.output.count}`;
            nameDiv.appendChild(t);

            if (isPinned) {
                let pinnedBadge = document.createElement('span');
                pinnedBadge.className = 'text-xs bg-amber-500/30 text-amber-300 border border-amber-500/60 px-1 py-0.2 rounded font-["VT323"] leading-none uppercase shrink-0';
                pinnedBadge.innerText = 'PINNED';
                nameDiv.appendChild(pinnedBadge);
            }
            
            let actionDiv = document.createElement('div');
            actionDiv.className = 'flex items-center gap-1.5 shrink-0';

            // Pin button
            let pinBtn = document.createElement('button');
            pinBtn.type = 'button';
            pinBtn.className = `pin-recipe-btn ${isPinned ? 'pinned' : ''}`;
            pinBtn.title = isPinned ? 'Unpin from HUD' : 'Pin recipe to HUD';
            pinBtn.setAttribute('aria-label', isPinned ? 'Unpin recipe' : 'Pin recipe');
            pinBtn.innerHTML = `
                <svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering: pixelated; shape-rendering: crispEdges;">
                    <rect x="7" y="1" width="2" height="3" fill="${isPinned ? '#fef08a' : '#fbbf24'}"/>
                    <rect x="5" y="4" width="6" height="3" fill="${isPinned ? '#fbbf24' : '#f59e0b'}"/>
                    <rect x="4" y="7" width="8" height="2" fill="${isPinned ? '#f59e0b' : '#d97706'}"/>
                    <rect x="7" y="9" width="2" height="5" fill="${isPinned ? '#ffffff' : '#cbd5e1'}"/>
                    <rect x="7" y="14" width="2" height="1" fill="${isPinned ? '#cbd5e1' : '#94a3b8'}"/>
                </svg>
            `;
            pinBtn.onclick = (e) => {
                e.stopPropagation();
                pinRecipe(idx);
            };
            actionDiv.appendChild(pinBtn);

            let btn = document.createElement('button');
            btn.className = 'craft-btn shrink-0';
            btn.innerText = 'Craft';
            btn.disabled = !canCraft;
            btn.onclick = (e) => {
                e.stopPropagation();
                craftRecipe(idx);
                updateUI();
            };
            actionDiv.appendChild(btn);
            
            topRow.appendChild(nameDiv);
            topRow.appendChild(actionDiv);
            
            let reqs = document.createElement('div');
            reqs.className = 'text-base text-gray-300 mt-0.5 pl-8 flex flex-wrap gap-2';
            recipe.inputs.forEach(r => {
                let has = hasRecipeInput(r);
                let currentCount = getRecipeInputCount(r);
                let displayName = r.name || ID_NAMES[r.id] || 'Material';
                let reqSpan = document.createElement('span');
                reqSpan.className = has ? 'text-green-400 font-bold' : 'text-red-400 font-bold';
                reqSpan.innerText = `${currentCount}/${r.count} ${displayName}`;
                reqs.appendChild(reqSpan);
            });
            
            row.appendChild(topRow);
            row.appendChild(reqs);
            frag.appendChild(row);
        });
        craftList.appendChild(frag);
    }

    export function updateUI(refreshCrafting = true) {
        const curSel = (typeof window !== 'undefined' && window.selectedHotbarIndex !== undefined) ? window.selectedHotbarIndex : selectedHotbarIndex;
        const hotbar = document.getElementById('hotbar');
        const slotClasses = 'hotbar-slot w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center relative border-3 cursor-pointer';
        if (hotbar.children.length !== hotbarSize) {
            hotbar.innerHTML = '';
            for (let i = 0; i < hotbarSize; i++) {
                let slot = document.createElement('div');
                slot.className = `${slotClasses} ${i === curSel ? 'active' : ''}`;
                slot.onclick = () => { setSelectedHotbarIndex(i); updateUI(); triggerHotbarItemPopup(); };
                let num = document.createElement('span');
                num.className = 'block max-sm:hidden! absolute top-0 left-1 text-xs text-gray-300 font-bold pointer-events-none';
                num.innerText = i + 1;
                slot.appendChild(num);
                hotbar.appendChild(slot);
            }
        }
        for (let i = 0; i < hotbarSize; i++) {
            let slot = hotbar.children[i];
            if (!slot) continue;
            slot.className = `${slotClasses} ${i === curSel ? 'active' : ''}`;
            while (slot.childNodes && slot.childNodes.length > 1) slot.removeChild(slot.lastChild);
            populateSlotItemDOM(slot, inventory[i]);
        }

        let currSelItem = inventory[curSel];
        let currSelId = currSelItem ? currSelItem.id : null;
        if (currSelId !== lastHotbarItemId) {
            lastHotbarItemId = currSelId;
            triggerHotbarItemPopup();
        }

        let hudOffhand = document.getElementById('hud-offhand-slot');
        hudOffhand.innerHTML = '';
        populateSlotItemDOM(hudOffhand, inventory[27], 'w-9 h-9');

        updateHudArmorBar();
        renderPinnedRecipeHUD();
        updateTutorialKeycaps();

        if (!isInventoryOpen) return;

        let nearTable = checkNearCraftingTable();
        const invMenu = document.getElementById('inventory-menu');
        const cPanel = document.getElementById('crafting-panel');
        const fPanel = document.getElementById('furnace-panel');

        const curOpenedFurnace = openedFurnace || (typeof window !== 'undefined' ? window.openedFurnace : null);
        const curOpenedChest = openedChest || (typeof window !== 'undefined' ? window.openedChest : null);
        const chestPanel = document.getElementById('chest-panel');

        if (curOpenedFurnace) {
            invMenu.classList.remove('crafting-table-mode');
            document.getElementById('header-inventory').classList.add('hidden');
            document.getElementById('header-crafting').classList.add('hidden');
            cPanel.classList.add('hidden');
            if (chestPanel) chestPanel.classList.add('hidden');
            fPanel.classList.remove('hidden');
            fPanel.style.display = 'flex';
            setupFurnaceSlot('f-input', 'input');
            setupFurnaceSlot('f-fuel', 'fuel');
            setupFurnaceSlot('f-output', 'output');
            updateFurnaceVisual(curOpenedFurnace);

            // Quick switcher to nearby crafting table if both are accessible
            let switchCraftBtn = document.getElementById('btn-furnace-switch-crafting');
            if (nearTable) {
                if (!switchCraftBtn) {
                    switchCraftBtn = document.createElement('button');
                    switchCraftBtn.id = 'btn-furnace-switch-crafting';
                    switchCraftBtn.className = 'mt-3 px-3 py-1 bg-[#5c3a1d] hover:bg-[#7a4e27] text-[#ffd899] border-2 border-[#b07d4b] rounded text-sm font-["VT323"] cursor-pointer shadow transition-colors flex items-center gap-1.5';
                    switchCraftBtn.innerHTML = '<span>Crafting Table</span> <svg viewBox="0 0 6 5" width="8" height="7" class="inline-block flex-shrink-0" style="shape-rendering: crispEdges;"><rect x="0" y="2" width="4" height="1" fill="currentColor"/><rect x="3" y="1" width="1" height="1" fill="currentColor"/><rect x="4" y="2" width="1" height="1" fill="currentColor"/><rect x="3" y="3" width="1" height="1" fill="currentColor"/></svg>';
                    fPanel.appendChild(switchCraftBtn);
                }
                switchCraftBtn.style.display = 'flex';
                switchCraftBtn.onclick = () => {
                    setOpenedFurnace(null);
                    if (typeof window !== 'undefined' && typeof window.setMainOpenedFurnace === 'function') {
                        window.setMainOpenedFurnace(null);
                    }
                    updateUI();
                };
            } else if (switchCraftBtn) {
                switchCraftBtn.style.display = 'none';
            }
        } else {
            if (fPanel) {
                fPanel.classList.add('hidden');
                fPanel.style.display = '';
            }
            if (chestPanel) chestPanel.classList.toggle('hidden', !curOpenedChest);
            if (curOpenedChest) {
                invMenu.classList.remove('crafting-table-mode');
                cPanel.classList.add('hidden');
                document.getElementById('header-inventory').classList.add('hidden');
                document.getElementById('header-crafting').classList.add('hidden');
                document.getElementById('chest-title').innerText = curOpenedChest.size === 54 ? 'Large Chest' : 'Chest';
                const chestGrid = document.getElementById('chest-grid');
                chestGrid.innerHTML = '';
                const frag = document.createDocumentFragment();
                for (let i = 0; i < curOpenedChest.size; i++) {
                    const slot = document.createElement('div');
                    slot.className = 'slot';
                    slot.onmousedown = e => {
                        e.preventDefault();
                        window.getSelection()?.removeAllRanges();
                        if (e.button === 0 || e.button === 2) {
                            handleSlotClick(i, 'chest', e.shiftKey, e.button === 2);
                            syncChest(curOpenedChest.key);
                            if (!isMultiplayer) saveCurrentWorld();
                        }
                    };
                    populateSlotItemDOM(slot, curOpenedChest.chest.items[i]);
                    frag.appendChild(slot);
                }
                chestGrid.appendChild(frag);
            } else {
                cPanel.classList.remove('hidden');
            }
            if (!curOpenedChest) cPanel.classList.remove('hidden');
            
            if (nearTable && !curOpenedChest) {
                invMenu.classList.add('crafting-table-mode');
                document.getElementById('header-inventory').classList.add('hidden');
                document.getElementById('header-crafting').classList.remove('hidden');
                document.getElementById('crafting-status').innerText = "Table Access (3x3)";
                document.getElementById('crafting-status').className = 'text-lg text-[#ffd899] font-bold bg-black/40 px-2 py-0.5 rounded border border-[#8f5f2e]';
                let ctIcon = document.getElementById('ct-icon');
                ctIcon.innerHTML = '';
                if (textures[IDS.CRAFTING_TABLE]) {
                    ctIcon.appendChild(textures[IDS.CRAFTING_TABLE].cloneNode());
                    ctIcon.firstChild.className = 'w-full h-full pixelated';
                }

                // Quick switcher to nearby furnace if both are accessible
                const nearFurnacePos = checkNearFurnace();
                let switchFurnaceBtn = document.getElementById('btn-crafting-switch-furnace');
                if (nearFurnacePos) {
                    if (!switchFurnaceBtn) {
                        switchFurnaceBtn = document.createElement('button');
                        switchFurnaceBtn.id = 'btn-crafting-switch-furnace';
                        switchFurnaceBtn.className = 'px-2 py-0.5 bg-[#374151] hover:bg-[#4b5563] text-orange-300 border border-orange-500 rounded text-xs font-["VT323"] cursor-pointer shadow transition-colors ml-auto flex items-center gap-1';
                        switchFurnaceBtn.innerHTML = '<span>Furnace</span> <svg viewBox="0 0 6 5" width="8" height="7" class="inline-block flex-shrink-0" style="shape-rendering: crispEdges;"><rect x="0" y="2" width="4" height="1" fill="currentColor"/><rect x="3" y="1" width="1" height="1" fill="currentColor"/><rect x="4" y="2" width="1" height="1" fill="currentColor"/><rect x="3" y="3" width="1" height="1" fill="currentColor"/></svg>';
                        const cHeader = document.getElementById('header-crafting');
                        if (cHeader) cHeader.appendChild(switchFurnaceBtn);
                    }
                    switchFurnaceBtn.style.display = 'inline-flex';
                    switchFurnaceBtn.onclick = () => {
                        const liveFurnaces = (typeof window !== 'undefined' && Array.isArray(window.furnaces)) ? window.furnaces : furnaces;
                        let f = liveFurnaces.find(item => item.x === nearFurnacePos.x && item.y === nearFurnacePos.y);
                        if (!f) {
                            f = { x: nearFurnacePos.x, y: nearFurnacePos.y, input: null, fuel: null, output: null, progress: 0, burnTime: 0, maxBurnTime: 0 };
                            liveFurnaces.push(f);
                        }
                        setOpenedFurnace(f);
                        if (typeof window !== 'undefined' && typeof window.setMainOpenedFurnace === 'function') {
                            window.setMainOpenedFurnace(f);
                        }
                        updateUI();
                    };
                } else if (switchFurnaceBtn) {
                    switchFurnaceBtn.style.display = 'none';
                }
            } else {
                invMenu.classList.remove('crafting-table-mode');
                document.getElementById('header-crafting').classList.add('hidden');
                document.getElementById('header-inventory').classList.remove('hidden');
                document.getElementById('crafting-status').innerText = "Basic (2x2)";
                document.getElementById('crafting-status').className = 'text-lg text-gray-400 font-bold bg-black/40 px-2 py-0.5 rounded';
            }
        }

        function createInventorySlotElement(i) {
            let slot = document.createElement('div');
            slot.className = `slot ${i === selectedHotbarIndex && i < 9 ? 'selected' : ''}`;
            slot.onmousedown = (e) => {
                e.preventDefault();
                window.getSelection()?.removeAllRanges();
                if (e.button === 0 || e.button === 2) handleSlotClick(i, 'inv', e.shiftKey, e.button === 2);
            };
            populateSlotItemDOM(slot, inventory[i]);
            return slot;
        }

        const storageGrid = document.getElementById('inventory-storage-grid');
        if (storageGrid) {
            storageGrid.innerHTML = '';
            const sFrag = document.createDocumentFragment();
            for (let i = 9; i < 27; i++) {
                sFrag.appendChild(createInventorySlotElement(i));
            }
            storageGrid.appendChild(sFrag);
        }

        const hotbarGrid = document.getElementById('inventory-hotbar-grid');
        if (hotbarGrid) {
            hotbarGrid.innerHTML = '';
            const hFrag = document.createDocumentFragment();
            for (let i = 0; i < 9; i++) {
                hFrag.appendChild(createInventorySlotElement(i));
            }
            hotbarGrid.appendChild(hFrag);
        }

        const legacyGrid = document.getElementById('inventory-grid');
        if (legacyGrid) {
            legacyGrid.innerHTML = '';
            const gridFrag = document.createDocumentFragment();
            for (let i = 0; i < 27; i++) {
                gridFrag.appendChild(createInventorySlotElement(i));
            }
            legacyGrid.appendChild(gridFrag);
        }
        
        let invOffhand = document.getElementById('inv-offhand-slot');
        if (invOffhand) {
            invOffhand.innerHTML = '';
            if (inventory[27]) {
                invOffhand.classList.remove('empty');
                populateSlotItemDOM(invOffhand, inventory[27]);
            } else {
                invOffhand.classList.add('empty');
            }
            invOffhand.onmousedown = (e) => {
                e.preventDefault();
                window.getSelection()?.removeAllRanges();
                if (e.button === 0 || e.button === 2) handleSlotClick(27, 'inv', e.shiftKey, e.button === 2);
            };
        }

        updateArmorUI();

        if (refreshCrafting) {
            renderCraftingRecipes();
        }
    }

    export function addArmorDurabilityBar(slotEl, item) {
        if (!item || !isArmor(item.id)) return;
        const maxDur = ARMOR_DURABILITY[item.id] || 100;
        const curDur = item.durability !== undefined ? item.durability : maxDur;
        if (curDur >= maxDur) return;

        const ratio = Math.max(0, Math.min(1, curDur / maxDur));
        const bar = document.createElement('div');
        bar.className = 'durability-bar';
        const fill = document.createElement('div');
        fill.className = 'durability-fill';
        fill.style.width = `${Math.round(ratio * 100)}%`;
        fill.style.backgroundColor = ratio > 0.5 ? '#4ade80' : ratio > 0.2 ? '#facc15' : '#ef4444';
        bar.appendChild(fill);
        slotEl.appendChild(bar);
    }

    export function checkArmorAchievements() {
        if (equippedArmor.some(p => p !== null)) {
            unlockAchievement('suit_up');
        }
        if (equippedArmor[0]?.id === IDS.HELMET_IRON &&
            equippedArmor[1]?.id === IDS.CHESTPLATE_IRON &&
            equippedArmor[2]?.id === IDS.LEGGINGS_IRON &&
            equippedArmor[3]?.id === IDS.BOOTS_IRON) {
            unlockAchievement('heavy_metal');
        }
        if (equippedArmor[0]?.id === IDS.HELMET_DIAMOND &&
            equippedArmor[1]?.id === IDS.CHESTPLATE_DIAMOND &&
            equippedArmor[2]?.id === IDS.LEGGINGS_DIAMOND &&
            equippedArmor[3]?.id === IDS.BOOTS_DIAMOND) {
            unlockAchievement('covert_with_diamonds');
        }
        if (equippedArmor[0]?.id === IDS.TECTONITE_HELMET &&
            equippedArmor[1]?.id === IDS.TECTONITE_CHESTPLATE &&
            equippedArmor[2]?.id === IDS.TECTONITE_LEGGINGS &&
            equippedArmor[3]?.id === IDS.TECTONITE_BOOTS) {
            unlockAchievement('tectonite_juggernaut');
        }
        if (getTotalArmorDefense() >= 20) {
            unlockAchievement('armored_tank');
        }
    }

    export function updateArmorUI() {
        for (let i = 0; i < 4; i++) {
            const slotEl = document.getElementById(`armor-slot-${i}`);
            if (!slotEl) continue;
            slotEl.innerHTML = '';
            const piece = equippedArmor[i];
            if (piece && piece.id) {
                slotEl.classList.remove('empty');
                ensureArmorDurability(piece);
                const img = document.createElement('img');
                img.src = textures[piece.id]?.src || '';
                img.className = 'w-8 h-8 pixelated pointer-events-none';
                slotEl.appendChild(img);
                addArmorDurabilityBar(slotEl, piece);
            } else {
                slotEl.classList.add('empty');
            }

            slotEl.onmousedown = (e) => {
                e.preventDefault();
                window.getSelection()?.removeAllRanges();
                if (e.button === 0 || e.button === 2) {
                    handleArmorSlotClick(i, e.shiftKey);
                }
            };
        }

        const invCanvas = document.getElementById('inv-player-preview-canvas');
        if (invCanvas) {
            const invCtx = invCanvas.getContext('2d');
            invCtx.clearRect(0, 0, invCanvas.width, invCanvas.height);
            invCtx.imageSmoothingEnabled = false;
            drawCharacter(invCtx, skinCanvasObj, 0, 0, invCanvas.width, invCanvas.height, true, 0, false, false, null, null, false, null, false, equippedArmor);
        }

        const totalDefense = getTotalArmorDefense();
        const reductionPct = Math.round(getArmorDamageReductionRatio() * 100);
        const defensePctEl = document.getElementById('inv-defense-pct');
        const defensePtsEl = document.getElementById('inv-defense-points');
        const defenseCard = document.getElementById('inv-defense-card');
        if (defensePctEl) {
            defensePctEl.innerText = `${reductionPct}%`;
            defensePctEl.className = reductionPct > 0 
                ? "text-2xl font-bold text-cyan-300 font-['VT323'] leading-none drop-shadow"
                : "text-2xl font-bold text-white font-['VT323'] leading-none drop-shadow";
        }
        if (defensePtsEl) {
            defensePtsEl.innerText = `${totalDefense}/20`;
            defensePtsEl.className = totalDefense > 0
                ? "text-xs font-bold text-cyan-200 font-['VT323'] leading-none mt-1 drop-shadow"
                : "text-xs font-bold text-[#ffd34d] font-['VT323'] leading-none mt-1";
        }
        if (defenseCard) {
            defenseCard.classList.toggle('active-protection', reductionPct > 0);
            defenseCard.dataset.tip = `Protection: ${reductionPct}% Damage Reduction (${totalDefense} / 20 Armor Points)`;
        }
        const defenseReadout = document.getElementById('inv-defense-readout');
        if (defenseReadout && !defensePctEl) {
            defenseReadout.innerText = `Defense: ${reductionPct}%`;
        }

        updateHudArmorBar();
    }

    export function updateHudArmorBar() {
        const ab = document.getElementById('armor-bar');
        if (!ab) return;
        const defense = getTotalArmorDefense();
        if (defense <= 0) {
            ab.innerHTML = '';
            ab.style.display = 'none';
            return;
        }
        ab.style.display = 'flex';
        ab.innerHTML = '';
        const fullIcons = Math.floor(defense / 2);
        const hasHalf = (defense % 2) === 1;
        for (let i = 0; i < 10; i++) {
            const icon = document.createElement('div');
            if (i < fullIcons) icon.className = 'armor-icon armor-full';
            else if (i === fullIcons && hasHalf) icon.className = 'armor-icon armor-half';
            else icon.className = 'armor-icon armor-empty';
            ab.appendChild(icon);
        }
    }

    export function handleArmorSlotClick(armorIndex, isShift) {
        const piece = equippedArmor[armorIndex];
        if (heldItemObj) {
            if (isArmor(heldItemObj.id) && getArmorSlotIndex(heldItemObj.id) === armorIndex) {
                const prev = equippedArmor[armorIndex];
                equippedArmor[armorIndex] = heldItemObj;
                heldItemObj = prev;
                playSound('pop');
                checkArmorAchievements();
                updateArmorUI();
                updateUI();
                setHeldItemObj(heldItemObj);
            }
        } else if (piece) {
            if (isShift) {
                const emptyIdx = inventory.findIndex((item, idx) => idx < 27 && item === null);
                if (emptyIdx !== -1) {
                    inventory[emptyIdx] = piece;
                    equippedArmor[armorIndex] = null;
                    playSound('pop');
                    updateUI();
                    updateArmorUI();
                } else {
                    showToast('Inventory full!');
                }
            } else {
                heldItemObj = piece;
                equippedArmor[armorIndex] = null;
                playSound('pop');
                updateArmorUI();
                updateUI();
                setHeldItemObj(heldItemObj);
            }
        }
    }


    export function toggleWorldMap(forceState) {
        let newState = forceState !== undefined ? forceState : !isWorldMapOpen;
        if (newState === isWorldMapOpen) return;
        
        if (newState) {
            const curState = (typeof window !== 'undefined' && window.STATE) ? window.STATE : STATE;
            if (curState !== 'PLAYING') return;
            if (isInventoryOpen) toggleInventory();
            isWorldMapOpen = true;
            if (typeof window !== 'undefined') window.isWorldMapOpen = true;
            if (typeof setIsWorldMapOpen === 'function') setIsWorldMapOpen(true);
            const mapModal = document.getElementById('world-map-modal');
            if (mapModal) mapModal.classList.remove('hidden');
            
            buildFullOffscreenMap();
            updateMapWorldBadge();
            resetMapView();
            initWorldMapEvents();
            renderWorldMapLoop();
            unlockAchievement('cartographer');
        } else {
            isWorldMapOpen = false;
            if (typeof window !== 'undefined') window.isWorldMapOpen = false;
            if (typeof setIsWorldMapOpen === 'function') setIsWorldMapOpen(false);
            const mapModal = document.getElementById('world-map-modal');
            if (mapModal) mapModal.classList.add('hidden');
            if (mapAnimFrameId) {
                cancelAnimationFrame(mapAnimFrameId);
                mapAnimFrameId = null;
            }
        }
    }

    export function toggleBackgroundBuildMode(forceState) {
        let newState = forceState !== undefined ? forceState : !isBackgroundBuildMode;
        if (newState === isBackgroundBuildMode) return;
        isBackgroundBuildMode = newState;
        if (typeof window !== 'undefined') window.isBackgroundBuildMode = newState;
        if (typeof setEngineIsBackgroundBuildMode === 'function') setEngineIsBackgroundBuildMode(newState);
        playSound('click');
        const indicator = document.getElementById('bg-build-indicator');
        if (indicator) {
            indicator.classList.toggle('hidden', !isBackgroundBuildMode);
        }
        const overlay = document.getElementById('bg-build-overlay');
        if (overlay) {
            overlay.classList.toggle('hidden', !isBackgroundBuildMode);
        }
        showToast(isBackgroundBuildMode ? 'Background Build Mode: ON' : 'Background Build Mode: OFF');
    }

    export function updateMapWorldBadge() {
        const badgeEl = document.getElementById('map-world-badge');
        if (badgeEl) {
            badgeEl.innerText = `${WORLD_WIDTH}x${WORLD_HEIGHT} ${currentWorldSize.toUpperCase()}`;
        }
    }

    export function updateMapZoomBadge() {
        const badge = document.getElementById('map-zoom-badge');
        if (badge) {
            badge.innerText = `${Math.round(mapZoom * 100)}%`;
        }
    }

    export function centerMapOnPlayer() {
        const curPlayer = player || (typeof window !== 'undefined' && window.player);
        if (curPlayer) {
            mapPanX = curPlayer.x / TILE_SIZE;
            mapPanY = (curPlayer.y + (curPlayer.height || TILE_SIZE) / 2) / TILE_SIZE;
        } else {
            mapPanX = WORLD_WIDTH / 2;
            mapPanY = WORLD_HEIGHT / 2;
        }
        if (typeof window !== 'undefined') {
            window.mapPanX = mapPanX;
            window.mapPanY = mapPanY;
        }
        if (typeof setMapPan === 'function') setMapPan(mapPanX, mapPanY);
    }

    export function resetMapView() {
        centerMapOnPlayer();
        const mapCanvas = document.getElementById('world-map-canvas');
        if (mapCanvas && mapCanvas.clientWidth > 0) {
            mapZoom = Math.max(0.6, Math.min(2.5, (mapCanvas.clientWidth / WORLD_WIDTH) * 1.6));
        } else {
            mapZoom = 1.0;
        }
        if (typeof window !== 'undefined') window.mapZoom = mapZoom;
        if (typeof setMapZoom === 'function') setMapZoom(mapZoom);
        updateMapZoomBadge();
    }

    export function changeMapZoom(factor) {
        mapZoom = Math.max(0.25, Math.min(8.0, mapZoom * factor));
        if (typeof window !== 'undefined') window.mapZoom = mapZoom;
        if (typeof setMapZoom === 'function') setMapZoom(mapZoom);
        updateMapZoomBadge();
    }

    export function initWorldMapEvents() {
        if (mapEventsInitialized) return;
        mapEventsInitialized = true;

        const mapCanvas = document.getElementById('world-map-canvas');
        if (!mapCanvas) return;

        mapCanvas.addEventListener('mousedown', (e) => {
            if (e.button === 0) {
                isMapDragging = true;
                mapDragStartX = e.clientX;
                mapDragStartY = e.clientY;
                mapDragOriginPanX = mapPanX;
                mapDragOriginPanY = mapPanY;
            }
        });

        window.addEventListener('mousemove', (e) => {
            if (!isWorldMapOpen) return;
            const rect = mapCanvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            const tileSize = Math.max(1, 4 * mapZoom);
            const cx = mapCanvas.width / 2;
            const cy = mapCanvas.height / 2;

            if (isMapDragging) {
                const dx = e.clientX - mapDragStartX;
                const dy = e.clientY - mapDragStartY;
                mapPanX = mapDragOriginPanX - dx / tileSize;
                mapPanY = mapDragOriginPanY - dy / tileSize;
                
                mapPanX = Math.max(-50, Math.min(WORLD_WIDTH + 50, mapPanX));
                mapPanY = Math.max(-30, Math.min(WORLD_HEIGHT + 30, mapPanY));
                if (typeof window !== 'undefined') {
                    window.mapPanX = mapPanX;
                    window.mapPanY = mapPanY;
                }
                if (typeof setMapPan === 'function') setMapPan(mapPanX, mapPanY);
            }

            if (mouseX >= 0 && mouseX < mapCanvas.width && mouseY >= 0 && mouseY < mapCanvas.height) {
                mapHoverTileX = Math.floor(mapPanX + (mouseX - cx) / tileSize);
                mapHoverTileY = Math.floor(mapPanY + (mouseY - cy) / tileSize);
                updateMapCoordinateReadout();
            }
        });

        window.addEventListener('mouseup', () => {
            isMapDragging = false;
        });

        mapCanvas.addEventListener('wheel', (e) => {
            if (!isWorldMapOpen) return;
            e.preventDefault();
            e.stopPropagation();

            const rect = mapCanvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const cx = mapCanvas.width / 2;
            const cy = mapCanvas.height / 2;

            const oldTileSize = Math.max(1, 4 * mapZoom);
            const worldUnderMouseX = mapPanX + (mouseX - cx) / oldTileSize;
            const worldUnderMouseY = mapPanY + (mouseY - cy) / oldTileSize;

            if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                let panDelta = (e.deltaX || e.deltaY) / oldTileSize;
                mapPanX += panDelta * 0.7;
                mapPanX = Math.max(-50, Math.min(WORLD_WIDTH + 50, mapPanX));
                if (typeof window !== 'undefined') window.mapPanX = mapPanX;
                if (typeof setMapPan === 'function') setMapPan(mapPanX, mapPanY);
                return;
            }

            const zoomFactor = e.deltaY < 0 ? 1.25 : (1 / 1.25);
            mapZoom = Math.max(0.25, Math.min(8.0, mapZoom * zoomFactor));
            updateMapZoomBadge();

            const newTileSize = Math.max(1, 4 * mapZoom);
            mapPanX = worldUnderMouseX - (mouseX - cx) / newTileSize;
            mapPanY = worldUnderMouseY - (mouseY - cy) / newTileSize;

            mapPanX = Math.max(-50, Math.min(WORLD_WIDTH + 50, mapPanX));
            mapPanY = Math.max(-30, Math.min(WORLD_HEIGHT + 30, mapPanY));
            if (typeof window !== 'undefined') {
                window.mapPanX = mapPanX;
                window.mapPanY = mapPanY;
                window.mapZoom = mapZoom;
            }
            if (typeof setMapPan === 'function') setMapPan(mapPanX, mapPanY);
            if (typeof setMapZoom === 'function') setMapZoom(mapZoom);
        }, { passive: false });
    }

    export function updateMapCoordinateReadout() {
        const playerCoordsEl = document.getElementById('map-player-coords');
        const cursorCoordsEl = document.getElementById('map-cursor-coords');
        if (playerCoordsEl) {
            const curPlayer = player || (typeof window !== 'undefined' && window.player);
            if (curPlayer && curPlayer.x !== undefined) {
                let px = Math.floor(curPlayer.x / TILE_SIZE);
                let py = Math.floor(((curPlayer.y || 0) + (curPlayer.height || 48)) / TILE_SIZE);
                playerCoordsEl.innerText = `X: ${px}, Y: ${py}`;
            } else {
                playerCoordsEl.innerText = `X: 0, Y: 0`;
            }
        }
        if (cursorCoordsEl) {
            let hx = mapHoverTileX;
            let hy = mapHoverTileY;
            if (hx >= 0 && hx < WORLD_WIDTH && hy >= 0 && hy < WORLD_HEIGHT) {
                const curWorld = world || (typeof window !== 'undefined' && window.world);
                let block = curWorld ? curWorld[hx]?.[hy] : undefined;
                let blockName = "Air";
                if (block !== undefined && block !== IDS.AIR) {
                    blockName = getMapBlockName(block);
                } else if (typeof getFluid === 'function' && getFluid(hx, hy)) {
                    blockName = getFluid(hx, hy).type === IDS.LAVA ? "Lava" : "Water";
                }
                cursorCoordsEl.innerText = `X: ${hx}, Y: ${hy} (${blockName})`;
            } else {
                cursorCoordsEl.innerText = `X: ${hx}, Y: ${hy} (Void)`;
            }
        }
    }

    export function getMapBlockName(id) {
        switch(id) {
            case IDS.GRASS: return "Grass Block";
            case IDS.DIRT: return "Dirt";
            case IDS.STONE: return "Stone";
            case IDS.WOOD: return "Oak Wood";
            case IDS.LEAVES: return "Leaves";
            case IDS.SAND: return "Sand";
            case IDS.SNOW: return "Snow";
            case IDS.COAL_ORE: return "Coal Ore";
            case IDS.IRON_ORE: return "Iron Ore";
            case IDS.GOLD_ORE: return "Gold Ore";
            case IDS.DIAMOND_ORE: return "Diamond Ore";
            case IDS.TORCH: return "Torch";
            case IDS.BED: return "Bed";
            case IDS.CHEST: return "Chest";
            case IDS.FURNACE: return "Furnace";
            case IDS.CRAFTING_TABLE: return "Crafting Table";
            case IDS.DOOR: case IDS.DOOR_TOP: case IDS.DOOR_OPEN: case IDS.DOOR_OPEN_TOP: return "Door";
            case IDS.CACTUS: return "Cactus";
            default: return "Block #" + id;
        }
    }

    // =========================================================================
    // =========================================================================
    // ONBOARDING & TUTORIAL GUIDE SYSTEM (AUTHENTIC PIXEL-ART GAME DESIGN)
    // =========================================================================
    export let currentTutorialStep = 0;
    export const TOTAL_TUTORIAL_STEPS = 9;

    export function getTutorialTextureSrc(id) {
        if (typeof textures !== 'undefined' && textures && textures[id]) {
            return textures[id].src || '';
        }
        return '';
    }

    export function renderItemFrameHtml(id, label = '') {
        const src = getTutorialTextureSrc(id);
        const imgHtml = src ? `<img src="${src}" class="w-8 h-8 pixelated" alt="${label}" />` : `<div class="w-6 h-6 bg-amber-600/40"></div>`;
        return `<div class="achievement-icon-frame" title="${label}">${imgHtml}</div>`;
    }

    export const TUTORIAL_STEPS = [
        {
            title: "The 12-Biome Sandbox",
            badge: "World, Biomes & Weather",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.SAKURA_SAPLING || IDS.GRASS, "12 Biomes")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">12 Surface Biomes &amp; Weather</span>
                                    <p class="tutorial-card-desc">Explore Plains, Forest, Village, Jungle, Desert, Snow, Mountains, Volcano, Sakura Grove, Mangrove Marsh, Red Mesa, and Giant Fungal Island under dynamic weather.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.PRISM_CRYSTAL || IDS.DIAMOND_ORE, "Minerals & Geodes")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">Mineral Veins &amp; Prism Geodes</span>
                                    <p class="tutorial-card-desc">Excavate Iron, Gold, Sulfur, Emerald, Diamond, and luminous underground Prism Geodes. Record every discovery in the Field Codex [K].</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.LANTERN || IDS.TORCH, "Light & Dark")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">Day, Night &amp; Hazard Zones</span>
                                    <p class="tutorial-card-desc">Daylight is ideal for exploration. Craft Torches &amp; Lanterns for dark caves and watch for Obsidian Brutes near Volcanic Calderas.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.WAYPOINT_BEACON || IDS.COBBLESTONE, "Navigation")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title green">Waypoints &amp; Building</span>
                                    <p class="tutorial-card-desc">Place foreground &amp; back-wall blocks [B], mark shelters in the Waypoint Manager [P], and follow pinned markers on your HUD Compass.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                drawTutorialWorldScene();
            }
        },
        {
            title: "Controls & Navigation",
            badge: "How to Play",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-grid-2 mb-2">
                            <div class="tutorial-card">
                                <div class="flex gap-1.5 min-w-[70px] justify-center">
                                    <span class="mc-keycap">A</span>
                                    <span class="mc-keycap">D</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">Horizontal Movement</span>
                                    <p class="tutorial-card-desc">Walk and sprint left or right across the terrain.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1.5 min-w-[70px] justify-center">
                                    <span class="mc-keycap">SPACE</span>
                                    <span class="mc-keycap">W</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">Jump & Climb</span>
                                    <p class="tutorial-card-desc">Leap over blocks and ascend vertical ladders.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="min-w-[70px] flex justify-center">
                                    <span class="mc-mouse-btn">HOLD L-CLICK</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">Mine / Attack</span>
                                    <p class="tutorial-card-desc">Break target blocks in range or strike hostile mobs.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="min-w-[70px] flex justify-center">
                                    <span class="mc-mouse-btn blue">R-CLICK</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">Place / Interact</span>
                                    <p class="tutorial-card-desc">Place held item, open chests & furnaces, sleep in bed.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="min-w-[70px] flex justify-center">
                                    <span class="mc-keycap">E</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">Inventory & Interact</span>
                                    <p class="tutorial-card-desc">Manage backpack storage, craft recipes, and talk/trade with NPCs like Kael.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="min-w-[70px] flex justify-center">
                                    <span class="mc-keycap">B</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">Background Build Mode</span>
                                    <p class="tutorial-card-desc">Toggles orange screen overlay to place cozy back-wall blocks.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="min-w-[70px] flex justify-center">
                                    <span class="mc-keycap">M</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title green">World Map</span>
                                    <p class="tutorial-card-desc">Open full interactive world map with smooth pan and zoom.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1 min-w-[70px] justify-center">
                                    <span class="mc-keycap">1-9</span>
                                    <span class="mc-keycap">WHEEL</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">Hotbar Select</span>
                                    <p class="tutorial-card-desc">Select active tool or block to hold in your hand.</p>
                                </div>
                            </div>
                        </div>
                        <div class="tutorial-tip-box">
                            ${renderItemFrameHtml(IDS.GRAPPLING_HOOK || IDS.WOOD_HOE, "Hotkeys & Gadgets")}
                            <span><b>PRO TIP:</b> Press <b>[K]</b> Field Codex, <b>[Q]</b> Bounties, <b>[P]</b> Waypoints, <b>[R]</b> Quick-Sort, <b>[F3]</b> Telemetry HUD, and <b>[G]</b> to fire your Grappling Hook!</span>
                        </div>
                    </div>
                `;
            }
        },
        {
            title: "Crafting & Tool Progression",
            badge: "Tech Tree",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="125" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.WOOD, "Wood Logs")}
                                    ${renderItemFrameHtml(IDS.PLANKS, "Planks")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">1. Harvest Timber</span>
                                    <p class="tutorial-card-desc">Chop oak trees to obtain Wood Logs. In inventory [E], refine logs into Planks and Sticks.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.CRAFTING_TABLE, "Crafting Table")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">2. Build Crafting Table</span>
                                    <p class="tutorial-card-desc">Combine 4 Planks to build a Crafting Table. Place it and Right-Click to unlock the 3x3 recipe grid!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.WOOD_PICKAXE, "Wood")}
                                    ${renderItemFrameHtml(IDS.IRON_PICKAXE, "Iron")}
                                    ${renderItemFrameHtml(IDS.DIAMOND_PICKAXE, "Diamond")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">3. Tool Tiers</span>
                                    <p class="tutorial-card-desc">Wood -> Stone -> Iron -> Gold -> Diamond. Stronger pickaxes harvest harder minerals (Iron for Diamond).</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.FURNACE, "Furnace")}
                                    ${renderItemFrameHtml(IDS.IRON_INGOT, "Ingot")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">4. Smelting & Metal Ore</span>
                                    <p class="tutorial-card-desc">Craft a Furnace with 8 Cobblestone. Fuel it with Coal or Wood to smelt raw Iron & Gold ores into ingots!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                drawTutorialCraftingScene();
            }
        },
        {
            title: "Farming & Agriculture",
            badge: "Cultivation & Food",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.WOOD_HOE, "Hoe")}
                                    ${renderItemFrameHtml(IDS.FARMLAND, "Farmland")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">1. Till Farmland with a Hoe</span>
                                    <p class="tutorial-card-desc">Craft a Hoe (2 Planks + 2 Sticks) at a Crafting Table. Left-Click grass or dirt with a Hoe to till the soil into rich Farmland.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.SEEDS, "Seeds")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title green">2. Plant Seeds</span>
                                    <p class="tutorial-card-desc">Chop wild grass to collect Wheat Seeds. Right-Click on tilled Farmland while holding Seeds to plant your crop.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.WATER_BUCKET, "Water")}
                                    ${renderItemFrameHtml(IDS.WHEAT_STAGE_2, "Crops")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">3. Irrigation & Growth Stages</span>
                                    <p class="tutorial-card-desc">Crops grow through 4 visible growth stages. Hydrating soil within 4 blocks of water speeds up growth from 4 days to 3 days!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.WHEAT, "Wheat")}
                                    ${renderItemFrameHtml(IDS.BREAD, "Bread")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">4. Harvesting & Baking Bread</span>
                                    <p class="tutorial-card-desc">Mine fully grown golden wheat (Stage 4) to harvest Wheat and extra Seeds. Combine 3 Wheat at a Crafting Table to bake nourishing Bread!</p>
                                </div>
                            </div>
                        </div>
                        <div class="tutorial-tip-box">
                            ${renderItemFrameHtml(IDS.BREAD, "Nutrition Tip")}
                            <span><b>FARMING TIP:</b> Bread restores substantial hunger and lets you sprint for longer adventures without needing to constantly hunt wildlife!</span>
                        </div>
                    </div>
                `;
                drawTutorialFarmingScene();
            }
        },
        {
            title: "Hostile Mobs & Combat Survival",
            badge: "Smarter AI & Defense",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.IRON_SWORD, "Sword")}
                                    ${renderItemFrameHtml(IDS.BONE, "Bone")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">1. Undead Bloodlust & Airborne Lunges</span>
                                    <p class="tutorial-card-desc">Zombies sprint in frenzied bloodlust when near or wounded, vaulting 2-block walls and leaping through the air with knockback strikes. Damaging one alerts nearby packs!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.DOOR, "Door")}
                                    ${renderItemFrameHtml(IDS.TORCH, "Torch")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title purple">2. Shelter Defense & Door Splintering</span>
                                    <p class="tutorial-card-desc">Wooden doors won't keep you safe forever on Normal and Hard! Relentless zombies bang on doors, fracturing and shattering them to reach you. Fortify your base!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.IRON_SWORD, "Sword")}
                                    ${renderItemFrameHtml(IDS.IRON_AXE, "Axe")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">3. Weapon Knockback & Mob Poise</span>
                                    <p class="tutorial-card-desc">Bare hands and tools deal minimal knockback and cannot halt charging mobs. Forge Swords and heavy Axes to break mob poise and push attackers away.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.BED, "Bed")}
                                    ${renderItemFrameHtml(IDS.SAND, "Sand")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">4. Ambush Stalkers & Desert Predators</span>
                                    <p class="tutorial-card-desc">Creepers creep silently when you look away and drop-fuse from caverns above. Desert Scorpions burrow under sand to pounce and poison. Sleep at dusk to skip the night!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                drawTutorialMobsScene();
            }
        },
        {
            title: "Armor & Equipment",
            badge: "Defense & Storage",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.HELMET_IRON, "Helmet")}
                                    ${renderItemFrameHtml(IDS.CHESTPLATE_IRON, "Chestplate")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">Head & Torso Defense</span>
                                    <p class="tutorial-card-desc">Helmets and Chestplates provide primary damage absorption against monster attacks and falling debris.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.LEGGINGS_IRON, "Leggings")}
                                    ${renderItemFrameHtml(IDS.BOOTS_IRON, "Boots")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">Leggings & Boots</span>
                                    <p class="tutorial-card-desc">Complete your suit with Leggings and Boots to soften high impacts and cushion falls from underground caverns.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.IRON_INGOT, "Ingot")}
                                    ${renderItemFrameHtml(IDS.DIAMOND, "Diamond")}
                                    ${renderItemFrameHtml(IDS.TECTONITE_CHESTPLATE, "Tectonite Armor")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">Tier Progression &amp; Tectonite</span>
                                    <p class="tutorial-card-desc">Leather -&gt; Iron -&gt; Gold -&gt; Diamond -&gt; Tectonite. Diamond gear upgrades into pressurized Tectonite Armor at a Tectonic Forge!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.CHEST, "Chest")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">Item Safeguarding</span>
                                    <p class="tutorial-card-desc">Craft Chests (8 Planks) to stash minerals and backup armor. Use Quick-Sort [R] or Quick-Stack to organize loot fast.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                drawTutorialArmorScene();
            }
        },
        {
            title: "Atlas Frontier Surveyor & Bounties",
            badge: "NPCs, Trading & Contracts",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.TECTONIC_FORGE, "Survey Pod")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">1. Kael &amp; Atlas Drop Pod</span>
                                    <p class="tutorial-card-desc">Surveyor Kael lands in his Atlas Survey Pod starting Day 1, projecting a perimeter ward that repels hostile mobs while you trade.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="min-w-[70px] flex justify-center">
                                    <span class="mc-keycap">E</span>
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">2. Talk &amp; Trade [E]</span>
                                    <p class="tutorial-card-desc">Approach Kael and press [E] or Right-Click to browse Grappling Hooks, Hang-Gliders, Strider Boots, and Waypoint Beacons.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.TECTONITE_CRYSTAL, "Atlas Outpost")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">3. Frontier Bounties [Q]</span>
                                    <p class="tutorial-card-desc">Complete Exploration, Mining, Combat, and Farming contracts on the Bounty Board [Q] for daily Emeralds &amp; Tectonite Gems.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.EMERALD_ORE, "Mineral Refinery")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title green">4. Mineral Refinery [C]</span>
                                    <p class="tutorial-card-desc">Open the Currency Vault [C] to refine mined Emeralds into compressed Tectonite Gems at batch discount rates.</p>
                                </div>
                            </div>
                        </div>
                        <div class="tutorial-tip-box">
                            ${renderItemFrameHtml(IDS.TECTONITE_CRYSTAL, "Outpost Tip")}
                            <span><b>SURVEYOR TIP:</b> Check the <b>Bounty Board [Q]</b> before heading underground and log discoveries in the <b>Field Codex [K]</b>!</span>
                        </div>
                    </div>
                `;
                drawTutorialKaelScene();
            }
        },
        {
            title: "Tectonic Forge & Frontier Gadgets",
            badge: "Hydraulic Metallurgy & Mobility",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.TECTONITE_SHARD, "Tectonite Shard")}
                                    ${renderItemFrameHtml(IDS.PRISM_CRYSTAL, "Prism Crystal")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">1. Tectonite Shards &amp; Geodes</span>
                                    <p class="tutorial-card-desc">Mine deep Prism Geodes, defeat Volcanic Obsidian Brutes, or synthesize Shards from Tectonite Crystals + Sulfur at the Forge.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                ${renderItemFrameHtml(IDS.TECTONIC_FORGE, "Tectonic Forge")}
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title gold">2. Hydraulic Pressure Forge</span>
                                    <p class="tutorial-card-desc">Right-click a Tectonic Forge, pump hydraulic chamber PSI for faster Alloy Queue compression, and upgrade Diamond equipment!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.GRAPPLING_HOOK, "Grappling Hook")}
                                    ${renderItemFrameHtml(IDS.GLIDER_WING, "Hang-Glider")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title green">3. Grappling Hook &amp; Glider</span>
                                    <p class="tutorial-card-desc">Fire a Grappling Hook [G] to scale cliffs, or hold Jump mid-air with a Hang-Glider Wing to soar safely across canyons.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="flex gap-1">
                                    ${renderItemFrameHtml(IDS.CHESTPLATE_DIAMOND, "Diamond")}
                                    ${renderItemFrameHtml(IDS.TECTONITE_CHESTPLATE, "Tectonite")}
                                </div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">4. Vein-Miner &amp; Tectonite Set</span>
                                    <p class="tutorial-card-desc">Toggle Vein-Miner in Settings and equip all 4 Tectonite Armor pieces (Helmet, Chest, Legs, Boots) for maximum defense!</p>
                                </div>
                            </div>
                        </div>
                        <div class="tutorial-tip-box">
                            ${renderItemFrameHtml(IDS.TECTONITE_CHESTPLATE, "Metallurgy Tip")}
                            <span><b>ENGINEER TIP:</b> Equipping all 4 pieces of Tectonite Armor unlocks <b>Tectonic Juggernaut</b> and lets you survive Volcanic magma hazards!</span>
                        </div>
                    </div>
                `;
                drawTutorialTectonicScene();
            }
        },
        {
            title: "Multiplayer & Custom Skins",
            badge: "Online Co-Op & Skins",
            render(container) {
                container.innerHTML = `
                    <div class="w-full flex flex-col items-center">
                        <div class="tutorial-preview-box w-full mb-2">
                            <canvas id="tutorial-preview-canvas" width="760" height="135" class="tutorial-canvas"></canvas>
                        </div>
                        <div class="tutorial-grid-2">
                            <div class="tutorial-card">
                                <div class="achievement-icon-frame font-['VT323'] text-2xl text-emerald-400 font-bold">MP</div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title green">Instant P2P Hosting</span>
                                    <p class="tutorial-card-desc">Press Esc -> 'Open to Multiplayer' in any singleplayer world. Set a room name and optional password to invite friends!</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="achievement-icon-frame font-['VT323'] text-2xl text-cyan-400 font-bold">SV</div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title cyan">Server Browser</span>
                                    <p class="tutorial-card-desc">Browse active public rooms in the Multiplayer Lobby. Join survival adventures or build together in real-time.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="achievement-icon-frame font-['VT323'] text-2xl text-amber-400 font-bold">KEY</div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title orange">Private Co-Op Security</span>
                                    <p class="tutorial-card-desc">Protect your private worlds with a password so only your invited friends can join and build with you.</p>
                                </div>
                            </div>
                            <div class="tutorial-card">
                                <div class="achievement-icon-frame font-['VT323'] text-2xl text-purple-400 font-bold">SK</div>
                                <div class="tutorial-card-content">
                                    <span class="tutorial-card-title purple">Pixel Skin Studio</span>
                                    <p class="tutorial-card-desc">Open the built-in Skin Maker in the main menu to paint, save, and wear your own unique pixel-art character skin!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                drawTutorialMultiplayerScene();
            }
        }
    ];

    function drawTutorialBlock(ctx, id, x, y, size = 32) {
        if (typeof textures !== 'undefined' && textures && textures[id]) {
            try {
                ctx.drawImage(textures[id], Math.floor(x), Math.floor(y), size, size);
                return;
            } catch(e) {}
        }
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        if (id === IDS.PLOWED_DIRT) {
            ctx.fillStyle = '#795548';
            ctx.fillRect(ix, iy, size, size);
            ctx.fillStyle = '#452b16';
            ctx.fillRect(ix, iy, size, Math.max(3, Math.floor(size * 0.25)));
            ctx.fillStyle = '#2e190b';
            for (let fx = 0; fx < size; fx += 6) {
                ctx.fillRect(ix + fx, iy, 2, 2);
            }
            return;
        }
        if (id === IDS.GRASS) {
            ctx.fillStyle = '#795548';
            ctx.fillRect(ix, iy, size, size);
            ctx.fillStyle = '#4caf50';
            ctx.fillRect(ix, iy, size, Math.max(3, Math.floor(size * 0.25)));
            return;
        }
        const fallbackColors = {
            [IDS.DIRT]: '#795548',
            [IDS.STONE]: '#78909c',
            [IDS.COBBLESTONE]: '#607d8b',
            [IDS.SAND]: '#e0c068',
            [IDS.SNOW]: '#f0f8ff',
            [IDS.WOOD]: '#6d4c41',
            [IDS.PLANKS]: '#a1887f',
            [IDS.LEAVES]: '#2e7d32',
            [IDS.COAL_ORE]: '#424242',
            [IDS.IRON_ORE]: '#d7ccc8',
            [IDS.DIAMOND_ORE]: '#80deea',
            [IDS.CACTUS]: '#2e7d32',
            [IDS.FLOWER_RED]: '#e53935',
            [IDS.FLOWER_YELLOW]: '#fdd835',
            [IDS.SHORT_GRASS]: '#43a047',
            [IDS.WHEAT_STAGE_1]: '#8bc34a',
            [IDS.WHEAT_STAGE_2]: '#aed581',
            [IDS.WHEAT_STAGE_3]: '#dce775',
            [IDS.WHEAT_STAGE_4]: '#fbc02d',
            [IDS.WHEAT]: '#fbc02d',
            [IDS.BREAD]: '#d79948',
            [IDS.BED]: '#e53935',
            [IDS.TORCH]: '#ffb300',
            [IDS.CHEST]: '#8d6e63',
            [IDS.WOOD_HOE]: '#8d6e63',
            [IDS.IRON_SWORD]: '#cfd8dc',
            [IDS.DIAMOND_PICKAXE]: '#00e5ff',
            [IDS.JUNGLE_WOOD]: '#564228',
            [IDS.JUNGLE_LEAVES]: '#1e7e34',
            [IDS.JUNGLE_PLANKS]: '#b8824f',
            [IDS.JUNGLE_SAPLING]: '#28a745',
            [IDS.JUNGLE_DOOR]: '#8d5d36',
            [IDS.VINES]: '#2e7d32',
            [IDS.MELON]: '#2e7d32',
            [IDS.MELON_SLICE]: '#ef5350',
            [IDS.MELON_SEEDS]: '#404040',
            [IDS.FERN]: '#43a047',
            [IDS.BAMBOO]: '#4caf50',
            [IDS.VOID_STONE_BRICK]: '#1f1929',
            [IDS.EMERALD_ORE]: '#10b981',
            [IDS.TECTONIC_FORGE]: '#0891b2',
            [IDS.TECTONITE_CRYSTAL]: '#22d3ee',
            [IDS.TECTONITE_SHARD]: '#f59e0b',
            [IDS.TECTONITE_SWORD]: '#22d3ee',
            [IDS.TECTONITE_PICKAXE]: '#22d3ee',
            [IDS.TECTONITE_HELMET]: '#0284c7',
            [IDS.TECTONITE_CHESTPLATE]: '#0284c7',
            [IDS.TECTONITE_LEGGINGS]: '#0284c7',
            [IDS.TECTONITE_BOOTS]: '#0284c7',
            [IDS.BASALT]: '#1e293b',
            [IDS.MAGMA_BLOCK]: '#ea580c',
            [IDS.SAKURA_LOG]: '#581c2b',
            [IDS.SAKURA_LEAVES]: '#f472b6',
            [IDS.MUD]: '#422006',
            [IDS.TERRACOTTA]: '#b45309',
            [IDS.MYCELIUM]: '#a855f7',
            [IDS.PRISM_CRYSTAL]: '#38bdf8',
            [IDS.GRAPPLING_HOOK]: '#94a3b8',
            [IDS.GLIDER_WING]: '#f59e0b',
            [IDS.LANTERN]: '#fbbf24',
            [IDS.WAYPOINT_BEACON]: '#22d3ee',
            [IDS.KINETIC_SHEARS]: '#38bdf8',
            [IDS.SHEARS]: '#94a3b8',
            [IDS.CHESTPLATE_DIAMOND]: '#55e6e6',
            [IDS.DIAMOND]: '#00e5ff',
            [IDS.RAW_PORKCHOP]: '#f472b6',
            [IDS.WOOL]: '#f8fafc',
            [IDS.BONE]: '#f1f5f9',
            [IDS.DOOR]: '#8d5d36',
            [IDS.DOOR_TOP]: '#8d5d36',
            [IDS.IRON_AXE]: '#cfd8dc'
        };
        ctx.fillStyle = fallbackColors[id] || '#5c4033';
        ctx.fillRect(ix, iy, size, size);
    }

    function drawMountainRidge(ctx, startX, endX, groundY, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(startX, groundY);
        for (let x = startX; x <= endX; x += 16) {
            const my = groundY - 34 - Math.sin(x * 0.015) * 16 - Math.cos(x * 0.03) * 6;
            ctx.lineTo(x, Math.max(8, my));
        }
        ctx.lineTo(endX, groundY);
        ctx.fill();
    }

    function drawWoodlandHills(ctx, startX, endX, groundY, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(startX, groundY);
        for (let x = startX; x <= endX; x += 12) {
            const wy = groundY - 18 - Math.sin(x * 0.025) * 8;
            ctx.lineTo(x, wy);
        }
        ctx.lineTo(endX, groundY);
        ctx.fill();
    }

    function drawMinecraftSun(ctx, sunX, sunY, h, isSunset = false) {
        if (isSunset) {
            ctx.fillStyle = 'rgba(255, 140, 70, 0.14)';
            ctx.fillRect(sunX - 10, 0, 52, h);
            ctx.fillStyle = 'rgba(251, 146, 60, 0.25)';
            ctx.fillRect(sunX - 6, sunY - 6, 44, 44);
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(sunX, sunY, 32, 32);
            ctx.fillStyle = '#fb923c';
            ctx.fillRect(sunX + 4, sunY + 4, 24, 24);
            ctx.fillStyle = '#fed7aa';
            ctx.fillRect(sunX + 9, sunY + 9, 14, 14);
        } else {
            ctx.fillStyle = 'rgba(255, 240, 150, 0.12)';
            ctx.fillRect(sunX - 10, 0, 52, h);
            ctx.fillStyle = 'rgba(255, 230, 110, 0.25)';
            ctx.fillRect(sunX - 6, sunY - 6, 44, 44);
            ctx.fillStyle = '#ffd43f';
            ctx.fillRect(sunX, sunY, 32, 32);
            ctx.fillStyle = '#fff07a';
            ctx.fillRect(sunX + 4, sunY + 4, 24, 24);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(sunX + 9, sunY + 9, 14, 14);
        }
    }

    function drawMinecraftMoon(ctx, moonX, moonY, h) {
        ctx.fillStyle = 'rgba(180, 210, 255, 0.08)';
        ctx.fillRect(moonX - 8, 0, 48, h);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
        ctx.fillRect(moonX - 5, moonY - 5, 42, 42);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(moonX, moonY, 32, 32);
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(moonX + 3, moonY + 3, 26, 26);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(moonX + 7, moonY + 7, 5, 5);
        ctx.fillRect(moonX + 16, moonY + 14, 7, 6);
    }

    function drawPixelCloud(ctx, cx, cy, cw, ch, color = 'rgba(255, 255, 255, 0.85)') {
        ctx.fillStyle = color;
        ctx.fillRect(cx, cy + Math.floor(ch * 0.3), cw, Math.floor(ch * 0.7));
        ctx.fillRect(cx + Math.floor(cw * 0.2), cy, Math.floor(cw * 0.6), ch);
    }

    function drawTutorialBackdrop(ctx, w, h, groundY, theme = 'day') {
        if (theme === 'day') {
            const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
            skyGrad.addColorStop(0, '#4a8ee8');
            skyGrad.addColorStop(0.65, '#99caff');
            skyGrad.addColorStop(1, '#d8edff');
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, w, groundY);

            drawMinecraftSun(ctx, w - 88, 12, h, false);
            drawPixelCloud(ctx, 80, 14, 70, 16, 'rgba(255, 255, 255, 0.85)');
            drawPixelCloud(ctx, 470, 18, 60, 14, 'rgba(255, 255, 255, 0.85)');

            drawMountainRidge(ctx, 0, w, groundY, '#5c8299');
            drawWoodlandHills(ctx, 0, w, groundY, '#426848');
        } else if (theme === 'day_night_split') {
            const halfW = Math.floor(w / 2);

            const dayGrad = ctx.createLinearGradient(0, 0, 0, groundY);
            dayGrad.addColorStop(0, '#4a8ee8');
            dayGrad.addColorStop(0.65, '#99caff');
            dayGrad.addColorStop(1, '#d8edff');
            ctx.fillStyle = dayGrad;
            ctx.fillRect(0, 0, halfW, groundY);

            drawMinecraftSun(ctx, 50, 12, h, false);
            drawPixelCloud(ctx, 150, 14, 60, 14, 'rgba(255, 255, 255, 0.85)');
            drawMountainRidge(ctx, 0, halfW, groundY, '#5c8299');
            drawWoodlandHills(ctx, 0, halfW, groundY, '#426848');

            const nightGrad = ctx.createLinearGradient(0, 0, 0, groundY);
            nightGrad.addColorStop(0, '#0c1222');
            nightGrad.addColorStop(0.6, '#151d32');
            nightGrad.addColorStop(1, '#1e293b');
            ctx.fillStyle = nightGrad;
            ctx.fillRect(halfW, 0, halfW, groundY);

            ctx.fillStyle = '#ffffff';
            const stars = [
                [halfW + 35, 18], [halfW + 80, 38], [halfW + 130, 14],
                [halfW + 180, 42], [halfW + 235, 20], [halfW + 280, 34],
                [halfW + 320, 16], [halfW + 355, 40]
            ];
            stars.forEach(([sx, sy]) => ctx.fillRect(sx, sy, 2, 2));

            drawMinecraftMoon(ctx, w - 75, 12, h);
            drawPixelCloud(ctx, halfW + 60, 18, 55, 12, 'rgba(255, 255, 255, 0.15)');
            drawMountainRidge(ctx, halfW, w, groundY, '#182030');
            drawWoodlandHills(ctx, halfW, w, groundY, '#121b16');

            ctx.strokeStyle = '#ffd34d';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(halfW, 0);
            ctx.lineTo(halfW, groundY);
            ctx.stroke();
        } else if (theme === 'sunset') {
            const sunsetGrad = ctx.createLinearGradient(0, 0, 0, groundY);
            sunsetGrad.addColorStop(0, '#1c2438');
            sunsetGrad.addColorStop(0.35, '#3d2e56');
            sunsetGrad.addColorStop(0.7, '#823e59');
            sunsetGrad.addColorStop(1, '#d97746');
            ctx.fillStyle = sunsetGrad;
            ctx.fillRect(0, 0, w, groundY);

            drawMinecraftSun(ctx, w - 100, 38, h, true);
            drawPixelCloud(ctx, 80, 14, 70, 16, 'rgba(253, 186, 116, 0.4)');
            drawPixelCloud(ctx, 420, 18, 60, 14, 'rgba(253, 186, 116, 0.35)');

            drawMountainRidge(ctx, 0, w, groundY, '#474063');
            drawWoodlandHills(ctx, 0, w, groundY, '#273833');
        }
    }

    function drawTutorialPlayer(ctx, px, py, options = {}) {
        const isAlex = options.skin === 'alex';
        const hairColor = isAlex ? '#c2410c' : '#45220c';
        const skinColor = isAlex ? '#fbd7b5' : '#f8b584';
        const shirtColor = isAlex ? '#16a34a' : '#299cd2';
        const pantsColor = isAlex ? '#653818' : '#1c4a85';
        const shoesColor = isAlex ? '#331f13' : '#262626';
        const eyeColor = isAlex ? '#15803d' : '#1d4ed8';

        // Head (12 x 12)
        ctx.fillStyle = skinColor;
        ctx.fillRect(px + 1, py + 2, 12, 12);
        // Hair
        ctx.fillStyle = hairColor;
        ctx.fillRect(px, py, 14, 4);
        ctx.fillRect(px, py + 4, 3, 4);
        if (isAlex) {
            ctx.fillRect(px + 11, py + 4, 3, 7);
        }
        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px + 7, py + 5, 2, 2);
        ctx.fillRect(px + 10, py + 5, 2, 2);
        ctx.fillStyle = eyeColor;
        ctx.fillRect(px + 8, py + 5, 1, 2);
        ctx.fillRect(px + 11, py + 5, 1, 2);
        // Nose / mouth
        ctx.fillStyle = isAlex ? '#e29d72' : '#c97848';
        ctx.fillRect(px + 8, py + 8, 3, 2);

        // Torso / Shirt (14 x 14)
        ctx.fillStyle = shirtColor;
        ctx.fillRect(px, py + 14, 14, 14);
        // Collar cutout
        ctx.fillStyle = skinColor;
        ctx.fillRect(px + 5, py + 14, 4, 3);

        // Front Arm with sleeve
        ctx.fillStyle = shirtColor;
        ctx.fillRect(px + 10, py + 15, 4, 5);
        ctx.fillStyle = skinColor;
        ctx.fillRect(px + 10, py + 20, 4, 7);

        // Legs / Pants (12 x 12)
        ctx.fillStyle = pantsColor;
        ctx.fillRect(px + 1, py + 28, 12, 12);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px + 6, py + 30, 1, 10);

        // Boots / Shoes (14 x 4)
        ctx.fillStyle = shoesColor;
        ctx.fillRect(px, py + 40, 14, 4);

        // Held item
        if (options.heldItem) {
            drawTutorialBlock(ctx, options.heldItem, px + 12, py + 14, 20);
        }

        // Name tag
        if (options.name) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.font = 'bold 13px "VT323", monospace';
            const tw = ctx.measureText(options.name).width;
            ctx.fillRect(px + 7 - tw / 2 - 3, py - 14, tw + 6, 14);
            ctx.fillStyle = options.nameColor || '#ffffff';
            ctx.textAlign = 'center';
            ctx.fillText(options.name, px + 7, py - 3);
        }
    }

    export function drawTutorialWorldScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        const bSize = 24;
        const groundY = 88;

        // Unified Day Backdrop
        drawTutorialBackdrop(ctx, w, h, groundY, 'day');

        // Biome Terrain Surface & Subsoil (Sand/Desert -> Plains -> Sakura -> Snow)
        for (let x = 0; x < w; x += bSize) {
            let topBlock = IDS.GRASS;
            if (x < 170) topBlock = IDS.SAND;
            else if (x >= 560) topBlock = IDS.SNOW;
            else if (x >= 380 && x < 500) topBlock = IDS.SAKURA_LEAVES || IDS.GRASS;

            drawTutorialBlock(ctx, topBlock, x, groundY, bSize);
            drawTutorialBlock(ctx, topBlock === IDS.SAND ? (IDS.TERRACOTTA || IDS.SAND) : IDS.DIRT, x, groundY + bSize, bSize);
        }

        // Subterranean Ore Veins in Underground Slice:
        drawTutorialBlock(ctx, IDS.STONE, 240, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.COAL_ORE, 264, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.IRON_ORE, 288, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.DIAMOND_ORE, 312, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.STONE, 336, groundY + bSize, bSize);

        // Desert Cactuses
        drawTutorialBlock(ctx, IDS.CACTUS, 80, groundY - bSize, bSize);
        drawTutorialBlock(ctx, IDS.CACTUS, 80, groundY - bSize * 2, bSize);

        // Plains Oak Tree
        const treeX = 440;
        drawTutorialBlock(ctx, IDS.WOOD, treeX, groundY - bSize, bSize);
        drawTutorialBlock(ctx, IDS.WOOD, treeX, groundY - bSize * 2, bSize);
        drawTutorialBlock(ctx, IDS.WOOD, treeX, groundY - bSize * 3, bSize);
        for (let lx = -bSize * 1.5; lx <= bSize * 1.5; lx += bSize) {
            for (let ly = -bSize * 2; ly <= 0; ly += bSize) {
                if (Math.abs(lx) === bSize * 1.5 && ly === -bSize * 2) continue;
                drawTutorialBlock(ctx, IDS.LEAVES, treeX + lx, groundY - bSize * 3 + ly, bSize);
            }
        }

        // Flowers & Vegetation
        drawTutorialBlock(ctx, IDS.FLOWER_RED, 210, groundY - 18, 20);
        drawTutorialBlock(ctx, IDS.FLOWER_YELLOW, 280, groundY - 18, 20);
        drawTutorialBlock(ctx, IDS.SHORT_GRASS, 350, groundY - 16, 18);

        // Steve Player Character
        drawTutorialPlayer(ctx, 240, groundY - 44, {
            skin: 'steve',
            heldItem: IDS.DIAMOND_PICKAXE,
            name: '<Steve>',
            nameColor: '#38bdf8'
        });
    }

    export function drawTutorialCraftingScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        // Dark workshop stone backdrop
        ctx.fillStyle = '#15191d';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#1d232a';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 24) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        const items = [
            { id: IDS.WOOD, name: "Wood" },
            { id: IDS.PLANKS, name: "Planks" },
            { id: IDS.CRAFTING_TABLE, name: "Table" },
            { id: IDS.STONE_PICKAXE, name: "Pickaxe" },
            { id: IDS.FURNACE, name: "Furnace" },
            { id: IDS.IRON_INGOT, name: "Ingot" },
            { id: IDS.DIAMOND, name: "Diamond" }
        ];

        const slotSize = 44;
        const spacing = w / items.length;

        for (let i = 0; i < items.length; i++) {
            const it = items[i];
            const cx = Math.floor(i * spacing + spacing / 2);
            const cy = Math.floor(h / 2) - 8;

            ctx.fillStyle = '#101418';
            ctx.fillRect(cx - slotSize / 2, cy - slotSize / 2, slotSize, slotSize);
            ctx.strokeStyle = '#333a41';
            ctx.lineWidth = 2;
            ctx.strokeRect(cx - slotSize / 2, cy - slotSize / 2, slotSize, slotSize);
            ctx.strokeStyle = '#46515a';
            ctx.beginPath();
            ctx.moveTo(cx - slotSize / 2, cy + slotSize / 2);
            ctx.lineTo(cx - slotSize / 2, cy - slotSize / 2);
            ctx.lineTo(cx + slotSize / 2, cy - slotSize / 2);
            ctx.stroke();

            drawTutorialBlock(ctx, it.id, cx - 15, cy - 15, 30);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 20px VT323, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(it.name, cx, cy + slotSize / 2 + 18);

            if (i < items.length - 1) {
                ctx.fillStyle = '#ffd34d';
                ctx.font = '24px VT323, monospace';
                ctx.fillText('▶', cx + spacing / 2, cy + 6);
            }
        }
    }

    export function drawTutorialFarmingScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        const groundY = 88;
        const bSize = 24;

        // Unified Day Backdrop (matching World scene art style!)
        drawTutorialBackdrop(ctx, w, h, groundY, 'day');

        // Left meadow: Grass & subsoil dirt (x: 0..216)
        for (let x = 0; x < 216; x += bSize) {
            drawTutorialBlock(ctx, IDS.GRASS, x, groundY, bSize);
            drawTutorialBlock(ctx, IDS.DIRT, x, groundY + bSize, bSize);
        }

        // Irrigation Water canal (x: 216..264)
        for (let x = 216; x < 264; x += bSize) {
            drawTutorialBlock(ctx, IDS.DIRT, x, groundY + bSize, bSize);
            ctx.fillStyle = '#2563eb';
            ctx.fillRect(x, groundY + 4, bSize, bSize - 4);
            ctx.fillStyle = 'rgba(147, 197, 253, 0.7)';
            ctx.fillRect(x, groundY + 4, bSize, 3);
        }

        // Farmland with the 4 crop growth stages (contiguous blocks, zero gaps, authentic plowed dirt texture!)
        const stages = [
            IDS.WHEAT_STAGE_1,
            IDS.WHEAT_STAGE_1,
            IDS.WHEAT_STAGE_2,
            IDS.WHEAT_STAGE_2,
            IDS.WHEAT_STAGE_3,
            IDS.WHEAT_STAGE_3,
            IDS.WHEAT_STAGE_4,
            IDS.WHEAT_STAGE_4
        ];

        const farmStartX = 264;
        for (let i = 0; i < stages.length; i++) {
            const cx = farmStartX + i * bSize;
            drawTutorialBlock(ctx, IDS.PLOWED_DIRT, cx, groundY, bSize);
            drawTutorialBlock(ctx, IDS.DIRT, cx, groundY + bSize, bSize);
            drawTutorialBlock(ctx, stages[i], cx, groundY - bSize, bSize);
        }

        const rightMeadowStartX = farmStartX + stages.length * bSize; // 456
        // Right meadow: Grass & subsoil dirt (x: 456..w)
        for (let x = rightMeadowStartX; x < w; x += bSize) {
            drawTutorialBlock(ctx, IDS.GRASS, x, groundY, bSize);
            drawTutorialBlock(ctx, IDS.DIRT, x, groundY + bSize, bSize);
        }

        // Flowers & wild foliage
        drawTutorialBlock(ctx, IDS.FLOWER_RED, 60, groundY - 18, 20);
        drawTutorialBlock(ctx, IDS.FLOWER_YELLOW, 130, groundY - 18, 20);
        drawTutorialBlock(ctx, IDS.SHORT_GRASS, 540, groundY - 16, 18);
        drawTutorialBlock(ctx, IDS.FLOWER_RED, 610, groundY - 18, 20);

        // Player Character with Hoe (unified pixel-art player)
        drawTutorialPlayer(ctx, 160, groundY - 44, {
            skin: 'steve',
            heldItem: IDS.WOOD_HOE,
            name: '<Farmer Steve>',
            nameColor: '#fde047'
        });

        // Friendly Pig grazing in right meadow
        try {
            if (typeof Pig === 'function') {
                const pig = new Pig(660, groundY - 21);
                pig.facingRight = false;
                pig.draw(ctx, 0, 0);
            }
        } catch(e) {}

        // Wheat -> Bread craft showcase badge
        const badgeX = 356, badgeY = 12;
        ctx.fillStyle = 'rgba(23, 27, 32, 0.88)';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(badgeX - 45, badgeY - 4, 145, 30, 4);
        } else {
            ctx.rect(badgeX - 45, badgeY - 4, 145, 30);
        }
        ctx.fill();
        ctx.stroke();

        drawTutorialBlock(ctx, IDS.WHEAT, badgeX - 38, badgeY, 22);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 15px "VT323", monospace';
        ctx.fillText('->', badgeX - 10, badgeY + 16);
        drawTutorialBlock(ctx, IDS.BREAD, badgeX + 10, badgeY, 22);
        ctx.fillText('BREAD', badgeX + 40, badgeY + 16);
    }

    export function drawTutorialMobsScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        const groundY = 88;
        const bSize = 24;
        const halfW = Math.floor(w / 2);

        // Unified Day / Night Split Backdrop
        drawTutorialBackdrop(ctx, w, h, groundY, 'day_night_split');

        // Ground Terrain: Day side grass/dirt, Night side with sand patch & shelter
        for (let x = 0; x < w; x += bSize) {
            const isSandPatch = (x >= halfW + 65 && x < halfW + 155);
            const topBlock = isSandPatch ? IDS.SAND : IDS.GRASS;
            const subBlock = isSandPatch ? IDS.SAND : IDS.DIRT;
            drawTutorialBlock(ctx, topBlock, x, groundY, bSize);
            drawTutorialBlock(ctx, subBlock, x, groundY + bSize, bSize);
        }

        // Night Darkness overlay on ground terrain for right half
        ctx.fillStyle = 'rgba(5, 10, 20, 0.45)';
        ctx.fillRect(halfW, groundY, halfW, h - groundY);

        // Top Centered Banners
        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 18px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DAY: PEACEFUL FAUNA', halfW / 2, 22);

        ctx.fillStyle = '#ef4444';
        ctx.fillText('NIGHT: SMARTER, DEADLIER MONSTERS', halfW + halfW / 2, 22);

        // Day Animals (grounded properly with feet on groundY)
        try {
            if (typeof Pig === 'function') {
                const p = new Pig(75, groundY - 21);
                p.dir = 1;
                p.draw(ctx, 0, 0);
            }
            if (typeof Sheep === 'function') {
                const s = new Sheep(205, groundY - 22);
                s.dir = 1;
                s.draw(ctx, 0, 0);
            }
        } catch(e) {}

        // Flowers & Vegetation on Day side
        drawTutorialBlock(ctx, IDS.FLOWER_RED, 145, groundY - 18, 20);
        drawTutorialBlock(ctx, IDS.FLOWER_YELLOW, 290, groundY - 18, 20);

        // Night Hostile Mobs with Smarter AI visuals
        try {
            // Creeper stalking quietly
            if (typeof Creeper === 'function') {
                const cr = new Creeper(halfW + 20, groundY - 58);
                cr.facingRight = true;
                cr.draw(ctx, 0, 0);
            }
            // Desert Scorpion poised on sand with raised stinger
            if (typeof Scorpion === 'function') {
                const sc = new Scorpion(halfW + 95, groundY - 16);
                sc.facingRight = true;
                sc.tailStrikeTime = 12;
                sc.draw(ctx, 0, 0);
            }
            // Frenzied Zombie lunging with glowing red eyes and snarling jaw towards shelter door
            if (typeof Zombie === 'function') {
                const z = new Zombie(halfW + 168, groundY - 58);
                z.facingRight = true;
                z.isFrenzied = true;
                z.isLunging = true;
                z.draw(ctx, 0, 0);
            }
        } catch(e) {}

        // Shelter on right with Bed, Torch, Planks & Door
        const shelterDoorX = halfW + 242;
        // Wooden Door being breached
        drawTutorialBlock(ctx, IDS.DOOR_TOP, shelterDoorX, groundY - 48, 24);
        drawTutorialBlock(ctx, IDS.DOOR, shelterDoorX, groundY - 24, 24);

        // Door stress/banging wood crack particles
        ctx.fillStyle = '#ffedd5';
        ctx.fillRect(shelterDoorX + 3, groundY - 34, 3, 3);
        ctx.fillRect(shelterDoorX + 12, groundY - 22, 2, 2);
        ctx.fillRect(shelterDoorX + 7, groundY - 14, 3, 2);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(shelterDoorX + 9, groundY - 30, 1, 6);
        ctx.fillRect(shelterDoorX + 5, groundY - 18, 1, 5);

        // Planks frame & roof
        drawTutorialBlock(ctx, IDS.PLANKS, shelterDoorX + 24, groundY - bSize * 2, bSize);
        drawTutorialBlock(ctx, IDS.PLANKS, shelterDoorX + 48, groundY - bSize * 2, bSize);
        drawTutorialBlock(ctx, IDS.PLANKS, shelterDoorX + 72, groundY - bSize * 2, bSize);
        drawTutorialBlock(ctx, IDS.PLANKS, shelterDoorX + 96, groundY - bSize * 2, bSize);
        drawTutorialBlock(ctx, IDS.PLANKS, shelterDoorX + 96, groundY - bSize, bSize);

        // Bed & Torch inside shelter
        drawTutorialBlock(ctx, IDS.BED, shelterDoorX + 36, groundY - 18, 36);
        drawTutorialBlock(ctx, IDS.TORCH, shelterDoorX + 88, groundY - bSize * 1.5, 20);

        // Warm torch glow
        const tGlow = ctx.createRadialGradient(shelterDoorX + 96, groundY - 26, 2, shelterDoorX + 96, groundY - 26, 42);
        tGlow.addColorStop(0, 'rgba(255, 180, 50, 0.4)');
        tGlow.addColorStop(1, 'rgba(255, 180, 50, 0)');
        ctx.fillStyle = tGlow;
        ctx.fillRect(shelterDoorX + 50, groundY - 62, 90, 78);
    }

    export function drawTutorialArmorScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        // Dark armory stone backdrop
        ctx.fillStyle = '#13171c';
        ctx.fillRect(0, 0, w, h);

        // Subtle armory stone grid
        ctx.strokeStyle = '#1d232a';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 24) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        // Top centered banner
        ctx.fillStyle = '#1a222a';
        ctx.fillRect(w / 2 - 200, 7, 400, 24);
        ctx.strokeStyle = '#ffd34d';
        ctx.lineWidth = 1;
        ctx.strokeRect(w / 2 - 200, 7, 400, 24);

        ctx.fillStyle = '#ffd34d';
        ctx.font = 'bold 18px VT323, monospace';
        ctx.textAlign = 'center';
        ctx.fillText("ARMOR & GEAR: +15 SUIT DEFENSE (60% DAMAGE REDUCTION)", w / 2, 24);

        // 5 Armor & Weapon slots, perfectly centered in canvas
        const armors = [
            { id: IDS.HELMET_IRON, name: "Helmet", def: "+2 Armor" },
            { id: IDS.CHESTPLATE_IRON, name: "Chestplate", def: "+6 Armor" },
            { id: IDS.LEGGINGS_IRON, name: "Leggings", def: "+5 Armor" },
            { id: IDS.BOOTS_IRON, name: "Boots", def: "+2 Armor" },
            { id: IDS.IRON_SWORD, name: "Sword", def: "6 Attack" }
        ];

        const slotSize = 46;
        const spacing = 110;
        const totalW = (armors.length - 1) * spacing + slotSize;
        const startX = Math.floor((w - totalW) / 2);
        const sy = 40;

        for (let i = 0; i < armors.length; i++) {
            const it = armors[i];
            const sx = startX + i * spacing;

            // Slot shadow / base
            ctx.fillStyle = '#0a0d10';
            ctx.fillRect(sx, sy, slotSize, slotSize);
            ctx.strokeStyle = '#333a41';
            ctx.lineWidth = 2;
            ctx.strokeRect(sx, sy, slotSize, slotSize);

            // Highlight bevel
            ctx.strokeStyle = '#5a6672';
            ctx.beginPath();
            ctx.moveTo(sx, sy + slotSize);
            ctx.lineTo(sx, sy);
            ctx.lineTo(sx + slotSize, sy);
            ctx.stroke();

            // Inner dark inset
            ctx.fillStyle = '#101418';
            ctx.fillRect(sx + 3, sy + 3, slotSize - 6, slotSize - 6);

            // Real Texture inside slot
            drawTutorialBlock(ctx, it.id, sx + 7, sy + 7, 32);

            // Label
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 18px VT323, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(it.name, sx + slotSize / 2, sy + slotSize + 16);

            // Stat
            ctx.fillStyle = (i === 4) ? '#fde047' : '#67e8f9';
            ctx.font = '16px VT323, monospace';
            ctx.fillText(it.def, sx + slotSize / 2, sy + slotSize + 30);
        }

        // Left and right Storage Chests for aesthetic balance
        drawTutorialBlock(ctx, IDS.CHEST, 42, 46, 38);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '16px VT323, monospace';
        ctx.textAlign = 'center';
        ctx.fillText("Storage", 61, 102);

        drawTutorialBlock(ctx, IDS.CHEST, w - 80, 46, 38);
        ctx.fillText("Storage", w - 61, 102);
    }

    export function drawTutorialKaelScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        const groundY = 88;
        const bSize = 24;

        // Crisp dusk frontier sky for Atlas Survey Drop Pod landing site
        const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
        skyGrad.addColorStop(0, '#07101f');
        skyGrad.addColorStop(0.55, '#0f233c');
        skyGrad.addColorStop(1, '#163853');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, groundY);

        // Evening stars
        ctx.fillStyle = '#e2f1ff';
        const stars = [
            [25, 12], [70, 32], [115, 15], [170, 24], [230, 10], [290, 36],
            [340, 14], [395, 28], [450, 18], [510, 34], [570, 12], [630, 26], [690, 14], [730, 32]
        ];
        stars.forEach(([sx, sy]) => ctx.fillRect(sx, sy, 2, 2));

        // Distant basalt ridges & woodland hills
        drawMountainRidge(ctx, 0, w, groundY, '#1c2b3d');
        drawWoodlandHills(ctx, 0, w, groundY, '#1b3536');

        // Ground terrain: 2 complete rows across entire canvas with basalt landing pad
        for (let x = 0; x < w; x += bSize) {
            let top = IDS.GRASS;
            if (x >= 144 && x <= 240) top = IDS.BASALT || IDS.COBBLESTONE;
            drawTutorialBlock(ctx, top, x, groundY, bSize);
            drawTutorialBlock(ctx, top !== IDS.GRASS ? IDS.STONE : IDS.DIRT, x, groundY + bSize, bSize);
        }

        // Atlas Survey Drop Pod beacon at x: 192
        const podX = 192, podY = groundY;
        const beaconGlow = ctx.createRadialGradient(podX, podY - 34, 4, podX, podY - 34, 44);
        beaconGlow.addColorStop(0, 'rgba(34, 211, 238, 0.72)');
        beaconGlow.addColorStop(0.55, 'rgba(14, 116, 144, 0.35)');
        beaconGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = beaconGlow;
        ctx.beginPath();
        ctx.ellipse(podX, podY - 34, 34, 42, 0, 0, Math.PI * 2);
        ctx.fill();

        // Steel & cobalt Drop Pod hull + landing struts
        ctx.fillStyle = '#334155';
        ctx.fillRect(podX - 18, podY - 6, 6, 6);
        ctx.fillRect(podX + 12, podY - 6, 6, 6);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(podX - 15, podY - 46, 30, 40);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(podX - 11, podY - 42, 22, 30);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(podX - 15, podY - 22, 30, 4);
        // Illuminated Tectonite viewport & top antenna mast
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(podX - 7, podY - 38, 14, 10);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(podX - 1, podY - 60, 2, 14);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(podX - 2, podY - 63, 4, 4);

        // Survey beacon telemetry sparks around Drop Pod
        const podSparks = [
            [podX - 22, podY - 46, '#22d3ee'],
            [podX + 20, podY - 36, '#38bdf8'],
            [podX - 18, podY - 14, '#f59e0b'],
            [podX + 18, podY - 16, '#34d399']
        ];
        podSparks.forEach(([px, py, col]) => {
            ctx.fillStyle = col;
            ctx.fillRect(px, py, 3, 3);
        });

        // Kael, The Atlas Explorer standing at x: 232
        const kCanvas = (typeof getKaelSkinCanvas === 'function') ? getKaelSkinCanvas() : null;
        if (kCanvas) {
            ctx.drawImage(kCanvas, 226, groundY - 48, 24, 48);
        } else {
            drawTutorialPlayer(ctx, 226, groundY - 44, { skin: 'alex' });
        }

        // Kael Name Tag
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(166, groundY - 66, 144, 15);
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1;
        ctx.strokeRect(166, groundY - 66, 144, 15);
        ctx.fillStyle = '#a5f3fc';
        ctx.font = 'bold 12px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Kael, Atlas Surveyor', 238, groundY - 54);

        // Steve / Player standing at x: 118 facing Kael
        drawTutorialPlayer(ctx, 118, groundY - 44, {
            skin: 'steve',
            heldItem: IDS.TECTONITE_CRYSTAL,
            name: '<Steve>',
            nameColor: '#38bdf8'
        });

        // Speech bubble prompt: "[E] Talk / Open Atlas Outpost"
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(124, 12, 196, 26);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(124, 12, 196, 26);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 16px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PRESS [E] TO TALK & TRADE', 222, 29);

        // Right side: Atlas Outpost showcase HUD
        const panelX = 390, panelY = 12, panelW = 350, panelH = 76;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.fillRect(panelX, panelY, panelW, panelH);
        ctx.strokeStyle = '#0891b2';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(panelX, panelY, panelW, panelH);

        // Header
        ctx.fillStyle = '#22d3ee';
        ctx.font = 'bold 18px "VT323", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ATLAS OUTPOST CATALOG', panelX + 12, panelY + 18);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '13px "VT323", monospace';
        ctx.fillText('Frontier Hardware', panelX + 190, panelY + 18);

        // Market item slots
        const trades = [
            { cost: '5x', costId: IDS.TECTONITE_CRYSTAL, outId: IDS.TECTONITE_SHARD, name: 'Shard' },
            { cost: '8x', costId: IDS.TECTONITE_CRYSTAL, outId: IDS.GRAPPLING_HOOK || IDS.TECTONITE_SWORD, name: 'Hook' },
            { cost: '10x', costId: IDS.TECTONITE_CRYSTAL, outId: IDS.GLIDER_WING || IDS.KINETIC_SHEARS, name: 'Glider' }
        ];

        const tSpacing = 110;
        for (let i = 0; i < trades.length; i++) {
            const tr = trades[i];
            const tx = panelX + 12 + i * tSpacing;
            const ty = panelY + 28;

            ctx.fillStyle = '#101418';
            ctx.fillRect(tx, ty, 100, 38);
            ctx.strokeStyle = '#333a41';
            ctx.lineWidth = 1;
            ctx.strokeRect(tx, ty, 100, 38);

            drawTutorialBlock(ctx, tr.costId, tx + 4, ty + 7, 24);
            ctx.fillStyle = '#34d399';
            ctx.font = 'bold 14px "VT323", monospace';
            ctx.textAlign = 'left';
            ctx.fillText(tr.cost, tx + 30, ty + 23);

            ctx.fillStyle = '#ffd34d';
            ctx.font = '14px "VT323", monospace';
            ctx.fillText('->', tx + 48, ty + 23);

            drawTutorialBlock(ctx, tr.outId, tx + 66, ty + 7, 24);
        }
    }

    export function drawTutorialTectonicScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        // Industrial workshop backdrop
        ctx.fillStyle = '#0c131d';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#152233';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 24) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        // Top banner: TECTONIC FORGE HYDRAULICS
        ctx.fillStyle = '#101d2b';
        ctx.fillRect(w / 2 - 245, 7, 490, 24);
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1;
        ctx.strokeRect(w / 2 - 245, 7, 490, 24);

        ctx.fillStyle = '#22d3ee';
        ctx.font = 'bold 18px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("TECTONIC FORGE: PUMP PRESSURE -> FORGE TECTONITE GEAR (+9 DEF)", w / 2, 24);

        const altarX = Math.floor(w / 2);
        const altarY = 62;

        // Hydraulic compression beam
        const beamGrad = ctx.createLinearGradient(altarX, altarY - 45, altarX, altarY + 20);
        beamGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
        beamGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.35)');
        beamGrad.addColorStop(1, 'rgba(8, 145, 178, 0.6)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(altarX - 28, altarY - 26, 56, 50);

        drawTutorialBlock(ctx, IDS.TECTONIC_FORGE, altarX - 18, altarY - 14, 36);

        const sparks = [
            [altarX - 24, altarY - 20, '#22d3ee'],
            [altarX + 22, altarY - 16, '#f59e0b'],
            [altarX - 14, altarY - 32, '#38bdf8'],
            [altarX + 16, altarY - 28, '#fef08a']
        ];
        sparks.forEach(([mx, my, col]) => {
            ctx.fillStyle = col;
            ctx.fillRect(mx, my, 3, 3);
        });

        ctx.fillStyle = '#a5f3fc';
        ctx.font = 'bold 16px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("Tectonic Forge", altarX, altarY + 36);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '13px "VT323", monospace';
        ctx.fillText("100 PSI Hydraulics", altarX, altarY + 49);

        const leftStartX = 90;
        const slotSize = 46;

        ctx.fillStyle = '#101418';
        ctx.fillRect(leftStartX, 44, slotSize, slotSize);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(leftStartX, 44, slotSize, slotSize);
        drawTutorialBlock(ctx, IDS.CHESTPLATE_DIAMOND, leftStartX + 7, 51, 32);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 16px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("Diamond Armor", leftStartX + slotSize / 2, 104);
        ctx.fillStyle = '#64748b';
        ctx.font = '13px "VT323", monospace';
        ctx.fillText("+8 Defense", leftStartX + slotSize / 2, 118);

        ctx.fillStyle = '#ffd34d';
        ctx.font = 'bold 24px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("+", leftStartX + slotSize + 22, 72);

        const slot2X = leftStartX + slotSize + 44;
        ctx.fillStyle = '#101418';
        ctx.fillRect(slot2X, 44, slotSize, slotSize);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(slot2X, 44, slotSize, slotSize);
        drawTutorialBlock(ctx, IDS.TECTONITE_SHARD, slot2X + 7, 51, 32);
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 16px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("Tectonite Shard", slot2X + slotSize / 2, 104);
        ctx.fillStyle = '#64748b';
        ctx.font = '13px "VT323", monospace';
        ctx.fillText("Seismic Catalyst", slot2X + slotSize / 2, 118);

        ctx.fillStyle = '#22d3ee';
        ctx.font = 'bold 22px "VT323", monospace';
        ctx.fillText(">>", slot2X + slotSize + 24, 71);

        const rightStartX = altarX + 90;
        ctx.fillStyle = '#22d3ee';
        ctx.font = 'bold 22px "VT323", monospace';
        ctx.fillText(">>", rightStartX - 24, 71);

        ctx.fillStyle = '#0e2230';
        ctx.fillRect(rightStartX, 44, slotSize, slotSize);
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.strokeRect(rightStartX, 44, slotSize, slotSize);
        drawTutorialBlock(ctx, IDS.TECTONITE_CHESTPLATE, rightStartX + 7, 51, 32);
        ctx.fillStyle = '#67e8f9';
        ctx.font = 'bold 16px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("Tectonite Chest", rightStartX + slotSize / 2, 104);
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 13px "VT323", monospace';
        ctx.fillText("+9 DEF + 750 DUR", rightStartX + slotSize / 2, 118);

        const vaultX = rightStartX + slotSize + 40;
        ctx.fillStyle = '#101418';
        ctx.fillRect(vaultX, 44, 90, slotSize);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 1;
        ctx.strokeRect(vaultX, 44, 90, slotSize);
        drawTutorialBlock(ctx, IDS.EMERALD_ORE, vaultX + 6, 52, 30);
        ctx.fillStyle = '#ffd34d';
        ctx.font = '14px "VT323", monospace';
        ctx.fillText('->', vaultX + 46, 72);
        drawTutorialBlock(ctx, IDS.TECTONITE_CRYSTAL, vaultX + 56, 52, 30);

        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 15px "VT323", monospace';
        ctx.textAlign = 'center';
        ctx.fillText("Exchange Vault", vaultX + 45, 104);
        ctx.fillStyle = '#64748b';
        ctx.font = '13px "VT323", monospace';
        ctx.fillText("Currency Mint", vaultX + 45, 118);
    }

    export function drawTutorialMultiplayerScene() {
        const c = typeof document !== 'undefined' ? document.getElementById('tutorial-preview-canvas') : null;
        if (!c) return;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        const w = c.width, h = c.height;
        ctx.imageSmoothingEnabled = false;

        const groundY = 88;
        const bSize = 24;

        // Unified Sunset Backdrop
        drawTutorialBackdrop(ctx, w, h, groundY, 'sunset');

        // Ground terrain: 2 complete rows across entire canvas
        for (let x = 0; x < w; x += bSize) {
            drawTutorialBlock(ctx, IDS.GRASS, x, groundY, bSize);
            drawTutorialBlock(ctx, IDS.DIRT, x, groundY + bSize, bSize);
        }

        // Subterranean Ore Vein cutaway under players
        drawTutorialBlock(ctx, IDS.STONE, 216, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.IRON_ORE, 240, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.DIAMOND_ORE, 264, groundY + bSize, bSize);
        drawTutorialBlock(ctx, IDS.STONE, 288, groundY + bSize, bSize);

        // Flowers & Vegetation
        drawTutorialBlock(ctx, IDS.FLOWER_RED, 55, groundY - 18, 20);
        drawTutorialBlock(ctx, IDS.SHORT_GRASS, 320, groundY - 16, 18);

        // Two Co-op Players (unified pixel-art player models)
        drawTutorialPlayer(ctx, 115, groundY - 44, {
            skin: 'steve',
            heldItem: IDS.TORCH,
            name: '<Steve>',
            nameColor: '#4ade80'
        });

        drawTutorialPlayer(ctx, 185, groundY - 44, {
            skin: 'alex',
            heldItem: IDS.IRON_SWORD,
            name: '<Alex>',
            nameColor: '#38bdf8'
        });

        // Storage Chest
        drawTutorialBlock(ctx, IDS.CHEST, 255, groundY - 26, 28);

        // Speech Bubble
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(115, 12, 220, 26);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(115, 12, 220, 26);
        ctx.fillStyle = '#4ade80';
        ctx.font = 'bold 16px "VT323", monospace';
        ctx.textAlign = 'left';
        ctx.fillText("<Alex>: Ready to mine diamond ore!", 122, 30);

        // Right side: Multiplayer Room Status Banner
        const bannerX = 420;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(bannerX, 12, 315, 66);
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bannerX, 12, 315, 66);

        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 20px "VT323", monospace';
        ctx.textAlign = 'left';
        ctx.fillText("● MULTIPLAYER WORLD", bannerX + 14, 32);
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px "VT323", monospace';
        ctx.fillText("Room: Co-Op Survival [2 / 8 Players]", bannerX + 14, 50);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '15px "VT323", monospace';
        ctx.fillText("Ping: 24ms | Seamless P2P Sync", bannerX + 14, 66);
    }

    export let isTutorialOnboardingMode = false;
    export let tutorialOnboardingCallback = null;

    export function renderTutorialStep(stepIndex) {
        currentTutorialStep = Math.max(0, Math.min(TOTAL_TUTORIAL_STEPS - 1, stepIndex));
        const step = TUTORIAL_STEPS[currentTutorialStep];
        if (!step) return;

        const titleEl = document.getElementById('tutorial-title');
        if (titleEl) titleEl.innerText = step.title;

        const indicatorEl = document.getElementById('tutorial-step-indicator');
        if (indicatorEl) indicatorEl.innerText = `${currentTutorialStep + 1} / ${TOTAL_TUTORIAL_STEPS}`;

        // Sync Top Navigation Tabs
        const tabs = document.querySelectorAll('#tutorial-step-tabs button');
        tabs.forEach((tab, idx) => {
            tab.classList.toggle('active', idx === currentTutorialStep);
        });

        const contentEl = document.getElementById('tutorial-step-content');
        if (contentEl) {
            step.render(contentEl);
        }

        // Prev / Next button states
        const prevBtn = document.getElementById('tutorial-prev-btn');
        if (prevBtn) {
            prevBtn.style.visibility = (currentTutorialStep === 0) ? 'hidden' : 'visible';
            prevBtn.innerText = "< Previous";
            prevBtn.className = "mc-btn tutorial-nav-btn prev-btn";
        }

        const nextBtn = document.getElementById('tutorial-next-btn');
        if (nextBtn) {
            if (currentTutorialStep === TOTAL_TUTORIAL_STEPS - 1) {
                nextBtn.innerText = isTutorialOnboardingMode ? "Enter World" : "I Understand";
                nextBtn.className = "mc-btn tutorial-nav-btn finish-btn";
            } else {
                nextBtn.innerText = "Next >";
                nextBtn.className = "mc-btn tutorial-nav-btn next-btn";
            }
        }
    }

    export function openTutorialModal(step = 0, options = {}) {
        const modal = document.getElementById('tutorial-modal');
        if (!modal) return;
        isTutorialOnboardingMode = !!(options && options.onboarding);
        tutorialOnboardingCallback = (options && typeof options.onComplete === 'function') ? options.onComplete : null;
        renderTutorialStep(step);
        modal.classList.remove('hidden');
    }

    export function closeTutorialModal() {
        const modal = document.getElementById('tutorial-modal');
        if (modal) modal.classList.add('hidden');
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('webcraft_tutorial_seen', 'true');
            }
        } catch(e) {}

        const cb = tutorialOnboardingCallback;
        const wasOnboarding = isTutorialOnboardingMode;
        tutorialOnboardingCallback = null;
        isTutorialOnboardingMode = false;

        if (wasOnboarding && typeof cb === 'function') {
            cb();
        }
        releaseMenuFocusToGame();
    }

    export function nextTutorialStep() {
        if (currentTutorialStep < TOTAL_TUTORIAL_STEPS - 1) {
            renderTutorialStep(currentTutorialStep + 1);
        } else {
            closeTutorialModal();
        }
    }

    export function prevTutorialStep() {
        if (currentTutorialStep > 0) {
            renderTutorialStep(currentTutorialStep - 1);
        }
    }

    export function goToTutorialStep(step) {
        renderTutorialStep(step);
    }

// Global Window Bridge for cross-module & HTML event compatibility
try { if (typeof ACCENT_PRESETS !== "undefined") window.ACCENT_PRESETS = ACCENT_PRESETS; } catch(e) {}
try { if (typeof ACHIEVEMENTS !== "undefined") window.ACHIEVEMENTS = ACHIEVEMENTS; } catch(e) {}
try { if (typeof DEFAULT_ACCENT_COLOR !== "undefined") window.DEFAULT_ACCENT_COLOR = DEFAULT_ACCENT_COLOR; } catch(e) {}
try { if (typeof DEFAULT_KEYBINDS !== "undefined") window.DEFAULT_KEYBINDS = DEFAULT_KEYBINDS; } catch(e) {}
try { if (typeof DISPLAY_VERSION !== "undefined") window.DISPLAY_VERSION = DISPLAY_VERSION; } catch(e) {}
try { if (typeof GAME_BUILD !== "undefined") window.GAME_BUILD = GAME_BUILD; } catch(e) {}
try { if (typeof GAME_VERSION !== "undefined") window.GAME_VERSION = GAME_VERSION; } catch(e) {}
try { if (typeof KEYBINDS !== "undefined") window.KEYBINDS = KEYBINDS; } catch(e) {}
try { if (typeof MP_CHUNK_SIZE !== "undefined") window.MP_CHUNK_SIZE = MP_CHUNK_SIZE; } catch(e) {}
try { if (typeof RECIPES !== "undefined") window.RECIPES = RECIPES; } catch(e) {}
try { if (typeof SHOPKEEPER_DIALOGUES !== "undefined") window.SHOPKEEPER_DIALOGUES = SHOPKEEPER_DIALOGUES; } catch(e) {}
try { if (typeof SPLASH_TEXTS !== "undefined") window.SPLASH_TEXTS = SPLASH_TEXTS; } catch(e) {}
try { if (typeof addArmorDurabilityBar !== "undefined") window.addArmorDurabilityBar = addArmorDurabilityBar; } catch(e) {}
try { if (typeof addCurrentColorToCustom !== "undefined") window.addCurrentColorToCustom = addCurrentColorToCustom; } catch(e) {}
try { if (typeof addDurabilityBar !== "undefined") window.addDurabilityBar = addDurabilityBar; } catch(e) {}
try { if (typeof addGallerySkinToLibrary !== "undefined") window.addGallerySkinToLibrary = addGallerySkinToLibrary; } catch(e) {}
try { if (typeof addPlayerEmeralds !== "undefined") window.addPlayerEmeralds = addPlayerEmeralds; } catch(e) {}
try { if (typeof adjustBrightness !== "undefined") window.adjustBrightness = adjustBrightness; } catch(e) {}
try { if (typeof advanceIntro !== "undefined") window.advanceIntro = advanceIntro; } catch(e) {}
try { if (typeof appendChatMessage !== "undefined") window.appendChatMessage = appendChatMessage; } catch(e) {}
try { if (typeof applyAccentColor !== "undefined") window.applyAccentColor = applyAccentColor; } catch(e) {}
try { if (typeof applyAccentPreset !== "undefined") window.applyAccentPreset = applyAccentPreset; } catch(e) {}
try { if (typeof applyMinimapShape !== "undefined") window.applyMinimapShape = applyMinimapShape; } catch(e) {}
try { if (typeof applySkinEdit !== "undefined") window.applySkinEdit = applySkinEdit; } catch(e) {}
try { if (typeof autoSaveSkin !== "undefined") window.autoSaveSkin = autoSaveSkin; } catch(e) {}
try { if (typeof buildMinimapCircleBezel !== "undefined") window.buildMinimapCircleBezel = buildMinimapCircleBezel; } catch(e) {}
try { if (typeof buyAndEquipGallerySkin !== "undefined") window.buyAndEquipGallerySkin = buyAndEquipGallerySkin; } catch(e) {}
try { if (typeof cachedMinimapCircleBezelCanvas !== "undefined") window.cachedMinimapCircleBezelCanvas = cachedMinimapCircleBezelCanvas; } catch(e) {}
try { if (typeof canFitItem !== "undefined") window.canFitItem = canFitItem; } catch(e) {}
try { if (typeof centerMapOnPlayer !== "undefined") window.centerMapOnPlayer = centerMapOnPlayer; } catch(e) {}
try { if (typeof changeMapZoom !== "undefined") window.changeMapZoom = changeMapZoom; } catch(e) {}
try { if (typeof chatSeenMessageIds !== "undefined") window.chatSeenMessageIds = chatSeenMessageIds; } catch(e) {}
try { if (typeof checkAfkKick !== "undefined") window.checkAfkKick = checkAfkKick; } catch(e) {}
try { if (typeof checkArmorAchievements !== "undefined") window.checkArmorAchievements = checkArmorAchievements; } catch(e) {}
try { if (typeof checkAutosave !== "undefined") window.checkAutosave = checkAutosave; } catch(e) {}
try { if (typeof checkNearCraftingTable !== "undefined") window.checkNearCraftingTable = checkNearCraftingTable; } catch(e) {}
try { if (typeof checkNearFurnace !== "undefined") window.checkNearFurnace = checkNearFurnace; } catch(e) {}
try { if (typeof findNearbyWorkstation !== "undefined") window.findNearbyWorkstation = findNearbyWorkstation; } catch(e) {}
try { if (typeof clearCraftingSearch !== "undefined") window.clearCraftingSearch = clearCraftingSearch; } catch(e) {}
try { if (typeof clearUnsupportedWorldStorage !== "undefined") window.clearUnsupportedWorldStorage = clearUnsupportedWorldStorage; } catch(e) {}
try { if (typeof closeAccentColorPicker !== "undefined") window.closeAccentColorPicker = closeAccentColorPicker; } catch(e) {}
try { if (typeof closeAchievements !== "undefined") window.closeAchievements = closeAchievements; } catch(e) {}
try { if (typeof closeChat !== "undefined") window.closeChat = closeChat; } catch(e) {}
try { if (typeof closeCredits !== "undefined") window.closeCredits = closeCredits; } catch(e) {}
try { if (typeof closeNewWorldModal !== "undefined") window.closeNewWorldModal = closeNewWorldModal; } catch(e) {}
try { if (typeof closeSettings !== "undefined") window.closeSettings = closeSettings; } catch(e) {}
try { if (typeof closeSkinMaker !== "undefined") window.closeSkinMaker = closeSkinMaker; } catch(e) {}
try { if (typeof closeSkinOwnedModal !== "undefined") window.closeSkinOwnedModal = closeSkinOwnedModal; } catch(e) {}
try { if (typeof closeSkinUploadModal !== "undefined") window.closeSkinUploadModal = closeSkinUploadModal; } catch(e) {}
try { if (typeof closeSkins !== "undefined") window.closeSkins = closeSkins; } catch(e) {}
try { if (typeof closeWhatsNew !== "undefined") window.closeWhatsNew = closeWhatsNew; } catch(e) {}
try { if (typeof closeWorldsMenu !== "undefined") window.closeWorldsMenu = closeWorldsMenu; } catch(e) {}
try { if (typeof compileRemoteSkin !== "undefined") window.compileRemoteSkin = compileRemoteSkin; } catch(e) {}
try { if (typeof compileSkinCanvas !== "undefined") window.compileSkinCanvas = compileSkinCanvas; } catch(e) {}
try { if (typeof compressChunk !== "undefined") window.compressChunk = compressChunk; } catch(e) {}
try { if (typeof compressWorld !== "undefined") window.compressWorld = compressWorld; } catch(e) {}
try { if (typeof confirmCreateWorld !== "undefined") window.confirmCreateWorld = confirmCreateWorld; } catch(e) {}
try { if (typeof confirmSkinUpload !== "undefined") window.confirmSkinUpload = confirmSkinUpload; } catch(e) {}
try { if (typeof consumeItem !== "undefined") window.consumeItem = consumeItem; } catch(e) {}
try { if (typeof craftRecipe !== "undefined") window.craftRecipe = craftRecipe; } catch(e) {}
try { if (typeof craftedItemsCount !== "undefined") window.craftedItemsCount = craftedItemsCount; } catch(e) {}
try { if (typeof craftingCategory !== "undefined") window.craftingCategory = craftingCategory; } catch(e) {}
try { if (typeof craftingSearchQuery !== "undefined") window.craftingSearchQuery = craftingSearchQuery; } catch(e) {}
try { if (typeof createGallerySkinCard !== "undefined") window.createGallerySkinCard = createGallerySkinCard; } catch(e) {}
try { if (typeof createSkinCard !== "undefined") window.createSkinCard = createSkinCard; } catch(e) {}
try { if (typeof currentAccentColor !== "undefined") window.currentAccentColor = currentAccentColor; } catch(e) {}
try { if (typeof currentAccentName !== "undefined") window.currentAccentName = currentAccentName; } catch(e) {}
try { if (typeof currentAchievementsTab !== "undefined") window.currentAchievementsTab = currentAchievementsTab; } catch(e) {}
try { if (typeof currentColor !== "undefined") window.currentColor = currentColor; } catch(e) {}
try { if (typeof currentShopkeeperDialogueIdx !== "undefined") window.currentShopkeeperDialogueIdx = currentShopkeeperDialogueIdx; } catch(e) {}
try { if (typeof currentTool !== "undefined") window.currentTool = currentTool; } catch(e) {}
try { if (typeof currentUploadPrice !== "undefined") window.currentUploadPrice = currentUploadPrice; } catch(e) {}
try { if (typeof currentWorldAchievementsEnabled !== "undefined") window.currentWorldAchievementsEnabled = currentWorldAchievementsEnabled; } catch(e) {}
try { if (typeof cycleFpsCap !== "undefined") window.cycleFpsCap = cycleFpsCap; } catch(e) {}
try { if (typeof cycleShopkeeperDialogue !== "undefined") window.cycleShopkeeperDialogue = cycleShopkeeperDialogue; } catch(e) {}
try { if (typeof cycleWorldDifficulty !== "undefined") window.cycleWorldDifficulty = cycleWorldDifficulty; } catch(e) {}
try { if (typeof cycleAutosaveInterval !== "undefined") window.cycleAutosaveInterval = cycleAutosaveInterval; } catch(e) {}
try { if (typeof autosaveInterval !== "undefined") window.autosaveInterval = autosaveInterval; } catch(e) {}
try { if (typeof AUTOSAVE_INTERVALS !== "undefined") window.AUTOSAVE_INTERVALS = AUTOSAVE_INTERVALS; } catch(e) {}
try { if (typeof damageSelectedTool !== "undefined") window.damageSelectedTool = damageSelectedTool; } catch(e) {}
try { if (typeof decompressChunkInto !== "undefined") window.decompressChunkInto = decompressChunkInto; } catch(e) {}
try { if (typeof decompressWorld !== "undefined") window.decompressWorld = decompressWorld; } catch(e) {}
try { if (typeof deepBlocksMinedCount !== "undefined") window.deepBlocksMinedCount = deepBlocksMinedCount; } catch(e) {}
try { if (typeof deleteSkin !== "undefined") window.deleteSkin = deleteSkin; } catch(e) {}
try { if (typeof deleteWorld !== "undefined") window.deleteWorld = deleteWorld; } catch(e) {}
try { if (typeof dismissKickModal !== "undefined") window.dismissKickModal = dismissKickModal; } catch(e) {}
try { if (typeof drawShopkeeperAvatar !== "undefined") window.drawShopkeeperAvatar = drawShopkeeperAvatar; } catch(e) {}
try { if (typeof eCtx !== "undefined") window.eCtx = eCtx; } catch(e) {}
try { if (typeof editSkin !== "undefined") window.editSkin = editSkin; } catch(e) {}
try { if (typeof editorCanvas !== "undefined") window.editorCanvas = editorCanvas; } catch(e) {}
try { if (typeof ensureToolDurability !== "undefined") window.ensureToolDurability = ensureToolDurability; } catch(e) {}
try { if (typeof exportSkin !== "undefined") window.exportSkin = exportSkin; } catch(e) {}
try { if (typeof exportWorld !== "undefined") window.exportWorld = exportWorld; } catch(e) {}
try { if (typeof fillSkin !== "undefined") window.fillSkin = fillSkin; } catch(e) {}
try { if (typeof filterAchievementsByDiff !== "undefined") window.filterAchievementsByDiff = filterAchievementsByDiff; } catch(e) {}
try { if (typeof finishIntro !== "undefined") window.finishIntro = finishIntro; } catch(e) {}
try { if (typeof floodFillSkin !== "undefined") window.floodFillSkin = floodFillSkin; } catch(e) {}
try { if (typeof formatAchievementDate !== "undefined") window.formatAchievementDate = formatAchievementDate; } catch(e) {}
try { if (typeof formatKeyDisplay !== "undefined") window.formatKeyDisplay = formatKeyDisplay; } catch(e) {}
try { if (typeof generateDefaultSkin !== "undefined") window.generateDefaultSkin = generateDefaultSkin; } catch(e) {}
try { if (typeof getAccentPalette !== "undefined") window.getAccentPalette = getAccentPalette; } catch(e) {}
try { if (typeof getAchievementEmeraldReward !== "undefined") window.getAchievementEmeraldReward = getAchievementEmeraldReward; } catch(e) {}
try { if (typeof getAchievementsStorage !== "undefined") window.getAchievementsStorage = getAchievementsStorage; } catch(e) {}
try { if (typeof getActiveSkinEditorData !== "undefined") window.getActiveSkinEditorData = getActiveSkinEditorData; } catch(e) {}
try { if (typeof getActiveSkinId !== "undefined") window.getActiveSkinId = getActiveSkinId; } catch(e) {}
try { if (typeof getClaimedAchievementRewards !== "undefined") window.getClaimedAchievementRewards = getClaimedAchievementRewards; } catch(e) {}
try { if (typeof getClientUid !== "undefined") window.getClientUid = getClientUid; } catch(e) {}
try { if (typeof getDefaultSkinData !== "undefined") window.getDefaultSkinData = getDefaultSkinData; } catch(e) {}
try { if (typeof getEditorGridPos !== "undefined") window.getEditorGridPos = getEditorGridPos; } catch(e) {}
try { if (typeof getFuelValue !== "undefined") window.getFuelValue = getFuelValue; } catch(e) {}
try { if (typeof getMapBlockName !== "undefined") window.getMapBlockName = getMapBlockName; } catch(e) {}
try { if (typeof getMemoryUsageText !== "undefined") window.getMemoryUsageText = getMemoryUsageText; } catch(e) {}
try { if (typeof getPixelEmeraldSvg !== "undefined") window.getPixelEmeraldSvg = getPixelEmeraldSvg; } catch(e) {}
try { if (typeof getPlayerEmeralds !== "undefined") window.getPlayerEmeralds = getPlayerEmeralds; } catch(e) {}
try { if (typeof getPurchasedSkins !== "undefined") window.getPurchasedSkins = getPurchasedSkins; } catch(e) {}
try { if (typeof getRecipeCategory !== "undefined") window.getRecipeCategory = getRecipeCategory; } catch(e) {}
try { if (typeof getSavedSkins !== "undefined") window.getSavedSkins = getSavedSkins; } catch(e) {}
try { if (typeof getSavedWorlds !== "undefined") window.getSavedWorlds = getSavedWorlds; } catch(e) {}
try { if (typeof getSkinToneFromContext !== "undefined") window.getSkinToneFromContext = getSkinToneFromContext; } catch(e) {}
try { if (typeof getSmeltResult !== "undefined") window.getSmeltResult = getSmeltResult; } catch(e) {}
try { if (typeof getItemMaxStack !== "undefined") window.getItemMaxStack = getItemMaxStack; } catch(e) {}
try { if (typeof giveItem !== "undefined") window.giveItem = giveItem; } catch(e) {}
try { if (typeof goToMySkinsFromOwnedModal !== "undefined") window.goToMySkinsFromOwnedModal = goToMySkinsFromOwnedModal; } catch(e) {}
try { if (typeof handleArmorSlotClick !== "undefined") window.handleArmorSlotClick = handleArmorSlotClick; } catch(e) {}
try { if (typeof handleCraftingSearch !== "undefined") window.handleCraftingSearch = handleCraftingSearch; } catch(e) {}
try { if (typeof handleEditorCanvasAction !== "undefined") window.handleEditorCanvasAction = handleEditorCanvasAction; } catch(e) {}
try { if (typeof handleRebindKey !== "undefined") window.handleRebindKey = handleRebindKey; } catch(e) {}
try { if (typeof handleSlotClick !== "undefined") window.handleSlotClick = handleSlotClick; } catch(e) {}
try { if (typeof hasItem !== "undefined") window.hasItem = hasItem; } catch(e) {}
try { if (typeof hexToRgb !== "undefined") window.hexToRgb = hexToRgb; } catch(e) {}
try { if (typeof hotbarWrapAround !== "undefined") window.hotbarWrapAround = hotbarWrapAround; } catch(e) {}
try { if (typeof importSkin !== "undefined") window.importSkin = importSkin; } catch(e) {}
try { if (typeof importWorld !== "undefined") window.importWorld = importWorld; } catch(e) {}
try { if (typeof initChatEvents !== "undefined") window.initChatEvents = initChatEvents; } catch(e) {}
try { if (typeof initEmeraldSystem !== "undefined") window.initEmeraldSystem = initEmeraldSystem; } catch(e) {}
try { if (typeof initSkinEditor !== "undefined") window.initSkinEditor = initSkinEditor; } catch(e) {}
try { if (typeof initWorldMapEvents !== "undefined") window.initWorldMapEvents = initWorldMapEvents; } catch(e) {}
try { if (typeof invertScrollWheel !== "undefined") window.invertScrollWheel = invertScrollWheel; } catch(e) {}
try { if (typeof isActionActive !== "undefined") window.isActionActive = isActionActive; } catch(e) {}
try { if (typeof isChatOpen !== "undefined") window.isChatOpen = isChatOpen; } catch(e) {}
try { if (typeof isDrawing !== "undefined") window.isDrawing = isDrawing; } catch(e) {}
try { if (typeof isErasing !== "undefined") window.isErasing = isErasing; } catch(e) {}
try { if (typeof isMyGallerySkin !== "undefined") window.isMyGallerySkin = isMyGallerySkin; } catch(e) {}
try { if (typeof isSkinInMySkins !== "undefined") window.isSkinInMySkins = isSkinInMySkins; } catch(e) {}
try { if (typeof isSkinOwned !== "undefined") window.isSkinOwned = isSkinOwned; } catch(e) {}
try { if (typeof isNonStackable !== "undefined") window.isNonStackable = isNonStackable; } catch(e) {}
try { if (typeof isTool !== "undefined") window.isTool = isTool; } catch(e) {}
try { if (typeof isVinyl !== "undefined") window.isVinyl = isVinyl; } catch(e) {}
try { if (typeof lastAutosaveTimestamp !== "undefined") window.lastAutosaveTimestamp = lastAutosaveTimestamp; } catch(e) {}
try { if (typeof lastSplashText !== "undefined") window.lastSplashText = lastSplashText; } catch(e) {}
try { if (typeof lastUiClickSoundTime !== "undefined") window.lastUiClickSoundTime = lastUiClickSoundTime; } catch(e) {}
try { if (typeof loadSavedSettings !== "undefined") window.loadSavedSettings = loadSavedSettings; } catch(e) {}
try { if (typeof loadSkin !== "undefined") window.loadSkin = loadSkin; } catch(e) {}
try { if (typeof loadSkinGallery !== "undefined") window.loadSkinGallery = loadSkinGallery; } catch(e) {}
try { if (typeof loadWorld !== "undefined") window.loadWorld = loadWorld; } catch(e) {}
try { if (typeof loadWorldData !== "undefined") window.loadWorldData = loadWorldData; } catch(e) {}
try { if (typeof minimapShape !== "undefined") window.minimapShape = minimapShape; } catch(e) {}
try { if (typeof monstersKilledCount !== "undefined") window.monstersKilledCount = monstersKilledCount; } catch(e) {}
try { if (typeof moveItemToContainer !== "undefined") window.moveItemToContainer = moveItemToContainer; } catch(e) {}
try { if (typeof openAchievements !== "undefined") window.openAchievements = openAchievements; } catch(e) {}
try { if (typeof openAchievementsFromPause !== "undefined") window.openAchievementsFromPause = openAchievementsFromPause; } catch(e) {}
try { if (typeof openChat !== "undefined") window.openChat = openChat; } catch(e) {}
try { if (typeof openCredits !== "undefined") window.openCredits = openCredits; } catch(e) {}
try { if (typeof openNewWorldModal !== "undefined") window.openNewWorldModal = openNewWorldModal; } catch(e) {}
try { if (typeof openSettings !== "undefined") window.openSettings = openSettings; } catch(e) {}
try { if (typeof openSettingsFromPause !== "undefined") window.openSettingsFromPause = openSettingsFromPause; } catch(e) {}
try { if (typeof openSkinMaker !== "undefined") window.openSkinMaker = openSkinMaker; } catch(e) {}
try { if (typeof openSkinOwnedModal !== "undefined") window.openSkinOwnedModal = openSkinOwnedModal; } catch(e) {}
try { if (typeof openSkinUploadModal !== "undefined") window.openSkinUploadModal = openSkinUploadModal; } catch(e) {}
try { if (typeof openSkins !== "undefined") window.openSkins = openSkins; } catch(e) {}
try { if (typeof openWhatsNew !== "undefined") window.openWhatsNew = openWhatsNew; } catch(e) {}
try { if (typeof openWhatsNewOnce !== "undefined") window.openWhatsNewOnce = openWhatsNewOnce; } catch(e) {}
try { if (typeof openWorldsMenu !== "undefined") window.openWorldsMenu = openWorldsMenu; } catch(e) {}
try { if (typeof openShop !== "undefined") window.openShop = openShop; } catch(e) {}
try { if (typeof openedAchievementsFromPause !== "undefined") window.openedAchievementsFromPause = openedAchievementsFromPause; } catch(e) {}
try { if (typeof pendingUploadSkinData !== "undefined") window.pendingUploadSkinData = pendingUploadSkinData; } catch(e) {}
try { if (typeof pendingUploadSkinId !== "undefined") window.pendingUploadSkinId = pendingUploadSkinId; } catch(e) {}
try { if (typeof performWorldAutosave !== "undefined") window.performWorldAutosave = performWorldAutosave; } catch(e) {}
try { if (typeof persistSkin !== "undefined") window.persistSkin = persistSkin; } catch(e) {}
try { if (typeof playChatChime !== "undefined") window.playChatChime = playChatChime; } catch(e) {}
try { if (typeof playTestSound !== "undefined") window.playTestSound = playTestSound; } catch(e) {}
try { if (typeof populateSlotItemDOM !== "undefined") window.populateSlotItemDOM = populateSlotItemDOM; } catch(e) {}
try { if (typeof previewCanvasEl !== "undefined") window.previewCanvasEl = previewCanvasEl; } catch(e) {}
try { if (typeof publishCurrentSkin !== "undefined") window.publishCurrentSkin = publishCurrentSkin; } catch(e) {}
try { if (typeof quitToMenu !== "undefined") window.quitToMenu = quitToMenu; } catch(e) {}
try { if (typeof rebindingAction !== "undefined") window.rebindingAction = rebindingAction; } catch(e) {}
try { if (typeof rebindingBtnEl !== "undefined") window.rebindingBtnEl = rebindingBtnEl; } catch(e) {}
try { if (typeof recentSkinColors !== "undefined") window.recentSkinColors = recentSkinColors; } catch(e) {}
try { if (typeof recordPurchasedSkin !== "undefined") window.recordPurchasedSkin = recordPurchasedSkin; } catch(e) {}
try { if (typeof redoSkinEdit !== "undefined") window.redoSkinEdit = redoSkinEdit; } catch(e) {}
try { if (typeof renderAchievementsList !== "undefined") window.renderAchievementsList = renderAchievementsList; } catch(e) {}
try { if (typeof updateMusicPlayerHUD !== "undefined") window.updateMusicPlayerHUD = updateMusicPlayerHUD; } catch(e) {}
try { if (typeof ejectActiveJukebox !== "undefined") window.ejectActiveJukebox = ejectActiveJukebox; } catch(e) {}
try { if (typeof initMusicPlayerHUD !== "undefined") window.initMusicPlayerHUD = initMusicPlayerHUD; } catch(e) {}
try { if (typeof jukeboxes !== "undefined") window.jukeboxes = jukeboxes; } catch(e) {}
try { if (typeof renderCraftingRecipes !== "undefined") window.renderCraftingRecipes = renderCraftingRecipes; } catch(e) {}
try { if (typeof renderEditorCanvas !== "undefined") window.renderEditorCanvas = renderEditorCanvas; } catch(e) {}
try { if (typeof renderPaletteMatrix !== "undefined") window.renderPaletteMatrix = renderPaletteMatrix; } catch(e) {}
try { if (typeof renderPatchNoteList !== "undefined") window.renderPatchNoteList = renderPatchNoteList; } catch(e) {}
try { if (typeof renderRecentSkinColors !== "undefined") window.renderRecentSkinColors = renderRecentSkinColors; } catch(e) {}
try { if (typeof renderSkinLibrary !== "undefined") window.renderSkinLibrary = renderSkinLibrary; } catch(e) {}
try { if (typeof renderWhatsNewHistory !== "undefined") window.renderWhatsNewHistory = renderWhatsNewHistory; } catch(e) {}
try { if (typeof isWorldVersion015 !== "undefined") window.isWorldVersion015 = isWorldVersion015; } catch(e) {}
try { if (typeof isWorldVersionCompatible !== "undefined") window.isWorldVersionCompatible = isWorldVersionCompatible; } catch(e) {}
try { if (typeof promptConvertWorld015 !== "undefined") window.promptConvertWorld015 = promptConvertWorld015; } catch(e) {}
try { if (typeof closeConvertWorldModal !== "undefined") window.closeConvertWorldModal = closeConvertWorldModal; } catch(e) {}
try { if (typeof confirmConvertWorld015 !== "undefined") window.confirmConvertWorld015 = confirmConvertWorld015; } catch(e) {}
try { if (typeof exportBackup015Only !== "undefined") window.exportBackup015Only = exportBackup015Only; } catch(e) {}
try { if (typeof exportBackupAndConvert015 !== "undefined") window.exportBackupAndConvert015 = exportBackupAndConvert015; } catch(e) {}
try { if (typeof renderWorldsList !== "undefined") window.renderWorldsList = renderWorldsList; } catch(e) {}
try { if (typeof resetAccentColor !== "undefined") window.resetAccentColor = resetAccentColor; } catch(e) {}
try { if (typeof resetAchievements !== "undefined") window.resetAchievements = resetAchievements; } catch(e) {}
try { if (typeof resetKeybindsToDefault !== "undefined") window.resetKeybindsToDefault = resetKeybindsToDefault; } catch(e) {}
try { if (typeof resetMapView !== "undefined") window.resetMapView = resetMapView; } catch(e) {}
try { if (typeof resetSkinHistory !== "undefined") window.resetSkinHistory = resetSkinHistory; } catch(e) {}
try { if (typeof resetSkinToDefault !== "undefined") window.resetSkinToDefault = resetSkinToDefault; } catch(e) {}
try { if (typeof respawn !== "undefined") window.respawn = respawn; } catch(e) {}
try { if (typeof rgbToHex !== "undefined") window.rgbToHex = rgbToHex; } catch(e) {}
try { if (typeof saveAchievementsStorage !== "undefined") window.saveAchievementsStorage = saveAchievementsStorage; } catch(e) {}
try { if (typeof saveCurrentSettings !== "undefined") window.saveCurrentSettings = saveCurrentSettings; } catch(e) {}
try { if (typeof saveCurrentWorld !== "undefined") window.saveCurrentWorld = saveCurrentWorld; } catch(e) {}
try { if (typeof saveSavedSkins !== "undefined") window.saveSavedSkins = saveSavedSkins; } catch(e) {}
try { if (typeof saveSkin !== "undefined") window.saveSkin = saveSkin; } catch(e) {}
try { if (typeof saveWorldsList !== "undefined") window.saveWorldsList = saveWorldsList; } catch(e) {}
try { if (typeof scrollSensitivity !== "undefined") window.scrollSensitivity = scrollSensitivity; } catch(e) {}
try { if (typeof selectDifficulty !== "undefined") window.selectDifficulty = selectDifficulty; } catch(e) {}
try { if (typeof selectWorldSize !== "undefined") window.selectWorldSize = selectWorldSize; } catch(e) {}
try { if (typeof selectedWorldSizeChoice !== "undefined") window.selectedWorldSizeChoice = selectedWorldSizeChoice; } catch(e) {}
try { if (typeof currentWorldSize !== "undefined") window.currentWorldSize = currentWorldSize; } catch(e) {}
try { if (typeof selectSkin !== "undefined") window.selectSkin = selectSkin; } catch(e) {}
try { if (typeof selectSkinColor !== "undefined") window.selectSkinColor = selectSkinColor; } catch(e) {}
try { if (typeof selectSkinTool !== "undefined") window.selectSkinTool = selectSkinTool; } catch(e) {}
try { if (typeof selectedAchDifficultyFilter !== "undefined") window.selectedAchDifficultyFilter = selectedAchDifficultyFilter; } catch(e) {}
try { if (typeof sendCurrentChatMessage !== "undefined") window.sendCurrentChatMessage = sendCurrentChatMessage; } catch(e) {}
try { if (typeof setCraftingCategory !== "undefined") window.setCraftingCategory = setCraftingCategory; } catch(e) {}
try { if (typeof setCustomAccentColor !== "undefined") window.setCustomAccentColor = setCustomAccentColor; } catch(e) {}
try { if (typeof setPlayerEmeralds !== "undefined") window.setPlayerEmeralds = setPlayerEmeralds; } catch(e) {}
try { if (typeof setRandomSplashText !== "undefined") window.setRandomSplashText = setRandomSplashText; } catch(e) {}
try { if (typeof setSkinToolStatus !== "undefined") window.setSkinToolStatus = setSkinToolStatus; } catch(e) {}
try { if (typeof setSkinUploadPrice !== "undefined") window.setSkinUploadPrice = setSkinUploadPrice; } catch(e) {}
try { if (typeof setupFurnaceSlot !== "undefined") window.setupFurnaceSlot = setupFurnaceSlot; } catch(e) {}
try { if (typeof showAchievementBanner !== "undefined") window.showAchievementBanner = showAchievementBanner; } catch(e) {}
try { if (typeof showAutosaveToast !== "undefined") window.showAutosaveToast = showAutosaveToast; } catch(e) {}
try { if (typeof showBiomeGrading !== "undefined") window.showBiomeGrading = showBiomeGrading; } catch(e) {}
try { if (typeof showEditorGrid !== "undefined") window.showEditorGrid = showEditorGrid; } catch(e) {}
try { if (typeof showEditorGuides !== "undefined") window.showEditorGuides = showEditorGuides; } catch(e) {}
try { if (typeof showHeatShimmer !== "undefined") window.showHeatShimmer = showHeatShimmer; } catch(e) {}
try { if (typeof showItemPopups !== "undefined") window.showItemPopups = showItemPopups; } catch(e) {}
try { if (typeof showKickModal !== "undefined") window.showKickModal = showKickModal; } catch(e) {}
try { if (typeof showMainMenu !== "undefined") window.showMainMenu = showMainMenu; } catch(e) {}
try { if (typeof showScreenShake !== "undefined") window.showScreenShake = showScreenShake; } catch(e) {}
try { if (typeof showToast !== "undefined") window.showToast = showToast; } catch(e) {}
try { if (typeof showVignette !== "undefined") window.showVignette = showVignette; } catch(e) {}
try { if (typeof skinAutoSaveTimer !== "undefined") window.skinAutoSaveTimer = skinAutoSaveTimer; } catch(e) {}
try { if (typeof skinEditor32Palette !== "undefined") window.skinEditor32Palette = skinEditor32Palette; } catch(e) {}
try { if (typeof skinEditorZoom !== "undefined") window.skinEditorZoom = skinEditorZoom; } catch(e) {}
try { if (typeof skinRedoStack !== "undefined") window.skinRedoStack = skinRedoStack; } catch(e) {}
try { if (typeof skinUndoStack !== "undefined") window.skinUndoStack = skinUndoStack; } catch(e) {}
try { if (typeof startIntro !== "undefined") window.startIntro = startIntro; } catch(e) {}
try { if (typeof startRebinding !== "undefined") window.startRebinding = startRebinding; } catch(e) {}
try { if (typeof startSkinAutoSave !== "undefined") window.startSkinAutoSave = startSkinAutoSave; } catch(e) {}
try { if (typeof switchAchievementTab !== "undefined") window.switchAchievementTab = switchAchievementTab; } catch(e) {}
try { if (typeof switchSettingsTab !== "undefined") window.switchSettingsTab = switchSettingsTab; } catch(e) {}
try { if (typeof switchSkinLibraryTab !== "undefined") window.switchSkinLibraryTab = switchSkinLibraryTab; } catch(e) {}
try { if (typeof toggleAccentColorPicker !== "undefined") window.toggleAccentColorPicker = toggleAccentColorPicker; } catch(e) {}
try { if (typeof toggleAutoJump !== "undefined") window.toggleAutoJump = toggleAutoJump; } catch(e) {}
try { if (typeof toggleBackgroundBuildMode !== "undefined") window.toggleBackgroundBuildMode = toggleBackgroundBuildMode; } catch(e) {}
try { if (typeof toggleClouds !== "undefined") window.toggleClouds = toggleClouds; } catch(e) {}
try { if (typeof toggleDebug !== "undefined") window.toggleDebug = toggleDebug; } catch(e) {}
try { if (typeof toggleFootsteps !== "undefined") window.toggleFootsteps = toggleFootsteps; } catch(e) {}
try { if (typeof toggleGrading !== "undefined") window.toggleGrading = toggleGrading; } catch(e) {}
try { if (typeof toggleGraphics !== "undefined") window.toggleGraphics = toggleGraphics; } catch(e) {}
try { if (typeof toggleHotbarWrap !== "undefined") window.toggleHotbarWrap = toggleHotbarWrap; } catch(e) {}
try { if (typeof toggleIntro !== "undefined") window.toggleIntro = toggleIntro; } catch(e) {}
try { if (typeof toggleInventory !== "undefined") window.toggleInventory = toggleInventory; } catch(e) {}
try { if (typeof toggleInvertWheel !== "undefined") window.toggleInvertWheel = toggleInvertWheel; } catch(e) {}
try { if (typeof toggleItemPopups !== "undefined") window.toggleItemPopups = toggleItemPopups; } catch(e) {}
try { if (typeof toggleCornerTutorial !== "undefined") window.toggleCornerTutorial = toggleCornerTutorial; } catch(e) {}
try { if (typeof applyControlHintsVisibility !== "undefined") window.applyControlHintsVisibility = applyControlHintsVisibility; } catch(e) {}
try { if (typeof updateTutorialKeycaps !== "undefined") window.updateTutorialKeycaps = updateTutorialKeycaps; } catch(e) {}
try { if (typeof swapHotbarWithOffhand !== "undefined") window.swapHotbarWithOffhand = swapHotbarWithOffhand; } catch(e) {}
try { if (typeof showClockTimeToast !== "undefined") window.showClockTimeToast = showClockTimeToast; } catch(e) {}
try { if (typeof showControlHints !== "undefined") window.showControlHints = showControlHints; } catch(e) {}
try { if (typeof toggleMinimapShape !== "undefined") window.toggleMinimapShape = toggleMinimapShape; } catch(e) {}
try { if (typeof toggleMuteAudio !== "undefined") window.toggleMuteAudio = toggleMuteAudio; } catch(e) {}
try { if (typeof toggleNewWorldOption !== "undefined") window.toggleNewWorldOption = toggleNewWorldOption; } catch(e) {}
try { if (typeof toggleScreenShake !== "undefined") window.toggleScreenShake = toggleScreenShake; } catch(e) {}
try { if (typeof toggleShimmer !== "undefined") window.toggleShimmer = toggleShimmer; } catch(e) {}
try { if (typeof toggleSkinEditorGrid !== "undefined") window.toggleSkinEditorGrid = toggleSkinEditorGrid; } catch(e) {}
try { if (typeof toggleSkinEditorGuides !== "undefined") window.toggleSkinEditorGuides = toggleSkinEditorGuides; } catch(e) {}
try { if (typeof toggleVignette !== "undefined") window.toggleVignette = toggleVignette; } catch(e) {}
try { if (typeof toggleWhatsNewStartup !== "undefined") window.toggleWhatsNewStartup = toggleWhatsNewStartup; } catch(e) {}
try { if (typeof toggleWorldMap !== "undefined") window.toggleWorldMap = toggleWorldMap; } catch(e) {}
try { if (typeof triggerHotbarItemPopup !== "undefined") window.triggerHotbarItemPopup = triggerHotbarItemPopup; } catch(e) {}
try { if (typeof undoSkinEdit !== "undefined") window.undoSkinEdit = undoSkinEdit; } catch(e) {}
try { if (typeof unlockAchievement !== "undefined") window.unlockAchievement = unlockAchievement; } catch(e) {}
try { if (typeof unlockAudioContextOnGesture !== "undefined") window.unlockAudioContextOnGesture = unlockAudioContextOnGesture; } catch(e) {}
try { if (typeof updateArmorUI !== "undefined") window.updateArmorUI = updateArmorUI; } catch(e) {}
try { if (typeof updateEmeraldsUI !== "undefined") window.updateEmeraldsUI = updateEmeraldsUI; } catch(e) {}
try { if (typeof updateFurnaceVisual !== "undefined") window.updateFurnaceVisual = updateFurnaceVisual; } catch(e) {}
try { if (typeof updateGraphicsButton !== "undefined") window.updateGraphicsButton = updateGraphicsButton; } catch(e) {}
try { if (typeof updateHealthUI !== "undefined") window.updateHealthUI = updateHealthUI; } catch(e) {}
try { if (typeof updateHudArmorBar !== "undefined") window.updateHudArmorBar = updateHudArmorBar; } catch(e) {}
try { if (typeof updateHungerUI !== "undefined") window.updateHungerUI = updateHungerUI; } catch(e) {}
try { if (typeof updateKeybindButtonsUI !== "undefined") window.updateKeybindButtonsUI = updateKeybindButtonsUI; } catch(e) {}
try { if (typeof updateMapCoordinateReadout !== "undefined") window.updateMapCoordinateReadout = updateMapCoordinateReadout; } catch(e) {}
try { if (typeof updateMapWorldBadge !== "undefined") window.updateMapWorldBadge = updateMapWorldBadge; } catch(e) {}
try { if (typeof updateMapZoomBadge !== "undefined") window.updateMapZoomBadge = updateMapZoomBadge; } catch(e) {}
try { if (typeof updateMasterVolume !== "undefined") window.updateMasterVolume = updateMasterVolume; } catch(e) {}
try { if (typeof updateMpAchievementWarning !== "undefined") window.updateMpAchievementWarning = updateMpAchievementWarning; } catch(e) {}
try { if (typeof updateNewWorldAchievementWarning !== "undefined") window.updateNewWorldAchievementWarning = updateNewWorldAchievementWarning; } catch(e) {}
try { if (typeof updateOxygenUI !== "undefined") window.updateOxygenUI = updateOxygenUI; } catch(e) {}
try { if (typeof updateScrollSens !== "undefined") window.updateScrollSens = updateScrollSens; } catch(e) {}
try { if (typeof updateSettingsDifficultyUI !== "undefined") window.updateSettingsDifficultyUI = updateSettingsDifficultyUI; } catch(e) {}
try { if (typeof updateSettingsUI !== "undefined") window.updateSettingsUI = updateSettingsUI; } catch(e) {}
try { if (typeof filterSettingsSearch !== "undefined") window.filterSettingsSearch = filterSettingsSearch; } catch(e) {}
try { if (typeof clearSettingsSearch !== "undefined") window.clearSettingsSearch = clearSettingsSearch; } catch(e) {}
try { if (typeof togglePerformanceMode !== "undefined") window.togglePerformanceMode = togglePerformanceMode; } catch(e) {}
try { if (typeof toggleDynamicWeather !== "undefined") window.toggleDynamicWeather = toggleDynamicWeather; } catch(e) {}
try { if (typeof toggleVeinMiner !== "undefined") window.toggleVeinMiner = toggleVeinMiner; } catch(e) {}
try { if (typeof quickResumeLastWorld !== "undefined") window.quickResumeLastWorld = quickResumeLastWorld; } catch(e) {}
try { if (typeof updateMainMenuQuickResume !== "undefined") window.updateMainMenuQuickResume = updateMainMenuQuickResume; } catch(e) {}
try { if (typeof updatePauseMenuSummary !== "undefined") window.updatePauseMenuSummary = updatePauseMenuSummary; } catch(e) {}
try { if (typeof selectMpModeRule !== "undefined") window.selectMpModeRule = selectMpModeRule; } catch(e) {}
try { if (typeof selectTerrainPreset !== "undefined") window.selectTerrainPreset = selectTerrainPreset; } catch(e) {}
try { if (typeof selectCaveDensity !== "undefined") window.selectCaveDensity = selectCaveDensity; } catch(e) {}
try { if (typeof selectWeatherPreset !== "undefined") window.selectWeatherPreset = selectWeatherPreset; } catch(e) {}
try { if (typeof claimAchievementReward !== "undefined") window.claimAchievementReward = claimAchievementReward; } catch(e) {}
try { if (typeof claimAllAchievementRewards !== "undefined") window.claimAllAchievementRewards = claimAllAchievementRewards; } catch(e) {}
try { if (typeof updateSfxVolume !== "undefined") window.updateSfxVolume = updateSfxVolume; } catch(e) {}
try { if (typeof updateSkinEditorTitle !== "undefined") window.updateSkinEditorTitle = updateSkinEditorTitle; } catch(e) {}
try { if (typeof updateSkinEditorZoom !== "undefined") window.updateSkinEditorZoom = updateSkinEditorZoom; } catch(e) {}
try { if (typeof updateSkinHistoryButtons !== "undefined") window.updateSkinHistoryButtons = updateSkinHistoryButtons; } catch(e) {}
try { if (typeof updateSkinNameCharCount !== "undefined") window.updateSkinNameCharCount = updateSkinNameCharCount; } catch(e) {}
try { if (typeof updateSkinUploadPriceDisplay !== "undefined") window.updateSkinUploadPriceDisplay = updateSkinUploadPriceDisplay; } catch(e) {}
try { if (typeof updateTutorialUI !== "undefined") window.updateTutorialUI = updateTutorialUI; } catch(e) {}
try { if (typeof updateUI !== "undefined") window.updateUI = updateUI; } catch(e) {}
try { if (typeof updateUiVolume !== "undefined") window.updateUiVolume = updateUiVolume; } catch(e) {}
try { if (typeof updateVersionLabels !== "undefined") window.updateVersionLabels = updateVersionLabels; } catch(e) {}
try { if (typeof updateWhatsNewStartupToggle !== "undefined") window.updateWhatsNewStartupToggle = updateWhatsNewStartupToggle; } catch(e) {}
try { if (typeof whatsNewModalBackdrop !== "undefined") window.whatsNewModalBackdrop = whatsNewModalBackdrop; } catch(e) {}
try { if (typeof zoomInSkinEditor !== "undefined") window.zoomInSkinEditor = zoomInSkinEditor; } catch(e) {}
try { if (typeof zoomOutSkinEditor !== "undefined") window.zoomOutSkinEditor = zoomOutSkinEditor; } catch(e) {}
try { if (typeof zoomResetSkinEditor !== "undefined") window.zoomResetSkinEditor = zoomResetSkinEditor; } catch(e) {}
try { if (typeof masterVolume !== "undefined") window.masterVolume = masterVolume; } catch(e) {}
try { if (typeof sfxVolume !== "undefined") window.sfxVolume = sfxVolume; } catch(e) {}
try { if (typeof uiVolume !== "undefined") window.uiVolume = uiVolume; } catch(e) {}
try { if (typeof isAudioMuted !== "undefined") window.isAudioMuted = isAudioMuted; } catch(e) {}
try { if (typeof footstepsEnabled !== "undefined") window.footstepsEnabled = footstepsEnabled; } catch(e) {}
try { if (typeof openTutorialModal !== "undefined") window.openTutorialModal = openTutorialModal; } catch(e) {}
try { if (typeof closeTutorialModal !== "undefined") window.closeTutorialModal = closeTutorialModal; } catch(e) {}
try { if (typeof nextTutorialStep !== "undefined") window.nextTutorialStep = nextTutorialStep; } catch(e) {}
try { if (typeof prevTutorialStep !== "undefined") window.prevTutorialStep = prevTutorialStep; } catch(e) {}
try { if (typeof goToTutorialStep !== "undefined") window.goToTutorialStep = goToTutorialStep; } catch(e) {}
try { if (typeof renderTutorialStep !== "undefined") window.renderTutorialStep = renderTutorialStep; } catch(e) {}
try { if (typeof drawTutorialWorldScene !== "undefined") window.drawTutorialWorldScene = drawTutorialWorldScene; } catch(e) {}
try { if (typeof drawTutorialCraftingScene !== "undefined") window.drawTutorialCraftingScene = drawTutorialCraftingScene; } catch(e) {}
try { if (typeof drawTutorialFarmingScene !== "undefined") window.drawTutorialFarmingScene = drawTutorialFarmingScene; } catch(e) {}
try { if (typeof drawTutorialMobsScene !== "undefined") window.drawTutorialMobsScene = drawTutorialMobsScene; } catch(e) {}
try { if (typeof drawTutorialArmorScene !== "undefined") window.drawTutorialArmorScene = drawTutorialArmorScene; } catch(e) {}
try { if (typeof drawTutorialKaelScene !== "undefined") window.drawTutorialKaelScene = drawTutorialKaelScene; } catch(e) {}
try { if (typeof drawTutorialTectonicScene !== "undefined") window.drawTutorialTectonicScene = drawTutorialTectonicScene; } catch(e) {}
try { if (typeof drawTutorialMultiplayerScene !== "undefined") window.drawTutorialMultiplayerScene = drawTutorialMultiplayerScene; } catch(e) {}
try { if (typeof getTutorialTextureSrc !== "undefined") window.getTutorialTextureSrc = getTutorialTextureSrc; } catch(e) {}
try { if (typeof renderItemFrameHtml !== "undefined") window.renderItemFrameHtml = renderItemFrameHtml; } catch(e) {}
try { if (typeof isTutorialOnboardingMode !== "undefined") window.isTutorialOnboardingMode = isTutorialOnboardingMode; } catch(e) {}
try { if (typeof tutorialOnboardingCallback !== "undefined") window.tutorialOnboardingCallback = tutorialOnboardingCallback; } catch(e) {}
try { if (typeof currentUserProfile !== "undefined") window.currentUserProfile = currentUserProfile; } catch(e) {}
try { if (typeof currentAuthTab !== "undefined") window.currentAuthTab = currentAuthTab; } catch(e) {}
try { if (typeof loadUserProfile !== "undefined") window.loadUserProfile = loadUserProfile; } catch(e) {}
try { if (typeof checkProfileOnStartup !== "undefined") window.checkProfileOnStartup = checkProfileOnStartup; } catch(e) {}
try { if (typeof updateMainMenuProfileBadge !== "undefined") window.updateMainMenuProfileBadge = updateMainMenuProfileBadge; } catch(e) {}
try { if (typeof openAuthProfileModal !== "undefined") window.openAuthProfileModal = openAuthProfileModal; } catch(e) {}
try { if (typeof closeAuthProfileModal !== "undefined") window.closeAuthProfileModal = closeAuthProfileModal; } catch(e) {}
try { if (typeof switchAuthTab !== "undefined") window.switchAuthTab = switchAuthTab; } catch(e) {}
try { if (typeof updateAuthAvatarPreview !== "undefined") window.updateAuthAvatarPreview = updateAuthAvatarPreview; } catch(e) {}
try { if (typeof toggleAuthPasswordVisibility !== "undefined") window.toggleAuthPasswordVisibility = toggleAuthPasswordVisibility; } catch(e) {}
try { if (typeof handleAuthSubmit !== "undefined") window.handleAuthSubmit = handleAuthSubmit; } catch(e) {}
try { if (typeof handleAuthSkipToGuest !== "undefined") window.handleAuthSkipToGuest = handleAuthSkipToGuest; } catch(e) {}
try { if (typeof handleAuthRecommend !== "undefined") window.handleAuthRecommend = handleAuthRecommend; } catch(e) {}
try { if (typeof openProfileDetailsModal !== "undefined") window.openProfileDetailsModal = openProfileDetailsModal; } catch(e) {}
try { if (typeof closeProfileDetailsModal !== "undefined") window.closeProfileDetailsModal = closeProfileDetailsModal; } catch(e) {}
try { if (typeof handleProfileSignOut !== "undefined") window.handleProfileSignOut = handleProfileSignOut; } catch(e) {}
try { if (typeof handleProfileAuthAction !== "undefined") window.handleProfileAuthAction = handleProfileAuthAction; } catch(e) {}
try { if (typeof promptGuestOnAuthClose !== "undefined") window.promptGuestOnAuthClose = promptGuestOnAuthClose; } catch(e) {}
try { if (typeof confirmContinueAsGuest !== "undefined") window.confirmContinueAsGuest = confirmContinueAsGuest; } catch(e) {}
try { if (typeof cancelGuestPrompt !== "undefined") window.cancelGuestPrompt = cancelGuestPrompt; } catch(e) {}
try { if (typeof handleUnderConstruction !== "undefined") window.handleUnderConstruction = handleUnderConstruction; } catch(e) {}
try { if (typeof measureRealConnectionPing !== "undefined") window.measureRealConnectionPing = measureRealConnectionPing; } catch(e) {}
try { if (typeof updateConnectionTelemetryUI !== "undefined") window.updateConnectionTelemetryUI = updateConnectionTelemetryUI; } catch(e) {}
try { if (typeof pinRecipe !== "undefined") window.pinRecipe = pinRecipe; } catch(e) {}
try { if (typeof unpinRecipe !== "undefined") window.unpinRecipe = unpinRecipe; } catch(e) {}
try { if (typeof renderPinnedRecipeHUD !== "undefined") window.renderPinnedRecipeHUD = renderPinnedRecipeHUD; } catch(e) {}
try { if (typeof loadPinnedRecipe !== "undefined") window.loadPinnedRecipe = loadPinnedRecipe; } catch(e) {}
try { if (typeof getPinnedRecipeIndex !== "undefined") window.getPinnedRecipeIndex = getPinnedRecipeIndex; } catch(e) {}
try { if (typeof handlePinnedRecipeClick !== "undefined") window.handlePinnedRecipeClick = handlePinnedRecipeClick; } catch(e) {}
try { if (typeof switchControlsSubTab !== "undefined") window.switchControlsSubTab = switchControlsSubTab; } catch(e) {}
try { if (typeof updateGamepadUI !== "undefined") window.updateGamepadUI = updateGamepadUI; } catch(e) {}
try { if (typeof updateGamepadDeviceCard !== "undefined") window.updateGamepadDeviceCard = updateGamepadDeviceCard; } catch(e) {}
try { if (typeof startGamepadRebindingUI !== "undefined") window.startGamepadRebindingUI = startGamepadRebindingUI; } catch(e) {}
try { if (typeof resetGamepadBindingsToDefault !== "undefined") window.resetGamepadBindingsToDefault = resetGamepadBindingsToDefault; } catch(e) {}
try { if (typeof updateGamepadDeadzoneUI !== "undefined") window.updateGamepadDeadzoneUI = updateGamepadDeadzoneUI; } catch(e) {}
try { if (typeof updateGamepadAimSensUI !== "undefined") window.updateGamepadAimSensUI = updateGamepadAimSensUI; } catch(e) {}
try { if (typeof toggleGamepadInvertYUI !== "undefined") window.toggleGamepadInvertYUI = toggleGamepadInvertYUI; } catch(e) {}
try { if (typeof toggleGamepadAutoAimUI !== "undefined") window.toggleGamepadAutoAimUI = toggleGamepadAutoAimUI; } catch(e) {}
try { if (typeof toggleGamepadVibrationUI !== "undefined") window.toggleGamepadVibrationUI = toggleGamepadVibrationUI; } catch(e) {}
try { if (typeof testGamepadRumbleUI !== "undefined") window.testGamepadRumbleUI = testGamepadRumbleUI; } catch(e) {}
try { if (typeof startGamepadUiMonitor !== "undefined") window.startGamepadUiMonitor = startGamepadUiMonitor; } catch(e) {}
try { if (typeof stopGamepadUiMonitor !== "undefined") window.stopGamepadUiMonitor = stopGamepadUiMonitor; } catch(e) {}
try { if (typeof switchProfileTab !== "undefined") window.switchProfileTab = switchProfileTab; } catch(e) {}
try { if (typeof renderFriendsList !== "undefined") window.renderFriendsList = renderFriendsList; } catch(e) {}
try { if (typeof handleAddFriendSubmit !== "undefined") window.handleAddFriendSubmit = handleAddFriendSubmit; } catch(e) {}
try { if (typeof handleRemoveFriend !== "undefined") window.handleRemoveFriend = handleRemoveFriend; } catch(e) {}
try { if (typeof handleAcceptFriendRequest !== "undefined") window.handleAcceptFriendRequest = handleAcceptFriendRequest; } catch(e) {}
try { if (typeof handleDeclineFriendRequest !== "undefined") window.handleDeclineFriendRequest = handleDeclineFriendRequest; } catch(e) {}
try { if (typeof copyPlayerTag !== "undefined") window.copyPlayerTag = copyPlayerTag; } catch(e) {}
try { if (typeof setCurrentUserProfile !== "undefined") window.setCurrentUserProfile = setCurrentUserProfile; } catch(e) {}
try { if (typeof getPixelWarningSvg !== "undefined") window.getPixelWarningSvg = getPixelWarningSvg; } catch(e) {}
try { if (typeof cropGrowthQueue !== "undefined") window.cropGrowthQueue = cropGrowthQueue; } catch(e) {}

    // Universal Click Handler for Author & Game GitHub links
    export const AUTHOR_GITHUB_URL = 'https://github.com/raresh06';
    export const GAME_GITHUB_URL = 'https://github.com/raresh06/webcraft2d-game';

    if (typeof document !== 'undefined') {
        document.addEventListener('click', (e) => {
            const target = e.target;
            if (!target) return;

            // Do not intercept clicks on intro screen text
            if (typeof target.closest === 'function' && target.closest('#intro-black-text')) {
                return;
            }

            // 1. Author link click
            const authorEl = typeof target.closest === 'function' && target.closest('.author-github-link, [data-author-link="true"]');
            if (authorEl) {
                if (authorEl.tagName !== 'A' || !authorEl.getAttribute('href')) {
                    if (e.preventDefault) e.preventDefault();
                    if (e.stopPropagation) e.stopPropagation();
                    window.open(AUTHOR_GITHUB_URL, '_blank', 'noopener,noreferrer');
                }
                return;
            }

            // 2. Game repository link click
            const gameEl = typeof target.closest === 'function' && target.closest('.game-github-link, .credits-game-title, .mc-title-link, [data-game-link="true"]');
            if (gameEl) {
                if (gameEl.tagName !== 'A' || !gameEl.getAttribute('href')) {
                    if (e.preventDefault) e.preventDefault();
                    if (e.stopPropagation) e.stopPropagation();
                    window.open(GAME_GITHUB_URL, '_blank', 'noopener,noreferrer');
                }
                return;
            }

            // 3. Fallback: Main menu title click
            if (target.classList && target.classList.contains('mc-title') && typeof target.closest === 'function' && target.closest('#main-menu')) {
                if (e.preventDefault) e.preventDefault();
                if (e.stopPropagation) e.stopPropagation();
                window.open(GAME_GITHUB_URL, '_blank', 'noopener,noreferrer');
                return;
            }

            // 4. Fallback: Match author's name or Webcraft directly clicked in text (excluding inputs)
            if (typeof target.matches === 'function' && target.matches('span, p, div, b, strong, em, h1, h2, h3, h4, h5, h6') && !target.closest('input, textarea, select, button')) {
                const text = (target.textContent || '').trim();
                if (/^[-–—\s]*Gheorghes\s+Rares[-–—\s]*$/i.test(text) || text.toLowerCase() === 'raresh06') {
                    if (e.preventDefault) e.preventDefault();
                    if (e.stopPropagation) e.stopPropagation();
                    window.open(AUTHOR_GITHUB_URL, '_blank', 'noopener,noreferrer');
                    return;
                }
                if (/^Webcraft(2D)?(\s+Beta)?$/i.test(text)) {
                    if (e.preventDefault) e.preventDefault();
                    if (e.stopPropagation) e.stopPropagation();
                    window.open(GAME_GITHUB_URL, '_blank', 'noopener,noreferrer');
                    return;
                }
            }
        }, true);
    }

// Atlas Outpost, Tectonic Forge & Currency Hub Window Exports
try { if (typeof getPixelEmeraldSvg !== "undefined") window.getPixelEmeraldSvg = getPixelEmeraldSvg; } catch(e) {}
try { if (typeof getPixelTectoniteGemSvg !== "undefined") window.getPixelTectoniteGemSvg = getPixelTectoniteGemSvg; } catch(e) {}
try { if (typeof getMiniPixelTectoniteHtml !== "undefined") window.getMiniPixelTectoniteHtml = getMiniPixelTectoniteHtml; } catch(e) {}
try { if (typeof syncCurrencyTextureImages !== "undefined") window.syncCurrencyTextureImages = syncCurrencyTextureImages; } catch(e) {}
try { if (typeof getPlayerTectoniteGems !== "undefined") window.getPlayerTectoniteGems = getPlayerTectoniteGems; } catch(e) {}
try { if (typeof setPlayerTectoniteGems !== "undefined") window.setPlayerTectoniteGems = setPlayerTectoniteGems; } catch(e) {}
try { if (typeof addPlayerTectoniteGems !== "undefined") window.addPlayerTectoniteGems = addPlayerTectoniteGems; } catch(e) {}
try { if (typeof getDailyMinedEmeralds !== "undefined") window.getDailyMinedEmeralds = getDailyMinedEmeralds; } catch(e) {}
try { if (typeof recordDailyMinedEmerald !== "undefined") window.recordDailyMinedEmerald = recordDailyMinedEmerald; } catch(e) {}
try { if (typeof renderMiningTrackerUI !== "undefined") window.renderMiningTrackerUI = renderMiningTrackerUI; } catch(e) {}
try { if (typeof DAILY_QUEST_POOL !== "undefined") window.DAILY_QUEST_POOL = DAILY_QUEST_POOL; } catch(e) {}
try { if (typeof getDailyQuestsState !== "undefined") window.getDailyQuestsState = getDailyQuestsState; } catch(e) {}
try { if (typeof saveDailyQuestsState !== "undefined") window.saveDailyQuestsState = saveDailyQuestsState; } catch(e) {}
try { if (typeof trackDailyQuestProgress !== "undefined") window.trackDailyQuestProgress = trackDailyQuestProgress; } catch(e) {}
try { if (typeof claimDailyQuestReward !== "undefined") window.claimDailyQuestReward = claimDailyQuestReward; } catch(e) {}
try { if (typeof renderDailyQuestsUI !== "undefined") window.renderDailyQuestsUI = renderDailyQuestsUI; } catch(e) {}
try { if (typeof performMineralRefine !== "undefined") window.performMineralRefine = performMineralRefine; } catch(e) {}
try { if (typeof openCurrencyHubModal !== "undefined") window.openCurrencyHubModal = openCurrencyHubModal; } catch(e) {}
try { if (typeof closeCurrencyHubModal !== "undefined") window.closeCurrencyHubModal = closeCurrencyHubModal; } catch(e) {}
try { if (typeof switchVaultTab !== "undefined") window.switchVaultTab = switchVaultTab; } catch(e) {}
try { if (typeof openAchievementsFromVault !== "undefined") window.openAchievementsFromVault = openAchievementsFromVault; } catch(e) {}
try { if (typeof KAEL_DIALOGUES !== "undefined") window.KAEL_DIALOGUES = KAEL_DIALOGUES; } catch(e) {}
try { if (typeof drawKaelPortrait !== "undefined") window.drawKaelPortrait = drawKaelPortrait; } catch(e) {}
try { if (typeof hasPlayerTalkedToKael !== "undefined") window.hasPlayerTalkedToKael = hasPlayerTalkedToKael; } catch(e) {}
try { if (typeof setPlayerTalkedToKael !== "undefined") window.setPlayerTalkedToKael = setPlayerTalkedToKael; } catch(e) {}
try { if (typeof openAtlasDialogue !== "undefined") window.openAtlasDialogue = openAtlasDialogue; } catch(e) {}
try { if (typeof closeAtlasDialogue !== "undefined") window.closeAtlasDialogue = closeAtlasDialogue; } catch(e) {}
try { if (typeof renderKaelNode !== "undefined") window.renderKaelNode = renderKaelNode; } catch(e) {}
try { if (typeof handleAtlasDialogueChoice !== "undefined") window.handleAtlasDialogueChoice = handleAtlasDialogueChoice; } catch(e) {}
try { if (typeof openAtlasMarket !== "undefined") window.openAtlasMarket = openAtlasMarket; } catch(e) {}
try { if (typeof closeAtlasMarket !== "undefined") window.closeAtlasMarket = closeAtlasMarket; } catch(e) {}
try { if (typeof renderAtlasMarketWares !== "undefined") window.renderAtlasMarketWares = renderAtlasMarketWares; } catch(e) {}
try { if (typeof switchAtlasCategory !== "undefined") window.switchAtlasCategory = switchAtlasCategory; } catch(e) {}
try { if (typeof currentAtlasCategory !== "undefined") window.currentAtlasCategory = currentAtlasCategory; } catch(e) {}
try { if (typeof DIAMOND_TO_TECTONIC_MAP !== "undefined") window.DIAMOND_TO_TECTONIC_MAP = DIAMOND_TO_TECTONIC_MAP; } catch(e) {}
try { if (typeof openTectonicForge !== "undefined") window.openTectonicForge = openTectonicForge; } catch(e) {}
try { if (typeof closeTectonicForge !== "undefined") window.closeTectonicForge = closeTectonicForge; } catch(e) {}
try { if (typeof renderTectonicForgeUI !== "undefined") window.renderTectonicForgeUI = renderTectonicForgeUI; } catch(e) {}
try { if (typeof pumpTectonicPressure !== "undefined") window.pumpTectonicPressure = pumpTectonicPressure; } catch(e) {}
try { if (typeof selectForgeBlueprint !== "undefined") window.selectForgeBlueprint = selectForgeBlueprint; } catch(e) {}
try { if (typeof handleForgeEligibleClick !== "undefined") window.handleForgeEligibleClick = handleForgeEligibleClick; } catch(e) {}
try { if (typeof handleEligibleItemClick !== "undefined") window.handleEligibleItemClick = handleEligibleItemClick; } catch(e) {}
try { if (typeof handleForgeSlotClick !== "undefined") window.handleForgeSlotClick = handleForgeSlotClick; } catch(e) {}
try { if (typeof enqueueTectonicForgeCraft !== "undefined") window.enqueueTectonicForgeCraft = enqueueTectonicForgeCraft; } catch(e) {}
try { if (typeof cancelForgeQueueJob !== "undefined") window.cancelForgeQueueJob = cancelForgeQueueJob; } catch(e) {}
try { if (typeof getQuestCategorySvg !== "undefined") window.getQuestCategorySvg = getQuestCategorySvg; } catch(e) {}
try { if (typeof renderTectoniteExchangeUI !== "undefined") window.renderTectoniteExchangeUI = renderTectoniteExchangeUI; } catch(e) {}
try { if (typeof renderTectonicRefineryUI !== "undefined") window.renderTectonicRefineryUI = renderTectonicRefineryUI; } catch(e) {}
try { if (typeof renderTectoniteRefineryUI !== "undefined" && typeof window.renderTectoniteRefineryUI !== "function" && !(window.ShopUI && window.ShopUI.renderTectoniteRefineryUI)) window.renderTectoniteRefineryUI = renderTectoniteRefineryUI; } catch(e) {}
try { if (typeof updateVaultResetCountdown !== "undefined") window.updateVaultResetCountdown = updateVaultResetCountdown; } catch(e) {}
try { if (typeof getPixelPadlockSvg !== "undefined") window.getPixelPadlockSvg = getPixelPadlockSvg; } catch(e) {}
try { if (typeof getTier1TectoniteIllustration !== "undefined") window.getTier1TectoniteIllustration = getTier1TectoniteIllustration; } catch(e) {}
try { if (typeof getTier2TectoniteIllustration !== "undefined") window.getTier2TectoniteIllustration = getTier2TectoniteIllustration; } catch(e) {}
try { if (typeof getTier3TectoniteIllustration !== "undefined") window.getTier3TectoniteIllustration = getTier3TectoniteIllustration; } catch(e) {}
try { if (typeof openSignEditor !== "undefined") window.openSignEditor = openSignEditor; } catch(e) {}
try { if (typeof closeSignEditor !== "undefined") window.closeSignEditor = closeSignEditor; } catch(e) {}
try { if (typeof isSignEditorOpen !== "undefined") window.isSignEditorOpen = isSignEditorOpen; } catch(e) {}
try { if (typeof updateSignInlinePosition !== "undefined") window.updateSignInlinePosition = updateSignInlinePosition; } catch(e) {}
try { if (typeof getActiveSignCoord !== "undefined") window.getActiveSignCoord = getActiveSignCoord; } catch(e) {}
try { if (typeof getSignOpenedAt !== "undefined") window.getSignOpenedAt = getSignOpenedAt; } catch(e) {}
try { if (typeof focusSignLine !== "undefined") window.focusSignLine = focusSignLine; } catch(e) {}
try { if (typeof updateSignLineCounter !== "undefined") window.updateSignLineCounter = updateSignLineCounter; } catch(e) {}
try { if (typeof setupDeathScreen !== "undefined") window.setupDeathScreen = setupDeathScreen; } catch(e) {}
try { if (typeof respawnWithTectoniteProtection !== "undefined") window.respawnWithTectoniteProtection = respawnWithTectoniteProtection; } catch(e) {}
try { if (typeof regenerateLostWorld !== "undefined") window.regenerateLostWorld = regenerateLostWorld; } catch(e) {}
try { if (typeof showKaelArrivalBanner !== "undefined") window.showKaelArrivalBanner = showKaelArrivalBanner; } catch(e) {}
try { if (typeof showKaelDepartureBanner !== "undefined") window.showKaelDepartureBanner = showKaelDepartureBanner; } catch(e) {}
try { if (!window.ShopUI && typeof openShop !== "undefined" && typeof window.openShop !== "function") window.openShop = openShop; } catch(e) {}
try { if (!window.ShopUI && typeof closeShop !== "undefined" && typeof window.closeShop !== "function") window.closeShop = closeShop; } catch(e) {}
try { if (!window.ShopUI && typeof switchShopTab !== "undefined" && typeof window.switchShopTab !== "function") window.switchShopTab = switchShopTab; } catch(e) {}
try { if (!window.ShopUI && typeof filterShopCosmetics !== "undefined" && typeof window.filterShopCosmetics !== "function") window.filterShopCosmetics = filterShopCosmetics; } catch(e) {}
try { if (typeof renderShopCosmetics !== "undefined" && typeof window.renderShopCosmetics !== "function") window.renderShopCosmetics = renderShopCosmetics; } catch(e) {}
try { if (!window.ShopUI && typeof filterShopLocker !== "undefined" && typeof window.filterShopLocker !== "function") window.filterShopLocker = filterShopLocker; } catch(e) {}
try { if (typeof renderShopLocker !== "undefined" && typeof window.renderShopLocker !== "function") window.renderShopLocker = renderShopLocker; } catch(e) {}
try { if (typeof purchaseCosmeticItem !== "undefined" && typeof window.purchaseCosmeticItem !== "function") window.purchaseCosmeticItem = purchaseCosmeticItem; } catch(e) {}
try { if (typeof equipCosmeticItem !== "undefined" && typeof window.equipCosmeticItem !== "function") window.equipCosmeticItem = equipCosmeticItem; } catch(e) {}
try { if (!window.ShopUI && typeof tryOnCosmeticItem !== "undefined" && typeof window.tryOnCosmeticItem !== "function") window.tryOnCosmeticItem = tryOnCosmeticItem; } catch(e) {}
try { if (typeof cycleStoreNpcDialogue !== "undefined") window.cycleStoreNpcDialogue = cycleStoreNpcDialogue; } catch(e) {}
try { if (typeof drawStoreShopkeeper !== "undefined") window.drawStoreShopkeeper = drawStoreShopkeeper; } catch(e) {}
try { if (!window.ShopUI && typeof revertStoreTryOn !== "undefined" && typeof window.revertStoreTryOn !== "function") window.revertStoreTryOn = revertStoreTryOn; } catch(e) {}
try { if (typeof startWebcraftStoreNpc !== "undefined") window.startWebcraftStoreNpc = startWebcraftStoreNpc; } catch(e) {}
try { if (typeof stopWebcraftStoreNpc !== "undefined") window.stopWebcraftStoreNpc = stopWebcraftStoreNpc; } catch(e) {}
try { if (typeof handleStoreSearchInput !== "undefined" && typeof window.handleStoreSearchInput !== "function") window.handleStoreSearchInput = handleStoreSearchInput; } catch(e) {}
try { if (typeof handleStoreOwnershipFilter !== "undefined" && typeof window.handleStoreOwnershipFilter !== "function") window.handleStoreOwnershipFilter = handleStoreOwnershipFilter; } catch(e) {}
try { if (typeof clearStoreFilters !== "undefined" && typeof window.clearStoreFilters !== "function") window.clearStoreFilters = clearStoreFilters; } catch(e) {}
try { if (typeof clearStoreSearch !== "undefined" && typeof window.clearStoreSearch !== "function") window.clearStoreSearch = clearStoreSearch; } catch(e) {}
try { if (!window.ShopUI && typeof updateStoreShowcase !== "undefined" && typeof window.updateStoreShowcase !== "function") window.updateStoreShowcase = updateStoreShowcase; } catch(e) {}
try { if (!window.ShopUI && typeof updateStoreLockerShowcase !== "undefined" && typeof window.updateStoreLockerShowcase !== "function") window.updateStoreLockerShowcase = updateStoreLockerShowcase; } catch(e) {}
try { if (typeof renderStoreProfileCustomizer !== "undefined") window.renderStoreProfileCustomizer = renderStoreProfileCustomizer; } catch(e) {}
try { if (typeof selectStoreCustomizerTitle !== "undefined") window.selectStoreCustomizerTitle = selectStoreCustomizerTitle; } catch(e) {}
try { if (typeof selectStoreCustomizerFrame !== "undefined") window.selectStoreCustomizerFrame = selectStoreCustomizerFrame; } catch(e) {}
try { if (typeof selectStoreCustomizerBanner !== "undefined") window.selectStoreCustomizerBanner = selectStoreCustomizerBanner; } catch(e) {}
try { if (typeof selectStoreCustomizerTheme !== "undefined") window.selectStoreCustomizerTheme = selectStoreCustomizerTheme; } catch(e) {}
try { if (typeof setStoreCustomizerNameColor !== "undefined") window.setStoreCustomizerNameColor = setStoreCustomizerNameColor; } catch(e) {}
try { if (typeof setStoreCustomizerBannerColor !== "undefined") window.setStoreCustomizerBannerColor = setStoreCustomizerBannerColor; } catch(e) {}
try { if (typeof handleStoreCustomizerChange !== "undefined") window.handleStoreCustomizerChange = handleStoreCustomizerChange; } catch(e) {}
try { if (typeof saveStoreCustomizationChanges !== "undefined") window.saveStoreCustomizationChanges = saveStoreCustomizationChanges; } catch(e) {}
try { if (typeof resetStoreCustomization !== "undefined") window.resetStoreCustomization = resetStoreCustomization; } catch(e) {}
try { if (typeof performShopTectoniteExchange !== "undefined") window.performShopTectoniteExchange = performShopTectoniteExchange; } catch(e) {}
try { if (typeof purchaseAtlasWareFromShop !== "undefined") window.purchaseAtlasWareFromShop = purchaseAtlasWareFromShop; } catch(e) {}
try { if (typeof openProfileEditor !== "undefined") window.openProfileEditor = openProfileEditor; } catch(e) {}
try { if (typeof closeProfileEditor !== "undefined") window.closeProfileEditor = closeProfileEditor; } catch(e) {}
try { if (typeof setEditorNameColor !== "undefined") window.setEditorNameColor = setEditorNameColor; } catch(e) {}
try { if (typeof setEditorBannerColor !== "undefined") window.setEditorBannerColor = setEditorBannerColor; } catch(e) {}
try { if (typeof handleProfileEditorChange !== "undefined") window.handleProfileEditorChange = handleProfileEditorChange; } catch(e) {}
try { if (typeof renderProfileEditorLivePreview !== "undefined") window.renderProfileEditorLivePreview = renderProfileEditorLivePreview; } catch(e) {}
try { if (typeof resetProfileEditor !== "undefined") window.resetProfileEditor = resetProfileEditor; } catch(e) {}
try { if (typeof saveProfileEditorChanges !== "undefined") window.saveProfileEditorChanges = saveProfileEditorChanges; } catch(e) {}
try { if (typeof openFriendProfileModal !== "undefined") window.openFriendProfileModal = openFriendProfileModal; } catch(e) {}
try { if (typeof closeFriendProfileModal !== "undefined") window.closeFriendProfileModal = closeFriendProfileModal; } catch(e) {}
try { if (typeof renderFriendsListRows !== "undefined") window.renderFriendsListRows = renderFriendsListRows; } catch(e) {}
try { if (typeof getPlayerCustomization !== "undefined") window.getPlayerCustomization = getPlayerCustomization; } catch(e) {}
try { if (typeof openFabulousSettingsModal !== "undefined") window.openFabulousSettingsModal = openFabulousSettingsModal; } catch(e) {}
try { if (typeof closeFabulousSettingsModal !== "undefined") window.closeFabulousSettingsModal = closeFabulousSettingsModal; } catch(e) {}
try { if (typeof selectFabulousPreset !== "undefined") window.selectFabulousPreset = selectFabulousPreset; } catch(e) {}
try { if (typeof toggleFabulousOption !== "undefined") window.toggleFabulousOption = toggleFabulousOption; } catch(e) {}
try { if (typeof resetFabulousDefaults !== "undefined") window.resetFabulousDefaults = resetFabulousDefaults; } catch(e) {}
try { if (typeof renderFabulousSettingsUI !== "undefined") window.renderFabulousSettingsUI = renderFabulousSettingsUI; } catch(e) {}
try { if (typeof getPlayerUnlockedCosmetics !== "undefined") window.getPlayerUnlockedCosmetics = getPlayerUnlockedCosmetics; } catch(e) {}
try { if (typeof playWorldById !== "undefined") window.playWorldById = playWorldById; } catch(e) {}
try { if (typeof duplicateWorld !== "undefined") window.duplicateWorld = duplicateWorld; } catch(e) {}
try { if (typeof renameWorld !== "undefined") window.renameWorld = renameWorld; } catch(e) {}
try { if (typeof filterWorldsSearch !== "undefined") window.filterWorldsSearch = filterWorldsSearch; } catch(e) {}
try { if (typeof setWorldViewMode !== "undefined") window.setWorldViewMode = setWorldViewMode; } catch(e) {}
try { if (typeof switchCreateWorldTab !== "undefined") window.switchCreateWorldTab = switchCreateWorldTab; } catch(e) {}
try { if (typeof selectGameMode !== "undefined") window.selectGameMode = selectGameMode; } catch(e) {}
try { if (typeof selectStartingBiome !== "undefined") window.selectStartingBiome = selectStartingBiome; } catch(e) {}
try { if (typeof randomizeWorldSeed !== "undefined") window.randomizeWorldSeed = randomizeWorldSeed; } catch(e) {}
try { if (typeof updateCreateWorldPreview !== "undefined") window.updateCreateWorldPreview = updateCreateWorldPreview; } catch(e) {}
try { if (typeof toggleNewWorldOption !== "undefined") window.toggleNewWorldOption = toggleNewWorldOption; } catch(e) {}
try { if (typeof openNewWorldModal !== "undefined") window.openNewWorldModal = openNewWorldModal; } catch(e) {}
try { if (typeof closeNewWorldModal !== "undefined") window.closeNewWorldModal = closeNewWorldModal; } catch(e) {}
try { if (typeof confirmCreateWorld !== "undefined") window.confirmCreateWorld = confirmCreateWorld; } catch(e) {}
try { if (typeof promptConvertWorld015 !== "undefined") window.promptConvertWorld015 = promptConvertWorld015; } catch(e) {}
try { if (typeof closeConvertWorldModal !== "undefined") window.closeConvertWorldModal = closeConvertWorldModal; } catch(e) {}
try { if (typeof confirmConvertWorld015 !== "undefined") window.confirmConvertWorld015 = confirmConvertWorld015; } catch(e) {}
try { if (typeof exportBackup015Only !== "undefined") window.exportBackup015Only = exportBackup015Only; } catch(e) {}
try { if (typeof exportBackupAndConvert015 !== "undefined") window.exportBackupAndConvert015 = exportBackupAndConvert015; } catch(e) {}

try { if (typeof togglePinAchievement !== "undefined") window.togglePinAchievement = togglePinAchievement; } catch(e) {}
try { if (typeof renderPinnedAchievementHUD !== "undefined") window.renderPinnedAchievementHUD = renderPinnedAchievementHUD; } catch(e) {}
try { if (typeof setAchievementSearchTerm !== "undefined") window.setAchievementSearchTerm = setAchievementSearchTerm; } catch(e) {}
try { if (typeof setAchievementSort !== "undefined") window.setAchievementSort = setAchievementSort; } catch(e) {}
try { if (typeof filterAchievementsByStatus !== "undefined") window.filterAchievementsByStatus = filterAchievementsByStatus; } catch(e) {}
try { if (typeof resetAchFilters !== "undefined") window.resetAchFilters = resetAchFilters; } catch(e) {}
try { if (typeof openAccountRecoveryModal !== "undefined") window.openAccountRecoveryModal = openAccountRecoveryModal; } catch(e) {}
try { if (typeof closeAccountRecoveryModal !== "undefined") window.closeAccountRecoveryModal = closeAccountRecoveryModal; } catch(e) {}
try { if (typeof switchRecoveryStep !== "undefined") window.switchRecoveryStep = switchRecoveryStep; } catch(e) {}
try { if (typeof setupOtpInputListeners !== "undefined") window.setupOtpInputListeners = setupOtpInputListeners; } catch(e) {}
try { if (typeof toggleRecoveryPasswordVisibility !== "undefined") window.toggleRecoveryPasswordVisibility = toggleRecoveryPasswordVisibility; } catch(e) {}
try { if (typeof handleRecoveryStep1Submit !== "undefined") window.handleRecoveryStep1Submit = handleRecoveryStep1Submit; } catch(e) {}
try { if (typeof handleRecoveryStep2Submit !== "undefined") window.handleRecoveryStep2Submit = handleRecoveryStep2Submit; } catch(e) {}
try { if (typeof handleRecoveryResendCode !== "undefined") window.handleRecoveryResendCode = handleRecoveryResendCode; } catch(e) {}
try { if (typeof handleRecoveryStep3Submit !== "undefined") window.handleRecoveryStep3Submit = handleRecoveryStep3Submit; } catch(e) {}
try { if (typeof openCatNameDialog !== "undefined") window.openCatNameDialog = openCatNameDialog; } catch(e) {}
try { if (typeof closeCatNameDialog !== "undefined") window.closeCatNameDialog = closeCatNameDialog; } catch(e) {}
try { if (typeof cycleTouchControlsMode !== "undefined") window.cycleTouchControlsMode = cycleTouchControlsMode; } catch(e) {}
try { if (typeof syncTouchControlsVisibility !== "undefined") window.syncTouchControlsVisibility = syncTouchControlsVisibility; } catch(e) {}
try { if (!window.ShopUI && typeof openWebcraftPlusModal !== "undefined" && typeof window.openWebcraftPlusModal !== "function") window.openWebcraftPlusModal = openWebcraftPlusModal; } catch(e) {}
try { if (!window.ShopUI && typeof closeWebcraftPlusModal !== "undefined" && typeof window.closeWebcraftPlusModal !== "function") window.closeWebcraftPlusModal = closeWebcraftPlusModal; } catch(e) {}
try { if (!window.ShopUI && typeof handleClaimDailyStipend !== "undefined" && typeof window.handleClaimDailyStipend !== "function") window.handleClaimDailyStipend = handleClaimDailyStipend; } catch(e) {}
try { if (!window.ShopUI && typeof updateWebcraftPlusCornerWidget !== "undefined" && typeof window.updateWebcraftPlusCornerWidget !== "function") window.updateWebcraftPlusCornerWidget = updateWebcraftPlusCornerWidget; } catch(e) {}

// --- Frontier HUD Widgets Live Sync & Pause Summary Observer ---
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    let lastObservedBiomeKey = null;
    let lastPauseUpdateAt = 0;

    function tickFrontierHudWidgets() {
        const state = window.STATE;
        if (state === 'PLAYING') {
            if (typeof updateTelemetryOverlay === 'function') updateTelemetryOverlay(false);
            if (typeof updateHudCompassBar === 'function') updateHudCompassBar(false);
            if (typeof updateHudBuffBar === 'function') updateHudBuffBar();

            const p = window.player;
            if (p && Number.isFinite(p.x)) {
                const ts = window.TILE_SIZE || 40;
                const px = Math.floor((p.x + (p.width || 24) / 2) / ts);
                let bKey = null;
                if (typeof window.getActiveBiomeAt === 'function') {
                    bKey = window.getActiveBiomeAt(px);
                } else if (Array.isArray(window.worldBiomes) && window.worldBiomes[px]) {
                    bKey = window.worldBiomes[px];
                }
                if (bKey && bKey !== lastObservedBiomeKey) {
                    lastObservedBiomeKey = bKey;
                    if (typeof triggerBiomeEntryBanner === 'function') {
                        triggerBiomeEntryBanner(bKey);
                    }
                }
            }
        } else {
            lastObservedBiomeKey = null;
        }
    }

    setInterval(tickFrontierHudWidgets, 220);

    const setupPauseObserverAndQuickResume = () => {
        updateMainMenuQuickResume();
        updateBountyBadges();
        syncTouchControlsVisibility();
        if (typeof window.hydratePixelIcons === 'function') window.hydratePixelIcons(document);
        window.addEventListener('resize', syncTouchControlsVisibility);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupPauseObserverAndQuickResume);
    } else {
        setupPauseObserverAndQuickResume();
    }
}



