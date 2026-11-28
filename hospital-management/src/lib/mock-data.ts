/**
 * Hospital Management System - Mock Data
 * TDD: Mock data structure matches our TypeScript interfaces
 */

import type { Doctor, Patient, Slot, Booking, Department } from './types';

export const SPECIALTIES: Department[] = [
  { id: 'cardiology', name: 'Cardiology', description: 'Heart and cardiovascular care' },
  { id: 'dermatology', name: 'Dermatology', description: 'Skin health and conditions' },
  { id: 'orthopedics', name: 'Orthopedics', description: 'Bone, joint, and muscle care' },
  { id: 'pediatrics', name: 'Pediatrics', description: 'Child and adolescent health' },
  { id: 'neurology', name: 'Neurology', description: 'Brain, spine, and nervous system' },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'general',
    name: 'General Medicine',
    description: 'Primary care and routine health checks',
    doctors: [],
  },
  {
    id: 'surgery',
    name: 'Surgery',
    description: 'Operative procedures and surgical care',
    doctors: [],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
    email: 'sarah.smith@hospital.com',
    specialty: 'cardiology',
    department: 'Cardiology',
    avatar: '/doctors/dr-smith.jpg',
    rating: 4.8,
    experience: 12,
    bio: 'Board-certified cardiologist specializing in preventive cardiology and interventional procedures.',
    isAvailable: true,
  },
  {
    id: 'dr-johnson',
    name: 'Dr. Michael Johnson',
    email: 'm.johnson@hospital.com',
    specialty: 'dermatology',
    department: 'Dermatology',
    avatar: '/doctors/dr-johnson.jpg',
    rating: 4.9,
    experience: 15,
    bio: 'Dermatology specialist with expertise in both cosmetic and medical dermatology.',
    isAvailable: true,
  },
  {
    id: 'dr-patel',
    name: 'Dr. Anil Patel',
    email: 'a.patel@hospital.com',
    specialty: 'orthopedics',
    department: 'Orthopedics',
    avatar: '/doctors/dr-patel.jpg',
    rating: 4.7,
    experience: 18,
    bio: 'Orthopedic surgeon focusing on joint replacement and sports medicine.',
    isAvailable: true,
  },
];

export const PATIENTS: Patient[] = [
  {
    id: 'patient-001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dob: '1985-06-15',
    medicalHistory: ['Hypertension', 'High Cholesterol'],
    insurance: 'Blue Cross Blue Shield',
  },
  {
    id: 'patient-002',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+1 (555) 987-6543',
    dob: '1990-03-22',
    medicalHistory: ['Migraine', 'Nutritional deficiency'],
    insurance: 'Aetna',
  },
];

/**
 * Generate slots for a given doctor and date range
 * TDD: This function's output matches Slot[] type
 */
export function generateSlots(
  doctorId: string,
  date: string,
  startTime: string = '08:00',
  endTime: string = '17:00',
  duration: number = 30,
  bookedCount: number = 0
): Slot[] {
  const slots: Slot[] = [];
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);

  let currentTime = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;

  while (currentTime < endMinutes - duration + 15) {
    const slotId = `${doctorId}-${date}-${String(Math.floor(currentTime / 60)).padStart(2, '0')}-${String(currentTime % 60).padStart(2, '0')}`;
    const slotTime = String(Math.floor(currentTime / 60)).padStart(2, '0') + ':' + String(currentTime % 60).padStart(2, '0');

    slots.push({
      id: slotId,
      doctorId,
      date,
      startTime: slotTime,
      endTime: String(Math.floor((currentTime + duration) / 60)).padStart(2, '0') + ':' + String((currentTime + duration) % 60).padStart(2, '0'),
      isBooked: false,
      duration,
    });

    currentTime += duration;
  }

  // Randomly mark some as booked for demo
  if (bookedCount > 0) {
    const shuffled = [...slots].sort(() => 0.5 - Math.random());
    for (let i = 0; i < Math.min(bookedCount, slots.length); i++) {
      shuffled[i].isBooked = true;
    }
  }

  return slots;
}

// Pre-generated slots for next 7 days
export const ALL_SLOTS: Slot[] = (() => {
  const slots: Slot[] = [];
  const today = new Date();

  const dateRange = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  for (const doctor of DOCTORS) {
    for (const date of dateRange) {
      slots.push(...generateSlots(doctor.id, date, '08:00', '17:00', 30));
    }
  }

  return slots;
})();

// Pre-generated bookings
export const BOOKINGS: Booking[] = [
  {
    id: 'booking-001',
    patientId: 'patient-001',
    doctorId: 'dr-smith',
    slotId: 'dr-smith-2024-01-15-09-30',
    status: 'confirmed',
    notes: 'Routine checkup',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
];

// Database operations
export const mockDB = {
  doctors: new Map<string, Doctor>(DOCTORS.map(d => [d.id, d])),
  patients: new Map<string, Patient>(PATIENTS.map(p => [p.id, p])),
  slots: new Map<string, Slot>(ALL_SLOTS.map(s => [s.id, s])),
  bookings: new Map<string, Booking>(BOOKINGS.map(b => [b.id, b])),

  findDoctor: (id: string) => mockDB.doctors.get(id),
  findPatient: (id: string) => mockDB.patients.get(id),
  findSlot: (id: string) => mockDB.slots.get(id),
  findBooking: (id: string) => mockDB.bookings.get(id),

  bookSlot: (slotId: string, patientId: string, notes?: string): Booking | null => {
    const slot = mockDB.slots.get(slotId);
    const patient = mockDB.patients.get(patientId);

    if (!slot || !patient || slot.isBooked) {
      return null;
    }

    const bookingId = `booking-${Date.now()}`;
    slot.isBooked = true;
    slot.bookingId = bookingId;

    const booking: Booking = {
      id: bookingId,
      patientId,
      doctorId: slot.doctorId,
      slotId,
      status: 'pending',
      notes,
      createdAt: new Date().toISOString(),
    };

    mockDB.bookings.set(bookingId, booking);
    return booking;
  },

  cancelBooking: (bookingId: string): boolean => {
    const booking = mockDB.bookings.get(bookingId);
    if (!booking || booking.status === 'cancelled') {
      return false;
    }

    const slot = mockDB.slots.get(booking.slotId);
    if (slot) {
      slot.isBooked = false;
      slot.bookingId = undefined;
    }

    booking.status = 'cancelled';
    booking.updatedAt = new Date().toISOString();
    mockDB.bookings.set(bookingId, booking);
    return true;
  },
};