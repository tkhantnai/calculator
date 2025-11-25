const CONDITION_VIDEO_MAP = {
  knee_pain: ['abcd1234', 'lowImpactKneeFriendly'],
  hypertension: ['cardioSafe001'],
  lower_back_pain: ['coreStability101']
};

const baseVideos = [
  { youtubeId: 'generalWarmup', title: 'General Warmup', tags: ['low_impact'] },
  { youtubeId: 'fullBody10', title: 'Full Body 10-min', tags: ['beginner'] }
];

const videosForTags = (tags = []) => {
  const ids = new Set();
  tags.forEach((tag) => (CONDITION_VIDEO_MAP[tag] || []).forEach((id) => ids.add(id)));
  return [...ids];
};

module.exports = { CONDITION_VIDEO_MAP, baseVideos, videosForTags };
