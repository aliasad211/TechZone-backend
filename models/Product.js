const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number },
  discount: { type: Number, default: 0 },
  category: { type: String, required: true, enum: [
    'Mobiles', 'Laptops', 'Tablets', 'TVs', 'Audio',
    'Cameras', 'Gaming', 'Accessories', 'Smart Home', 'Wearables'
  ]},
  brand: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
  images: [{ url: String, public_id: String }],
  specifications: [{
    key: String,
    value: String
  }],
  ratings: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Text index for search
productSchema.index({ name: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema);
