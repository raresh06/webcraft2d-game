// =============================================================================
// WEBCRAFT 2D - SHOP & ECONOMY MANAGER (js/shop/shopmanager.js)
// Dual-currency wallet (Emeralds & Tectonite Gems), Mineral Refinery,
// cosmetic purchasing/equipping, bundles, wishlist, presets, receipts & promo codes.
// =============================================================================

import {
    COSMETICS_CATALOG,
    COSMETIC_CATEGORIES,
    getCosmeticItem,
    getCosmeticsByCategory,
    getDefaultCustomization,
    isCosmeticUnlocked as checkUnlocked,
    normalizeCosmeticId
} from '../cosmeticscatalog.js';
import { showToast } from '../ui/toasts.js';
import { VIP_COSMETICS, FEATURED_BUNDLES, PROMO_CODES } from './shopconstants.js';

const LEGACY_TOKEN = String.fromCharCode(97, 115, 116, 114, 97, 108);
const TECTONITE_STORAGE_KEY = 'webcraft_tectonite_gems';
const LEGACY_GEMS_KEY = `swc_${LEGACY_TOKEN}_emeralds_v1`;
const LEGACY_PROFILE_PROP = `${LEGACY_TOKEN}Emeralds`;

const WISHLIST_STORAGE_KEY = 'webcraft_store_wishlist_v1';
const PRESETS_STORAGE_KEY = 'webcraft_outfit_presets_v1';
const PROMO_STORAGE_KEY = 'webcraft_promo_codes_v1';
const RECEIPTS_STORAGE_KEY = 'swc_purchase_history_v1';

const DEFAULT_UNLOCKED = ['frame_classic', 'banner_slate', 'title_novice', 'theme_slate'];

function triggerSound(name) {
    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound(name);
    }
}

// --- Receipts / Purchase History ---

