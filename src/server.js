require('dotenv').config();
const express = require('express');
const connectDB = require('./db');
const videoRoutes = require('./routes/videoRoutes');

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/videos', videoRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('FetchTube backend is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
