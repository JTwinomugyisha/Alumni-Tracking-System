const express = require('express');
const router = express.Router();
const { 
  getRegister, 
  register, 
  getLogin, 
  login, 
  logout 
} = require('../controllers/authController');
const { 
  registerValidation, 
  loginValidation, 
  handleValidationErrors 
} = require('../middleware/validation');
const { alreadyLoggedIn } = require('../middleware/auth');

// Register routes
router.get('/register', alreadyLoggedIn, getRegister);
router.post('/register', registerValidation, handleValidationErrors, register);

// Login routes
router.get('/login', alreadyLoggedIn, getLogin);
router.post('/login', loginValidation, handleValidationErrors, login);

// Logout route
router.get('/logout', logout);

module.exports = router;