const Booking = require('../models/Booking');
const DarshanSlot = require('../models/DarshanSlot');

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    const { slotId, numberOfPersons, devoteeNames } = req.body;

    const slot = await DarshanSlot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    if (slot.availableSeats < numberOfPersons) {
      return res.status(400).json({ success: false, message: 'Not enough seats available' });
    }

    const totalAmount = slot.pricePerPerson * numberOfPersons;

    const booking = await Booking.create({
      user: req.user.id,
      temple: slot.temple,
      slot: slotId,
      numberOfPersons,
      totalAmount,
      devoteeNames: devoteeNames || [],
      paymentStatus: totalAmount === 0 ? 'FREE' : 'PAID'
    });

    // Deduct seats
    await DarshanSlot.findByIdAndUpdate(slotId, {
      $inc: { availableSeats: -numberOfPersons }
    });

    const populated = await Booking.findById(booking._id)
      .populate('temple', 'name location')
      .populate('slot', 'startTime endTime poojaType date');

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my
// @access  Private
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('temple', 'name location state')
      .populate('slot', 'startTime endTime poojaType date')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.status === 'CANCELLED') {
      return res.status(400).json({ success: false, message: 'Booking already cancelled' });
    }

    booking.status = 'CANCELLED';
    await booking.save();

    // Restore seats
    await DarshanSlot.findByIdAndUpdate(booking.slot, {
      $inc: { availableSeats: booking.numberOfPersons }
    });

    res.status(200).json({ success: true, message: 'Booking cancelled', data: booking });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('temple', 'name')
      .populate('slot', 'startTime endTime poojaType date')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
};
