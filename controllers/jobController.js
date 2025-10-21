const Job = require('../models/job');
const Alumni = require('../models/alumni');

// @desc    Show all jobs
// @route   GET /jobs
exports.getJobs = async (req, res) => {
  try {
    const { search, experienceLevel, location } = req.query;
    
    let query = { status: 'active' };
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (experienceLevel) {
      query.experienceLevel = experienceLevel;
    }
    
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const jobs = await Job.find(query)
      .populate('postedBy', 'email')
      .sort({ postedDate: -1 });

    res.render('jobs/list', {
      title: 'Job Opportunities',
      user: req.user,
      jobs,
      filters: { search, experienceLevel, location }
    });
  } catch (error) {
    console.error('Jobs error:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load jobs',
      user: req.user
    });
  }
};

// @desc    Show single job
// @route   GET /jobs/:id
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'email');

    if (!job) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Job not found',
        user: req.user
      });
    }

    // Check if user already applied
    const alumni = await Alumni.findOne({ userId: req.user._id });
    const hasApplied = job.applications.some(
      app => app.alumniId.toString() === alumni._id.toString()
    );

    res.render('jobs/details', {
      title: job.title,
      user: req.user,
      job,
      hasApplied
    });
  } catch (error) {
    console.error('Job details error:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load job details',
      user: req.user
    });
  }
};

// @desc    Apply for job
// @route   POST /jobs/:id/apply
exports.applyForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      req.session.errors = ['Job not found'];
      return res.redirect('/jobs');
    }

    const alumni = await Alumni.findOne({ userId: req.user._id });
    
    // Check if already applied
    const hasApplied = job.applications.some(
      app => app.alumniId.toString() === alumni._id.toString()
    );

    if (hasApplied) {
      req.session.errors = ['You have already applied for this job'];
      return res.redirect(`/jobs/${job._id}`);
    }

    // Add application
    job.applications.push({
      alumniId: alumni._id,
      appliedDate: Date.now(),
      status: 'pending'
    });

    await job.save();

    req.session.success = 'Application submitted successfully!';
    res.redirect(`/jobs/${job._id}`);
  } catch (error) {
    console.error('Apply error:', error);
    req.session.errors = ['Failed to apply for job'];
    res.redirect(`/jobs/${req.params.id}`);
  }
};

// @desc    Show create job form (for employers/staff)
// @route   GET /jobs/new
exports.getCreateJob = (req, res) => {
  const errors = req.session.errors || [];
  req.session.errors = null;
  
  res.render('jobs/create', {
    title: 'Post New Job',
    user: req.user,
    errors
  });
};

// @desc    Create new job
// @route   POST /jobs/new
exports.createJob = async (req, res) => {
  try {
    const jobData = {
      postedBy: req.user._id,
      title: req.body.title,
      company: req.body.company,
      description: req.body.description,
      requiredSkills: req.body.requiredSkills ? req.body.requiredSkills.split(',').map(s => s.trim()) : [],
      experienceLevel: req.body.experienceLevel,
      location: req.body.location,
      salaryRange: req.body.salaryRange,
      applicationDeadline: req.body.applicationDeadline
    };

    await Job.create(jobData);

    req.session.success = 'Job posted successfully!';
    res.redirect('/jobs');
  } catch (error) {
    console.error('Create job error:', error);
    req.session.errors = ['Failed to create job posting'];
    res.redirect('/jobs/new');
  }
};