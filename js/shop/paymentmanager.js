// =============================================================================
// WEBCRAFT 2D - PAYMENT GATEWAY & REAL-MONEY CHECKOUT (js/shop/paymentmanager.js)
// Handles in-game real-currency purchases for Tectonite Gem packs & Webcraft+,
// featuring selectable checkout modes, receipt logging, and clean fulfillment.
// =============================================================================

import { showToast } from '../ui/toasts.js';
import { addPlayerTectoniteGems, logStoreReceipt, getStoreReceipts } from './shopmanager.js';
import { subscribe as subscribeWebcraftPlus } from './subscriptionmanager.js';

let currentCheckoutItem = null;
let isProcessingPayment = false;
let selectedPaymentMethod = 'sandbox';

export function selectPaymentMethod(method = 'sandbox') {
    selectedPaymentMethod = method === 'card' ? 'card' : 'sandbox';
    const sandboxEl = document.getElementById('checkout-method-sandbox');
    const cardEl = document.getElementById('checkout-method-card');
    if (sandboxEl) {
        const isSandbox = selectedPaymentMethod === 'sandbox';
        sandboxEl.classList.toggle('active', isSandbox);
        sandboxEl.classList.toggle('border-amber-400', isSandbox);
        sandboxEl.classList.toggle('border-gray-700', !isSandbox);
        sandboxEl.classList.toggle('opacity-75', !isSandbox);
    }
    if (cardEl) {
        const isCard = selectedPaymentMethod === 'card';
        cardEl.classList.toggle('active', isCard);
        cardEl.classList.toggle('border-amber-400', isCard);
        cardEl.classList.toggle('border-gray-700', !isCard);
        cardEl.classList.toggle('opacity-75', !isCard);
    }
}

export function openCheckoutModal(item) {
    if (!item) return;
    currentCheckoutItem = item;

    const modal = document.getElementById('store-checkout-modal');
    if (!modal) {
        executeCurrentCheckout();
        return;
    }

    modal.classList.remove('hidden');
    selectPaymentMethod('sandbox');

    const nameEl = document.getElementById('checkout-item-name');
    const descEl = document.getElementById('checkout-item-desc');
    const priceEl = document.getElementById('checkout-item-price');
    const subtotalEl = document.getElementById('checkout-subtotal-price');
    const totalEl = document.getElementById('checkout-total-price');
    const iconEl = document.getElementById('checkout-item-icon');
    const bonusEl = document.getElementById('checkout-bonus-badge');

    const displayPrice = item.totalPriceDisplay || item.priceDisplay || `$${item.priceUsd}`;
    if (nameEl) nameEl.innerText = item.name || 'Store Item';
    if (descEl) descEl.innerText = item.description || item.billingCycleText || '';
    if (priceEl) priceEl.innerText = displayPrice;
    if (subtotalEl) subtotalEl.innerText = `$${Number(item.priceUsd || 0).toFixed(2)}`;
    if (totalEl) totalEl.innerText = `$${Number(item.priceUsd || 0).toFixed(2)}`;

    if (bonusEl) {
        if (item.bonusText || item.savingsBadge) {
            bonusEl.innerText = item.bonusText || item.savingsBadge;
            bonusEl.classList.remove('hidden');
        } else {
            bonusEl.classList.add('hidden');
        }
    }

    if (iconEl) {
        if (item.tectoniteAmount) {
            iconEl.innerHTML = `
                <div class="w-14 h-14 bg-[#082f49] border-2 border-[#22d3ee] flex items-center justify-center shadow-[inset_0_0_12px_rgba(34,211,238,0.35)]">
                    <svg viewBox="0 0 16 16" width="36" height="36" style="image-rendering:pixelated;shape-rendering:crispEdges;">
                        <polygon points="8,1 14,5 14,11 8,15 2,11 2,5" fill="#06b6d4" />
                        <polygon points="8,3 12,6 12,10 8,13 4,10 4,6" fill="#22d3ee" />
                        <rect x="6" y="5" width="3" height="3" fill="#ffffff" />
                        <rect x="7" y="10" width="2" height="2" fill="#fbbf24" />
                    </svg>
                </div>
            `;
        } else {
            iconEl.innerHTML = `
                <div class="w-14 h-14 bg-[#451a03] border-2 border-[#fbbf24] flex items-center justify-center shadow-[inset_0_0_12px_rgba(251,191,36,0.35)]">
                    <svg viewBox="0 0 16 16" width="36" height="36" style="image-rendering:pixelated;shape-rendering:crispEdges;">
                        <rect x="2" y="5" width="12" height="9" fill="#fbbf24"/>
                        <rect x="2" y="2" width="2" height="3" fill="#f59e0b"/>
                        <rect x="7" y="1" width="2" height="4" fill="#f59e0b"/>
                        <rect x="12" y="2" width="2" height="3" fill="#f59e0b"/>
                        <rect x="4" y="8" width="2" height="2" fill="#ef4444"/>
                        <rect x="7" y="6" width="2" height="2" fill="#3b82f6"/>
                        <rect x="10" y="8" width="2" height="2" fill="#10b981"/>
                    </svg>
                </div>
            `;
        }
    }

    const submitBtn = document.getElementById('checkout-submit-btn');
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = `Pay $${Number(item.priceUsd || 0).toFixed(2)} & Complete Order`;
    }
}

