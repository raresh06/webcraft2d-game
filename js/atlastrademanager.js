// =============================================================================
// WEBCRAFT 2D - ATLAS FRONTIER TRADE MANAGER (js/atlastrademanager.js)
// Catalog, stock rolling, validation, and execution for Kael's Frontier Outpost
// =============================================================================

import {
    IDS, giveItem, playSound, showToast, unlockAchievement,
    isMultiplayer, isMultiplayerAuthority, broadcastDataPacket
} from './engine.js';
import {
    getPlayerTectoniteGems,
    addPlayerTectoniteGems,
    logStoreReceipt
} from './shop/shopmanager.js';

export const ATLAS_CATALOG = [
    {
        id: 'trade_tectonite_shard',
        itemId: IDS.TECTONITE_SHARD,
        amount: 2,
        cost: 6,
        baseStock: 3,
        name: 'Tectonite Shard (x2)',
        category: 'materials',
        description: 'Compressed deep-fault mineral shards refined in the Tectonic Forge to upgrade Diamond gear.'
    },
    {
        id: 'trade_tectonic_forge',
        itemId: IDS.TECTONIC_FORGE,
        amount: 1,
        cost: 5,
        baseStock: 1,
        name: 'Tectonic Forge Station',
        category: 'tiles',
        description: 'Hydraulic pressure anvil that bonds Tectonite Shards onto Diamond tools and armor.'
    },
    {
        id: 'trade_grappling_hook',
        itemId: IDS.GRAPPLING_HOOK,
        amount: 1,
        cost: 8,
        baseStock: 1,
        name: 'Surveyor Grappling Hook',
        category: 'gear',
        description: 'Spring-loaded steel tether and winch built for scaling canyon cliffs and deep ravines.'
    },
    {
        id: 'trade_glider_wing',
        itemId: IDS.GLIDER_WING,
        amount: 1,
        cost: 10,
        baseStock: 1,
        name: 'Frontier Hang-Glider',
        category: 'gear',
        description: 'Lightweight canvas wing frame enabling smooth aerodynamic gliding across biomes.'
    },
    {
        id: 'trade_kinetic_shears',
        itemId: IDS.KINETIC_SHEARS,
        amount: 1,
        cost: 8,
        baseStock: 1,
        name: 'Kinetic Shears',
        category: 'gear',
        description: 'High-speed mechanical shears that cleanly harvest canopy leaves, vines, and wool.'
    },
    {
        id: 'trade_strider_boots',
        itemId: IDS.STRIDER_BOOTS,
        amount: 1,
        cost: 11,
        baseStock: 1,
        name: 'Strider Boots',
        category: 'gear',
        description: 'Spring-damped frontier boots engineered for +25% movement speed across rough terrain.'
    },
    {
        id: 'trade_tectonic_charge',
        itemId: IDS.TECTONIC_PICK_CHARGE,
        amount: 4,
        cost: 5,
        baseStock: 3,
        name: 'Seismic Mining Charges (x4)',
        category: 'materials',
        description: 'Pressurized mineral cartridges used for high-yield Tectonite excavation and forging.'
    },
    {
        id: 'trade_waypoint_beacon',
        itemId: IDS.WAYPOINT_BEACON,
        amount: 2,
        cost: 4,
        baseStock: 3,
        name: 'Waypoint Beacon (x2)',
        category: 'tiles',
        description: 'Triangulation survey beacon that anchors expedition markers across the world.'
    },
    {
        id: 'trade_prism_crystal',
        itemId: IDS.PRISM_CRYSTAL,
        amount: 8,
        cost: 4,
        baseStock: 4,
        name: 'Prism Crystal (x8)',
        category: 'materials',
        description: 'Refractive subterranean geode crystals prized for lighting and precision optics.'
    },
    {
        id: 'trade_prism_glass',
        itemId: IDS.PRISM_GLASS,
        amount: 16,
        cost: 3,
        baseStock: 4,
        name: 'Prism Glass (x16)',
        category: 'tiles',
        description: 'Tempered mineral-clear glass blocks built for outposts and canyon observatories.'
    },
    {
        id: 'trade_sunburst_seeds',
        itemId: IDS.SUNBURST_MELON_SEEDS,
        amount: 2,
        cost: 4,
        baseStock: 3,
        name: 'Sunburst Melon Seeds (x2)',
        category: 'flora',
        description: 'Hardy frontier hybrid seeds cultivating sweet golden melons rich in saturation.'
    },
    {
        id: 'trade_luminous_spores',
        itemId: IDS.VOID_BERRY_SPORES,
        amount: 2,
        cost: 3,
        baseStock: 3,
        name: 'Deep-Cave Berry Spores (x2)',
        category: 'flora',
        description: 'Shade-adapted cavern spores growing luminous berries with restorative nutrients.'
    },
    {
        id: 'trade_disc_synthwave',
        itemId: IDS.MUSIC_DISC_SYNTHWAVE,
        amount: 1,
        cost: 6,
        baseStock: 1,
        name: 'Audio Relic - Neon Horizon',
        category: 'relic',
        description: 'Archival frontier vinyl disc mastered at an Atlas mountain relay station.'
    },
    {
        id: 'trade_disc_ambient',
        itemId: IDS.MUSIC_DISC_AMBIENT,
        amount: 1,
        cost: 6,
        baseStock: 1,
        name: 'Audio Relic - Echoes of the Deep',
        category: 'relic',
        description: 'Acoustic field recording capturing resonant deep-strata cavern acoustics.'
    }
];

class AtlasTradeManagerClass {
    constructor() {
        this.currentStock = {};
        this.rollNewStock();
    }

