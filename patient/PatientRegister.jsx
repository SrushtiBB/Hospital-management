import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PatientRegister = ({ onPatientAdded }) => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctorCost, setSelectedDoctorCost] = useState(0);
    const [formData, setFormData] = useState({
        name: '', email: '', age: '', doctor: '', appointmentDate: '', appointmentTime: ''
    });

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/api/doctors`).then(res => setDoctors(res.data));
    }, []);

    const handleChange = (e) => {
        if (e.target.name === 'doctor') {
            const docId = e.target.value;
            const doc = doctors.find(d => d._id === docId);
            setSelectedDoctorCost(doc ? doc.consultationFees : 0);
        }
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/api/patients`, formData);
            alert('Patient Registered');
            setFormData({ name: '', email: '', age: '', doctor: '', appointmentDate: '', appointmentTime: '' });
            setSelectedDoctorCost(0);
            if (onPatientAdded) onPatientAdded();
        } catch (err) {
            alert('Error registering patient');
        }
    };

    return (
        <div className="card">
            <h3>Register Patient</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Doctor</label>
                    <select name="doctor" value={formData.doctor} onChange={handleChange} required>
                        <option value="">Select Doctor</option>
                        {doctors.map(d => (
                            <option key={d._id} value={d._id}>{d.name} ({d.specialization})</option>
                        ))}
                    </select>
                </div>
                {formData.doctor && <p><strong>Consultation Fee: ${selectedDoctorCost}</strong></p>}

                <div className="form-group">
                    <label>Date</label>
                    <input type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Time</label>
                    <input type="time" name="appointmentTime" value={formData.appointmentTime} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-primary">Register Patient</button>
            </form>
        </div>
    );
};

export default PatientRegister;
