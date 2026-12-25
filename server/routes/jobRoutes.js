import express from 'express';
import { Job } from '../models/Job.js';
import { auth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET all jobs (public/student portal view)
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json(jobs.map(j => j.toJSON()));
  } catch (err) {
    res.status(500).json({
      message: 'Failed to fetch jobs',
      error: err.message
    });
  }
});

// GET ONLY jobs posted by the currently logged-in recruiter
router.get('/mine', auth, requireAdmin, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs.map(j => j.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch recruiter jobs', error: err.message });
  }
});

// GET single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Error fetching job', error: err.message });
  }
});

// POST create job (Recruiter only, stamped with postedBy = req.user._id)
router.post('/', auth, requireAdmin, async (req, res) => {
  try {
    const jobData = { ...req.body };
    delete jobData.id;
    delete jobData._id;

    const newJob = new Job({
      ...jobData,
      company: jobData.company || req.user.company || req.user.college || 'Company',
      postedBy: req.user._id
    });
    await newJob.save();
    res.status(201).json(newJob.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Failed to create job', error: err.message });
  }
});

// DELETE job (Recruiter can only delete their own posted job)
router.delete('/:id', auth, requireAdmin, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    if (!job.postedBy || job.postedBy.toString() !== req.user._id.toString()) {
  return res.status(403).json({
    message: 'Forbidden: you can only delete jobs you posted'
  });
}

    await job.deleteOne();
    res.json({ message: 'Job successfully deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete job', error: err.message });
  }
});

export default router;
