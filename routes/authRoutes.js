const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');

router.post('/login', controller.login);
router.get('/profile', controller.profile);
router.get('/logout', controller.logout);

router.get('/sync', controller.sync);
router.get('/async', controller.async);

module.exports = router;