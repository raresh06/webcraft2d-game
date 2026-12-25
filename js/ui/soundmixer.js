// =============================================================================
// WEBCRAFT 2D - HUD POLISH & AUDIO MIXER (js/ui/soundmixer.js)
// Multi-channel Audio Mixer drawer, Biome Entry Banner, Timed Status Buff Bar,
// and Inventory Quick-Sort / Quick-Stack UI actions.
// =============================================================================

import { showToast } from './toasts.js';
import { updateToggleBtnState, releaseMenuFocusToGame } from './standardcomponents.js';

const STORAGE_KEY = 'webcraft_audio_mixer_v1';

export const BIOME_DISPLAY_META = {
    plains:    { name: 'Emerald Plains',        sub: 'Temperate Meadow • Safe Settlement',       accent: '#4ade80' },
    forest:    { name: 'Oak Woodland',          sub: 'Dense Timber Canopy • Wildlife Rich',      accent: '#22c55e' },
    village:   { name: 'Frontier Village',      sub: 'Outpost Cottages • Irrigated Farmland',    accent: '#fbbf24' },
    jungle:    { name: 'Tropical Jungle',       sub: 'Towering Canopy & Wild Melons',            accent: '#10b981' },
    desert:    { name: 'Scorching Desert',      sub: 'Arid Dunes • Beware Burrowing Scorpions',  accent: '#f59e0b' },
    snow:      { name: 'Frostpine Taiga',       sub: 'Sub-Zero Snowfields & Evergreen Pines',    accent: '#7dd3fc' },
    mountains: { name: 'Alpine Crags',          sub: 'High Altitude Peaks & Emerald Veins',      accent: '#94a3b8' },
    volcano:   { name: 'Volcanic Caldera',      sub: 'Extreme Thermal Zone • Basalt & Magma',    accent: '#f97316' },
    sakura:    { name: 'Cherry Blossom Grove',  sub: 'Sakura Petals • Serene Springs',           accent: '#f472b6' },
    swamp:     { name: 'Mangrove Marsh',        sub: 'Murky Wetlands • Bog Slimes & Fireflies',  accent: '#84cc16' },
    mesa:      { name: 'Red Rock Canyon',       sub: 'Terracotta Plateaus • Rich Shallow Gold',  accent: '#ea580c' },
    fungal:    { name: 'Giant Mushroom Island', sub: 'Mycelium Sanctuary • Hostile-Free Zone',   accent: '#22d3ee' }
};

const DEFAULT_MIXER_STATE = {
    master: 0.8,
    music: 0.7,
    sfx: 0.8,
    ambient: 0.65,
    muted: { master: false, music: false, sfx: false, ambient: false },
    footstepsEnabled: true,
    weatherAudioEnabled: true
};

let mixerState = loadMixerState();
let lastBannerBiome = null;
let lastBannerAt = 0;
let bannerHideTimer = null;
let lastBuffFingerprint = '';

function loadMixerState() {
    if (typeof localStorage === 'undefined') return structuredCloneFallback(DEFAULT_MIXER_STATE);
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                master: clamp01(parsed.master ?? 0.8),
                music: clamp01(parsed.music ?? 0.7),
                sfx: clamp01(parsed.sfx ?? 0.8),
                ambient: clamp01(parsed.ambient ?? 0.65),
                muted: {
                    master: !!parsed.muted?.master,
                    music: !!parsed.muted?.music,
                    sfx: !!parsed.muted?.sfx,
                    ambient: !!parsed.muted?.ambient
                },
                footstepsEnabled: parsed.footstepsEnabled !== false,
                weatherAudioEnabled: parsed.weatherAudioEnabled !== false
            };
        }
    } catch (e) {}
    return structuredCloneFallback(DEFAULT_MIXER_STATE);
}

function structuredCloneFallback(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function clamp01(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0.8;
    return Math.max(0, Math.min(1, n));
}

function saveMixerState() {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(mixerState));
        }
    } catch (e) {}
    applyMixerToEngine();
}

