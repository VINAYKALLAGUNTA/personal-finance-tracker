const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  limit: {
    type: Number,
    required: [true, 'Please add a monthly limit'],
    min: [0, 'Limit must be positive']
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
    unique: true // One budget per user for simplicity
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Budget', budgetSchema);
