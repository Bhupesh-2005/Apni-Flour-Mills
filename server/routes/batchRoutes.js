const express = require('express');
const router = express.Router();
const { getBatchByCode } = require('../controllers/batchController');

router.route('/:code').get(getBatchByCode);

module.exports = router;
