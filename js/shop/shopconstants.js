// =============================================================================
// WEBCRAFT 2D - SHOP CONSTANTS & CATALOG DEFINITIONS (js/shop/shopconstants.js)
// Real-money currency tiers, Webcraft+ subscription plans, curated bundles,
// Mineral Refinery rates, Supply Drop tables, promo codes & rarity palettes.
// =============================================================================

export const TECTONITE_CURRENCY_PACKS = [
    {
        id: 'vault_pouch',
        name: 'Pouch of Tectonite',
        tectoniteAmount: 100,
        bonusPercent: 0,
        bonusText: 'Starter Field Pack',
        priceUsd: 0.99,
        priceDisplay: '$0.99',
        badge: '',
        badgeClass: '',
        iconType: 'pouch',
        description: 'A heavy canvas sample pouch packed with 100 compressed Tectonite Gems.'
    },
    {
        id: 'vault_sack',
        name: 'Sack of Tectonite',
        tectoniteAmount: 550,
        bonusPercent: 10,
        bonusText: '+10% Bonus',
        priceUsd: 4.99,
        priceDisplay: '$4.99',
        badge: 'POPULAR',
        badgeClass: 'badge-popular',
        iconType: 'sack',
        description: 'A riveted surveyor satchel carrying high-grade refined Tectonite crystals.'
    },
    {
        id: 'vault_chest',
        name: 'Chest of Tectonite',
        tectoniteAmount: 1200,
        bonusPercent: 20,
        bonusText: '+20% Bonus',
        priceUsd: 9.99,
        priceDisplay: '$9.99',
        badge: 'GREAT DEAL',
        badgeClass: 'badge-deal',
        iconType: 'chest',
        description: 'A steel-braced ore chest brimming with pressure-cut Tectonite Gems.'
    },
    {
        id: 'vault_vault',
        name: 'Vault of Tectonite',
        tectoniteAmount: 2600,
        bonusPercent: 30,
        bonusText: '+30% Bonus',
        priceUsd: 19.99,
        priceDisplay: '$19.99',
        badge: 'BEST VALUE',
        badgeClass: 'badge-best-value',
        iconType: 'vault',
        description: 'A reinforced obsidian-alloy strongbox stocked with industrial Tectonite reserves.'
    },
    {
        id: 'vault_hoard',
        name: 'Tectonite Motherlode',
        tectoniteAmount: 7000,
        bonusPercent: 40,
        bonusText: '+40% Bonus',
        priceUsd: 49.99,
        priceDisplay: '$49.99',
        badge: 'MEGA CACHE',
        badgeClass: 'badge-mega',
        iconType: 'motherlode',
        description: 'A deep-core geological motherlode crate overflowing with refined Tectonite Gems.'
    }
];

export const WEBCRAFT_PLUS_PLANS = {
    monthly: {
        id: 'plus_monthly',
        name: 'Monthly Pass',
        billingPeriodDays: 30,
        priceUsd: 3.99,
        priceDisplay: '$3.99 / mo',
        billingCycleText: 'Billed monthly, cancel anytime',
        savingsBadge: '',
        welcomeBonusTectonite: 100
    },
    annual: {
        id: 'plus_annual',
        name: 'Founders Annual Pass',
        billingPeriodDays: 365,
        priceUsd: 29.99,
        priceDisplay: '$2.50 / mo',
        totalPriceDisplay: '$29.99 / year',
        billingCycleText: 'Billed annually ($29.99), cancel anytime',
        savingsBadge: 'SAVE 37%',
        welcomeBonusTectonite: 500
    }
};

