const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  walletAddress: {
    type: String,
    required: true
  },
  items: [{
    productId: String,
    name: String,
    priceEth: Number,
    quantity: Number
  }],
  totalEth: {
    type: Number,
    required: true
  },
  txHash: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