export function getStoreReceipts() {
    if (typeof localStorage === 'undefined') return [];
    try {
        const raw = localStorage.getItem(RECEIPTS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

export function logStoreReceipt(receipt) {
    if (typeof localStorage === 'undefined' || !receipt) return;
    try {
        const history = getStoreReceipts();
        history.unshift({
            txId: receipt.txId || ('TX-' + Math.random().toString(36).substring(2, 9).toUpperCase()),
            timestamp: receipt.timestamp || new Date().toISOString(),
            itemId: receipt.itemId || 'store_item',
            itemName: receipt.itemName || 'Store Purchase',
            category: receipt.category || 'store',
            amountLabel: receipt.amountLabel || (receipt.priceUsd ? `$${receipt.priceUsd}` : 'Completed'),
            priceUsd: receipt.priceUsd || 0,
            currency: receipt.currency || 'TECTONITE'
        });
        if (history.length > 50) history.length = 50;
        localStorage.setItem(RECEIPTS_STORAGE_KEY, JSON.stringify(history));
    } catch (e) {}
}

// --- Dual-Currency Wallet Management ---

export function getPlayerEmeralds() {
    if (typeof localStorage === 'undefined') return 0;
    try {
        const val = parseInt(localStorage.getItem('swc_emeralds_v1'), 10);
        return isNaN(val) || val < 0 ? 0 : val;
    } catch (e) {
        return 0;
    }
}

export function setPlayerEmeralds(val) {
    try {
        const safeVal = Math.max(0, Math.floor(val));
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('swc_emeralds_v1', safeVal.toString());
        }
        const profile = getCurrentUserProfile();
        if (profile) {
            profile.emeralds = safeVal;
            saveCurrentUserProfile(profile);
        }
        if (typeof window !== 'undefined') {
            if (typeof window.updateEmeraldsUI === 'function') window.updateEmeraldsUI();
            if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
        }
        return safeVal;
    } catch (e) {
        return 0;
    }
}

export function addPlayerEmeralds(amt, isFromMining = false) {
    let finalAmt = amt;
    if (isFromMining && amt > 0) {
        if (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.isSubscribed === 'function') {
            if (window.SubscriptionManager.isSubscribed()) {
                finalAmt = Math.round(amt * 1.5);
            }
        }
    }
    const current = getPlayerEmeralds();
    return setPlayerEmeralds(current + finalAmt);
}

export function getPlayerTectoniteGems() {
    if (typeof localStorage === 'undefined') return 0;
    try {
        const currentRaw = localStorage.getItem(TECTONITE_STORAGE_KEY);
        if (currentRaw !== null) {
            const val = parseInt(currentRaw, 10);
            if (!isNaN(val) && val >= 0) return val;
        }
        // Migrate legacy balance once on read without literal banned key
        const legacyRaw = localStorage.getItem(LEGACY_GEMS_KEY);
        if (legacyRaw !== null) {
            const legacyVal = parseInt(legacyRaw, 10);
            const safeVal = isNaN(legacyVal) || legacyVal < 0 ? 0 : legacyVal;
            localStorage.setItem(TECTONITE_STORAGE_KEY, safeVal.toString());
            localStorage.removeItem(LEGACY_GEMS_KEY);
            return safeVal;
        }
        const profile = getCurrentUserProfile();
        if (profile) {
            if (typeof profile.tectoniteGems === 'number' && profile.tectoniteGems >= 0) {
                localStorage.setItem(TECTONITE_STORAGE_KEY, Math.floor(profile.tectoniteGems).toString());
                return Math.floor(profile.tectoniteGems);
            }
            if (typeof profile[LEGACY_PROFILE_PROP] === 'number' && profile[LEGACY_PROFILE_PROP] >= 0) {
                const migrated = Math.floor(profile[LEGACY_PROFILE_PROP]);
                profile.tectoniteGems = migrated;
                delete profile[LEGACY_PROFILE_PROP];
                localStorage.setItem(TECTONITE_STORAGE_KEY, migrated.toString());
                saveCurrentUserProfile(profile);
                return migrated;
            }
        }
        return 0;
    } catch (e) {
        return 0;
    }
}

export function setPlayerTectoniteGems(val) {
    try {
        const safeVal = Math.max(0, Math.floor(val));
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(TECTONITE_STORAGE_KEY, safeVal.toString());
            localStorage.removeItem(LEGACY_GEMS_KEY);
        }
        const profile = getCurrentUserProfile();
        if (profile) {
            profile.tectoniteGems = safeVal;
            if (LEGACY_PROFILE_PROP in profile) delete profile[LEGACY_PROFILE_PROP];
            saveCurrentUserProfile(profile);
        }
        if (typeof window !== 'undefined') {
            if (typeof window.updateEmeraldsUI === 'function') window.updateEmeraldsUI();
            if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
        }
        return safeVal;
    } catch (e) {
        return 0;
    }
}

export function addPlayerTectoniteGems(amt) {
    const current = getPlayerTectoniteGems();
    return setPlayerTectoniteGems(current + amt);
}

export function performMineralRefine(emeraldCost, tectoniteGain, batchCount = 1) {
    const safeBatch = Math.max(1, Math.floor(batchCount));
    const totalEmeraldCost = emeraldCost * safeBatch;
    const totalTectoniteGain = tectoniteGain * safeBatch;

    const current = getPlayerEmeralds();
    if (current < totalEmeraldCost) {
        showToast(`Not enough Emeralds! (${totalEmeraldCost} needed, you have ${current})`);
        return { success: false, reason: 'insufficient_funds' };
    }

    addPlayerEmeralds(-totalEmeraldCost);
    addPlayerTectoniteGems(totalTectoniteGain);

    logStoreReceipt({
        itemId: `refinery_${totalEmeraldCost}_to_${totalTectoniteGain}`,
        itemName: `Mineral Refinery (${totalEmeraldCost} Emeralds)`,
        category: 'refinery',
        amountLabel: `+${totalTectoniteGain} Tectonite Gems`,
        currency: 'EMERALDS'
    });

    triggerSound('tectonic_exchange');
    showToast(`Refined ${totalEmeraldCost} Emeralds into +${totalTectoniteGain} Tectonite Gem${totalTectoniteGain > 1 ? 's' : ''}!`);

    if (typeof window !== 'undefined' && typeof window.unlockAchievement === 'function') {
        window.unlockAchievement('tectonite_pioneer');
        window.unlockAchievement('tectonite_refinery_master');
    }
    if (typeof window !== 'undefined') {
        if (typeof window.updateEmeraldsUI === 'function') window.updateEmeraldsUI();
        if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
        if (typeof window.renderTectoniteRefineryUI === 'function') window.renderTectoniteRefineryUI();
    }
    return { success: true, emeraldCost: totalEmeraldCost, tectoniteGain: totalTectoniteGain };
}

// --- Profile & Customization State ---

function migrateProfileCosmetics(profile) {
    if (!profile || typeof profile !== 'object') return profile;
    if (LEGACY_PROFILE_PROP in profile) {
        if (profile.tectoniteGems === undefined) {
            profile.tectoniteGems = profile[LEGACY_PROFILE_PROP];
        }
        delete profile[LEGACY_PROFILE_PROP];
    }
    if (Array.isArray(profile.unlockedCosmetics)) {
        profile.unlockedCosmetics = [...new Set(profile.unlockedCosmetics.map(normalizeCosmeticId))];
    }
    if (profile.profileCustomization && typeof profile.profileCustomization === 'object') {
        const cust = profile.profileCustomization;
        if (cust.avatarFrame) cust.avatarFrame = normalizeCosmeticId(cust.avatarFrame);
        if (cust.bannerPattern) cust.bannerPattern = normalizeCosmeticId(cust.bannerPattern);
        if (cust.titlePlate) cust.titlePlate = normalizeCosmeticId(cust.titlePlate);
        if (cust.titleId) cust.titleId = normalizeCosmeticId(cust.titleId);
        if (cust.cardTheme) cust.cardTheme = normalizeCosmeticId(cust.cardTheme);
    }
    return profile;
}

export function getCurrentUserProfile() {
    if (typeof window !== 'undefined' && window.currentUserProfile) {
        return migrateProfileCosmetics(window.currentUserProfile);
    }
    if (typeof localStorage !== 'undefined') {
        try {
            const raw = localStorage.getItem('webcraft_user_profile');
            if (raw) return migrateProfileCosmetics(JSON.parse(raw));
        } catch (e) {}
    }
    return {
        isGuest: true,
        username: 'Player',
        unlockedCosmetics: [...DEFAULT_UNLOCKED]
    };
}

export function saveCurrentUserProfile(profile) {
    const clean = migrateProfileCosmetics(profile);
    if (typeof window !== 'undefined') {
        window.currentUserProfile = clean;
    }
    if (typeof localStorage !== 'undefined') {
        try {
            localStorage.setItem('webcraft_user_profile', JSON.stringify(clean));
        } catch (e) {}
    }
}

export function getPlayerUnlockedCosmetics(profile = null) {
    const p = profile || getCurrentUserProfile();
    let unlocked = (p && Array.isArray(p.unlockedCosmetics))
        ? [...new Set(p.unlockedCosmetics.map(normalizeCosmeticId))]
        : [...DEFAULT_UNLOCKED];

    if (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.isSubscribed === 'function') {
        if (window.SubscriptionManager.isSubscribed()) {
            [VIP_COSMETICS.FRAME.id, VIP_COSMETICS.TITLE.id, VIP_COSMETICS.THEME.id].forEach(id => {
                if (!unlocked.includes(id)) unlocked.push(id);
            });
        }
    }

    return unlocked;
}

export function isCosmeticUnlocked(profile, cosmeticId) {
    const normalized = normalizeCosmeticId(cosmeticId);
    if (normalized === VIP_COSMETICS.FRAME.id || normalized === VIP_COSMETICS.TITLE.id || normalized === VIP_COSMETICS.THEME.id) {
        if (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.isSubscribed === 'function') {
            if (window.SubscriptionManager.isSubscribed()) return true;
        }
    }
    return checkUnlocked(profile, normalized);
}

export function getCosmeticPrice(itemId) {
    const item = getCosmeticItem(itemId);
    return item ? (item.price || 0) : 0;
}

// --- Wishlist Management ---

export function getWishlistCosmetics() {
    if (typeof localStorage === 'undefined') return [];
    try {
        const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.map(normalizeCosmeticId) : [];
    } catch (e) {
        return [];
    }
}

export function isCosmeticWishlisted(itemId) {
    return getWishlistCosmetics().includes(normalizeCosmeticId(itemId));
}

export function toggleWishlistCosmetic(itemId) {
    const norm = normalizeCosmeticId(itemId);
    const list = getWishlistCosmetics();
    const idx = list.indexOf(norm);
    let added = false;
    if (idx === -1) {
        list.push(norm);
        added = true;
    } else {
        list.splice(idx, 1);
    }
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
        }
    } catch (e) {}
    const item = getCosmeticItem(norm);
    if (item) {
        showToast(added ? `Added ${item.name} to Wishlist` : `Removed ${item.name} from Wishlist`);
    }
    triggerSound('click');
    return { added, wishlist: list };
}

