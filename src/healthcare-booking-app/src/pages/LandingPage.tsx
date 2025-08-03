import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const doctors = [
    {
      id: 1,
      name: 'Dr. John Doe',
      specialization: 'Cardiologist',
      image: 'path/to/image1.jpg',
      availability: 'Available',
    },
    {
      id: 2,
      name: 'Dr. Jane Smith',
      specialization: 'Dermatologist',
      image: 'path/to/image2.jpg',
      availability: 'Unavailable',
    },
    // Add more doctors as needed
  ];

  return (
    <div className="landing-page">
      <h1>Welcome to the Healthcare Appointment Booking</h1>
      <h2>Available Doctors</h2>
      <div className="doctor-list">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="doctor-card">
            <img src={doctor.image} alt={doctor.name} />
            <h3>{doctor.name}</h3>
            <p>Specialization: {doctor.specialization}</p>
            <p>Status: {doctor.availability}</p>
            <Link to={`/doctor/${doctor.id}`} className="book-appointment-button">
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;