// =============================================================================
// WEBCRAFT 2D - CRAFTING MANAGER MODULE (js/crafting/craftingmanager.js)
// Inventory queries, material consumption, station proximity & recipe execution.
// =============================================================================

import { IDS, TILE_SIZE, isArmor, isTool, getStackLimit } from '../core/constants.js';
import { RECIPES, TECTONIC_FORGE_RECIPES, getRecipeCategory } from './recipes.js';

export function isNonStackable(id) {
    if (typeof window !== 'undefined' && typeof window.isNonStackable === 'function' && window.isNonStackable !== isNonStackable) {
        return window.isNonStackable(id);
    }
    return getStackLimit(id) === 1;
}

export function getItemMaxStack(id) {
    if (typeof window !== 'undefined' && typeof window.getItemMaxStack === 'function' && window.getItemMaxStack !== getItemMaxStack) {
        return window.getItemMaxStack(id);
    }
    return getStackLimit(id);
}

export function canFitItem(id, amount, optionalInv) {
    const liveInv = optionalInv || (typeof window !== 'undefined' && Array.isArray(window.inventory) ? window.inventory : null) || [];
    let capacity = 0;
    const maxStack = getItemMaxStack(id);
    for (let i = 0; i < 27; i++) {
        if (liveInv[i] && liveInv[i].id === id && maxStack > 1) {
            capacity += Math.max(0, maxStack - liveInv[i].count);
        } else if (!liveInv[i]) {
            capacity += maxStack;
        }
        if (capacity >= amount) return true;
    }
    return false;
}

export function getItemCount(id, optionalInv) {
    const liveInv = optionalInv || (typeof window !== 'undefined' && Array.isArray(window.inventory) ? window.inventory : null) || [];
    let count = 0;
    for (let i = 0; i < 27; i++) {
        if (liveInv[i] && liveInv[i].id === id) count += liveInv[i].count;
    }
    return count;
}

export function hasItem(id, amount = 1, optionalInv) {
    return getItemCount(id, optionalInv) >= amount;
}

export function consumeItem(id, amount, optionalInv) {
    const liveInv = optionalInv || (typeof window !== 'undefined' && Array.isArray(window.inventory) ? window.inventory : null) || [];
    for (let i = 0; i < 27; i++) {
        if (liveInv[i] && liveInv[i].id === id) {
            if (liveInv[i].count >= amount) {
                liveInv[i].count -= amount;
                if (liveInv[i].count === 0) liveInv[i] = null;
                return true;
            } else {
                amount -= liveInv[i].count;
                liveInv[i] = null;
            }
        }
    }
    return false;
}

export function getRecipeInputCount(input, optionalInv) {
    if (Array.isArray(input.ids)) {
        let total = 0;
        input.ids.forEach(id => {
            total += getItemCount(id, optionalInv);
        });
        return total;
    }
    return getItemCount(input.id, optionalInv);
}

export function hasRecipeInput(input, optionalInv) {
    return getRecipeInputCount(input, optionalInv) >= input.count;
}

export function consumeRecipeInput(input, optionalInv) {
    if (Array.isArray(input.ids)) {
        let remainingNeeded = input.count;
        const inv = optionalInv || (typeof window !== 'undefined' && window.inventory ? window.inventory : null) || [];
        for (let i = 0; i < inv.length; i++) {
            const item = inv[i];
            if (item && input.ids.includes(item.id)) {
                if (item.count <= remainingNeeded) {
                    remainingNeeded -= item.count;
                    inv[i] = null;
                } else {
                    item.count -= remainingNeeded;
                    remainingNeeded = 0;
                }
                if (remainingNeeded <= 0) break;
            }
        }
        if (!optionalInv) {
            if (typeof window !== 'undefined' && typeof window.setEngineInventory === 'function') {
                window.setEngineInventory(inv);
            }
            if (typeof window !== 'undefined') window.inventory = inv;
        }
        return remainingNeeded <= 0;
    }
    return consumeItem(input.id, input.count, optionalInv);
}

function checkNearStation(stationBlockId, optionalPlayer, optionalWorld) {
    const p = optionalPlayer || (typeof window !== 'undefined' ? window.player : null);
    if (!p) return false;
    const px = Math.floor((p.x + p.width / 2) / TILE_SIZE);
    const py = Math.floor((p.y + p.height / 2) / TILE_SIZE);
    const w = optionalWorld || (typeof window !== 'undefined' ? window.world : null);
    if (!w) return false;
    const width = w.width || (Array.isArray(w) ? w.length : 1024);
    const height = w.height || (Array.isArray(w) && w[0] ? w[0].length : 320);
    for (let x = px - 3; x <= px + 3; x++) {
        for (let y = py - 3; y <= py + 3; y++) {
            if (x >= 0 && x < width && y >= 0 && y < height && w[x] && w[x][y] === stationBlockId) {
                return true;
            }
        }
    }
    return false;
}

