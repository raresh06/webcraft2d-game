// =============================================================================
// WEBCRAFT 2D - STATS & PERFORMANCE TELEMETRY (js/ui/telemetry.js)
// Compact live HUD Telemetry Overlay [F3] + Career Statistics & Profiler Modal
// =============================================================================

import { showToast } from './toasts.js';
import { releaseMenuFocusToGame } from './standardcomponents.js';

const CAREER_STORAGE_KEY = 'webcraft_career_stats_v1';

export const DEFAULT_CAREER_STATS = {
    blocksMined: 0,
    blocksPlaced: 0,
    mobsDefeated: 0,
    bossesDefeated: 0,
    itemsCrafted: 0,
    tectoniteForged: 0,
    bountiesCompleted: 0,
    biomesDiscoveredCount: 0,
    deepestDepthY: 0,
    distanceWalkedTiles: 0,
    deaths: 0,
    playtimeSeconds: 0
};

let careerStats = loadCareerStats();
let telemetryOverlayVisible = false;
let currentTelemetryTab = 'live';
let sessionStartMs = 0;
let lastTrackedTileX = null;
let lastHudTickAt = 0;
let lastSessionTickAt = 0;

function loadCareerStats() {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_CAREER_STATS };
    try {
        const raw = localStorage.getItem(CAREER_STORAGE_KEY);
        if (raw) {
            return { ...DEFAULT_CAREER_STATS, ...JSON.parse(raw) };
        }
    } catch (e) {}
    return { ...DEFAULT_CAREER_STATS };
}

function saveCareerStats() {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(careerStats));
        }
    } catch (e) {}
}

export function getCareerStats() {
    return { ...careerStats };
}

export function recordCareerStat(key, delta = 1) {
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_CAREER_STATS, key)) return;
    const amt = Number(delta);
    if (!Number.isFinite(amt)) return;
    careerStats[key] = Math.max(0, (careerStats[key] || 0) + amt);
    saveCareerStats();
}

export function setCareerStatMax(key, val) {
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_CAREER_STATS, key)) return;
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    if (num > (careerStats[key] || 0)) {
        careerStats[key] = Math.floor(num);
        saveCareerStats();
    }
}

export function resetCareerStats() {
    if (typeof confirm === 'function' && !confirm('Reset all lifetime career statistics?')) return;
    careerStats = { ...DEFAULT_CAREER_STATS };
    saveCareerStats();
    renderTelemetryDashboard();
    showToast('Career statistics reset.');
}

export function exportCareerStats() {
    return { ...careerStats };
}

export function loadCareerStatsFromData(data) {
    if (!data || typeof data !== 'object') return;
    careerStats = { ...DEFAULT_CAREER_STATS, ...data };
    saveCareerStats();
}

export function startSessionTimer() {
    sessionStartMs = Date.now();
    lastSessionTickAt = sessionStartMs;
    lastTrackedTileX = null;
}

export function getSessionDurationSeconds() {
    if (!sessionStartMs) return 0;
    return Math.max(0, Math.floor((Date.now() - sessionStartMs) / 1000));
}

