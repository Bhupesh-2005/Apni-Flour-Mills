const Batch = require('../models/Batch');
const asyncHandler = require('express-async-handler');

// @desc    Get batch details by code
// @route   GET /api/batches/:code
// @access  Public
const getBatchByCode = asyncHandler(async (req, res) => {
    const batch = await Batch.findOne({ batchCode: req.params.code });

    if (batch) {
        res.json(batch);
    } else {
        res.status(404);
        throw new Error('Batch not found');
    }
});

module.exports = {
    getBatchByCode,
};
