export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  profileImage: string;
  availability: boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  doctorId: string;
  dateTime: string;
}