// ============================================
// BUYER DASHBOARD LOGIC
// ============================================

let currentFilters = {
  materials: [],
  qualities: []
};

let selectedListing = null; // Store currently viewed listing

// ============================================
// RAZORPAY CONFIGURATION
// ============================================

const RAZORPAY_CONFIG = {
  key: 'rzp_test_S0ucp0A7K9LMwm', // Test API Key
  // Note: Secret key is used server-side only, not exposed in client
};

let razorpayInstance = null;

// Initialize Razorpay
function initRazorpay() {
  if (typeof Razorpay === 'undefined') {
    console.error('Razorpay SDK not loaded');
    return false;
  }
  return true;
}

// Helper functions for "Intelligence" features
function calculateMockDistance(location) {
  // Generate a consistent pseudo-random distance based on string length
  const hash = location.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return (hash % 25) + 2; // Returns 2-27 km
}

function getSellerRating(generatorName) {
  const hash = generatorName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return ((hash % 15) / 10 + 3.5).toFixed(1); // Returns 3.5 - 5.0
}

function getMarketAveragePrice(material) {
  const prices = {
    'Plastic': 48,
    'Metal': 45,
    'Paper': 12,
    'Textile': 22,
    'E-waste': 85
  };
  return prices[material] || 30;
}

// ============================================
// INITIALIZATION
// ============================================

function initializeBuyerDashboard() {
  const user = getCurrentUser();
  const userEmail = localStorage.getItem('circularloop_user_email');

  if (!userEmail) {
    window.location.href = 'index.html';
    return;
  }
  if (!user || user.role !== 'buyer') {
    window.location.href = 'role-selection.html';
    return;
  }

  // Initialize sample pending payments for testing
  initializeSamplePendingPayments(user.id);

  // Initialize Razorpay
  if (!initRazorpay()) {
    console.warn('Razorpay SDK not available');
  }

  setupRoleSwitchDropdown();
  renderBuyerSummaryCards();
  renderFilters();
  renderMarketplaceListings();
  renderActivePurchases();
  renderPendingPayments();
  renderBuyerNotifications();

  setupStateSync(() => {
    renderBuyerSummaryCards();
    renderMarketplaceListings();
    renderActivePurchases();
    renderPendingPayments();
    renderBuyerNotifications();
  });
}

// ============================================
// SAMPLE DATA INITIALIZATION
// ============================================

