const mongoose = require('mongoose');

const darshanSlotSchema = new mongoose.Schema({
  temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  poojaType: {
    type: String,
    enum: ['General Darshan', 'Special Darshan', 'VIP Darshan', 'Abhishek', 'Aarti'],
    default: 'General Darshan'
  },
  totalSeats: { type: Number, required: true },
  availableSeats: { type: Number, required: true },
  pricePerPerson: { type: Number, required: true, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DarshanSlot', darshanSlotSchema);
