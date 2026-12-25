// =============================================================================
// WEBCRAFT 2D - QUEST & BOUNTY BOARD (js/ui/bounties.js)
// Daily & rotating Exploration, Mining, Combat, and Farming contracts with
// live progress tracking, rerolls, and claimable Emerald + Tectonite rewards.
// =============================================================================

import { IDS } from '../core/constants.js';
import { getPixelEmeraldSvg, getPixelIconSvg } from '../icons/pixelicons.js';
import { showToast } from './toasts.js';
import { releaseMenuFocusToGame } from './standardcomponents.js';

const BOUNTIES_STORAGE_KEY = 'webcraft_bounties_v1';
const FREE_DAILY_REROLLS = 2;
const PAID_REROLL_COST = 15;

export const BOUNTY_POOL = [
    // EXPLORATION
    { id: 'b_exp_volcano', category: 'exploration', tier: 'Frontier', title: 'Caldera Survey', desc: 'Step foot into a Volcanic Caldera biome.', type: 'visit_biome', targets: ['volcano'], target: 1, rewardEmeralds: 45, rewardTectonite: 2 },
    { id: 'b_exp_sakura',  category: 'exploration', tier: 'Standard', title: 'Blossom Trail', desc: 'Discover a serene Cherry Blossom Grove.', type: 'visit_biome', targets: ['sakura'], target: 1, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_exp_swamp',   category: 'exploration', tier: 'Standard', title: 'Marsh Reconnaissance', desc: 'Explore the misty Mangrove Marsh.', type: 'visit_biome', targets: ['swamp'], target: 1, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_exp_mesa',    category: 'exploration', tier: 'Frontier', title: 'Red Canyon Chart', desc: 'Survey the terracotta spires of Red Rock Canyon.', type: 'visit_biome', targets: ['mesa'], target: 1, rewardEmeralds: 40, rewardTectonite: 2 },
    { id: 'b_exp_fungal',  category: 'exploration', tier: 'Elite',    title: 'Mycelium Expedition', desc: 'Reach the rare Giant Mushroom Island.', type: 'visit_biome', targets: ['fungal'], target: 1, rewardEmeralds: 60, rewardTectonite: 3 },
    { id: 'b_exp_village', category: 'exploration', tier: 'Standard', title: 'Outpost Liaison', desc: 'Visit a Frontier Village settlement.', type: 'visit_biome', targets: ['village'], target: 1, rewardEmeralds: 30, rewardTectonite: 1 },
    { id: 'b_exp_jungle',  category: 'exploration', tier: 'Standard', title: 'Canopy Pathfinder', desc: 'Chart the Tropical Jungle biome.', type: 'visit_biome', targets: ['jungle'], target: 1, rewardEmeralds: 35, rewardTectonite: 1 },

    // MINING
    { id: 'b_min_stone',   category: 'mining', tier: 'Standard', title: 'Quarry Shift', desc: 'Excavate 40 Stone or Cobblestone blocks.', type: 'mine_block', targets: () => [IDS.STONE, IDS.COBBLESTONE, IDS.BASALT].filter(Boolean), target: 40, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_min_iron',    category: 'mining', tier: 'Standard', title: 'Ferrous Vein', desc: 'Mine 12 Iron Ore blocks.', type: 'mine_block', targets: () => [IDS.IRON_ORE], target: 12, rewardEmeralds: 40, rewardTectonite: 1 },
    { id: 'b_min_gold',    category: 'mining', tier: 'Frontier', title: 'Canyon Gold Rush', desc: 'Mine 8 Gold Ore veins.', type: 'mine_block', targets: () => [IDS.GOLD_ORE], target: 8, rewardEmeralds: 50, rewardTectonite: 2 },
    { id: 'b_min_diamond', category: 'mining', tier: 'Elite',    title: 'Deep Core Diamonds', desc: 'Extract 3 Diamond Ore blocks from deep strata.', type: 'mine_block', targets: () => [IDS.DIAMOND_ORE], target: 3, rewardEmeralds: 70, rewardTectonite: 3 },
    { id: 'b_min_emerald', category: 'mining', tier: 'Elite',    title: 'Emerald Strike', desc: 'Mine 4 Emerald Ore veins.', type: 'mine_block', targets: () => [IDS.EMERALD_ORE], target: 4, rewardEmeralds: 65, rewardTectonite: 3 },
    { id: 'b_min_coal',    category: 'mining', tier: 'Standard', title: 'Boiler Fuel', desc: 'Mine 16 Coal Ore or Sulfur Ore blocks.', type: 'mine_block', targets: () => [IDS.COAL_ORE, IDS.SULFUR_ORE].filter(Boolean), target: 16, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_min_smelt',   category: 'mining', tier: 'Frontier', title: 'Smelting Quota', desc: 'Smelt 10 Iron or Gold Ingots.', type: 'smelt_item', targets: () => [IDS.IRON_INGOT, IDS.GOLD_INGOT], target: 10, rewardEmeralds: 45, rewardTectonite: 2 },

    // COMBAT
    { id: 'b_cmb_hostile', category: 'combat', tier: 'Standard', title: 'Perimeter Patrol', desc: 'Defeat 6 hostile monsters of any kind.', type: 'slay_monster', targets: null, target: 6, rewardEmeralds: 45, rewardTectonite: 1 },
    { id: 'b_cmb_creeper', category: 'combat', tier: 'Frontier', title: 'Blast Defusal', desc: 'Neutralize 3 Creepers before detonation.', type: 'slay_monster', targets: ['Creeper'], target: 3, rewardEmeralds: 55, rewardTectonite: 2 },
    { id: 'b_cmb_scorp',   category: 'combat', tier: 'Frontier', title: 'Arid Exterminator', desc: 'Eliminate 4 Desert Scorpions or Canyon Vipers.', type: 'slay_monster', targets: ['Scorpion', 'CanyonViper', 'Viper'], target: 4, rewardEmeralds: 50, rewardTectonite: 2 },
    { id: 'b_cmb_volcano', category: 'combat', tier: 'Elite',    title: 'Thermal Purge', desc: 'Defeat 3 Magma Beetles or Obsidian Brutes.', type: 'slay_monster', targets: ['MagmaBeetle', 'ObsidianBrute'], target: 3, rewardEmeralds: 65, rewardTectonite: 3 },
    { id: 'b_cmb_swamp',   category: 'combat', tier: 'Standard', title: 'Slime Clearance', desc: 'Clear 4 Bog Slimes or Zombies.', type: 'slay_monster', targets: ['BogSlime', 'Zombie'], target: 4, rewardEmeralds: 40, rewardTectonite: 1 },

    // FARMING
    { id: 'b_frm_wood',    category: 'farming', tier: 'Standard', title: 'Timber Contract', desc: 'Harvest 24 Wood Logs (Oak, Jungle, Sakura, or Mangrove).', type: 'mine_block', targets: () => [IDS.WOOD, IDS.JUNGLE_WOOD, IDS.SAKURA_LOG, IDS.MANGROVE_LOG].filter(Boolean), target: 24, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_frm_bread',   category: 'farming', tier: 'Frontier', title: 'Frontier Bakery', desc: 'Bake 6 loaves of Bread.', type: 'craft_item', targets: () => [IDS.BREAD], target: 6, rewardEmeralds: 45, rewardTectonite: 2 },
    { id: 'b_frm_sapling', category: 'farming', tier: 'Standard', title: 'Arborist Duty', desc: 'Plant 6 tree saplings.', type: 'plant_sapling', targets: null, target: 6, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_frm_wool',    category: 'farming', tier: 'Standard', title: 'Textile Mill', desc: 'Shear 4 Sheep for wool.', type: 'shear_sheep', targets: null, target: 4, rewardEmeralds: 35, rewardTectonite: 1 },
    { id: 'b_frm_melon',   category: 'farming', tier: 'Frontier', title: 'Exotic Produce', desc: 'Harvest 8 Melons or Sunburst Melons.', type: 'mine_block', targets: () => [IDS.MELON, IDS.SUNBURST_MELON].filter(Boolean), target: 8, rewardEmeralds: 45, rewardTectonite: 2 },
    { id: 'b_frm_feast',   category: 'farming', tier: 'Standard', title: 'Field Rations', desc: 'Eat 5 cooked meals or fruit.', type: 'eat_food', targets: null, target: 5, rewardEmeralds: 30, rewardTectonite: 1 }
];

let currentCategoryFilter = 'all';
let countdownInterval = null;

function todayKey() {
    return new Date().toISOString().slice(0, 10);
}

function createSeededRandom(seedStr) {
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) {
        seed = (seed * 31 + seedStr.charCodeAt(i)) & 0xffffffff;
    }
    return () => {
        seed = (seed * 1664525 + 1013904223) & 0xffffffff;
        return ((seed >>> 0) % 10000) / 10000;
    };
}

function materializeContract(def) {
    return {
        id: def.id,
        category: def.category,
        tier: def.tier,
        title: def.title,
        desc: def.desc,
        type: def.type,
        target: def.target,
        progress: 0,
        rewardEmeralds: def.rewardEmeralds,
        rewardTectonite: def.rewardTectonite,
        completed: false,
        claimed: false
    };
}

function resolveTargets(def) {
    if (!def || !def.targets) return null;
    return typeof def.targets === 'function' ? def.targets() : def.targets;
}

export function getBountiesState() {
    const today = todayKey();
    if (typeof localStorage !== 'undefined') {
        try {
            const raw = localStorage.getItem(BOUNTIES_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.date === today && Array.isArray(parsed.contracts) && parsed.contracts.length > 0) {
                    return parsed;
                }
            }
        } catch (e) {}
    }

    const rng = createSeededRandom(`bounties_${today}`);
    const byCat = { exploration: [], mining: [], combat: [], farming: [] };
    for (const item of BOUNTY_POOL) {
        if (byCat[item.category]) byCat[item.category].push(item);
    }

    const picked = [];
    const pickedIds = new Set();
    // Pick 1 guaranteed from each of the 4 categories
    for (const cat of ['exploration', 'mining', 'combat', 'farming']) {
        const list = byCat[cat];
        if (list.length > 0) {
            const chosen = list[Math.floor(rng() * list.length)];
            picked.push(materializeContract(chosen));
            pickedIds.add(chosen.id);
        }
    }

    // Pick 2 additional varied contracts
    const remaining = BOUNTY_POOL.filter(b => !pickedIds.has(b.id));
    while (picked.length < 6 && remaining.length > 0) {
        const idx = Math.floor(rng() * remaining.length);
        const [chosen] = remaining.splice(idx, 1);
        picked.push(materializeContract(chosen));
        pickedIds.add(chosen.id);
    }

    const state = {
        date: today,
        rerollsUsed: 0,
        contracts: picked
    };
    saveBountiesState(state);
    return state;
}

export function saveBountiesState(state) {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(BOUNTIES_STORAGE_KEY, JSON.stringify(state));
        }
    } catch (e) {}
    updateBountyBadges();
}

