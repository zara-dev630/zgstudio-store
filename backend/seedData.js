const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const Product = require('./models/Product');

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany();
    console.log('Cleared existing products');

    // Read frontend products.js file
    const filePath = path.join(__dirname, '../frontend/src/data/products.js');
    let fileContent = fs.readFileSync(filePath, 'utf8');

    // Extract the products array using a trick: 
    // We'll strip the 'export' keywords and 'import' statements to make it a valid JS string we can eval
    // But a safer way is to just find where 'export const products = [' starts
    const startIdx = fileContent.indexOf('export const products = [');
    if (startIdx === -1) {
        throw new Error('Could not find products array in products.js');
    }
    
    // We also need the URLs defined above it (abayaUrls, etc.)
    // So let's just strip 'export' from everything and eval the whole file
    const cleanContent = fileContent.replace(/export /g, '');
    
    // Create a sandbox to execute the code
    const sandbox = {};
    const script = new (require('vm').Script)(cleanContent);
    script.runInNewContext(sandbox);
    
    const products = sandbox.products;

    if (!products || !Array.isArray(products)) {
        throw new Error('Products array not found after parsing');
    }

    // Map frontend products to backend schema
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
        description: `${p.name} - Premium modest fashion by ZGStudio. High quality fabric and elegant design.`,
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
    console.log(`${formattedProducts.length} Products seeded successfully from products.js`);
    
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
