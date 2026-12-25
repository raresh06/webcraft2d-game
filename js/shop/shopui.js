// =============================================================================
// WEBCRAFT 2D - MODERN GAME STOREFRONT UI CONTROLLER (js/shop/shopui.js)
// 8 Departments: Featured Deals, Cosmetics Wardrobe, Tectonite Vault,
// Webcraft+ VIP, Supply Drops (w/ Unboxing Spin & Pity), Mineral Refinery,
// Atlas Frontier Outpost, and My Locker (Presets, Dual Preview, Receipts, Promos).
// Strictly NO EMOJIS, Crisp Pixel-Art SVGs, Non-Mystical Tectonite Identity.
// =============================================================================

import {
    TECTONITE_CURRENCY_PACKS,
    WEBCRAFT_PLUS_PLANS,
    VIP_COSMETICS,
    FEATURED_BUNDLES,
    REFINERY_TIERS,
    SUPPLY_DROP_CONFIG,
    RARITY_INFO
} from './shopconstants.js';
import {
    getPlayerEmeralds,
    getPlayerTectoniteGems,
    addPlayerEmeralds,
    addPlayerTectoniteGems,
    getPlayerUnlockedCosmetics,
    purchaseCosmeticItem,
    purchaseStoreBundle,
    equipCosmeticItem,
    getCurrentUserProfile,
    performMineralRefine,
    getWishlistCosmetics,
    isCosmeticWishlisted,
    toggleWishlistCosmetic,
    getOutfitPresets,
    saveOutfitPreset,
    loadOutfitPreset,
    deleteOutfitPreset,
    randomizeCosmeticLoadout,
    resetCosmeticLoadout,
    redeemPromoCode,
    getStoreReceipts,
    logStoreReceipt,
    ShopManager
} from './shopmanager.js';
import {
    COSMETICS_CATALOG,
    getCosmeticsByCategory,
    getCosmeticItem,
    getDefaultCustomization,
    normalizeCosmeticId
} from '../cosmeticscatalog.js';
import {
    isSubscribed,
    getSubscriptionDetails,
    claimDailyStipend
} from './subscriptionmanager.js';
import {
    showRewardedAd,
    getSupplyDropStatus,
    advanceSupplyPity,
    recordFreeCrateClaim,
    recordRewardedAdClaim
} from './adsmanager.js';
import { openCheckoutModal } from './paymentmanager.js';
import { AtlasTradeManager, ATLAS_CATALOG } from '../atlastrademanager.js';
import { showToast } from '../ui/toasts.js';
import {
    getPixelIconSvg,
    getPixelTectoniteGemSvg,
    getPixelEmeraldSvg,
    getPixelCrownSvg,
    getPixelSparkleSvg,
    getPixelDiamondSvg,
    getPixelArrowRightSvg,
    getPixelCheckSvg,
    getPixelCloseSvg,
    getPixelStarSvg,
    getPixelFlameSvg,
    getPixelCrateSvg,
    getPixelRefinerySvg,
    getPixelTagSvg,
    getPixelReceiptSvg,
    getPixelLayersSvg,
    getPixelOutpostSvg,
    getPixelVaultSvg,
    getPixelShirtSvg,
    getPixelBackpackSvg,
    getPixelShieldSvg
} from '../icons/pixelicons.js';

export let currentShopDepartment = 'featured';
export let currentCosmeticsCategory = 'all';
export let currentCosmeticsOwnership = 'all';
export let currentCosmeticsRarity = 'all';
export let currentCosmeticsSort = 'default';
export let currentCosmeticsSearch = '';
export let currentLockerCategory = 'all';
export let currentAtlasFilter = 'all';
export let currentRefineryBatch = 1;
export let isReceiptsDrawerOpen = false;

export let storeActiveTryOn = {
    avatarFrame: null,
    bannerPattern: null,
    titlePlate: null,
    cardTheme: null,
    lastItemId: null
};

let dailyDealsTimer = null;
let pendingUnboxingPrize = null;
let unboxingAnimFrame = null;

function playUiSound(name) {
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound(name);
    }
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getPlayerCustomization() {
    const profile = getCurrentUserProfile();
    if (profile && profile.profileCustomization) {
        return {
            ...getDefaultCustomization(),
            ...profile.profileCustomization,
            avatarFrame: normalizeCosmeticId(profile.profileCustomization.avatarFrame || 'frame_classic'),
            bannerPattern: normalizeCosmeticId(profile.profileCustomization.bannerPattern || 'banner_slate'),
            titlePlate: normalizeCosmeticId(profile.profileCustomization.titlePlate || 'title_novice'),
            cardTheme: normalizeCosmeticId(profile.profileCustomization.cardTheme || 'theme_slate')
        };
    }
    return getDefaultCustomization();
}

function hexToRgbFallback(hex) {
    if (!hex || hex === '#00000000') return { r: 0, g: 0, b: 0 };
    const clean = hex.replace('#', '');
    if (clean.length === 3) {
        return {
            r: parseInt(clean[0] + clean[0], 16) || 0,
            g: parseInt(clean[1] + clean[1], 16) || 0,
            b: parseInt(clean[2] + clean[2], 16) || 0
        };
    }
    const num = parseInt(clean.slice(0, 6), 16);
    if (isNaN(num)) return { r: 0, g: 0, b: 0 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function resolveSkinCanvas() {
    if (typeof document === 'undefined') return null;
    const rawSkin = (typeof window !== 'undefined' && typeof window.getSkinSaveData === 'function')
        ? window.getSkinSaveData()
        : ((typeof window !== 'undefined' && Array.isArray(window.playerSkinData)) ? window.playerSkinData : null);

    if (Array.isArray(rawSkin) && rawSkin.length === 16 * 32 && rawSkin.some(Boolean)) {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 16;
        tempCanvas.height = 32;
        const tCtx = tempCanvas.getContext('2d');
        const imgData = tCtx.createImageData(16, 32);
        for (let i = 0; i < 16 * 32; i++) {
            const c = rawSkin[i] || '#00000000';
            const rgb = hexToRgbFallback(c);
            imgData.data[i * 4] = rgb.r;
            imgData.data[i * 4 + 1] = rgb.g;
            imgData.data[i * 4 + 2] = rgb.b;
            imgData.data[i * 4 + 3] = (c === '#00000000' || !c) ? 0 : 255;
        }
        tCtx.putImageData(imgData, 0, 0);
        return tempCanvas;
    }

    if (typeof window !== 'undefined' && window.skinCanvasObj) {
        return window.skinCanvasObj;
    }
    return null;
}

function syncStoreHeaderAndTabIcons() {
    const headerIcon = document.getElementById('shop-header-icon');
    if (headerIcon) headerIcon.innerHTML = getPixelTectoniteGemSvg(22);

    const tabIcons = {
        featured: getPixelFlameSvg(16),
        cosmetics: getPixelShirtSvg(16),
        vault: getPixelVaultSvg(16),
        webcraft_plus: getPixelCrownSvg(16, 'vip-crown-svg-animated'),
        supply_drop: getPixelCrateSvg(16),
        exchange: getPixelRefinerySvg(16),
        atlas: getPixelOutpostSvg(16),
        locker: getPixelBackpackSvg(16)
    };

    Object.entries(tabIcons).forEach(([dept, svg]) => {
        const btn = document.getElementById(`shop-dept-btn-${dept}`);
        if (!btn) return;
        const iconSlot = btn.querySelector('.store-tab-icon');
        if (iconSlot) {
            iconSlot.innerHTML = svg;
        }
    });
}

// =============================================================================
// STORE OPEN / CLOSE / NAVIGATION
// =============================================================================

export function openShop(initialDept = 'featured') {
    const modal = document.getElementById('unified-shop-modal');
    if (!modal) return;

    modal.classList.remove('hidden');
    syncStoreHeaderAndTabIcons();
    updateShopBalances();
    startDailyDealsCountdown();

    const validDepts = ['featured', 'cosmetics', 'vault', 'webcraft_plus', 'supply_drop', 'exchange', 'atlas', 'locker'];
    const targetDept = validDepts.includes(initialDept) ? initialDept : 'featured';
    switchShopDepartment(targetDept);

    updateStoreShowcase();
    playUiSound('store_tab');
}

export function closeShop() {
    const modal = document.getElementById('unified-shop-modal');
    if (modal) modal.classList.add('hidden');

    if (dailyDealsTimer) {
        clearInterval(dailyDealsTimer);
        dailyDealsTimer = null;
    }

    storeActiveTryOn = {
        avatarFrame: null,
        bannerPattern: null,
        titlePlate: null,
        cardTheme: null,
        lastItemId: null
    };
}

export function updateShopBalances() {
    const tectoniteCount = document.getElementById('shop-tectonite-count');
    const emeraldCount = document.getElementById('shop-emeralds-count');
    const vipBadge = document.getElementById('shop-vip-status-pill');
    const supplyTabBtn = document.getElementById('shop-dept-btn-supply_drop');

    if (tectoniteCount) {
        tectoniteCount.innerText = getPlayerTectoniteGems().toLocaleString();
    }
    if (emeraldCount) {
        emeraldCount.innerText = getPlayerEmeralds().toLocaleString();
    }

    if (vipBadge) {
        if (isSubscribed()) {
            vipBadge.classList.remove('hidden');
            vipBadge.innerHTML = `
                <span class="inline-flex items-center mr-1">${getPixelCrownSvg(14)}</span>
                <span>WEBCRAFT+ ACTIVE</span>
            `;
        } else {
            vipBadge.classList.add('hidden');
        }
    }

    if (supplyTabBtn) {
        const dropStatus = getSupplyDropStatus();
        supplyTabBtn.classList.toggle('has-ready-drop', !!(dropStatus.canClaimFree || dropStatus.canWatchAd));
    }
}

export function switchShopDepartment(deptId) {
    currentShopDepartment = deptId;
    if (typeof window !== 'undefined') window.currentShopDepartment = deptId;

    const departments = ['featured', 'cosmetics', 'vault', 'webcraft_plus', 'supply_drop', 'exchange', 'atlas', 'locker'];
    departments.forEach(d => {
        const btn = document.getElementById(`shop-dept-btn-${d}`);
        const pane = document.getElementById(`shop-pane-${d}`);
        if (btn) btn.classList.toggle('active', d === deptId);
        if (pane) pane.classList.toggle('hidden', d !== deptId);
    });

    renderShopDepartment(deptId);
    playUiSound('click');
}

export function renderShopDepartment(deptId) {
    updateShopBalances();

    switch (deptId) {
        case 'featured':
            renderFeaturedDepartment();
            break;
        case 'cosmetics':
            renderCosmeticsDepartment();
            updateStoreShowcase();
            break;
        case 'vault':
            renderVaultDepartment();
            break;
        case 'webcraft_plus':
            renderWebcraftPlusDepartment();
            break;
        case 'supply_drop':
            renderSupplyDropDepartment();
            break;
        case 'exchange':
            renderExchangeDepartment();
            break;
        case 'atlas':
            renderAtlasDepartment();
            break;
        case 'locker':
            renderLockerDepartment();
            updateStoreLockerShowcase();
            break;
    }
}

// =============================================================================
// DEPARTMENT 1: FEATURED DEALS, FLASH SALES & CURATED BUNDLES
// =============================================================================

function getTodayDeals() {
    const todayStr = new Date().toISOString().slice(0, 10);
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
        hash = (hash * 31 + todayStr.charCodeAt(i)) & 0xffffffff;
    }
    const pool = COSMETICS_CATALOG.filter(c => !c.isDefault && !c.isVipExclusive && c.price > 10);
    const chosen = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
        const index = Math.abs((hash + i * 17) % pool.length);
        const item = pool[index];
        if (item && !chosen.some(c => c.id === item.id)) {
            chosen.push({
                id: item.id,
                discount: 25 + (i * 5)
            });
        }
    }
    return chosen;
}