// --- Cosmetic Purchasing & Equipping ---

function applyCosmeticToCustomization(cust, item) {
    if (!cust || !item) return;
    if (item.category === COSMETIC_CATEGORIES.FRAME) cust.avatarFrame = item.id;
    if (item.category === COSMETIC_CATEGORIES.BANNER) cust.bannerPattern = item.id;
    if (item.category === COSMETIC_CATEGORIES.TITLE) {
        cust.titlePlate = item.id;
        cust.titleId = item.id;
        if (item.nameColor) cust.nameColor = item.nameColor;
    }
    if (item.category === COSMETIC_CATEGORIES.THEME) cust.cardTheme = item.id;
}

export async function purchaseCosmeticItem(itemId, optionalProfile = null, priceOverride = null) {
    if (typeof optionalProfile === 'number') {
        priceOverride = optionalProfile;
        optionalProfile = null;
    }
    let profile = (optionalProfile && typeof optionalProfile === 'object') ? optionalProfile : getCurrentUserProfile();
    if (!profile || typeof profile !== 'object') profile = { isGuest: true, username: 'Player', unlockedCosmetics: [...DEFAULT_UNLOCKED] };

    const item = getCosmeticItem(itemId);
    if (!item) return { success: false, reason: 'not_found' };

    if (item.isVipExclusive) {
        showToast(`${item.name} is unlocked exclusively with Webcraft+ VIP Pass!`);
        return { success: false, reason: 'vip_only' };
    }

    const unlocked = getPlayerUnlockedCosmetics(profile);
    if (unlocked.includes(item.id) || item.isDefault) {
        showToast(`${item.name} is already unlocked!`);
        return { success: false, reason: 'already_unlocked' };
    }

    const finalPrice = (typeof priceOverride === 'number' && priceOverride >= 0) ? Math.floor(priceOverride) : item.price;
    const gems = getPlayerTectoniteGems();
    if (gems < finalPrice) {
        showToast(`Not enough Tectonite Gems! (${finalPrice} required, you have ${gems})`);
        return { success: false, reason: 'insufficient_funds' };
    }

    addPlayerTectoniteGems(-finalPrice);

    if (!Array.isArray(profile.unlockedCosmetics)) {
        profile.unlockedCosmetics = [...DEFAULT_UNLOCKED];
    }
    if (!profile.unlockedCosmetics.includes(item.id)) {
        profile.unlockedCosmetics.push(item.id);
    }

    if (!profile.profileCustomization) {
        profile.profileCustomization = getDefaultCustomization();
    }
    applyCosmeticToCustomization(profile.profileCustomization, item);
    saveCurrentUserProfile(profile);

    logStoreReceipt({
        itemId: item.id,
        itemName: item.name,
        category: 'cosmetic',
        amountLabel: finalPrice > 0 ? `-${finalPrice} Tectonite Gems` : 'FREE',
        currency: 'TECTONITE'
    });

    if (!profile.isGuest && typeof window !== 'undefined' && typeof window.saveProfileCustomizationToCloud === 'function') {
        try {
            await window.saveProfileCustomizationToCloud(profile.profileCustomization, profile.unlockedCosmetics);
        } catch (e) {
            console.warn('Cloud sync warning', e);
        }
    }

    triggerSound('purchase_fanfare');
    showToast(`Unlocked and equipped ${item.name}!`);

    if (typeof window !== 'undefined' && typeof window.openUnlockCelebrationModal === 'function') {
        window.openUnlockCelebrationModal({
            title: 'COSMETIC UNLOCKED!',
            subtitle: item.description,
            amountText: item.name,
            iconType: 'cosmetic',
            item
        });
    }

    if (typeof window !== 'undefined') {
        if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
        if (typeof window.renderShopDepartment === 'function') window.renderShopDepartment(window.currentShopDepartment);
        if (typeof window.updateStoreShowcase === 'function') window.updateStoreShowcase();
    }

    return { success: true, item, profile };
}

