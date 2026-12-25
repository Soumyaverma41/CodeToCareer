import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { auth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from environment variables");
}
// Register
router.post('/register', async (req, res) => {
  try {
    const {
      email,
      password,
      name,
      role,
      college,
      company,
      degree,
      branch,
      gradYear,
      cgpa,
      phone,
      skills,
      targetRoles,
      resumeName,
      resumeUrl,
      portfolioUrl
    } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ message: 'Account with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const isAdmin = false; // Default to false; can be set based on your logic or request data
    const orgName = isAdmin
      ? (company || college || 'Company Hiring Division')
      : (college || 'Engineering University');

    const newUser = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: isAdmin ? 'admin' : 'candidate',
      avatarUrl: `https://images.unsplash.com/photo-${isAdmin ? '1534528741775-53994a69daeb' : '1535713875002-d1d0cf377fde'}?w=100&h=100&fit=crop`,
      college: orgName,
      company: isAdmin ? orgName : '',
      degree: degree || (isAdmin ? 'HR / Management' : 'B.Tech'),
      branch: branch || (isAdmin ? 'Technical Recruitment' : 'Computer Science'),
      gradYear: gradYear || (isAdmin ? 'Recruiter' : '2026'),
      cgpa: cgpa || '8.5',
      phone: phone || '',
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : []),
      targetRoles: Array.isArray(targetRoles) ? targetRoles : (targetRoles ? targetRoles.split(',').map(s => s.trim()).filter(Boolean) : []),
      resumeName: resumeName || '',
      resumeUrl: resumeUrl || '',
      portfolioUrl: portfolioUrl || ''
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: newUser.toJSON()
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: user.toJSON()
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

// Get current authenticated user
router.get('/me', auth, async (req, res) => {
  res.json({ user: req.user.toJSON() });
});

// Get ONLY candidates who applied to THIS recruiter's jobs / company
router.get('/candidates', auth, requireAdmin, async (req, res) => {
  try {
    const myJobs = await Job.find({ postedBy: req.user._id }).select('_id');
    const myJobIds = myJobs.map(j => j._id.toString());

    const myApps = await Application.find({
      $or: [
        { recruiterId: req.user._id },
        ...(myJobIds.length > 0 ? [{ jobId: { $in: myJobIds } }] : [])
      ]
    }).select('email');

    const emails = [...new Set(myApps.map(a => a.email.toLowerCase()))];
    if (emails.length === 0) {
      return res.json([]);
    }

    const candidates = await User.find({ email: { $in: emails } })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json(candidates.map(u => u.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch company candidates', error: err.message });
  }
});

// Update DSA Solved list
router.post('/dsa/solved', auth, async (req, res) => {
  try {
    const { problemId } = req.body;
    const user = req.user;
    const index = user.solvedDsaIds.indexOf(problemId);
    if (index > -1) {
      user.solvedDsaIds.splice(index, 1);
    } else {
      user.solvedDsaIds.push(problemId);
    }
    await user.save();
    res.json({ solvedDsaIds: user.solvedDsaIds });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update solved DSA status', error: err.message });
  }
});

// Update DSA Bookmarked list
router.post('/dsa/bookmark', auth, async (req, res) => {
  try {
    const { problemId } = req.body;
    const user = req.user;
    const index = user.bookmarkedDsaIds.indexOf(problemId);
    if (index > -1) {
      user.bookmarkedDsaIds.splice(index, 1);
    } else {
      user.bookmarkedDsaIds.push(problemId);
    }
    await user.save();
    res.json({ bookmarkedDsaIds: user.bookmarkedDsaIds });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update bookmarked DSA status', error: err.message });
  }
});

// Save DSA Note
router.post('/dsa/note', auth, async (req, res) => {
  try {
    const { problemId, note } = req.body;
    const user = req.user;
    user.dsaNotes.set(problemId, note);
    await user.save();
    res.json({ dsaNotes: Object.fromEntries(user.dsaNotes) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save note', error: err.message });
  }
});

// Toggle Save Job
router.post('/jobs/save', auth, async (req, res) => {
  try {
    const { jobId } = req.body;
    const user = req.user;
    const index = user.savedJobIds.indexOf(jobId);
    if (index > -1) {
      user.savedJobIds.splice(index, 1);
    } else {
      user.savedJobIds.push(jobId);
    }
    await user.save();
    res.json({ savedJobIds: user.savedJobIds });
  } catch (err) {
    res.status(500).json({ message: 'Failed to toggle saved job', error: err.message });
  }
});

export default router;