function initializeSamplePendingPayments(buyerId) {
  const state = getSharedState();
  
  // Check if sample pending payments already exist
  const existingPendingPayments = state.listings.filter(l => 
    l.buyerId === buyerId && l.status === 'Completed' && l.id >= 9001 && l.id <= 9005
  );
  
  // Only add samples if they don't already exist (to avoid duplicates)
  if (existingPendingPayments.length >= 5) {
    console.log('Sample pending payments already exist');
    return;
  }

  // Sample sellers
  const sampleSellers = [
    { id: 1001, name: 'GreenTech Industries' },
    { id: 1002, name: 'EcoWaste Solutions' },
    { id: 1003, name: 'Sustainable Materials Co.' },
    { id: 1004, name: 'RecycleHub Pvt Ltd' },
    { id: 1005, name: 'CleanEarth Waste Management' }
  ];

  // Sample pending payments (Completed status, ready for payment)
  const samplePayments = [
    {
      id: 9001,
      material: 'Plastic',
      quantity: 250,
      quality: 'A',
      location: 'Mumbai, 400001',
      pickupDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
      price: 7500,
      generatorId: sampleSellers[0].id,
      generatorName: sampleSellers[0].name,
      buyerId: buyerId,
      buyerName: getCurrentUser().name || 'Buyer',
      status: 'Completed',
      completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      acceptedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 9002,
      material: 'Metal',
      quantity: 180,
      quality: 'B',
      location: 'Delhi, 110001',
      pickupDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 day ago
      price: 8100,
      generatorId: sampleSellers[1].id,
      generatorName: sampleSellers[1].name,
      buyerId: buyerId,
      buyerName: getCurrentUser().name || 'Buyer',
      status: 'Completed',
      completedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      acceptedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 9003,
      material: 'E-waste',
      quantity: 120,
      quality: 'A',
      location: 'Bangalore, 560001',
      pickupDate: new Date().toISOString().split('T')[0], // Today
      price: 7200,
      generatorId: sampleSellers[2].id,
      generatorName: sampleSellers[2].name,
      buyerId: buyerId,
      buyerName: getCurrentUser().name || 'Buyer',
      status: 'Completed',
      completedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      acceptedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 9004,
      material: 'Paper',
      quantity: 500,
      quality: 'B',
      location: 'Pune, 411001',
      pickupDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 days ago
      price: 4000,
      generatorId: sampleSellers[3].id,
      generatorName: sampleSellers[3].name,
      buyerId: buyerId,
      buyerName: getCurrentUser().name || 'Buyer',
      status: 'Completed',
      completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      acceptedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 9005,
      material: 'Textile',
      quantity: 300,
      quality: 'C',
      location: 'Chennai, 600001',
      pickupDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 day ago
      price: 3600,
      generatorId: sampleSellers[4].id,
      generatorName: sampleSellers[4].name,
      buyerId: buyerId,
      buyerName: getCurrentUser().name || 'Buyer',
      status: 'Completed',
      completedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      acceptedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  // Add sample payments to listings
  samplePayments.forEach(payment => {
    // Check if listing already exists
    const exists = state.listings.find(l => l.id === payment.id);
    if (!exists) {
      state.listings.push(payment);
    }
  });

  // Ensure sample sellers exist in users
  sampleSellers.forEach(seller => {
    const sellerExists = state.users.find(u => u.id === seller.id);
    if (!sellerExists) {
      state.users.push({
        id: seller.id,
        email: `${seller.name.toLowerCase().replace(/\s+/g, '')}@example.com`,
        role: 'generator',
        name: seller.name
      });
    }
  });

  updateSharedState(state);
  console.log('✅ Sample pending payments initialized for testing Razorpay');
}

function setupRoleSwitchDropdown() {
  const trigger = document.getElementById('roleSwitchTrigger');
  const menu = document.getElementById('roleSwitchMenu');
  const dropdown = document.querySelector('.role-switch-dropdown');
  if (!trigger || !menu) return;

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !menu.hidden;
    menu.hidden = isOpen;
    dropdown.classList.toggle('open', !isOpen);
  });

  document.addEventListener('click', () => {
    menu.hidden = true;
    dropdown.classList.remove('open');
  });
  menu.addEventListener('click', (e) => e.stopPropagation());
}

function switchToGenerator(event) {
  const user = getCurrentUser();
  if (user && user.email) {
    syncUser(user.email, 'generator', 'Retail Waste Generator');
  }
  window.location.href = 'dashboard.html';
}

// ============================================
// SUMMARY CARDS
// ============================================

function renderBuyerSummaryCards() {
  const container = document.getElementById('buyerSummaryCards');
  if (!container) return;

  const user = getCurrentUser();
  const listings = getAllListings();

  // Available listings (Posted or Open status)
  const availableListings = listings.filter(l =>
    l.status === 'Posted' || l.status === 'Open'
  ).length;

  // Active purchases (buyer's accepted listings)
  const activePurchases = listings.filter(l =>
    l.buyerId === user.id && l.status !== 'Paid'
  ).length;

  // Calculate savings vs virgin materials
  const purchasedListings = listings.filter(l => l.buyerId === user.id);
  const totalSavings = purchasedListings.reduce((sum, l) => {
    return sum + calculateSavings(l.material, l.quantity);
  }, 0);

  // Calculate CO2 impact
  const totalWaste = calculateTotalWaste(user.id, 'buyer');
  const co2Impact = calculateCO2Saved(totalWaste);

  container.innerHTML = `
    <div class="summary-card fade-in">
      <div class="summary-card-icon blue">🛒</div>
      <div class="summary-card-value">${availableListings}</div>
      <div class="summary-card-label">Available Listings</div>
    </div>
    
    <div class="summary-card fade-in" style="animation-delay: 0.1s">
      <div class="summary-card-icon green">📦</div>
      <div class="summary-card-value">${activePurchases}</div>
      <div class="summary-card-label">Active Purchases</div>
    </div>
    
    <div class="summary-card fade-in" style="animation-delay: 0.2s">
      <div class="summary-card-icon green">💰</div>
      <div class="summary-card-value">₹${totalSavings.toLocaleString()}</div>
      <div class="summary-card-label">Saved vs Virgin Materials</div>
    </div>
    
    <div class="summary-card fade-in" style="animation-delay: 0.3s">
      <div class="summary-card-icon blue">🌍</div>
      <div class="summary-card-value">${Math.round(co2Impact)}</div>
      <div class="summary-card-label">CO₂ Emissions Reduced (kg)</div>
    </div>
  `;
}

