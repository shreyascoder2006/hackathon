// ============================================
// SHARED STATE MANAGEMENT FOR TWO-SIDED MARKETPLACE
// ============================================

// Material pricing per kg (in INR)
const MATERIAL_PRICES = {
    'Plastic': 25,
    'Metal': 45,
    'Paper': 8,
    'Textile': 15,
    'E-waste': 60
};

// Quality multipliers
const QUALITY_MULTIPLIERS = {
    'A': 1.2,
    'B': 1.0,
    'C': 0.8
};

// Material icons mapping
const MATERIAL_ICONS = {
    'Plastic': '🔄',
    'Metal': '⚙️',
    'Paper': '📄',
    'Textile': '👕',
    'E-waste': '💻'
};

// Status badge mapping with extended statuses
const STATUS_BADGES = {
    'Draft': 'badge-neutral',
    'Posted': 'badge-info',
    'Open': 'badge-info',
    'Buyer Interested': 'badge-warning',
    'Buyer Found': 'badge-warning',
    'Pickup Scheduled': 'badge-info',
    'Picked Up': 'badge-success',
    'Completed': 'badge-success',
    'Paid': 'badge-success'
};

// ============================================
// SHARED STATE FUNCTIONS
// ============================================

function getSharedState() {
    const stateStr = localStorage.getItem('circularloop_shared_state');
    if (!stateStr) {
        return initializeSharedState();
    }
    return JSON.parse(stateStr);
}

function updateSharedState(state) {
    state.lastUpdated = new Date().toISOString();
    localStorage.setItem('circularloop_shared_state', JSON.stringify(state));

    // Trigger storage event for cross-tab sync
    window.dispatchEvent(new Event('circularloop_state_updated'));
}

function initializeSharedState() {
    // If state already exists, don't overwrite it
    const existing = localStorage.getItem('circularloop_shared_state');
    if (existing) return JSON.parse(existing);

    const state = {
        users: [
            { id: 1, email: 'generator@company.com', role: 'generator', name: 'Waste Generator' },
            { id: 2, email: 'buyer@recycler.com', role: 'buyer', name: 'Green Buyer' }
        ],
        listings: [],
        transactions: [],
        notifications: [],
        counterOffers: [],
        lastUpdated: new Date().toISOString()
    };

    updateSharedState(state);
    return state;
}

function getCurrentUser() {
    const userStr = localStorage.getItem('circularloop_current_user');
    return userStr ? JSON.parse(userStr) : null;
}

/**
 * Ensures user persistence. If user with email exists, returns it. 
 * Otherwise creates a new one.
 */
function syncUser(email, role, name) {
    const state = getSharedState();
    let user = state.users.find(u => u.email === email);

    if (!user) {
        user = {
            id: Date.now(),
            email,
            role,
            name: name || (role === 'generator' ? 'Waste Generator' : 'Buyer'),
            createdAt: new Date().toISOString()
        };
        state.users.push(user);
        updateSharedState(state);
    } else {
        // Update role if it changed for the same email
        user.role = role;
        if (name) user.name = name;
        updateSharedState(state);
    }

    // Set as current user in session
    localStorage.setItem('circularloop_current_user', JSON.stringify(user));
    return user;
}

// ============================================
// LISTING FUNCTIONS
// ============================================

function getAllListings() {
    const state = getSharedState();
    return state.listings || [];
}

function getListingById(id) {
    const listings = getAllListings();
    return listings.find(l => l.id === id);
}

function createListing(listingData) {
    const state = getSharedState();
    const user = getCurrentUser();

    if (!user) throw new Error("No user logged in");

    const newListing = {
        id: Date.now(),
        ...listingData,
        generatorId: user.id,
        generatorName: user.name,
        status: 'Posted',
        createdAt: new Date().toISOString()
    };

    state.listings.push(newListing);
    updateSharedState(state);

    return newListing;
}

function updateListingStatus(listingId, newStatus, additionalData = {}) {
    const state = getSharedState();
    const listing = state.listings.find(l => l.id === listingId);

    if (listing) {
        listing.status = newStatus;
        Object.assign(listing, additionalData);
        listing.updatedAt = new Date().toISOString();
        updateSharedState(state);
    }

    return listing;
}

