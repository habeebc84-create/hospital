'use client';

/**
 * Hospital Management System - Booking Page
 * Patient Portal / Operate mode (Impeccable)
 */

import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { cn, getInitials } from '@/lib/utils';
import { Search } from 'lucide-react';
import { useState } from 'react';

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

// Mock slots data
const MOCK_SLOTS: Record<string, { id: string; startTime: string; endTime: string }[]> = {
  '2024-01-15': [
    { id: 'dr-smith-09-30', startTime: '09:30', endTime: '10:00' },
    { id: 'dr-smith-10-00', startTime: '10:00', endTime: '10:30' },
    { id: 'dr-smith-11-00', startTime: '11:00', endTime: '11:30' },
    { id: 'dr-smith-14-00', startTime: '14:00', endTime: '14:30' },
  ],
  '2024-01-16': [
    { id: 'dr-smith-09-00', startTime: '09:00', endTime: '09:30' },
    { id: 'dr-smith-10-30', startTime: '10:30', endTime: '11:00' },
    { id: 'dr-smith-11-00', startTime: '11:00', endTime: '11:30' },
    { id: 'dr-smith-15-00', startTime: '15:00', endTime: '15:30' },
  ],
};

export default function BookingPage() {
  const [selectedDoctor, setSelectedDoctor] = useState((DOCTORS[0] as typeof DOCTORS[0]).id);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const doctor = DOCTORS.find(d => d.id === selectedDoctor);
  const dateStr = selectedDate ? selectedDate.toISOString().split('T')[0] : '';
  const availableSlots = dateStr ? (MOCK_SLOTS[dateStr] || []).filter(s => !s.id.includes('booked')) : [];

  const handleBook = () => {
    // In a real app, this would submit to the API
    console.log('Booking:', { doctorId: selectedDoctor, slotId: selectedSlot, notes });
  };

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
          <Link href="/">
            <Button variant="ghost" size="sm">
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:px-6 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Book an Appointment</h1>
          <p className="text-lg text-neutral-600">
            Select a doctor, date, and available time slot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Doctor Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select a Doctor</CardTitle>
              <CardDescription>Choose from our available specialists</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DOCTORS.map((d) => (
                  <label
                    key={d.id}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-md border cursor-pointer',
                      selectedDoctor === d.id ? 'border-primary-500 bg-primary-50' : 'border-neutral-200 hover:border-neutral-300'
                    )}
                  >
                    <input
                      type="radio"
                      name="doctor"
                      checked={selectedDoctor === d.id}
                      onChange={() => setSelectedDoctor(d.id)}
                      className="h-4 w-4"
                    />
                    <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-neutral-200">
                      {d.avatar ? (
                        <Image
                          src={d.avatar}
                          alt={d.name}
                          width={48}
                          height={48}
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                          {getInitials(d.name)}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{d.name}</div>
                      <div className="text-sm text-neutral-500">{d.specialty}</div>
                      <div className="text-xs text-neutral-400">{d.experience}+ years • ★ {d.rating}</div>
                    </div>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Calendar & Slots */}
          <Card>
            <CardHeader>
              <CardTitle>Select Date & Time</CardTitle>
              <CardDescription>Available slots for {doctor?.name || 'selected doctor'}</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                selectedDate={selectedDate}
                onDateSelect={(date) => {
                  setSelectedDate(date);
                  setSelectedSlot(null);
                }}
              />
              {selectedDate && (
                <>
                  <h4 className="text-sm font-medium text-neutral-700 mt-4 mb-2">
                    Available slots for {selectedDate.toLocaleDateString()}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {availableSlots.length > 0 ? (
                      availableSlots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedSlot(slot.id)}
                          className={cn(
                            'px-3 py-2 text-sm rounded-md border transition-colors',
                            selectedSlot === slot.id
                              ? 'border-primary-600 bg-primary-600 text-white'
                              : 'border-neutral-300 hover:bg-neutral-100',
                            'disabled:opacity-50 disabled:cursor-not-allowed'
                          )}
                        >
                          {slot.startTime} - {slot.endTime}
                        </button>
                      ))
                    ) : (
                      <p className="text-sm text-neutral-500 col-span-full">
                        No available slots for this date. Please select another date.
                      </p>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Booking Form */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Booking Details</CardTitle>
              <CardDescription>Confirm your appointment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {doctor && selectedDate && selectedSlot && (
                  <div className="p-4 bg-neutral-50 rounded-md">
                    <div className="font-medium mb-2">Appointment Summary</div>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-600">Doctor:</span>
                        <span>{doctor.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600">Date:</span>
                        <span>{selectedDate.toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600">Time:</span>
                        <span>
                          {MOCK_SLOTS[selectedDate.toISOString().split('T')[0] as string]?.find(s => s.id === selectedSlot)?.startTime} -{' '}
                          {MOCK_SLOTS[selectedDate.toISOString().split('T')[0] as string]?.find(s => s.id === selectedSlot)?.endTime}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5">Additional Notes (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special concerns or requests..."
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows={3}
                  />
                </div>
                <Button
                  onClick={handleBook}
                  disabled={!selectedDoctor || !selectedDate || !selectedSlot}
                  className="w-full md:w-auto"
                >
                  Confirm Booking
                </Button>
              </div>
            </CardContent>
          </Card>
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