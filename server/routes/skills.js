import express from 'express';
import Skill from '../models/Skill.js';

const router = express.Router();

// List with filters
router.get('/', async (req, res) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (q) filter.name = { $regex: q, $options: 'i' };
    const skills = await Skill.find(filter).sort({ createdAt: -1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch skills', detail: err.message });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const { name, category, emoji = '📚', progress = 0 } = req.body;
    if (!name || !category) return res.status(400).json({ error: 'name and category are required' });
    const skill = await Skill.create({ name, category, emoji, progress });
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create skill', detail: err.message });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ error: 'Not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read skill', detail: err.message });
  }
});

// Update (replace)
router.put('/:id', async (req, res) => {
  try {
    const { name, category, emoji, progress, streak } = req.body;
    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      { name, category, emoji, progress, streak },
      { new: true, runValidators: true }
    );
    if (!skill) return res.status(404).json({ error: 'Not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update skill', detail: err.message });
  }
});

// Increment streak
router.patch('/:id/increment-streak', async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      { $inc: { streak: 1 } },
      { new: true }
    );
    if (!skill) return res.status(404).json({ error: 'Not found' });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: 'Failed to increment streak', detail: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete skill', detail: err.message });
  }
});

export default router;