export function getBountiesSaveState() {
    return getBountiesState();
}

export function loadBountiesSaveState(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.contracts)) return;
    if (data.date === todayKey()) {
        saveBountiesState(data);
    }
}

export function getUnclaimedBountyCount() {
    const state = getBountiesState();
    return state.contracts.filter(c => c.completed && !c.claimed).length;
}

export function updateBountyBadges() {
    if (typeof document === 'undefined') return;
    const state = getBountiesState();
    const readyCount = state.contracts.filter(c => c.completed && !c.claimed).length;
    const claimedCount = state.contracts.filter(c => c.claimed).length;
    const total = state.contracts.length;

    const mmBadge = document.getElementById('main-menu-bounty-badge');
    if (mmBadge) {
        if (readyCount > 0) {
            mmBadge.innerText = `${readyCount} READY`;
            mmBadge.className = 'bounty-badge-pill ready';
        } else {
            mmBadge.innerText = `${claimedCount}/${total}`;
            mmBadge.className = 'bounty-badge-pill';
        }
    }

    const pauseBadge = document.getElementById('pause-bounty-badge');
    if (pauseBadge) {
        pauseBadge.innerText = readyCount > 0 ? `${readyCount} READY` : `${claimedCount}/${total}`;
        pauseBadge.classList.toggle('ready', readyCount > 0);
    }
}

