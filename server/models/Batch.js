const mongoose = require('mongoose');

const batchSchema = mongoose.Schema({
    batchCode: { type: String, required: true, unique: true },
    millingDate: { type: Date, required: true },
    origin: { type: String, required: true },
    farmerName: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    labReportUrl: { type: String },
}, {
    timestamps: true,
});

const Batch = mongoose.model('Batch', batchSchema);

module.exports = Batch;
