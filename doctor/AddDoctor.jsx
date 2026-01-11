import React, { useState } from 'react';
import axios from 'axios';

const AddDoctor = ({ onDoctorAdded }) => {
    const [formData, setFormData] = useState({
        name: '', email: '', specialization: '', consultationFees: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/api/doctors`, formData);
            alert('Doctor added successfully');
            setFormData({ name: '', email: '', specialization: '', consultationFees: '' });
            if (onDoctorAdded) onDoctorAdded();
        } catch (err) {
            alert('Error adding doctor');
        }
    };

    return (
        <div className="card">
            <h3>Add New Doctor</h3>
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
                    <label>Specialization</label>
                    <input type="text" name="specialization" value={formData.specialization} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Consultation Fees</label>
                    <input type="number" name="consultationFees" value={formData.consultationFees} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-primary">Add Doctor</button>
            </form>
        </div>
    );
};

export default AddDoctor;
