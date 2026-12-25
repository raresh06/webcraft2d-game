// =============================================================================
// WEBCRAFT 2D - WEBCRAFT+ SUBSCRIPTION ENGINE (js/shop/subscriptionmanager.js)
// VIP membership state, recurring perks, daily Tectonite stipend (+15/day),
// mining boost (+50%), ad-free status, and exclusive Founders cosmetics.
// =============================================================================

import { showToast } from '../ui/toasts.js';
import { WEBCRAFT_PLUS_PLANS, VIP_COSMETICS } from './shopconstants.js';
import {
    addPlayerTectoniteGems,
    getCurrentUserProfile,
    saveCurrentUserProfile,
    logStoreReceipt
} from './shopmanager.js';

const STORAGE_KEY = 'swc_webcraft_plus_v1';

export function getSubscriptionState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') return parsed;
        }
    } catch (e) {}

    const profile = getCurrentUserProfile();
    if (profile && profile.webcraftPlus) {
        return profile.webcraftPlus;
    }

    return {
        active: false,
        plan: null,
        startDate: null,
        expiresDate: null,
        autoRenew: false,
        lastDailyStipendClaim: null,
        claimedWelcomeBonus: false
    };
}

export function saveSubscriptionState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}

    const profile = getCurrentUserProfile();
    if (profile) {
        profile.webcraftPlus = state;
        saveCurrentUserProfile(profile);
    }

    if (typeof window !== 'undefined') {
        if (typeof window.updateWebcraftPlusUI === 'function') window.updateWebcraftPlusUI();
        if (typeof window.updateEmeraldsUI === 'function') window.updateEmeraldsUI();
        if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
    }
}

export function isSubscribed() {
    const state = getSubscriptionState();
    if (!state.active || !state.expiresDate) return false;

    const now = Date.now();
    const expiry = new Date(state.expiresDate).getTime();
    if (isNaN(expiry) || now > expiry) {
        if (state.active) {
            state.active = false;
            saveSubscriptionState(state);
        }
        return false;
    }
    return true;
}

export function getStipendCooldownMs() {
    const now = new Date();
    const nextMidnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
    return Math.max(0, nextMidnight.getTime() - now.getTime());
}

export function getSubscriptionDetails() {
    const state = getSubscriptionState();
    const active = isSubscribed();

    if (!active) {
        return {
            active: false,
            plan: null,
            planName: 'None',
            daysRemaining: 0,
            expiresDateStr: 'Not active',
            autoRenew: false,
            canClaimStipend: false,
            stipendCooldownMs: 0
        };
    }

    const expiry = new Date(state.expiresDate).getTime();
    const msRemaining = Math.max(0, expiry - Date.now());
    const daysRemaining = Math.ceil(msRemaining / (1000 * 60 * 60 * 24));
    const expiresDateStr = new Date(state.expiresDate).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const todayUtc = new Date().toISOString().slice(0, 10);
    const canClaimStipend = state.lastDailyStipendClaim !== todayUtc;

    return {
        active: true,
        plan: state.plan,
        planName: state.plan === 'annual' ? 'Founders Annual Pass' : 'Monthly Pass',
        daysRemaining,
        expiresDateStr,
        autoRenew: !!state.autoRenew,
        canClaimStipend,
        stipendCooldownMs: canClaimStipend ? 0 : getStipendCooldownMs()
    };
}

export function subscribe(planType = 'monthly') {
    const planConfig = WEBCRAFT_PLUS_PLANS[planType] || WEBCRAFT_PLUS_PLANS.monthly;
    const now = Date.now();
    const durationMs = planConfig.billingPeriodDays * 24 * 60 * 60 * 1000;

    const existing = getSubscriptionState();
    let baseTime = now;
    if (isSubscribed() && existing.expiresDate) {
        const currentExp = new Date(existing.expiresDate).getTime();
        if (currentExp > now) baseTime = currentExp;
    }

    const newExpiry = new Date(baseTime + durationMs).toISOString();

    const newState = {
        active: true,
        plan: planType,
        startDate: existing.startDate || new Date(now).toISOString(),
        expiresDate: newExpiry,
        autoRenew: true,
        lastDailyStipendClaim: existing.lastDailyStipendClaim || null,
        claimedWelcomeBonus: true
    };

    saveSubscriptionState(newState);

    if (planConfig.welcomeBonusTectonite > 0) {
        addPlayerTectoniteGems(planConfig.welcomeBonusTectonite);
    }

    grantVipCosmetics();

    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('vip_fanfare');
    }

    showToast(`Welcome to Webcraft+! ${planConfig.name} activated (+${planConfig.welcomeBonusTectonite} Tectonite Gems bonus)!`);

    return {
        success: true,
        state: newState,
        planConfig
    };
}

