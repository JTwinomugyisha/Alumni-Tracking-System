// @desc    Show home page
// @route   GET /
exports.getHome = (req, res) => {
  // If user is logged in, redirect to dashboard
  if (req.session && req.session.token) {
    return res.redirect('/dashboard');
  }
  
  res.render('index', {
    title: 'Welcome - Alumni Tracking System'
  });
};

// @desc    Show error page
// @route   GET /error
exports.getError = (req, res) => {
  res.render('error', {
    title: 'Error',
    message: 'Something went wrong',
    user: req.user || null
  });
};