const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.userId).lean();
  res.json(user);
});

router.patch('/me', auth, async (req, res) => {
  const updates = (({ name, age, height, weight, gender }) => ({ name, age, height, weight, gender }))(req.body);
  const user = await User.findByIdAndUpdate(req.userId, updates, { new: true }).lean();
  res.json(user);
});

router.patch('/me/tags', auth, async (req, res) => {
  const { tags } = req.body;
  const user = await User.findByIdAndUpdate(req.userId, { medicalTags: tags || [] }, { new: true }).lean();
  res.json(user);
});

module.exports = router;
