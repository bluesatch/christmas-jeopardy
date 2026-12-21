const router = require('express').Router();
const ctrl = require('../controllers/finalJeopardyController');

router.get('/', ctrl.getAll);
router.get('/random', ctrl.getRandom);

module.exports = router;