function acceptListing(listingId) {
    const user = getCurrentUser();

    if (user.role !== 'buyer') {
        console.error('Only buyers can accept listings');
        return null;
    }

    const listing = updateListingStatus(listingId, 'Buyer Found', {
        buyerId: user.id,
        buyerName: user.name,
        acceptedAt: new Date().toISOString()
    });

    // Create notification for generator
    if (listing) {
        createNotification(listing.generatorId, 'buyer_accepted', {
            title: 'Buyer accepted your listing',
            message: `${user.name} accepted your ${listing.material} listing (${listing.quantity} kg)`,
            icon: '✅',
            listingId: listingId
        });
    }

    return listing;
}

// ============================================
// NOTIFICATION FUNCTIONS
// ============================================

function createNotification(userId, type, data) {
    const state = getSharedState();

    const notification = {
        id: Date.now(),
        userId,
        type,
        title: data.title,
        message: data.message,
        icon: data.icon || '🔔',
        metadata: data,
        read: false,
        timestamp: new Date().toISOString()
    };

    state.notifications.push(notification);
    updateSharedState(state);

    return notification;
}

function getUserNotifications(userId) {
    const state = getSharedState();
    return state.notifications.filter(n => n.userId === userId);
}

function markNotificationAsRead(notificationId) {
    const state = getSharedState();
    const notification = state.notifications.find(n => n.id === notificationId);

    if (notification) {
        notification.read = true;
        updateSharedState(state);
    }
}

// ============================================
// COUNTER OFFER FUNCTIONS
// ============================================

function createCounterOffer(listingId, newPrice, message = '') {
    const state = getSharedState();
    const user = getCurrentUser();
    const listing = getListingById(listingId);

    if (!listing) return null;

    const counterOffer = {
        id: Date.now(),
        listingId,
        buyerId: user.id,
        buyerName: user.name,
        originalPrice: listing.price,
        counterPrice: newPrice,
        message,
        status: 'Pending',
        createdAt: new Date().toISOString()
    };

    state.counterOffers.push(counterOffer);

    // Update listing status
    updateListingStatus(listingId, 'Buyer Interested', {
        counterOfferId: counterOffer.id
    });

    // Notify generator
    createNotification(listing.generatorId, 'counter_offer', {
        title: 'Counter offer received',
        message: `${user.name} offered ₹${newPrice.toLocaleString()} for your ${listing.material} listing`,
        icon: '💬',
        listingId,
        counterOfferId: counterOffer.id
    });

    updateSharedState(state);
    return counterOffer;
}

function acceptCounterOffer(counterOfferId) {
    const state = getSharedState();
    const counterOffer = state.counterOffers.find(co => co.id === counterOfferId);

    if (!counterOffer) return null;

    counterOffer.status = 'Accepted';

    // Update listing with new price and buyer
    const listing = updateListingStatus(counterOffer.listingId, 'Buyer Found', {
        price: counterOffer.counterPrice,
        buyerId: counterOffer.buyerId,
        buyerName: counterOffer.buyerName,
        acceptedAt: new Date().toISOString()
    });

    // Notify buyer
    createNotification(counterOffer.buyerId, 'offer_accepted', {
        title: 'Counter offer accepted',
        message: `Your offer of ₹${counterOffer.counterPrice.toLocaleString()} was accepted`,
        icon: '✅',
        listingId: counterOffer.listingId
    });

    updateSharedState(state);
    return listing;
}

function rejectCounterOffer(counterOfferId) {
    const state = getSharedState();
    const counterOffer = state.counterOffers.find(co => co.id === counterOfferId);

    if (!counterOffer) return null;

    counterOffer.status = 'Rejected';

    // Update listing back to Posted
    updateListingStatus(counterOffer.listingId, 'Posted');

    // Notify buyer
    createNotification(counterOffer.buyerId, 'offer_rejected', {
        title: 'Counter offer declined',
        message: 'Your counter offer was not accepted',
        icon: '❌',
        listingId: counterOffer.listingId
    });

    updateSharedState(state);
    return counterOffer;
}

// ============================================
// TRANSACTION FUNCTIONS
// ============================================

