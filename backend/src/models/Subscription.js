const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  planName: { type: String, required: true },
  stripePriceId: { type: String, required: true },
  price: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  frequency: { type: String, enum: ['monthly', 'annual'], default: 'monthly' },
  features: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Subscription', subscriptionSchema);
