const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  videoId: { type: String, unique: true },
  title: String,
  description: String,
  publishedAt: Date,
  thumbnail: String,
  url: String,
  searchQuery: String
});

// Text index for search
videoSchema.index({ title: 'text', description: 'text' });

const Video = mongoose.model('Video', videoSchema);
module.exports = Video;
