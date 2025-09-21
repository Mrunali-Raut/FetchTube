const axios = require('axios');
const Video = require('../models/video');

// Fetch and store videos manually
const fetchAndStoreVideos = async (req, res) => {
  const query = req.query.q || 'cricket'; // default query
  try {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        q: query,
        key: process.env.YOUTUBE_API_KEY,
        maxResults: 5
      }
    });

    for (let item of response.data.items) {
      const videoData = {
        videoId: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        publishedAt: item.snippet.publishedAt,
        thumbnail: item.snippet.thumbnails.default.url,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        searchQuery: query
      };

      await Video.updateOne({ videoId: videoData.videoId }, videoData, { upsert: true });
    }

    res.json({ message: `Fetched and stored videos for query: ${query}` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all videos
const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ publishedAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search videos
const searchVideos = async (req, res) => {
  const keyword = req.query.q;
  try {
    const videos = await Video.find({ $text: { $search: keyword } }).sort({ publishedAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { fetchAndStoreVideos, getVideos, searchVideos };
