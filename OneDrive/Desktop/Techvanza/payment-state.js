
// ============================================
// PAYMENT FUNCTIONS
// ============================================

function markAsPaid(listingId, paymentDetails) {
    const listings = getAllListings();
    const listing = listings.find(l => l.id === listingId);

    if (listing) {
        listing.status = 'Paid';
        listing.paymentDetails = paymentDetails;
        listing.paidAt = new Date().toISOString();
        saveListings(listings);

        // Add notification for generator
        addNotification(listing.generatorId, {
            icon: '💰',
            title: 'Payment Received',
            message: `Buyer has paid ₹${listing.price.toLocaleString()} for ${listing.material} listing (${listing.quantity} kg)`,
            timestamp: new Date().toISOString()
        });

        // Add notification for buyer
        const currentUser = getCurrentUser();
        if (currentUser) {
            addNotification(currentUser.id, {
                icon: '✅',
                title: 'Payment Successful',
                message: `Payment of ₹${listing.price.toLocaleString()} completed for ${listing.material} (${listing.quantity} kg)`,
                timestamp: new Date().toISOString()
            });
        }

        triggerStateSync();
        return listing;
    }
    return null;
}