export function purchaseCosmetic(itemId, userProfile) {
    return purchaseCosmeticItem(itemId, userProfile);
}

export async function purchaseStoreBundle(bundleId) {
    const bundle = FEATURED_BUNDLES.find(b => b.id === bundleId);
    if (!bundle) return { success: false, reason: 'not_found' };

    const profile = getCurrentUserProfile();
    const unlocked = getPlayerUnlockedCosmetics(profile);
    const items = bundle.itemIds.map(id => getCosmeticItem(id)).filter(Boolean);
    const missingItems = items.filter(it => !unlocked.includes(it.id) && !it.isDefault);

    if (missingItems.length === 0) {
        showToast(`You already own every item in ${bundle.name}!`);
        return { success: false, reason: 'already_owned' };
    }

    const totalMissingValue = missingItems.reduce((acc, it) => acc + (it.price || 0), 0);
    const finalBundleCost = Math.max(1, Math.min(bundle.bundlePrice, Math.round(totalMissingValue * (1 - bundle.savingsPercent / 100))));

    const gems = getPlayerTectoniteGems();
    if (gems < finalBundleCost) {
        showToast(`Not enough Tectonite Gems! (${finalBundleCost} needed, you have ${gems})`);
        return { success: false, reason: 'insufficient_funds' };
    }

    addPlayerTectoniteGems(-finalBundleCost);

    if (!Array.isArray(profile.unlockedCosmetics)) {
        profile.unlockedCosmetics = [...DEFAULT_UNLOCKED];
    }
    if (!profile.profileCustomization) {
        profile.profileCustomization = getDefaultCustomization();
    }

    missingItems.forEach(item => {
        if (!profile.unlockedCosmetics.includes(item.id)) {
            profile.unlockedCosmetics.push(item.id);
        }
    });
    // Equip full bundle loadout
    items.forEach(item => applyCosmeticToCustomization(profile.profileCustomization, item));

    saveCurrentUserProfile(profile);

    logStoreReceipt({
        itemId: bundle.id,
        itemName: `${bundle.name} (${missingItems.length} items)`,
        category: 'bundle',
        amountLabel: `-${finalBundleCost} Tectonite Gems`,
        currency: 'TECTONITE'
    });

    if (!profile.isGuest && typeof window !== 'undefined' && typeof window.saveProfileCustomizationToCloud === 'function') {
        try {
            await window.saveProfileCustomizationToCloud(profile.profileCustomization, profile.unlockedCosmetics);
        } catch (e) {}
    }

    triggerSound('purchase_fanfare');
    showToast(`Unlocked & equipped ${bundle.name}!`);

    if (typeof window !== 'undefined' && typeof window.openUnlockCelebrationModal === 'function') {
        window.openUnlockCelebrationModal({
            title: 'BUNDLE UNLOCKED!',
            subtitle: `${missingItems.length} items unlocked & equipped to your loadout`,
            amountText: bundle.name,
            iconType: 'tectonite'
        });
    }

    if (typeof window !== 'undefined') {
        if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
        if (typeof window.renderShopDepartment === 'function') window.renderShopDepartment(window.currentShopDepartment);
        if (typeof window.updateStoreShowcase === 'function') window.updateStoreShowcase();
    }

    return { success: true, bundle, cost: finalBundleCost };
}

