const dotenv = require('dotenv');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const app = require('./app');
const Product = require('./models/Product');

// Load env vars
dotenv.config();

// Function to seed data from products.js
const seedLocalData = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('Database is empty, seeding from products.js...');
      const filePath = path.join(__dirname, '../frontend/src/data/products.js');
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        // Remove export, const, let, var keywords so variables attach to sandbox
        const cleanContent = fileContent.replace(/export /g, '').replace(/(const |let |var )/g, '');
        const sandbox = {};
        const script = new (require('vm').Script)(cleanContent);
        script.runInNewContext(sandbox);
        const products = sandbox.products;

        const categoryMapping = {
          'abayas': 'fashion-apparel',
          'hijabs': 'fashion-apparel',
          'accessories': 'accessories',
          'bundles': 'bundles',
          'fashion-apparel': 'fashion-apparel',
          'jewelry': 'jewelry',
          'bags': 'bags',
          'digital-products': 'digital-products'
        };

        const formattedProducts = products.map(p => {
          const category = categoryMapping[p.category?.toLowerCase()] || p.category || 'fashion-apparel';
          const type = p.type || (category === 'digital-products' ? 'digital' : 'physical');
          return {
            name: p.name,
            description: `${p.name} - Premium modest fashion by ZGStudio.`,
            price: typeof p.price === 'string' ? Number(p.price.replace(/,/g, '')) : p.price,
            category,
            type,
            downloadLink: p.downloadLink || undefined,
            fileType: p.fileType || undefined,
            images: [p.image],
            colors: p.colors || (type === 'digital' ? undefined : []),
            sizes: p.sizes || (type === 'digital' ? undefined : ['S', 'M', 'L']),
            stock: 50,
            rating: p.rating || 0,
            numReviews: p.reviews || 0,
            badge: p.badge || '',
            isNew: p.isNew || false,
            isBestSeller: p.isBestSeller || false
          };
        });

        await Product.insertMany(formattedProducts);
        console.log(`${formattedProducts.length} Products seeded successfully!`);
      }
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

const startServer = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    // Use Memory Server if URI is placeholder or missing
    if (!uri || uri.includes('cluster.mongodb.net')) {
      console.log('Using MongoDB Memory Server...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
    }

    await mongoose.connect(uri);
    console.log('MongoDB Connected');

    // Auto-seed if empty
    await seedLocalData();

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();