function renderFeaturedDepartment() {
    const heroContainer = document.getElementById('shop-featured-hero');
    const dealsGrid = document.getElementById('shop-daily-deals-grid');
    const bundlesGrid = document.getElementById('shop-featured-bundles-grid');
    const vaultSpotlight = document.getElementById('shop-featured-vault-spotlight');

    const isVip = isSubscribed();
    const gems = getPlayerTectoniteGems();
    const unlocked = getPlayerUnlockedCosmetics();

    if (heroContainer) {
        const subDetails = getSubscriptionDetails();
        heroContainer.innerHTML = `
            <div class="store-hero-box ${isVip ? 'is-vip' : ''}">
                <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <div class="store-badge-box text-cyan-300 border-cyan-500">
                        <span class="inline-flex items-center">${getPixelSparkleSvg(13)}</span>
                        <span class="font-bold">FRONTIER STORE SPOTLIGHT</span>
                    </div>
                    <div class="store-badge-box text-amber-300 border-amber-600">
                        <span>FLASH ROTATION:</span>
                        <span class="daily-deals-timer-val font-bold text-white">00:00:00</span>
                    </div>
                </div>
                <div class="text-3xl font-bold font-['VT323'] text-white drop-shadow-[2px_2px_0_#000] leading-tight">
                    ${isVip ? 'WEBCRAFT+ FOUNDERS LOUNGE ACTIVE' : 'WEBCRAFT+ FOUNDERS VIP PASS'}
                </div>
                <p class="store-card-desc mt-1 max-w-2xl text-base">
                    ${isVip
                        ? `Your membership is active (${subDetails.daysRemaining}d remaining). Claim +15 daily Tectonite Gems, enjoy +50% Emerald mining yield, and skip all sponsor broadcasts!`
                        : 'Unlock an ad-free frontier expedition, +15 daily Tectonite Gems, +50% Emerald ore yield, Weekly VIP Contracts, and exclusive Founders cosmetics.'}
                </p>
                <div class="flex items-center gap-2.5 mt-3 flex-wrap">
                    <button type="button" class="mc-box-btn mc-box-btn-gold !text-lg !py-2 !px-5" onclick="${isVip && subDetails.canClaimStipend ? 'handleClaimDailyStipend()' : "switchShopDepartment('webcraft_plus')"}">
                        <span class="inline-flex items-center mr-1">${getPixelCrownSvg(16)}</span>
                        <span>${isVip ? (subDetails.canClaimStipend ? 'Claim +15 Daily Tectonite!' : 'View VIP Lounge') : 'Join Webcraft+ ($2.50/mo)'}</span>
                    </button>
                    <button type="button" class="mc-box-btn mc-box-btn-tectonite !text-lg !py-2 !px-4" onclick="switchShopDepartment('vault')">
                        <span class="inline-flex items-center mr-1">${getPixelTectoniteGemSvg(16)}</span>
                        <span>Tectonite Vault</span>
                    </button>
                    <button type="button" class="mc-box-btn !text-lg !py-2 !px-4" onclick="switchShopDepartment('supply_drop')">
                        <span class="inline-flex items-center mr-1">${getPixelCrateSvg(16)}</span>
                        <span>Supply Drops</span>
                    </button>
                </div>
            </div>
        `;
    }

    if (dealsGrid) {
        const deals = getTodayDeals();
        dealsGrid.innerHTML = deals.map(deal => {
            const item = getCosmeticItem(deal.id);
            if (!item) return '';

            const isOwned = unlocked.includes(item.id) || item.isDefault;
            const originalPrice = item.price;
            const discountPercent = deal.discount;
            const discountedPrice = Math.max(1, Math.round(originalPrice * (1 - discountPercent / 100)));
            const rarity = RARITY_INFO[(item.rarity || 'common').toLowerCase()] || RARITY_INFO.common;

            let actionHtml = '';
            if (isOwned) {
                actionHtml = `<button type="button" class="mc-box-btn mc-box-btn-blue !text-sm !py-1.5 !px-3" onclick="equipCosmeticItem('${item.id}')">Equip Item</button>`;
            } else if (gems >= discountedPrice) {
                actionHtml = `
                    <button type="button" class="mc-box-btn mc-box-btn-tectonite !text-sm !py-1.5 !px-3" onclick="purchaseCosmeticItem('${item.id}', null, ${discountedPrice})">
                        <span>Buy (${discountedPrice})</span>
                        <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(14)}</span>
                    </button>
                `;
            } else {
                actionHtml = `
                    <button type="button" class="mc-box-btn !text-sm !py-1.5 !px-3" onclick="switchShopDepartment('vault')" title="Visit Tectonite Vault">
                        <span>Need ${discountedPrice - gems}</span>
                        <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(12)}</span>
                    </button>
                `;
            }

            return `
                <div class="store-box-card" style="border-left: 4px solid ${rarity.color}">
                    <div class="flex items-center justify-between mb-2">
                        <span class="store-badge-box text-xs" style="color:${rarity.color}">${item.rarity}</span>
                        <span class="store-badge-box text-xs bg-red-950/90 text-red-200 border-red-600">
                            <span class="inline-flex items-center">${getPixelFlameSvg(11)}</span>
                            <span>-${discountPercent}% FLASH</span>
                        </span>
                    </div>

                    <div class="flex items-center gap-2.5 mb-2">
                        <div class="w-10 h-10 bg-[#12161b] border-2 border-[#2b3543] flex items-center justify-center shrink-0">
                            ${item.iconSvg || ''}
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="store-card-title truncate" style="color:${rarity.color}">${escapeHtml(item.name)}</div>
                            <div class="text-xs text-gray-300 font-['VT323'] uppercase">${item.category}</div>
                        </div>
                    </div>

                    <div class="flex items-baseline gap-2 mb-3">
                        <span class="text-2xl font-bold font-['VT323'] text-cyan-300 flex items-center gap-1">
                            ${discountedPrice} <span class="inline-flex items-center">${getPixelTectoniteGemSvg(16)}</span>
                        </span>
                        <span class="line-through text-gray-400 text-sm font-['VT323']">${originalPrice}</span>
                    </div>

                    <div class="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-[#232b36]">
                        <button type="button" class="mc-box-btn !text-xs !py-1 !px-2.5" onclick="previewFromFeatured('${item.id}')">Try On</button>
                        ${actionHtml}
                    </div>
                </div>
            `;
        }).join('');
    }

    if (bundlesGrid) {
        bundlesGrid.innerHTML = FEATURED_BUNDLES.map(bundle => {
            const items = bundle.itemIds.map(id => getCosmeticItem(id)).filter(Boolean);
            const missingItems = items.filter(it => !unlocked.includes(it.id) && !it.isDefault);
            const rawSum = items.reduce((acc, it) => acc + (it.price || 0), 0);
            const missingSum = missingItems.reduce((acc, it) => acc + (it.price || 0), 0);
            const effectiveCost = missingItems.length === 0
                ? 0
                : Math.max(1, Math.min(bundle.bundlePrice, Math.round(missingSum * (1 - bundle.savingsPercent / 100))));

            let buyBtnHtml = '';
            if (missingItems.length === 0) {
                buyBtnHtml = `<button type="button" class="mc-box-btn mc-box-btn-blue !text-sm !py-1.5 !px-3" onclick="previewStoreBundle('${bundle.id}')">All Owned (Preview)</button>`;
            } else if (gems >= effectiveCost) {
                buyBtnHtml = `
                    <button type="button" class="mc-box-btn mc-box-btn-gold !text-sm !py-1.5 !px-3" onclick="purchaseStoreBundle('${bundle.id}')">
                        <span>Buy Bundle (${effectiveCost})</span>
                        <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(14)}</span>
                    </button>
                `;
            } else {
                buyBtnHtml = `
                    <button type="button" class="mc-box-btn !text-sm !py-1.5 !px-3" onclick="switchShopDepartment('vault')">
                        <span>Need ${effectiveCost - gems}</span>
                        <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(12)}</span>
                    </button>
                `;
            }

            return `
                <div class="store-box-card" style="border-left: 4px solid ${bundle.accentColor}">
                    <div class="flex items-center justify-between mb-1.5">
                        <span class="store-badge-box text-xs" style="color:${bundle.accentColor}">${escapeHtml(bundle.tagline)}</span>
                        <span class="store-badge-box text-xs bg-emerald-950 text-emerald-300 border-emerald-600">SAVE ${bundle.savingsPercent}%</span>
                    </div>
                    <div class="store-card-title text-xl" style="color:${bundle.accentColor}">${escapeHtml(bundle.name)}</div>
                    <p class="store-card-desc text-xs mt-0.5 mb-1">${escapeHtml(bundle.description)}</p>
                    <div class="store-bundle-preview-strip">
                        ${items.map(it => {
                            const own = unlocked.includes(it.id);
                            return `<span class="store-bundle-mini-chip ${own ? 'border-emerald-600 text-emerald-300' : ''}" title="${escapeHtml(it.name)}">${escapeHtml(it.name)}</span>`;
                        }).join('')}
                    </div>
                    <div class="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-[#232b36]">
                        <div class="flex items-baseline gap-1.5">
                            <span class="text-2xl font-bold font-['VT323'] text-cyan-300 flex items-center gap-1">
                                ${effectiveCost > 0 ? effectiveCost : 'OWNED'} ${effectiveCost > 0 ? getPixelTectoniteGemSvg(14) : ''}
                            </span>
                            ${effectiveCost > 0 ? `<span class="line-through text-gray-400 text-sm font-['VT323']">${rawSum}</span>` : ''}
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" class="mc-box-btn !text-xs !py-1 !px-2.5" onclick="previewStoreBundle('${bundle.id}')">Try Set</button>
                            ${buyBtnHtml}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    if (vaultSpotlight) {
        const bestVault = TECTONITE_CURRENCY_PACKS.find(p => p.id === 'vault_vault') || TECTONITE_CURRENCY_PACKS[3];
        vaultSpotlight.innerHTML = `
            <div class="store-box-card mt-3 border-cyan-600/80">
                <div class="flex items-center justify-between mb-2">
                    <span class="store-badge-box text-xs text-cyan-300 border-cyan-600">
                        <span class="inline-flex items-center mr-1">${getPixelDiamondSvg(14)}</span>
                        <span>VAULT SPOTLIGHT</span>
                    </span>
                    <span class="store-badge-box text-xs text-amber-300 bg-amber-950 border-amber-600">
                        <span class="inline-flex items-center">${getPixelCrownSvg(12)}</span>
                        <span>${bestVault.badge}</span>
                    </span>
                </div>
                <div class="flex items-center justify-between flex-wrap gap-3">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-[#082f49] border-2 border-cyan-400 flex items-center justify-center shrink-0">
                            ${getPixelTectoniteGemSvg(28)}
                        </div>
                        <div>
                            <div class="store-card-title text-xl">${bestVault.name}</div>
                            <div class="text-sm font-['VT323'] text-cyan-300">
                                ${bestVault.tectoniteAmount.toLocaleString()} Tectonite Gems (${bestVault.bonusText})
                            </div>
                        </div>
                    </div>
                    <button type="button" class="mc-box-btn mc-box-btn-gold !text-base !py-2 !px-4" onclick="openVaultPackCheckout('${bestVault.id}')">
                        <span>Acquire for ${bestVault.priceDisplay}</span>
                    </button>
                </div>
            </div>
        `;
    }
}

export function previewFromFeatured(itemId) {
    tryOnCosmeticItem(itemId);
    switchShopDepartment('cosmetics');
}

export function previewStoreBundle(bundleId) {
    const bundle = FEATURED_BUNDLES.find(b => b.id === bundleId);
    if (!bundle) return;
    bundle.itemIds.forEach(id => {
        const item = getCosmeticItem(id);
        if (!item) return;
        if (item.category === 'frame') storeActiveTryOn.avatarFrame = item.id;
        if (item.category === 'banner') storeActiveTryOn.bannerPattern = item.id;
        if (item.category === 'title') storeActiveTryOn.titlePlate = item.id;
        if (item.category === 'theme') storeActiveTryOn.cardTheme = item.id;
        storeActiveTryOn.lastItemId = item.id;
    });
    switchShopDepartment('cosmetics');
    updateStoreShowcase();
    showToast(`Previewing full ${bundle.name} bundle!`);
}

function startDailyDealsCountdown() {
    if (dailyDealsTimer) clearInterval(dailyDealsTimer);

    const updateTimer = () => {
        const now = new Date();
        const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
        const diffMs = Math.max(0, midnight.getTime() - now.getTime());

        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
        const utcStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        document.querySelectorAll('.daily-deals-timer-val').forEach(el => {
            el.innerText = utcStr;
        });

        const vipTimer = document.getElementById('vip-stipend-cooldown-val');
        if (vipTimer) {
            vipTimer.innerText = utcStr;
        }

        const dropStatus = getSupplyDropStatus();
        const freeTimer = document.getElementById('supply-free-timer-val');
        if (freeTimer && !dropStatus.canClaimFree) {
            freeTimer.innerText = formatMsToTime(dropStatus.freeMsLeft);
        }
        const adTimer = document.getElementById('supply-ad-timer-val');
        if (adTimer && !dropStatus.canWatchAd && dropStatus.adMsLeft > 0) {
            adTimer.innerText = formatMsToTime(dropStatus.adMsLeft);
        }
    };

    updateTimer();
    dailyDealsTimer = setInterval(updateTimer, 1000);
}

// =============================================================================
// DEPARTMENT 2: COSMETICS WARDROBE & LIVE DUAL TRY-ON
// =============================================================================

export function filterShopCosmeticsCategory(category) {
    currentCosmeticsCategory = category || 'all';
    ['all', 'frame', 'banner', 'title', 'theme', 'wishlist'].forEach(c => {
        const pill = document.getElementById(`cosmetics-filter-${c}`);
        if (pill) pill.classList.toggle('active', c === currentCosmeticsCategory);
    });
    renderCosmeticsDepartment();
}

export function filterShopCosmeticsOwnership(filter) {
    currentCosmeticsOwnership = filter || 'all';
    renderCosmeticsDepartment();
}

export function filterShopCosmeticsRarity(rarity) {
    currentCosmeticsRarity = rarity || 'all';
    renderCosmeticsDepartment();
}

export function sortShopCosmetics(sortKey) {
    currentCosmeticsSort = sortKey || 'default';
    renderCosmeticsDepartment();
}

export function searchShopCosmetics(query) {
    currentCosmeticsSearch = (query || '').toLowerCase().trim();
    const clearBtn = document.getElementById('shop-search-clear-btn');
    if (clearBtn) clearBtn.classList.toggle('hidden', !currentCosmeticsSearch);
    renderCosmeticsDepartment();
}

export function clearShopSearch() {
    currentCosmeticsSearch = '';
    const input = document.getElementById('shop-search-input');
    if (input) input.value = '';
    const clearBtn = document.getElementById('shop-search-clear-btn');
    if (clearBtn) clearBtn.classList.add('hidden');
    renderCosmeticsDepartment();
}

export function resetWardrobeFilters() {
    clearShopSearch();
    currentCosmeticsCategory = 'all';
    currentCosmeticsOwnership = 'all';
    currentCosmeticsRarity = 'all';
    currentCosmeticsSort = 'default';

    ['all', 'frame', 'banner', 'title', 'theme', 'wishlist'].forEach(c => {
        const pill = document.getElementById(`cosmetics-filter-${c}`);
        if (pill) pill.classList.toggle('active', c === 'all');
    });

    const ownSel = document.getElementById('shop-ownership-filter');
    if (ownSel) ownSel.value = 'all';
    const rarSel = document.getElementById('shop-rarity-filter');
    if (rarSel) rarSel.value = 'all';
    const sortSel = document.getElementById('shop-price-sort');
    if (sortSel) sortSel.value = 'default';

    renderCosmeticsDepartment();
}

export function toggleCosmeticWishlist(itemId) {
    toggleWishlistCosmetic(itemId);
    renderCosmeticsDepartment();
}

function renderCosmeticsDepartment() {
    const grid = document.getElementById('shop-cosmetics-grid');
    if (!grid) return;

    const unlocked = getPlayerUnlockedCosmetics();
    const wishlist = getWishlistCosmetics();
    const cust = getPlayerCustomization();

    let items = (currentCosmeticsCategory === 'all' || currentCosmeticsCategory === 'wishlist')
        ? [...COSMETICS_CATALOG]
        : [...getCosmeticsByCategory(currentCosmeticsCategory)];

    if (currentCosmeticsCategory === 'wishlist' || currentCosmeticsOwnership === 'wishlist') {
        items = items.filter(it => wishlist.includes(it.id));
    }

    if (currentCosmeticsOwnership === 'owned') {
        items = items.filter(it => unlocked.includes(it.id) || it.isDefault);
    } else if (currentCosmeticsOwnership === 'unowned') {
        items = items.filter(it => !unlocked.includes(it.id) && !it.isDefault);
    }

    if (currentCosmeticsRarity !== 'all') {
        items = items.filter(it => (it.rarity || 'common').toLowerCase() === currentCosmeticsRarity);
    }

    if (currentCosmeticsSearch) {
        items = items.filter(it =>
            (it.name && it.name.toLowerCase().includes(currentCosmeticsSearch)) ||
            (it.description && it.description.toLowerCase().includes(currentCosmeticsSearch)) ||
            (it.rarity && it.rarity.toLowerCase().includes(currentCosmeticsSearch)) ||
            (it.category && it.category.toLowerCase().includes(currentCosmeticsSearch))
        );
    }

    if (currentCosmeticsSort === 'price_asc') {
        items.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (currentCosmeticsSort === 'price_desc') {
        items.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (currentCosmeticsSort === 'name_asc') {
        items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (currentCosmeticsSort === 'rarity_desc') {
        const rankOf = (it) => RARITY_INFO[(it.rarity || 'common').toLowerCase()]?.rank || 0;
        items.sort((a, b) => rankOf(b) - rankOf(a));
    }

    const playerGems = getPlayerTectoniteGems();

    if (items.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-12 text-center flex flex-col items-center justify-center gap-2">
                <div class="text-amber-300 font-['VT323'] text-2xl">No matching cosmetics found!</div>
                <p class="text-gray-300 font-['VT323'] text-base m-0">Adjust your search, rarity, or ownership filter.</p>
                <button type="button" class="mc-box-btn !text-sm !py-1.5 !px-4 mt-2" onclick="resetWardrobeFilters()">Reset All Filters</button>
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
        const isWish = wishlist.includes(item.id);
        const rarity = RARITY_INFO[(item.rarity || 'common').toLowerCase()] || RARITY_INFO.common;

        let actionBtnHtml = '';
        if (isEquipped) {
            actionBtnHtml = `<button type="button" class="mc-box-btn mc-box-btn-green !text-xs !py-1 !px-2.5" onclick="equipCosmeticItem('${item.id}')">Equipped</button>`;
        } else if (isOwned) {
            actionBtnHtml = `<button type="button" class="mc-box-btn mc-box-btn-blue !text-xs !py-1 !px-2.5" onclick="equipCosmeticItem('${item.id}')">Equip</button>`;
        } else if (item.isVipExclusive) {
            actionBtnHtml = `<button type="button" class="mc-box-btn mc-box-btn-gold !text-xs !py-1 !px-2.5" onclick="switchShopDepartment('webcraft_plus')">VIP Pass</button>`;
        } else if (playerGems >= item.price) {
            actionBtnHtml = `
                <button type="button" class="mc-box-btn mc-box-btn-tectonite !text-xs !py-1 !px-2.5" onclick="purchaseCosmeticItem('${item.id}')">
                    <span>Buy (${item.price})</span>
                    <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(12)}</span>
                </button>
            `;
        } else {
            actionBtnHtml = `
                <button type="button" class="mc-box-btn !text-xs !py-1 !px-2.5" onclick="switchShopDepartment('vault')" title="Need ${item.price - playerGems} more Tectonite Gems — click to open Tectonite Vault">
                    <span>Need ${item.price - playerGems}</span>
                </button>
            `;
        }

        return `
            <div class="store-box-card ${isEquipped ? '!border-amber-400' : (isTryingOn ? '!border-cyan-400' : '')}" style="border-left: 4px solid ${rarity.color}">
                <div class="flex items-center justify-between gap-1 mb-2">
                    <span class="store-badge-box text-xs" style="color:${rarity.color}">${item.rarity}</span>
                    <div class="flex items-center gap-1.5">
                        <span class="text-xs font-['VT323'] text-gray-300 uppercase">${item.category}</span>
                        <button type="button" class="store-wishlist-btn ${isWish ? 'active' : ''}" onclick="toggleCosmeticWishlist('${item.id}')" title="${isWish ? 'Remove from Wishlist' : 'Add to Wishlist'}" aria-label="Toggle Wishlist">
                            ${getPixelStarSvg(13)}
                        </button>
                    </div>
                </div>
                <div class="flex items-start gap-2.5 mb-2">
                    <div class="w-10 h-10 bg-[#12161b] border-2 border-[#2b3543] flex items-center justify-center shrink-0" title="${escapeHtml(item.name)}">
                        ${item.iconSvg || ''}
                    </div>
                    <div class="flex-1 min-w-0 text-left">
                        <div class="store-card-title truncate" style="color:${rarity.color}">
                            ${escapeHtml(item.name)}
                        </div>
                        <p class="store-card-desc text-xs line-clamp-2 m-0 mt-1">${escapeHtml(item.description)}</p>
                    </div>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-[#242c38] mt-auto">
                    <div class="flex items-center gap-1 font-['VT323'] text-cyan-300 text-lg font-bold">
                        <span>${item.isVipExclusive ? 'VIP' : (item.price > 0 ? item.price : 'FREE')}</span>
                        ${(!item.isVipExclusive && item.price > 0) ? `<span class="inline-flex items-center">${getPixelTectoniteGemSvg(14)}</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5">
                        <button type="button" class="mc-box-btn !text-xs !py-1 !px-2" onclick="tryOnCosmeticItem('${item.id}')">
                            ${isTryingOn ? 'Active' : 'Try On'}
                        </button>
                        ${actionBtnHtml}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

export function tryOnCosmeticItem(itemId) {
    const item = getCosmeticItem(itemId);
    if (!item) return;

    if (item.category === 'frame') storeActiveTryOn.avatarFrame = item.id;
    if (item.category === 'banner') storeActiveTryOn.bannerPattern = item.id;
    if (item.category === 'title') storeActiveTryOn.titlePlate = item.id;
    if (item.category === 'theme') storeActiveTryOn.cardTheme = item.id;

    storeActiveTryOn.lastItemId = item.id;
    updateStoreShowcase();
    playUiSound('click');
    renderCosmeticsDepartment();
}

export function revertStoreTryOn() {
    storeActiveTryOn = {
        avatarFrame: null,
        bannerPattern: null,
        titlePlate: null,
        cardTheme: null,
        lastItemId: null
    };
    updateStoreShowcase();
    renderCosmeticsDepartment();
}

function renderDualPreviewInto({
    cardEl, bannerEl, frameEl, titleEl, nameEl, tagEl, headCanvasEl, fullAvatarCanvasEl, crownEl,
    activeFrame, activeBanner, activeTitle, activeTheme
}) {
    const profile = getCurrentUserProfile();
    const cust = getPlayerCustomization();
    const frameItem = getCosmeticItem(activeFrame) || getCosmeticItem('frame_classic');
    const bannerItem = getCosmeticItem(activeBanner) || getCosmeticItem('banner_slate');
    const titleItem = getCosmeticItem(activeTitle) || getCosmeticItem('title_novice');
    const themeItem = getCosmeticItem(activeTheme) || getCosmeticItem('theme_slate');

    if (cardEl && themeItem) {
        cardEl.className = `discord-card-preview ${themeItem.themeClass} w-full relative select-none`;
    }
    if (bannerEl && bannerItem) {
        bannerEl.className = `discord-card-banner ${bannerItem.bannerClass} w-full relative`;
        bannerEl.style.backgroundColor = bannerItem.color || cust.bannerColor || '#181e24';
    }
    if (frameEl && frameItem) {
        frameEl.className = `avatar-frame-wrapper ${frameItem.frameClass} relative inline-block`;
    }
    if (crownEl) {
        crownEl.classList.toggle('hidden', !(frameItem && (frameItem.id === 'frame_crown' || frameItem.id === 'frame_webcraft_plus')));
    }
    if (titleEl) {
        if (titleItem && titleItem.id !== 'title_novice') {
            titleEl.classList.remove('hidden');
            titleEl.innerText = titleItem.prefixTag || `[${titleItem.name}]`;
            titleEl.style.color = titleItem.nameColor || '#ffd34d';
            titleEl.style.borderColor = titleItem.nameColor || '#ffd34d';
        } else {
            titleEl.classList.remove('hidden');
            titleEl.innerText = '[Crafter]';
            titleEl.style.color = '#ffd447';
            titleEl.style.borderColor = '#4a5568';
        }
    }
    if (nameEl) {
        nameEl.innerText = profile?.username || 'Player';
        nameEl.style.color = titleItem?.nameColor || cust.nameColor || '#ffffff';
    }
    if (tagEl) {
        tagEl.innerText = profile?.tag || `@${profile?.username || 'Player'}`;
    }

    const skinCanvas = resolveSkinCanvas();
    if (headCanvasEl && skinCanvas && typeof window !== 'undefined' && typeof window.drawPlayerHead === 'function') {
        const hCtx = headCanvasEl.getContext('2d');
        if (hCtx) {
            hCtx.imageSmoothingEnabled = false;
            hCtx.clearRect(0, 0, headCanvasEl.width, headCanvasEl.height);
            window.drawPlayerHead(hCtx, skinCanvas, 0, 0, headCanvasEl.width);
        }
    }
    if (fullAvatarCanvasEl && skinCanvas && typeof window !== 'undefined') {
        const fCtx = fullAvatarCanvasEl.getContext('2d');
        if (fCtx) {
            fCtx.imageSmoothingEnabled = false;
            fCtx.clearRect(0, 0, fullAvatarCanvasEl.width, fullAvatarCanvasEl.height);
            if (typeof window.drawFrontCharacter === 'function') {
                window.drawFrontCharacter(fCtx, skinCanvas, 0, 0, fullAvatarCanvasEl.width, fullAvatarCanvasEl.height, 0);
            } else if (typeof window.drawCharacter === 'function') {
                window.drawCharacter(fCtx, skinCanvas, 12, 4, 40, 80, true, 0, false, false, null, null, false, null, false, [null, null, null, null]);
            }
        }
    }
}

export function updateStoreShowcase() {
    const cust = getPlayerCustomization();
    const activeFrame = storeActiveTryOn.avatarFrame || cust.avatarFrame || 'frame_classic';
    const activeBanner = storeActiveTryOn.bannerPattern || cust.bannerPattern || 'banner_slate';
    const activeTitle = storeActiveTryOn.titlePlate || cust.titlePlate || 'title_novice';
    const activeTheme = storeActiveTryOn.cardTheme || cust.cardTheme || 'theme_slate';

    renderDualPreviewInto({
        cardEl: document.getElementById('store-preview-card'),
        bannerEl: document.getElementById('store-preview-banner'),
        frameEl: document.getElementById('store-preview-avatar-frame'),
        crownEl: document.getElementById('store-preview-crown-badge'),
        headCanvasEl: document.getElementById('store-preview-avatar-canvas'),
        fullAvatarCanvasEl: document.getElementById('store-preview-full-avatar-canvas'),
        titleEl: document.getElementById('store-preview-title-badge'),
        nameEl: document.getElementById('store-preview-username'),
        tagEl: document.getElementById('store-preview-tag'),
        activeFrame,
        activeBanner,
        activeTitle,
        activeTheme
    });

    const isPreviewing = !!(storeActiveTryOn.avatarFrame || storeActiveTryOn.bannerPattern || storeActiveTryOn.titlePlate || storeActiveTryOn.cardTheme);
    const revertBtn = document.getElementById('store-showcase-revert-btn');
    if (revertBtn) revertBtn.classList.toggle('hidden', !isPreviewing);

    const statusText = document.getElementById('store-showcase-status-text');
    const actionWrap = document.getElementById('store-showcase-action-btn-wrap');
    const lastItem = storeActiveTryOn.lastItemId ? getCosmeticItem(storeActiveTryOn.lastItemId) : null;

    if (statusText) {
        statusText.innerText = isPreviewing && lastItem ? `Trying: ${lastItem.name}` : 'Equipped Loadout';
        statusText.className = `text-xs font-['VT323'] truncate ${isPreviewing ? 'text-cyan-300' : 'text-emerald-400'}`;
    }

    if (actionWrap) {
        if (isPreviewing && lastItem) {
            const unlocked = getPlayerUnlockedCosmetics();
            const isOwned = unlocked.includes(lastItem.id) || lastItem.isDefault;
            const gems = getPlayerTectoniteGems();
            if (isOwned) {
                actionWrap.innerHTML = `<button type="button" class="mc-box-btn mc-box-btn-blue !w-full !py-1.5 !text-sm mb-2" onclick="equipCosmeticItem('${lastItem.id}')">Equip ${escapeHtml(lastItem.name)}</button>`;
            } else if (lastItem.isVipExclusive) {
                actionWrap.innerHTML = `<button type="button" class="mc-box-btn mc-box-btn-gold !w-full !py-1.5 !text-sm mb-2" onclick="switchShopDepartment('webcraft_plus')">Get Webcraft+ VIP</button>`;
            } else if (gems >= lastItem.price) {
                actionWrap.innerHTML = `<button type="button" class="mc-box-btn mc-box-btn-tectonite !w-full !py-1.5 !text-sm mb-2" onclick="purchaseCosmeticItem('${lastItem.id}')">Buy (${lastItem.price} Tectonite)</button>`;
            } else {
                actionWrap.innerHTML = `<button type="button" class="mc-box-btn !w-full !py-1.5 !text-sm mb-2" onclick="switchShopDepartment('vault')">Need ${lastItem.price - gems} Tectonite</button>`;
            }
        } else {
            actionWrap.innerHTML = '';
        }
    }
}

// =============================================================================
// DEPARTMENT 3: TECTONITE VAULT (5 GEM PACKS)
// =============================================================================

export function openVaultPackCheckout(packId) {
    const pack = TECTONITE_CURRENCY_PACKS.find(p => p.id === packId);
    if (pack) openCheckoutModal(pack);
}

function renderVaultDepartment() {
    const grid = document.getElementById('shop-vault-grid');
    if (!grid) return;

    grid.innerHTML = TECTONITE_CURRENCY_PACKS.map(pack => {
        const isBest = pack.badge === 'BEST VALUE';
        return `
            <div class="store-box-card vault-pack-card ${isBest ? 'is-best-value' : ''} text-center items-center">
                ${pack.badge ? `
                    <div class="store-badge-box text-xs ${isBest ? 'bg-amber-800 text-white border-amber-400' : 'bg-cyan-950 text-cyan-200 border-cyan-600'} mb-2">
                        ${isBest ? `<span class="inline-flex items-center">${getPixelCrownSvg(12)}</span>` : ''}
                        <span>${pack.badge}</span>
                    </div>
                ` : '<div class="h-6 mb-1"></div>'}
                <div class="w-14 h-14 bg-[#082f49] border-2 ${isBest ? 'border-amber-400' : 'border-cyan-500'} flex items-center justify-center my-2">
                    ${getPixelTectoniteGemSvg(36)}
                </div>
                <div class="store-card-title text-xl">${escapeHtml(pack.name)}</div>
                <div class="text-3xl font-bold font-['VT323'] text-cyan-300 my-1 flex items-center justify-center gap-1">
                    <span>${pack.tectoniteAmount.toLocaleString()}</span>
                    <span class="inline-flex items-center">${getPixelTectoniteGemSvg(20)}</span>
                </div>
                <div class="text-xs text-emerald-400 font-['VT323'] mb-2">
                    ${pack.bonusText || 'Instant Vault Delivery'}
                </div>
                <p class="store-card-desc text-xs mb-3 min-h-[34px]">${escapeHtml(pack.description)}</p>
                <button type="button" class="mc-box-btn mc-box-btn-gold !w-full !py-2 !text-lg mt-auto" onclick="openVaultPackCheckout('${pack.id}')">
                    <span>Buy for ${pack.priceDisplay}</span>
                </button>
            </div>
        `;
    }).join('');
}

// =============================================================================
// DEPARTMENT 4: WEBCRAFT+ VIP LOUNGE & STANDALONE MODAL
// =============================================================================

export function openWebcraftPlusPlanCheckout(planKey) {
    const plan = WEBCRAFT_PLUS_PLANS[planKey] || WEBCRAFT_PLUS_PLANS.monthly;
    openCheckoutModal(plan);
}

export function generateWebcraftPlusHTML(isStandalone = false) {
    const subDetails = getSubscriptionDetails();
    const isVip = subDetails.active;
    const closeStandalonePrefix = isStandalone ? 'closeWebcraftPlusModal(); ' : '';

    return `
        <div class="vip-hero-canvas-box">
            <div class="vip-hero-top-badges">
                <span class="vip-badge-tag">${getPixelCheckSvg(12)} 100% AD-FREE</span>
                <span class="vip-badge-tag">${getPixelTectoniteGemSvg(12)} +15 TECTONITE DAILY</span>
                <span class="vip-badge-tag">${getPixelEmeraldSvg(12)} 1.5x MINING BOOST</span>
                <span class="vip-badge-tag">${getPixelCrownSvg(12)} FOUNDERS ARMORY</span>
            </div>

            <div class="vip-hero-center">
                <div class="vip-hero-crown-wrapper">
                    ${getPixelCrownSvg(42, 'vip-crown-svg-animated')}
                </div>
                <div>
                    <h2 id="webcraft-plus-modal-title" class="vip-hero-main-title">WEBCRAFT+ VIP PASS</h2>
                    <div class="vip-hero-subtitle">FOUNDERS SURVEYOR &amp; MINING MEMBERSHIP</div>
                </div>
            </div>

            <p class="vip-hero-desc">
                Power up your expeditions with zero sponsor waits, a daily Tectonite Gem stipend, +50% Emerald mining yield, Weekly VIP Contracts, and exclusive Founders cosmetics.
            </p>
        </div>

        ${isVip ? `
            <div class="store-box-card !border-amber-400 bg-gradient-to-r from-[#281303] to-[#140801] mb-3">
                <div class="flex items-center justify-between flex-wrap gap-3">
                    <div class="flex items-center gap-3">
                        <div class="w-14 h-14 bg-[#2b1202] border-2 border-amber-400 flex items-center justify-center shrink-0">
                            ${getPixelCrownSvg(32, 'vip-crown-svg-animated')}
                        </div>
                        <div>
                            <div class="text-amber-300 font-bold font-['VT323'] text-2xl">WEBCRAFT+ STATUS: ACTIVE</div>
                            <div class="text-white font-['VT323'] text-base">
                                Plan: <span class="text-amber-300 font-bold">${escapeHtml(subDetails.planName)}</span> &bull;
                                Days left: <span class="text-amber-300 font-bold">${subDetails.daysRemaining}d</span> (Renews ${subDetails.expiresDateStr})
                            </div>
                        </div>
                    </div>
                    <div>
                        ${subDetails.canClaimStipend ? `
                            <button type="button" class="mc-box-btn mc-box-btn-gold !text-lg !py-2.5 !px-5" onclick="handleClaimDailyStipend()">
                                <span class="inline-flex items-center mr-1">${getPixelTectoniteGemSvg(18)}</span>
                                <span>Claim Today's +15 Tectonite!</span>
                            </button>
                        ` : `
                            <div class="text-emerald-300 font-['VT323'] text-base font-bold flex items-center gap-2 bg-emerald-950/80 border border-emerald-600 px-3 py-2">
                                <span class="inline-flex items-center">${getPixelCheckSvg(16)}</span>
                                <span>Claimed! Next stipend in <strong id="vip-stipend-cooldown-val" class="text-amber-300 font-mono">00:00:00</strong></span>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div class="vip-plan-box">
                    <div class="store-card-title text-2xl text-white">${WEBCRAFT_PLUS_PLANS.monthly.name}</div>
                    <div class="text-3xl font-bold font-['VT323'] text-white my-1">${WEBCRAFT_PLUS_PLANS.monthly.priceDisplay}</div>
                    <div class="text-xs text-white/80 font-['VT323']">${WEBCRAFT_PLUS_PLANS.monthly.billingCycleText}</div>
                    <div class="text-sm text-cyan-300 font-bold font-['VT323'] mt-2 flex items-center justify-center gap-1">
                        ${getPixelTectoniteGemSvg(14)}
                        <span>+${WEBCRAFT_PLUS_PLANS.monthly.welcomeBonusTectonite} Tectonite Welcome Bonus</span>
                    </div>
                    <button type="button" class="mc-box-btn mc-box-btn-gold !w-full !py-2 !text-lg mt-3" onclick="${closeStandalonePrefix}openWebcraftPlusPlanCheckout('monthly')">
                        <span>Join Monthly (${WEBCRAFT_PLUS_PLANS.monthly.priceDisplay})</span>
                    </button>
                </div>

                <div class="vip-plan-box highlight">
                    <div class="store-badge-box text-xs bg-amber-700 text-white border-amber-400 absolute top-2 right-2 font-bold">
                        SAVE 37% - BEST VALUE
                    </div>
                    <div class="store-card-title text-2xl text-amber-300">${WEBCRAFT_PLUS_PLANS.annual.name}</div>
                    <div class="text-3xl font-bold font-['VT323'] text-amber-300 my-1">${WEBCRAFT_PLUS_PLANS.annual.priceDisplay}</div>
                    <div class="text-xs text-white/80 font-['VT323']">${WEBCRAFT_PLUS_PLANS.annual.totalPriceDisplay}</div>
                    <div class="text-sm text-cyan-300 font-bold font-['VT323'] mt-2 flex items-center justify-center gap-1">
                        ${getPixelTectoniteGemSvg(14)}
                        <span>+${WEBCRAFT_PLUS_PLANS.annual.welcomeBonusTectonite} Tectonite Welcome Bonus!</span>
                    </div>
                    <button type="button" class="mc-box-btn mc-box-btn-gold !w-full !py-2 !text-lg mt-3" onclick="${closeStandalonePrefix}openWebcraftPlusPlanCheckout('annual')">
                        <span>Join Founders Annual ($29.99/yr)</span>
                    </button>
                </div>
            </div>
        `}

        <!-- Exclusive Founders VIP Cosmetics Preview -->
        <div class="store-box-card !p-3 mb-3">
            <div class="flex items-center justify-between mb-2">
                <div class="text-base font-bold font-['VT323'] text-amber-300 flex items-center gap-1.5">
                    ${getPixelCrownSvg(16)}
                    <span>EXCLUSIVE WEBCRAFT+ VIP COSMETICS</span>
                </div>
                <span class="text-xs text-white/80 font-['VT323']">Auto-unlocked with membership</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div class="bg-[#12161b] border-2 border-amber-400/80 p-2 text-center flex flex-col items-center">
                    <span class="store-badge-box text-[10px] text-amber-300 border-amber-600 bg-amber-950 mb-1">VIP FRAME</span>
                    <div class="w-10 h-10 bg-[#1b1204] border border-amber-400 flex items-center justify-center my-1">
                        ${getCosmeticItem(VIP_COSMETICS.FRAME.id)?.iconSvg || getPixelCrownSvg(20)}
                    </div>
                    <div class="store-card-title text-base truncate text-amber-300">${VIP_COSMETICS.FRAME.name}</div>
                    <div class="text-xs text-white/80 font-['VT323'] mb-2">Gilded Tectonite bezel</div>
                    <button type="button" class="mc-box-btn !w-full !py-1 !text-xs mt-auto" onclick="${closeStandalonePrefix}previewFromFeatured('${VIP_COSMETICS.FRAME.id}')">
                        Preview in Wardrobe
                    </button>
                </div>
                <div class="bg-[#12161b] border-2 border-amber-400/80 p-2 text-center flex flex-col items-center">
                    <span class="store-badge-box text-[10px] text-amber-300 border-amber-600 bg-amber-950 mb-1">VIP TITLE</span>
                    <div class="w-10 h-10 bg-[#1b1204] border border-amber-400 flex items-center justify-center my-1">
                        ${getCosmeticItem(VIP_COSMETICS.TITLE.id)?.iconSvg || getPixelCrownSvg(20)}
                    </div>
                    <div class="store-card-title text-base truncate text-amber-300">${VIP_COSMETICS.TITLE.prefixTag}</div>
                    <div class="text-xs text-white/80 font-['VT323'] mb-2">Founders gold nameplate</div>
                    <button type="button" class="mc-box-btn !w-full !py-1 !text-xs mt-auto" onclick="${closeStandalonePrefix}previewFromFeatured('${VIP_COSMETICS.TITLE.id}')">
                        Preview in Wardrobe
                    </button>
                </div>
                <div class="bg-[#12161b] border-2 border-cyan-400/80 p-2 text-center flex flex-col items-center">
                    <span class="store-badge-box text-[10px] text-cyan-300 border-cyan-600 bg-cyan-950 mb-1">VIP THEME</span>
                    <div class="w-10 h-10 bg-[#082f49] border border-cyan-400 flex items-center justify-center my-1">
                        ${getCosmeticItem(VIP_COSMETICS.THEME.id)?.iconSvg || getPixelTectoniteGemSvg(20)}
                    </div>
                    <div class="store-card-title text-base truncate text-cyan-300">${VIP_COSMETICS.THEME.name}</div>
                    <div class="text-xs text-white/80 font-['VT323'] mb-2">Gold &amp; crystal chassis</div>
                    <button type="button" class="mc-box-btn !w-full !py-1 !text-xs mt-auto" onclick="${closeStandalonePrefix}previewFromFeatured('${VIP_COSMETICS.THEME.id}')">
                        Preview in Wardrobe
                    </button>
                </div>
            </div>
        </div>

        <!-- Weekly VIP Quests -->
        <div class="store-box-card !p-3 mb-3">
            <div class="flex items-center justify-between mb-2">
                <span class="text-base font-bold font-['VT323'] text-cyan-300 flex items-center gap-1.5">
                    ${getPixelIconSvg('bounties', 16)}
                    <span>WEEKLY VIP CONTRACTS</span>
                </span>
                <span class="text-xs font-['VT323'] ${isVip ? 'text-emerald-400' : 'text-amber-300'}">${isVip ? 'Active in Quest Hub' : 'Unlocked with Webcraft+'}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="bg-[#111820] border border-[#334155] p-2.5 flex items-center justify-between gap-2">
                    <div>
                        <div class="text-amber-300 font-bold font-['VT323'] text-lg">Deep Strata Prospecting</div>
                        <div class="text-xs text-gray-300 font-['VT323']">Mine 15 Emerald or Diamond Ore veins</div>
                    </div>
                    <div class="text-right text-xs font-['VT323'] text-emerald-300 shrink-0">
                        <div>+100 Emeralds</div>
                        <div class="text-cyan-300">+10 Tectonite</div>
                    </div>
                </div>
                <div class="bg-[#111820] border border-[#334155] p-2.5 flex items-center justify-between gap-2">
                    <div>
                        <div class="text-pink-300 font-bold font-['VT323'] text-lg">Master Botanist</div>
                        <div class="text-xs text-gray-300 font-['VT323']">Harvest 8 Sunburst Melons or Luminous Flora</div>
                    </div>
                    <div class="text-right text-xs font-['VT323'] text-emerald-300 shrink-0">
                        <div>+80 Emeralds</div>
                        <div class="text-cyan-300">+8 Tectonite</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Benefits Table -->
        <div class="store-box-card !p-3">
            <h4 class="text-base font-bold font-['VT323'] text-amber-300 mb-2 flex items-center gap-1.5">
                ${getPixelSparkleSvg(16)}
                <span>WEBCRAFT+ BENEFITS COMPARISON</span>
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                <div class="bg-[#111820] border border-[#2b3543] p-2 flex items-start gap-2">
                    <div class="w-8 h-8 bg-blue-950/80 border border-blue-500 flex items-center justify-center shrink-0">${getPixelCheckSvg(16)}</div>
                    <div>
                        <div class="text-white font-['VT323'] text-base font-bold">100% Ad-Free</div>
                        <div class="text-white/80 font-['VT323'] text-xs">Instant 1-click claim on Supply Airdrops with zero video wait.</div>
                    </div>
                </div>
                <div class="bg-[#111820] border border-[#2b3543] p-2 flex items-start gap-2">
                    <div class="w-8 h-8 bg-cyan-950/80 border border-cyan-500 flex items-center justify-center shrink-0">${getPixelTectoniteGemSvg(16)}</div>
                    <div>
                        <div class="text-cyan-300 font-['VT323'] text-base font-bold">+15 Daily Tectonite</div>
                        <div class="text-white/80 font-['VT323'] text-xs">450+ Tectonite Gems every month via daily stipend claims.</div>
                    </div>
                </div>
                <div class="bg-[#111820] border border-[#2b3543] p-2 flex items-start gap-2">
                    <div class="w-8 h-8 bg-emerald-950/80 border border-emerald-500 flex items-center justify-center shrink-0">${getPixelEmeraldSvg(16)}</div>
                    <div>
                        <div class="text-emerald-400 font-['VT323'] text-base font-bold">1.5x Emerald Yield</div>
                        <div class="text-white/80 font-['VT323'] text-xs">50% bonus Emeralds per ore vein and 60/day mining cap.</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderWebcraftPlusDepartment() {
    const container = document.getElementById('shop-webcraft-plus-container');
    if (container) container.innerHTML = generateWebcraftPlusHTML(false);
}

export function openWebcraftPlusModal() {
    const modal = document.getElementById('webcraft-plus-modal');
    if (!modal) {
        openShop('webcraft_plus');
        return;
    }
    modal.classList.remove('hidden');
    renderStandaloneWebcraftPlus();
    updateWebcraftPlusCornerWidget();
}

export function closeWebcraftPlusModal() {
    const modal = document.getElementById('webcraft-plus-modal');
    if (modal) modal.classList.add('hidden');
    updateWebcraftPlusCornerWidget();
}

function renderStandaloneWebcraftPlus() {
    const body = document.getElementById('webcraft-plus-modal-body');
    if (body) body.innerHTML = generateWebcraftPlusHTML(true);
}

export function handleClaimDailyStipend() {
    const res = claimDailyStipend();
    if (res && res.success) {
        openUnlockCelebrationModal({
            title: 'DAILY VIP STIPEND!',
            subtitle: 'Webcraft+ Daily Tectonite Allocation',
            amountText: '+15 Tectonite Gems',
            iconType: 'tectonite'
        });
        updateShopBalances();
        updateWebcraftPlusCornerWidget();
        renderWebcraftPlusDepartment();
        renderStandaloneWebcraftPlus();
    }
}

export function updateWebcraftPlusCornerWidget() {
    const badge = document.getElementById('webcraft-plus-corner-badge');
    const titleEl = document.getElementById('vip-corner-title-text');
    const subtextEl = document.getElementById('vip-corner-subtext');
    const actionEl = document.getElementById('vip-corner-action-pill');

    if (badge) {
        const hudEl = (typeof document !== 'undefined') ? document.getElementById('hud') : null;
        const hudShown = Boolean(hudEl && hudEl.style && hudEl.style.display && hudEl.style.display !== 'none' && !hudEl.classList.contains('hidden'));
        const inGameplay = hudShown || (typeof window !== 'undefined' && (window.STATE === 'PLAYING' || window.STATE === 'PAUSED'));
        badge.classList.toggle('hidden', inGameplay);

        const subDetails = getSubscriptionDetails();
        if (subDetails.active) {
            if (titleEl) titleEl.innerText = 'WEBCRAFT+ ACTIVE';
            if (subDetails.canClaimStipend) {
                if (subtextEl) subtextEl.innerText = 'Daily +15 Tectonite Ready!';
                if (actionEl) {
                    actionEl.innerHTML = '<span>CLAIM</span>';
                    actionEl.className = 'vip-corner-pill-btn !bg-emerald-600 !border-emerald-300';
                }
            } else {
                if (subtextEl) subtextEl.innerText = `Active (${subDetails.daysRemaining}d left)`;
                if (actionEl) {
                    actionEl.innerHTML = '<span>LOUNGE</span>';
                    actionEl.className = 'vip-corner-pill-btn';
                }
            }
        } else {
            if (titleEl) titleEl.innerText = 'WEBCRAFT+ VIP PASS';
            if (subtextEl) subtextEl.innerText = '+15 Tectonite Daily | 1.5x Mining | Ad-Free';
            if (actionEl) {
                actionEl.innerHTML = '<span>JOIN</span>';
                actionEl.className = 'vip-corner-pill-btn';
            }
        }
    }

    const miningPromoText = document.getElementById('vault-mining-vip-promo-text');
    const miningPromoBtn = document.getElementById('vault-mining-vip-promo-btn');
    if (miningPromoText) {
        if (isSubscribed()) {
            miningPromoText.innerHTML = `<strong class="text-amber-300">Webcraft+ Active:</strong> 60 Vein Daily Cap (+50% Emerald Boost Active)`;
            if (miningPromoBtn) miningPromoBtn.style.display = 'none';
        } else {
            miningPromoText.innerHTML = `Boost cap to <strong class="text-amber-300">60 veins</strong> &amp; earn <strong class="text-emerald-400">+50% extra</strong> with Webcraft+ VIP!`;
            if (miningPromoBtn) miningPromoBtn.style.display = '';
        }
    }
}

// =============================================================================
// DEPARTMENT 5: SUPPLY DROPS, PITY METER & CRATE UNBOXING SPIN ANIMATION
// =============================================================================

function renderSupplyDropDepartment() {
    const container = document.getElementById('shop-supply-drop-container');
    if (!container) return;

    const status = getSupplyDropStatus();
    const isVip = isSubscribed();
    const segmentsHtml = Array.from({ length: status.pityMax }, (_, i) =>
        `<div class="supply-pity-segment ${i < status.pityCount ? 'filled' : ''}"></div>`
    ).join('');

    container.innerHTML = `
        <!-- Pity Progress Bar -->
        <div class="supply-pity-box">
            <div class="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <div class="flex items-center gap-2">
                    <span class="inline-flex items-center">${getPixelTectoniteGemSvg(16)}</span>
                    <span class="text-lg font-bold font-['VT323'] text-cyan-300">CORE JACKPOT PITY METER</span>
                </div>
                <span class="text-sm font-['VT323'] text-amber-300 font-bold">${status.pityCount} / ${status.pityMax} Crates (${status.pityMax - status.pityCount} until guaranteed +20 Tectonite!)</span>
            </div>
            <div class="supply-pity-track">${segmentsHtml}</div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
            <!-- 24h Daily Crate -->
            <div class="store-box-card text-center items-center">
                <div class="store-badge-box text-xs mb-2">24H DAILY SUPPLY CRATE</div>
                <div class="w-14 h-14 bg-[#12161b] border-2 border-amber-500/80 flex items-center justify-center my-2">
                    ${getPixelCrateSvg(36)}
                </div>
                <div class="store-card-title text-2xl">Daily Supply Crate</div>
                <p class="store-card-desc text-sm my-1 max-w-xs">Spin the unboxing reel once every 24h for Emeralds or rare Tectonite Gems.</p>
                <div class="w-full mt-auto pt-3 border-t border-[#232b36]">
                    ${status.canClaimFree ? `
                        <button type="button" class="mc-box-btn mc-box-btn-green !w-full !py-2.5 !text-lg" onclick="claimFreeDailyCrate()">
                            Open &amp; Spin Crate
                        </button>
                    ` : `
                        <div class="text-center">
                            <span class="text-xs text-gray-400 font-['VT323']">Next crate ready in:</span>
                            <div id="supply-free-timer-val" class="text-amber-300 font-bold font-['VT323'] text-xl">${formatMsToTime(status.freeMsLeft)}</div>
                        </div>
                    `}
                </div>
            </div>

            <!-- 3/3 Daily Sponsor Airdrop -->
            <div class="store-box-card text-center items-center">
                <div class="store-badge-box text-xs mb-2 ${isVip ? 'text-amber-300 border-amber-600 bg-amber-950' : 'text-cyan-300 border-cyan-600 bg-cyan-950'}">
                    ${isVip ? 'VIP INSTANT AIRDROP' : 'SPONSOR AIRDROP'}
                </div>
                <div class="w-14 h-14 bg-[#082f49] border-2 border-cyan-400 flex items-center justify-center my-2">
                    ${getPixelTectoniteGemSvg(36)}
                </div>
                <div class="store-card-title text-2xl">Supply Airdrop (+5 Tectonite)</div>
                <p class="store-card-desc text-sm my-1 max-w-xs">
                    ${isVip
                        ? 'Webcraft+ VIP Perk: Instant airdrop unboxing without sponsor broadcast wait!'
                        : 'Watch a brief sponsor video to unbox +5 Tectonite Gems and advance your Pity Meter! (3 per day)'}
                </p>
                <div class="w-full mt-auto pt-3 border-t border-[#232b36]">
                    <div class="text-xs text-cyan-300 font-['VT323'] mb-2">Airdrops claimed today: ${status.maxAds - status.adsRemainingToday} / ${status.maxAds}</div>
                    ${status.canWatchAd ? `
                        <button type="button" class="mc-box-btn mc-box-btn-tectonite !w-full !py-2.5 !text-lg" onclick="claimRewardedAdDrop()">
                            <span>${isVip ? 'Instant VIP Airdrop (+5)' : 'Watch Video for +5 Tectonite'}</span>
                            <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(16)}</span>
                        </button>
                    ` : (status.adsRemainingToday === 0 ? `
                        <button type="button" class="mc-box-btn !w-full !py-2.5 !text-base" onclick="switchShopDepartment('exchange')">
                            Daily Limit (3/3) — Visit Refinery
                        </button>
                    ` : `
                        <div class="text-center">
                            <span class="text-xs text-gray-400 font-['VT323']">Cooldown:</span>
                            <div id="supply-ad-timer-val" class="text-cyan-300 font-bold font-['VT323'] text-xl">${formatMsToTime(status.adMsLeft)}</div>
                        </div>
                    `)}
                </div>
            </div>
        </div>

        ${!isVip ? `
            <div class="vip-mining-promo-banner cursor-pointer mt-3" onclick="switchShopDepartment('webcraft_plus')">
                <div class="flex items-center gap-2 min-w-0">
                    ${getPixelCrownSvg(20, 'vip-crown-svg-animated shrink-0')}
                    <span class="text-sm font-['VT323'] text-white truncate">
                        Upgrade to <strong class="text-amber-300">Webcraft+ VIP</strong> to skip all sponsor videos instantly!
                    </span>
                </div>
                <button type="button" class="mc-box-btn mc-box-btn-gold !py-0.5 !px-3 !text-sm shrink-0">GO AD-FREE</button>
            </div>
        ` : ''}
    `;
}

function launchCrateUnboxingAnimation(prize) {
    pendingUnboxingPrize = prize;
    const modal = document.getElementById('store-crate-unboxing-modal');
    if (!modal) {
        finishCrateUnboxingClaim();
        return;
    }

    const reel = document.getElementById('crate-unbox-reel');
    const statusEl = document.getElementById('crate-unbox-status');
    const claimBtn = document.getElementById('crate-unbox-claim-btn');

    modal.classList.remove('hidden');
    if (statusEl) statusEl.innerText = 'Spinning Supply Crate...';
    if (claimBtn) {
        claimBtn.disabled = true;
        claimBtn.classList.add('opacity-60');
        claimBtn.innerText = 'Unlocking...';
    }

    if (reel) {
        const decoys = [
            { label: '+30 Emeralds', icon: getPixelEmeraldSvg(24), cls: '' },
            { label: '+3 Tectonite', icon: getPixelTectoniteGemSvg(24), cls: 'rare' },
            { label: '+55 Emeralds', icon: getPixelEmeraldSvg(24), cls: '' },
            { label: '+5 Tectonite', icon: getPixelTectoniteGemSvg(24), cls: 'rare' },
            { label: '+75 Emeralds', icon: getPixelEmeraldSvg(24), cls: '' },
            { label: '+20 Jackpot', icon: getPixelTectoniteGemSvg(24), cls: 'jackpot' }
        ];
        const totalTiles = 30;
        const winIndex = 24;
        const tilesHtml = [];
        for (let i = 0; i < totalTiles; i++) {
            const tile = (i === winIndex)
                ? {
                    label: prize.shortLabel,
                    icon: prize.iconType === 'emerald' ? getPixelEmeraldSvg(26) : getPixelTectoniteGemSvg(26),
                    cls: prize.jackpot ? 'jackpot' : (prize.iconType === 'tectonite' ? 'rare' : '')
                }
                : decoys[(i * 7 + Math.floor(Math.random() * decoys.length)) % decoys.length];

            tilesHtml.push(`
                <div class="crate-unbox-tile ${tile.cls}">
                    <div>${tile.icon}</div>
                    <div class="text-xs font-bold text-white leading-none">${tile.label}</div>
                </div>
            `);
        }
        reel.innerHTML = tilesHtml.join('');
        reel.style.transform = 'translateX(0px)';

        if (unboxingAnimFrame) cancelAnimationFrame(unboxingAnimFrame);

        const tilePitch = 94; // 86px width + 8px gap
        const viewportW = reel.parentElement ? reel.parentElement.clientWidth : 520;
        const targetOffset = (winIndex * tilePitch + 43 + 12) - (viewportW / 2);
        const startTime = performance.now();
        const duration = 2200;

        const step = (now) => {
            const t = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const currentX = -targetOffset * eased;
            reel.style.transform = `translateX(${currentX.toFixed(1)}px)`;

            if (t < 1) {
                unboxingAnimFrame = requestAnimationFrame(step);
            } else {
                if (statusEl) statusEl.innerText = `Result: ${prize.amountText}!`;
                if (claimBtn) {
                    claimBtn.disabled = false;
                    claimBtn.classList.remove('opacity-60');
                    claimBtn.innerText = `Claim ${prize.amountText}!`;
                }
                playUiSound('ad_reward');
            }
        };
        unboxingAnimFrame = requestAnimationFrame(step);
    } else {
        if (claimBtn) {
            claimBtn.disabled = false;
            claimBtn.innerText = `Claim ${prize.amountText}!`;
        }
    }
}

export function finishCrateUnboxingClaim() {
    if (unboxingAnimFrame) {
        cancelAnimationFrame(unboxingAnimFrame);
        unboxingAnimFrame = null;
    }
    const modal = document.getElementById('store-crate-unboxing-modal');
    if (modal) modal.classList.add('hidden');

    const prize = pendingUnboxingPrize;
    pendingUnboxingPrize = null;
    if (!prize) return;

    if (prize.emeralds > 0) addPlayerEmeralds(prize.emeralds);
    if (prize.tectonite > 0) addPlayerTectoniteGems(prize.tectonite);

    logStoreReceipt({
        itemId: prize.receiptId || 'supply_drop',
        itemName: prize.title,
        category: 'supply_drop',
        amountLabel: prize.amountText,
        currency: 'DROP'
    });

    openUnlockCelebrationModal({
        title: prize.title,
        subtitle: prize.subtitle,
        amountText: prize.amountText,
        iconType: prize.iconType
    });

    updateShopBalances();
    renderSupplyDropDepartment();
}

export function closeCrateUnboxingModal() {
    if (pendingUnboxingPrize) {
        finishCrateUnboxingClaim();
        return;
    }
    const modal = document.getElementById('store-crate-unboxing-modal');
    if (modal) modal.classList.add('hidden');
}

export function claimFreeDailyCrate() {
    const status = getSupplyDropStatus();
    if (!status.canClaimFree) {
        showToast('Daily Supply Crate is currently on cooldown!');
        return;
    }

    recordFreeCrateClaim();
    const pity = advanceSupplyPity();

    let prize;
    if (pity.triggeredJackpot) {
        prize = {
            title: 'CORE JACKPOT DROP!',
            subtitle: 'Pity Meter (5/5) triggered guaranteed bonus Tectonite Gems!',
            amountText: '+20 Tectonite Gems',
            shortLabel: '+20 Jackpot',
            iconType: 'tectonite',
            tectonite: 20,
            emeralds: 0,
            jackpot: true,
            receiptId: 'daily_crate_jackpot'
        };
    } else if (Math.random() < 0.38) {
        const amt = 3 + Math.floor(Math.random() * 5);
        prize = {
            title: 'DAILY CRATE REWARD!',
            subtitle: 'Compressed Tectonite crystal cache unboxed',
            amountText: `+${amt} Tectonite Gems`,
            shortLabel: `+${amt} Tectonite`,
            iconType: 'tectonite',
            tectonite: amt,
            emeralds: 0,
            receiptId: 'daily_crate_tectonite'
        };
    } else {
        const amt = 30 + Math.floor(Math.random() * 51);
        prize = {
            title: 'DAILY CRATE REWARD!',
            subtitle: 'High-grade mined Emeralds unboxed',
            amountText: `+${amt} Emeralds`,
            shortLabel: `+${amt} Emeralds`,
            iconType: 'emerald',
            tectonite: 0,
            emeralds: amt,
            receiptId: 'daily_crate_emerald'
        };
    }

    launchCrateUnboxingAnimation(prize);
}

export function claimRewardedAdDrop() {
    showRewardedAd({
        placementName: 'rewarded_supply_drop',
        rewardTitle: '+5 Tectonite Gems',
        onRewardGranted: () => {
            recordRewardedAdClaim();
            const pity = advanceSupplyPity();
            const totalTectonite = pity.triggeredJackpot ? 25 : 5;
            launchCrateUnboxingAnimation({
                title: pity.triggeredJackpot ? 'AIRDROP + PITY JACKPOT!' : 'SUPPLY AIRDROP REWARD!',
                subtitle: pity.triggeredJackpot
                    ? 'Airdrop +5 plus Pity Meter 5/5 (+20 bonus Tectonite Gems)!'
                    : 'Sponsor Supply Airdrop delivered to your Vault!',
                amountText: `+${totalTectonite} Tectonite Gems`,
                shortLabel: `+${totalTectonite} Tectonite`,
                iconType: 'tectonite',
                tectonite: totalTectonite,
                emeralds: 0,
                jackpot: pity.triggeredJackpot,
                receiptId: 'sponsor_airdrop'
            });
        }
    });
}

function formatMsToTime(ms) {
    const totalSecs = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    return `${m}m ${s}s`;
}

// =============================================================================
// DEPARTMENT 6: MINERAL REFINERY (EMERALDS -> TECTONITE GEMS)
// =============================================================================

export function setRefineryBatch(mode) {
    currentRefineryBatch = mode;
    renderExchangeDepartment();
}

function resolveBatchCount(emeraldCost, playerEmeralds) {
    if (currentRefineryBatch === 'max') {
        return Math.max(1, Math.floor(playerEmeralds / emeraldCost));
    }
    return Math.max(1, Number(currentRefineryBatch) || 1);
}

function renderExchangeDepartment() {
    const container = document.getElementById('shop-exchange-cards-container');
    const batchBar = document.getElementById('shop-refinery-batch-bar');
    const rateInfo = document.getElementById('shop-refinery-rate-info');
    if (!container) return;

    const emeralds = getPlayerEmeralds();
    const tectonite = getPlayerTectoniteGems();

    if (rateInfo) {
        rateInfo.innerHTML = `
            <span class="inline-flex items-center justify-center gap-3 flex-wrap text-gray-300">
                <span>Wallet: <strong class="text-emerald-400">${emeralds.toLocaleString()}</strong> Emeralds</span>
                <span>|</span>
                <span><strong class="text-cyan-300">${tectonite.toLocaleString()}</strong> Tectonite Gems</span>
            </span>
        `;
    }

    if (batchBar) {
        const batches = [
            { val: 1, label: 'x1' },
            { val: 5, label: 'x5' },
            { val: 10, label: 'x10' },
            { val: 'max', label: 'MAX' }
        ];
        batchBar.innerHTML = `
            <div class="flex items-center gap-2 flex-wrap justify-center">
                <span class="text-base font-['VT323'] text-cyan-300 font-bold">BATCH MULTIPLIER:</span>
                ${batches.map(b => `
                    <button type="button" class="refinery-batch-btn ${currentRefineryBatch === b.val ? 'active' : ''}" onclick="setRefineryBatch(${typeof b.val === 'string' ? `'${b.val}'` : b.val})">
                        ${b.label}
                    </button>
                `).join('')}
            </div>
        `;
    }

    container.innerHTML = REFINERY_TIERS.map(t => {
        const batchCount = resolveBatchCount(t.emeraldCost, emeralds);
        const totalCost = t.emeraldCost * batchCount;
        const totalGain = t.tectoniteGain * batchCount;
        const canAfford = emeralds >= totalCost;

        const btnHtml = canAfford
            ? `
                <button type="button" class="mc-box-btn mc-box-btn-tectonite !w-full !py-2" onclick="performShopMineralRefine(${t.emeraldCost}, ${t.tectoniteGain}, ${batchCount})">
                    <span>Refine +${totalGain}</span>
                    <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(14)}</span>
                </button>
            `
            : `
                <button type="button" class="mc-box-btn !w-full !py-2" onclick="showRefineryNeedEmeralds(${totalCost - emeralds})">
                    <span>Need ${totalCost - emeralds} Emeralds</span>
                </button>
            `;

        return `
            <div class="store-box-card" id="refinery-card-${t.id}">
                <div class="flex items-center justify-between mb-2">
                    <span class="store-card-title text-xl">${escapeHtml(t.title)}</span>
                    <span class="store-badge-box text-xs text-cyan-300 border-cyan-600">${escapeHtml(t.note)}</span>
                </div>
                <div class="flex items-center justify-center gap-3 my-3 p-3 bg-[#111820] border-2 border-[#2b3543]">
                    <span class="text-emerald-400 font-bold font-['VT323'] text-2xl flex items-center gap-1">
                        ${totalCost} <span class="inline-flex items-center">${getPixelEmeraldSvg(18)}</span>
                    </span>
                    <span class="text-gray-400 inline-flex items-center">${getPixelArrowRightSvg(16)}</span>
                    <span class="text-cyan-300 font-bold font-['VT323'] text-2xl flex items-center gap-1">
                        +${totalGain} <span class="inline-flex items-center">${getPixelTectoniteGemSvg(18)}</span>
                    </span>
                </div>
                <div class="text-xs text-gray-300 font-['VT323'] text-center mb-3">${escapeHtml(t.subtitle)} (${batchCount}x batch)</div>
                <div class="mt-auto">${btnHtml}</div>
            </div>
        `;
    }).join('');
}

export function showRefineryNeedEmeralds(missing) {
    showToast(`Need ${missing} more Emeralds! Mine Emerald Ore, complete Bounties, or claim Supply Crates.`);
}

export function performShopMineralRefine(emeraldCost, tectoniteGain, batchCount = 1) {
    const res = performMineralRefine(emeraldCost, tectoniteGain, batchCount);
    updateShopBalances();
    renderExchangeDepartment();
    if (res && res.success) {
        const container = document.getElementById('shop-exchange-cards-container');
        if (container) {
            container.querySelectorAll('.store-box-card').forEach(card => {
                card.classList.remove('refinery-spark-flash');
                void card.offsetWidth;
                card.classList.add('refinery-spark-flash');
            });
        }
    }
}

export function renderTectoniteRefineryUI() {
    if (currentShopDepartment === 'exchange') {
        renderExchangeDepartment();
    }
}

// =============================================================================
// DEPARTMENT 7: ATLAS FRONTIER OUTPOST
// =============================================================================

export function filterShopAtlasCategory(cat) {
    currentAtlasFilter = cat || 'all';
    renderAtlasDepartment();
}

function getAtlasItemTextureHtml(itemId, name) {
    if (typeof window !== 'undefined' && window.textures && window.textures[itemId]?.src) {
        return `<img src="${window.textures[itemId].src}" class="w-8 h-8 pixelated object-contain" alt="${escapeHtml(name)}" />`;
    }
    return getPixelOutpostSvg(26);
}

function renderAtlasDepartment() {
    const grid = document.getElementById('shop-atlas-grid');
    const header = document.getElementById('shop-atlas-header');
    const filtersEl = document.getElementById('shop-atlas-filters');
    if (!grid) return;

    const talked = (typeof window !== 'undefined' && typeof window.hasPlayerTalkedToKael === 'function')
        ? window.hasPlayerTalkedToKael()
        : false;

    if (header) {
        header.style.display = '';
        header.innerHTML = talked
            ? `<span class="text-cyan-300 font-bold">Atlas Frontier Outpost:</span> Kael's Frontier Surveyor requisitions — rare blueprints, mobility gadgets, biome seeds, and Tectonite gear.`
            : `<span class="text-amber-300 font-bold">Atlas Frontier Manifest (Preview):</span> Speak with Kael, the Atlas Frontier Surveyor when his Survey Drop Pod lands in your world to authorize live requisitions.`;
    }

    if (filtersEl) {
        const cats = [
            { id: 'all', label: 'All Manifest' },
            { id: 'materials', label: 'Blueprints & Alloys' },
            { id: 'gear', label: 'Tools & Gadgets' },
            { id: 'tiles', label: 'Stations & Blocks' },
            { id: 'flora', label: 'Biome Flora' },
            { id: 'relic', label: 'Audio Relics' }
        ];
        filtersEl.innerHTML = cats.map(c => `
            <button type="button" class="shop-filter-btn ${currentAtlasFilter === c.id ? 'active' : ''}" onclick="filterShopAtlasCategory('${c.id}')">
                ${c.label}
            </button>
        `).join('');
    }

    const catalog = AtlasTradeManager.getTrades ? AtlasTradeManager.getTrades() : ATLAS_CATALOG;
    const filtered = currentAtlasFilter === 'all' ? catalog : catalog.filter(t => t.category === currentAtlasFilter);
    const tectoniteGems = getPlayerTectoniteGems();

    grid.className = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 overflow-y-auto custom-scrollbar flex-1 min-h-0 p-1';
    grid.innerHTML = filtered.map(trade => {
        const stock = AtlasTradeManager.getStock(trade.id);
        const canAfford = tectoniteGems >= trade.cost;
        const inStock = stock > 0;

        let btnHtml = '';
        if (!talked) {
            btnHtml = `<button type="button" class="mc-box-btn !w-full !py-1.5 !text-sm mt-auto" onclick="showToast('Meet Kael at his Atlas Survey Drop Pod in-world to authorize trades!')">Meet Kael in World (${trade.cost} Tectonite)</button>`;
        } else if (!inStock) {
            btnHtml = `<button type="button" class="mc-box-btn disabled !w-full !py-1.5 !text-sm mt-auto" disabled>Out of Stock</button>`;
        } else if (canAfford) {
            btnHtml = `
                <button type="button" class="mc-box-btn mc-box-btn-tectonite !w-full !py-1.5 !text-sm mt-auto" onclick="executeAtlasTrade('${trade.id}')">
                    <span>Requisition (${trade.cost})</span>
                    <span class="inline-flex items-center ml-1">${getPixelTectoniteGemSvg(13)}</span>
                </button>
            `;
        } else {
            btnHtml = `
                <button type="button" class="mc-box-btn !w-full !py-1.5 !text-sm mt-auto" onclick="switchShopDepartment('exchange')">
                    <span>Need ${trade.cost - tectoniteGems} Tectonite</span>
                </button>
            `;
        }

        return `
            <div class="store-box-card">
                <div class="flex items-center justify-between mb-1.5">
                    <span class="store-badge-box text-xs text-cyan-300 border-cyan-600">${escapeHtml(trade.category)}</span>
                    <span class="text-xs font-['VT323'] ${inStock ? 'text-emerald-400' : 'text-red-400'}">
                        STOCK: ${stock}/${trade.baseStock}
                    </span>
                </div>
                <div class="flex items-start gap-2.5 mb-2">
                    <div class="w-10 h-10 bg-[#12161b] border-2 border-[#2b3543] flex items-center justify-center shrink-0">
                        ${getAtlasItemTextureHtml(trade.itemId, trade.name)}
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="store-card-title text-lg truncate">${escapeHtml(trade.name)}</div>
                        <p class="store-card-desc text-xs line-clamp-2 m-0 mt-0.5">${escapeHtml(trade.description)}</p>
                    </div>
                </div>
                <div class="flex items-center justify-between text-xs font-['VT323'] text-cyan-300 mb-2">
                    <span>Cost:</span>
                    <span class="text-base font-bold flex items-center gap-1">${trade.cost} ${getPixelTectoniteGemSvg(13)}</span>
                </div>
                ${btnHtml}
            </div>
        `;
    }).join('');
}

export function executeAtlasTrade(tradeId) {
    const ok = AtlasTradeManager.buyItem(tradeId);
    updateShopBalances();
    renderAtlasDepartment();
    return ok;
}

// =============================================================================
// DEPARTMENT 8: MY LOCKER (PRESETS, DUAL PREVIEW, PROMO CODES, RECEIPTS)
// =============================================================================

export function filterShopLockerCategory(cat) {
    currentLockerCategory = cat || 'all';
    ['all', 'frame', 'banner', 'title', 'theme'].forEach(c => {
        const pill = document.getElementById(`locker-filter-${c}`);
        if (pill) pill.classList.toggle('active', c === currentLockerCategory);
    });
    renderLockerDepartment();
}

export function saveLockerPreset(slotIdx) {
    saveOutfitPreset(slotIdx);
    renderLockerDepartment();
}

export async function loadLockerPreset(slotIdx) {
    await loadOutfitPreset(slotIdx);
    updateStoreLockerShowcase();
    updateStoreShowcase();
    renderLockerDepartment();
}

export function deleteLockerPresetSlot(slotIdx) {
    deleteOutfitPreset(slotIdx);
    renderLockerDepartment();
}

export async function randomizeLockerLook() {
    await randomizeCosmeticLoadout();
    updateStoreLockerShowcase();
    updateStoreShowcase();
    renderLockerDepartment();
}

export async function resetLockerLook() {
    await resetCosmeticLoadout();
    updateStoreLockerShowcase();
    updateStoreShowcase();
    renderLockerDepartment();
}

export function toggleStoreReceiptsDrawer() {
    isReceiptsDrawerOpen = !isReceiptsDrawerOpen;
    renderLockerReceipts();
}

function renderLockerReceipts() {
    const drawer = document.getElementById('shop-receipts-drawer');
    if (!drawer) return;
    drawer.classList.toggle('hidden', !isReceiptsDrawerOpen);
    if (!isReceiptsDrawerOpen) return;

    const receipts = getStoreReceipts();
    if (receipts.length === 0) {
        drawer.innerHTML = `<div class="text-center py-4 font-['VT323'] text-base text-gray-400">No store receipts recorded yet.</div>`;
        return;
    }

    drawer.innerHTML = `
        <div class="flex items-center justify-between border-b border-[#334155] pb-1.5 mb-2">
            <span class="font-['VT323'] text-lg font-bold text-amber-300 flex items-center gap-1.5">${getPixelReceiptSvg(15)} TRANSACTION RECEIPTS (${receipts.length})</span>
            <button type="button" class="text-xs font-['VT323'] text-gray-300 hover:text-white underline cursor-pointer" onclick="toggleStoreReceiptsDrawer()">Hide</button>
        </div>
        ${receipts.map(r => {
            const dateStr = r.timestamp ? new Date(r.timestamp).toLocaleString() : '';
            return `
                <div class="locker-receipt-row">
                    <div class="min-w-0">
                        <div class="text-white font-bold truncate">${escapeHtml(r.itemName)}</div>
                        <div class="text-xs text-gray-400">${escapeHtml(r.txId)} &bull; ${escapeHtml(dateStr)}</div>
                    </div>
                    <span class="text-cyan-300 font-bold shrink-0">${escapeHtml(r.amountLabel)}</span>
                </div>
            `;
        }).join('')}
    `;
}

export function redeemStorePromoCode() {
    const input = document.getElementById('shop-promo-input');
    const code = input ? input.value : '';
    const res = redeemPromoCode(code);
    if (res && res.success) {
        if (input) input.value = '';
        updateShopBalances();
        renderLockerDepartment();
        openUnlockCelebrationModal({
            title: 'PROMO CODE REDEEMED!',
            subtitle: res.promo.description,
            amountText: res.promo.title,
            iconType: 'tectonite'
        });
    }
}

export function updateStoreLockerShowcase() {
    const cust = getPlayerCustomization();
    renderDualPreviewInto({
        cardEl: document.getElementById('store-locker-card'),
        bannerEl: document.getElementById('store-locker-banner'),
        frameEl: document.getElementById('store-locker-avatar-frame'),
        crownEl: document.getElementById('store-locker-crown-badge'),
        headCanvasEl: document.getElementById('store-locker-avatar-canvas'),
        fullAvatarCanvasEl: document.getElementById('store-locker-full-avatar-canvas'),
        titleEl: document.getElementById('store-locker-title-badge'),
        nameEl: document.getElementById('store-locker-username'),
        tagEl: document.getElementById('store-locker-tag'),
        activeFrame: cust.avatarFrame || 'frame_classic',
        activeBanner: cust.bannerPattern || 'banner_slate',
        activeTitle: cust.titlePlate || 'title_novice',
        activeTheme: cust.cardTheme || 'theme_slate'
    });
}

function renderLockerDepartment() {
    const grid = document.getElementById('shop-locker-grid');
    const equippedBar = document.getElementById('shop-locker-equipped-bar');
    const presetsBar = document.getElementById('shop-locker-presets-bar');

    const unlocked = getPlayerUnlockedCosmetics();
    const cust = getPlayerCustomization();

    if (equippedBar) {
        const frameName = getCosmeticItem(cust.avatarFrame)?.name || 'Classic Square';
        const bannerName = getCosmeticItem(cust.bannerPattern)?.name || 'Slate Minimal';
        const titleName = getCosmeticItem(cust.titlePlate)?.name || 'Novice Crafter';
        const themeName = getCosmeticItem(cust.cardTheme)?.name || 'Slate Classic';
        const receiptCount = getStoreReceipts().length;

        equippedBar.innerHTML = `
            <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
                <div class="text-sm font-['VT323'] text-amber-300 font-bold flex items-center gap-1.5">
                    ${getPixelShieldSvg(14)}
                    <span>EQUIPPED LOADOUT (${unlocked.length} / ${COSMETICS_CATALOG.length} UNLOCKED)</span>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" class="mc-box-btn mc-box-btn-tectonite !text-xs !py-1 !px-2.5" onclick="randomizeLockerLook()">Randomize Look</button>
                    <button type="button" class="mc-box-btn !text-xs !py-1 !px-2.5" onclick="resetLockerLook()">Reset Default</button>
                    <button type="button" class="mc-box-btn mc-box-btn-gold !text-xs !py-1 !px-2.5" onclick="toggleStoreReceiptsDrawer()">
                        <span class="inline-flex items-center">${getPixelReceiptSvg(13)}</span>
                        <span>Receipts (${receiptCount})</span>
                    </button>
                </div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-['VT323']">
                <div class="bg-[#111820] border border-[#2b3543] px-2 py-1"><span class="text-gray-400">FRAME:</span> <strong class="text-white">${escapeHtml(frameName)}</strong></div>
                <div class="bg-[#111820] border border-[#2b3543] px-2 py-1"><span class="text-gray-400">BANNER:</span> <strong class="text-white">${escapeHtml(bannerName)}</strong></div>
                <div class="bg-[#111820] border border-[#2b3543] px-2 py-1"><span class="text-gray-400">TITLE:</span> <strong class="text-amber-300">${escapeHtml(titleName)}</strong></div>
                <div class="bg-[#111820] border border-[#2b3543] px-2 py-1"><span class="text-gray-400">THEME:</span> <strong class="text-cyan-300">${escapeHtml(themeName)}</strong></div>
            </div>
        `;
    }

    if (presetsBar) {
        const presets = getOutfitPresets();
        presetsBar.innerHTML = `
            <div class="text-xs font-['VT323'] text-cyan-300 font-bold mb-1.5 flex items-center gap-1.5">
                ${getPixelLayersSvg(13)}
                <span>CUSTOM OUTFIT PRESETS (3 SLOTS)</span>
            </div>
            <div class="locker-presets-grid">
                ${presets.map((p, idx) => {
                    const pFrame = p ? (getCosmeticItem(p.avatarFrame)?.name || 'Custom') : 'Empty Slot';
                    const pTheme = p ? (getCosmeticItem(p.cardTheme)?.name || 'Classic') : 'Save current look';
                    return `
                        <div class="locker-preset-slot ${p ? 'filled' : ''}">
                            <div class="flex items-center justify-between">
                                <span class="font-['VT323'] text-base font-bold text-white">Preset ${idx + 1}</span>
                                ${p ? `<button type="button" class="text-xs font-['VT323'] text-red-400 hover:underline cursor-pointer" onclick="deleteLockerPresetSlot(${idx})">Clear</button>` : ''}
                            </div>
                            <div class="font-['VT323'] text-xs text-gray-300 truncate">${escapeHtml(pFrame)} &bull; ${escapeHtml(pTheme)}</div>
                            <div class="flex items-center gap-1.5 mt-auto">
                                <button type="button" class="mc-box-btn mc-box-btn-blue !text-xs !py-0.5 !px-2 flex-1" onclick="saveLockerPreset(${idx})">Save</button>
                                <button type="button" class="mc-box-btn ${p ? 'mc-box-btn-green' : 'disabled'} !text-xs !py-0.5 !px-2 flex-1" ${p ? `onclick="loadLockerPreset(${idx})"` : 'disabled'}>Load</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    renderLockerReceipts();
    updateStoreLockerShowcase();

    if (!grid) return;

    const items = currentLockerCategory === 'all'
        ? COSMETICS_CATALOG
        : getCosmeticsByCategory(currentLockerCategory);

    const ownedItems = items.filter(it => unlocked.includes(it.id) || it.isDefault);

    if (ownedItems.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-10 text-center flex flex-col items-center justify-center gap-2">
                <div class="text-amber-300 font-['VT323'] text-2xl">No unlocked items in this category!</div>
                <p class="text-gray-300 font-['VT323'] text-base m-0">Visit the Wardrobe to unlock biome frames, banners, titles, and themes.</p>
                <button type="button" class="mc-box-btn mc-box-btn-tectonite !w-auto !px-4 !py-1.5 !text-lg mt-2" onclick="switchShopDepartment('cosmetics')">Browse Wardrobe</button>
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
        const rarity = RARITY_INFO[(item.rarity || 'common').toLowerCase()] || RARITY_INFO.common;

        return `
            <div class="store-box-card ${isEquipped ? '!border-amber-400' : ''}" style="border-left: 4px solid ${rarity.color}">
                <div class="flex items-center justify-between mb-2">
                    <span class="store-badge-box text-xs" style="color:${rarity.color}">${item.rarity}</span>
                    <span class="text-xs font-['VT323'] text-gray-300 uppercase">${item.category}</span>
                </div>
                <div class="flex items-start gap-2.5 mb-2">
                    <div class="w-10 h-10 bg-[#12161b] border-2 border-[#2b3543] flex items-center justify-center shrink-0" title="${escapeHtml(item.name)}">
                        ${item.iconSvg || ''}
                    </div>
                    <div class="flex-1 min-w-0 text-left">
                        <div class="store-card-title truncate" style="color:${rarity.color}">${escapeHtml(item.name)}</div>
                        <p class="store-card-desc text-xs line-clamp-2 m-0 mt-1">${escapeHtml(item.description)}</p>
                    </div>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-[#242c38] mt-auto">
                    <span class="text-xs text-emerald-400 font-['VT323']">UNLOCKED</span>
                    <button type="button" class="mc-box-btn ${isEquipped ? 'mc-box-btn-green' : 'mc-box-btn-blue'} !text-xs !py-1 !px-3" onclick="equipCosmeticItem('${item.id}')">
                        ${isEquipped ? 'Equipped' : 'Equip'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// =============================================================================
// CELEBRATION UNLOCK MODAL
// =============================================================================

export function openUnlockCelebrationModal(details = {}) {
    const modal = document.getElementById('store-unlock-celebration-modal');
    if (!modal) return;

    modal.classList.remove('hidden');

    const titleEl = document.getElementById('celebration-title');
    const subtitleEl = document.getElementById('celebration-subtitle');
    const amountEl = document.getElementById('celebration-amount-text');
    const iconEl = document.getElementById('celebration-icon-frame');

    if (titleEl) titleEl.innerText = details.title || 'UNLOCKED!';
    if (subtitleEl) subtitleEl.innerText = details.subtitle || '';
    if (amountEl) amountEl.innerText = details.amountText || '';

    if (iconEl) {
        if (details.iconType === 'tectonite') {
            iconEl.innerHTML = getPixelTectoniteGemSvg(48);
        } else if (details.iconType === 'emerald') {
            iconEl.innerHTML = getPixelEmeraldSvg(48);
        } else if (details.iconType === 'crown') {
            iconEl.innerHTML = getPixelCrownSvg(48);
        } else if (details.item && details.item.iconSvg) {
            iconEl.innerHTML = details.item.iconSvg;
        } else {
            iconEl.innerHTML = getPixelTectoniteGemSvg(48);
        }
    }

    playUiSound('purchase_fanfare');
}

export function closeUnlockCelebrationModal() {
    const modal = document.getElementById('store-unlock-celebration-modal');
    if (modal) modal.classList.add('hidden');
}

export const ShopUI = {
    openShop,
    closeShop,
    switchShopDepartment,
    renderShopDepartment,
    filterShopCosmeticsCategory,
    filterShopCosmeticsOwnership,
    filterShopCosmeticsRarity,
    sortShopCosmetics,
    searchShopCosmetics,
    clearShopSearch,
    resetWardrobeFilters,
    toggleCosmeticWishlist,
    filterShopLockerCategory,
    filterShopAtlasCategory,
    tryOnCosmeticItem,
    revertStoreTryOn,
    previewFromFeatured,
    previewStoreBundle,
    openVaultPackCheckout,
    openWebcraftPlusPlanCheckout,
    claimFreeDailyCrate,
    claimRewardedAdDrop,
    finishCrateUnboxingClaim,
    closeCrateUnboxingModal,
    setRefineryBatch,
    performShopMineralRefine,
    showRefineryNeedEmeralds,
    renderTectoniteRefineryUI,
    executeAtlasTrade,
    saveLockerPreset,
    loadLockerPreset,
    deleteLockerPresetSlot,
    randomizeLockerLook,
    resetLockerLook,
    toggleStoreReceiptsDrawer,
    redeemStorePromoCode,
    openWebcraftPlusModal,
    closeWebcraftPlusModal,
    openUnlockCelebrationModal,
    closeUnlockCelebrationModal,
    updateShopBalances,
    updateStoreShowcase,
    updateStoreLockerShowcase,
    updateWebcraftPlusCornerWidget,
    handleClaimDailyStipend
};

if (typeof window !== 'undefined') {
    window.ShopUI = ShopUI;
    window.ShopManager = ShopManager;
    window.openShop = openShop;
    window.closeShop = closeShop;
    window.switchShopDepartment = switchShopDepartment;
    window.switchShopTab = switchShopDepartment;
    window.renderShopDepartment = renderShopDepartment;
    window.filterShopCosmeticsCategory = filterShopCosmeticsCategory;
    window.filterShopCosmetics = filterShopCosmeticsCategory;
    window.filterShopCosmeticsOwnership = filterShopCosmeticsOwnership;
    window.filterShopCosmeticsRarity = filterShopCosmeticsRarity;
    window.sortShopCosmetics = sortShopCosmetics;
    window.searchShopCosmetics = searchShopCosmetics;
    window.clearShopSearch = clearShopSearch;
    window.resetWardrobeFilters = resetWardrobeFilters;
    window.toggleCosmeticWishlist = toggleCosmeticWishlist;
    window.filterShopLockerCategory = filterShopLockerCategory;
    window.filterShopLocker = filterShopLockerCategory;
    window.filterShopAtlasCategory = filterShopAtlasCategory;
    window.tryOnCosmeticItem = tryOnCosmeticItem;
    window.revertStoreTryOn = revertStoreTryOn;
    window.previewFromFeatured = previewFromFeatured;
    window.previewStoreBundle = previewStoreBundle;
    window.openVaultPackCheckout = openVaultPackCheckout;
    window.openWebcraftPlusPlanCheckout = openWebcraftPlusPlanCheckout;
    window.claimFreeDailyCrate = claimFreeDailyCrate;
    window.claimRewardedAdDrop = claimRewardedAdDrop;
    window.finishCrateUnboxingClaim = finishCrateUnboxingClaim;
    window.closeCrateUnboxingModal = closeCrateUnboxingModal;
    window.setRefineryBatch = setRefineryBatch;
    window.performShopMineralRefine = performShopMineralRefine;
    window.showRefineryNeedEmeralds = showRefineryNeedEmeralds;
    window.renderTectoniteRefineryUI = renderTectoniteRefineryUI;
    window.executeAtlasTrade = executeAtlasTrade;
    window.saveLockerPreset = saveLockerPreset;
    window.loadLockerPreset = loadLockerPreset;
    window.deleteLockerPresetSlot = deleteLockerPresetSlot;
    window.randomizeLockerLook = randomizeLockerLook;
    window.resetLockerLook = resetLockerLook;
    window.toggleStoreReceiptsDrawer = toggleStoreReceiptsDrawer;
    window.redeemStorePromoCode = redeemStorePromoCode;
    window.openWebcraftPlusModal = openWebcraftPlusModal;
    window.closeWebcraftPlusModal = closeWebcraftPlusModal;
    window.openUnlockCelebrationModal = openUnlockCelebrationModal;
    window.closeUnlockCelebrationModal = closeUnlockCelebrationModal;
    window.updateShopBalances = updateShopBalances;
    window.updateStoreShowcase = updateStoreShowcase;
    window.updateStoreLockerShowcase = updateStoreLockerShowcase;
    window.updateWebcraftPlusCornerWidget = updateWebcraftPlusCornerWidget;
    window.handleClaimDailyStipend = handleClaimDailyStipend;

    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', () => {
            syncStoreHeaderAndTabIcons();
            updateWebcraftPlusCornerWidget();
            updateShopBalances();
        });
    } else {
        setTimeout(() => {
            syncStoreHeaderAndTabIcons();
            updateWebcraftPlusCornerWidget();
            updateShopBalances();
        }, 0);
    }
}