export function applyMixerToEngine() {
    if (typeof window === 'undefined') return;
    const masterMuted = mixerState.muted.master;
    window.masterVolume = masterMuted ? 0 : mixerState.master;
    window.musicVolume = (masterMuted || mixerState.muted.music) ? 0 : mixerState.music;
    window.sfxVolume = (masterMuted || mixerState.muted.sfx) ? 0 : mixerState.sfx;
    window.ambientVolume = (masterMuted || mixerState.muted.ambient) ? 0 : mixerState.ambient;
    window.isAudioMuted = masterMuted;
    window.footstepsEnabled = mixerState.footstepsEnabled;
    window.weatherAudioEnabled = mixerState.weatherAudioEnabled;

    if (window.jukebox && typeof window.jukebox.setVolume === 'function') {
        try {
            window.jukebox.setVolume(window.masterVolume * window.musicVolume);
        } catch (e) {}
    } else if (window.jukebox && window.jukebox.audio) {
        try {
            window.jukebox.audio.volume = Math.max(0, Math.min(1, window.masterVolume * window.musicVolume));
        } catch (e) {}
    }
}

export function getAudioMixerState() {
    return structuredCloneFallback(mixerState);
}

export function renderSoundMixerUI() {
    const channels = ['master', 'music', 'sfx', 'ambient'];
    channels.forEach(ch => {
        const slider = document.getElementById(`mixer-slider-${ch}`);
        const badge = document.getElementById(`mixer-badge-${ch}`);
        const muteBtn = document.getElementById(`mixer-mute-${ch}`);
        const pct = Math.round((mixerState[ch] ?? 0.8) * 100);
        const isMuted = !!mixerState.muted[ch];

        if (slider) slider.value = String(pct);
        if (badge) badge.innerText = isMuted ? 'MUTED' : `${pct}%`;
        if (muteBtn) {
            updateToggleBtnState(muteBtn, !isMuted, 'ACTIVE', 'MUTED');
        }
    });

    updateToggleBtnState('mixer-toggle-footsteps', mixerState.footstepsEnabled);
    updateToggleBtnState('mixer-toggle-weather-sfx', mixerState.weatherAudioEnabled);
}

export function openSoundMixer() {
    const modal = document.getElementById('sound-mixer-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    renderSoundMixerUI();
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('click', { vol: 0.7 });
    }
}

export function closeSoundMixer() {
    const modal = document.getElementById('sound-mixer-modal');
    if (modal) modal.classList.add('hidden');
    releaseMenuFocusToGame();
}

export function toggleSoundMixer() {
    const modal = document.getElementById('sound-mixer-modal');
    if (!modal) return;
    if (modal.classList.contains('hidden')) openSoundMixer();
    else closeSoundMixer();
}

export function setAudioChannelVolume(channel, percentVal) {
    if (!['master', 'music', 'sfx', 'ambient'].includes(channel)) return;
    const pct = Math.max(0, Math.min(100, Number(percentVal) || 0));
    mixerState[channel] = pct / 100;
    if (pct > 0 && mixerState.muted[channel]) {
        mixerState.muted[channel] = false;
    }
    saveMixerState();
    renderSoundMixerUI();

    // Sync legacy Settings audio sliders when Master/SFX change
    if (channel === 'master') {
        const s = document.getElementById('slider-master-vol');
        const b = document.getElementById('badge-master-vol');
        if (s) s.value = String(pct);
        if (b) b.innerText = `${pct}%`;
    } else if (channel === 'sfx') {
        const s = document.getElementById('slider-sfx-vol');
        const b = document.getElementById('badge-sfx-vol');
        if (s) s.value = String(pct);
        if (b) b.innerText = `${pct}%`;
    }
}

export function toggleAudioChannelMute(channel) {
    if (!['master', 'music', 'sfx', 'ambient'].includes(channel)) return;
    mixerState.muted[channel] = !mixerState.muted[channel];
    saveMixerState();
    renderSoundMixerUI();
}

export function toggleWeatherAudio() {
    mixerState.weatherAudioEnabled = !mixerState.weatherAudioEnabled;
    saveMixerState();
    renderSoundMixerUI();
}

export function toggleMixerFootsteps() {
    mixerState.footstepsEnabled = !mixerState.footstepsEnabled;
    saveMixerState();
    renderSoundMixerUI();
}

// --- Biome Entry Banner ---

