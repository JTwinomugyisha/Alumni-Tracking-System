const express = require('express');
const router = express.Router();
const { getAnalyticsDashboard } = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

// Analytics route (staff and admin only)
router.get('/', protect, authorize('staff', 'admin'), getAnalyticsDashboard);

module.exports = router;