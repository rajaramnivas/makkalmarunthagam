const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/makkal-marunthakam';

const sampleProducts = [
  {
    name: 'Tulsi Powder',
    description: 'Pure organic Tulsi (Holy Basil) powder known for its immunity-boosting properties.',
    price: 150,
    category: 'Herbal Powder',
    stock: 120,
    image: 'https://via.placeholder.com/600x400?text=Tulsi+Powder',
    ingredients: ['Tulsi Leaves'],
    usage: 'Mix 1 tsp with warm water or tea, twice daily.',
    benefits: ['Boosts immunity', 'Aids respiratory health', 'Reduces stress']
  },
  {
    name: 'Neem Oil',
    description: 'Cold-pressed Neem oil, ideal for skin and hair care with anti-bacterial properties.',
    price: 220,
    category: 'Herbal Oil',
    stock: 80,
    image: 'https://via.placeholder.com/600x400?text=Neem+Oil',
    ingredients: ['Neem Seeds'],
    usage: 'Apply a few drops to affected area or scalp.',
    benefits: ['Anti-bacterial', 'Soothes skin', 'Promotes hair health']
  },
  {
    name: 'Ashwagandha Capsules',
    description: 'Natural Ashwagandha supplement for stress relief and vitality.',
    price: 350,
    category: 'Supplements',
    stock: 60,
    image: 'https://via.placeholder.com/600x400?text=Ashwagandha+Capsules',
    ingredients: ['Ashwagandha Root Extract'],
    usage: 'Take 1 capsule twice daily after meals.',
    benefits: ['Reduces stress', 'Improves energy', 'Supports sleep']
  },
  {
    name: 'Triphala Powder',
    description: 'Traditional Ayurvedic blend supporting digestion and detox.',
    price: 180,
    category: 'Ayurvedic Medicine',
    stock: 100,
    image: 'https://via.placeholder.com/600x400?text=Triphala+Powder',
    ingredients: ['Haritaki', 'Bibhitaki', 'Amla'],
    usage: 'Mix 1 tsp with warm water before sleep.',
    benefits: ['Aids digestion', 'Detox support', 'Rich in antioxidants']
  },
  {
    name: 'Chamomile Herbal Tea',
    description: 'Calming herbal tea blend for relaxation and better sleep.',
    price: 200,
    category: 'Herbal Tea',
    stock: 90,
    image: 'https://via.placeholder.com/600x400?text=Chamomile+Tea',
    ingredients: ['Chamomile Flowers'],
    usage: 'Brew 1 tsp in hot water for 5 minutes.',
    benefits: ['Supports sleep', 'Calms nerves', 'Soothes digestion']
  },
  {
    name: 'Amla Hair Oil',
    description: 'Nourishing hair oil infused with Amla to strengthen hair roots.',
    price: 250,
    category: 'Personal Care',
    stock: 70,
    image: 'https://via.placeholder.com/600x400?text=Amla+Hair+Oil',
    ingredients: ['Amla Extract', 'Coconut Oil'],
    usage: 'Massage gently onto scalp; leave for 30 minutes before wash.',
    benefits: ['Strengthens hair', 'Reduces hair fall', 'Adds shine']
  }
];

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected.');

    // Ensure admin user exists
    const adminEmail = 'admin@makkalmarunthakam.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      console.log('Creating admin user...');
      const admin = new User({
        name: 'Store Admin',
        email: adminEmail,
        password: 'Admin@123', // hashed by pre-save hook
        role: 'admin',
        phone: '9999999999',
      });
      await admin.save();
      console.log('Admin user created:', adminEmail);
    } else {
      console.log('Admin user already exists:', adminEmail);
    }

    // Seed products if empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Seeding sample products...');
      await Product.insertMany(sampleProducts);
      console.log('Sample products inserted.');
    } else {
      console.log(`Products already present (${productCount}). Skipping insertion.`);
    }

    console.log('Seeding completed.');
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
}

seed();
