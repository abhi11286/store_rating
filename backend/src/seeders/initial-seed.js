const { User, Store, Rating } = require('../models');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database...');
    
    // Clear existing data
    await Rating.destroy({ where: {}, force: true });
    await Store.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
    
    console.log('✅ Database cleared');
    
    // Create Admin User
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
      address: '123 Admin Street, Tech City, 10001',
      isActive: true
    });
    
    // Create Store Owners
    const storeOwners = await User.bulkCreate([
      {
        name: 'John Store Owner',
        email: 'john@example.com',
        password: await bcrypt.hash('Store@123', 10),
        role: 'store_owner',
        address: '456 Business Ave, Commerce City, 20002',
        isActive: true
      },
      {
        name: 'Sarah Business Owner',
        email: 'sarah@example.com',
        password: await bcrypt.hash('Store@123', 10),
        role: 'store_owner',
        address: '789 Market St, Trade City, 30003',
        isActive: true
      }
    ]);
    
    // Create Regular Users
    const users = await User.bulkCreate([
      {
        name: 'Regular User One',
        email: 'user1@example.com',
        password: await bcrypt.hash('User@123', 10),
        role: 'user',
        address: '101 User Lane, Customer Town, 40004',
        isActive: true
      },
      {
        name: 'Regular User Two',
        email: 'user2@example.com',
        password: await bcrypt.hash('User@123', 10),
        role: 'user',
        address: '202 Shopper Blvd, Client City, 50005',
        isActive: true
      },
      {
        name: 'Regular User Three',
        email: 'user3@example.com',
        password: await bcrypt.hash('User@123', 10),
        role: 'user',
        address: '303 Consumer Rd, Buyer Town, 60006',
        isActive: true
      }
    ]);
    
    console.log('✅ Users created');
    
    // Create Stores
    const stores = await Store.bulkCreate([
      {
        name: 'Tech Gadgets Emporium',
        address: '100 Tech Park, Innovation City, 70007',
        email: 'tech@example.com',
        phone: '+1 (555) 123-4567',
        ownerId: storeOwners[0].id,
        isActive: true
      },
      {
        name: 'Fresh Foods Market',
        address: '200 Grocery Lane, Foodie Town, 80008',
        email: 'fresh@example.com',
        phone: '+1 (555) 234-5678',
        ownerId: storeOwners[0].id,
        isActive: true
      },
      {
        name: 'Fashion Boutique',
        address: '300 Style Street, Trendy City, 90009',
        email: 'fashion@example.com',
        phone: '+1 (555) 345-6789',
        ownerId: storeOwners[1].id,
        isActive: true
      },
      {
        name: 'Home & Living',
        address: '400 Decor Ave, Comfort City, 10010',
        email: 'home@example.com',
        phone: '+1 (555) 456-7890',
        ownerId: storeOwners[1].id,
        isActive: true
      }
    ]);
    
    console.log('✅ Stores created');
    
    // Create Ratings
    const ratings = [];
    const comments = [
      'Great store with excellent service!',
      'Good selection of products.',
      'Average experience, could be better.',
      'Very satisfied with my purchase!',
      'Staff was very helpful and friendly.',
      'Products are a bit overpriced.',
      'Will definitely come back again!',
      'Had a great shopping experience.',
      'Could improve on customer service.',
      'Highly recommended!'
    ];
    
    // Each user rates each store once
    for (let i = 0; i < users.length; i++) {
      for (let j = 0; j < stores.length; j++) {
        const ratingValue = Math.floor(Math.random() * 5) + 1; // Random rating 1-5
        const commentIndex = (i * stores.length + j) % comments.length;
        
        ratings.push({
          userId: users[i].id,
          storeId: stores[j].id,
          rating: ratingValue,
          comment: comments[commentIndex],
          isActive: true
        });
      }
    }
    
    await Rating.bulkCreate(ratings);
    
    // Update store average ratings
    for (const store of stores) {
      await store.updateAverageRating();
    }
    
    console.log('✅ Ratings created');
    console.log('\n✅ Database seeded successfully!');
    console.log('\n👥 Sample Users:');
    console.log('Admin: admin@example.com / Admin@123');
    console.log('Store Owner: john@example.com / Store@123');
    console.log('Regular User: user1@example.com / User@123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Execute the seeder
seedDatabase();