function schedulePickup(listingId, pickupDate, pickupTime) {
    const listing = updateListingStatus(listingId, 'Pickup Scheduled', {
        pickupDate,
        pickupTime,
        scheduledAt: new Date().toISOString()
    });

    if (listing) {
        // Notify generator
        createNotification(listing.generatorId, 'pickup_scheduled', {
            title: 'Pickup scheduled',
            message: `Pickup scheduled for ${new Date(pickupDate).toLocaleDateString()} at ${pickupTime}`,
            icon: '📅',
            listingId
        });
    }

    return listing;
}

function markAsCompleted(listingId) {
    const listing = updateListingStatus(listingId, 'Completed', {
        completedAt: new Date().toISOString()
    });

    if (listing) {
        // Notify both parties
        createNotification(listing.generatorId, 'transaction_completed', {
            title: 'Transaction completed',
            message: `${listing.material} pickup completed by ${listing.buyerName}`,
            icon: '✅',
            listingId
        });

        createNotification(listing.buyerId, 'transaction_completed', {
            title: 'Transaction completed',
            message: `${listing.material} pickup marked as complete`,
            icon: '✅',
            listingId
        });
    }

    return listing;
}

function markAsPaid(listingId) {
    const state = getSharedState();
    const listing = updateListingStatus(listingId, 'Paid', {
        paidAt: new Date().toISOString()
    });

    if (listing) {
        // Move to transactions
        const transaction = {
            id: Date.now(),
            listingId: listing.id,
            date: new Date().toISOString().split('T')[0],
            material: listing.material,
            quantity: listing.quantity,
            buyer: listing.buyerName,
            seller: listing.generatorName,
            amount: listing.price,
            status: 'Paid'
        };

        state.transactions.push(transaction);
        updateSharedState(state);

        // Notify buyer
        createNotification(listing.buyerId, 'payment_completed', {
            title: 'Payment completed',
            message: `Payment of ₹${listing.price.toLocaleString()} confirmed`,
            icon: '💰',
            listingId
        });
    }

    return listing;
}

// ============================================
// CALCULATION FUNCTIONS
// ============================================

function calculatePrice(material, quantity, quality) {
    const basePrice = MATERIAL_PRICES[material] || 0;
    const multiplier = QUALITY_MULTIPLIERS[quality] || 1;
    return Math.round(basePrice * quantity * multiplier);
}

function calculateTotalWaste(userId = null, role = null) {
    const state = getSharedState();
    let listings = state.listings;
    let transactions = state.transactions;

    if (userId && role === 'generator') {
        listings = listings.filter(l => l.generatorId === userId);
        transactions = transactions.filter(t => t.seller === getCurrentUser().name);
    } else if (userId && role === 'buyer') {
        listings = listings.filter(l => l.buyerId === userId);
        // Transactions already filtered by buyer name in global history or we filter here
        transactions = transactions.filter(t => t.buyer === getCurrentUser().name);
    }

    // To avoid double counting, only sum listings that are NOT 'Paid' 
    // PLUS everyone in transactions (which are the 'Paid' ones)
    const activeQuantity = listings.filter(l => l.status !== 'Paid').reduce((sum, l) => sum + l.quantity, 0);
    const completedQuantity = transactions.reduce((sum, t) => sum + t.quantity, 0);

    return activeQuantity + completedQuantity;
}

function calculateTotalEarnings(userName) {
    const state = getSharedState();
    return state.transactions
        .filter(t => t.seller === userName)
        .reduce((sum, tx) => sum + tx.amount, 0);
}

function calculateCO2Saved(totalWaste) {
    // Average CO2 savings: 0.5 kg CO2 per kg of waste recycled
    return Math.round(totalWaste * 0.5);
}

function calculateSavings(material, quantity) {
    // Virgin material prices (30% higher than recycled)
    const virginPrice = MATERIAL_PRICES[material] * 1.3;
    const recycledPrice = MATERIAL_PRICES[material];
    return Math.round((virginPrice - recycledPrice) * quantity);
}

// ============================================
// SYNC & POLLING
// ============================================

function setupStateSync(callback) {
    // Listen for storage events (cross-tab)
    window.addEventListener('storage', (e) => {
        if (e.key === 'circularloop_shared_state') {
            callback();
        }
    });

    // Listen for custom events (same tab)
    window.addEventListener('circularloop_state_updated', () => {
        callback();
    });

    // Periodic polling (every 3 seconds)
    setInterval(() => {
        callback();
    }, 3000);
}
