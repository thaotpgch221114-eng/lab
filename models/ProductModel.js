const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name: {
    type: String, 
    required: true,
    trim: true,
    minLength: [3, 'Product name must be at least 3 characters']
  },
  description: {
    type: String,
    trim: true,
  },
  price: {
    type: Number, 
    required: true,
    min: [1, 'Product price can not be 0 or negative']
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  imageUrl: {
    type: String, 
    trim: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category', 
    required: true,
  },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema, 'Products');

module.exports = Product;