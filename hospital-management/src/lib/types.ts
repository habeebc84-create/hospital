/**
 * Hospital Management System - Type Definitions
 * TDD: Define interfaces BEFORE implementing components
 */

export type Specialty =
  | 'cardiology'
  | 'dermatology'
  | 'orthopedics'
  | 'pediatrics'
  | 'neurology'
  | 'gastroenterology'
  | 'ophthalmology'
  | 'ent'
  | 'general-practice';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type UserRole = 'patient' | 'admin' | 'doctor';

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: Specialty;
  department: string;
  avatar: string;
  rating: number; // 1-5
  experience: number; // years
  bio: string;
  isAvailable: boolean;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string; // ISO date
  medicalHistory: string[];
  insurance?: string;
  avatar?: string;
}

export interface Slot {
  id: string;
  doctorId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm (e.g., "09:30")
  endTime: string; // HH:mm (e.g., "10:00")
  isBooked: boolean;
  bookingId?: string;
  duration: number; // minutes
}

export interface Booking {
  id: string;
  patientId: string;
  doctorId: string;
  slotId: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string; // ISO timestamp
  updatedAt?: string;
  patient?: Patient;
  doctor?: Doctor;
  slot?: Slot;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  doctors?: Doctor[];
}

export interface Appointment {
  id: string;
  bookingId: string;
  patient: Patient;
  doctor: Doctor;
  slot: Slot;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

// Filter and query types
export interface DoctorFilter {
  specialty?: Specialty;
  department?: string;
  isAvailable?: boolean;
  minRating?: number;
  searchQuery?: string;
}

export interface BookingFilter {
  status?: BookingStatus;
  patientId?: string;
  doctorId?: string;
  dateRange?: { from: Date; to: Date };
}

// Form types
export interface BookingFormValues {
  doctorId: string;
  slotId: string;
  notes?: string;
}

export interface PatientRegistrationFormValues {
  name: string;
  email: string;
  phone: string;
  dob: Date;
  medicalHistory?: string[];
  insurance?: string;
}