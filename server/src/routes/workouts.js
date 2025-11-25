const express = require('express');
const auth = require('../middleware/auth');
const WorkoutVideo = require('../models/WorkoutVideo');
const WorkoutCompletion = require('../models/WorkoutCompletion');
const User = require('../models/User');
const { videosForTags, baseVideos } = require('../utils/recommendations');

const router = express.Router();

router.get('/list', auth, async (req, res) => {
  const { tag } = req.query;
  const query = tag ? { tags: tag } : {};
  const videos = await WorkoutVideo.find(query).lean();
  res.json(videos);
});

router.get('/recommended', auth, async (req, res) => {
  const user = await User.findById(req.userId).lean();
  const recommendedIds = videosForTags(user?.medicalTags || []);
  const videos = await WorkoutVideo.find({ youtubeId: { $in: recommendedIds } }).lean();
  const base = await WorkoutVideo.find({ youtubeId: { $in: baseVideos.map((v) => v.youtubeId) } }).lean();
  res.json({ recommended: videos, base });
});

router.post('/complete', auth, async (req, res) => {
  const { videoId, timestamp } = req.body;
  const completion = await WorkoutCompletion.create({ userId: req.userId, videoId, completedAt: timestamp || new Date() });
  res.json(completion);
});

router.get('/streak', auth, async (req, res) => {
  const completions = await WorkoutCompletion.find({ userId: req.userId }).sort({ completedAt: -1 }).lean();
  let currentStreak = 0;
  let longestStreak = 0;
  let lastDate;
  const seenDays = new Set();
  completions.forEach(({ completedAt }) => {
    const day = new Date(completedAt);
    day.setHours(0, 0, 0, 0);
    if (seenDays.has(day.getTime())) return;
    seenDays.add(day.getTime());
    if (!lastDate) {
      currentStreak = 1;
    } else {
      const diff = (lastDate - day) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        currentStreak += 1;
      } else if (diff > 1) {
        currentStreak = 1;
      }
    }
    longestStreak = Math.max(longestStreak, currentStreak);
    lastDate = day;
  });
  res.json({ currentStreak, longestStreak, lastWorkoutDate: completions[0]?.completedAt || null });
});

module.exports = router;
