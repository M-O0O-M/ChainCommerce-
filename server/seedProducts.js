const mongoose = require('mongoose');
const Product = require('./models/Product');
const products = require('./productsData');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chaincommerce';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products from productsData.js
    await Product.insertMany(products);
    console.log(`Successfully added ${products.length} electronic products`);

    // Display category summary
    const categories = [...new Set(products.map(p => p.category))];
    console.log('\nCategories added:');
    categories.forEach(cat => {
      const count = products.filter(p => p.category === cat).length;
      console.log(`  - ${cat}: ${count} products`);
    });

    mongoose.connection.close();
    console.log('\nDatabase seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
