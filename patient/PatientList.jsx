import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PatientList = () => {
    const [patients, setPatients] = useState([]);

    const fetchPatients = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/patients`);
            setPatients(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    const handlePayment = async (id) => {
        try {
            await axios.patch(`${import.meta.env.VITE_API_URL}/api/patients/${id}/pay`);
            setPatients(patients.map(p => p._id === id ? { ...p, status: 'Paid' } : p));
            alert('Payment Successful');
        } catch (err) {
            alert('Payment Failed');
        }
    };

    return (
        <div className="card">
            <h2>Patients List</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Doctor</th>
                        <th>Appt Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.map(p => (
                        <tr key={p._id}>
                            <td>{p.name}</td>
                            <td>{p.doctor ? p.doctor.name : 'Unknown'}</td>
                            <td>{new Date(p.appointmentDate).toLocaleDateString()} {p.appointmentTime}</td>
                            <td>{p.status}</td>
                            <td>
                                <button
                                    onClick={() => handlePayment(p._id)}
                                    disabled={p.status === 'Paid'}
                                    className={p.status === 'Paid' ? 'btn-disabled' : 'btn-success'}
                                >
                                    {p.status === 'Paid' ? 'Paid' : 'Pay Now'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PatientList;