export function trackBountyEvent(type, id = null, count = 1) {
    // Also notify legacy daily quests tracker if present
    if (typeof window !== 'undefined' && typeof window.trackDailyQuestProgress === 'function') {
        const legacyData = {};
        if (type === 'mine_block') legacyData.blockId = id;
        else if (type === 'craft_item' || type === 'smelt_item') legacyData.itemId = id;
        else if (type === 'slay_monster') legacyData.mobType = id;
        legacyData.count = count;
        try { window.trackDailyQuestProgress(type, legacyData); } catch (e) {}
    }

    const state = getBountiesState();
    let changed = false;

    for (const contract of state.contracts) {
        if (contract.completed) continue;
        if (contract.type !== type) continue;

        const def = BOUNTY_POOL.find(b => b.id === contract.id);
        const targets = resolveTargets(def);
        let matched = false;

        if (!targets || targets.length === 0) {
            matched = true;
        } else if (type === 'visit_biome' || type === 'slay_monster') {
            const norm = String(id || '').toLowerCase();
            matched = targets.some(t => String(t).toLowerCase() === norm);
        } else {
            matched = targets.includes(id);
        }

        if (matched) {
            contract.progress = Math.min(contract.target, (contract.progress || 0) + (Number(count) || 1));
            if (contract.progress >= contract.target) {
                contract.completed = true;
                showToast(`Bounty Ready to Claim: "${contract.title}" (+${contract.rewardEmeralds} Emeralds, +${contract.rewardTectonite} Tectonite)!`);
                if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
                    window.playSound('quest_complete', { vol: 0.9 });
                }
            }
            changed = true;
        }
    }

    if (changed) {
        saveBountiesState(state);
        const modal = document.getElementById('bounties-modal');
        if (modal && !modal.classList.contains('hidden')) {
            renderBountiesBoard();
        }
    }
}

