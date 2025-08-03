import { createContext, useContext, useState, ReactNode } from 'react';
import { Doctor, Appointment } from '../types';
import { doctors } from '../data/mockData';
import { format } from 'date-fns';

type AppContextType = {
  doctors: Doctor[];
  appointments: Appointment[];
  selectedDoctor: Doctor | null;
  selectedSlot: string | null;
  setSelectedDoctor: (doctor: Doctor | null) => void;
  setSelectedSlot: (slot: string | null) => void;
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const bookAppointment = (appointment: Omit<Appointment, 'id' | 'status'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now().toString(),
      status: 'confirmed' as const,
    };
    setAppointments(prevAppointments => [...prevAppointments, newAppointment]);
  };

  return (
    <AppContext.Provider
      value={{
        doctors,
        appointments,
        selectedDoctor,
        selectedSlot,
        setSelectedDoctor,
        setSelectedSlot,
        bookAppointment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
