import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ onLogout }) => {
    return (
        <div className="sidebar">
            <h2>Hospital Admin</h2>
            <nav>
                <Link to="/">Dashboard</Link>
                <Link to="/doctors">Doctors</Link>
                <Link to="/patients">Patients</Link>
            </nav>
            <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
    );
};

export default Sidebar;
