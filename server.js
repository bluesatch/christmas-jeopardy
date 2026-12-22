require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/players', require('./api/routes/players'));
app.use('/api/categories', require('./api/routes/categories'));
app.use('/api/games', require('./api/routes/games'));
app.use('/api/final-jeopardy', require('./api/routes/finalJeopardy'));
app.use('/api/leaderboard', require('./api/routes/leaderboard'));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Christmas Jeopardy server running on http://localhost:${PORT}`);
});
