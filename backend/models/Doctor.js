const mongoose = require('mongoose');

const doctorSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    specialization: { type: String, required: true },
    consultationFees: { type: Number, required: true },
    availability: { type: String, default: 'Available' },
    isPreRegistered: { type: Boolean, default: false }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Doctor', doctorSchema);
