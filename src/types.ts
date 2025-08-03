export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  image: string;
  bio: string;
  availableSlots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  patientEmail: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}
