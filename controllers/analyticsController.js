const Alumni = require('../models/alumni');
const Job = require('../models/job');

// @desc    Show analytics dashboard (for staff)
// @route   GET /analytics
exports.getAnalyticsDashboard = async (req, res) => {
  try {
    // Get total alumni count
    const totalAlumni = await Alumni.countDocuments();
    
    // Get employment statistics
    const employmentStats = await Alumni.aggregate([
      {
        $group: {
          _id: '$currentEmployment.status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Calculate employment rate
    const employed = employmentStats.find(s => s._id === 'Employed')?.count || 0;
    const freelance = employmentStats.find(s => s._id === 'Freelance / Gigs')?.count || 0;
    const employmentRate = totalAlumni > 0 
      ? (((employed + freelance) / totalAlumni) * 100).toFixed(1) 
      : 0;
    
    // Get skills distribution
    const skillsData = await Alumni.aggregate([
      { $unwind: '$skills' },
      {
        $group: {
          _id: '$skills.skillName',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    // Get graduation year distribution
    const graduationData = await Alumni.aggregate([
      {
        $group: {
          _id: '$academicInfo.graduationYear',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } }
    ]);
    
    // Get active jobs count
    const activeJobs = await Job.countDocuments({ status: 'active' });
    
    res.render('analytics/dashboard', {
      title: 'Analytics Dashboard',
      user: req.user,
      totalAlumni,
      employmentRate,
      employmentStats,
      skillsData,
      graduationData,
      activeJobs
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load analytics',
      user: req.user
    });
  }
};