// ============================================
// CIRCULAR ECONOMY MARKETPLACE - APP LOGIC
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

// Status badge mapping
const STATUS_BADGES = {
  'Open': 'badge-info',
  'Buyer Found': 'badge-warning',
  'Picked Up': 'badge-success',
  'Paid': 'badge-success'
};

// ============================================
// DATA STORAGE
// ============================================

// ============================================
// DATA LOADING & INITIALIZATION
// ============================================

// Initialize with dummy data if state is completely empty
function loadData() {
  const state = getSharedState();
  const user = getCurrentUser();

  if (!user || user.role !== 'generator') {
    window.location.href = 'role-selection.html';
    return;
  }

  // If the WHOLE platform has no listings, add dummy ones for the demo
  if (state.listings.length === 0) {
    initializeDummyData(state, user);
  }
}

function initializeDummyData(state, user) {
  // Sample listings for the generator
  const dummyListings = [
    {
      id: 1,
      material: 'Plastic',
      quantity: 150,
      quality: 'A',
      location: 'Mumbai, 400001',
      pickupDate: '2026-02-05',
      price: 4500,
      status: 'Open',
      generatorId: user.id,
      generatorName: user.name,
      createdAt: '2026-01-28'
    },
    {
      id: 2,
      material: 'Metal',
      quantity: 80,
      quality: 'B',
      location: 'Pune, 411001',
      pickupDate: '2026-02-08',
      price: 3600,
      status: 'Buyer Found',
      buyer: 'GreenRecycle Industries',
      generatorId: user.id,
      generatorName: user.name,
      createdAt: '2026-01-25'
    }
  ];

  state.listings.push(...dummyListings);

  // Add some sample transactions
  const dummyTransactions = [
    {
      id: 1,
      date: '2026-01-20',
      material: 'E-waste',
      quantity: 50,
      buyer: 'TechCycle Solutions',
      seller: user.name,
      amount: 3600,
      status: 'Paid'
    }
  ];

  state.transactions.push(...dummyTransactions);
  updateSharedState(state);
}

// ============================================
// CALCULATIONS (Always based on shared state)
// ============================================

function calculateTotalWaste() {
  const user = getCurrentUser();
  const state = getSharedState();

  const userListings = state.listings.filter(l => l.generatorId === user.id);
  const userTransactions = state.transactions.filter(t => t.seller === user.name);

  return userListings.reduce((sum, l) => sum + l.quantity, 0) +
    userTransactions.reduce((sum, t) => sum + t.quantity, 0);
}

function calculateTotalEarnings() {
  const user = getCurrentUser();
  const state = getSharedState();
  return state.transactions
    .filter(t => t.seller === user.name)
    .reduce((sum, tx) => sum + tx.amount, 0);
}

function calculateWasteDiverted() {
  return calculateTotalWaste();
}

function calculateCO2Saved() {
  return Math.round(calculateTotalWaste() * 0.5);
}

// ============================================
// UI RENDERING
// ============================================

function renderSummaryCards() {
  const summaryCardsContainer = document.getElementById('summaryCards');
  if (!summaryCardsContainer) return;

  const totalWaste = calculateTotalWaste();
  const totalEarnings = calculateTotalEarnings();
  const wasteDiverted = calculateWasteDiverted();
  const co2Saved = calculateCO2Saved();

  summaryCardsContainer.innerHTML = `
    <div class="premium-card fade-in">
      <div class="card-icon-box bg-light-emerald">📦</div>
      <div class="card-value">${totalWaste.toLocaleString()}</div>
      <div class="card-label">Waste Listed (kg)</div>
    </div>
    
    <div class="premium-card fade-in" style="animation-delay: 0.1s">
      <div class="card-icon-box bg-light-emerald">💰</div>
      <div class="card-value">₹${totalEarnings.toLocaleString()}</div>
      <div class="card-label">Earnings</div>
    </div>
    
    <div class="premium-card fade-in" style="animation-delay: 0.2s">
      <div class="card-icon-box bg-light-blue">🌍</div>
      <div class="card-value">${wasteDiverted.toLocaleString()}</div>
      <div class="card-label">Diverted (kg)</div>
    </div>
    
    <div class="premium-card fade-in" style="animation-delay: 0.3s">
      <div class="card-icon-box bg-light-amber">🌱</div>
      <div class="card-value">${co2Saved.toLocaleString()}</div>
      <div class="card-label">CO₂ Saved (kg)</div>
    </div>
  `;
}

