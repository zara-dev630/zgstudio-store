const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide product name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide product description']
  },
  price: {
    type: Number,
    required: [true, 'Please provide product price']
  },
  category: {
    type: String,
    required: [true, 'Please provide product category'],
    enum: ['fashion-apparel', 'accessories', 'jewelry', 'bags', 'digital-products', 'bundles']
  },
  images: [String],
  colors: {
    type: [String],
    default: undefined
  },
  sizes: {
    type: [String],
    enum: ['XS', 'S', 'M', 'L', 'XL'],
    default: undefined
  },
  type: {
    type: String,
    enum: ['physical', 'digital'],
    default: 'physical'
  },
  downloadLink: {
    type: String,
    trim: true
  },
  fileType: {
    type: String,
    trim: true
  },
  stock: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  },
  badge: {
    type: String,
    trim: true
  },
  isNew: {
    type: Boolean,
    default: true
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  suppressReservedKeysWarning: true
});

module.exports = mongoose.model('Product', productSchema);