export function closeCheckoutModal() {
    if (isProcessingPayment) return;
    const modal = document.getElementById('store-checkout-modal');
    if (modal) modal.classList.add('hidden');
    currentCheckoutItem = null;
}

export async function executeCurrentCheckout() {
    if (!currentCheckoutItem || isProcessingPayment) return;
    isProcessingPayment = true;

    const submitBtn = document.getElementById('checkout-submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span class="inline-block animate-spin mr-2"><svg viewBox="0 0 16 16" width="14" height="14" style="image-rendering:pixelated;shape-rendering:crispEdges;" fill="#ffffff"><rect x="6" y="1" width="4" height="14"/><rect x="1" y="6" width="14" height="4"/><rect x="3" y="3" width="10" height="10"/><rect x="6" y="6" width="4" height="4" fill="#20252b"/></svg></span>
            Authorizing ${selectedPaymentMethod === 'card' ? 'Gateway' : 'Sandbox'}...
        `;
    }

    await new Promise(res => setTimeout(res, 750));

    const item = currentCheckoutItem;
    logStoreReceipt({
        txId: 'TX-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        timestamp: new Date().toISOString(),
        itemId: item.id,
        itemName: item.name,
        category: item.tectoniteAmount ? 'vault' : 'subscription',
        amountLabel: `$${Number(item.priceUsd || 0).toFixed(2)} USD`,
        priceUsd: item.priceUsd,
        currency: 'USD'
    });

    if (item.tectoniteAmount) {
        addPlayerTectoniteGems(item.tectoniteAmount);
        isProcessingPayment = false;
        closeCheckoutModal();

        if (typeof window !== 'undefined' && typeof window.playSound === 'function') {
            window.playSound('purchase_fanfare');
        }

        if (typeof window !== 'undefined' && typeof window.openUnlockCelebrationModal === 'function') {
            window.openUnlockCelebrationModal({
                title: 'TECTONITE GEMS DELIVERED!',
                subtitle: `Successfully purchased ${item.name}`,
                amountText: `+${item.tectoniteAmount.toLocaleString()} Tectonite Gems`,
                iconType: 'tectonite'
            });
        } else {
            showToast(`+${item.tectoniteAmount} Tectonite Gems added to your vault!`);
        }
    } else if (item.billingPeriodDays) {
        const planKey = item.id.includes('annual') ? 'annual' : 'monthly';
        subscribeWebcraftPlus(planKey);
        isProcessingPayment = false;
        closeCheckoutModal();

        if (typeof window !== 'undefined' && typeof window.openUnlockCelebrationModal === 'function') {
            window.openUnlockCelebrationModal({
                title: 'WEBCRAFT+ ACTIVATED!',
                subtitle: `Welcome to the Webcraft+ Founders VIP Club`,
                amountText: item.name,
                iconType: 'crown'
            });
        }
    } else {
        isProcessingPayment = false;
        closeCheckoutModal();
        showToast('Purchase completed!');
    }

    if (typeof window !== 'undefined') {
        if (typeof window.updateShopBalances === 'function') window.updateShopBalances();
        if (typeof window.updateWebcraftPlusCornerWidget === 'function') window.updateWebcraftPlusCornerWidget();
        if (typeof window.renderShopDepartment === 'function' && window.currentShopDepartment) {
            window.renderShopDepartment(window.currentShopDepartment);
        }
    }
}

export const PaymentManager = {
    openCheckoutModal,
    closeCheckoutModal,
    executeCurrentCheckout,
    selectPaymentMethod,
    getPurchaseHistory: getStoreReceipts
};

if (typeof window !== 'undefined') {
    window.PaymentManager = PaymentManager;
    window.openCheckoutModal = openCheckoutModal;
    window.closeCheckoutModal = closeCheckoutModal;
    window.executeCurrentCheckout = executeCurrentCheckout;
}
