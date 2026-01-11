import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DoctorList = () => {
    const [doctors, setDoctors] = useState([]);
    const [error, setError] = useState('');

    const fetchDoctors = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/doctors`);
            setDoctors(res.data);
        } catch (err) {
            setError('Failed to fetch doctors');
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const handleDelete = async (id, isPreRegistered) => {
        if (isPreRegistered) {
            alert("Cannot delete pre-registered doctor");
            return;
        }
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`${import.meta.env.VITE_API_URL}/api/doctors/${id}`);
                setDoctors(doctors.filter(d => d._id !== id));
                alert('Doctor deleted');
            } catch (err) {
                alert('Failed to delete');
            }
        }
    };

    return (
        <div className="card">
            <h2>Doctors List</h2>
            {error && <p className="error">{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Specialization</th>
                        <th>Fees</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map(doc => (
                        <tr key={doc._id}>
                            <td>{doc.name}</td>
                            <td>{doc.email}</td>
                            <td>{doc.specialization}</td>
                            <td>${doc.consultationFees}</td>
                            <td>
                                {!doc.isPreRegistered && (
                                    <button onClick={() => handleDelete(doc._id, doc.isPreRegistered)} className="btn-danger">Delete</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DoctorList;
