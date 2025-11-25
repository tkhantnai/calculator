const mongoose = require('mongoose');

const workoutCompletionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'WorkoutVideo', required: true },
    completedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

workoutCompletionSchema.index({ userId: 1, completedAt: 1 });

module.exports = mongoose.model('WorkoutCompletion', workoutCompletionSchema);
