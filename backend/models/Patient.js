const mongoose = require('mongoose');

const patientSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    age: { type: Number, required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointmentDate: { type: String, required: true }, // Keeping as string for simplicity to match form
    appointmentTime: { type: String, required: true },
    status: { type: String, enum: ['Unpaid', 'Paid'], default: 'Unpaid' }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Patient', patientSchema);
