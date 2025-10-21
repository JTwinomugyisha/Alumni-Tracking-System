const Alumni = require('../models/alumni');
const User = require('../models/user');

// @desc    Show alumni dashboard
// @route   GET /dashboard
exports.getDashboard = async (req, res) => {
  try {
    const alumni = await Alumni.findOne({ userId: req.user._id });
    
    // Calculate profile completeness
    let completeness = 0;
    if (alumni) {
      if (alumni.personalInfo.firstName) completeness += 10;
      if (alumni.personalInfo.lastName) completeness += 10;
      if (alumni.personalInfo.phone) completeness += 10;
      if (alumni.personalInfo.location) completeness += 10;
      if (alumni.personalInfo.dateOfBirth) completeness += 10;
      if (alumni.personalInfo.gender) completeness += 10;
      if (alumni.academicInfo.graduationYear) completeness += 10;
      if (alumni.academicInfo.programsCompleted && alumni.academicInfo.programsCompleted.length > 0) completeness += 10;
      if (alumni.currentEmployment.status) completeness += 10;
      if (alumni.skills && alumni.skills.length > 0) completeness += 10;
    }
    
    res.render('alumni/dashboard', {
      title: 'Dashboard',
      user: req.user,
      alumni,
      completeness
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load dashboard',
      user: req.user
    });
  }
};

// @desc    Show profile page
// @route   GET /profile
exports.getProfile = async (req, res) => {
  try {
    const alumni = await Alumni.findOne({ userId: req.user._id });
    
    const errors = req.session.errors || [];
    const success = req.session.success || null;
    
    req.session.errors = null;
    req.session.success = null;
    
    res.render('alumni/profile', {
      title: 'My Profile',
      user: req.user,
      alumni,
      errors,
      success
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load profile',
      user: req.user
    });
  }
};

// @desc    Update profile
// @route   POST /profile
exports.updateProfile = async (req, res) => {
  try {
    const updateData = {
      personalInfo: {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        dateOfBirth: req.body.dateOfBirth,
        gender: req.body.gender,
        phone: req.body.phone,
        location: req.body.location
      },
      academicInfo: {
        graduationYear: parseInt(req.body.graduationYear),
        formalEducation: req.body.formalEducation,
        certifications: req.body.certifications ? req.body.certifications.split(',').map(c => c.trim()) : []
      },
      currentEmployment: {
        status: req.body.employmentStatus,
        company: req.body.company,
        position: req.body.position,
        startDate: req.body.startDate,
        salaryRange: req.body.salaryRange,
        workRelevance: req.body.workRelevance
      }
    };

    await Alumni.findOneAndUpdate(
      { userId: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    req.session.success = 'Profile updated successfully!';
    res.redirect('/profile');
  } catch (error) {
    console.error('Profile update error:', error);
    req.session.errors = ['Failed to update profile. Please try again.'];
    res.redirect('/profile');
  }
};

// @desc    Get all alumni (for network page)
// @route   GET /alumni/network
exports.getAlumniNetwork = async (req, res) => {
  try {
    const { search, graduationYear, location } = req.query;
    
    let query = {};
    
    // Build search query
    if (search) {
      query.$or = [
        { 'personalInfo.firstName': { $regex: search, $options: 'i' } },
        { 'personalInfo.lastName': { $regex: search, $options: 'i' } }
      ];
    }
    
    if (graduationYear) {
      query['academicInfo.graduationYear'] = parseInt(graduationYear);
    }
    
    if (location) {
      query['personalInfo.location'] = { $regex: location, $options: 'i' };
    }

    const alumni = await Alumni.find(query)
      .populate('userId', 'email')
      .sort({ 'academicInfo.graduationYear': -1 });

    res.render('alumni/network', {
      title: 'Alumni Network',
      user: req.user,
      alumni,
      filters: { search, graduationYear, location }
    });
  } catch (error) {
    console.error('Network error:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load alumni network',
      user: req.user
    });
  }
};