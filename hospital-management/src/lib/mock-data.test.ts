/**
 * Hospital Management System - Mock Data Tests (TDD)
 * Testing the deterministic mock data layer
 */

import { DOCTORS, PATIENTS, BOOKINGS, ALL_SLOTS, generateSlots, mockDB } from './mock-data';

describe('Mock Data', () => {
  describe('DOCTORS', () => {
    it('contains expected doctors', () => {
      expect(DOCTORS).toHaveLength(3);
      expect(DOCTORS[0]).toHaveProperty('id');
      expect(DOCTORS[0]).toHaveProperty('name');
      expect(DOCTORS[0]).toHaveProperty('specialty');
      expect(DOCTORS[0]).toHaveProperty('rating');
      expect(DOCTORS[0]).toHaveProperty('experience');
    });

    it('has valid data structure', () => {
      DOCTORS.forEach((doctor) => {
        expect(doctor.id).toBeTruthy();
        expect(doctor.name).toBeTruthy();
        expect(doctor.specialty).toBeTruthy();
        expect(doctor.rating).toBeGreaterThanOrEqual(1);
        expect(doctor.rating).toBeLessThanOrEqual(5);
        expect(doctor.experience).toBeGreaterThanOrEqual(0);
        expect(typeof doctor.isAvailable).toBe('boolean');
      });
    });

    it('has unique IDs', () => {
      const ids = DOCTORS.map(d => d.id);
      const uniqueIds = [...new Set(ids)];
      expect(ids.length).toBe(uniqueIds.length);
    });
  });

  describe('PATIENTS', () => {
    it('contains expected patients', () => {
      expect(PATIENTS).toHaveLength(2);
      expect(PATIENTS[0]).toHaveProperty('id');
      expect(PATIENTS[0]).toHaveProperty('name');
      expect(PATIENTS[0]).toHaveProperty('email');
      expect(PATIENTS[0]).toHaveProperty('phone');
      expect(PATIENTS[0]).toHaveProperty('dob');
    });

    it('has valid medical history', () => {
      PATIENTS.forEach((patient) => {
        expect(Array.isArray(patient.medicalHistory)).toBe(true);
      });
    });
  });

  describe('generateSlots', () => {
    it('generates slots with correct structure', () => {
      const slots = generateSlots('dr-smith', '2024-01-15', '09:00', '11:00', 30);

      expect(slots.length).toBe(4); // 2 hours / 30 minutes = 4 slots
      slots.forEach(slot => {
        expect(slot).toHaveProperty('id');
        expect(slot).toHaveProperty('doctorId', 'dr-smith');
        expect(slot).toHaveProperty('date', '2024-01-15');
        expect(slot).toHaveProperty('startTime');
        expect(slot).toHaveProperty('endTime');
        expect(slot).toHaveProperty('isBooked', false);
        expect(slot).toHaveProperty('duration', 30);
      });
    });

    it('starts at correct start time', () => {
      const slots = generateSlots('dr-smith', '2024-01-15', '09:00', '10:00', 30);
      expect(slots[0].startTime).toBe('09:00');
      expect(slots[0].endTime).toBe('09:30');
    });

    it('respects booked count', () => {
      const slots = generateSlots('dr-smith', '2024-01-15', '08:00', '17:00', 30, 2);
      const bookedCount = slots.filter(s => s.isBooked).length;
      expect(bookedCount).toBe(2);
    });
  });

  describe('mockDB', () => {
    describe('findDoctor', () => {
      it('finds existing doctor', () => {
        const doctor = mockDB.findDoctor('dr-smith');
        expect(doctor).toHaveProperty('name', 'Dr. Sarah Smith');
      });

      it('returns undefined for non-existent doctor', () => {
        const doctor = mockDB.findDoctor('non-existent');
        expect(doctor).toBeUndefined();
      });
    });

    describe('findPatient', () => {
      it('finds existing patient', () => {
        const patient = mockDB.findPatient('patient-001');
        expect(patient).toHaveProperty('name', 'John Doe');
      });
    });

    describe('findSlot', () => {
      it('finds existing slot', () => {
        const firstSmithSlot = ALL_SLOTS.find((s) => s.doctorId === 'dr-smith')!;
        const slot = mockDB.findSlot(firstSmithSlot.id);
        expect(slot).toHaveProperty('doctorId', 'dr-smith');
      });
    });

    describe('findBooking', () => {
      it('finds existing booking', () => {
        const booking = mockDB.findBooking('booking-001');
        expect(booking).toHaveProperty('status', 'confirmed');
      });
    });

    describe('cancelBooking', () => {
      it('cancels existing booking', () => {
        const result = mockDB.cancelBooking('booking-001');
        expect(result).toBe(true);
        const updated = mockDB.findBooking('booking-001');
        expect(updated?.status).toBe('cancelled');
      });

      it('returns false for non-existent booking', () => {
        const result = mockDB.cancelBooking('non-existent');
        expect(result).toBe(false);
      });
    });
  });
});