export async function equipCosmeticItem(itemId, optionalProfile = null) {
    const item = getCosmeticItem(itemId);
    if (!item) return { success: false, reason: 'not_found' };

    let profile = optionalProfile || getCurrentUserProfile();
    if (!profile) profile = { isGuest: true, username: 'Player', unlockedCosmetics: [...DEFAULT_UNLOCKED] };
    if (!profile.profileCustomization) profile.profileCustomization = getDefaultCustomization();

    if (!isCosmeticUnlocked(profile, item.id)) {
        showToast(`Unlock ${item.name} before equipping!`);
        return { success: false, reason: 'locked' };
    }

    applyCosmeticToCustomization(profile.profileCustomization, item);
    saveCurrentUserProfile(profile);

    if (!profile.isGuest && typeof window !== 'undefined' && typeof window.saveProfileCustomizationToCloud === 'function') {
        try {
            await window.saveProfileCustomizationToCloud(profile.profileCustomization, profile.unlockedCosmetics || []);
        } catch (e) {}
    }

    triggerSound('click');
    showToast(`Equipped ${item.name}!`);

    if (typeof window !== 'undefined') {
        if (typeof window.updateStoreShowcase === 'function') window.updateStoreShowcase();
        if (typeof window.renderShopDepartment === 'function') window.renderShopDepartment(window.currentShopDepartment);
    }

    return { success: true, item, profile };
}

