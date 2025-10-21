const express = require('express');
const router = express.Router();
const { 
  getJobs, 
  getJobById, 
  applyForJob,
  getCreateJob,
  createJob
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// Job listing routes
router.get('/', getJobs);
router.get('/new', authorize('employer', 'staff', 'admin'), getCreateJob);
router.post('/new', authorize('employer', 'staff', 'admin'), createJob);

// Single job routes
router.get('/:id', getJobById);
router.post('/:id/apply', authorize('alumni'), applyForJob);

module.exports = router;