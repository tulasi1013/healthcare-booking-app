import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Doctor } from '../types';
import { AppointmentForm } from './AppointmentForm';

interface DoctorProfileProps {
  doctor: Doctor;
  onBack: () => void;
  onBookAppointment: (data: { patientName: string; patientEmail: string; date: string; time: string }) => void;
}

export const DoctorProfile = ({ doctor, onBack, onBookAppointment }: DoctorProfileProps) => {
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    setShowAppointmentForm(true);
  };

  const handleAppointmentSubmit = (data: { patientName: string; patientEmail: string; date: string; time: string }) => {
    onBookAppointment({
      ...data,
      doctorId: doctor.id,
    });
    setShowAppointmentForm(false);
  };

  const availableSlots = doctor.availableSlots.map(slot => ({
    date: new Date(slot),
    formattedDate: format(new Date(slot), 'EEEE, MMM d, yyyy'),
    formattedTime: format(new Date(slot), 'h:mm a'),
    isoString: slot,
  }));

  // Group slots by date
  const slotsByDate = availableSlots.reduce<Record<string, typeof availableSlots>>((acc, slot) => {
    if (!acc[slot.formattedDate]) {
      acc[slot.formattedDate] = [];
    }
    acc[slot.formattedDate].push(slot);
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <button
        onClick={onBack}
        className="mb-6 flex items-center text-indigo-600 hover:text-indigo-800"
      >
        <svg
          className="w-5 h-5 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Back to Doctors
      </button>

      <div className="md:flex">
        <div className="md:w-1/3 mb-6 md:mb-0 md:pr-6">
          <img
            src={doctor.image}
            alt={`${doctor.name}'s profile`}
            className="w-full h-64 object-cover rounded-lg shadow-md"
          />
          
          <div className="mt-6">
            <h1 className="text-2xl font-bold text-gray-900">Dr. {doctor.name}</h1>
            <p className="text-indigo-600 text-lg">{doctor.specialization}</p>
            <p className="text-gray-600 mt-2">{doctor.experience} years of experience</p>
            
            <button
              onClick={() => {
                if (availableSlots.length > 0) {
                  handleSlotSelect(availableSlots[0].isoString);
                }
              }}
              disabled={availableSlots.length === 0}
              className={`mt-6 w-full py-3 px-4 rounded-md text-white font-medium ${
                availableSlots.length > 0
                  ? 'bg-indigo-600 hover:bg-indigo-700'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              {availableSlots.length > 0 ? 'Book Appointment' : 'No Available Slots'}
            </button>
          </div>
        </div>

        <div className="md:w-2/3">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About Dr. {doctor.name.split(' ')[1]}</h2>
            <p className="text-gray-700 mb-6">{doctor.bio}</p>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-full">
                  {doctor.specialization}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Available Time Slots</h3>
              {Object.entries(slotsByDate).length > 0 ? (
                <div className="space-y-4">
                  {Object.entries(slotsByDate).map(([date, slots]) => (
                    <div key={date} className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">{date}</h4>
                      <div className="flex flex-wrap gap-2">
                        {slots.map((slot) => (
                          <button
                            key={slot.isoString}
                            onClick={() => handleSlotSelect(slot.isoString)}
                            className={`px-4 py-2 rounded-md text-sm font-medium ${
                              selectedSlot === slot.isoString
                                ? 'bg-indigo-600 text-white'
                                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {slot.formattedTime}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No available slots at the moment. Please check back later.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {showAppointmentForm && selectedSlot && (
        <AppointmentForm
          doctor={doctor}
          selectedSlot={selectedSlot}
          onCancel={() => setShowAppointmentForm(false)}
          onSubmit={handleAppointmentSubmit}
        />
      )}
    </div>
  );
};
