const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
  amount: { type: Number, required: true, min: 1 },
  purpose: { type: String, default: 'General Donation' },
  donationId: { type: String, unique: true },
  status: { type: String, enum: ['SUCCESS', 'PENDING', 'FAILED'], default: 'SUCCESS' },
  createdAt: { type: Date, default: Date.now }
});

donationSchema.pre('save', function (next) {
  if (!this.donationId) {
    this.donationId = 'DON' + Date.now().toString().slice(-8).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Donation', donationSchema);
