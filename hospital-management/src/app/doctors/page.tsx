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
import { getInitials } from '@/lib/utils';

const SPECIALTIES = [
  { id: 'cardiology', name: 'Cardiology' },
  { id: 'dermatology', name: 'Dermatology' },
  { id: 'orthopedics', name: 'Orthopedics' },
  { id: 'pediatrics', name: 'Pediatrics' },
  { id: 'neurology', name: 'Neurology' },
  { id: 'gastroenterology', name: 'Gastroenterology' },
];

const DOCTORS = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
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
    specialty: 'orthopedics',
    department: 'Orthopedics',
    avatar: '/doctors/dr-patel.jpg',
    rating: 4.7,
    experience: 18,
    bio: 'Orthopedic surgeon focusing on joint replacement and sports medicine.',
    isAvailable: true,
  },
];

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/logo.svg"
              alt="Hospital Management System"
              width={32}
              height={32}
              priority
            />
            <span className="font-semibold text-lg text-neutral-900">MediSys</span>
          </Link>
          <nav>
            <Link href="/login">
              <Button variant="outline" size="sm">
                Patient Login
              </Button>
            </Link>
          </nav>
        </div>
      </header>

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
                className="pl-10"
              />
            </div>
            <Select placeholder="Filter by specialty">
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
          {DOCTORS.map((doctor) => (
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
                        {doctor.specialty}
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
                  <Link href={`/doctors/${doctor.id}`}>
                    <Button size="sm" variant="outline">
                      View Profile →
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} MediSys. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}