export function triggerBiomeEntryBanner(biomeKey) {
    if (!biomeKey || typeof document === 'undefined') return;
    const key = String(biomeKey).toLowerCase();
    const now = Date.now();
    if (key === lastBannerBiome && now - lastBannerAt < 18000) return;
    if (now - lastBannerAt < 2500) return;

    lastBannerBiome = key;
    lastBannerAt = now;

    const meta = BIOME_DISPLAY_META[key] || {
        name: key.charAt(0).toUpperCase() + key.slice(1),
        sub: 'Frontier Survey Sector',
        accent: '#ffd34d'
    };

    const banner = document.getElementById('hud-biome-banner');
    const titleEl = document.getElementById('hud-biome-banner-title');
    const subEl = document.getElementById('hud-biome-banner-sub');
    if (banner && titleEl) {
        titleEl.innerText = meta.name;
        titleEl.style.color = meta.accent;
        if (subEl) subEl.innerText = meta.sub;
        banner.style.borderColor = meta.accent;
        banner.classList.remove('hidden', 'dismissing');
        banner.classList.add('active');

        if (bannerHideTimer) clearTimeout(bannerHideTimer);
        bannerHideTimer = setTimeout(() => {
            banner.classList.add('dismissing');
            setTimeout(() => {
                banner.classList.add('hidden');
                banner.classList.remove('active', 'dismissing');
            }, 350);
        }, 3200);
    }

    if (typeof window !== 'undefined') {
        if (typeof window.onBiomeVisited === 'function') {
            try { window.onBiomeVisited(key); } catch (e) {}
        }
        if (typeof window.onCodexDiscover === 'function') {
            try { window.onCodexDiscover('biomes', key); } catch (e) {}
        }
        if (typeof window.onQuestEvent === 'function') {
            try { window.onQuestEvent('visit_biome', key, 1); } catch (e) {}
        }
    }
}

export function resetBiomeBannerHistory() {
    lastBannerBiome = null;
    lastBannerAt = 0;
}

// --- Timed Status Buff Pills (#hud-buff-bar) ---

const BUFF_STYLE_MAP = {
    speed:           { label: 'Swiftness',       color: '#38bdf8', short: 'SPD' },
    haste:           { label: 'Mining Haste',    color: '#fbbf24', short: 'HST' },
    fire_resistance: { label: 'Thermal Shield',  color: '#f97316', short: 'FIR' },
    night_vision:    { label: 'Optic Vision',    color: '#22d3ee', short: 'VIS' },
    regeneration:    { label: 'Vital Regen',     color: '#4ade80', short: 'REG' },
    tectonic_shield: { label: 'Tectonic Ward',   color: '#06b6d4', short: 'SHD' }
};

function getBuffSvg(id, color) {
    return `<svg viewBox="0 0 12 12" width="12" height="12" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="3" y="1" width="6" height="2" fill="#94a3b8"/><rect x="4" y="3" width="4" height="2" fill="#cbd5e1"/><rect x="2" y="5" width="8" height="6" fill="${color}"/><rect x="3" y="6" width="2" height="2" fill="#ffffff"/></svg>`;
}

export function updateHudBuffBar() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const bar = document.getElementById('hud-buff-bar');
    if (!bar) return;

    const p = window.player;
    if (!p || window.STATE !== 'PLAYING') {
        if (lastBuffFingerprint !== '') {
            lastBuffFingerprint = '';
            bar.innerHTML = '';
            bar.classList.add('hidden');
        }
        return;
    }

    let buffs = [];
    if (typeof p.getActiveBuffs === 'function') {
        try { buffs = p.getActiveBuffs() || []; } catch (e) { buffs = []; }
    } else if (p.statusBuffs && typeof p.statusBuffs === 'object') {
        Object.entries(p.statusBuffs).forEach(([id, entry]) => {
            const ticks = typeof entry === 'number' ? entry : (entry?.remainingTicks || 0);
            if (ticks > 0) {
                buffs.push({
                    id,
                    label: BUFF_STYLE_MAP[id]?.label || id,
                    remainingSeconds: Math.ceil(ticks / 60),
                    color: BUFF_STYLE_MAP[id]?.color || '#38bdf8'
                });
            }
        });
    }

    if (!buffs.length) {
        if (lastBuffFingerprint !== '') {
            lastBuffFingerprint = '';
            bar.innerHTML = '';
            bar.classList.add('hidden');
        }
        return;
    }

    const fp = buffs.map(b => `${b.id}:${Math.ceil(b.remainingSeconds || 0)}`).join('|');
    if (fp === lastBuffFingerprint) return;
    lastBuffFingerprint = fp;

    bar.classList.remove('hidden');
    bar.innerHTML = buffs.map(b => {
        const style = BUFF_STYLE_MAP[b.id] || { label: b.label || b.id, color: b.color || '#38bdf8' };
        const secs = Math.max(0, Math.ceil(b.remainingSeconds || 0));
        const mins = Math.floor(secs / 60);
        const rem = String(secs % 60).padStart(2, '0');
        return `
            <div class="hud-buff-pill" style="border-color: ${style.color};" title="${style.label} (${mins}:${rem})">
                ${getBuffSvg(b.id, style.color)}
                <span class="font-['VT323'] text-sm font-bold text-white leading-none">${style.label}</span>
                <span class="font-mono text-[11px] font-bold leading-none" style="color:${style.color};">${mins}:${rem}</span>
            </div>
        `;
    }).join('');
}

