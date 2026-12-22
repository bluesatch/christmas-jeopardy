const router = require('express').Router();
const ctrl = require('../controllers/leaderboardController');

router.get('/', ctrl.getTopScores);

module.exports = router;