export function formatDurationCompact(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
    return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

export function isTelemetryOverlayEnabled() {
    return telemetryOverlayVisible;
}

export function toggleTelemetryOverlay(forceState) {
    telemetryOverlayVisible = typeof forceState === 'boolean' ? forceState : !telemetryOverlayVisible;
    const el = document.getElementById('hud-telemetry-overlay');
    if (el) el.classList.toggle('hidden', !telemetryOverlayVisible);

    // Sync Settings & Modal toggle buttons
    if (typeof window !== 'undefined') {
        window.telemetryOverlayEnabled = telemetryOverlayVisible;
        if (window.UIComponents && typeof window.UIComponents.updateToggleBtnState === 'function') {
            window.UIComponents.updateToggleBtnState('btn-toggle-telemetry-overlay', telemetryOverlayVisible);
            window.UIComponents.updateToggleBtnState('btn-telemetry-toggle-hud', telemetryOverlayVisible, 'HUD Overlay: ON', 'HUD Overlay: OFF');
        }
    }
    if (telemetryOverlayVisible) {
        updateTelemetryOverlay(true);
    }
}

function readLiveMetricsSnapshot() {
    const fallback = {
        fps: (typeof window !== 'undefined' && Number.isFinite(window.currentFps)) ? Math.round(window.currentFps) : 60,
        frameMs: (typeof window !== 'undefined' && Number.isFinite(window.frameDeltaMs)) ? window.frameDeltaMs : 16.6,
        updateMs: 0,
        renderMs: 0,
        lightingMs: 0,
        particles: (typeof window !== 'undefined' && Array.isArray(window.particles)) ? window.particles.length : 0,
        entities: (typeof window !== 'undefined' && Array.isArray(window.entities)) ? window.entities.length : 0,
        chunksRendered: 0,
        memoryMB: null
    };

    if (typeof window !== 'undefined' && typeof window.getPerformanceMetrics === 'function') {
        try {
            const m = window.getPerformanceMetrics();
            if (m && typeof m === 'object') {
                return { ...fallback, ...m };
            }
        } catch (e) {}
    }

    if (typeof performance !== 'undefined' && performance.memory && Number.isFinite(performance.memory.usedJSHeapSize)) {
        fallback.memoryMB = +(performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1);
    }
    return fallback;
}

export function getActiveBiomeAndWeather() {
    let biomeKey = 'plains';
    let px = 0, py = 0;
    const p = (typeof window !== 'undefined') ? window.player : null;
    const ts = (typeof window !== 'undefined' && window.TILE_SIZE) ? window.TILE_SIZE : 40;

    if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) {
        px = Math.floor((p.x + (p.width || 24) / 2) / ts);
        py = Math.floor((p.y + (p.height || 48) / 2) / ts);
        if (typeof window.getActiveBiomeAt === 'function') {
            biomeKey = window.getActiveBiomeAt(px) || 'plains';
        } else if (Array.isArray(window.worldBiomes) && window.worldBiomes[px]) {
            biomeKey = window.worldBiomes[px];
        }
    }

    let weatherLabel = 'Clear';
    if (typeof window !== 'undefined' && window.weatherSystem) {
        const ws = window.weatherSystem;
        weatherLabel = ws.currentWeather || ws.state || ws.activeWeather || 'Clear';
    }
    return { biomeKey, px, py, weatherLabel };
}

export function updateTelemetryOverlay(force = false) {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    const nowMs = Date.now();
    const perfNow = typeof performance !== 'undefined' ? performance.now() : nowMs;
    // Track player walking distance & session playtime once per second when playing
    if (window.STATE === 'PLAYING') {
        if (!sessionStartMs) startSessionTimer();
        if (nowMs - lastSessionTickAt >= 1000) {
            const secDelta = Math.floor((nowMs - lastSessionTickAt) / 1000);
            if (secDelta > 0) {
                lastSessionTickAt += secDelta * 1000;
                careerStats.playtimeSeconds = (careerStats.playtimeSeconds || 0) + secDelta;
            }
            const p = window.player;
            const ts = window.TILE_SIZE || 40;
            if (p && Number.isFinite(p.x)) {
                const tx = Math.floor(p.x / ts);
                const ty = Math.floor(p.y / ts);
                if (lastTrackedTileX !== null) {
                    const dx = Math.abs(tx - lastTrackedTileX);
                    if (dx > 0 && dx < 25) {
                        careerStats.distanceWalkedTiles = (careerStats.distanceWalkedTiles || 0) + dx;
                    }
                }
                lastTrackedTileX = tx;
                if (ty > (careerStats.deepestDepthY || 0)) {
                    careerStats.deepestDepthY = ty;
                }
            }
            if ((careerStats.playtimeSeconds % 10) === 0) saveCareerStats();
        }
    }

    if (!force && perfNow - lastHudTickAt < 200) return;
    lastHudTickAt = perfNow;

    if (!telemetryOverlayVisible) return;

    const overlay = document.getElementById('hud-telemetry-overlay');
    if (!overlay || overlay.classList.contains('hidden')) return;

    const metrics = readLiveMetricsSnapshot();
    const { biomeKey, px, py, weatherLabel } = getActiveBiomeAndWeather();
    const biomeName = window.BIOME_DISPLAY_META?.[biomeKey]?.name || biomeKey;

    const setEl = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerText = text;
    };

    const fpsVal = Math.round(metrics.fps || 0);
    const fpsEl = document.getElementById('tele-fps');
    if (fpsEl) {
        fpsEl.innerText = String(fpsVal);
        fpsEl.style.color = fpsVal >= 55 ? '#4ade80' : (fpsVal >= 35 ? '#fbbf24' : '#f87171');
    }

    setEl('tele-frame-ms', `(${Number(metrics.frameMs || 0).toFixed(1)}ms)`);
    setEl('tele-breakdown', `Upd ${Number(metrics.updateMs || 0).toFixed(1)}ms | Ren ${Number(metrics.renderMs || 0).toFixed(1)}ms | Lgt ${Number(metrics.lightingMs || 0).toFixed(1)}ms`);
    setEl('tele-entities', `${metrics.entities ?? 0} (${metrics.particles ?? 0} ptcl)`);
    setEl('tele-chunks', String(metrics.chunksRendered ?? '-'));
    setEl('tele-biome', biomeName);
    setEl('tele-coords', `X: ${px}, Y: ${py}`);
    setEl('tele-weather', weatherLabel);
    setEl('tele-memory', metrics.memoryMB ? `${metrics.memoryMB} MB` : 'N/A');

    // Also refresh telemetry modal live tab if open
    const modal = document.getElementById('telemetry-modal');
    if (modal && !modal.classList.contains('hidden') && currentTelemetryTab === 'live') {
        renderTelemetryDashboard();
    }
}