export function checkNearCraftingTable(optionalPlayer, optionalWorld) {
    return checkNearStation(IDS.CRAFTING_TABLE, optionalPlayer, optionalWorld);
}

export function checkNearTectonicForge(optionalPlayer, optionalWorld) {
    return checkNearStation(IDS.TECTONIC_FORGE, optionalPlayer, optionalWorld);
}

export function canCraftRecipe(recipeOrIndex, optionalInv, nearTable = null, nearForge = null) {
    const recipe = typeof recipeOrIndex === 'number' ? RECIPES[recipeOrIndex] : recipeOrIndex;
    if (!recipe) return false;
    if (recipe.reqStation === 'tectonic_forge' || recipe.reqTectonicForge) {
        const isNearForge = (nearForge !== null) ? nearForge : checkNearTectonicForge();
        if (!isNearForge) return false;
    } else if (recipe.reqTable) {
        const isNearTable = (nearTable !== null) ? nearTable : checkNearCraftingTable();
        if (!isNearTable) return false;
    }
    return recipe.inputs.every(req => hasRecipeInput(req, optionalInv));
}

export function craftItem(recipeOrIndex, optionalInv, nearTable = null, nearForge = null) {
    const recipe = typeof recipeOrIndex === 'number' ? RECIPES[recipeOrIndex] : recipeOrIndex;
    if (!recipe) return { success: false, error: 'Invalid recipe' };
    if (!canCraftRecipe(recipe, optionalInv, nearTable, nearForge)) {
        return { success: false, error: 'Requirements not met' };
    }
    recipe.inputs.forEach(req => consumeRecipeInput(req, optionalInv));
    return { success: true, recipe, output: { ...recipe.output } };
}

function handleCraftUnlocks(outputId, outputCount) {
    if (typeof window === 'undefined') return;
    if (typeof window.trackDailyQuestProgress === 'function') {
        window.trackDailyQuestProgress('craft_item', { itemId: outputId, count: outputCount });
    }
    if (typeof window.onQuestEvent === 'function') {
        window.onQuestEvent('craft', outputId, outputCount);
    }
    if (typeof window.onCodexDiscover === 'function') {
        window.onCodexDiscover('item', outputId);
    }

    window.craftedItemsCount = (window.craftedItemsCount || 0) + 1;
    const unlock = typeof window.unlockAchievement === 'function' ? window.unlockAchievement : () => {};
    if (window.craftedItemsCount >= 20) unlock('master_crafter');

    if (outputId === IDS.CRAFTING_TABLE) unlock('benchmarking');
    else if (outputId === IDS.WOOD_PICKAXE) unlock('time_to_mine');
    else if (outputId === IDS.FURNACE) unlock('hot_topic');
    else if (outputId === IDS.WOOD_SWORD) unlock('time_to_strike');
    else if (outputId === IDS.LADDER) unlock('ladder_climber');
    else if (outputId === IDS.WOODEN_STAIRS || outputId === IDS.COBBLESTONE_STAIRS) unlock('stairway_heaven');
    else if (outputId === IDS.IRON_PICKAXE) unlock('iron_age');
    else if (outputId === IDS.BUCKET) unlock('bucket_brigade');
    else if (outputId === IDS.DIAMOND_PICKAXE || outputId === IDS.DIAMOND_SWORD || outputId === IDS.DIAMOND_AXE) unlock('diamond_tools');
    else if (outputId === IDS.GOLD_PICKAXE || outputId === IDS.GOLD_SWORD || outputId === IDS.GOLD_AXE) unlock('shiny_bling');
    else if ([IDS.WOOD_HOE, IDS.STONE_HOE, IDS.IRON_HOE, IDS.GOLD_HOE, IDS.DIAMOND_HOE].includes(outputId)) unlock('time_to_cultivate');
    else if (outputId === IDS.BREAD) unlock('bake_bread');
    else if (outputId === IDS.TECTONIC_FORGE) unlock('tectonic_forge');
    else if (outputId === IDS.SIGN) unlock('notice_board');
    else if (outputId === IDS.DOOR || outputId === IDS.JUNGLE_DOOR) unlock('knock_knock');
    else if (outputId === IDS.EMPTY_VINYL) unlock('craft_vinyl');
    else if (outputId === IDS.PRISM_GLASS) unlock('prism_glass_art');
    else if (outputId === IDS.SHADOWFANG) unlock('forge_shadowfang');
    else if (outputId === IDS.GLOOM_LANTERN) unlock('gloom_lantern_placed');
    else if ([IDS.TECTONITE_SWORD, IDS.TECTONITE_PICKAXE, IDS.TECTONITE_AXE, IDS.TECTONITE_SHOVEL].includes(outputId)) unlock('tectonic_arsenal');
    else if (outputId === IDS.GRAPPLING_HOOK) unlock('grappling_pioneer');
    else if (outputId === IDS.GLIDER_WING) unlock('sky_glider');
    else if (outputId === IDS.WAYPOINT_BEACON) unlock('waypoint_network');
    else if (outputId === IDS.LANTERN) unlock('frontier_lantern');
    else if (outputId === IDS.SLIME_BLOCK) unlock('slime_bounce');
    else if ([IDS.POTION_SPEED, IDS.POTION_HASTE, IDS.POTION_FIRERES, IDS.POTION_NIGHTVISION, IDS.POTION_REGEN].includes(outputId)) unlock('frontier_brewer');

    if (isArmor(outputId)) {
        unlock('suit_up');
        if ([IDS.HELMET_GOLD, IDS.CHESTPLATE_GOLD, IDS.LEGGINGS_GOLD, IDS.BOOTS_GOLD].includes(outputId)) {
            unlock('shiny_bling');
        }
    }
}

