import express from 'express';
import { AptitudeQuestion } from '../models/AptitudeQuestion.js';
import { auth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET all aptitude questions (students & public quiz)
router.get('/', async (req, res) => {
  try {
    const questions = await AptitudeQuestion.find().sort({ createdAt: -1 });
    res.json(questions.map(q => q.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch aptitude questions', error: err.message });
  }
});

// GET ONLY aptitude questions added by the logged-in recruiter
router.get('/mine', auth, requireAdmin, async (req, res) => {
  try {
    const questions = await AptitudeQuestion.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json(questions.map(q => q.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch recruiter aptitude questions', error: err.message });
  }
});

// POST add new question (Recruiter only)
router.post('/', auth, requireAdmin, async (req, res) => {
  try {
    const data = { ...req.body };
    delete data.id;
    delete data._id;

    const newQ = new AptitudeQuestion({
      ...data,
      createdBy: req.user._id
    });
    await newQ.save();
    res.status(201).json(newQ.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Failed to add aptitude question', error: err.message });
  }
});

// DELETE question (Recruiter can only delete their own question)
router.delete('/:id', auth, requireAdmin, async (req, res) => {
  try {
    const q = await AptitudeQuestion.findById(req.params.id);
    if (!q) return res.status(404).json({ message: 'Question not found' });

    if (q.createdBy && q.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: you can only delete questions you created' });
    }

    await q.deleteOne();
    res.json({ message: 'Question deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete question', error: err.message });
  }
});

export default router;
