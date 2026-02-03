const express = require('express');
const router = express.Router();
const { registerDealer } = require('../controllers/dealerController');

router.route('/').post(registerDealer);

module.exports = router;
