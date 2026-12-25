// =============================================================================
// WEBCRAFT 2D - PARTICLES & FLOATING FX (js/rendering/particles.js)
// Zero-GC ring-buffer particle pool, viewport culling, weather pool & note FX
// =============================================================================

import {
    GRAVITY
} from '../core/constants.js';

import {
    particles, floatingTexts
} from '../core/state.js';

export const MAX_PARTICLES = 240;
export const PERF_MODE_MAX_PARTICLES = 96;
export const WEATHER_POOL_CAPACITY = 220;

export class Particle {
    constructor(x = 0, y = 0, color = '#ffffff', opts = null) {
        this.x = 0;
        this.y = 0;
        this.vx = 0;
        this.vy = 0;
        this.life = 0;
        this.maxLife = 30;
        this.color = '#ffffff';
        this.size = 3;
        this.gravScale = 0.9;
        this.drag = 1.0;
        this.fade = false;
        this.alive = false;
        if (arguments.length > 0) {
            this.init(x, y, color, opts);
        }
    }

    init(x, y, color = '#ffffff', opts = null) {
        this.x = x;
        this.y = y;
        this.vx = (opts && opts.vx !== undefined) ? opts.vx : (Math.random() - 0.5) * 8;
        this.vy = (opts && opts.vy !== undefined) ? opts.vy : (Math.random() - 1) * 8;
        const life = (opts && opts.life !== undefined) ? opts.life : (20 + Math.random() * 15);
        this.life = life;
        this.maxLife = life;
        this.color = color;
        this.size = (opts && opts.size !== undefined) ? opts.size : (Math.random() * 4 + 2);
        this.gravScale = (opts && opts.gravScale !== undefined) ? opts.gravScale : 0.9;
        this.drag = (opts && opts.drag !== undefined) ? opts.drag : 1.0;
        this.fade = !!(opts && opts.fade);
        this.alive = true;
    }

    update() {
        if (!this.alive) return;
        this.x += this.vx;
        this.y += this.vy;
        this.vy += GRAVITY * this.gravScale;
        if (this.drag !== 1.0) {
            this.vx *= this.drag;
            this.vy *= this.drag;
        }
        this.life--;
        if (this.life <= 0) this.alive = false;
    }

    draw(ctx, camX, camY) {
        if (!this.alive) return;
        ctx.fillStyle = this.color;
        ctx.fillRect(Math.floor(this.x - camX), Math.floor(this.y - camY), this.size, this.size);
    }
}

// Pre-allocated zero-GC ring-buffer pool
export const particlePool = Array.from({ length: MAX_PARTICLES }, () => new Particle());
let _poolCursor = 0;

function getEffectivePoolCap() {
    if (typeof window !== 'undefined' && window.performanceMode) {
        return PERF_MODE_MAX_PARTICLES;
    }
    return MAX_PARTICLES;
}

/**
 * Allocate/reuse a particle from the O(1) zero-GC ring buffer pool.
 */
export function spawnParticle(x, y, color = '#ffffff', opts = null) {
    const cap = getEffectivePoolCap();
    const p = particlePool[_poolCursor];
    _poolCursor = (_poolCursor + 1) % cap;
    p.init(x, y, color, opts);
    return p;
}

/**
 * Update all active pooled particles plus any legacy particles pushed into state.particles.
 * Uses O(1) swap-pop removal for state.particles to eliminate Array.splice GC churn.
 */
export function updateAllParticles() {
    const cap = particlePool.length;
    for (let i = 0; i < cap; i++) {
        const p = particlePool[i];
        if (p.alive) p.update();
    }

    const legacy = (typeof window !== 'undefined' && Array.isArray(window.particles)) ? window.particles : particles;
    if (Array.isArray(legacy) && legacy.length > 0) {
        for (let i = legacy.length - 1; i >= 0; i--) {
            const p = legacy[i];
            if (!p || !p.alive) {
                const last = legacy.length - 1;
                if (i !== last) legacy[i] = legacy[last];
                legacy.pop();
                continue;
            }
            p.update();
            if (!p.alive) {
                const last = legacy.length - 1;
                if (i !== last) legacy[i] = legacy[last];
                legacy.pop();
            }
        }
        if (legacy.length > cap) {
            legacy.length = cap;
        }
    }
}

/**
 * Viewport-culled, fillStyle-batched particle renderer with zero per-particle ctx.save().
 */