export function switchTelemetryTab(tab) {
    currentTelemetryTab = tab === 'career' ? 'career' : 'live';
    const liveBtn = document.getElementById('telemetry-tab-live');
    const careerBtn = document.getElementById('telemetry-tab-career');
    if (liveBtn) liveBtn.classList.toggle('active', currentTelemetryTab === 'live');
    if (careerBtn) careerBtn.classList.toggle('active', currentTelemetryTab === 'career');

    const liveGrid = document.getElementById('telemetry-live-grid');
    const careerGrid = document.getElementById('telemetry-career-grid');
    if (liveGrid) liveGrid.classList.toggle('hidden', currentTelemetryTab !== 'live');
    if (careerGrid) careerGrid.classList.toggle('hidden', currentTelemetryTab !== 'career');

    renderTelemetryDashboard();
}

export function renderTelemetryDashboard() {
    const liveGrid = document.getElementById('telemetry-live-grid');
    const careerGrid = document.getElementById('telemetry-career-grid');
    const m = readLiveMetricsSnapshot();
    const { biomeKey, px, py, weatherLabel } = getActiveBiomeAndWeather();
    const biomeName = window.BIOME_DISPLAY_META?.[biomeKey]?.name || biomeKey;
    const perfMode = !!(typeof window !== 'undefined' && window.performanceMode);

    if (liveGrid) {
        const cards = [
            { label: 'Frame Rate', value: `${Math.round(m.fps || 0)} FPS`, sub: `Frame Budget: ${Number(m.frameMs || 16.6).toFixed(2)} ms`, accent: m.fps >= 55 ? '#4ade80' : '#fbbf24' },
            { label: 'Simulation Step', value: `${Number(m.updateMs || 0).toFixed(2)} ms`, sub: `Lighting BFS: ${Number(m.lightingMs || 0).toFixed(2)} ms`, accent: '#38bdf8' },
            { label: 'Canvas Render', value: `${Number(m.renderMs || 0).toFixed(2)} ms`, sub: `Chunks Visible: ${m.chunksRendered ?? 0}`, accent: '#22d3ee' },
            { label: 'Active World Objects', value: `${m.entities ?? 0} Entities`, sub: `Pooled Particles: ${m.particles ?? 0}`, accent: '#f59e0b' },
            { label: 'Current Location', value: `${px}, ${py}`, sub: `Biome: ${biomeName} • ${weatherLabel}`, accent: '#34d399' },
            { label: 'Engine Profile', value: perfMode ? 'PERFORMANCE' : (window.graphicsMode || 'advanced').toUpperCase(), sub: m.memoryMB ? `JS Heap: ${m.memoryMB} MB` : `Session: ${formatDurationCompact(getSessionDurationSeconds())}`, accent: '#fbbf24' }
        ];
        liveGrid.innerHTML = cards.map(c => `
            <div class="telemetry-stat-card">
                <div class="text-xs text-gray-400 font-['VT323'] uppercase tracking-wider">${c.label}</div>
                <div class="text-3xl font-bold font-['VT323'] leading-tight my-0.5" style="color:${c.accent};">${c.value}</div>
                <div class="text-sm text-gray-300 font-['VT323'] truncate">${c.sub}</div>
            </div>
        `).join('');
    }

    if (careerGrid) {
        const s = getCareerStats();
        const items = [
            { label: 'Blocks Excavated',   value: s.blocksMined.toLocaleString(),        color: '#38bdf8' },
            { label: 'Blocks Constructed', value: s.blocksPlaced.toLocaleString(),       color: '#fbbf24' },
            { label: 'Hostiles Defeated',  value: s.mobsDefeated.toLocaleString(),       color: '#f87171' },
            { label: 'Bosses Vanquished',  value: s.bossesDefeated.toLocaleString(),     color: '#fb923c' },
            { label: 'Items Crafted',      value: s.itemsCrafted.toLocaleString(),       color: '#4ade80' },
            { label: 'Tectonite Forged',   value: s.tectoniteForged.toLocaleString(),    color: '#22d3ee' },
            { label: 'Bounties Claimed',   value: s.bountiesCompleted.toLocaleString(),  color: '#facc15' },
            { label: 'Biomes Surveyed',    value: `${Math.min(12, s.biomesDiscoveredCount)} / 12`, color: '#34d399' },
            { label: 'Deepest Depth Y',    value: `Y: ${s.deepestDepthY}`,               color: '#94a3b8' },
            { label: 'Distance Traversed', value: `${s.distanceWalkedTiles.toLocaleString()}m`, color: '#60a5fa' },
            { label: 'Lifetime Playtime',  value: formatDurationCompact(s.playtimeSeconds), color: '#e2e8f0' },
            { label: 'Session Duration',   value: formatDurationCompact(getSessionDurationSeconds()), color: '#a3e635' }
        ];
        careerGrid.innerHTML = items.map(it => `
            <div class="telemetry-stat-card">
                <div class="text-xs text-gray-400 font-['VT323'] uppercase tracking-wider">${it.label}</div>
                <div class="text-2xl font-bold font-['VT323'] leading-tight mt-0.5" style="color:${it.color};">${it.value}</div>
            </div>
        `).join('');
    }

    if (typeof window !== 'undefined' && window.UIComponents) {
        window.UIComponents.updateToggleBtnState('btn-telemetry-toggle-hud', telemetryOverlayVisible, 'HUD Overlay: ON', 'HUD Overlay: OFF');
    }
}

