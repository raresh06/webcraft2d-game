// =============================================================================
// WEBCRAFT 2D - GOOGLE ADS, SUPPLY DROPS & PITY ENGINE (js/shop/adsmanager.js)
// Official Google H5 Games Ads (adBreak / adConfig) & AdSense integration
// with fail-safe in-game Mock Ad Player and Supply Drop pity progress tracking.
// =============================================================================

import { showToast } from '../ui/toasts.js';
import { SUPPLY_DROP_CONFIG } from './shopconstants.js';

let isAdPlaying = false;
let adInitialized = false;
let activeMockAdTimer = null;
let activeMockAdDismissCb = null;
let activeMockAdRewardCb = null;

export function closeMockAd() {
    if (activeMockAdTimer) {
        clearInterval(activeMockAdTimer);
        activeMockAdTimer = null;
    }
    const modal = (typeof document !== 'undefined') ? document.getElementById('store-mock-ad-modal') : null;
    if (modal) modal.classList.add('hidden');
    const cb = activeMockAdDismissCb;
    activeMockAdDismissCb = null;
    activeMockAdRewardCb = null;
    isAdPlaying = false;
    if (typeof cb === 'function') cb();
}

export function claimMockAdReward() {
    if (activeMockAdTimer) {
        clearInterval(activeMockAdTimer);
        activeMockAdTimer = null;
    }
    const modal = (typeof document !== 'undefined') ? document.getElementById('store-mock-ad-modal') : null;
    if (modal) modal.classList.add('hidden');
    const cb = activeMockAdRewardCb;
    activeMockAdDismissCb = null;
    activeMockAdRewardCb = null;
    isAdPlaying = false;
    if (typeof cb === 'function') cb();
}

function getAdsStorageState() {
    try {
        const raw = localStorage.getItem('swc_ads_state_v1');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                if (typeof parsed.pityCount !== 'number') parsed.pityCount = 0;
                return parsed;
            }
        }
    } catch (e) {}
    return {
        lastFreeCrateClaim: 0,
        lastRewardedAdTime: 0,
        rewardedAdsWatchedToday: 0,
        pityCount: 0,
        totalCratesOpened: 0,
        date: new Date().toISOString().slice(0, 10)
    };
}

function saveAdsStorageState(state) {
    try {
        localStorage.setItem('swc_ads_state_v1', JSON.stringify(state));
    } catch (e) {}
}

export function initAds() {
    if (adInitialized) return;
    adInitialized = true;

    if (typeof window !== 'undefined') {
        window.adsbygoogle = window.adsbygoogle || [];
        if (typeof window.adConfig === 'function') {
            try {
                window.adConfig({
                    preloadAdBreaks: 'on'
                });
            } catch (e) {
                console.warn('[AdsManager] adConfig preloading failed:', e);
            }
        }
    }
}

export function isPlayerAdExempt() {
    if (typeof window !== 'undefined' && window.SubscriptionManager && typeof window.SubscriptionManager.isSubscribed === 'function') {
        return window.SubscriptionManager.isSubscribed();
    }
    return false;
}

export function showInterstitialAd(placementName = 'level_transition', onComplete = null) {
    if (isPlayerAdExempt()) {
        if (typeof onComplete === 'function') onComplete({ status: 'exempt' });
        return;
    }

    if (isAdPlaying) {
        if (typeof onComplete === 'function') onComplete({ status: 'busy' });
        return;
    }

    if (typeof window !== 'undefined' && typeof window.adBreak === 'function') {
        let completed = false;
        try {
            window.adBreak({
                type: 'next',
                name: placementName,
                beforeAd: () => {
                    isAdPlaying = true;
                    if (typeof window.pauseGameAudio === 'function') window.pauseGameAudio();
                },
                afterAd: () => {
                    isAdPlaying = false;
                    if (typeof window.resumeGameAudio === 'function') window.resumeGameAudio();
                    if (!completed && typeof onComplete === 'function') {
                        completed = true;
                        onComplete({ status: 'viewed' });
                    }
                },
                adBreakDone: (placementInfo) => {
                    isAdPlaying = false;
                    if (!completed && typeof onComplete === 'function') {
                        completed = true;
                        onComplete({ status: placementInfo?.breakStatus || 'done' });
                    }
                }
            });
            return;
        } catch (e) {
            console.warn('[AdsManager] Google adBreak error, falling back:', e);
        }
    }

    if (typeof onComplete === 'function') onComplete({ status: 'fallback_skipped' });
}