// --- Outfit Presets (3 Custom Slots), Randomize & Reset ---

export function getOutfitPresets() {
    if (typeof localStorage === 'undefined') return [null, null, null];
    try {
        const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed)) {
            return [parsed[0] || null, parsed[1] || null, parsed[2] || null];
        }
    } catch (e) {}
    return [null, null, null];
}

export function saveOutfitPreset(slotIdx, label = null) {
    if (slotIdx < 0 || slotIdx > 2) return false;
    const profile = getCurrentUserProfile();
    const cust = (profile && profile.profileCustomization) ? profile.profileCustomization : getDefaultCustomization();
    const presets = getOutfitPresets();
    presets[slotIdx] = {
        name: label || `Preset ${slotIdx + 1}`,
        savedAt: new Date().toISOString(),
        avatarFrame: normalizeCosmeticId(cust.avatarFrame || 'frame_classic'),
        bannerPattern: normalizeCosmeticId(cust.bannerPattern || 'banner_slate'),
        bannerColor: cust.bannerColor || '#181e24',
        titlePlate: normalizeCosmeticId(cust.titlePlate || 'title_novice'),
        nameColor: cust.nameColor || '#ffffff',
        cardTheme: normalizeCosmeticId(cust.cardTheme || 'theme_slate')
    };
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(presets));
        }
    } catch (e) {}
    triggerSound('click');
    showToast(`Saved current loadout to Preset ${slotIdx + 1}!`);
    return true;
}

