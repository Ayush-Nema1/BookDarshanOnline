const express = require('express');
const router = express.Router();
const { makeDonation, getMyDonations, getAllDonations } = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, makeDonation);
router.get('/my', protect, getMyDonations);
router.get('/', protect, authorize('ADMIN'), getAllDonations);

module.exports = router;