function renderActiveListings() {
  const activeListingsContainer = document.getElementById('activeListings');
  const activeListingsCount = document.getElementById('activeListingsCount');

  if (!activeListingsContainer) return;

  const user = getCurrentUser();
  const allListings = getAllListings();
  const userListings = allListings.filter(l => l.generatorId === user.id);
  const activeListings = userListings.filter(l => l.status !== 'Paid');

  if (activeListingsCount) {
    activeListingsCount.textContent = `${activeListings.length} Active`;
  }

  if (activeListings.length === 0) {
    activeListingsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <p class="empty-state-text">No active listings yet. Create your first waste listing above!</p>
      </div>
    `;
    return;
  }

  activeListingsContainer.innerHTML = activeListings.map(listing => `
    <div class="listing-card fade-in">
      <div class="listing-icon">
        ${MATERIAL_ICONS[listing.material]}
      </div>
      <div class="listing-info">
        <h3>${listing.material} Listing</h3>
        <div class="listing-details">
          <span>📦 <strong>${listing.quantity} kg</strong></span>
          <span>📍 ${listing.location}</span>
          <span>📅 ${new Date(listing.pickupDate).toLocaleDateString()}</span>
        </div>
        <div style="margin-top: 8px;">
           <span class="badge ${STATUS_BADGES[listing.status] || 'badge-info'}">${listing.status}</span>
           ${listing.buyerName ? `<span style="margin-left: 10px; font-size: 0.8rem; color: var(--color-text-secondary);">Buyer: <strong>${listing.buyerName}</strong></span>` : ''}
        </div>
      </div>
      <div class="listing-status">
        <span class="listing-price">₹${listing.price.toLocaleString()}</span>
        ${listing.status === 'Completed' ? `
          <button class="btn btn-primary btn-sm mt-sm" onclick="confirmPayment(${listing.id})">Confirm Payment</button>
        ` : ''}
      </div>
    </div>
  `).join('');
}

function confirmPayment(listingId) {
  if (confirm('Confirm that you have received payment for this listing?')) {
    try {
      markAsPaid(listingId);
      showToast('Payment confirmed and transaction completed!');
      renderAll();
    } catch (error) {
      console.error('Error confirming payment:', error);
      showToast('Failed to confirm payment', 'error');
    }
  }
}

function renderTransactionHistory() {
  const transactionHistoryContainer = document.getElementById('transactionHistory');
  if (!transactionHistoryContainer) return;

  const user = getCurrentUser();
  const state = getSharedState();
  const userTransactions = state.transactions.filter(t => t.seller === user.name);

  if (userTransactions.length === 0) {
    transactionHistoryContainer.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">
          No transactions yet
        </td>
      </tr>
    `;
    return;
  }

  transactionHistoryContainer.innerHTML = userTransactions.map(tx => `
    <tr>
      <td>${new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
      <td>
        <span style="display: inline-flex; align-items: center; gap: 0.5rem;">
          ${MATERIAL_ICONS[tx.material]} ${tx.material}
        </span>
      </td>
      <td>${tx.quantity} kg</td>
      <td>${tx.buyer}</td>
      <td><strong>₹${tx.amount.toLocaleString()}</strong></td>
      <td><span class="badge ${STATUS_BADGES[tx.status] || 'badge-success'}">${tx.status}</span></td>
    </tr>
  `).join('');
}

