const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true },
  state: { type: String, required: true },
  description: { type: String },
  deity: { type: String },
  image: { type: String, default: '' },
  openingTime: { type: String, default: '06:00' },
  closingTime: { type: String, default: '20:00' },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Temple', templeSchema);
