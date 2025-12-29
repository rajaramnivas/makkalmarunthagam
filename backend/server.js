const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoMemoryServer } = require('mongodb-memory-server');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');

// Import models for optional auto-seeding
const User = require('./models/User');
const Product = require('./models/Product');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

async function connectDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/makkal-marunthakam';
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.warn('❌ MongoDB connection failed. Falling back to in-memory MongoDB. Error:', error.message);
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri();
    await mongoose.connect(memUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to in-memory MongoDB');
    app.locals.mongod = mongod; // keep reference to stop if needed
  }
}

async function seedIfEmpty() {
  try {
    // Ensure admin user exists
    const adminEmail = 'admin@makkalmarunthakam.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: 'Store Admin',
        email: adminEmail,
        password: 'Admin@123',
        role: 'admin',
        phone: '9999999999',
      });
      console.log('👤 Admin user created:', adminEmail);
    }

    // Seed a few products if database is empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      const sampleProducts = [
        {
          name: 'Tulsi Powder',
          description: 'Pure organic Tulsi powder with immunity-boosting properties.',
          price: 150,
          category: 'Herbal Powder',
          stock: 120,
          image: 'https://via.placeholder.com/600x400?text=Tulsi+Powder',
          ingredients: ['Tulsi Leaves'],
          usage: 'Mix 1 tsp with warm water, twice daily.',
          benefits: ['Boosts immunity', 'Aids respiratory health']
        },
        {
          name: 'Neem Oil',
          description: 'Cold-pressed Neem oil for skin and hair care.',
          price: 220,
          category: 'Herbal Oil',
          stock: 80,
          image: 'https://via.placeholder.com/600x400?text=Neem+Oil',
          ingredients: ['Neem Seeds'],
          usage: 'Apply a few drops to affected area.',
          benefits: ['Anti-bacterial', 'Soothes skin']
        },
        {
          name: 'Ashwagandha Capsules',
          description: 'Natural supplement for stress relief and vitality.',
          price: 350,
          category: 'Supplements',
          stock: 60,
          image: 'https://via.placeholder.com/600x400?text=Ashwagandha+Capsules',
          ingredients: ['Ashwagandha Root Extract'],
          usage: 'Take 1 capsule twice daily after meals.',
          benefits: ['Reduces stress', 'Improves energy']
        }
      ];
      await Product.insertMany(sampleProducts);
      console.log('🌱 Seeded sample products');
    }
  } catch (err) {
    console.error('Seeding error:', err.message);
  }
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

// Default route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Makkal Marunthakam Store API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : {} 
  });
});

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDatabase();
  await seedIfEmpty();
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
})();