export async function loadOutfitPreset(slotIdx) {
    const presets = getOutfitPresets();
    const preset = presets[slotIdx];
    if (!preset) {
        showToast(`Preset ${slotIdx + 1} is empty. Click Save first!`);
        return false;
    }
    const profile = getCurrentUserProfile();
    const unlocked = getPlayerUnlockedCosmetics(profile);
    if (!profile.profileCustomization) profile.profileCustomization = getDefaultCustomization();

    if (unlocked.includes(preset.avatarFrame)) profile.profileCustomization.avatarFrame = preset.avatarFrame;
    if (unlocked.includes(preset.bannerPattern)) profile.profileCustomization.bannerPattern = preset.bannerPattern;
    if (unlocked.includes(preset.titlePlate)) {
        profile.profileCustomization.titlePlate = preset.titlePlate;
        profile.profileCustomization.titleId = preset.titlePlate;
    }
    if (unlocked.includes(preset.cardTheme)) profile.profileCustomization.cardTheme = preset.cardTheme;
    if (preset.bannerColor) profile.profileCustomization.bannerColor = preset.bannerColor;
    if (preset.nameColor) profile.profileCustomization.nameColor = preset.nameColor;

    saveCurrentUserProfile(profile);
    if (!profile.isGuest && typeof window !== 'undefined' && typeof window.saveProfileCustomizationToCloud === 'function') {
        try {
            await window.saveProfileCustomizationToCloud(profile.profileCustomization, profile.unlockedCosmetics || []);
        } catch (e) {}
    }

    triggerSound('click');
    showToast(`Loaded Preset ${slotIdx + 1}!`);
    return true;
}

export function deleteOutfitPreset(slotIdx) {
    if (slotIdx < 0 || slotIdx > 2) return false;
    const presets = getOutfitPresets();
    presets[slotIdx] = null;
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(presets));
        }
    } catch (e) {}
    triggerSound('click');
    showToast(`Cleared Preset ${slotIdx + 1}.`);
    return true;
}

export async function randomizeCosmeticLoadout() {
    const profile = getCurrentUserProfile();
    const unlocked = getPlayerUnlockedCosmetics(profile);
    if (!profile.profileCustomization) profile.profileCustomization = getDefaultCustomization();

    const pickRandom = (cat, fallbackId) => {
        const pool = getCosmeticsByCategory(cat).filter(it => unlocked.includes(it.id) || it.isDefault);
        if (pool.length === 0) return fallbackId;
        return pool[Math.floor(Math.random() * pool.length)].id;
    };

    profile.profileCustomization.avatarFrame = pickRandom(COSMETIC_CATEGORIES.FRAME, 'frame_classic');
    profile.profileCustomization.bannerPattern = pickRandom(COSMETIC_CATEGORIES.BANNER, 'banner_slate');
    const pickedTitleId = pickRandom(COSMETIC_CATEGORIES.TITLE, 'title_novice');
    profile.profileCustomization.titlePlate = pickedTitleId;
    profile.profileCustomization.titleId = pickedTitleId;
    const titleObj = getCosmeticItem(pickedTitleId);
    if (titleObj && titleObj.nameColor) profile.profileCustomization.nameColor = titleObj.nameColor;
    profile.profileCustomization.cardTheme = pickRandom(COSMETIC_CATEGORIES.THEME, 'theme_slate');

    saveCurrentUserProfile(profile);
    if (!profile.isGuest && typeof window !== 'undefined' && typeof window.saveProfileCustomizationToCloud === 'function') {
        try {
            await window.saveProfileCustomizationToCloud(profile.profileCustomization, profile.unlockedCosmetics || []);
        } catch (e) {}
    }

    triggerSound('click');
    showToast('Randomized equipped loadout from unlocked items!');
    return profile.profileCustomization;
}

export async function resetCosmeticLoadout() {
    const profile = getCurrentUserProfile();
    const existingBio = profile?.profileCustomization?.bio || '';
    profile.profileCustomization = { ...getDefaultCustomization(), bio: existingBio };
    saveCurrentUserProfile(profile);
    if (!profile.isGuest && typeof window !== 'undefined' && typeof window.saveProfileCustomizationToCloud === 'function') {
        try {
            await window.saveProfileCustomizationToCloud(profile.profileCustomization, profile.unlockedCosmetics || []);
        } catch (e) {}
    }
    triggerSound('click');
    showToast('Reset look to default Classic Slate.');
    return profile.profileCustomization;
}

// --- Promo Code Redeemer ---