export function rerollBounty(bountyId) {
    const state = getBountiesState();
    const idx = state.contracts.findIndex(c => c.id === bountyId);
    if (idx === -1) return;
    if (state.contracts[idx].completed || state.contracts[idx].claimed) {
        showToast('Completed bounties cannot be rerolled.');
        return;
    }

    const freeLeft = Math.max(0, FREE_DAILY_REROLLS - (state.rerollsUsed || 0));
    if (freeLeft <= 0) {
        const emeralds = (typeof window !== 'undefined' && typeof window.getPlayerEmeralds === 'function') ? window.getPlayerEmeralds() : 0;
        if (emeralds < PAID_REROLL_COST) {
            showToast(`No free rerolls left! Extra rerolls cost ${PAID_REROLL_COST} Emeralds.`);
            return;
        }
        if (typeof window !== 'undefined' && typeof window.addPlayerEmeralds === 'function') {
            window.addPlayerEmeralds(-PAID_REROLL_COST);
        }
    }

    const activeIds = new Set(state.contracts.map(c => c.id));
    const currentCat = state.contracts[idx].category;
    let candidates = BOUNTY_POOL.filter(b => !activeIds.has(b.id) && b.category === currentCat);
    if (candidates.length === 0) {
        candidates = BOUNTY_POOL.filter(b => !activeIds.has(b.id));
    }
    if (candidates.length === 0) {
        showToast('No alternate contracts available right now.');
        return;
    }

    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    state.contracts[idx] = materializeContract(pick);
    state.rerollsUsed = (state.rerollsUsed || 0) + 1;
    saveBountiesState(state);
    renderBountiesBoard();

    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('click', { vol: 0.8 });
    }
    showToast(`Contract rerolled: "${pick.title}"`);
}

export function claimBountyReward(bountyId) {
    const state = getBountiesState();
    const contract = state.contracts.find(c => c.id === bountyId);
    if (!contract || !contract.completed || contract.claimed) return;

    contract.claimed = true;
    saveBountiesState(state);

    if (typeof window !== 'undefined') {
        if (typeof window.addPlayerEmeralds === 'function') {
            window.addPlayerEmeralds(contract.rewardEmeralds);
        }
        if (typeof window.addPlayerTectoniteGems === 'function') {
            window.addPlayerTectoniteGems(contract.rewardTectonite);
        }
        if (typeof window.recordCareerStat === 'function') {
            window.recordCareerStat('bountiesCompleted', 1);
        }
        if (typeof window.updateEmeraldsUI === 'function') {
            window.updateEmeraldsUI();
        }
        if (typeof window.playSound === 'function') {
            window.playSound('quest_complete', { vol: 1.0 });
        }
        if (state.contracts.every(c => c.claimed) && typeof window.unlockAchievement === 'function') {
            window.unlockAchievement('daily_hustler');
        }
    }

    showToast(`Bounty Claimed: +${contract.rewardEmeralds} Emeralds & +${contract.rewardTectonite} Tectonite Gems!`);
    renderBountiesBoard();
}

