import React from 'react';
import AppointmentForm from '../components/AppointmentForm';

const AppointmentPage: React.FC = () => {
    return (
        <div>
            <h1>Book an Appointment</h1>
            <AppointmentForm />
        </div>
    );
};

export default AppointmentPage;