export function showRewardedAd(options = {}) {
    const {
        placementName = 'rewarded_supply_drop',
        rewardTitle = '+5 Tectonite Gems',
        onRewardGranted = null,
        onAdDismissed = null
    } = options;

    if (isAdPlaying) {
        showToast('An airdrop broadcast is already in progress.');
        return;
    }

    if (isPlayerAdExempt()) {
        showToast('Webcraft+ VIP Perk: Sponsor broadcast skipped instantly!');
        if (typeof onRewardGranted === 'function') onRewardGranted();
        return;
    }

    if (typeof window !== 'undefined' && typeof window.adBreak === 'function') {
        try {
            window.adBreak({
                type: 'reward',
                name: placementName,
                beforeAd: () => {
                    isAdPlaying = true;
                    if (typeof window.pauseGameAudio === 'function') window.pauseGameAudio();
                },
                beforeReward: (showAdFn) => {
                    if (typeof showAdFn === 'function') showAdFn();
                },
                adViewed: () => {
                    if (typeof onRewardGranted === 'function') onRewardGranted();
                },
                adDismissed: () => {
                    if (typeof onAdDismissed === 'function') onAdDismissed();
                },
                afterAd: () => {
                    isAdPlaying = false;
                    if (typeof window.resumeGameAudio === 'function') window.resumeGameAudio();
                },
                adBreakDone: (info) => {
                    isAdPlaying = false;
                    if (info?.breakStatus === 'noAdPreloaded' || info?.breakStatus === 'frequencyCapped') {
                        launchMockAdPlayer({ rewardTitle, onRewardGranted, onAdDismissed });
                    }
                }
            });
            return;
        } catch (e) {
            console.warn('[AdsManager] Live adBreak failed, launching Mock Player:', e);
        }
    }

    launchMockAdPlayer({ rewardTitle, onRewardGranted, onAdDismissed });
}

export function launchMockAdPlayer({ rewardTitle = '+5 Tectonite Gems', onRewardGranted, onAdDismissed }) {
    const modal = document.getElementById('store-mock-ad-modal');
    if (!modal) {
        if (typeof onRewardGranted === 'function') onRewardGranted();
        return;
    }

    if (activeMockAdTimer) {
        clearInterval(activeMockAdTimer);
        activeMockAdTimer = null;
    }
    activeMockAdDismissCb = typeof onAdDismissed === 'function' ? onAdDismissed : null;
    activeMockAdRewardCb = typeof onRewardGranted === 'function' ? onRewardGranted : null;

    isAdPlaying = true;
    modal.classList.remove('hidden');

    const countdownEl = document.getElementById('mock-ad-countdown');
    const claimBtn = document.getElementById('mock-ad-claim-btn');
    const skipBtn = document.getElementById('mock-ad-skip-btn');
    const titleEl = document.getElementById('mock-ad-reward-title');
    const progressFill = document.getElementById('mock-ad-progress-fill');

    if (titleEl) titleEl.innerText = rewardTitle;
    if (claimBtn) {
        claimBtn.classList.add('hidden');
        claimBtn.disabled = true;
    }
    if (skipBtn) {
        skipBtn.classList.remove('hidden');
    }

    let secondsLeft = 5;
    if (countdownEl) countdownEl.innerText = `Reward in: ${secondsLeft}s`;
    if (progressFill) progressFill.style.width = '0%';

    activeMockAdTimer = setInterval(() => {
        secondsLeft--;
        const percent = Math.min(100, Math.round(((5 - secondsLeft) / 5) * 100));
        if (progressFill) progressFill.style.width = `${percent}%`;

        if (secondsLeft > 0) {
            if (countdownEl) countdownEl.innerText = `Reward in: ${secondsLeft}s`;
        } else {
            clearInterval(activeMockAdTimer);
            activeMockAdTimer = null;
            if (countdownEl) countdownEl.innerText = 'Reward Ready!';
            if (claimBtn) {
                claimBtn.classList.remove('hidden');
                claimBtn.disabled = false;
                claimBtn.focus();
            }
            if (skipBtn) skipBtn.classList.add('hidden');
        }
    }, 1000);

    if (typeof window !== 'undefined') {
        window.closeMockAd = closeMockAd;
        window.claimMockAdReward = claimMockAdReward;
    }
}

