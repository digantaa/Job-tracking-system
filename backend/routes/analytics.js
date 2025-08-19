import express from 'express';
import Application from '../models/application.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const byStage = await Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const byRole = await Application.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);
    const avgExp = await Application.aggregate([
      { $group: { _id: null, avgExperience: { $avg: '$experienceYears' } } }
    ]);

    res.json({
      byStage: byStage.map(x => ({ status: x._id, count: x.count })),
      byRole: byRole.map(x => ({ role: x._id, count: x.count })),
      avgExperience: avgExp[0]?.avgExperience || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
