const express = require('express');
const HealthMetric = require('../models/HealthMetric');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/metrics/bulk', auth, async (req, res) => {
  const metrics = (req.body.metrics || []).map((metric) => ({ ...metric, userId: req.userId }));
  const ops = metrics.map((doc) => ({ updateOne: { filter: { userId: doc.userId, type: doc.type, timestamp: doc.timestamp }, update: { $set: doc }, upsert: true } }));
  if (!ops.length) return res.json({ inserted: 0 });
  const result = await HealthMetric.bulkWrite(ops, { ordered: false });
  res.json({ inserted: result.upsertedCount, modified: result.modifiedCount });
});

router.post('/calories-intake', auth, async (req, res) => {
  const { calories, name, description, timestamp } = req.body;
  const metric = await HealthMetric.create({
    userId: req.userId,
    type: 'calories_intake',
    value: calories,
    metadata: { name, description },
    timestamp: timestamp || new Date()
  });
  res.json(metric);
});

router.get('/dashboard', auth, async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const now = new Date();
  const [latestHeart, steps, burned, intake] = await Promise.all([
    HealthMetric.findOne({ userId: req.userId, type: 'heart_rate' }).sort({ timestamp: -1 }).lean(),
    HealthMetric.aggregate([
      { $match: { userId: req.userId, type: 'steps', timestamp: { $gte: today } } },
      { $group: { _id: null, total: { $sum: '$value' } } }
    ]),
    HealthMetric.aggregate([
      { $match: { userId: req.userId, type: 'calories_burned', timestamp: { $gte: today } } },
      { $group: { _id: null, total: { $sum: '$value' } } }
    ]),
    HealthMetric.aggregate([
      { $match: { userId: req.userId, type: 'calories_intake', timestamp: { $gte: today } } },
      { $group: { _id: null, total: { $sum: '$value' } } }
    ])
  ]);
  res.json({
    heartRate: latestHeart?.value || 0,
    stepsToday: steps[0]?.total || 0,
    caloriesBurnedToday: burned[0]?.total || 0,
    caloriesIntakeToday: intake[0]?.total || 0,
    asOf: now
  });
});

router.get('/metrics', auth, async (req, res) => {
  const { type, range = '7d' } = req.query;
  const days = Number(range.replace('d', '')) || 7;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const metrics = await HealthMetric.find({ userId: req.userId, type, timestamp: { $gte: since } }).sort({ timestamp: 1 }).lean();
  res.json(metrics);
});

module.exports = router;
