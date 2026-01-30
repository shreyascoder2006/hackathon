// ============================================
// TEST DATA GENERATOR FOR RAZORPAY TESTING
// ============================================
// Run this in browser console to add sample "Completed" listings
// that will appear in "Pending Payments" section

function addTestListingsForPayment() {
    const state = getSharedState();
    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== 'buyer') {
        console.error('Please login as a buyer first!');
        return;
    }

    // Create a dummy generator user if not exists
    let generator = state.users.find(u => u.role === 'generator');
    if (!generator) {
        generator = {
            id: 999,
            email: 'test.generator@company.com',
            role: 'generator',
            name: 'EcoWaste Industries',
            createdAt: new Date().toISOString()
        };
        state.users.push(generator);
    }

    // Sample completed listings ready for payment
    const testListings = [
        {
            id: Date.now() + 1,
            material: 'Plastic',
            quantity: 500,
            quality: 'A',
            price: 15000,
            location: 'Mumbai, Maharashtra - 400001',
            pickupDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
            generatorId: generator.id,
            generatorName: generator.name,
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
        },
        {
            id: Date.now() + 2,
            material: 'Metal',
            quantity: 300,
            quality: 'B',
            price: 13500,
            location: 'Pune, Maharashtra - 411001',
            pickupDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day from now
            generatorId: generator.id,
            generatorName: 'GreenTech Solutions',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: Date.now() + 3,
            material: 'E-waste',
            quantity: 150,
            quality: 'A',
            price: 10800,
            location: 'Bangalore, Karnataka - 560001',
            pickupDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
            generatorId: generator.id,
            generatorName: 'TechRecycle Corp',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: Date.now() + 4,
            material: 'Paper',
            quantity: 800,
            quality: 'B',
            price: 6400,
            location: 'Delhi, NCR - 110001',
            pickupDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
            generatorId: generator.id,
            generatorName: 'Office Supplies Ltd',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: Date.now() + 5,
            material: 'Textile',
            quantity: 250,
            quality: 'C',
            price: 3000,
            location: 'Chennai, Tamil Nadu - 600001',
            pickupDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
            generatorId: generator.id,
            generatorName: 'Fashion Recyclers',
            buyerId: currentUser.id,
            buyerName: currentUser.name,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];

    // Add listings to state
    state.listings.push(...testListings);
    updateSharedState(state);

    console.log(`✅ Added ${testListings.length} test listings ready for payment!`);
    console.log('Total amount to pay:', testListings.reduce((sum, l) => sum + l.price, 0).toLocaleString(), 'INR');
    console.log('Refresh the page to see them in "Pending Payments" section');

    return testListings;
}

// Auto-run if this script is loaded
console.log('📝 Test data generator loaded!');
console.log('Run: addTestListingsForPayment()');