// ============================================
// FILTERS
// ============================================

function renderFilters() {
  // Material filters
  const materialFiltersContainer = document.getElementById('materialFilters');
  if (materialFiltersContainer) {
    const materials = ['Plastic', 'Metal', 'Paper', 'Textile', 'E-waste'];
    materialFiltersContainer.innerHTML = materials.map(material => `
      <div class="filter-checkbox">
        <input 
          type="checkbox" 
          id="filter-${material}" 
          value="${material}"
          onchange="toggleMaterialFilter('${material}')"
        >
        <label for="filter-${material}">${MATERIAL_ICONS[material]} ${material}</label>
      </div>
    `).join('');
  }

  // Quality filters
  const qualityFiltersContainer = document.getElementById('qualityFilters');
  if (qualityFiltersContainer) {
    const qualities = ['A', 'B', 'C'];
    qualityFiltersContainer.innerHTML = qualities.map(quality => `
      <div class="filter-checkbox">
        <input 
          type="checkbox" 
          id="filter-quality-${quality}" 
          value="${quality}"
          onchange="toggleQualityFilter('${quality}')"
        >
        <label for="filter-quality-${quality}">Grade ${quality}</label>
      </div>
    `).join('');
  }
}

function toggleMaterialFilter(material) {
  const index = currentFilters.materials.indexOf(material);
  if (index > -1) {
    currentFilters.materials.splice(index, 1);
  } else {
    currentFilters.materials.push(material);
  }
  renderMarketplaceListings();
}

function toggleQualityFilter(quality) {
  const index = currentFilters.qualities.indexOf(quality);
  if (index > -1) {
    currentFilters.qualities.splice(index, 1);
  } else {
    currentFilters.qualities.push(quality);
  }
  renderMarketplaceListings();
}

function clearFilters() {
  currentFilters = {
    materials: [],
    qualities: []
  };

  // Uncheck all checkboxes
  document.querySelectorAll('.filter-checkbox input[type="checkbox"]').forEach(cb => {
    cb.checked = false;
  });

  renderMarketplaceListings();
}

// ============================================
// MARKETPLACE LISTINGS
// ============================================

