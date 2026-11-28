/**
 * Hospital Management System - Bookings API Route
 * GET /api/bookings?status=...&patientId=...
 * PATCH /api/bookings/{id}/cancel
 */

import { NextRequest, NextResponse } from 'next/server';
import type { Booking } from '@/lib/types';
import { mockDB } from '@/lib/mock-data';

// GET /api/bookings?status=confirmed&patientId=...
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const patientId = searchParams.get('patientId');
    const doctorId = searchParams.get('doctorId');
    const limit = parseInt(searchParams.get('limit') ?? '10');
    const offset = parseInt(searchParams.get('offset') ?? '0');

    // Get all bookings
    let bookings = Array.from(mockDB.bookings.values());

    // Filter by status
    if (status) {
      bookings = bookings.filter(b => b.status === status);
    }

    // Filter by patient
    if (patientId) {
      bookings = bookings.filter(b => b.patientId === patientId);
    }

    // Filter by doctor
    if (doctorId) {
      bookings = bookings.filter(b => b.doctorId === doctorId);
    }

    // Sort by creation date (newest first)
    bookings = bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Pagination
    const total = bookings.length;
    bookings = bookings.slice(offset, offset + limit);

    // Populate with related data
    const populatedBookings: Booking[] = bookings.map(booking => ({
      ...booking,
      patient: mockDB.findPatient(booking.patientId),
      doctor: mockDB.findDoctor(booking.doctorId),
      slot: mockDB.findSlot(booking.slotId),
    }));

    return NextResponse.json({
      success: true,
      data: populatedBookings,
      meta: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// PATCH /api/bookings/cancel
// DELETE /api/bookings/{id} (aliases)
export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const id = searchParams.get('id');

    if (action === 'cancel' && id) {
      const success = mockDB.cancelBooking(id);
      if (!success) {
        return NextResponse.json(
          { success: false, error: 'Booking not found or already cancelled' },
          { status: 404 }
        );
      }

      const updatedBooking = mockDB.findBooking(id);
      return NextResponse.json({ success: true, data: updatedBooking });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action or missing id' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}