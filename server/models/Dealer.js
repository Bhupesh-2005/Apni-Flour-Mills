const mongoose = require('mongoose');

const dealerSchema = mongoose.Schema({
    name: { type: String, required: true },
    businessName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    message: { type: String },
}, {
    timestamps: true,
});

const Dealer = mongoose.model('Dealer', dealerSchema);

module.exports = Dealer;
