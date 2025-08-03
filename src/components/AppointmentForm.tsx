import React, { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Doctor } from '../types';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

interface AppointmentFormProps {
  doctor: Doctor;
  selectedSlot: string;
  onCancel: () => void;
  onSubmit: (data: { patientName: string; patientEmail: string; date: string; time: string }) => void;
}

export const AppointmentForm = ({ doctor, selectedSlot, onCancel, onSubmit }: AppointmentFormProps) => {
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Name is required';
    }
    
    if (!formData.patientEmail.trim()) {
      newErrors.patientEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.patientEmail)) {
      newErrors.patientEmail = 'Email is invalid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const selectedDate = new Date(selectedSlot);
      onSubmit({
        ...formData,
        date: selectedDate.toISOString().split('T')[0],
        time: format(selectedDate, 'HH:mm'),
      });
    }
  };

  const selectedDate = new Date(selectedSlot);
  const formattedDate = format(selectedDate, 'EEEE, MMMM d, yyyy');
  const formattedTime = format(selectedDate, 'h:mm a');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Book Appointment</h2>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium text-gray-900">Appointment Details</h3>
          <div className="mt-2">
            <p className="text-gray-700">
              <span className="font-medium">Doctor:</span> Dr. {doctor.name}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Date:</span> {formattedDate}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Time:</span> {formattedTime}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className={`w-full px-3 py-2 border ${
                errors.patientName ? 'border-red-500' : 'border-gray-300'
              } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              placeholder="John Doe"
            />
            {errors.patientName && (
              <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="patientEmail" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="patientEmail"
              name="patientEmail"
              value={formData.patientEmail}
              onChange={handleChange}
              className={`w-full px-3 py-2 border ${
                errors.patientEmail ? 'border-red-500' : 'border-gray-300'
              } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              placeholder="john@example.com"
            />
            {errors.patientEmail && (
              <p className="mt-1 text-sm text-red-600">{errors.patientEmail}</p>
            )}
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