export function drawAllParticles(ctx, camX, camY, viewW = 1920, viewH = 1080) {
    if (!ctx) return;
    const cullPad = 20;
    let lastColor = '';
    let lastAlpha = 1.0;

    const cap = particlePool.length;
    for (let i = 0; i < cap; i++) {
        const p = particlePool[i];
        if (!p.alive) continue;
        const sx = p.x - camX;
        const sy = p.y - camY;
        if (sx < -cullPad || sx > viewW + cullPad || sy < -cullPad || sy > viewH + cullPad) continue;

        if (p.fade && p.maxLife > 0) {
            const a = Math.max(0.05, Math.min(1, p.life / (p.maxLife * 0.4)));
            if (Math.abs(a - lastAlpha) > 0.04) {
                ctx.globalAlpha = a;
                lastAlpha = a;
            }
        } else if (lastAlpha !== 1.0) {
            ctx.globalAlpha = 1.0;
            lastAlpha = 1.0;
        }

        if (p.color !== lastColor) {
            ctx.fillStyle = p.color;
            lastColor = p.color;
        }
        ctx.fillRect(sx | 0, sy | 0, p.size, p.size);
    }

    const legacy = (typeof window !== 'undefined' && Array.isArray(window.particles)) ? window.particles : particles;
    if (Array.isArray(legacy) && legacy.length > 0) {
        for (let i = 0; i < legacy.length; i++) {
            const p = legacy[i];
            if (!p || !p.alive) continue;
            const sx = p.x - camX;
            const sy = p.y - camY;
            if (sx < -cullPad || sx > viewW + cullPad || sy < -cullPad || sy > viewH + cullPad) continue;

            if (p.fade && p.maxLife > 0) {
                const a = Math.max(0.05, Math.min(1, p.life / (p.maxLife * 0.4)));
                if (Math.abs(a - lastAlpha) > 0.04) {
                    ctx.globalAlpha = a;
                    lastAlpha = a;
                }
            } else if (lastAlpha !== 1.0) {
                ctx.globalAlpha = 1.0;
                lastAlpha = 1.0;
            }

            if (p.color !== lastColor) {
                ctx.fillStyle = p.color;
                lastColor = p.color;
            }
            ctx.fillRect(sx | 0, sy | 0, p.size, p.size);
        }
    }

    if (lastAlpha !== 1.0) {
        ctx.globalAlpha = 1.0;
    }
}

export class FloatingText {
    constructor(x, y, text, color) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.life = 40;
        this.vy = -1.5;
    }
    update() {
        this.y += this.vy;
        this.life--;
    }
    draw(ctx, camX, camY) {
        const sx = this.x - camX;
        const sy = this.y - camY;
        const viewW = ctx.canvas ? ctx.canvas.width : 1920;
        const viewH = ctx.canvas ? ctx.canvas.height : 1080;
        if (sx < -120 || sx > viewW + 120 || sy < -60 || sy > viewH + 60) return;
        ctx.globalAlpha = Math.max(0, this.life / 40);
        ctx.fillStyle = this.color;
        ctx.font = '24px "VT323"';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.strokeText(this.text, sx, sy);
        ctx.fillText(this.text, sx, sy);
        ctx.globalAlpha = 1.0;
    }
}

export const NOTE_PATTERNS = [
    // 0: Single Eighth Note (8x8)
    [
        "....###.",
        "....###.",
        "....##.#",
        "....##..",
        "....##..",
        "..####..",
        ".######.",
        "..####.."
    ],
    // 1: Beamed Double Note (9x8)
    [
        ".#######.",
        ".#######.",
        ".##...##.",
        ".##...##.",
        ".##...##.",
        "####.####",
        "#########",
        ".###..###"
    ]
];

const NOTE_COLORS = ['#f43f5e', '#ec4899', '#38bdf8', '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#eab308'];

export class NoteParticle {
    constructor(x = 0, y = 0) {
        this.alive = false;
        if (arguments.length > 0) this.init(x, y);
    }
    init(x, y) {
        this.startX = x;
        this.x = x;
        this.y = y;
        this.patternIndex = Math.random() < 0.5 ? 0 : 1;
        this.color = NOTE_COLORS[(Math.random() * NOTE_COLORS.length) | 0];
        this.life = 55 + Math.random() * 25;
        this.maxLife = this.life;
        this.vy = -(1.2 + Math.random() * 0.8);
        this.freq = 0.08 + Math.random() * 0.06;
        this.amp = 8 + Math.random() * 8;
        this.time = Math.random() * 100;
        this.pSize = 2;
        this.alive = true;
    }
    update() {
        if (!this.alive) return;
        this.time += 1;
        this.y += this.vy;
        this.x = this.startX + Math.sin(this.time * this.freq) * this.amp;
        this.life--;
        if (this.life <= 0) this.alive = false;
    }
    draw(ctx, camX, camY) {
        if (!this.alive) return;
        const viewW = ctx.canvas ? ctx.canvas.width : 1920;
        const viewH = ctx.canvas ? ctx.canvas.height : 1080;
        const sx = this.x - camX;
        const sy = this.y - camY;
        if (sx < -32 || sx > viewW + 32 || sy < -32 || sy > viewH + 32) return;

        const alpha = Math.max(0, Math.min(1, this.life / (this.maxLife * 0.25)));
        const pattern = NOTE_PATTERNS[this.patternIndex] || NOTE_PATTERNS[0];
        const rows = pattern.length;
        const cols = pattern[0].length;
        const pSize = this.pSize;
        const originX = Math.round(sx - (cols * pSize) / 2);
        const originY = Math.round(sy - (rows * pSize) / 2);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#000000';
        for (let r = 0; r < rows; r++) {
            const rowStr = pattern[r];
            for (let c = 0; c < cols; c++) {
                if (rowStr[c] === '#') {
                    ctx.fillRect(originX + c * pSize + 1, originY + r * pSize + 1, pSize, pSize);
                }
            }
        }
        ctx.fillStyle = this.color;
        for (let r = 0; r < rows; r++) {
            const rowStr = pattern[r];
            for (let c = 0; c < cols; c++) {
                if (rowStr[c] === '#') {
                    ctx.fillRect(originX + c * pSize, originY + r * pSize, pSize, pSize);
                }
            }
        }
        ctx.globalAlpha = 1.0;
    }
}