function renderMarketplaceListings() {
  const container = document.getElementById('marketplaceListings');
  const countBadge = document.getElementById('listingsCount');
  if (!container) return;

  let listings = getAllListings().filter(l =>
    l.status === 'Posted' || l.status === 'Open'
  );

  // Apply filters
  if (currentFilters.materials.length > 0) {
    listings = listings.filter(l => currentFilters.materials.includes(l.material));
  }

  if (currentFilters.qualities.length > 0) {
    listings = listings.filter(l => currentFilters.qualities.includes(l.quality));
  }

  if (countBadge) {
    countBadge.textContent = `${listings.length} Available`;
  }

  if (listings.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">🔍</div>
        <p class="empty-state-text">No listings found matching your filters</p>
        <button class="btn btn-outline" onclick="clearFilters()">Clear Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = listings.map(listing => {
    // Generate intelligent metrics
    const distance = calculateMockDistance(listing.location);
    const sellerRating = getSellerRating(listing.generatorName || 'Waste Generator');
    const isDealsGood = listing.price < (getMarketAveragePrice(listing.material) * listing.quantity);

    return `
    <div class="marketplace-card fade-in" onclick="viewListingDetail(${listing.id})">
      <div class="marketplace-card-header">
        <div class="marketplace-card-material">
          <span class="marketplace-card-icon">${MATERIAL_ICONS[listing.material]}</span>
          <div>
            <div class="marketplace-card-title">${listing.material}</div>
            <span class="quality-indicator quality-${listing.quality.toLowerCase()}">
              Grade ${listing.quality}
            </span>
          </div>
        </div>
        ${distance < 5 ? '<span class="badge badge-success">Nearby</span>' : '<span class="badge badge-info">Verified</span>'}
      </div>
      
      <div class="marketplace-card-meta">
        <div><strong>📦 Quantity:</strong> ${listing.quantity} kg</div>
        <div style="display:flex; justify-content:space-between;">
           <span><strong>📍 Location:</strong> ${listing.location}</span>
           <span class="distance-badge">${distance} km away</span>
        </div>
        <div>
            <strong>🏭 Seller:</strong> ${listing.generatorName || 'Waste Generator'}
            <span class="verified-badge" title="Verified Generator">✓ Verified Generator</span>
            <span class="verified-badge">★ ${sellerRating}</span>
        </div>
        <div><strong>📅 Pickup:</strong> ${new Date(listing.pickupDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
      </div>
      
      <div class="marketplace-card-price">
        ₹${listing.price.toLocaleString()}
        ${isDealsGood ? '<span style="font-size:0.7rem; color:var(--color-success); display:block;">↓ Below Market Price</span>' : ''}
      </div>
      
      <div class="marketplace-card-footer">
        <button class="btn btn-primary btn-sm btn-full" onclick="event.stopPropagation(); viewListingDetail(${listing.id})">
          View Details
        </button>
      </div>
    </div>
  `}).join('');
}

// ============================================
// LISTING DETAIL MODAL
// ============================================

// ============================================
// UI FEEDBACK (TOASTS)
// ============================================

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.innerHTML = `
    <span>${type === 'error' ? '❌' : '✅'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// ============================================
// MODAL MANAGEMENT
// ============================================

function openModal(modalId) {
  // Close any already open modals first
  const openModals = document.querySelectorAll('.modal-overlay.active, .modal.active');
  openModals.forEach(m => m.classList.remove('active'));

  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.add('active');
  document.body.classList.add('modal-open');
}

function closeModal(modalId = 'listingDetailModal') {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.remove('active');
  document.body.classList.remove('modal-open');
  selectedListing = null;
}

// ============================================
// MARKETPLACE INTERACTIONS
// ============================================

function viewListingDetail(listingId) {
  const listing = getListingById(listingId);
  if (!listing) return;

  selectedListing = listing;

  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalFooter = document.getElementById('modalFooter');

  modalTitle.textContent = `${listing.material} - ${listing.quantity} kg`;

  // Calculate metrics for detail view
  const marketPrice = getMarketAveragePrice(listing.material) * listing.quantity;
  const sellerRating = getSellerRating(listing.generatorName || 'Waste Generator');
  const distance = calculateMockDistance(listing.location);

  modalBody.innerHTML = `
    <div class="detail-section">
      <h3 class="detail-section-title">Listing Details</h3>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="detail-label">Material Type</span>
          <span class="detail-value">${MATERIAL_ICONS[listing.material]} ${listing.material}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Quality Grade</span>
          <span class="detail-value">
            <span class="quality-indicator quality-${listing.quality.toLowerCase()}">
              Grade ${listing.quality}
            </span>
          </span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Quantity</span>
          <span class="detail-value">${listing.quantity} kg</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Location</span>
          <span class="detail-value">${listing.location} <span class="distance-badge">${distance} km</span></span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Pickup Window</span>
          <span class="detail-value">${new Date(listing.pickupDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}${listing.pickupTime ? ' • ' + listing.pickupTime : ''}</span>
        </div>
      </div>
    </div>
    
    <div class="detail-section">
      <h3 class="detail-section-title">Seller Profile Summary</h3>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="detail-label">Seller Name</span>
          <span class="detail-value">
            ${listing.generatorName || 'Waste Generator'} 
            <span class="verified-badge">Verified Generator</span>
          </span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Rating</span>
          <span class="detail-value">
            <span class="rating-stars">★★★★☆</span> 
            <strong>${sellerRating} / 5.0</strong>
          </span>
        </div>
         <div class="detail-item">
          <span class="detail-label">Completed Transactions</span>
          <span class="detail-value">124 Orders</span>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h3 class="detail-section-title">Price Intelligence</h3>
      <div style="background: var(--color-bg-tertiary); padding: 1rem; border-radius: var(--radius-md);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <span style="color: var(--color-text-secondary);">Listed Price:</span>
          <strong style="font-size: 1.25rem; color: var(--color-primary);">₹${listing.price.toLocaleString()}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <span style="color: var(--color-text-secondary);">Market Average (mock):</span>
          <strong>₹${marketPrice.toLocaleString()}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: 0.5rem; margin-top: 0.5rem;">
          <span>Savings vs Virgin Materials:</span>
          <strong style="color: var(--color-success);">₹${(marketPrice - listing.price).toLocaleString()}</strong>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h3 class="detail-section-title">Traceability Timeline</h3>
      <div class="traceability-timeline">
        <span class="traceability-step done">Generated</span>
        <span class="traceability-connector done"></span>
        <span class="traceability-step done">Listed</span>
        <span class="traceability-connector ${listing.buyerId ? 'done' : ''}"></span>
        <span class="traceability-step ${listing.buyerId ? 'done' : ''}">Matched</span>
        <span class="traceability-connector ${listing.status === 'Pickup Scheduled' || listing.status === 'Completed' || listing.status === 'Paid' ? 'done' : ''}"></span>
        <span class="traceability-step ${['Pickup Scheduled', 'Picked Up', 'Completed', 'Paid'].includes(listing.status) ? 'done' : ''}">Pickup</span>
        <span class="traceability-connector ${listing.status === 'Paid' ? 'done' : ''}"></span>
        <span class="traceability-step ${listing.status === 'Paid' ? 'done' : ''}">Recycled</span>
      </div>
    </div>
  `;

  modalFooter.innerHTML = `
    <button class="btn btn-outline" onclick="closeModal('listingDetailModal')">Cancel</button>
    <button class="btn btn-secondary" onclick="showCounterOfferForm()">Make Counter Offer</button>
    <button class="btn btn-primary" onclick="acceptListingNow()">Accept Price & Buy</button>
  `;

  openModal('listingDetailModal');
}

function acceptListingNow() {
  if (!selectedListing) return;

  // Accept the listing first (status becomes 'Buyer Found')
  const listing = acceptListing(selectedListing.id);

  if (listing) {
    showToast(`Purchase confirmed! You've accepted the ${listing.material} listing`);
    closeModal('listingDetailModal');
    renderBuyerSummaryCards();
    renderMarketplaceListings();
    renderActivePurchases();
    renderPendingPayments();
  }
}

