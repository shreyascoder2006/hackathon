
// ============================================
// RAZORPAY PAYMENT CONFIGURATION
// ============================================

const RAZORPAY_CONFIG = {
    key: 'rzp_test_S0ucp0A7K9LMwm',
    currency: 'INR',
    name: 'CircularLoop',
    description: 'Waste Material Purchase',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ctext y="50" font-size="50"%3E♻️%3C/text%3E%3C/svg%3E',
    theme: {
        color: '#059669'
    }
};

// Override acceptListingNow with Razorpay integration
window.acceptListingNow = function () {
    if (!selectedListing) return;

    if (typeof Razorpay === 'undefined') {
        showToast('Payment system not loaded. Please refresh the page.', 'error');
        return;
    }

    const listing = selectedListing;
    const user = getCurrentUser();

    const options = {
        ...RAZORPAY_CONFIG,
        amount: listing.price * 100,
        order_id: `order_${listing.id}_${Date.now()}`,
        description: `${listing.material} - ${listing.quantity} kg`,
        prefill: {
            name: user.name || 'Buyer',
            email: user.email || '',
            contact: user.phone || ''
        },
        notes: {
            listing_id: listing.id,
            material: listing.material,
            quantity: listing.quantity,
            seller_id: listing.generatorId
        },
        handler: function (response) {
            handlePaymentSuccess(response, listing);
        },
        modal: {
            ondismiss: function () {
                handlePaymentDismiss();
            }
        }
    };

    const rzp = new Razorpay(options);

    rzp.on('payment.failed', function (response) {
        handlePaymentFailure(response);
    });

    rzp.open();
};

function handlePaymentSuccess(response, listing) {
    console.log('Payment Success:', response);

    const updatedListing = acceptListing(listing.id);

    if (updatedListing) {
        markAsPaid(listing.id, {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
            amount: listing.price,
            timestamp: new Date().toISOString()
        });

        showToast(`✅ Payment successful! You've purchased ${listing.material} (${listing.quantity} kg)`, 'success');

        closeModal('listingDetailModal');
        renderBuyerSummaryCards();
        renderMarketplaceListings();
        renderActivePurchases();
        renderBuyerNotifications();
    }
}

function handlePaymentFailure(response) {
    console.error('Payment Failed:', response);
    showToast(`❌ Payment failed: ${response.error.description}`, 'error');
}

function handlePaymentDismiss() {
    console.log('Payment dismissed by user');
    showToast('Payment cancelled', 'error');
}
