import express from 'express';
import Application from '../models/application.js'; // match filename case
const router = express.Router();

// GET applications with optional filters
router.get('/', async (req, res) => {
  try {
    const { q, role, status, minExp, maxExp } = req.query;
    let filter = {};
    if (q) filter.name = { $regex: q, $options: 'i' };
    if (role) filter.role = role;
    if (status) filter.status = status;
    if (minExp) filter.experienceYears = { ...filter.experienceYears, $gte: Number(minExp) };
    if (maxExp) filter.experienceYears = { ...filter.experienceYears, $lte: Number(maxExp) };

    const apps = await Application.find(filter).sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new application
router.post('/', async (req, res) => {
  try {
    const app = new Application(req.body);
    await app.save();
    res.json(app);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH update status or fields
router.patch('/:id', async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(app);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;