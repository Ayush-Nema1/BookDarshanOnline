const Donation = require('../models/Donation');

// @desc    Make donation
// @route   POST /api/donations
// @access  Private
exports.makeDonation = async (req, res, next) => {
  try {
    const { temple, amount, purpose } = req.body;
    const donation = await Donation.create({ user: req.user.id, temple, amount, purpose });
    const populated = await Donation.findById(donation._id).populate('temple', 'name');
    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
};

// @desc    Get my donations
// @route   GET /api/donations/my
// @access  Private
exports.getMyDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find({ user: req.user.id })
      .populate('temple', 'name location')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: donations.length, data: donations });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all donations (Admin)
// @route   GET /api/donations
// @access  Private/Admin
exports.getAllDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find()
      .populate('user', 'name email')
      .populate('temple', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: donations.length, data: donations });
  } catch (err) {
    next(err);
  }
};
