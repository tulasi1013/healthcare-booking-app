import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Doctor, Appointment } from './types';
import { DoctorList } from './components/DoctorList';
import { DoctorProfile } from './components/DoctorProfile';
import { AppProvider, useAppContext } from './context/AppContext';
import { format } from 'date-fns';

const AppContent = () => {
  const { doctors, selectedDoctor, setSelectedDoctor, bookAppointment } = useAppContext();
  const navigate = useNavigate();
  const { doctorId } = useParams<{ doctorId: string }>();

  const handleBookAppointment = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    navigate(`/doctors/${doctor.id}`);
  };

  const handleBackToDoctors = () => {
    setSelectedDoctor(null);
    navigate('/');
  };

  const handleAppointmentSubmit = (data: { patientName: string; patientEmail: string; date: string; time: string }) => {
    bookAppointment({
      ...data,
      doctorId: selectedDoctor?.id || '',
    });
    
    // Show success message
    alert(`Appointment booked successfully!\n\n` +
          `Doctor: Dr. ${selectedDoctor?.name}\n` +
          `Date: ${format(new Date(data.date), 'EEEE, MMMM d, yyyy')}\n` +
          `Time: ${data.time}\n` +
          `Patient: ${data.patientName}\n` +
          `Email: ${data.patientEmail}`);
    
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Healthcare Booking</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Routes>
          <Route
            path="/"
            element={<DoctorList doctors={doctors} onBookAppointment={handleBookAppointment} />}
          />
          <Route
            path="/doctors/:doctorId"
            element={
              selectedDoctor ? (
                <DoctorProfile
                  doctor={selectedDoctor}
                  onBack={handleBackToDoctors}
                  onBookAppointment={handleAppointmentSubmit}
                />
              ) : (
                <div>Loading doctor information...</div>
              )
            }
          />
          <Route
            path="*"
            element={
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">404 - Page Not Found</h2>
                <button
                  onClick={() => navigate('/')}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Back to Home
                </button>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 overflow-hidden sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Healthcare Booking App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </Router>
  );
};

export default App;
