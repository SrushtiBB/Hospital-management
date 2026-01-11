import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [stats, setStats] = useState({ doctors: 0, patients: 0, paid: 0, unpaid: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const docs = await axios.get(`${import.meta.env.VITE_API_URL}/api/doctors`);
                const pats = await axios.get(`${import.meta.env.VITE_API_URL}/api/patients`);
                const paid = pats.data.filter(p => p.status === 'Paid').length;
                setStats({
                    doctors: docs.data.length,
                    patients: pats.data.length,
                    paid,
                    unpaid: pats.data.length - paid
                });
            } catch (error) {
                console.error("Failed to load stats", error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <div className="stats-grid">
                <div className="stat-card"><h3>Total Doctors</h3><p>{stats.doctors}</p></div>
                <div className="stat-card"><h3>Total Patients</h3><p>{stats.patients}</p></div>
                <div className="stat-card success"><h3>Paid Patients</h3><p>{stats.paid}</p></div>
                <div className="stat-card warning"><h3>Unpaid Patients</h3><p>{stats.unpaid}</p></div>
            </div>
        </div>
    );
};

export default Dashboard;
