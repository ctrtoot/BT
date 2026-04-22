const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');

router.get('/search', controller.search);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;