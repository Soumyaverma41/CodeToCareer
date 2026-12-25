import express from 'express';
import { CompanyProcess } from '../models/CompanyProcess.js';
import { auth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET all companies (public / student Company Guides view)
router.get('/', async (req, res) => {
  try {
    const companies = await CompanyProcess.find().sort({ createdAt: -1 });
    res.json(companies.map(c => c.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch companies', error: err.message });
  }
});

// GET ONLY company guides created by the logged-in recruiter
router.get('/mine', auth, requireAdmin, async (req, res) => {
  try {
    const companies = await CompanyProcess.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json(companies.map(c => c.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch recruiter company guides', error: err.message });
  }
});

// POST add company guide (Recruiter only)
router.post('/', auth, requireAdmin, async (req, res) => {
  try {
    const data = { ...req.body };
    delete data.id;
    delete data._id;

    const newComp = new CompanyProcess({
      ...data,
      createdBy: req.user._id
    });
    await newComp.save();
    res.status(201).json(newComp.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Failed to add company guide', error: err.message });
  }
});

// DELETE company guide (Recruiter can only delete their own company guide)
router.delete('/:id', auth, requireAdmin, async (req, res) => {
  try {
    const comp = await CompanyProcess.findById(req.params.id);
    if (!comp) return res.status(404).json({ message: 'Company guide not found' });

    if (comp.createdBy && comp.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: you can only delete your own company guides' });
    }

    await comp.deleteOne();
    res.json({ message: 'Company guide removed successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete company guide', error: err.message });
  }
});

export default router;
