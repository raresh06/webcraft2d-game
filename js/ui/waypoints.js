// =============================================================================
// WEBCRAFT 2D - WAYPOINT MANAGER & HUD COMPASS (js/ui/waypoints.js)
// Create/edit/delete color-coded waypoints, live distance, HUD Compass bar,
// map pin overlay, and fast-travel/locate integration.
// =============================================================================

import { IDS } from '../core/constants.js';
import { showToast } from './toasts.js';
import { releaseMenuFocusToGame } from './standardcomponents.js';

const WAYPOINT_STORAGE_PREFIX = 'webcraft_waypoints_v1_';
const MAX_WAYPOINTS_PER_WORLD = 24;

export const WAYPOINT_COLORS = [
    { hex: '#fbbf24', name: 'Amber' },
    { hex: '#22d3ee', name: 'Cyan' },
    { hex: '#4ade80', name: 'Emerald' },
    { hex: '#f87171', name: 'Crimson' },
    { hex: '#f472b6', name: 'Sakura' },
    { hex: '#fb923c', name: 'Volcanic' },
    { hex: '#60a5fa', name: 'Cobalt' },
    { hex: '#e2e8f0', name: 'Silver' }
];

export const WAYPOINT_ICONS = [
    { id: 'beacon', label: 'Beacon' },
    { id: 'home',   label: 'Base / Shelter' },
    { id: 'mine',   label: 'Mine Shaft' },
    { id: 'camp',   label: 'Field Camp' },
    { id: 'chest',  label: 'Cache / Stash' },
    { id: 'boss',   label: 'Danger / Boss' },
    { id: 'flag',   label: 'Landmark' }
];

let waypointsList = [];
let loadedWorldKey = null;
let editingWaypointId = null;
let selectedWaypointColor = '#fbbf24';
let lastCompassFingerprint = '';
let lastCompassTickAt = 0;

function getCurrentWorldIdSafe() {
    if (typeof window !== 'undefined' && window.currentWorldId) return window.currentWorldId;
    return 'default';
}

function getStorageKey(worldId = getCurrentWorldIdSafe()) {
    return `${WAYPOINT_STORAGE_PREFIX}${worldId}`;
}

export function ensureWaypointsLoaded(forceReload = false) {
    const wid = getCurrentWorldIdSafe();
    if (!forceReload && loadedWorldKey === wid) return waypointsList;
    loadedWorldKey = wid;
    if (typeof localStorage === 'undefined') {
        waypointsList = [];
        return waypointsList;
    }
    try {
        const raw = localStorage.getItem(getStorageKey(wid));
        waypointsList = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(waypointsList)) waypointsList = [];
    } catch (e) {
        waypointsList = [];
    }
    return waypointsList;
}

function saveWaypointsToStorage() {
    const wid = getCurrentWorldIdSafe();
    loadedWorldKey = wid;
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(getStorageKey(wid), JSON.stringify(waypointsList));
        }
    } catch (e) {}
}

