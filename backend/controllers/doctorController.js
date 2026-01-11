const Doctor = require('../models/Doctor');

// Pre-seed doctors if empty
const seedDoctors = async () => {
    try {
        const count = await Doctor.countDocuments();
        if (count === 0) {
            const doctors = [
                { name: 'Dr. John Doe', email: 'john@example.com', specialization: 'Cardiology', consultationFees: 500, isPreRegistered: true },
                { name: 'Dr. Jane Smith', email: 'jane@example.com', specialization: 'Dermatology', consultationFees: 400, isPreRegistered: true },
                { name: 'Dr. Emily Davis', email: 'emily@example.com', specialization: 'Neurology', consultationFees: 600, isPreRegistered: true },
                { name: 'Dr. Michael Brown', email: 'michael@example.com', specialization: 'Pediatrics', consultationFees: 300, isPreRegistered: true }
            ];
            await Doctor.insertMany(doctors);
            console.log('Doctors Seeded');
        }
    } catch (error) {
        console.error('Seeding error:', error);
    }
};
// Call seeding on import (simplified for this project)
seedDoctors();

const getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find({});
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addDoctor = async (req, res) => {
    const { name, email, specialization, consultationFees } = req.body;
    try {
        const doctor = await Doctor.create({
            name, email, specialization, consultationFees, isPreRegistered: false
        });
        res.status(201).json(doctor);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (doctor) {
            if (doctor.isPreRegistered) {
                res.status(400).json({ message: 'Cannot delete pre-registered doctor' });
            } else {
                await doctor.deleteOne();
                res.json({ message: 'Doctor removed' });
            }
        } else {
            res.status(404).json({ message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDoctors, addDoctor, deleteDoctor };
