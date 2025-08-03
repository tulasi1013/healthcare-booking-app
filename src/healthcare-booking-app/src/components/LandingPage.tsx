import React from 'react';

const doctors = [
  {
    id: 1,
    name: 'Dr. John Doe',
    specialization: 'Cardiologist',
    image: 'path/to/image1.jpg',
    available: true,
  },
  {
    id: 2,
    name: 'Dr. Jane Smith',
    specialization: 'Dermatologist',
    image: 'path/to/image2.jpg',
    available: false,
  },
  // Add more doctor objects as needed
];

const LandingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="landing-page">
      <h1>Welcome to the Healthcare Appointment Booking</h1>
      <input
        type="text"
        placeholder="Search for doctors..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <div className="doctor-list">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="doctor-card">
            <img src={doctor.image} alt={doctor.name} />
            <h2>{doctor.name}</h2>
            <p>{doctor.specialization}</p>
            <p>{doctor.available ? 'Available' : 'Not Available'}</p>
            <button>View Profile</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;