function showCounterOfferForm() {
  if (!selectedListing) return;

  const modalBody = document.getElementById('modalBody');
  const modalFooter = document.getElementById('modalFooter');

  modalBody.innerHTML = `
    <div class="detail-section">
      <h3 class="detail-section-title">Make Counter Offer</h3>
      <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem;">
        Current asking price: <strong style="color: var(--color-primary);">₹${selectedListing.price.toLocaleString()}</strong>
      </p>
      
      <div class="form-group">
        <label class="form-label" for="counterPrice">Your Offer (₹)</label>
        <input 
          type="number" 
          id="counterPrice" 
          class="form-input" 
          placeholder="Enter your offer"
          min="0"
          step="1"
        >
        <span class="form-helper">Enter a competitive price for this listing</span>
      </div>
      
      <div class="form-group">
        <label class="form-label" for="counterMessage">Message (Optional)</label>
        <textarea 
          id="counterMessage" 
          class="form-textarea" 
          placeholder="Add a message to the seller"
          rows="3"
        ></textarea>
      </div>
    </div>
  `;

  modalFooter.innerHTML = `
    <button class="btn btn-outline" onclick="viewListingDetail(${selectedListing.id})">Back</button>
    <button class="btn btn-primary" onclick="submitCounterOffer()">Submit Counter Offer</button>
  `;
}

