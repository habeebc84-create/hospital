/**
 * Hospital Management System - Doctors API Route
 * GET /api/doctors?specialty=...&available=true
 */

import { NextRequest, NextResponse } from 'next/server';
import type { Doctor } from '@/lib/types';
import { mockDB, DOCTORS, SPECIALTIES } from '@/lib/mock-data';

// GET /api/doctors?specialty=cardiology&available=true&search=...
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const specialty = searchParams.get('specialty');
    const available = searchParams.get('available') === 'true';
    const search = searchParams.get('search')?.toLowerCase();
    const limit = parseInt(searchParams.get('limit') ?? '100');

    // Start with all doctors
    let doctors: Doctor[] = DOCTORS;

    // Filter by specialty
    if (specialty) {
      doctors = doctors.filter(d => d.specialty === specialty);
    }

    // Filter by availability
    if (available) {
      doctors = doctors.filter(d => d.isAvailable);
    }

    // Search query
    if (search) {
      doctors = doctors.filter(
        d =>
          d.name.toLowerCase().includes(search) ||
          d.specialty.toLowerCase().includes(search) ||
          d.department.toLowerCase().includes(search)
      );
    }

    // Limit results
    doctors = doctors.slice(0, limit);

    return NextResponse.json({
      success: true,
      data: doctors,
      meta: {
        total: doctors.length,
        specialties: SPECIALTIES.map(s => s.id),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch doctors' },
      { status: 500 }
    );
  }
}

// GET /api/doctors/:id (handled by [id]/route.ts)
// POST /api/doctors (admin only - future)
// PUT /api/doctors/:id (admin only - future)
// DELETE /api/doctors/:id (admin only - future)