export function filterBountiesCategory(category) {
    currentCategoryFilter = category || 'all';
    ['all', 'exploration', 'mining', 'combat', 'farming'].forEach(cat => {
        const btn = document.getElementById(`bounties-cat-${cat}`);
        if (btn) btn.classList.toggle('active', cat === currentCategoryFilter);
    });
    renderBountiesBoard();
}

function getCategoryAccent(cat) {
    switch (cat) {
        case 'exploration': return { label: 'Exploration', color: '#38bdf8' };
        case 'mining':      return { label: 'Mining',      color: '#22d3ee' };
        case 'combat':      return { label: 'Combat',      color: '#f87171' };
        case 'farming':     return { label: 'Farming',     color: '#4ade80' };
        default:            return { label: 'Contract',    color: '#fbbf24' };
    }
}

function getTectoniteGemIconHtml(size = 14) {
    if (typeof window !== 'undefined' && typeof window.getPixelTectoniteGemSvg === 'function') {
        return window.getPixelTectoniteGemSvg(size);
    }
    return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" style="image-rendering:pixelated;shape-rendering:crispEdges;display:inline-block;vertical-align:middle;"><polygon points="6,1 11,5 6,11 1,5" fill="#0891b2"/><polygon points="6,2 9,5 6,9 3,5" fill="#22d3ee"/><rect x="4" y="4" width="2" height="2" fill="#ffffff"/></svg>`;
}