export function craftRecipe(recipeIndex, options = {}) {
    const recipe = typeof recipeIndex === 'string'
        ? RECIPES.find(r => r.id === recipeIndex)
        : RECIPES[recipeIndex];
    if (!recipe) return false;

    const bypassStation = !!options?.bypassStation;
    if (!bypassStation) {
        if ((recipe.reqStation === 'tectonic_forge' || recipe.reqTectonicForge) && !checkNearTectonicForge()) return false;
        if (recipe.reqTable && !checkNearCraftingTable()) return false;
    }

    const canCraft = recipe.inputs.every(req => hasRecipeInput(req));
    if (!canCraft) return false;

    const outputFits = canFitItem(recipe.output.id, recipe.output.count);
    const isMp = typeof window !== 'undefined' && window.isMultiplayer;
    const isAuth = typeof window !== 'undefined' && typeof window.isMultiplayerAuthority === 'function' ? window.isMultiplayerAuthority() : true;
    const pendingDrop = typeof window !== 'undefined' && window.pendingDropRequest;
    if (!outputFits && isMp && !isAuth && pendingDrop) return false;

    recipe.inputs.forEach(req => consumeRecipeInput(req));
    const p = typeof window !== 'undefined' ? window.player : null;
    if (!outputFits) {
        if (typeof window !== 'undefined' && typeof window.dropItemForWorld === 'function' && p) {
            window.dropItemForWorld(recipe.output.id, p.x + p.width / 2, p.y, recipe.output.count);
        }
    } else if (typeof window !== 'undefined' && typeof window.giveItem === 'function') {
        window.giveItem(recipe.output.id, recipe.output.count);
    }

    handleCraftUnlocks(recipe.output.id, recipe.output.count);

    if (typeof window !== 'undefined') {
        if (typeof window.renderCraftingRecipes === 'function') window.renderCraftingRecipes();
        if (typeof window.renderPinnedAchievementHUD === 'function') window.renderPinnedAchievementHUD();
    }
    return true;
}

export function craftTectonicForgeRecipe(recipeOrId) {
    const recipe = typeof recipeOrId === 'string'
        ? TECTONIC_FORGE_RECIPES.find(r => r.id === recipeOrId)
        : (typeof recipeOrId === 'number' ? TECTONIC_FORGE_RECIPES[recipeOrId] : recipeOrId);
    if (!recipe) return false;
    const globalIdx = RECIPES.indexOf(recipe);
    if (globalIdx === -1) return false;
    return craftRecipe(globalIdx, { bypassStation: false });
}

// Backward compatibility window bindings
if (typeof window !== 'undefined') {
    window.canFitItem = canFitItem;
    window.getItemCount = getItemCount;
    window.hasItem = hasItem;
    window.consumeItem = consumeItem;
    window.getRecipeInputCount = getRecipeInputCount;
    window.hasRecipeInput = hasRecipeInput;
    window.consumeRecipeInput = consumeRecipeInput;
    window.checkNearCraftingTable = checkNearCraftingTable;
    window.checkNearTectonicForge = checkNearTectonicForge;
    window.canCraftRecipe = canCraftRecipe;
    window.craftItem = craftItem;
    window.craftRecipe = craftRecipe;
    window.craftTectonicForgeRecipe = craftTectonicForgeRecipe;
}