export function openTelemetryModal(tab = 'live') {
    const modal = document.getElementById('telemetry-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    switchTelemetryTab(tab);
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('click', { vol: 0.7 });
    }
}

export function closeTelemetryModal() {
    const modal = document.getElementById('telemetry-modal');
    if (modal) modal.classList.add('hidden');
    releaseMenuFocusToGame();
}

export function toggleTelemetryModal() {
    const modal = document.getElementById('telemetry-modal');
    if (!modal) return;
    if (modal.classList.contains('hidden')) openTelemetryModal();
    else closeTelemetryModal();
}

if (typeof window !== 'undefined') {
    window.getCareerStats = getCareerStats;
    window.recordCareerStat = recordCareerStat;
    window.setCareerStatMax = setCareerStatMax;
    window.resetCareerStats = resetCareerStats;
    window.exportCareerStats = exportCareerStats;
    window.loadCareerStatsFromData = loadCareerStatsFromData;
    window.startSessionTimer = startSessionTimer;
    window.getSessionDurationSeconds = getSessionDurationSeconds;
    window.formatDurationCompact = formatDurationCompact;
    window.isTelemetryOverlayEnabled = isTelemetryOverlayEnabled;
    window.toggleTelemetryOverlay = toggleTelemetryOverlay;
    window.updateTelemetryOverlay = updateTelemetryOverlay;
    window.switchTelemetryTab = switchTelemetryTab;
    window.renderTelemetryDashboard = renderTelemetryDashboard;
    window.openTelemetryModal = openTelemetryModal;
    window.closeTelemetryModal = closeTelemetryModal;
    window.toggleTelemetryModal = toggleTelemetryModal;
}