export function getWaypointsForWorld(worldId = getCurrentWorldIdSafe()) {
    if (worldId === loadedWorldKey) return [...waypointsList];
    if (typeof localStorage === 'undefined') return [];
    try {
        const raw = localStorage.getItem(getStorageKey(worldId));
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

export function exportWaypointsState() {
    ensureWaypointsLoaded();
    return [...waypointsList];
}

export function importWaypointsState(data, worldId = getCurrentWorldIdSafe()) {
    loadedWorldKey = worldId;
    if (Array.isArray(data)) {
        waypointsList = data.slice(0, MAX_WAYPOINTS_PER_WORLD).map(wp => ({
            id: wp.id || `wp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name: String(wp.name || 'Waypoint').slice(0, 24),
            x: Math.round(Number(wp.x) || 0),
            y: Math.round(Number(wp.y) || 0),
            color: wp.color || '#fbbf24',
            icon: wp.icon || 'beacon',
            biome: wp.biome || 'plains',
            pinned: wp.pinned !== false,
            createdAt: wp.createdAt || Date.now()
        }));
        saveWaypointsToStorage();
    } else {
        ensureWaypointsLoaded(true);
    }
    updateHudCompassBar(true);
}

export function getWaypointIconSvg(iconId = 'beacon', color = '#fbbf24', size = 14) {
    switch (iconId) {
        case 'home':
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><polygon points="6,1 1,6 11,6" fill="${color}"/><rect x="2" y="6" width="8" height="5" fill="#cbd5e1"/><rect x="5" y="8" width="2" height="3" fill="#1e293b"/></svg>`;
        case 'mine':
        case 'pickaxe':
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="2" width="8" height="2" fill="${color}"/><rect x="5" y="4" width="2" height="7" fill="#92400e"/><rect x="1" y="3" width="2" height="2" fill="${color}"/><rect x="9" y="3" width="2" height="2" fill="${color}"/></svg>`;
        case 'camp':
        case 'flame':
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><polygon points="6,1 1,10 11,10" fill="${color}"/><polygon points="6,5 4,10 8,10" fill="#1e293b"/></svg>`;
        case 'chest':
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="3" width="10" height="7" fill="#92400e"/><rect x="1" y="5" width="10" height="1" fill="#0f172a"/><rect x="5" y="4" width="2" height="3" fill="${color}"/></svg>`;
        case 'boss':
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="2" width="8" height="6" fill="#e2e8f0"/><rect x="3" y="8" width="6" height="2" fill="#cbd5e1"/><rect x="3" y="4" width="2" height="2" fill="${color}"/><rect x="7" y="4" width="2" height="2" fill="${color}"/></svg>`;
        case 'flag':
        case 'star':
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="1" width="2" height="10" fill="#cbd5e1"/><rect x="4" y="2" width="7" height="5" fill="${color}"/></svg>`;
        case 'beacon':
        default:
            return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="5" y="1" width="2" height="10" fill="${color}"/><rect x="3" y="3" width="6" height="4" fill="#ffffff"/><rect x="4" y="4" width="4" height="2" fill="${color}"/><rect x="2" y="9" width="8" height="2" fill="#475569"/></svg>`;
    }
}

function getPlayerTilePosition() {
    if (typeof window === 'undefined' || !window.player) return { x: 640, y: 120, biome: 'plains' };
    const ts = window.TILE_SIZE || 40;
    const p = window.player;
    const px = Math.floor((p.x + (p.width || 24) / 2) / ts);
    const py = Math.floor((p.y + (p.height || 48) / 2) / ts);
    let biome = 'plains';
    if (typeof window.getActiveBiomeAt === 'function') {
        biome = window.getActiveBiomeAt(px) || 'plains';
    } else if (Array.isArray(window.worldBiomes) && window.worldBiomes[px]) {
        biome = window.worldBiomes[px];
    }
    return { x: px, y: py, biome };
}

export function createWaypoint({ name, x, y, color = '#fbbf24', icon = 'beacon', biome = null, pinned = true } = {}) {
    ensureWaypointsLoaded();
    if (waypointsList.length >= MAX_WAYPOINTS_PER_WORLD) {
        showToast(`Waypoint limit reached (${MAX_WAYPOINTS_PER_WORLD} max per world).`);
        return null;
    }
    const pos = getPlayerTilePosition();
    const tx = Number.isFinite(Number(x)) ? Math.round(Number(x)) : pos.x;
    const ty = Number.isFinite(Number(y)) ? Math.round(Number(y)) : pos.y;
    let resolvedBiome = biome;
    if (!resolvedBiome && typeof window !== 'undefined') {
        resolvedBiome = (typeof window.getActiveBiomeAt === 'function' ? window.getActiveBiomeAt(tx) : null) || pos.biome;
    }

    const wp = {
        id: `wp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: (name || `Survey Point ${waypointsList.length + 1}`).trim().slice(0, 24),
        x: tx,
        y: ty,
        color: color || '#fbbf24',
        icon: icon || 'beacon',
        biome: resolvedBiome || 'plains',
        pinned: pinned !== false,
        createdAt: Date.now()
    };

    waypointsList.unshift(wp);
    saveWaypointsToStorage();
    renderWaypointsList();
    updateHudCompassBar(true);

    if (typeof window !== 'undefined') {
        if (typeof window.playSound === 'function') window.playSound('pop', { vol: 0.7 });
        if (!window.isMultiplayer && typeof window.saveCurrentWorld === 'function') {
            try { window.saveCurrentWorld(); } catch (e) {}
        }
    }
    showToast(`Waypoint "${wp.name}" marked at X:${wp.x}, Y:${wp.y}!`);
    return wp;
}

export function createWaypointAtPlayer(customName = null) {
    const pos = getPlayerTilePosition();
    const biomeName = (typeof window !== 'undefined' && window.BIOME_DISPLAY_META?.[pos.biome]?.name) || pos.biome;
    const wp = createWaypoint({
        name: customName || `${biomeName} Camp`,
        x: pos.x,
        y: pos.y,
        color: selectedWaypointColor,
        icon: 'camp',
        biome: pos.biome
    });
    return wp;
}

export function editWaypoint(id, updates) {
    ensureWaypointsLoaded();
    const idx = waypointsList.findIndex(w => w.id === id);
    if (idx === -1) return false;
    waypointsList[idx] = {
        ...waypointsList[idx],
        ...updates,
        name: String(updates.name ?? waypointsList[idx].name).trim().slice(0, 24) || waypointsList[idx].name,
        x: Number.isFinite(Number(updates.x)) ? Math.round(Number(updates.x)) : waypointsList[idx].x,
        y: Number.isFinite(Number(updates.y)) ? Math.round(Number(updates.y)) : waypointsList[idx].y
    };
    saveWaypointsToStorage();
    renderWaypointsList();
    updateHudCompassBar(true);
    return true;
}

export function deleteWaypoint(id) {
    ensureWaypointsLoaded();
    const target = waypointsList.find(w => w.id === id);
    waypointsList = waypointsList.filter(w => w.id !== id);
    if (editingWaypointId === id) cancelWaypointEdit();
    saveWaypointsToStorage();
    renderWaypointsList();
    updateHudCompassBar(true);
    if (target) showToast(`Removed waypoint "${target.name}".`);
}

export function togglePinWaypoint(id) {
    ensureWaypointsLoaded();
    const wp = waypointsList.find(w => w.id === id);
    if (!wp) return;
    wp.pinned = !wp.pinned;
    saveWaypointsToStorage();
    renderWaypointsList();
    updateHudCompassBar(true);
}

export function locateWaypointOnMap(id) {
    ensureWaypointsLoaded();
    const wp = waypointsList.find(w => w.id === id);
    if (!wp) return;
    closeWaypoints();
    if (typeof window !== 'undefined' && typeof window.toggleWorldMap === 'function') {
        window.toggleWorldMap(true);
        if (typeof window.setMapPan === 'function') window.setMapPan(wp.x, wp.y);
        window.mapPanX = wp.x;
        window.mapPanY = wp.y;
        showToast(`Map centered on "${wp.name}" (X:${wp.x}, Y:${wp.y})`);
    }
}

export function teleportToWaypoint(id) {
    ensureWaypointsLoaded();
    const wp = waypointsList.find(w => w.id === id);
    if (!wp || typeof window === 'undefined' || !window.player) return;

    if (window.STATE !== 'PLAYING' && window.STATE !== 'PAUSED') {
        showToast('Enter a world first to warp to a waypoint.');
        return;
    }

    const cheatsOn = !!(window.devCheats && (window.devCheats.godMode || window.devCheats.noclip)) ||
        (typeof window.isCreativeMode === 'function' && window.isCreativeMode());
    const beaconId = IDS?.WAYPOINT_BEACON;
    const inv = Array.isArray(window.inventory) ? window.inventory : [];
    const hasBeaconInInv = beaconId ? inv.some(it => it && it.id === beaconId) : false;

    if (!cheatsOn && !hasBeaconInInv) {
        const curGems = typeof window.getPlayerTectoniteGems === 'function' ? window.getPlayerTectoniteGems() : 0;
        if (curGems >= 1) {
            if (typeof confirm === 'function' && !confirm(`Fast-travel to "${wp.name}" for 1 Tectonite Gem? (Free in Creative/Cheats or while carrying a Waypoint Beacon)`)) {
                return;
            }
            window.addPlayerTectoniteGems(-1);
        } else {
            showToast('Fast-travel requires Creative/Cheats, a Waypoint Beacon in backpack, or 1 Tectonite Gem.');
            return;
        }
    }

    const ts = window.TILE_SIZE || 40;
    const worldW = window.WORLD_WIDTH || 1280;
    const worldH = window.WORLD_HEIGHT || 320;
    const safeTileX = Math.max(2, Math.min(worldW - 3, wp.x));
    let safeTileY = Math.max(2, Math.min(worldH - 4, wp.y));

    // Prevent warping inside solid blocks by nudging upward if needed
    const w = window.world;
    if (w && w[safeTileX]) {
        while (safeTileY > 2 && w[safeTileX][safeTileY] && w[safeTileX][safeTileY] !== IDS.AIR) {
            safeTileY--;
        }
    }

    window.player.x = safeTileX * ts;
    window.player.y = safeTileY * ts - (window.player.height || ts * 1.8);
    window.player.vx = 0;
    window.player.vy = 0;
    window.player.fallStartY = window.player.y;

    closeWaypoints();
    if (window.STATE === 'PAUSED' && typeof window.resumeGame === 'function') {
        window.resumeGame();
    }
    if (typeof window.playSound === 'function') window.playSound('portal_warp', { vol: 0.8 });
    showToast(`Fast-traveled to "${wp.name}" (X:${safeTileX}, Y:${safeTileY})!`);
}

// --- Modal Form Helpers ---

export function selectWaypointColor(hex) {
    selectedWaypointColor = hex;
    const input = document.getElementById('wp-color-input');
    if (input) input.value = hex;
    document.querySelectorAll('[data-wp-color]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.wpColor?.toLowerCase() === hex.toLowerCase());
    });
}

export function fillWaypointFromPlayer() {
    const pos = getPlayerTilePosition();
    const xIn = document.getElementById('wp-x-input');
    const yIn = document.getElementById('wp-y-input');
    if (xIn) xIn.value = String(pos.x);
    if (yIn) yIn.value = String(pos.y);
}

export function startEditWaypoint(id) {
    ensureWaypointsLoaded();
    const wp = waypointsList.find(w => w.id === id);
    if (!wp) return;
    editingWaypointId = id;

    const label = document.getElementById('wp-form-mode-label');
    if (label) label.innerText = `Editing: ${wp.name}`;
    const nameIn = document.getElementById('wp-name-input');
    const xIn = document.getElementById('wp-x-input');
    const yIn = document.getElementById('wp-y-input');
    const iconSel = document.getElementById('wp-icon-select');
    const saveBtn = document.getElementById('btn-wp-save');
    const cancelBtn = document.getElementById('btn-wp-cancel-edit');

    if (nameIn) nameIn.value = wp.name;
    if (xIn) xIn.value = String(wp.x);
    if (yIn) yIn.value = String(wp.y);
    if (iconSel) iconSel.value = wp.icon || 'beacon';
    selectWaypointColor(wp.color || '#fbbf24');
    if (saveBtn) saveBtn.innerText = 'Save Changes';
    if (cancelBtn) cancelBtn.classList.remove('hidden');
}

export function cancelWaypointEdit() {
    editingWaypointId = null;
    const label = document.getElementById('wp-form-mode-label');
    if (label) label.innerText = 'New Waypoint';
    const nameIn = document.getElementById('wp-name-input');
    if (nameIn) nameIn.value = '';
    const saveBtn = document.getElementById('btn-wp-save');
    if (saveBtn) saveBtn.innerText = 'Add Waypoint';
    const cancelBtn = document.getElementById('btn-wp-cancel-edit');
    if (cancelBtn) cancelBtn.classList.add('hidden');
    fillWaypointFromPlayer();
}

export function saveWaypointFromForm() {
    const nameIn = document.getElementById('wp-name-input');
    const xIn = document.getElementById('wp-x-input');
    const yIn = document.getElementById('wp-y-input');
    const iconSel = document.getElementById('wp-icon-select');
    const colorIn = document.getElementById('wp-color-input');

    const name = nameIn?.value?.trim() || '';
    const x = xIn ? parseInt(xIn.value, 10) : NaN;
    const y = yIn ? parseInt(yIn.value, 10) : NaN;
    const icon = iconSel?.value || 'beacon';
    const color = colorIn?.value || selectedWaypointColor || '#fbbf24';

    if (editingWaypointId) {
        editWaypoint(editingWaypointId, { name: name || 'Waypoint', x, y, icon, color });
        showToast('Waypoint updated.');
        cancelWaypointEdit();
    } else {
        createWaypoint({ name, x, y, icon, color });
        if (nameIn) nameIn.value = '';
    }
}

export function createWaypointFromForm() {
    return saveWaypointFromForm();
}

export function renderWaypointsList() {
    ensureWaypointsLoaded();
    const listEl = document.getElementById('waypoints-list');
    const countBadge = document.getElementById('waypoints-count-badge');
    if (countBadge) {
        countBadge.innerText = `${waypointsList.length} / ${MAX_WAYPOINTS_PER_WORLD} Waypoints`;
    }
    if (!listEl) return;

    if (waypointsList.length === 0) {
        listEl.innerHTML = `
            <div class="text-center py-8 px-4 text-gray-400 font-['VT323'] bg-[#101418] border-2 border-[#2b3542]">
                <div class="text-2xl text-amber-300 font-bold mb-1">No Waypoints Marked Yet</div>
                <div class="text-base">Mark your shelter, deep mine shafts, or biome camps above to track them on your HUD compass and world map!</div>
            </div>
        `;
        return;
    }

    const pos = getPlayerTilePosition();
    listEl.innerHTML = waypointsList.map(wp => {
        const dx = wp.x - pos.x;
        const dy = wp.y - pos.y;
        const dist = Math.round(Math.hypot(dx, dy));
        const dirText = Math.abs(dx) < 3 ? 'HERE' : (dx > 0 ? `${Math.abs(dx)}m E` : `${Math.abs(dx)}m W`);
        const biomeName = (typeof window !== 'undefined' && window.BIOME_DISPLAY_META?.[wp.biome]?.name) || wp.biome || 'Frontier';

        return `
            <div class="waypoint-card flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 p-2.5 bg-[#171b20] border-2 border-[#333a41]" style="border-left: 4px solid ${wp.color};">
                <div class="flex items-center gap-3 min-w-0 flex-1">
                    <div class="w-10 h-10 bg-[#101418] border-2 border-[#2b3542] flex items-center justify-center shrink-0">
                        ${getWaypointIconSvg(wp.icon, wp.color, 20)}
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center gap-2">
                            <span class="text-xl font-bold text-white font-['VT323'] truncate">${escapeText(wp.name)}</span>
                            <span class="text-xs font-['VT323'] px-1.5 py-0.5 bg-[#101418] border border-[#2b3542] text-amber-300">${dirText} (${dist}m)</span>
                            ${wp.pinned ? `<span class="text-xs font-['VT323'] px-1.5 py-0.5 bg-cyan-950 border border-cyan-600/60 text-cyan-300">COMPASS</span>` : ''}
                        </div>
                        <div class="text-sm text-gray-400 font-['VT323']">
                            X: ${wp.x}, Y: ${wp.y} • ${biomeName}
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" class="mc-btn !w-auto !px-2 !py-1 !text-sm !m-0 ${wp.pinned ? 'is-on' : 'is-off'}" onclick="togglePinWaypoint('${wp.id}')" title="Toggle Compass Pin">${wp.pinned ? 'Pinned' : 'Pin'}</button>
                    <button type="button" class="mc-btn btn-secondary !w-auto !px-2.5 !py-1 !text-sm !m-0" onclick="locateWaypointOnMap('${wp.id}')" title="Center on World Map">Map</button>
                    <button type="button" class="mc-btn btn-amber !w-auto !px-2.5 !py-1 !text-sm !m-0" onclick="teleportToWaypoint('${wp.id}')" title="Fast Travel">Warp</button>
                    <button type="button" class="mc-btn btn-secondary !w-auto !px-2 !py-1 !text-sm !m-0" onclick="startEditWaypoint('${wp.id}')" title="Edit Waypoint">Edit</button>
                    <button type="button" class="mc-btn btn-danger !w-auto !px-2 !py-1 !text-sm !m-0" onclick="deleteWaypoint('${wp.id}')" title="Delete Waypoint">Del</button>
                </div>
            </div>
        `;
    }).join('');
}

function escapeText(str) {
    return String(str || '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

export function openWaypoints() {
    ensureWaypointsLoaded();
    const modal = document.getElementById('waypoints-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    cancelWaypointEdit();
    renderWaypointsList();
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('click', { vol: 0.7 });
    }
}

export function closeWaypoints() {
    const modal = document.getElementById('waypoints-modal');
    if (modal) modal.classList.add('hidden');
    releaseMenuFocusToGame();
}

export function toggleWaypoints() {
    const modal = document.getElementById('waypoints-modal');
    if (!modal) return;
    if (modal.classList.contains('hidden')) openWaypoints();
    else closeWaypoints();
}

// --- HUD Compass Bar (#hud-compass-bar) ---

export function updateHudCompassBar(force = false) {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const bar = document.getElementById('hud-compass-bar');
    if (!bar) return;

    if (window.STATE !== 'PLAYING' || !window.player) {
        if (!bar.classList.contains('hidden')) bar.classList.add('hidden');
        return;
    }

    const now = performance.now();
    if (!force && now - lastCompassTickAt < 120) return;
    lastCompassTickAt = now;

    ensureWaypointsLoaded();
    const pos = getPlayerTilePosition();
    const worldW = window.WORLD_WIDTH || 1280;
    const spawnX = Math.floor(worldW / 2);
    const biomeName = (window.BIOME_DISPLAY_META?.[pos.biome]?.name) || pos.biome;

    // Select up to 4 pinned waypoints sorted by proximity
    const pinned = waypointsList
        .filter(w => w.pinned)
        .map(w => ({ ...w, dx: w.x - pos.x, dist: Math.round(Math.hypot(w.x - pos.x, w.y - pos.y)) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 4);

    const fp = `${pos.x}:${pos.y}:${pos.biome}:${pinned.map(p => `${p.id}:${p.dx}`).join(',')}`;
    if (!force && fp === lastCompassFingerprint) return;
    lastCompassFingerprint = fp;

    bar.classList.remove('hidden');

    const pipsHtml = pinned.map(wp => {
        // Clamp relative position within +-120 tiles to 6%..94% across compass bar
        const clamped = Math.max(-120, Math.min(120, wp.dx));
        const pct = 50 + (clamped / 120) * 44;
        const arrow = Math.abs(wp.dx) > 120 ? (wp.dx > 0 ? '▶' : '◀') : '';
        return `
            <div class="hud-compass-pip" style="left:${pct.toFixed(1)}%;border-color:${wp.color};" title="${escapeText(wp.name)} (${wp.dist}m)">
                <span class="hud-compass-pip-dot" style="background:${wp.color};"></span>
                <span class="hud-compass-pip-dist">${arrow}${wp.dist}m</span>
            </div>
        `;
    }).join('');

    const spawnOffset = pos.x - spawnX;
    const spawnDir = spawnOffset === 0 ? 'ORIGIN' : (spawnOffset > 0 ? `${spawnOffset}m E` : `${Math.abs(spawnOffset)}m W`);

    bar.innerHTML = `
        <div class="hud-compass-track">
            <span class="hud-compass-cardinal">◀ W</span>
            <div class="hud-compass-ruler">
                <span class="hud-compass-center-tick"></span>
                ${pipsHtml}
            </div>
            <span class="hud-compass-cardinal">E ▶</span>
        </div>
        <div class="hud-compass-meta">
            <span class="text-amber-300 font-bold">${biomeName}</span>
            <span class="text-gray-400">•</span>
            <span class="text-white">X:${pos.x} Y:${pos.y}</span>
            <span class="text-gray-400">•</span>
            <span class="text-cyan-300">${spawnDir}</span>
        </div>
    `;
}

// Map overlay renderer (optional call from rendering/map.js)
export function drawWaypointsOnMap(ctx, mapPanX, mapPanY, tileSize, canvasW, canvasH) {
    if (!ctx) return;
    ensureWaypointsLoaded();
    const cx = canvasW / 2;
    const cy = canvasH / 2;

    for (const wp of waypointsList) {
        const sx = cx + (wp.x - mapPanX) * tileSize;
        const sy = cy + (wp.y - mapPanY) * tileSize;
        if (sx < -40 || sx > canvasW + 40 || sy < -40 || sy > canvasH + 40) continue;

        ctx.save();
        ctx.fillStyle = '#080a0c';
        ctx.fillRect(Math.round(sx) - 5, Math.round(sy) - 5, 10, 10);
        ctx.fillStyle = wp.color || '#fbbf24';
        ctx.fillRect(Math.round(sx) - 4, Math.round(sy) - 4, 8, 8);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(sx) - 1, Math.round(sy) - 1, 2, 2);

        ctx.font = 'bold 12px "VT323", monospace';
        const tw = ctx.measureText(wp.name).width;
        ctx.fillStyle = 'rgba(10, 13, 18, 0.85)';
        ctx.fillRect(Math.round(sx - tw / 2 - 4), Math.round(sy) - 21, tw + 8, 13);
        ctx.fillStyle = wp.color || '#fbbf24';
        ctx.textAlign = 'center';
        ctx.fillText(wp.name, Math.round(sx), Math.round(sy) - 10);
        ctx.restore();
    }
}

if (typeof window !== 'undefined') {
    window.WAYPOINT_COLORS = WAYPOINT_COLORS;
    window.WAYPOINT_ICONS = WAYPOINT_ICONS;
    window.getWaypointsForWorld = getWaypointsForWorld;
    window.exportWaypointsState = exportWaypointsState;
    window.importWaypointsState = importWaypointsState;
    window.createWaypoint = createWaypoint;
    window.createWaypointAtPlayer = createWaypointAtPlayer;
    window.editWaypoint = editWaypoint;
    window.deleteWaypoint = deleteWaypoint;
    window.togglePinWaypoint = togglePinWaypoint;
    window.locateWaypointOnMap = locateWaypointOnMap;
    window.teleportToWaypoint = teleportToWaypoint;
    window.selectWaypointColor = selectWaypointColor;
    window.fillWaypointFromPlayer = fillWaypointFromPlayer;
    window.startEditWaypoint = startEditWaypoint;
    window.cancelWaypointEdit = cancelWaypointEdit;
    window.saveWaypointFromForm = saveWaypointFromForm;
    window.createWaypointFromForm = createWaypointFromForm;
    window.openWaypoints = openWaypoints;
    window.closeWaypoints = closeWaypoints;
    window.toggleWaypoints = toggleWaypoints;
    window.updateHudCompassBar = updateHudCompassBar;
    window.drawWaypointsOnMap = drawWaypointsOnMap;
}
