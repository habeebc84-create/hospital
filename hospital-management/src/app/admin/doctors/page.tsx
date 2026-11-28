'use client';

/**
 * Hospital Management System - Doctors Admin Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, UserPlus, Edit } from 'lucide-react';
import { getInitials, toTitleCase } from '@/lib/utils';
import { useState } from 'react';
import { ADMIN_DOCTORS as DOCTORS } from '@/lib/admin-data';

export default function DoctorsAdminPage() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('all');
  const [availability, setAvailability] = useState('all');
  const q = query.trim().toLowerCase();
  const visible = DOCTORS.filter(
    (d) =>
      (!q || d.name.toLowerCase().includes(q) || d.email.toLowerCase().includes(q)) &&
      (specialty === 'all' || d.specialty === specialty) &&
      (availability === 'all' || (availability === 'available') === d.isAvailable)
  );
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Doctors</h1>
          <p className="text-neutral-600">Manage your medical staff</p>
        </div>
        <Button asChild>
          <Link href="/admin/doctors/new">
            <UserPlus className="h-4 w-4 mr-2" />
            Add Doctor
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input aria-label="Search doctors" placeholder="Search doctors..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <select aria-label="Filter by specialty" className="h-10 border border-neutral-300 rounded-md bg-white px-3 text-sm" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
              <option value="all">All Specialties</option>
              <option value="cardiology">Cardiology</option>
              <option value="dermatology">Dermatology</option>
              <option value="orthopedics">Orthopedics</option>
            </select>
            <select aria-label="Filter by availability" className="h-10 border border-neutral-300 rounded-md bg-white px-3 text-sm" value={availability} onChange={(e) => setAvailability(e.target.value)}>
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Doctors List */}
      <div className="space-y-4">
        {visible.length === 0 && <p className="text-neutral-500">No doctors match these filters.</p>}
        {visible.map((doctor) => (
          <Card key={doctor.id}>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-neutral-200">
                    {doctor.avatar ? (
                      <Image src={doctor.avatar} alt={doctor.name} width={48} height={48} className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                        {getInitials(doctor.name)}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-neutral-900">{doctor.name}</div>
                    <div className="text-sm text-neutral-500">{toTitleCase(doctor.specialty)}</div>
                    <div className="text-xs text-neutral-400 break-all">{doctor.email} • {doctor.phone}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={doctor.isAvailable ? 'success' : 'warning'}>
                    {doctor.isAvailable ? 'Available' : 'Unavailable'}
                  </Badge>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/doctors/${doctor.id}`} aria-label={`View ${doctor.name}`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}