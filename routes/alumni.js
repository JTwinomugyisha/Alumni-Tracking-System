const express = require('express');
const router = express.Router();
const { 
  getDashboard, 
  getProfile, 
  updateProfile,
  getAlumniNetwork
} = require('../controllers/alumniController');
const { protect } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// Dashboard route
router.get('/dashboard', getDashboard);

// Profile routes
router.get('/profile', getProfile);
router.post('/profile', updateProfile);

// Alumni network route
router.get('/network', getAlumniNetwork);

module.exports = router;