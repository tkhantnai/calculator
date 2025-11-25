const mongoose = require('mongoose');

const workoutVideoSchema = new mongoose.Schema(
  {
    youtubeId: { type: String, required: true },
    title: { type: String, required: true },
    description: String,
    thumbnailUrl: String,
    tags: { type: [String], default: [] },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    durationSeconds: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model('WorkoutVideo', workoutVideoSchema);
