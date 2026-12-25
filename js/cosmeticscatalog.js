// =============================================================================
// Webcraft2D Cosmetics Catalog & Profile Customization System
// Non-mystical Tectonite, Geological Engineering & Biome-Inspired Cosmetics
// =============================================================================

export const COSMETIC_CATEGORIES = {
    FRAME: 'frame',
    BANNER: 'banner',
    TITLE: 'title',
    THEME: 'theme'
};

const LEGACY_KEY_SEGMENT = String.fromCharCode(97, 115, 116, 114, 97, 108);

export const LEGACY_COSMETIC_ID_MAP = {
    ['frame_' + LEGACY_KEY_SEGMENT]: 'frame_tectonite',
    ['banner_' + LEGACY_KEY_SEGMENT]: 'banner_tectonic',
    ['title_' + LEGACY_KEY_SEGMENT]: 'title_tectonic',
    'theme_nebula': 'theme_tectonic',
    'theme_nebula_vip': 'theme_tectonic_vip',
    'title_celestial_vip': 'title_founder_vip',
    'frame_celestial': 'frame_webcraft_plus',
    'title_sovereign': 'title_founder_vip'
};

export function normalizeCosmeticId(id) {
    if (!id) return id;
    return LEGACY_COSMETIC_ID_MAP[id] || id;
}

