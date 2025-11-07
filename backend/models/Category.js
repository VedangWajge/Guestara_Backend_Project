const mongoose = require('mongoose');

// Category Schema
const categorySchema = new mongoose.Schema({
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
  taxType: {
    type: String,
    enum: ['percentage', 'fixed'],
    required: function() {
      return this.taxApplicability === true;
    }
  }
}, {
  timestamps: true
});

// Create indexes for faster queries
categorySchema.index({ name: 1 });
categorySchema.index({ id: 1 });

module.exports = mongoose.model('Category', categorySchema);