export const MAX_NOTE_PARTICLES = 50;
export const noteParticles = Array.from({ length: MAX_NOTE_PARTICLES }, () => new NoteParticle());
let _noteCursor = 0;

export function spawnNoteParticle(x, y) {
    let np = noteParticles[_noteCursor];
    if (!np) {
        np = new NoteParticle();
        noteParticles[_noteCursor] = np;
    }
    _noteCursor = (_noteCursor + 1) % MAX_NOTE_PARTICLES;
    np.init(x, y);
    return np;
}

export function updateNoteParticles() {
    for (let i = 0; i < noteParticles.length; i++) {
        const np = noteParticles[i];
        if (np && np.alive) np.update();
    }
}

export function drawNoteParticles(ctx, camX, camY) {
    for (let i = 0; i < noteParticles.length; i++) {
        const np = noteParticles[i];
        if (np && np.alive) np.draw(ctx, camX, camY);
    }
}

export function clearAllParticles() {
    for (let i = 0; i < particlePool.length; i++) {
        if (particlePool[i]) particlePool[i].alive = false;
    }
    for (let i = 0; i < noteParticles.length; i++) {
        if (noteParticles[i]) noteParticles[i].alive = false;
    }
    for (let i = 0; i < weatherParticles.length; i++) {
        if (weatherParticles[i]) weatherParticles[i].alive = false;
    }
    const legacy = (typeof window !== 'undefined' && Array.isArray(window.particles)) ? window.particles : particles;
    if (Array.isArray(legacy)) legacy.length = 0;
}

// =============================================================================
// ZERO-GC STRUCTURED WEATHER PARTICLE POOL
// =============================================================================
export const weatherParticles = Array.from({ length: WEATHER_POOL_CAPACITY }, () => ({
    alive: false,
    kind: 0, // 0=rain, 1=snow, 2=sand, 3=ash, 4=petal, 5=firefly, 6=spore, 7=mist
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    w: 2,
    h: 2,
    life: 0,
    maxLife: 120,
    phase: 0,
    color: '#ffffff',
    alpha: 0.8
}));

export function getActiveParticleCount() {
    let count = 0;
    for (let i = 0; i < particlePool.length; i++) {
        if (particlePool[i] && particlePool[i].alive) count++;
    }
    for (let i = 0; i < noteParticles.length; i++) {
        if (noteParticles[i] && noteParticles[i].alive) count++;
    }
    for (let i = 0; i < weatherParticles.length; i++) {
        if (weatherParticles[i] && weatherParticles[i].alive) count++;
    }
    const legacy = (typeof window !== 'undefined' && Array.isArray(window.particles)) ? window.particles : particles;
    if (Array.isArray(legacy)) count += legacy.length;
    if (typeof window !== 'undefined' && Array.isArray(window.fabulousAmbientParticles)) {
        count += window.fabulousAmbientParticles.length;
    }
    return count;
}

// Global Window Registration for cross-module compatibility
if (typeof window !== 'undefined') {
    window.clearAllParticles = clearAllParticles;
    window.Particle = Particle;
    window.MAX_PARTICLES = MAX_PARTICLES;
    window.particlePool = particlePool;
    window.spawnParticle = spawnParticle;
    window.updateAllParticles = updateAllParticles;
    window.drawAllParticles = drawAllParticles;
    window.FloatingText = FloatingText;
    window.NOTE_PATTERNS = NOTE_PATTERNS;
    window.NoteParticle = NoteParticle;
    window.noteParticles = noteParticles;
    window.spawnNoteParticle = spawnNoteParticle;
    window.updateNoteParticles = updateNoteParticles;
    window.drawNoteParticles = drawNoteParticles;
    window.weatherParticles = weatherParticles;
    window.getActiveParticleCount = getActiveParticleCount;
}