// --- Inventory Quick-Sort & Quick-Stack ---

export function quickSortInventoryUI() {
    if (typeof window === 'undefined') return;
    if (typeof window.sortPlayerInventory === 'function') {
        window.sortPlayerInventory();
    } else if (Array.isArray(window.inventory)) {
        const inv = window.inventory;
        const storage = inv.slice(9, 27).filter(Boolean);
        // Merge stacks cleanly where stackable (>1)
        const merged = [];
        for (const item of storage) {
            const maxStack = (typeof window.getItemMaxStack === 'function') ? window.getItemMaxStack(item.id) : 64;
            if (maxStack > 1 && item.durability === undefined) {
                let remaining = item.count || 1;
                for (const m of merged) {
                    if (m.id === item.id && m.count < maxStack && !m.customName) {
                        const add = Math.min(maxStack - m.count, remaining);
                        m.count += add;
                        remaining -= add;
                        if (remaining <= 0) break;
                    }
                }
                if (remaining > 0) merged.push({ ...item, count: remaining });
            } else {
                merged.push(item);
            }
        }
        merged.sort((a, b) => (a.id - b.id) || ((b.count || 1) - (a.count || 1)));
        for (let i = 9; i < 27; i++) {
            inv[i] = merged[i - 9] || null;
        }
    }

    if (typeof window.playSound === 'function') window.playSound('pop', { vol: 0.7 });
    if (typeof window.updateUI === 'function') window.updateUI();
    showToast('Backpack sorted!');
}

export function quickStackChestUI() {
    if (typeof window === 'undefined') return;
    if (typeof window.quickStackToChest === 'function') {
        window.quickStackToChest();
    } else if (window.openedChest && window.openedChest.chest && Array.isArray(window.inventory)) {
        const chestItems = window.openedChest.chest.items;
        const inv = window.inventory;
        const chestIds = new Set(chestItems.filter(Boolean).map(i => i.id));
        let movedAny = false;
        for (let i = 9; i < 27; i++) {
            const item = inv[i];
            if (!item || !chestIds.has(item.id)) continue;
            if (typeof window.moveItemToContainer === 'function') {
                window.moveItemToContainer(item, chestItems, 0, window.openedChest.size || chestItems.length);
                if (item.count <= 0) inv[i] = null;
                movedAny = true;
            }
        }
        if (movedAny && typeof window.syncChest === 'function') {
            window.syncChest(window.openedChest.key);
        }
    }
    if (typeof window.playSound === 'function') window.playSound('pop', { vol: 0.7 });
    if (typeof window.updateUI === 'function') window.updateUI();
    showToast('Quick-stacked matching items to chest!');
}

// Init on load
applyMixerToEngine();

if (typeof window !== 'undefined') {
    window.BIOME_DISPLAY_META = BIOME_DISPLAY_META;
    window.getAudioMixerState = getAudioMixerState;
    window.applyMixerToEngine = applyMixerToEngine;
    window.openSoundMixer = openSoundMixer;
    window.closeSoundMixer = closeSoundMixer;
    window.toggleSoundMixer = toggleSoundMixer;
    window.setAudioChannelVolume = setAudioChannelVolume;
    window.toggleAudioChannelMute = toggleAudioChannelMute;
    window.toggleWeatherAudio = toggleWeatherAudio;
    window.toggleMixerFootsteps = toggleMixerFootsteps;
    window.triggerBiomeEntryBanner = triggerBiomeEntryBanner;
    window.resetBiomeBannerHistory = resetBiomeBannerHistory;
    window.updateHudBuffBar = updateHudBuffBar;
    window.quickSortInventoryUI = quickSortInventoryUI;
    window.quickStackChestUI = quickStackChestUI;
}
