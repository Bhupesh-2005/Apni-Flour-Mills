const Dealer = require('../models/Dealer');
const asyncHandler = require('express-async-handler');

// @desc    Register a new dealer inquiry
// @route   POST /api/dealers
// @access  Public
const registerDealer = asyncHandler(async (req, res) => {
    const { name, businessName, email, phone, city, message } = req.body;

    const dealer = await Dealer.create({
        name,
        businessName,
        email,
        phone,
        city,
        message,
    });

    if (dealer) {
        res.status(201).json({
            _id: dealer._id,
            name: dealer.name,
            message: 'Inquiry received successfully',
        });
    } else {
        res.status(400);
        throw new Error('Invalid dealer data');
    }
});

module.exports = {
    registerDealer,
};