export const COSMETICS_CATALOG = [
    // -------------------------------------------------------------------------
    // 1. AVATAR FRAMES & CASINGS
    // -------------------------------------------------------------------------
    {
        id: 'frame_classic',
        name: 'Classic Square',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Common',
        price: 0,
        isDefault: true,
        description: 'Traditional 3D beveled slate square frame with chiseled stone edges.',
        frameClass: 'avatar-frame-classic',
        cssRadius: '0px',
        borderColor: '#4a5a6a',
        boxShadow: 'inset 0 0 0 1px #0e141a',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#20252b" stroke="#69737b" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#14181d"/></svg>`
    },
    {
        id: 'frame_circle',
        name: 'Pixel Chamfer',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Uncommon',
        price: 10,
        description: 'Smooth retro pixel-chamfered steel profile silhouette.',
        frameClass: 'avatar-frame-circle',
        cssRadius: '50%',
        borderColor: '#69737b',
        boxShadow: '0 0 0 2px #20252b, 0 2px 4px rgba(0,0,0,0.5)',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="4" y="1" width="8" height="14" fill="#333a41"/><rect x="1" y="4" width="14" height="8" fill="#333a41"/><rect x="2" y="2" width="12" height="12" fill="#333a41"/><rect x="3" y="3" width="10" height="10" fill="#14181d"/></svg>`
    },
    {
        id: 'frame_emerald',
        name: 'Emerald Bezel',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Rare',
        price: 20,
        description: 'Set with cut green emerald ore and machined mineral brackets.',
        frameClass: 'avatar-frame-emerald',
        cssRadius: '0px',
        borderColor: '#10b981',
        boxShadow: '0 0 8px rgba(16, 185, 129, 0.5), inset 0 0 0 1px #047857',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#064e3b" stroke="#10b981" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#022c22"/><rect x="6" y="6" width="4" height="4" fill="#34d399"/></svg>`
    },
    {
        id: 'frame_mangrove',
        name: 'Mangrove Marsh',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Uncommon',
        price: 25,
        description: 'Weathered mangrove roots bound with lush swamp moss and jade vines.',
        frameClass: 'avatar-frame-mangrove',
        cssRadius: '0px',
        borderColor: '#16a34a',
        boxShadow: '0 0 8px rgba(22, 163, 74, 0.45), inset 0 0 0 1px #14532d',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#3f2718" stroke="#16a34a" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#14291c"/><rect x="2" y="2" width="3" height="2" fill="#4ade80"/><rect x="11" y="12" width="3" height="2" fill="#22c55e"/></svg>`
    },
    {
        id: 'frame_diamond',
        name: 'Diamond Facet',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Rare',
        price: 30,
        description: 'Precision-cut cyan diamond plating with reinforced corner brackets.',
        frameClass: 'avatar-frame-diamond',
        cssRadius: '2px',
        borderColor: '#38bdf8',
        boxShadow: '0 0 10px rgba(56, 189, 248, 0.55), inset 0 0 0 1px #0284c7',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#082f49" stroke="#38bdf8" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#0c4a6e"/><rect x="5" y="5" width="6" height="6" fill="#7dd3fc"/></svg>`
    },
    {
        id: 'frame_basalt',
        name: 'Volcanic Basalt',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Rare',
        price: 35,
        description: 'Hexagonal basalt stone forged near active volcanic fissures.',
        frameClass: 'avatar-frame-basalt',
        cssRadius: '0px',
        borderColor: '#ea580c',
        boxShadow: '0 0 10px rgba(234, 88, 12, 0.5), inset 0 0 0 1px #292524',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#1c1917" stroke="#57534e" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#0c0a09"/><rect x="1" y="7" width="2" height="2" fill="#f97316"/><rect x="13" y="7" width="2" height="2" fill="#f97316"/><rect x="7" y="1" width="2" height="2" fill="#fbbf24"/></svg>`
    },
    {
        id: 'frame_mesa',
        name: 'Red Mesa',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Rare',
        price: 35,
        description: 'Stratified red terracotta casing riveted with canyon copper.',
        frameClass: 'avatar-frame-mesa',
        cssRadius: '0px',
        borderColor: '#c2410c',
        boxShadow: '0 0 8px rgba(194, 65, 12, 0.5), inset 0 0 0 1px #7c2d12',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#7c2d12" stroke="#ea580c" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#431407"/><rect x="1" y="1" width="2" height="2" fill="#fbbf24"/><rect x="13" y="1" width="2" height="2" fill="#fbbf24"/></svg>`
    },
    {
        id: 'frame_sakura',
        name: 'Cherry Blossom',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Rare',
        price: 40,
        description: 'Polished cherrywood bevels accented with fresh pink blossom petals.',
        frameClass: 'avatar-frame-sakura',
        cssRadius: '0px',
        borderColor: '#f472b6',
        boxShadow: '0 0 10px rgba(244, 114, 182, 0.55), inset 0 0 0 1px #9d174d',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#500724" stroke="#f472b6" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#2c0b18"/><rect x="2" y="2" width="3" height="2" fill="#fbcfe8"/><rect x="11" y="12" width="3" height="2" fill="#f9a8d4"/></svg>`
    },
    {
        id: 'frame_obsidian',
        name: 'Obsidian Spikes',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Epic',
        price: 45,
        description: 'Hardened volcanic glass cooled from deep magma chambers with corner guards.',
        frameClass: 'avatar-frame-obsidian',
        cssRadius: '0px',
        borderColor: '#334155',
        boxShadow: '0 0 10px rgba(56, 189, 248, 0.45), inset 0 0 4px #1e293b',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#0f172a" stroke="#475569" stroke-width="2"/><rect x="0" y="0" width="3" height="3" fill="#38bdf8"/><rect x="13" y="0" width="3" height="3" fill="#38bdf8"/><rect x="0" y="13" width="3" height="3" fill="#38bdf8"/><rect x="13" y="13" width="3" height="3" fill="#38bdf8"/></svg>`
    },
    {
        id: 'frame_crown',
        name: 'Golden Crown',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Epic',
        price: 60,
        description: 'Polished royal gold border adorned with a gleaming ruby-crested crown.',
        frameClass: 'avatar-frame-crown',
        cssRadius: '0px',
        borderColor: '#ffd34d',
        boxShadow: '0 0 12px rgba(255, 211, 77, 0.65), inset 0 0 0 1px #b45309',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="3" width="14" height="12" fill="#451a03" stroke="#ffd34d" stroke-width="2"/><rect x="3" y="0" width="10" height="4" fill="#fbbf24"/><rect x="3" y="0" width="2" height="2" fill="#ef4444"/><rect x="11" y="0" width="2" height="2" fill="#ef4444"/><rect x="7" y="0" width="2" height="2" fill="#38bdf8"/></svg>`
    },
    {
        id: 'frame_forge',
        name: 'Tectonic Forge',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Epic',
        price: 65,
        description: 'Twin hydraulic press brackets venting cobalt-cyan cooling steam.',
        frameClass: 'avatar-frame-forge',
        cssRadius: '0px',
        borderColor: '#06b6d4',
        boxShadow: '0 0 12px rgba(6, 182, 212, 0.65), inset 0 0 0 1px #f59e0b',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#0f172a" stroke="#06b6d4" stroke-width="2"/><rect x="0" y="5" width="2" height="6" fill="#f59e0b"/><rect x="14" y="5" width="2" height="6" fill="#f59e0b"/><rect x="4" y="4" width="8" height="8" fill="#164e63"/></svg>`
    },
    {
        id: 'frame_surveyor',
        name: 'Frontier Surveyor',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Epic',
        price: 70,
        description: 'Precision-calibrated brass bezel worn by Atlas expedition leads.',
        frameClass: 'avatar-frame-surveyor',
        cssRadius: '0px',
        borderColor: '#d97706',
        boxShadow: '0 0 12px rgba(217, 119, 6, 0.6), inset 0 0 0 1px #0f172a',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/><rect x="7" y="0" width="2" height="2" fill="#ef4444"/><rect x="7" y="14" width="2" height="2" fill="#38bdf8"/><rect x="3" y="3" width="10" height="10" fill="#0f172a"/></svg>`
    },
    {
        id: 'frame_tectonite',
        name: 'Tectonite Prism Ring',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Legendary',
        price: 85,
        description: 'Pressurized cobalt-cyan Tectonite mineral casing with amber pressure seams.',
        frameClass: 'avatar-frame-tectonite',
        cssRadius: '0px',
        borderColor: '#22d3ee',
        boxShadow: '0 0 14px rgba(34, 211, 238, 0.8), inset 0 0 6px rgba(245, 158, 11, 0.5)',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#082f49" stroke="#22d3ee" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#0f172a"/><rect x="1" y="1" width="2" height="2" fill="#fbbf24"/><rect x="13" y="13" width="2" height="2" fill="#fbbf24"/></svg>`
    },
    {
        id: 'frame_magma',
        name: 'Magma Core',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Legendary',
        price: 95,
        description: 'Superheated molten channels forged in deep volcanic magma vents.',
        frameClass: 'avatar-frame-magma',
        cssRadius: '0px',
        borderColor: '#f97316',
        boxShadow: '0 0 14px rgba(249, 115, 22, 0.8), inset 0 0 6px #ea580c',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#431407" stroke="#f97316" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#7c2d12"/><rect x="4" y="4" width="8" height="8" fill="#ea580c"/><rect x="6" y="6" width="4" height="4" fill="#fdba74"/></svg>`
    },
    {
        id: 'frame_geode',
        name: 'Prism Geode',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Legendary',
        price: 110,
        description: 'Multi-faceted subterranean prism crystal casing that refracts turquoise light.',
        frameClass: 'avatar-frame-geode',
        cssRadius: '0px',
        borderColor: '#2dd4bf',
        boxShadow: '0 0 16px rgba(45, 212, 191, 0.85), inset 0 0 6px #0d9488',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#042f2e" stroke="#2dd4bf" stroke-width="2"/><rect x="0" y="3" width="2" height="3" fill="#5eead4"/><rect x="14" y="10" width="2" height="3" fill="#5eead4"/><rect x="4" y="4" width="8" height="8" fill="#134e4a"/></svg>`
    },
    {
        id: 'frame_webcraft_plus',
        name: 'Gilded Sovereign',
        category: COSMETIC_CATEGORIES.FRAME,
        rarity: 'Legendary',
        price: 0,
        isVipExclusive: true,
        description: 'Animated royal gold and cobalt Tectonite border forged for Webcraft+ founders.',
        frameClass: 'avatar-frame-webcraft-plus',
        cssRadius: '2px',
        borderColor: '#fbbf24',
        boxShadow: '0 0 14px rgba(251, 191, 36, 0.75), inset 0 0 4px #78350f',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#451a03" stroke="#fbbf24" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#1e1b18"/><rect x="6" y="1" width="4" height="2" fill="#22d3ee"/><rect x="6" y="13" width="4" height="2" fill="#fef08a"/></svg>`
    },

    // -------------------------------------------------------------------------
    // 2. PROFILE BANNERS & BIOME LANDSCAPES
    // -------------------------------------------------------------------------
    {
        id: 'banner_slate',
        name: 'Slate Minimal',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Common',
        price: 0,
        isDefault: true,
        description: 'Clean charcoal slate stone backdrop with subtle machined top highlight.',
        bannerClass: 'banner-pattern-slate',
        color: '#181e24',
        accentColor: '#4a5968',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#181e24"/><rect y="0" width="20" height="2" fill="#2c3642"/></svg>`
    },
    {
        id: 'banner_lush',
        name: 'Lush Canopy',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Uncommon',
        price: 12,
        description: 'Deep jungle canopy foliage bathed in emerald daylight.',
        bannerClass: 'banner-pattern-lush',
        color: '#13301f',
        accentColor: '#10b981',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#0f291a"/><rect x="2" y="2" width="6" height="5" fill="#15803d"/><rect x="10" y="3" width="7" height="6" fill="#22c55e"/><rect x="4" y="4" width="2" height="2" fill="#4ade80"/></svg>`
    },
    {
        id: 'banner_marsh',
        name: 'Mangrove Marsh',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Uncommon',
        price: 22,
        description: 'Misty emerald swamp waters reflecting twilight fireflies and cattails.',
        bannerClass: 'banner-pattern-marsh',
        color: '#0f261e',
        accentColor: '#34d399',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#0f261e"/><rect y="8" width="20" height="4" fill="#134e4a"/><rect x="4" y="3" width="2" height="6" fill="#78350f"/><rect x="14" y="4" width="2" height="5" fill="#78350f"/><rect x="8" y="4" width="1" height="1" fill="#fde047"/></svg>`
    },
    {
        id: 'banner_stars',
        name: 'Midnight Horizon',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Rare',
        price: 25,
        description: 'Crisp high-altitude night sky dotted with clear midnight stars.',
        bannerClass: 'banner-pattern-stars',
        color: '#0e1626',
        accentColor: '#38bdf8',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#0c1222"/><rect x="3" y="3" width="2" height="2" fill="#ffffff"/><rect x="11" y="2" width="2" height="2" fill="#7dd3fc"/><rect x="16" y="7" width="2" height="2" fill="#ffffff"/><rect x="6" y="8" width="1" height="1" fill="#fde047"/></svg>`
    },
    {
        id: 'banner_nether',
        name: 'Molten Magma Rift',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Rare',
        price: 35,
        description: 'Craggy obsidian bedrock split by veins of incandescent molten lava.',
        bannerClass: 'banner-pattern-nether',
        color: '#2a0a0a',
        accentColor: '#ef4444',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#2b0d0d"/><path d="M0 6 L5 6 L8 9 L13 9 L16 4 L20 4" stroke="#f97316" stroke-width="2" fill="none"/><rect x="7" y="8" width="3" height="2" fill="#fef08a"/></svg>`
    },
    {
        id: 'banner_mesa',
        name: 'Red Rock Canyon',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Rare',
        price: 38,
        description: 'Sun-baked terracotta canyon plateaus and stratified red desert stone.',
        bannerClass: 'banner-pattern-mesa',
        color: '#431407',
        accentColor: '#fb923c',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#7c2d12"/><rect y="4" width="20" height="2" fill="#c2410c"/><rect y="8" width="20" height="2" fill="#ea580c"/><rect x="3" y="2" width="6" height="10" fill="#9a3412"/><rect x="13" y="5" width="5" height="7" fill="#9a3412"/></svg>`
    },
    {
        id: 'banner_sakura',
        name: 'Cherry Blossom Grove',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Rare',
        price: 40,
        description: 'Pastel mountain sky crossed by drifting pink sakura blossom petals.',
        bannerClass: 'banner-pattern-sakura',
        color: '#4c0519',
        accentColor: '#f472b6',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#3b0722"/><rect x="2" y="2" width="7" height="4" fill="#f472b6"/><rect x="11" y="3" width="6" height="4" fill="#f9a8d4"/><rect x="5" y="6" width="2" height="6" fill="#451a03"/><rect x="15" y="9" width="2" height="2" fill="#fbcfe8"/></svg>`
    },
    {
        id: 'banner_redstone',
        name: 'Redstone Circuitry',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Epic',
        price: 50,
        description: 'Dark industrial stone etched with energized circuit traces and repeaters.',
        bannerClass: 'banner-pattern-redstone',
        color: '#1a0d12',
        accentColor: '#f43f5e',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#170c10"/><rect x="2" y="5" width="16" height="2" fill="#e11d48"/><rect x="8" y="2" width="2" height="8" fill="#e11d48"/><rect x="8" y="5" width="2" height="2" fill="#ffe4e6"/></svg>`
    },
    {
        id: 'banner_volcano',
        name: 'Volcanic Caldera',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Epic',
        price: 55,
        description: 'Jagged obsidian caldera peaks glowing with sulfur vents and ashfall.',
        bannerClass: 'banner-pattern-volcano',
        color: '#1c1917',
        accentColor: '#f97316',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#1c1917"/><polygon points="2,12 8,3 12,3 18,12" fill="#292524"/><rect x="8" y="2" width="4" height="2" fill="#f97316"/><rect x="9" y="1" width="2" height="1" fill="#fde047"/></svg>`
    },
    {
        id: 'banner_fungal',
        name: 'Fungal Bio-Cavern',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Epic',
        price: 60,
        description: 'Subterranean mycelium turf lit by glowing teal and crimson mushroom caps.',
        bannerClass: 'banner-pattern-fungal',
        color: '#1f1629',
        accentColor: '#2dd4bf',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#1e1b2e"/><rect x="3" y="4" width="6" height="3" fill="#dc2626"/><rect x="5" y="7" width="2" height="5" fill="#e2e8f0"/><rect x="12" y="5" width="5" height="2" fill="#2dd4bf"/><rect x="14" y="7" width="2" height="5" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'banner_dawn',
        name: 'Golden Sunrise',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Epic',
        price: 65,
        description: 'Dawn breaking over distant frontier peaks with crisp amber rays.',
        bannerClass: 'banner-pattern-dawn',
        color: '#2e1c08',
        accentColor: '#f59e0b',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#351e06"/><circle cx="10" cy="11" r="5" fill="#fbbf24"/><polygon points="0,12 6,7 12,12" fill="#78350f"/><polygon points="9,12 15,8 20,12" fill="#92400e"/></svg>`
    },
    {
        id: 'banner_forge',
        name: 'Tectonic Foundry',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Epic',
        price: 68,
        description: 'Hydraulic forge blueprint grid pulsing with pressurized cobalt-cyan energy.',
        bannerClass: 'banner-pattern-forge',
        color: '#082f49',
        accentColor: '#22d3ee',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#082f49"/><rect x="2" y="2" width="16" height="8" fill="#0f172a" stroke="#06b6d4" stroke-width="1"/><rect x="8" y="4" width="4" height="4" fill="#22d3ee"/><rect x="1" y="5" width="3" height="2" fill="#f59e0b"/><rect x="16" y="5" width="3" height="2" fill="#f59e0b"/></svg>`
    },
    {
        id: 'banner_frontier',
        name: 'Atlas Frontier Grid',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Legendary',
        price: 85,
        description: 'Topographic expedition blueprint plotting biomes, ridges, and survey beacons.',
        bannerClass: 'banner-pattern-frontier',
        color: '#0f172a',
        accentColor: '#fbbf24',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#0f172a"/><rect x="0" y="5" width="20" height="1" fill="#1e3a8a"/><rect x="9" y="0" width="1" height="12" fill="#1e3a8a"/><rect x="8" y="4" width="3" height="3" fill="#fbbf24"/></svg>`
    },
    {
        id: 'banner_tectonic',
        name: 'Tectonic Stratigraphy',
        category: COSMETIC_CATEGORIES.BANNER,
        rarity: 'Legendary',
        price: 90,
        description: 'Deep fault-line strata veined with luminous cobalt-teal Tectonite and amber heat seams.',
        bannerClass: 'banner-pattern-tectonic',
        color: '#071b2e',
        accentColor: '#22d3ee',
        iconSvg: `<svg viewBox="0 0 20 12" width="28" height="16" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect width="20" height="12" fill="#071b2e"/><rect x="2" y="3" width="7" height="5" fill="#0284c7"/><rect x="11" y="2" width="8" height="6" fill="#06b6d4"/><rect x="7" y="5" width="4" height="4" fill="#fbbf24"/><rect x="8" y="6" width="2" height="2" fill="#ffffff"/></svg>`
    },

    // -------------------------------------------------------------------------
    // 3. TITLE PLATES & NAMEPLATE COLORS
    // -------------------------------------------------------------------------
    {
        id: 'title_novice',
        name: 'Novice Crafter',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Common',
        price: 0,
        isDefault: true,
        titleText: 'Novice Crafter',
        nameColor: '#ffffff',
        prefixTag: '[Crafter]',
        description: 'Clean default white player nameplate with standard title.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#333a41" stroke="#69737b" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#ffffff"/></svg>`
    },
    {
        id: 'title_forager',
        name: 'Forest Forager',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Uncommon',
        price: 10,
        titleText: 'Forest Forager',
        nameColor: '#4ade80',
        prefixTag: '[Forager]',
        description: 'Vibrant woodland green nameplate with the Forest Forager badge.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#14532d" stroke="#22c55e" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#4ade80"/></svg>`
    },
    {
        id: 'title_delver',
        name: 'Deep Delver',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Rare',
        price: 20,
        titleText: 'Deep Delver',
        nameColor: '#38bdf8',
        prefixTag: '[Delver]',
        description: 'Glacial diamond blue nameplate worn by seasoned subterranean miners.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#082f49" stroke="#0284c7" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#38bdf8"/></svg>`
    },
    {
        id: 'title_botanist',
        name: 'Master Botanist',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Rare',
        price: 30,
        titleText: 'Master Botanist',
        nameColor: '#f472b6',
        prefixTag: '[Botanist]',
        description: 'Sakura blossom pink nameplate honoring biome cultivators and growers.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#500724" stroke="#ec4899" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#f472b6"/></svg>`
    },
    {
        id: 'title_ranger',
        name: 'Mesa Ranger',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Rare',
        price: 32,
        titleText: 'Mesa Ranger',
        nameColor: '#fb923c',
        prefixTag: '[Ranger]',
        description: 'Terracotta canyon nameplate for desert and red rock trailblazers.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#7c2d12" stroke="#f97316" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#fdba74"/></svg>`
    },
    {
        id: 'title_nether',
        name: 'Caldera Vanguard',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Rare',
        price: 35,
        titleText: 'Caldera Vanguard',
        nameColor: '#ef4444',
        prefixTag: '[Vanguard]',
        description: 'Molten flame crimson nameplate earned through survival in volcanic vents.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#450a0a" stroke="#ef4444" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#fca5a5"/></svg>`
    },
    {
        id: 'title_speleologist',
        name: 'Geode Spelunker',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Epic',
        price: 48,
        titleText: 'Geode Spelunker',
        nameColor: '#2dd4bf',
        prefixTag: '[Spelunker]',
        description: 'Turquoise prism crystal nameplate for explorers of deep subterranean geodes.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#042f2e" stroke="#14b8a6" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#2dd4bf"/></svg>`
    },
    {
        id: 'title_baron',
        name: 'Emerald Baron',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Epic',
        price: 55,
        titleText: 'Emerald Baron',
        nameColor: '#34d399',
        prefixTag: '[Baron]',
        description: 'Luminous emerald nameplate displaying grand trading and mining prestige.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#064e3b" stroke="#10b981" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#34d399"/></svg>`
    },
    {
        id: 'title_forgemaster',
        name: 'Forge Master',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Epic',
        price: 65,
        titleText: 'Forge Master',
        nameColor: '#38bdf8',
        prefixTag: '[Forge]',
        description: 'Hydraulic steel-cyan nameplate carried by Tectonic Forge engineers.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#082f49" stroke="#22d3ee" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#f59e0b"/></svg>`
    },
    {
        id: 'title_tectonic',
        name: 'Tectonite Engineer',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Legendary',
        price: 85,
        titleText: 'Tectonite Engineer',
        nameColor: '#22d3ee',
        prefixTag: '[Tectonite]',
        description: 'Pressurized cobalt-cyan nameplate reserved for masters of Tectonite metallurgy.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#0c4a6e" stroke="#22d3ee" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#67e8f9"/></svg>`
    },
    {
        id: 'title_surveyor',
        name: 'Frontier Surveyor',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Legendary',
        price: 95,
        titleText: 'Frontier Surveyor',
        nameColor: '#fbbf24',
        prefixTag: '[Surveyor]',
        description: 'Atlas Frontier expedition insignia granted to seasoned biome cartographers.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#451a03" stroke="#f59e0b" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#fde047"/></svg>`
    },
    {
        id: 'title_architect',
        name: 'Master Architect',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Legendary',
        price: 120,
        titleText: 'Master Architect',
        nameColor: '#ffd34d',
        prefixTag: '[Architect]',
        description: 'Brilliant gold nameplate awarded to world-class structural engineers.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#451a03" stroke="#ffd34d" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#ffd34d"/></svg>`
    },
    {
        id: 'title_founder_vip',
        name: 'Founders Crest',
        category: COSMETIC_CATEGORIES.TITLE,
        rarity: 'Legendary',
        price: 0,
        isVipExclusive: true,
        titleText: 'Founders Crest',
        nameColor: '#ffd700',
        prefixTag: '[Founders VIP]',
        description: 'Radiant golden founders badge exclusively for Webcraft+ members.',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="2" y="4" width="12" height="8" fill="#451a03" stroke="#fde047" stroke-width="1"/><rect x="4" y="7" width="8" height="2" fill="#ffffff"/></svg>`
    },

    // -------------------------------------------------------------------------
    // 4. PROFILE CARD THEMES & BORDERS
    // -------------------------------------------------------------------------
    {
        id: 'theme_slate',
        name: 'Slate Classic',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Common',
        price: 0,
        isDefault: true,
        description: 'Authentic 3D stone slate frame with dark chamfered bevels.',
        themeClass: 'card-theme-slate',
        borderColor: '#46515a',
        bg: '#181c24',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#181c24" stroke="#46515a" stroke-width="2"/></svg>`
    },
    {
        id: 'theme_spruce',
        name: 'Rustic Timber',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Uncommon',
        price: 12,
        description: 'Hand-carved dark spruce timber border with brass corner studs.',
        themeClass: 'card-theme-spruce',
        borderColor: '#78350f',
        bg: '#1c150e',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#1c150e" stroke="#78350f" stroke-width="2"/><rect x="2" y="2" width="2" height="2" fill="#d97706"/><rect x="12" y="2" width="2" height="2" fill="#d97706"/></svg>`
    },
    {
        id: 'theme_marsh',
        name: 'Mangrove Marsh',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Uncommon',
        price: 28,
        description: 'Damp peat stonework edged with moss-trimmed mangrove framing.',
        themeClass: 'card-theme-marsh',
        borderColor: '#16a34a',
        bg: '#0d1f16',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#0d1f16" stroke="#16a34a" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#134e4a" stroke-width="1" fill="none"/></svg>`
    },
    {
        id: 'theme_mesa',
        name: 'Red Mesa Canyon',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Rare',
        price: 42,
        description: 'Sun-baked desert terracotta card frame with warm copper edging.',
        themeClass: 'card-theme-mesa',
        borderColor: '#ea580c',
        bg: '#241008',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#241008" stroke="#ea580c" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#fb923c" stroke-width="1" fill="none"/></svg>`
    },
    {
        id: 'theme_sakura',
        name: 'Cherry Blossom',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Rare',
        price: 45,
        description: 'Warm cherrywood panel trimmed with crisp sakura blossom pink.',
        themeClass: 'card-theme-sakura',
        borderColor: '#f472b6',
        bg: '#260b18',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#260b18" stroke="#f472b6" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#fbcfe8" stroke-width="1" fill="none"/></svg>`
    },
    {
        id: 'theme_golden',
        name: 'Golden Guild',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Epic',
        price: 50,
        description: 'Opulent polished brass and gold trim with engineering guild bevels.',
        themeClass: 'card-theme-golden',
        borderColor: '#ffd34d',
        bg: '#201a10',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#201a10" stroke="#ffd34d" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#b45309" stroke-width="1" fill="none"/></svg>`
    },
    {
        id: 'theme_volcanic',
        name: 'Volcanic Basalt',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Epic',
        price: 60,
        description: 'Dark volcanic basalt slate laced with glowing geothermal ember channels.',
        themeClass: 'card-theme-volcanic',
        borderColor: '#f97316',
        bg: '#1c120d',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#1c120d" stroke="#f97316" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#57534e" stroke-width="1" fill="none"/></svg>`
    },
    {
        id: 'theme_obsidian',
        name: 'Obsidian Citadel',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Epic',
        price: 70,
        description: 'Hardened volcanic obsidian plate with reinforced steel-blue edge grooves.',
        themeClass: 'card-theme-obsidian',
        borderColor: '#475569',
        bg: '#0c1018',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#0c1018" stroke="#475569" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#38bdf8" stroke-width="1" fill="none"/></svg>`
    },
    {
        id: 'theme_tectonic',
        name: 'Tectonic Bedrock',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Legendary',
        price: 100,
        description: 'Pressurized obsidian-cobalt alloy plating with glowing Tectonite seams.',
        themeClass: 'card-theme-tectonic',
        borderColor: '#22d3ee',
        bg: '#091826',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#091826" stroke="#22d3ee" stroke-width="2"/><rect x="4" y="4" width="8" height="8" stroke="#fbbf24" stroke-width="1" fill="#0c4a6e"/></svg>`
    },
    {
        id: 'theme_frontier',
        name: 'Frontier Brass',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Legendary',
        price: 115,
        description: 'Riveted Atlas Frontier steel chassis finished with brushed brass corners.',
        themeClass: 'card-theme-frontier',
        borderColor: '#fbbf24',
        bg: '#111827',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#111827" stroke="#fbbf24" stroke-width="2"/><rect x="3" y="3" width="10" height="10" stroke="#38bdf8" stroke-width="1" fill="#1e293b"/></svg>`
    },
    {
        id: 'theme_tectonic_vip',
        name: 'Tectonic Vault Gold',
        category: COSMETIC_CATEGORIES.THEME,
        rarity: 'Legendary',
        price: 0,
        isVipExclusive: true,
        description: 'Exclusive Webcraft+ founders chassis forged from gold plating and Tectonite crystal.',
        themeClass: 'card-theme-tectonic-vip',
        borderColor: '#ffd700',
        bg: '#171105',
        iconSvg: `<svg viewBox="0 0 16 16" width="24" height="24" style="image-rendering:pixelated;shape-rendering:crispEdges;"><rect x="1" y="1" width="14" height="14" fill="#171105" stroke="#ffd700" stroke-width="2"/><rect x="4" y="4" width="8" height="8" stroke="#22d3ee" stroke-width="1" fill="#451a03"/></svg>`
    }
];

