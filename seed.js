const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Product = require('./models/Product');

const sampleProducts = [
  {
    name: "iPhone 15 Pro Max",
    price: 1199.99,
    category: "Electronics",
    description: "Latest iPhone with advanced camera system and A17 Pro chip",
    imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    category: "Electronics",
    description: "Premium noise-cancelling headphones with 30-hour battery life",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Men's Casual T-Shirt",
    price: 24.99,
    category: "Clothing",
    description: "Comfortable cotton t-shirt perfect for everyday wear",
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "JavaScript: The Definitive Guide",
    price: 45.99,
    category: "Books",
    description: "Comprehensive guide to JavaScript programming language",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Indoor Plant Pot Set",
    price: 34.99,
    category: "Home & Garden",
    description: "Beautiful ceramic pots perfect for indoor plants",
    imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop",
    inStock: false
  },
  {
    name: "Professional Gaming Mouse",
    price: 79.99,
    category: "Electronics",
    description: "High-precision gaming mouse with RGB lighting",
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Yoga Mat Premium",
    price: 39.99,
    category: "Sports",
    description: "Non-slip premium yoga mat for all workout types",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Organic Face Cream",
    price: 29.99,
    category: "Beauty",
    description: "Nourishing organic face cream with natural ingredients",
    imageUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Artisan Coffee Beans",
    price: 18.99,
    category: "Food & Beverages",
    description: "Premium roasted coffee beans with rich flavor",
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop",
    inStock: true
  },
  {
    name: "Minimalist Wall Clock",
    price: 49.99,
    category: "Home & Garden",
    description: "Modern minimalist wall clock for any room",
    imageUrl: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=300&h=300&fit=crop",
    inStock: true
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('✅ Cleared existing products');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Added ${products.length} sample products`);
    
    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();