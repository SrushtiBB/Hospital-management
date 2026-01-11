import React, { useState } from 'react';
import PatientList from '../../../patient/PatientList';
import PatientRegister from '../../../patient/PatientRegister';

const Patients = () => {
    const [refreshKey, setRefreshKey] = useState(0);

    return (
        <div className="page-container">
            <h1>Patient Management</h1>
            <PatientRegister onPatientAdded={() => setRefreshKey(k => k + 1)} />
            <br />
            <PatientList key={refreshKey} />
        </div>
    );
};

export default Patients;
