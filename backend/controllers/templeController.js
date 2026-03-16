const Temple = require('../models/Temple');

// @desc    Get all temples
// @route   GET /api/temples
// @access  Public
exports.getTemples = async (req, res, next) => {
  try {
    const { state, search } = req.query;
    let query = { isActive: true };

    if (state) query.state = new RegExp(state, 'i');
    if (search) query.name = new RegExp(search, 'i');

    const temples = await Temple.find(query).sort({ name: 1 });
    res.status(200).json({ success: true, count: temples.length, data: temples });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single temple
// @route   GET /api/temples/:id
// @access  Public
exports.getTemple = async (req, res, next) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.status(200).json({ success: true, data: temple });
  } catch (err) {
    next(err);
  }
};

// @desc    Create temple
// @route   POST /api/temples
// @access  Private/Admin
exports.createTemple = async (req, res, next) => {
  try {
    const temple = await Temple.create(req.body);
    res.status(201).json({ success: true, data: temple });
  } catch (err) {
    next(err);
  }
};

// @desc    Update temple
// @route   PUT /api/temples/:id
// @access  Private/Admin
exports.updateTemple = async (req, res, next) => {
  try {
    const temple = await Temple.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.status(200).json({ success: true, data: temple });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete temple
// @route   DELETE /api/temples/:id
// @access  Private/Admin
exports.deleteTemple = async (req, res, next) => {
  try {
    const temple = await Temple.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.status(200).json({ success: true, message: 'Temple deactivated' });
  } catch (err) {
    next(err);
  }
};
