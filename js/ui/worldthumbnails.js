/**
 * Webcraft2D World Thumbnails & Procedural Biome Art Generator
 * (js/ui/worldthumbnails.js)
 *
 * Provides:
 *  1. Live in-game canvas snapshot capture (16:9 160x90 thumbnail on world save)
 *  2. Procedural 2D pixel-art biome landscape generator for all 12 biomes
 */

const proceduralCache = new Map();

export const ALL_BIOME_KEYS = [
    'plains', 'forest', 'village', 'jungle', 'desert', 'snow',
    'mountains', 'volcano', 'sakura', 'swamp', 'mesa', 'fungal'
];

/**
 * Capture a crisp 16:9 thumbnail from the active game canvas.
 * @param {HTMLCanvasElement} [gameCanvas]
 * @returns {string|null} dataURL or null
 */
export function captureWorldThumbnail(gameCanvas) {
    try {
        const cv = gameCanvas || document.getElementById('gameCanvas') || document.getElementById('game-canvas');
        if (!cv || !cv.width || !cv.height) return null;

        const thumb = document.createElement('canvas');
        thumb.width = 160;
        thumb.height = 90;
        const ctx = thumb.getContext('2d');
        if (!ctx) return null;

        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(cv, 0, 0, 160, 90);
        return thumb.toDataURL('image/jpeg', 0.72);
    } catch (e) {
        console.warn('Failed to capture world thumbnail:', e);
        return null;
    }
}

function createSeededRng(initialSeed) {
    let s = (Math.abs(Math.floor(initialSeed || 12345)) % 2147483647) || 1;
    return function() {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

function drawSkyBackdrop(ctx, biome, rng, weatherPreset) {
    const timeChoice = rng();
    const isSunset = biome === 'mesa' || (biome !== 'volcano' && timeChoice > 0.76);
    const isNight = biome === 'fungal' || (biome !== 'volcano' && biome !== 'mesa' && timeChoice < 0.18);

    if (biome === 'volcano') {
        const g = ctx.createLinearGradient(0, 0, 0, 62);
        g.addColorStop(0, '#181014');
        g.addColorStop(0.55, '#451212');
        g.addColorStop(1, '#9a3412');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 160, 90);
        // Ash embers
        ctx.fillStyle = '#fb923c';
        for (let i = 0; i < 16; i++) {
            ctx.fillRect(Math.floor(rng() * 156), Math.floor(rng() * 52), 2, 2);
        }
        return { isNight: false, isSunset: true };
    }

    if (biome === 'sakura' && !isNight) {
        const g = ctx.createLinearGradient(0, 0, 0, 62);
        g.addColorStop(0, '#0284c7');
        g.addColorStop(0.65, '#7dd3fc');
        g.addColorStop(1, '#fbcfe8');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 160, 90);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(122, 10, 14, 14);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(125, 13, 6, 6);
        return { isNight: false, isSunset: false };
    }

    if (biome === 'swamp') {
        const g = ctx.createLinearGradient(0, 0, 0, 62);
        g.addColorStop(0, '#1e293b');
        g.addColorStop(0.6, '#334155');
        g.addColorStop(1, '#4d7c0f');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 160, 90);
        ctx.fillStyle = 'rgba(203, 213, 225, 0.25)';
        ctx.fillRect(0, 44, 160, 10);
        return { isNight: true, isSunset: false };
    }

    if (biome === 'fungal') {
        const g = ctx.createLinearGradient(0, 0, 0, 62);
        g.addColorStop(0, '#0f172a');
        g.addColorStop(0.6, '#1e293b');
        g.addColorStop(1, '#164e63');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 160, 90);
        ctx.fillStyle = '#22d3ee';
        for (let i = 0; i < 18; i++) {
            ctx.fillRect(Math.floor(rng() * 156), Math.floor(rng() * 52), 1.5, 1.5);
        }
        return { isNight: true, isSunset: false };
    }

    if (isNight) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 60);
        skyGrad.addColorStop(0, '#090d16');
        skyGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 160, 90);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(128, 12, 10, 10);
        ctx.fillStyle = '#090d16';
        ctx.fillRect(125, 10, 8, 10);
        ctx.fillStyle = '#fde047';
        for (let i = 0; i < 16; i++) {
            ctx.fillRect(Math.floor(rng() * 156) + 2, Math.floor(rng() * 40) + 2, 1.5, 1.5);
        }
    } else if (isSunset) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 60);
        skyGrad.addColorStop(0, '#451a03');
        skyGrad.addColorStop(0.5, '#9d174d');
        skyGrad.addColorStop(1, '#ea580c');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 160, 90);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(115, 34, 14, 14);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(118, 37, 8, 8);
    } else {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 60);
        skyGrad.addColorStop(0, weatherPreset === 'stormy' ? '#1e293b' : '#0284c7');
        skyGrad.addColorStop(0.7, weatherPreset === 'stormy' ? '#475569' : '#38bdf8');
        skyGrad.addColorStop(1, weatherPreset === 'stormy' ? '#64748b' : '#bae6fd');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 160, 90);
        if (weatherPreset !== 'stormy') {
            ctx.fillStyle = '#facc15';
            ctx.fillRect(120, 10, 16, 16);
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(123, 13, 10, 10);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(126, 16, 4, 4);
        }
        ctx.fillStyle = weatherPreset === 'stormy' ? 'rgba(51, 65, 85, 0.9)' : 'rgba(255, 255, 255, 0.85)';
        ctx.fillRect(16, 14, 32, 6);
        ctx.fillRect(24, 10, 20, 4);
        ctx.fillRect(72, 22, 28, 5);
        ctx.fillRect(78, 19, 16, 3);
    }

    return { isNight, isSunset };
}

