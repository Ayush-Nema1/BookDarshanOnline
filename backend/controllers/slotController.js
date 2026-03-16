const DarshanSlot = require('../models/DarshanSlot');

// @desc    Get slots by temple and date
// @route   GET /api/slots?temple=id&date=YYYY-MM-DD
// @access  Public
exports.getSlots = async (req, res, next) => {
  try {
    const { temple, date } = req.query;
    let query = { isActive: true };

    if (temple) query.temple = temple;

    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      query.date = { $gte: start, $lt: end };
    }

    const slots = await DarshanSlot.find(query)
      .populate('temple', 'name location')
      .sort({ startTime: 1 });

    res.status(200).json({ success: true, count: slots.length, data: slots });
  } catch (err) {
    next(err);
  }
};

// @desc    Create slot
// @route   POST /api/slots
// @access  Private/Admin,Organizer
exports.createSlot = async (req, res, next) => {
  try {
    const slot = await DarshanSlot.create(req.body);
    res.status(201).json({ success: true, data: slot });
  } catch (err) {
    next(err);
  }
};

// @desc    Update slot
// @route   PUT /api/slots/:id
// @access  Private/Admin
exports.updateSlot = async (req, res, next) => {
  try {
    const slot = await DarshanSlot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }
    res.status(200).json({ success: true, data: slot });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete slot
// @route   DELETE /api/slots/:id
// @access  Private/Admin
exports.deleteSlot = async (req, res, next) => {
  try {
    await DarshanSlot.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Slot deleted' });
  } catch (err) {
    next(err);
  }
};
