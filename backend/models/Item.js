const mongoose = require('mongoose');

// Item Schema
const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory',
    required: false // Subcategory is optional
  },
  taxApplicability: {
    type: Boolean,
    required: true,
    default: false
  },
  tax: {
    type: Number,
    required: function() {
      return this.taxApplicability === true;
    },
    min: 0
  },
  baseAmount: {
    type: Number,
    required: true,
    min: 0
  },
  discount: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  }
}, {
  timestamps: true
});

// Pre-save hook to calculate totalAmount
itemSchema.pre('save', function(next) {
  // Calculate total amount: baseAmount - discount
  this.totalAmount = Math.max(0, this.baseAmount - this.discount);
  next();
});

// Create indexes for faster queries and search
itemSchema.index({ name: 1 });
itemSchema.index({ category: 1 });
itemSchema.index({ subCategory: 1 });
itemSchema.index({ id: 1 });
// Text index for searching items by name
itemSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Item', itemSchema);