export function cancelSubscription() {
    const state = getSubscriptionState();
    if (!state.active) return { success: false, reason: 'not_active' };

    state.autoRenew = false;
    saveSubscriptionState(state);
    showToast('Webcraft+ auto-renewal cancelled. Perks remain active until expiration.');
    return { success: true, state };
}

export function claimDailyStipend() {
    if (!isSubscribed()) {
        showToast('Webcraft+ subscription required to claim daily Tectonite Gems!');
        return { success: false, reason: 'not_subscribed' };
    }

    const state = getSubscriptionState();
    const todayUtc = new Date().toISOString().slice(0, 10);

    if (state.lastDailyStipendClaim === todayUtc) {
        showToast('Daily stipend already claimed today! Check back after UTC reset.');
        return { success: false, reason: 'already_claimed' };
    }

    state.lastDailyStipendClaim = todayUtc;
    saveSubscriptionState(state);

    addPlayerTectoniteGems(15);

    logStoreReceipt({
        itemId: `vip_stipend_${todayUtc}`,
        itemName: 'Webcraft+ Daily Stipend',
        category: 'vip',
        amountLabel: '+15 Tectonite Gems',
        currency: 'VIP'
    });

    if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
        window.playSound('ad_reward');
    }

    showToast('Claimed daily Webcraft+ Stipend: +15 Tectonite Gems!');
    return { success: true, amount: 15 };
}

export function canClaimDailyStipend() {
    if (!isSubscribed()) return false;
    const state = getSubscriptionState();
    const todayUtc = new Date().toISOString().slice(0, 10);
    return state.lastDailyStipendClaim !== todayUtc;
}

export function getMiningMultiplier() {
    return isSubscribed() ? 1.5 : 1.0;
}

export function getMaxDailyMiningCap() {
    return isSubscribed() ? 60 : 40;
}

export function grantVipCosmetics() {
    const profile = getCurrentUserProfile();
    if (!profile) return;

    if (!Array.isArray(profile.unlockedCosmetics)) {
        profile.unlockedCosmetics = ['frame_classic', 'banner_slate', 'title_novice', 'theme_slate'];
    }

    const vipIds = [
        VIP_COSMETICS.FRAME.id,
        VIP_COSMETICS.TITLE.id,
        VIP_COSMETICS.THEME.id
    ];

    let newlyAdded = false;
    vipIds.forEach(id => {
        if (!profile.unlockedCosmetics.includes(id)) {
            profile.unlockedCosmetics.push(id);
            newlyAdded = true;
        }
    });

    if (newlyAdded) {
        saveCurrentUserProfile(profile);
    }
}

export function getVipWeeklyQuests() {
    if (!isSubscribed()) return [];

    return [
        {
            id: 'vip_quest_deep_ores',
            title: 'Deep Strata Prospecting',
            desc: 'Mine 15 Emerald or Diamond Ore veins in deep caverns',
            target: 15,
            progress: 0,
            rewardEmeralds: 100,
            rewardTectonite: 10,
            isVip: true
        },
        {
            id: 'vip_quest_exotic_harvest',
            title: 'Master Botanist',
            desc: 'Cultivate and harvest 8 Sunburst Melons or Luminous Flora',
            target: 8,
            progress: 0,
            rewardEmeralds: 80,
            rewardTectonite: 8,
            isVip: true
        }
    ];
}

export const SubscriptionManager = {
    getSubscriptionState,
    saveSubscriptionState,
    isSubscribed,
    getSubscriptionDetails,
    getStipendCooldownMs,
    subscribe,
    cancelSubscription,
    claimDailyStipend,
    canClaimDailyStipend,
    getMiningMultiplier,
    getMaxDailyMiningCap,
    grantVipCosmetics,
    getVipWeeklyQuests
};

if (typeof window !== 'undefined') {
    window.SubscriptionManager = SubscriptionManager;
    window.isWebcraftPlusActive = isSubscribed;
    window.claimDailyStipend = claimDailyStipend;
    window.subscribeWebcraftPlus = subscribe;
}
