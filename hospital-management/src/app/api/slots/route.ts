/**
 * Hospital Management System - Slots API Route
 * GET /api/slots?date=YYYY-MM-DD&doctorId=xxx
 * POST /api/slots/book
 */

import { NextRequest, NextResponse } from 'next/server';
import type { Slot, Booking, BookingStatus } from '@/lib/types';
import { mockDB } from '@/lib/mock-data';

// GET /api/slots?date=...&doctorId=...&available=true
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const doctorId = searchParams.get('doctorId');
    const availableOnly = searchParams.get('available') === 'true';
    const dateOnly = searchParams.get('dateOnly') === 'true';

    // Query slots
    let slots: Slot[] = [];

    if (doctorId) {
      // Get slots for specific doctor
      slots = Array.from(mockDB.slots.values()).filter(s => s.doctorId === doctorId);
    }

    if (date) {
      // Filter by date
      slots = slots.filter(s => s.date === date);
    }

    if (availableOnly) {
      slots = slots.filter(s => !s.isBooked);
    }

    // If dateOnly, exclude booking details
    if (dateOnly) {
      slots = slots.map(s => ({
        id: s.id,
        doctorId: s.doctorId,
        date: s.date,
        startTime: s.startTime,
        endTime: s.endTime,
        duration: s.duration,
        isBooked: s.isBooked,
      }));
    }

    return NextResponse.json({ success: true, data: slots, count: slots.length });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch slots' },
      { status: 500 }
    );
  }
}

// POST /api/slots/book
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slotId, patientId, notes } = body;

    // Validate inputs
    if (!slotId || !patientId) {
      return NextResponse.json(
        { success: false, error: 'slotId and patientId are required' },
        { status: 400 }
      );
    }

    // Check if slot exists and is available
    const slot = mockDB.slots.get(slotId);
    if (!slot) {
      return NextResponse.json(
        { success: false, error: 'Slot not found' },
        { status: 404 }
      );
    }

    if (slot.isBooked) {
      return NextResponse.json(
        { success: false, error: 'Slot already booked' },
        { status: 409 }
      );
    }

    // Try to book
    const booking = mockDB.bookSlot(slotId, patientId, notes);

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Failed to create booking' },
        { status: 500 }
      );
    }

    // Get populated booking with doctor/patient info
    const populatedBooking: Booking = {
      ...booking,
      doctor: mockDB.findDoctor(booking.doctorId),
      slot: mockDB.findSlot(booking.slotId),
    };

    return NextResponse.json({ success: true, data: populatedBooking }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}