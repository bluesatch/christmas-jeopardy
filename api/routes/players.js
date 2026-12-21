const router = require('express').Router();
const ctrl = require('../controllers/playersController');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.post('/find-or-create', ctrl.getOrCreate);

module.exports = router;
