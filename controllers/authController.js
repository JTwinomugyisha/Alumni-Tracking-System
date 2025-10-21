const User = require('../models/user');
const Alumni = require('../models/alumni');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

// @desc    Show registration page
// @route   GET /auth/register
exports.getRegister = (req, res) => {
  const errors = req.session.errors || [];
  const success = req.session.success || null;
  
  req.session.errors = null;
  req.session.success = null;
  
  res.render('auth/register', {
    title: 'Register - Alumni Tracking System',
    errors,
    success
  });
};

// @desc    Register user
// @route   POST /auth/register
exports.register = async (req, res) => {
  try {
    const { email, password, firstName, lastName, graduationYear, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.session.errors = ['Email already registered'];
      return res.redirect('/auth/register');
    }

    // Create user
    const user = await User.create({
      email,
      password,
      role: role || 'alumni'
    });

    // If alumni, create alumni profile
    if (user.role === 'alumni') {
      await Alumni.create({
        userId: user._id,
        personalInfo: {
          firstName: firstName || '',
          lastName: lastName || ''
        },
        academicInfo: {
          graduationYear: parseInt(graduationYear) || new Date().getFullYear()
        },
        currentEmployment: {
          status: 'No'
        }
      });
    }

    // Generate token
    const token = generateToken(user._id);
    
    // Save token in session
    req.session.token = token;
    req.session.userId = user._id;
    req.session.userRole = user.role;

    res.redirect('/dashboard');
  } catch (error) {
    console.error('Registration error:', error);
    req.session.errors = ['Registration failed. Please try again.'];
    res.redirect('/auth/register');
  }
};

// @desc    Show login page
// @route   GET /auth/login
exports.getLogin = (req, res) => {
  const errors = req.session.errors || [];
  const success = req.session.success || null;
  
  req.session.errors = null;
  req.session.success = null;
  
  res.render('auth/login', {
    title: 'Login - Alumni Tracking System',
    errors,
    success
  });
};

// @desc    Login user
// @route   POST /auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      req.session.errors = ['Invalid email or password'];
      return res.redirect('/auth/login');
    }

    // Check if password matches
    const isPasswordMatch = await user.comparePassword(password);
    
    if (!isPasswordMatch) {
      req.session.errors = ['Invalid email or password'];
      return res.redirect('/auth/login');
    }

    // Update last login
    user.lastLogin = Date.now();
    await user.save();

    // Generate token
    const token = generateToken(user._id);
    
    // Save token in session
    req.session.token = token;
    req.session.userId = user._id;
    req.session.userRole = user.role;

    res.redirect('/dashboard');
  } catch (error) {
    console.error('Login error:', error);
    req.session.errors = ['Login failed. Please try again.'];
    res.redirect('/auth/login');
  }
};

// @desc    Logout user
// @route   GET /auth/logout
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
    }
    res.redirect('/');
  });
};