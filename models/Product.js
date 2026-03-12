const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, 'Product name is required']
  },
  productCode: {
    type: String,
    required: [true, 'Product code is required'],
    unique: true
  },
  category: {
    type: String,
    enum: ['Electronics', 'Clothing', 'Food', 'Furniture', 'Other'],
    required: true
  },
  supplierName: {
    type: String,
    required: [true, 'Supplier name is required']
  },
  quantityInStock: {
    type: Number,
    min: [0, 'Quantity cannot be negative'],
    required: true
  },
  reorderLevel: {
    type: Number,
    min: [1, 'Reorder level must be greater than 0'],
    required: true
  },
  unitPrice: {
    type: Number,
    min: [0.01, 'Unit price must be positive'],
    required: true
  },
  manufactureDate: {
    type: Date,
    required: true
  },
  productType: {
    type: String,
    enum: ['Perishable', 'Non-Perishable'],
    required: true
  },
  status: {
    type: String,
    enum: ['Available', 'Out of Stock'],
    default: 'Available'
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);