export function renderBountiesBoard() {
    const state = getBountiesState();
    const listEl = document.getElementById('bounties-list');
    const summaryBadge = document.getElementById('bounties-summary-badge');
    const rerollsBadge = document.getElementById('bounties-rerolls-badge');
    const emEl = document.getElementById('bounties-emerald-count');
    const tecEl = document.getElementById('bounties-tectonite-count');

    const claimedCount = state.contracts.filter(c => c.claimed).length;
    const readyCount = state.contracts.filter(c => c.completed && !c.claimed).length;
    const freeLeft = Math.max(0, FREE_DAILY_REROLLS - (state.rerollsUsed || 0));

    if (summaryBadge) {
        summaryBadge.innerText = readyCount > 0
            ? `${readyCount} Ready • ${claimedCount}/${state.contracts.length} Claimed`
            : `${claimedCount}/${state.contracts.length} Claimed`;
    }
    if (rerollsBadge) {
        rerollsBadge.innerText = freeLeft > 0
            ? `Free Rerolls: ${freeLeft}/${FREE_DAILY_REROLLS}`
            : `Reroll Cost: ${PAID_REROLL_COST} Emeralds`;
    }
    if (emEl && typeof window !== 'undefined' && typeof window.getPlayerEmeralds === 'function') {
        emEl.innerText = window.getPlayerEmeralds().toLocaleString();
    }
    if (tecEl && typeof window !== 'undefined' && typeof window.getPlayerTectoniteGems === 'function') {
        tecEl.innerText = window.getPlayerTectoniteGems().toLocaleString();
    }

    updateResetCountdown();
    updateBountyBadges();

    if (!listEl) return;

    const filtered = state.contracts.filter(c => currentCategoryFilter === 'all' || c.category === currentCategoryFilter);
    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="text-center py-8 text-gray-400 font-['VT323'] text-xl">No contracts in this category today.</div>`;
        return;
    }

    const emSvg = getPixelEmeraldSvg(14);
    const tecSvg = getTectoniteGemIconHtml(14);

    listEl.innerHTML = filtered.map(c => {
        const pct = Math.min(100, Math.round(((c.progress || 0) / c.target) * 100));
        const catMeta = getCategoryAccent(c.category);
        const tierColor = c.tier === 'Elite' ? '#f59e0b' : (c.tier === 'Frontier' ? '#22d3ee' : '#94a3b8');

        let actionHtml = '';
        if (c.claimed) {
            actionHtml = `<span class="px-3 py-1 bg-[#13261a] border border-emerald-700 text-emerald-400 font-['VT323'] text-lg font-bold">CLAIMED</span>`;
        } else if (c.completed) {
            actionHtml = `<button type="button" class="mc-btn btn-primary !w-auto !px-4 !py-1.5 !text-lg !m-0" onclick="claimBountyReward('${c.id}')">Claim Rewards</button>`;
        } else {
            const rerollLabel = freeLeft > 0 ? 'Reroll (Free)' : `Reroll (${PAID_REROLL_COST})`;
            actionHtml = `<button type="button" class="mc-btn btn-secondary !w-auto !px-3 !py-1 !text-base !m-0" onclick="rerollBounty('${c.id}')" title="Swap this contract">${rerollLabel}</button>`;
        }

        return `
            <div class="bounty-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-[#171b20] border-2 border-[#333a41] ${c.claimed ? 'opacity-65' : ''}" style="border-left: 4px solid ${catMeta.color};">
                <div class="flex-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-2 mb-0.5">
                        <span class="px-1.5 py-0.5 text-xs font-['VT323'] uppercase font-bold border" style="color:${catMeta.color};border-color:${catMeta.color}66;background:${catMeta.color}18;">${catMeta.label}</span>
                        <span class="px-1.5 py-0.5 text-xs font-['VT323'] uppercase font-bold border" style="color:${tierColor};border-color:${tierColor}66;">${c.tier}</span>
                        <span class="text-2xl font-bold font-['VT323'] ${c.completed ? 'text-emerald-300' : 'text-white'} leading-none truncate">${c.title}</span>
                    </div>
                    <p class="text-base text-gray-300 font-['VT323'] m-0 leading-snug">${c.desc}</p>
                    <div class="flex items-center gap-2 mt-2">
                        <div class="flex-1 bg-[#0e1216] h-3 border border-[#2b3542] overflow-hidden">
                            <div class="h-full transition-all duration-300" style="width:${pct}%;background:${c.completed ? '#10b981' : catMeta.color};"></div>
                        </div>
                        <span class="text-sm font-mono text-gray-200 min-w-[54px] text-right">${c.progress || 0}/${c.target}</span>
                    </div>
                </div>
                <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <div class="flex items-center gap-2 bg-[#101418] px-2.5 py-1 border border-[#2b3542]">
                        <span class="inline-flex items-center gap-1 text-emerald-300 font-['VT323'] text-lg font-bold">${emSvg} +${c.rewardEmeralds}</span>
                        <span class="text-gray-600">|</span>
                        <span class="inline-flex items-center gap-1 text-cyan-300 font-['VT323'] text-lg font-bold">${tecSvg} +${c.rewardTectonite}</span>
                    </div>
                    ${actionHtml}
                </div>
            </div>
        `;
    }).join('');
}

function updateResetCountdown() {
    const el = document.getElementById('bounties-reset-countdown');
    if (!el) return;
    const now = new Date();
    const nextUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0);
    const diffSec = Math.max(0, Math.floor((nextUtc - now.getTime()) / 1000));
    const h = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const s = String(diffSec % 60).padStart(2, '0');
    el.innerText = `Resets in ${h}:${m}:${s} UTC`;
}

export function openBounties(category = null) {
    if (category) currentCategoryFilter = category;
    const modal = document.getElementById('bounties-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    filterBountiesCategory(currentCategoryFilter);
    if (countdownInterval) clearInterval(countdownInterval);
    countdownInterval = setInterval(updateResetCountdown, 1000);
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('click', { vol: 0.7 });
    }
}

export function closeBounties() {
    const modal = document.getElementById('bounties-modal');
    if (modal) modal.classList.add('hidden');
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
    releaseMenuFocusToGame();
}

export function toggleBounties() {
    const modal = document.getElementById('bounties-modal');
    if (!modal) return;
    if (modal.classList.contains('hidden')) openBounties();
    else closeBounties();
}

// Refresh badges on load
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => updateBountyBadges());
    } else {
        updateBountyBadges();
    }
}

if (typeof window !== 'undefined') {
    window.BOUNTY_POOL = BOUNTY_POOL;
    window.getBountiesState = getBountiesState;
    window.getBountiesSaveState = getBountiesSaveState;
    window.loadBountiesSaveState = loadBountiesSaveState;
    window.getUnclaimedBountyCount = getUnclaimedBountyCount;
    window.updateBountyBadges = updateBountyBadges;
    window.trackBountyEvent = trackBountyEvent;
    window.onQuestEvent = trackBountyEvent;
    window.rerollBounty = rerollBounty;
    window.claimBountyReward = claimBountyReward;
    window.filterBountiesCategory = filterBountiesCategory;
    window.renderBountiesBoard = renderBountiesBoard;
    window.openBounties = openBounties;
    window.closeBounties = closeBounties;
    window.toggleBounties = toggleBounties;
}
