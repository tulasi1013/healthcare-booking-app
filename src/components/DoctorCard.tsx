import { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment: (doctor: Doctor) => void;
}

export const DoctorCard = ({ doctor, onBookAppointment }: DoctorCardProps) => {
  const availableSlotsCount = doctor.availableSlots.length;
  const nextAvailable = availableSlotsCount > 0 
    ? new Date(doctor.availableSlots[0]).toLocaleDateString()
    : 'No available slots';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <div className="p-6">
        <div className="flex items-center space-x-4">
          <img
            src={doctor.image}
            alt={`${doctor.name}'s profile`}
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
            <p className="text-indigo-600">{doctor.specialization}</p>
            <p className="text-sm text-gray-500">{doctor.experience} years experience</p>
          </div>
        </div>
        
        <p className="mt-4 text-gray-600 line-clamp-2">{doctor.bio}</p>
        
        <div className="mt-4 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Next available:</p>
            <p className="font-medium">{nextAvailable}</p>
          </div>
          <button
            onClick={() => onBookAppointment(doctor)}
            disabled={availableSlotsCount === 0}
            className={`px-4 py-2 rounded-md text-white font-medium ${
              availableSlotsCount > 0
                ? 'bg-indigo-600 hover:bg-indigo-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {availableSlotsCount > 0 ? 'Book Now' : 'No Slots'}
          </button>
        </div>
        
        {availableSlotsCount > 0 && (
          <p className="mt-2 text-sm text-green-600">
            {availableSlotsCount} slot{availableSlotsCount > 1 ? 's' : ''} available
          </p>
        )}
      </div>
    </div>
  );
};