function renderNotifications() {
  const notificationsContainer = document.getElementById('notifications');
  if (!notificationsContainer) return;

  const user = getCurrentUser();
  const userNotifications = getUserNotifications(user.id).reverse().slice(0, 5);

  if (userNotifications.length === 0) {
    notificationsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔔</div>
        <p class="empty-state-text">No notifications yet</p>
      </div>
    `;
    return;
  }

  notificationsContainer.innerHTML = userNotifications.map(notif => `
    <div class="notification fade-in">
      <div class="notification-icon">${notif.icon}</div>
      <div class="notification-content">
        <div class="notification-title">${notif.title}</div>
        <p style="font-size: 0.875rem; color: var(--color-text-secondary); margin: 0;">
          ${notif.message}
        </p>
        <div class="notification-time">${new Date(notif.timestamp).toLocaleTimeString()}</div>
      </div>
    </div>
  `).join('');
}

function renderAll() {
  renderSummaryCards();
  renderActiveListings();
  renderTransactionHistory();
  renderNotifications();
}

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
// MODAL MANAGEMENT (UI STATE)
// ============================================

function openModal(modalId) {
  // Close any already open modals first
  const openModals = document.querySelectorAll('.modal.active');
  openModals.forEach(m => m.classList.remove('active'));

  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.add('active');
  document.body.classList.add('modal-open');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.remove('active');
  document.body.classList.remove('modal-open');
}

// ============================================
// FORM HANDLING
// ============================================

function setupFormHandlers() {
  const wasteListingForm = document.getElementById('wasteListingForm');
  if (!wasteListingForm) return;

  const materialTypeSelect = document.getElementById('materialType');
  const quantityInput = document.getElementById('quantity');
  const qualitySelect = document.getElementById('quality');
  const priceInput = document.getElementById('price');
  const pickupDateInput = document.getElementById('pickupDate');
  const locationInput = document.getElementById('location');

  // Auto-calculate price when material, quantity, or quality changes
  function updatePrice() {
    const material = materialTypeSelect.value;
    const quantity = parseFloat(quantityInput.value) || 0;
    const quality = qualitySelect.value;

    if (material && quantity > 0 && quality) {
      const calculatedPrice = calculatePrice(material, quantity, quality);
      priceInput.value = calculatedPrice;
    }
  }

  materialTypeSelect.addEventListener('change', updatePrice);
  quantityInput.addEventListener('input', updatePrice);
  qualitySelect.addEventListener('change', updatePrice);

  // Set minimum pickup date to tomorrow
  if (pickupDateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    pickupDateInput.min = tomorrow.toISOString().split('T')[0];
  }

  // Form submission
  wasteListingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = getCurrentUser();

    // Validation
    const material = materialTypeSelect.value;
    const quantity = parseFloat(quantityInput.value);
    const quality = qualitySelect.value;
    const location = locationInput.value;
    const pickupDate = pickupDateInput.value;
    const price = parseFloat(priceInput.value);

    if (!material || !quantity || !quality || !location || !pickupDate || !price) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    // Create listing using shared state function
    const listingData = {
      material,
      quantity,
      quality,
      location,
      pickupDate,
      price
    };

    try {
      const newListing = createListing(listingData);

      // Add notification using shared state function
      createNotification(user.id, 'listing_created', {
        title: 'New listing created',
        message: `Your ${newListing.material} listing (${newListing.quantity} kg) is now live`,
        icon: '✨'
      });

      // Show success message
      showToast('Listing created successfully');

      // Reset form
      wasteListingForm.reset();

      // Reload local data and re-render
      loadData();
      renderAll();

      // Scroll to active listings
      document.getElementById('activeListings').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      console.error('Error creating listing:', error);
      showToast('Failed to create listing. Please try again.', 'error');
    }
  });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderAll();
  setupFormHandlers();

  // Setup state sync for real-time updates
  setupStateSync(() => {
    loadData();
    renderAll();
  });

  // Ensure modal closes on outside click
  document.addEventListener('click', (e) => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });
});

// ============================================
// CERTIFICATE GENERATION logic
// ============================================

function generateCertificate() {
  const user = getCurrentUser();
  if (!user) return;

  const state = getSharedState();

  // To avoid double counting, we use ALL listings but only those that are NOT 'Paid'
  // PLUS all transactions (which represent the 'Paid' ones)
  const userListings = state.listings.filter(l =>
    l.generatorId === user.id && ['Completed'].includes(l.status)
  );

  const userTransactions = state.transactions.filter(t => t.seller === user.name);

  const totalWasteValue = userListings.reduce((sum, l) => sum + l.quantity, 0) +
    userTransactions.reduce((sum, t) => sum + t.quantity, 0);

  const totalTransactionsCount = userListings.length + userTransactions.length;
  const totalCO2Saved = calculateCO2Saved(totalWasteValue);

  // Material Breakdown
  const breakdown = {};
  userListings.forEach(l => {
    breakdown[l.material] = (breakdown[l.material] || 0) + l.quantity;
  });
  userTransactions.forEach(t => {
    breakdown[t.material] = (breakdown[t.material] || 0) + t.quantity;
  });

  // Populate UI
  document.getElementById('certRecipient').textContent = user.name || 'Organization Name';
  document.getElementById('certId').textContent = `CL-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
  document.getElementById('certDate').textContent = new Date().toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  document.getElementById('certTotalWaste').textContent = `${totalWasteValue.toLocaleString()} kg`;
  document.getElementById('certDiverted').textContent = `${totalWasteValue.toLocaleString()} kg`;
  document.getElementById('certCo2').textContent = `${totalCO2Saved.toLocaleString()} kg`;
  document.getElementById('certTransactions').textContent = totalTransactionsCount;

  // Render Breakdown
  const breakdownContainer = document.getElementById('certBreakdown');
  if (Object.keys(breakdown).length > 0) {
    breakdownContainer.innerHTML = Object.entries(breakdown).map(([material, qty]) => `
        <div class="breakdown-item" style="display:flex; justify-content:space-between; padding:0.5rem; border-bottom:1px solid #eee;">
            <span>${MATERIAL_ICONS[material] || '📦'} ${material}</span>
            <strong>${qty} kg</strong>
        </div>
      `).join('');
  } else {
    breakdownContainer.innerHTML = '<p style="text-align:center; color:#666;">No completed transactions found for certificate.</p>';
  }

  // Show Modal
  openModal('certificateModal');
}

function closeCertificateModal() {
  closeModal('certificateModal');
}

function printCertificate() {
  window.print();
}

function downloadCertificate() {
  // Simulate download delay
  const btn = event.currentTarget;
  const originalText = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '⌛ Generating PDF...';

  setTimeout(() => {
    showToast('Certificate downloaded successfully');
    btn.disabled = false;
    btn.innerHTML = originalText;

    // Auto close modal after successful "download"
    setTimeout(() => {
      closeCertificateModal();
    }, 500);
  }, 1500);
}