export const WEBCRAFT_PLUS_PERKS = [
    {
        icon: 'no_ads',
        title: '100% Ad-Free Experience',
        desc: 'Removes all banner and interstitial ads, plus instant 1-click skip on Supply Airdrops.'
    },
    {
        icon: 'tectonite_stipend',
        title: 'Daily Tectonite Stipend (+15)',
        desc: 'Collect 15 Tectonite Gems every single day. Over 450 Tectonite Gems each month.'
    },
    {
        icon: 'emerald_boost',
        title: '+50% Emerald Mining Multiplier',
        desc: 'Mine 50% more Emeralds from underground ore veins, with an expanded daily cap of 60.'
    },
    {
        icon: 'vip_cosmetics',
        title: 'Exclusive Founders VIP Cosmetics',
        desc: 'Instant access to the Gilded Sovereign Frame, Founders Crest Title, and Tectonic Vault Gold Theme.'
    },
    {
        icon: 'vip_quests',
        title: 'Exclusive Weekly VIP Quests',
        desc: 'Bonus high-yield Weekly VIP Contracts (Deep Strata Prospecting & Master Botanist).'
    },
    {
        icon: 'cloud_priority',
        title: 'Priority Cloud Save & Locker',
        desc: 'Expanded cloud profile syncing, badge flair, and golden profile card styling in multiplayer.'
    }
];

export const VIP_COSMETICS = {
    FRAME: {
        id: 'frame_webcraft_plus',
        name: 'Gilded Sovereign',
        category: 'frame',
        rarity: 'Legendary',
        price: 0,
        isVipExclusive: true,
        description: 'Animated royal gold and cobalt Tectonite border forged for Webcraft+ founders.',
        frameClass: 'avatar-frame-webcraft-plus',
        cssRadius: '2px',
        borderColor: '#fbbf24',
        boxShadow: '0 0 14px rgba(251, 191, 36, 0.75), inset 0 0 4px #78350f'
    },
    TITLE: {
        id: 'title_founder_vip',
        name: 'Founders Crest',
        category: 'title',
        rarity: 'Legendary',
        price: 0,
        isVipExclusive: true,
        description: 'Radiant golden founders badge exclusively for Webcraft+ members.',
        titleClass: 'profile-title-founder-vip',
        titleText: 'Founders Crest',
        prefixTag: '[Founders VIP]',
        textColor: '#ffd700',
        borderColor: '#b45309',
        bgColor: 'rgba(69, 26, 3, 0.9)'
    },
    THEME: {
        id: 'theme_tectonic_vip',
        name: 'Tectonic Vault Gold',
        category: 'theme',
        rarity: 'Legendary',
        price: 0,
        isVipExclusive: true,
        description: 'Exclusive Webcraft+ founders chassis forged from gold plating and Tectonite crystal.',
        themeClass: 'card-theme-tectonic-vip',
        bgColor: '#171105',
        borderColor: '#ffd700',
        accentColor: '#22d3ee'
    }
};

export const FEATURED_BUNDLES = [
    {
        id: 'bundle_volcano_kit',
        name: 'Volcanic Basalt Kit',
        tagline: 'Caldera Forge Collection',
        accentColor: '#f97316',
        description: 'Complete volcanic expedition cosmetic loadout forged from basalt and caldera ember.',
        itemIds: ['frame_basalt', 'banner_volcano', 'theme_volcanic', 'title_nether'],
        bundlePrice: 125,
        savingsPercent: 32
    },
    {
        id: 'bundle_sakura_grove',
        name: 'Cherry Blossom Pack',
        tagline: 'Spring Canopy Set',
        accentColor: '#f472b6',
        description: 'Botanist profile loadout celebrating Cherry Blossom Groves and luminous flora.',
        itemIds: ['frame_sakura', 'banner_sakura', 'theme_sakura', 'title_botanist'],
        bundlePrice: 105,
        savingsPercent: 32
    },
    {
        id: 'bundle_frontier_surveyor',
        name: 'Frontier Surveyor Kit',
        tagline: 'Atlas Expedition Set',
        accentColor: '#fbbf24',
        description: 'Full Atlas Frontier cartographer kit with brass instrumentation and grid theme.',
        itemIds: ['frame_surveyor', 'banner_frontier', 'theme_frontier', 'title_surveyor'],
        bundlePrice: 230,
        savingsPercent: 37
    },
    {
        id: 'bundle_tectonic_forge',
        name: 'Tectonic Core Suite',
        tagline: 'High-Pressure Metallurgy',
        accentColor: '#22d3ee',
        description: 'Flagship pressurized cobalt-cyan Tectonite loadout for elite deep-strata engineers.',
        itemIds: ['frame_tectonite', 'banner_tectonic', 'theme_tectonic', 'title_tectonic'],
        bundlePrice: 235,
        savingsPercent: 35
    }
];

