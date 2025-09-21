const express = require('express');
const router = express.Router();
const { fetchAndStoreVideos, getVideos, searchVideos } = require('../controllers/videoController');

router.get('/fetch', fetchAndStoreVideos);   // Manually fetch videos
router.get('/', getVideos);                  // Get all videos
router.get('/search', searchVideos);         // Search videos

module.exports = router;
