import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    experience: 12,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    bio: 'Specialized in heart diseases and cardiovascular conditions with over a decade of experience.',
    availableSlots: [
      '2025-08-10T09:00:00',
      '2025-08-10T11:00:00',
      '2025-08-10T14:00:00',
      '2025-08-11T10:00:00',
    ],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurologist',
    experience: 8,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    bio: 'Expert in treating disorders of the nervous system, including the brain and spinal cord.',
    availableSlots: [
      '2025-08-10T10:00:00',
      '2025-08-10T13:00:00',
      '2025-08-11T09:00:00',
      '2025-08-11T11:00:00',
    ],
  },
  {
    id: '3',
    name: 'Dr. Emily Wilson',
    specialization: 'Pediatrician',
    experience: 15,
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    bio: 'Dedicated to the health and well-being of infants, children, and young adults.',
    availableSlots: [
      '2025-08-10T09:30:00',
      '2025-08-10T15:00:00',
      '2025-08-12T10:00:00',
      '2025-08-12T14:00:00',
    ],
  },
];
