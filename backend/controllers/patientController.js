const Patient = require('../models/Patient');

const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find({}).populate('doctor', 'name consultationFees');
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const registerPatient = async (req, res) => {
    const { name, email, age, doctor, appointmentDate, appointmentTime } = req.body;
    try {
        const patient = await Patient.create({
            name, email, age, doctor, appointmentDate, appointmentTime
        });
        res.status(201).json(patient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updatePaymentStatus = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (patient) {
            patient.status = 'Paid';
            const updatedPatient = await patient.save();
            res.json(updatedPatient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPatients, registerPatient, updatePaymentStatus };
