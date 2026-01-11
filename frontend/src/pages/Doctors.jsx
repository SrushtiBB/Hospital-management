import React, { useState } from 'react';
import DoctorList from '../../../doctor/DoctorList';
import AddDoctor from '../../../doctor/AddDoctor';

const Doctors = () => {
    const [refreshKey, setRefreshKey] = useState(0);

    return (
        <div className="page-container">
            <h1>Doctor Management</h1>
            <AddDoctor onDoctorAdded={() => setRefreshKey(k => k + 1)} />
            <br />
            <DoctorList key={refreshKey} />
        </div>
    );
};

export default Doctors;