export function getSupplyDropStatus() {
    const state = getAdsStorageState();
    const today = new Date().toISOString().slice(0, 10);

    if (state.date !== today) {
        state.date = today;
        state.rewardedAdsWatchedToday = 0;
        saveAdsStorageState(state);
    }

    const now = Date.now();
    const freeCooldown = SUPPLY_DROP_CONFIG.dailyFreeCrate.cooldownMs;
    const adCooldown = SUPPLY_DROP_CONFIG.rewardedAdCrate.cooldownMs;

    const freeMsLeft = Math.max(0, (state.lastFreeCrateClaim || 0) + freeCooldown - now);
    const adMsLeft = Math.max(0, (state.lastRewardedAdTime || 0) + adCooldown - now);
    const canClaimFree = freeMsLeft === 0;
    const maxAds = SUPPLY_DROP_CONFIG.rewardedAdCrate.maxPerDay;
    const adsRemainingToday = Math.max(0, maxAds - (state.rewardedAdsWatchedToday || 0));
    const canWatchAd = adMsLeft === 0 && adsRemainingToday > 0;
    const pityMax = SUPPLY_DROP_CONFIG.pityThreshold || 5;
    const pityCount = Math.min(pityMax, state.pityCount || 0);

    return {
        canClaimFree,
        freeMsLeft,
        canWatchAd,
        adMsLeft,
        adsRemainingToday,
        maxAds,
        pityCount,
        pityMax,
        totalCratesOpened: state.totalCratesOpened || 0,
        isVip: isPlayerAdExempt()
    };
}

export function advanceSupplyPity() {
    const state = getAdsStorageState();
    const pityMax = SUPPLY_DROP_CONFIG.pityThreshold || 5;
    state.totalCratesOpened = (state.totalCratesOpened || 0) + 1;
    state.pityCount = (state.pityCount || 0) + 1;

    let triggeredJackpot = false;
    if (state.pityCount >= pityMax) {
        state.pityCount = 0;
        triggeredJackpot = true;
    }
    saveAdsStorageState(state);
    return { triggeredJackpot, pityCount: state.pityCount, pityMax };
}

export function recordFreeCrateClaim() {
    const state = getAdsStorageState();
    state.lastFreeCrateClaim = Date.now();
    saveAdsStorageState(state);
}

export function recordRewardedAdClaim() {
    const state = getAdsStorageState();
    state.lastRewardedAdTime = Date.now();
    state.rewardedAdsWatchedToday = (state.rewardedAdsWatchedToday || 0) + 1;
    saveAdsStorageState(state);
}

export const AdsManager = {
    initAds,
    isPlayerAdExempt,
    showInterstitialAd,
    showRewardedAd,
    launchMockAdPlayer,
    closeMockAd,
    claimMockAdReward,
    getSupplyDropStatus,
    advanceSupplyPity,
    recordFreeCrateClaim,
    recordRewardedAdClaim
};

if (typeof window !== 'undefined') {
    window.AdsManager = AdsManager;
    window.initAds = initAds;
    window.showInterstitialAd = showInterstitialAd;
    window.showRewardedAd = showRewardedAd;
    window.closeMockAd = closeMockAd;
    window.claimMockAdReward = claimMockAdReward;
    window.closeMockAdModal = closeMockAd;
    window.getSupplyDropStatus = getSupplyDropStatus;
}
