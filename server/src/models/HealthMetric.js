const mongoose = require('mongoose');

const healthMetricSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['heart_rate', 'steps', 'calories_burned', 'calories_intake'], required: true },
    value: { type: Number, required: true },
    metadata: Object,
    timestamp: { type: Date, required: true }
  },
  { timestamps: true }
);

healthMetricSchema.index({ userId: 1, type: 1, timestamp: 1 }, { unique: true });

module.exports = mongoose.model('HealthMetric', healthMetricSchema);
