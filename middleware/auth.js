const jwt = require('jsonwebtoken');
const User = require('../models/user');

// Protect routes - check if user is authenticated
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in session (from login)
    if (req.session && req.session.token) {
      token = req.session.token;
    }

    if (!token) {
      return res.redirect('/auth/login');
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from token
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      req.session.destroy();
      return res.redirect('/auth/login');
    }

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    req.session.destroy();
    return res.redirect('/auth/login');
  }
};

// Check if user is already logged in (for login/register pages)
exports.alreadyLoggedIn = (req, res, next) => {
  if (req.session && req.session.token) {
    return res.redirect('/dashboard');
  }
  next();
};

// Authorize based on roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).render('error', {
        title: 'Access Denied',
        message: 'You do not have permission to access this resource',
        user: req.user
      });
    }
    next();
  };
};