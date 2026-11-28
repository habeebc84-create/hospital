'use client';

/**
 * Hospital Management System - Doctors Directory Page
 * Patient Portal / Persuade mode (Impeccable)
 */

import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectItem } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { getInitials, toTitleCase } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { DOCTORS } from '@/lib/mock-data';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';

const SPECIALTIES = [
  { id: 'cardiology', name: 'Cardiology' },
  { id: 'dermatology', name: 'Dermatology' },
  { id: 'orthopedics', name: 'Orthopedics' },
  { id: 'pediatrics', name: 'Pediatrics' },
  { id: 'neurology', name: 'Neurology' },
  { id: 'gastroenterology', name: 'Gastroenterology' },
];

export default function DoctorsPage() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) setQuery(q);
  }, []);
  const q = query.trim().toLowerCase();
  const visible = DOCTORS.filter(
    (d) =>
      (!q || d.name.toLowerCase().includes(q) || d.department.toLowerCase().includes(q) || d.specialty.includes(q)) &&
      (!specialty || d.specialty === specialty)
  );

  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Find a Doctor</h1>
          <p className="text-lg text-neutral-600">
            Browse our specialists and book your appointment online.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input
                type="search"
                placeholder="Search doctors by name..."
                aria-label="Search doctors by name"
                className="pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select placeholder="Filter by specialty" value={specialty} onValueChange={setSpecialty}>
              <SelectItem value="">All specialties</SelectItem>
              {SPECIALTIES.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name}
                </SelectItem>
              ))}
            </Select>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.length === 0 && (
            <p className="text-neutral-500 col-span-full">No doctors match your search.</p>
          )}
          {visible.map((doctor) => (
            <Card key={doctor.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-neutral-200">
                    {doctor.avatar ? (
                      <Image
                        src={doctor.avatar}
                        alt={doctor.name}
                        width={64}
                        height={64}
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-2xl font-bold text-neutral-600">
                        {getInitials(doctor.name)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{doctor.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" size="sm">
                        {toTitleCase(doctor.specialty)}
                      </Badge>
                      <Badge variant="success" size="sm">
                        ★ {doctor.rating}
                      </Badge>
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">
                      {doctor.experience}+ years experience
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600 mb-4">{doctor.bio}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500">
                    {doctor.isAvailable ? 'Available for appointments' : 'Currently unavailable'}
                  </span>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/doctors/${doctor.id}`}>
                      View Profile →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}