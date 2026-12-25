import express from 'express';
import { Application } from '../models/Application.js';
import { Job } from '../models/Job.js';
import { auth, optionalAuth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET applications scoped strictly to the authenticated user:
// - Recruiter: ONLY applications for jobs this recruiter posted
// - Student: ONLY applications submitted by this student
router.get('/mine', auth, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const myJobs = await Job.find({ postedBy: req.user._id }).select('_id');
      const myJobIds = myJobs.map(j => j._id.toString());

      const apps = await Application.find({
        $or: [
          { recruiterId: req.user._id },
          ...(myJobIds.length > 0 ? [{ jobId: { $in: myJobIds } }] : [])
        ]
      }).sort({ createdAt: -1 });

      return res.json(apps.map(a => a.toJSON()));
    }

    const apps = await Application.find({
      $or: [
        { applicantUserId: req.user._id },
        { email: req.user.email.toLowerCase() }
      ]
    }).sort({ createdAt: -1 });

    res.json(apps.map(a => a.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch applications', error: err.message });
  }
});

// POST submit application (resolves owning recruiter from the Job document)
router.post('/', optionalAuth, async (req, res) => {
  try {
    const { jobId, applicantName, email } = req.body;
    if (!jobId || !applicantName || !email) {
      return res.status(400).json({ message: 'jobId, applicantName, and email are required' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job listing not found' });
    }

    const applicantEmail = email.toLowerCase().trim();
    const existing = await Application.findOne({ jobId: job._id.toString(), email: applicantEmail });
    if (existing) {
      return res.status(400).json({ message: 'You have already applied to this position' });
    }

    const newApp = new Application({
  jobId: job._id.toString(),
  jobTitle: job.title,
  company: job.company,
  location: job.location,
  recruiterId: job.postedBy || undefined,
  applicantUserId: req.user?._id,
  applicantName: applicantName.trim(),
  email: applicantEmail,
  phone: req.body.phone || '',
  resumeName: req.body.resumeName || 'Resume.pdf',
  portfolioUrl: req.body.portfolioUrl || '',
  applicantDegree: req.body.applicantDegree || 'B.Tech',
  applicantCgpa: req.body.applicantCgpa || '8.5',
  appliedDate: new Date().toLocaleDateString('en-IN'),
  status: 'Applied'
});

    await newApp.save();
    res.status(201).json(newApp.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit application', error: err.message });
  }
});

// PATCH update application status & recruiter notes (Recruiter only, must own the job/application)
router.patch('/:id/status', auth, requireAdmin, async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });

    let ownsApp = app.recruiterId && app.recruiterId.toString() === req.user._id.toString();
    if (!ownsApp && app.jobId) {
      const job = await Job.findById(app.jobId);
      if (job && job.postedBy && job.postedBy.toString() === req.user._id.toString()) {
        ownsApp = true;
      }
    }

    if (!ownsApp) {
      return res.status(403).json({ message: 'Forbidden: you can only update applicants for your own company jobs' });
    }

    const { status, recruiterNotes } = req.body;
    const allowedStatuses = [
  'Applied',
  'Reviewing',
  'Interview Round',
  'Offer',
  'Archived'
];

if (status && !allowedStatuses.includes(status)) {
  return res.status(400).json({
    message: 'Invalid application status'
  });
}
    if (status) app.status = status;
    if (recruiterNotes !== undefined) app.recruiterNotes = recruiterNotes;

    await app.save();
    res.json(app.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Failed to update application status', error: err.message });
  }
});

export default router;
