// ============================================
// AUTO-INITIALIZE TEST DATA FOR RAZORPAY TESTING
// ============================================

function initializeTestPaymentData() {
    const state = getSharedState();
    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== 'buyer') {
        return; // Only run for buyers
    }

    // Check if test data already exists
    const hasTestData = state.listings.some(l =>
        l.buyerId === currentUser.id && l.status === 'Completed'
    );

    if (hasTestData) {
        console.log('✅ Test payment data already exists');
        return; // Don't add duplicate data
    }

    console.log('📦 Initializing test payment data...');

    // Create test generator user
    let generator = state.users.find(u => u.id === 999);
    if (!generator) {
        generator = {
            id: 999,
            email: 'test.generator@ecocompany.com',
            role: 'generator',
            name: 'EcoWaste Industries',
            createdAt: new Date().toISOString()
        };
        state.users.push(generator);
    }

    // Create sample completed listings ready for payment
    const now = Date.now();
    const testListings = [
        {
            id: now + 1001,
            material: 'Plastic',
            quantity: 500,
            quality: 'A',
            price: 15000,
            location: 'Mumbai, Maharashtra - 400001',
            pickupDate: new Date(now + 2 * 24 * 60 * 60 * 1000).toISOString(),
            pickupTime: '10:00 AM',
            generatorId: generator.id,
            generatorName: 'EcoWaste Industries',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date(now - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
            createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: now + 1002,
            material: 'Metal',
            quantity: 300,
            quality: 'B',
            price: 13500,
            location: 'Pune, Maharashtra - 411001',
            pickupDate: new Date(now + 1 * 24 * 60 * 60 * 1000).toISOString(),
            pickupTime: '02:00 PM',
            generatorId: generator.id,
            generatorName: 'GreenTech Solutions',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
            createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: now + 1003,
            material: 'E-waste',
            quantity: 150,
            quality: 'A',
            price: 10800,
            location: 'Bangalore, Karnataka - 560001',
            pickupDate: new Date(now + 3 * 24 * 60 * 60 * 1000).toISOString(),
            pickupTime: '11:30 AM',
            generatorId: generator.id,
            generatorName: 'TechRecycle Corp',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date(now - 30 * 60 * 1000).toISOString(), // 30 mins ago
            createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: now + 1004,
            material: 'Paper',
            quantity: 800,
            quality: 'B',
            price: 6400,
            location: 'Delhi, NCR - 110001',
            pickupDate: new Date(now + 4 * 24 * 60 * 60 * 1000).toISOString(),
            pickupTime: '09:00 AM',
            generatorId: generator.id,
            generatorName: 'Office Supplies Ltd',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date(now - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
            createdAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: now + 1005,
            material: 'Textile',
            quantity: 250,
            quality: 'C',
            price: 3000,
            location: 'Chennai, Tamil Nadu - 600001',
            pickupDate: new Date(now + 5 * 24 * 60 * 60 * 1000).toISOString(),
            pickupTime: '03:30 PM',
            generatorId: generator.id,
            generatorName: 'Fashion Recyclers',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date(now - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
            createdAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];

    // Add to state
    state.listings.push(...testListings);
    updateSharedState(state);

    const totalAmount = testListings.reduce((sum, l) => sum + l.price, 0);
    console.log(`✅ Added ${testListings.length} test listings ready for payment!`);
    console.log(`💰 Total pending amount: ₹${totalAmount.toLocaleString()}`);
    console.log('🔄 Scroll down to see "Pending Payments" section');
}

// Auto-run when script loads
if (typeof getCurrentUser === 'function') {
    // Wait a bit for other scripts to load
    setTimeout(initializeTestPaymentData, 500);
}