function drawOakTree(ctx, tx, ty, trunkCol = '#451a03', shadowLeaf = '#14532d', mainLeaf = '#16a34a', hiLeaf = '#4ade80') {
    ctx.fillStyle = trunkCol;
    ctx.fillRect(tx, ty, 3, 10);
    ctx.fillStyle = shadowLeaf;
    ctx.fillRect(tx - 6, ty - 8, 15, 8);
    ctx.fillStyle = mainLeaf;
    ctx.fillRect(tx - 5, ty - 12, 13, 7);
    ctx.fillStyle = hiLeaf;
    ctx.fillRect(tx - 3, ty - 11, 4, 3);
}

/**
 * Generate a procedural pixel-art 16:9 thumbnail for a world.
 * @param {Object} options
 * @returns {string} dataURL
 */
export function generateProceduralThumbnail({
    seed = 12345,
    biome = 'plains',
    mode = 'survival',
    worldSize = 'small',
    terrainPreset = 'standard',
    weatherPreset = 'dynamic',
    dayCount = 1,
    includePill = true
} = {}) {
    const rawBiome = (biome || 'plains').toLowerCase();
    const b = rawBiome === 'cherry_blossom' ? 'sakura' : (rawBiome === 'mushroom_island' ? 'fungal' : rawBiome);
    const cacheKey = `${seed}_${b}_${mode}_${worldSize}_${terrainPreset}_${weatherPreset}_${includePill ? 1 : 0}`;
    if (proceduralCache.has(cacheKey)) {
        return proceduralCache.get(cacheKey);
    }

    const numSeed = typeof seed === 'string'
        ? seed.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
        : (Number(seed) || 12345);
    const rng = createSeededRng(numSeed + 42);

    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 90;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    ctx.imageSmoothingEnabled = false;

    const { isNight, isSunset } = drawSkyBackdrop(ctx, b, rng, weatherPreset);
    const ampScale = terrainPreset === 'amplified' ? 1.5 : (terrainPreset === 'flatlands' ? 0.2 : 1.0);
    const baseGroundY = 56;

    if (b === 'volcano') {
        // Volcanic Caldera: jagged basalt ridges, glowing crater & lava vents
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY + 6);
        ctx.lineTo(36, 30);
        ctx.lineTo(66, 20);
        ctx.lineTo(94, 20);
        ctx.lineTo(126, 34);
        ctx.lineTo(160, baseGroundY + 4);
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        // Caldera Lava Plume & Rim
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(68, 20, 24, 4);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(74, 18, 12, 3);
        ctx.fillRect(78, 12, 4, 5);
        // Lava flow streaks
        ctx.fillStyle = '#f97316';
        ctx.fillRect(72, 24, 4, 18);
        ctx.fillRect(75, 42, 6, 12);
        ctx.fillRect(88, 24, 3, 24);
        // Ash & Obsidian base
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, baseGroundY + 6, 160, 34);
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, baseGroundY + 5, 160, 3);
        // Lava pool
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(20, baseGroundY + 7, 36, 4);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(26, baseGroundY + 8, 16, 2);
    } else if (b === 'sakura') {
        // Cherry Blossom Grove
        ctx.fillStyle = isNight ? '#14532d' : '#22c55e';
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY - 2);
        for (let x = 0; x <= 160; x += 12) {
            ctx.lineTo(x, baseGroundY - 4 + Math.sin((x + numSeed) * 0.04) * 5 * ampScale);
        }
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, baseGroundY + 12, 160, 30);

        // Sakura trees with pink canopies
        drawOakTree(ctx, 26, baseGroundY - 2, '#451a03', '#be185d', '#f472b6', '#fbcfe8');
        drawOakTree(ctx, 84, baseGroundY - 5, '#451a03', '#db2777', '#f9a8d4', '#fdf2f8');
        drawOakTree(ctx, 132, baseGroundY - 1, '#451a03', '#be185d', '#f472b6', '#fbcfe8');

        // Scenic pond & falling petals
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(46, baseGroundY + 6, 28, 4);
        ctx.fillStyle = '#f9a8d4';
        for (let i = 0; i < 16; i++) {
            ctx.fillRect(Math.floor(rng() * 154), Math.floor(14 + rng() * 52), 2, 2);
        }
    } else if (b === 'swamp') {
        // Mangrove Marsh
        ctx.fillStyle = '#365314';
        ctx.fillRect(0, baseGroundY - 2, 160, 36);
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(0, baseGroundY + 2, 160, 6);
        // Murky marsh water & lily pads
        ctx.fillStyle = '#115e59';
        ctx.fillRect(14, baseGroundY + 6, 130, 7);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(28, baseGroundY + 5, 8, 2);
        ctx.fillRect(62, baseGroundY + 6, 10, 2);
        ctx.fillRect(108, baseGroundY + 5, 7, 2);
        // Mangrove trees with hanging roots
        drawOakTree(ctx, 42, baseGroundY - 6, '#422006', '#14532d', '#3f6212', '#65a30d');
        ctx.fillStyle = '#422006';
        ctx.fillRect(38, baseGroundY + 2, 2, 6);
        ctx.fillRect(45, baseGroundY + 2, 2, 6);
        drawOakTree(ctx, 118, baseGroundY - 4, '#422006', '#14532d', '#3f6212', '#65a30d');
        // Cattails & fireflies
        ctx.fillStyle = '#713f12';
        ctx.fillRect(90, baseGroundY - 1, 1, 6);
        ctx.fillRect(90, baseGroundY - 3, 2, 3);
        ctx.fillStyle = '#bef264';
        ctx.fillRect(55, baseGroundY - 12, 2, 2);
        ctx.fillRect(102, baseGroundY - 8, 2, 2);
    } else if (b === 'mesa') {
        // Red Rock Canyon: layered terracotta mesas & hoodoos
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(12, 26, 44, 38);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(12, 32, 44, 6);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(12, 42, 44, 6);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(12, 50, 44, 3);

        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(96, 20, 52, 46);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(96, 28, 52, 6);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(96, 39, 52, 5);

        // Red Sand canyon floor
        ctx.fillStyle = '#b45309';
        ctx.fillRect(0, baseGroundY + 2, 160, 34);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(0, baseGroundY + 5, 160, 4);
        // Mesa cactus
        ctx.fillStyle = '#15803d';
        ctx.fillRect(72, baseGroundY - 10, 4, 14);
        ctx.fillRect(68, baseGroundY - 7, 4, 2);
        ctx.fillRect(76, baseGroundY - 5, 4, 2);
    } else if (b === 'fungal') {
        // Giant Mushroom Island: mycelium hills + giant red/brown mushrooms + glow caps
        ctx.fillStyle = '#581c87';
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY);
        for (let x = 0; x <= 160; x += 12) {
            ctx.lineTo(x, baseGroundY - 4 + Math.sin((x + numSeed) * 0.04) * 5 * ampScale);
        }
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();
        ctx.fillStyle = '#3b0764';
        ctx.fillRect(0, baseGroundY + 10, 160, 26);

        // Giant Red Mushroom
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(38, baseGroundY - 14, 5, 18);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(28, baseGroundY - 24, 25, 10);
        ctx.fillRect(32, baseGroundY - 27, 17, 3);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(32, baseGroundY - 21, 4, 3);
        ctx.fillRect(43, baseGroundY - 23, 4, 3);
        ctx.fillRect(47, baseGroundY - 18, 3, 2);

        // Giant Brown Mushroom
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(108, baseGroundY - 10, 4, 14);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(98, baseGroundY - 17, 24, 7);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(102, baseGroundY - 19, 16, 2);

        // Cyan Glow Spores
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(70, baseGroundY - 4, 5, 3);
        ctx.fillRect(72, baseGroundY - 1, 1, 3);
        ctx.fillRect(140, baseGroundY - 3, 4, 3);
    } else if (b === 'desert') {
        ctx.fillStyle = isNight ? '#78350f' : (isSunset ? '#b45309' : '#d97706');
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY - 4);
        for (let x = 0; x <= 160; x += 10) {
            ctx.lineTo(x, baseGroundY - 6 + Math.sin((x + numSeed) * 0.04) * 8 * ampScale);
        }
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        ctx.fillStyle = isNight ? '#92400e' : (isSunset ? '#d97706' : '#f59e0b');
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY + 4);
        for (let x = 0; x <= 160; x += 10) {
            ctx.lineTo(x, baseGroundY + Math.cos((x + numSeed * 2) * 0.05) * 6 * ampScale);
        }
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        ctx.fillStyle = '#15803d';
        ctx.fillRect(36, baseGroundY - 14, 4, 16);
        ctx.fillRect(32, baseGroundY - 10, 4, 3);
        ctx.fillRect(32, baseGroundY - 13, 3, 4);
        ctx.fillRect(40, baseGroundY - 8, 4, 3);
        ctx.fillRect(41, baseGroundY - 11, 3, 4);
        ctx.fillRect(100, baseGroundY - 10, 3, 12);
    } else if (b === 'snow' || b === 'mountains') {
        ctx.fillStyle = isNight ? '#1e293b' : '#475569';
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY);
        ctx.lineTo(30, 28);
        ctx.lineTo(65, baseGroundY + 2);
        ctx.lineTo(105, 20);
        ctx.lineTo(140, baseGroundY - 2);
        ctx.lineTo(160, baseGroundY + 6);
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.moveTo(22, 38); ctx.lineTo(30, 28); ctx.lineTo(38, 38); ctx.fill();
        ctx.beginPath(); ctx.moveTo(94, 32); ctx.lineTo(105, 20); ctx.lineTo(116, 32); ctx.fill();

        ctx.fillStyle = b === 'mountains' ? '#64748b' : (isNight ? '#cbd5e1' : '#f1f5f9');
        ctx.fillRect(0, baseGroundY + 6, 160, 90);

        ctx.fillStyle = '#334155';
        ctx.fillRect(52, baseGroundY + 2, 2, 8);
        ctx.fillStyle = '#1e3a5f';
        ctx.beginPath(); ctx.moveTo(47, baseGroundY + 2); ctx.lineTo(53, baseGroundY - 8); ctx.lineTo(59, baseGroundY + 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(50, baseGroundY - 2); ctx.lineTo(53, baseGroundY - 8); ctx.lineTo(56, baseGroundY - 2); ctx.fill();
    } else if (b === 'jungle') {
        ctx.fillStyle = '#065f46';
        ctx.fillRect(0, baseGroundY - 6, 160, 90);
        ctx.fillStyle = '#10b981';
        ctx.fillRect(0, baseGroundY + 2, 160, 12);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, baseGroundY + 14, 160, 30);
        // Towering jungle trees + bamboo + melons
        drawOakTree(ctx, 24, baseGroundY - 12, '#3f2305', '#064e3b', '#059669', '#34d399');
        drawOakTree(ctx, 124, baseGroundY - 10, '#3f2305', '#064e3b', '#059669', '#34d399');
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(50, baseGroundY - 14, 2, 18);
        ctx.fillRect(56, baseGroundY - 10, 2, 14);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(92, baseGroundY + 1, 6, 6);
    } else {
        // Plains, Forest & Village
        ctx.fillStyle = isNight ? '#064e3b' : (isSunset ? '#15803d' : '#16a34a');
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY - 6);
        for (let x = 0; x <= 160; x += 12) {
            ctx.lineTo(x, baseGroundY - 8 + Math.sin((x + numSeed) * 0.035) * 8 * ampScale);
        }
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        ctx.fillStyle = isNight ? '#0f766e' : (isSunset ? '#16a34a' : '#22c55e');
        ctx.beginPath();
        ctx.moveTo(0, baseGroundY + 2);
        for (let x = 0; x <= 160; x += 10) {
            ctx.lineTo(x, baseGroundY + Math.cos((x + numSeed * 1.5) * 0.04) * 6 * ampScale);
        }
        ctx.lineTo(160, 90); ctx.lineTo(0, 90); ctx.fill();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, baseGroundY + 12, 160, 90);

        drawOakTree(ctx, 28, baseGroundY - 2);
        if (b === 'forest') {
            drawOakTree(ctx, 56, baseGroundY - 6);
            drawOakTree(ctx, 110, baseGroundY - 4);
        }
        drawOakTree(ctx, 88, baseGroundY - 4);
        drawOakTree(ctx, 132, baseGroundY);

        ctx.fillStyle = '#ef4444';
        ctx.fillRect(52, baseGroundY + 5, 2, 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(72, baseGroundY + 7, 2, 2);
        ctx.fillRect(115, baseGroundY + 6, 2, 2);
    }

    // Structures / Landmarks
    if (b === 'village') {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(56, baseGroundY + 2, 20, 6);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(58, baseGroundY - 4, 16, 6);
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.moveTo(54, baseGroundY - 4); ctx.lineTo(66, baseGroundY - 12); ctx.lineTo(78, baseGroundY - 4); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(63, baseGroundY - 2, 4, 3);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(70, baseGroundY - 1, 3, 5);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(84, baseGroundY + 5, 22, 3);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(94, baseGroundY + 6, 3, 2);
        ctx.fillStyle = '#facc15';
        for (let wx = 85; wx < 105; wx += 3) {
            if (wx >= 93 && wx <= 96) continue;
            ctx.fillRect(wx, baseGroundY + 2, 2, 4);
        }
    } else if (b !== 'volcano' && b !== 'fungal') {
        ctx.fillStyle = '#92400e';
        ctx.fillRect(60, baseGroundY - 1, 14, 8);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(62, baseGroundY + 1, 10, 6);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(66, baseGroundY + 2, 3, 3);
    }

    if (includePill) {
        const isCreative = (mode || '').toLowerCase() === 'creative';
        const modeBg = isCreative ? 'rgba(59, 130, 246, 0.85)' : 'rgba(22, 163, 74, 0.85)';
        const modeText = isCreative ? 'CREATIVE' : 'SURVIVAL';

        ctx.fillStyle = 'rgba(0, 0, 0, 0.60)';
        ctx.fillRect(0, 72, 160, 18);

        ctx.fillStyle = modeBg;
        ctx.fillRect(6, 75, modeText.length * 6 + 8, 12);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(modeText, 10, 84);

        const sizeLabel = worldSize === 'big' ? '2560x512' : (worldSize === 'flat' ? 'FLAT' : '1280x320');
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '8px monospace';
        ctx.fillText(sizeLabel, 110, 84);
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    if (proceduralCache.size > 120) proceduralCache.clear();
    proceduralCache.set(cacheKey, dataUrl);
    return dataUrl;
}

if (typeof window !== 'undefined') {
    window.WorldThumbnails = {
        ALL_BIOME_KEYS,
        captureWorldThumbnail,
        generateProceduralThumbnail
    };
}