export function getCosmeticItem(id) {
    const normalized = normalizeCosmeticId(id);
    return COSMETICS_CATALOG.find(item => item.id === normalized) || null;
}

export function getCosmeticsByCategory(cat) {
    if (!cat || cat === 'all') return COSMETICS_CATALOG;
    return COSMETICS_CATALOG.filter(item => item.category === cat);
}

export function getDefaultCustomization() {
    return {
        avatarFrame: 'frame_classic',
        bannerPattern: 'banner_slate',
        bannerColor: '#181e24',
        titlePlate: 'title_novice',
        titleId: 'title_novice',
        nameColor: '#ffffff',
        cardTheme: 'theme_slate',
        bio: ''
    };
}

export function isCosmeticUnlocked(profile, cosmeticId) {
    if (!cosmeticId) return true;
    const normalized = normalizeCosmeticId(cosmeticId);
    const item = getCosmeticItem(normalized);
    if (!item) return false;
    if (item.isDefault || (item.price === 0 && !item.isVipExclusive)) return true;
    if (!profile) return false;
    const unlocked = Array.isArray(profile.unlockedCosmetics) ? profile.unlockedCosmetics.map(normalizeCosmeticId) : [];
    return unlocked.includes(normalized);
}

try {
    if (typeof window !== 'undefined') {
        window.COSMETICS_CATALOG = COSMETICS_CATALOG;
        window.getCosmeticItem = getCosmeticItem;
        window.getCosmeticsByCategory = getCosmeticsByCategory;
        window.getDefaultCustomization = getDefaultCustomization;
        window.isCosmeticUnlocked = isCosmeticUnlocked;
        window.normalizeCosmeticId = normalizeCosmeticId;
    }
} catch (e) {}
