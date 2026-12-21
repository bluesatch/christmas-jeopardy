const router = require('express').Router();
const ctrl = require('../controllers/categoriesController');

router.get('/', ctrl.getAll);
router.get('/random', ctrl.getRandom);

module.exports = router;
