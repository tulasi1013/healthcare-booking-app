import React from 'react';

const DoctorProfile: React.FC<{ doctor: { name: string; specialization: string; availability: string; image: string; } }> = ({ doctor }) => {
    return (
        <div className="doctor-profile">
            <img src={doctor.image} alt={`${doctor.name}'s profile`} />
            <h2>{doctor.name}</h2>
            <p>Specialization: {doctor.specialization}</p>
            <p>Availability: {doctor.availability}</p>
            <button className="book-appointment">Book Appointment</button>
        </div>
    );
};

export default DoctorProfile;