export const REFINERY_TIERS = [
    {
        id: 'refinery_starter',
        emeraldCost: 20,
        tectoniteGain: 1,
        title: 'Starter Press',
        subtitle: '20 Emeralds per Gem',
        note: 'Standard Rate'
    },
    {
        id: 'refinery_industrial',
        emeraldCost: 50,
        tectoniteGain: 3,
        title: 'Industrial Kiln',
        subtitle: '16.7 Emeralds / Gem (Save 10)',
        note: '16% Savings'
    },
    {
        id: 'refinery_deepcore',
        emeraldCost: 100,
        tectoniteGain: 7,
        title: 'Deep-Core Compressor',
        subtitle: '14.3 Emeralds / Gem (Save 40)',
        note: 'Best Yield'
    }
];

export const SUPPLY_DROP_CONFIG = {
    pityThreshold: 5,
    pityReward: {
        type: 'tectonite',
        amount: 20,
        label: '+20 Tectonite Gems (Core Jackpot)'
    },
    dailyFreeCrate: {
        cooldownMs: 24 * 60 * 60 * 1000,
        rewards: [
            { type: 'emeralds', min: 30, max: 80, weight: 62 },
            { type: 'tectonite', min: 3, max: 7, weight: 38 }
        ]
    },
    rewardedAdCrate: {
        cooldownMs: 15 * 60 * 1000,
        maxPerDay: 3,
        rewards: [
            { type: 'tectonite', amount: 5, label: '+5 Tectonite Gems' },
            { type: 'emeralds', amount: 50, label: '+50 Emeralds' }
        ]
    }
};

export const PROMO_CODES = {
    TECTONITE: {
        code: 'TECTONITE',
        title: 'Tectonite Surveyor Grant',
        tectonite: 15,
        emeralds: 50,
        description: 'Grants +15 Tectonite Gems and +50 Emeralds.'
    },
    FRONTIER: {
        code: 'FRONTIER',
        title: 'Frontier Expedition Grant',
        tectonite: 10,
        emeralds: 100,
        cosmeticId: 'title_surveyor',
        description: 'Grants +10 Tectonite Gems, +100 Emeralds, and Frontier Surveyor title.'
    },
    WEBCRAFT100: {
        code: 'WEBCRAFT100',
        title: 'Founders 100 Grant',
        tectonite: 25,
        emeralds: 100,
        description: 'Grants +25 Tectonite Gems and +100 Emeralds.'
    }
};

export const RARITY_INFO = {
    common: { name: 'Common', rank: 1, color: '#94a3b8', border: '#475569', bg: '#1e293b' },
    uncommon: { name: 'Uncommon', rank: 2, color: '#34d399', border: '#059669', bg: '#064e3b' },
    rare: { name: 'Rare', rank: 3, color: '#38bdf8', border: '#0284c7', bg: '#082f49' },
    epic: { name: 'Epic', rank: 4, color: '#f59e0b', border: '#d97706', bg: '#451a03' },
    legendary: { name: 'Legendary', rank: 5, color: '#fbbf24', border: '#f59e0b', bg: '#422006' }
};

if (typeof window !== 'undefined') {
    window.TECTONITE_CURRENCY_PACKS = TECTONITE_CURRENCY_PACKS;
    window.WEBCRAFT_PLUS_PLANS = WEBCRAFT_PLUS_PLANS;
    window.WEBCRAFT_PLUS_PERKS = WEBCRAFT_PLUS_PERKS;
    window.VIP_COSMETICS = VIP_COSMETICS;
    window.FEATURED_BUNDLES = FEATURED_BUNDLES;
    window.REFINERY_TIERS = REFINERY_TIERS;
    window.SUPPLY_DROP_CONFIG = SUPPLY_DROP_CONFIG;
    window.PROMO_CODES = PROMO_CODES;
    window.RARITY_INFO = RARITY_INFO;
}
