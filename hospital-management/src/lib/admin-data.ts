/**
 * Sample admin records (demo data, no database connected yet).
 */
export interface AdminDoctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  isAvailable: boolean;
  avatar?: string;
}

export interface AdminPatient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  medicalHistory: string[];
  insurance: string;
  status: 'active' | 'inactive';
  avatar?: string;
}

export const ADMIN_DOCTORS: AdminDoctor[] = [
  { id: 'dr-smith', name: 'Dr. Sarah Smith', specialty: 'cardiology', email: 'sarah@hospital.com', phone: '+1 (555) 111-1111', isAvailable: true },
  { id: 'dr-johnson', name: 'Dr. Michael Johnson', specialty: 'dermatology', email: 'm.johnson@hospital.com', phone: '+1 (555) 222-2222', isAvailable: true },
  { id: 'dr-patel', name: 'Dr. Anil Patel', specialty: 'orthopedics', email: 'a.patel@hospital.com', phone: '+1 (555) 333-3333', isAvailable: false },
];

export const ADMIN_PATIENTS: AdminPatient[] = [
  { id: 'patient-001', name: 'John Doe', email: 'john@example.com', phone: '+1 (555) 123-4567', dob: '1985-06-15', medicalHistory: ['Hypertension', 'High Cholesterol'], insurance: 'Blue Cross', status: 'active' as const },
  { id: 'patient-002', name: 'Jane Smith', email: 'jane@example.com', phone: '+1 (555) 987-6543', dob: '1990-03-22', medicalHistory: ['Migraine', 'Nutritional deficiency'], insurance: 'Aetna', status: 'active' as const },
  { id: 'patient-003', name: 'Bob Wilson', email: 'bob@example.com', phone: '+1 (555) 456-7890', dob: '1978-11-10', medicalHistory: ['Diabetes', 'Arthritis'], insurance: 'United', status: 'active' as const },
  { id: 'patient-004', name: 'Alice Brown', email: 'alice@example.com', phone: '+1 (555) 234-5678', dob: '1992-07-25', medicalHistory: ['Asthma'], insurance: 'Cigna', status: 'inactive' as const },
];