    rollNewStock() {
        this.currentStock = {};
        ATLAS_CATALOG.forEach(trade => {
            this.currentStock[trade.id] = trade.baseStock;
        });
    }

    getTrades() {
        return ATLAS_CATALOG.map(trade => ({
            ...trade,
            stock: this.getStock(trade.id)
        }));
    }

    getStock(tradeId) {
        return this.currentStock[tradeId] !== undefined ? this.currentStock[tradeId] : 0;
    }

    canAfford(tradeId) {
        const trade = ATLAS_CATALOG.find(t => t.id === tradeId);
        if (!trade) return false;
        return getPlayerTectoniteGems() >= trade.cost;
    }

    buyItem(tradeId) {
        return this.executeTrade(tradeId);
    }

    executeTrade(tradeId) {
        const trade = ATLAS_CATALOG.find(t => t.id === tradeId);
        if (!trade) {
            showToast('Unknown Outpost requisition.');
            return false;
        }

        const stock = this.getStock(tradeId);
        if (stock <= 0) {
            showToast('Kael is out of stock on this item until the next supply drop cycle.');
            return false;
        }

        const playerBalance = getPlayerTectoniteGems();
        if (playerBalance < trade.cost) {
            showToast(`Not enough Tectonite Gems! (Need ${trade.cost}, have ${playerBalance})`);
            return false;
        }

        if (isMultiplayer && !isMultiplayerAuthority()) {
            broadcastDataPacket({
                type: 'EXECUTE_ATLAS_TRADE_REQ',
                tradeId: trade.id
            });
            showToast('Requesting Frontier Outpost trade from host...');
            return true;
        }

        return this._fulfillTrade(trade);
    }

    _fulfillTrade(trade) {
        const success = giveItem(trade.itemId, trade.amount);
        if (!success) {
            showToast('Backpack is full! Clear inventory space before trading.');
            return false;
        }

        addPlayerTectoniteGems(-trade.cost);
        this.currentStock[trade.id] = Math.max(0, (this.currentStock[trade.id] || 1) - 1);

        logStoreReceipt({
            itemId: trade.id,
            itemName: `Outpost: ${trade.name}`,
            category: 'outpost',
            amountLabel: `-${trade.cost} Tectonite Gems`,
            currency: 'TECTONITE'
        });

        playSound('tectonic_exchange');
        showToast(`Acquired ${trade.name}! (-${trade.cost} Tectonite Gems)`);
        unlockAchievement('tectonite_pioneer');
        unlockAchievement('frontier_merchant');

        if (isMultiplayer && isMultiplayerAuthority()) {
            broadcastDataPacket({
                type: 'EXECUTE_ATLAS_TRADE_RES',
                tradeId: trade.id,
                remainingStock: this.currentStock[trade.id]
            });
        }

        this._refreshAllOutpostUIs();
        return true;
    }

    _refreshAllOutpostUIs() {
        if (typeof window !== 'undefined') {
            if (typeof window.updateEmeraldsUI === 'function') window.updateEmeraldsUI();
            if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
            if (typeof window.renderAtlasMarketWares === 'function') window.renderAtlasMarketWares();
            if (typeof window.renderShopDepartment === 'function' && window.currentShopDepartment === 'atlas') {
                window.renderShopDepartment('atlas');
            }
        }
    }

    handleTradeRequest(packet, peerId = null) {
        return this.handleTradeRequestFromPeer(packet, peerId || packet?.senderPeerId || null);
    }

    handleTradeRequestFromPeer(packet, peerId) {
        if (!packet || !packet.tradeId) return;
        const trade = ATLAS_CATALOG.find(t => t.id === packet.tradeId);
        if (!trade) return;

        const stock = this.getStock(trade.id);
        if (stock <= 0) {
            broadcastDataPacket({
                type: 'ATLAS_TRADE_FAILED',
                reason: 'Item sold out',
                targetPeerId: peerId
            });
            return;
        }

        this.currentStock[trade.id] = Math.max(0, stock - 1);
        broadcastDataPacket({
            type: 'EXECUTE_ATLAS_TRADE_RES',
            tradeId: trade.id,
            remainingStock: this.currentStock[trade.id],
            targetPeerId: peerId
        });
    }

    handleTradeResponse(packet) {
        if (!packet || !packet.tradeId) return;
        const trade = ATLAS_CATALOG.find(t => t.id === packet.tradeId);
        if (!trade) return;

        if (packet.remainingStock !== undefined) {
            this.currentStock[trade.id] = packet.remainingStock;
        }

        if (packet.targetPeerId && packet.targetPeerId !== window.myPeerId) {
            this._refreshAllOutpostUIs();
            return;
        }

        const playerBalance = getPlayerTectoniteGems();
        if (playerBalance >= trade.cost) {
            addPlayerTectoniteGems(-trade.cost);
            giveItem(trade.itemId, trade.amount);
            logStoreReceipt({
                itemId: trade.id,
                itemName: `Outpost: ${trade.name}`,
                category: 'outpost',
                amountLabel: `-${trade.cost} Tectonite Gems`,
                currency: 'TECTONITE'
            });
            playSound('tectonic_exchange');
            showToast(`Acquired ${trade.name}! (-${trade.cost} Tectonite Gems)`);
            unlockAchievement('tectonite_pioneer');
            unlockAchievement('frontier_merchant');
            this._refreshAllOutpostUIs();
        }
    }
}

export const AtlasTradeManager = new AtlasTradeManagerClass();

if (typeof window !== 'undefined') {
    window.AtlasTradeManager = AtlasTradeManager;
    window.ATLAS_CATALOG = ATLAS_CATALOG;
}