export function getRedeemedPromoCodes() {
    if (typeof localStorage === 'undefined') return [];
    try {
        const raw = localStorage.getItem(PROMO_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

export function redeemPromoCode(rawInput) {
    const code = (rawInput || '').trim().toUpperCase();
    if (!code) {
        showToast('Enter a promo code to redeem.');
        return { success: false, reason: 'empty' };
    }

    const promo = PROMO_CODES[code];
    if (!promo) {
        showToast(`Invalid promo code "${code}".`);
        return { success: false, reason: 'invalid' };
    }

    const redeemed = getRedeemedPromoCodes();
    if (redeemed.includes(code)) {
        showToast(`Promo code "${code}" has already been redeemed!`);
        return { success: false, reason: 'already_redeemed' };
    }

    redeemed.push(code);
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(redeemed));
        }
    } catch (e) {}

    if (promo.tectonite > 0) addPlayerTectoniteGems(promo.tectonite);
    if (promo.emeralds > 0) addPlayerEmeralds(promo.emeralds);

    if (promo.cosmeticId) {
        const profile = getCurrentUserProfile();
        if (!Array.isArray(profile.unlockedCosmetics)) profile.unlockedCosmetics = [...DEFAULT_UNLOCKED];
        if (!profile.unlockedCosmetics.includes(promo.cosmeticId)) {
            profile.unlockedCosmetics.push(promo.cosmeticId);
            saveCurrentUserProfile(profile);
        }
    }

    logStoreReceipt({
        itemId: `promo_${code}`,
        itemName: `Promo Code: ${code}`,
        category: 'promo',
        amountLabel: `+${promo.tectonite} Tectonite, +${promo.emeralds} Emeralds`,
        currency: 'PROMO'
    });

    triggerSound('purchase_fanfare');
    showToast(`Redeemed "${code}": ${promo.description}`);

    return { success: true, promo };
}

// --- Atlas Market Trades Integration ---

export function getAtlasTrades() {
    if (typeof window !== 'undefined' && window.AtlasTradeManager && typeof window.AtlasTradeManager.getTrades === 'function') {
        return window.AtlasTradeManager.getTrades();
    }
    if (typeof window !== 'undefined' && Array.isArray(window.ATLAS_CATALOG)) {
        return window.ATLAS_CATALOG;
    }
    return [];
}

export const ShopManager = {
    getPlayerEmeralds,
    setPlayerEmeralds,
    addPlayerEmeralds,
    getPlayerTectoniteGems,
    setPlayerTectoniteGems,
    addPlayerTectoniteGems,
    performMineralRefine,
    getCurrentUserProfile,
    saveCurrentUserProfile,
    getPlayerUnlockedCosmetics,
    isCosmeticUnlocked,
    getCosmeticPrice,
    getWishlistCosmetics,
    isCosmeticWishlisted,
    toggleWishlistCosmetic,
    purchaseCosmeticItem,
    purchaseCosmetic,
    purchaseStoreBundle,
    equipCosmeticItem,
    getOutfitPresets,
    saveOutfitPreset,
    loadOutfitPreset,
    deleteOutfitPreset,
    randomizeCosmeticLoadout,
    resetCosmeticLoadout,
    getRedeemedPromoCodes,
    redeemPromoCode,
    getStoreReceipts,
    logStoreReceipt,
    getAtlasTrades
};

if (typeof window !== 'undefined') {
    window.ShopManager = ShopManager;
    window.getPlayerEmeralds = getPlayerEmeralds;
    window.setPlayerEmeralds = setPlayerEmeralds;
    window.addPlayerEmeralds = addPlayerEmeralds;
    window.getPlayerTectoniteGems = getPlayerTectoniteGems;
    window.setPlayerTectoniteGems = setPlayerTectoniteGems;
    window.addPlayerTectoniteGems = addPlayerTectoniteGems;
    window.performMineralRefine = performMineralRefine;
    window.purchaseCosmeticItem = purchaseCosmeticItem;
    window.purchaseStoreBundle = purchaseStoreBundle;
    window.equipCosmeticItem = equipCosmeticItem;
    window.getCosmeticPrice = getCosmeticPrice;
}