function submitCounterOffer() {
  if (!selectedListing) return;

  const priceInput = document.getElementById('counterPrice');
  const messageInput = document.getElementById('counterMessage');

  const newPrice = parseFloat(priceInput.value);
  const message = messageInput.value;

  if (!newPrice || newPrice <= 0) {
    showToast('Please enter a valid price', 'error');
    return;
  }

  const counterOffer = createCounterOffer(selectedListing.id, newPrice, message);

  if (counterOffer) {
    showToast(`Counter offer of ₹${newPrice.toLocaleString()} submitted!`);
    closeModal();
    renderMarketplaceListings();
  }
}

// ============================================
// ACTIVE PURCHASES
// ============================================

function renderActivePurchases() {
  const container = document.getElementById('activePurchases');
  const countBadge = document.getElementById('activePurchasesCount');
  if (!container) return;

  const user = getCurrentUser();
  const purchases = getAllListings().filter(l =>
    l.buyerId === user.id && l.status !== 'Paid'
  );

  if (countBadge) {
    countBadge.textContent = `${purchases.length} Active`;
  }

  if (purchases.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📦</div>
        <p class="empty-state-text">No active purchases yet. Browse the marketplace to find materials!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = purchases.map(listing => `
    <div class="listing-item fade-in">
      <div class="listing-header">
        <div>
          <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
            <span style="font-size: 2rem;">${MATERIAL_ICONS[listing.material]}</span>
            <div>
              <h3 class="listing-title">${listing.material}</h3>
              <span class="quality-indicator quality-${listing.quality.toLowerCase()}">
                Grade ${listing.quality}
              </span>
            </div>
          </div>
          <div class="listing-meta">
            <span class="listing-meta-item">
              <strong>📦 ${listing.quantity} kg</strong>
            </span>
            <span class="listing-meta-item">
              📍 ${listing.location}
            </span>
            <span class="listing-meta-item">
              🏭 ${listing.generatorName}
            </span>
          </div>
        </div>
        <span class="badge ${STATUS_BADGES[listing.status] || 'badge-info'}">${listing.status}</span>
      </div>
      
      <div class="progress-stepper">
        <div class="step-item ${['Buyer Found', 'Pickup Scheduled', 'Completed', 'Paid'].includes(listing.status) ? 'active' : ''}">
          <div class="step-circle">1</div>
          <div class="step-label">Accepted</div>
        </div>
        <div class="step-item ${['Pickup Scheduled', 'Completed', 'Paid'].includes(listing.status) ? 'active' : ''}">
          <div class="step-circle">2</div>
          <div class="step-label">Pickup Scheduled</div>
        </div>
        <div class="step-item ${['Completed', 'Paid'].includes(listing.status) ? 'active' : ''}">
          <div class="step-circle">3</div>
          <div class="step-label">Completed</div>
        </div>
      </div>

      <div class="listing-footer" style="margin-top: 1.5rem;">
        <div class="price-tag">₹${listing.price.toLocaleString()}</div>
        <div style="display: flex; gap: 0.5rem;">
          ${listing.status === 'Buyer Found' ? `
            <button class="btn btn-primary btn-sm" onclick="schedulePickupForListing(${listing.id})">
              📅 Schedule Pickup
            </button>
          ` : ''}
          ${listing.status === 'Pickup Scheduled' ? `
            <button class="btn btn-success btn-sm" onclick="markListingComplete(${listing.id})">
              ✅ Mark Complete
            </button>
          ` : ''}
          ${listing.status === 'Completed' ? `
            <button class="btn btn-primary btn-sm" onclick="initiatePayment(${listing.id})">
              💳 Pay Now
            </button>
          ` : ''}
          ${listing.status === 'Paid' ? `
            <span class="badge badge-success">Paid</span>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

function schedulePickupForListing(listingId) {
  const pickupDate = prompt('Enter pickup date (YYYY-MM-DD):');
  const pickupTime = prompt('Enter pickup time (HH:MM):');

  if (pickupDate && pickupTime) {
    schedulePickup(listingId, pickupDate, pickupTime);
    showToast('Pickup scheduled successfully!');
    renderActivePurchases();
  }
}

function markListingComplete(listingId) {
  if (confirm('Mark this transaction as complete?')) {
    markAsCompleted(listingId);
    showToast('Transaction marked as complete!');
    renderActivePurchases();
    renderPendingPayments();
  }
}

// ============================================
// RAZORPAY PAYMENT FUNCTIONS
// ============================================

function initiatePayment(listingId) {
  const listing = getListingById(listingId);
  if (!listing) {
    showToast('Listing not found', 'error');
    return;
  }

  if (listing.status !== 'Completed') {
    showToast('This listing is not ready for payment', 'error');
    return;
  }

  if (!initRazorpay()) {
    showToast('Payment gateway not available. Please refresh the page.', 'error');
    return;
  }

  const user = getCurrentUser();
  const amount = listing.price * 100; // Convert to paise

  const options = {
    key: RAZORPAY_CONFIG.key,
    amount: amount,
    currency: 'INR',
    name: 'CircularLoop',
    description: `Payment for ${listing.material} (${listing.quantity} kg)`,
    image: 'https://via.placeholder.com/100x100/059669/FFFFFF?text=♻️',
    order_id: null, // Will be generated server-side in production
    handler: function(response) {
      handlePaymentSuccess(response, listingId);
    },
    prefill: {
      name: user.name || 'Buyer',
      email: user.email || '',
      contact: user.phone || ''
    },
    notes: {
      listingId: listingId.toString(),
      material: listing.material,
      quantity: listing.quantity.toString(),
      seller: listing.generatorName
    },
    theme: {
      color: '#059669'
    },
    modal: {
      ondismiss: function() {
        showToast('Payment cancelled', 'error');
      }
    }
  };

  try {
    const razorpay = new Razorpay(options);
    
    // Handle payment failure event
    razorpay.on('payment.failed', function(response) {
      handlePaymentFailure(response.error);
    });
    
    razorpay.open();
    razorpayInstance = razorpay;
  } catch (error) {
    console.error('Razorpay initialization error:', error);
    showToast('Failed to initialize payment gateway. Please refresh the page and try again.', 'error');
  }
}

function handlePaymentSuccess(response, listingId) {
  // In production, verify payment signature server-side using secret key
  // For now, we'll mark as paid directly
  
  console.log('Payment Response:', response);
  console.log('Payment ID:', response.razorpay_payment_id);
  console.log('Order ID:', response.razorpay_order_id);
  console.log('Signature:', response.razorpay_signature);
  
  // Verify payment (in production, call your backend API to verify signature)
  // For demo purposes, we'll proceed with marking as paid
  const listing = markAsPaid(listingId);
  
  if (listing) {
    // Store payment details in listing
    const state = getSharedState();
    const listingIndex = state.listings.findIndex(l => l.id === listingId);
    if (listingIndex !== -1) {
      state.listings[listingIndex].paymentDetails = {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
        paidAt: new Date().toISOString()
      };
      updateSharedState(state);
    }
    
    showToast(`Payment of ₹${listing.price.toLocaleString()} successful!`, 'success');
    
    // Refresh UI
    renderBuyerSummaryCards();
    renderActivePurchases();
    renderPendingPayments();
    renderBuyerNotifications();
    
    // Create success notification
    const user = getCurrentUser();
    createNotification(user.id, 'payment_success', {
      title: 'Payment Successful',
      message: `Payment of ₹${listing.price.toLocaleString()} completed for ${listing.material}`,
      icon: '💰',
      listingId: listingId
    });
    
    // Notify seller
    createNotification(listing.generatorId, 'payment_received', {
      title: 'Payment Received',
      message: `Payment of ₹${listing.price.toLocaleString()} received for ${listing.material}`,
      icon: '💰',
      listingId: listingId
    });
  } else {
    showToast('Payment recorded but failed to update listing', 'error');
  }
}

function handlePaymentFailure(error) {
  console.error('Payment failed:', error);
  let errorMessage = 'Payment failed. Please try again.';
  
  if (error && error.error) {
    errorMessage = `Payment failed: ${error.error.description || error.error.reason || 'Unknown error'}`;
  }
  
  showToast(errorMessage, 'error');
}

// ============================================
// PENDING PAYMENTS SECTION
// ============================================

function renderPendingPayments() {
  const container = document.getElementById('pendingPayments');
  const countBadge = document.getElementById('pendingPaymentsCount');
  if (!container) return;

  const user = getCurrentUser();
  const pendingListings = getAllListings().filter(l =>
    l.buyerId === user.id && l.status === 'Completed'
  );

  if (countBadge) {
    countBadge.textContent = `${pendingListings.length} Pending`;
  }

  if (pendingListings.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">💳</div>
        <p class="empty-state-text">No pending payments</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="payment-grid">
      ${pendingListings.map(listing => `
        <div class="payment-card fade-in">
          <div class="payment-card-header">
            <div class="payment-material">
              <span class="payment-icon">${MATERIAL_ICONS[listing.material]}</span>
              <div>
                <h4 class="payment-title">${listing.material}</h4>
                <span class="payment-subtitle">${listing.quantity} kg • Grade ${listing.quality}</span>
              </div>
            </div>
            <div class="payment-amount">₹${listing.price.toLocaleString()}</div>
          </div>
          <div class="payment-card-body">
            <div class="payment-info">
              <div class="payment-info-item">
                <span class="payment-label">Seller:</span>
                <span class="payment-value">${listing.generatorName}</span>
              </div>
              <div class="payment-info-item">
                <span class="payment-label">Pickup Date:</span>
                <span class="payment-value">${new Date(listing.pickupDate).toLocaleDateString('en-IN')}</span>
              </div>
              ${listing.completedAt ? `
                <div class="payment-info-item">
                  <span class="payment-label">Completed:</span>
                  <span class="payment-value">${new Date(listing.completedAt).toLocaleDateString('en-IN')}</span>
                </div>
              ` : ''}
            </div>
          </div>
          <div class="payment-card-footer">
            <button class="btn btn-primary btn-full" onclick="initiatePayment(${listing.id})">
              💳 Pay ₹${listing.price.toLocaleString()}
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ============================================
// NOTIFICATIONS
// ============================================

function renderBuyerNotifications() {
  const container = document.getElementById('buyerNotifications');
  if (!container) return;

  const user = getCurrentUser();
  const notifications = getUserNotifications(user.id).reverse().slice(0, 5); // Show latest 5

  if (notifications.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔔</div>
        <p class="empty-state-text">No notifications yet</p>
      </div>
    `;
    return;
  }

  container.innerHTML = notifications.map(notif => `
    <div class="notification fade-in">
      <div class="notification-icon">${notif.icon}</div>
      <div class="notification-content">
        <div class="notification-title">${notif.title}</div>
        <p style="font-size: 0.875rem; color: var(--color-text-secondary); margin: 0;">
          ${notif.message}
        </p>
        <div class="notification-time">${new Date(notif.timestamp).toLocaleString('en-IN')}</div>
      </div>
    </div>
  `).join('');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function logout() {
  localStorage.removeItem('circularloop_current_user');
  window.location.href = 'index.html';
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', initializeBuyerDashboard);

// Close modal when clicking outside
document.addEventListener('click', (e) => {
  const modal = document.getElementById('listingDetailModal');
  if (e.target === modal) {
    closeModal();
  }
});

