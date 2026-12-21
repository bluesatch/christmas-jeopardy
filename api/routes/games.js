const router = require('express').Router();
const ctrl = require('../controllers/gamesController');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.post('/:id/results', ctrl.recordResult);
router.put('/:id/end', ctrl.endGame);

module.exports = router;
