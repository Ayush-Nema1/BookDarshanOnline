const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
  slot: { type: mongoose.Schema.Types.ObjectId, ref: 'DarshanSlot', required: true },
  numberOfPersons: { type: Number, required: true, min: 1, max: 10 },
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['CONFIRMED', 'CANCELLED', 'PENDING'],
    default: 'CONFIRMED'
  },
  bookingId: { type: String, unique: true },
  devoteeNames: [{ type: String }],
  paymentStatus: { type: String, enum: ['PAID', 'PENDING', 'FREE'], default: 'FREE' },
  createdAt: { type: Date, default: Date.now }
});

// Generate bookingId before save
bookingSchema.pre('save', function (next) {
  if (!this.bookingId) {
    this.bookingId = 'DE' + Date.now().toString().slice(-8).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
