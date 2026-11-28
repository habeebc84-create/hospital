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
import { cn, getInitials, toTitleCase } from '@/lib/utils';
import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DOCTORS, generateSlots } from '@/lib/mock-data';
import { addBooking, takenSlotKeys, toLocalDateString } from '@/lib/booking-store';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';
import { CheckCircle } from 'lucide-react';

export default function BookingPage() {
  const [selectedDoctor, setSelectedDoctor] = useState((DOCTORS[0] as typeof DOCTORS[0]).id);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const [taken, setTaken] = useState<Set<string>>(new Set());
  const [confirmed, setConfirmed] = useState<{ date: string; time: string; doctor: string } | null>(null);

  // Pre-select a doctor from /book?doctor=<id> and load slots already booked in this browser
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('doctor');
    if (fromUrl && DOCTORS.some((d) => d.id === fromUrl)) setSelectedDoctor(fromUrl);
    setTaken(takenSlotKeys());
  }, []);

  const doctor = DOCTORS.find((d) => d.id === selectedDoctor);
  const dateStr = selectedDate ? toLocalDateString(selectedDate) : '';
  const todayStr = toLocalDateString(new Date());
  const isPastDate = Boolean(dateStr) && dateStr < todayStr;

  const availableSlots = useMemo(() => {
    if (!dateStr || isPastDate || !selectedDate) return [];
    if (selectedDate.getDay() === 0) return []; // closed on Sundays
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    return generateSlots(selectedDoctor, dateStr, '09:00', '17:00', 30).filter((slot) => {
      if (taken.has(`${selectedDoctor}|${dateStr}|${slot.startTime}`)) return false;
      if (dateStr === todayStr) {
        const [h, m] = slot.startTime.split(':').map(Number);
        if (h * 60 + m <= nowMinutes) return false;
      }
      return true;
    });
  }, [dateStr, isPastDate, selectedDate, selectedDoctor, taken, todayStr]);

  const chosenSlot = availableSlots.find((s) => s.id === selectedSlot);

  const handleBook = () => {
    if (!doctor || !chosenSlot || !selectedDate) return;
    addBooking({
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      date: dateStr,
      startTime: chosenSlot.startTime,
      endTime: chosenSlot.endTime,
      notes: notes.trim() || undefined,
    });
    setConfirmed({ date: selectedDate.toLocaleDateString(), time: `${chosenSlot.startTime} - ${chosenSlot.endTime}`, doctor: doctor.name });
    setTaken(takenSlotKeys());
    setSelectedSlot(null);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:px-6 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Book an Appointment</h1>
          <p className="text-lg text-neutral-600">
            Select a doctor, date, and available time slot. Demo: bookings are saved in this browser only.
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
                      onChange={() => {
                        setSelectedDoctor(d.id);
                        setSelectedSlot(null);
                      }}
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
                      <div className="text-sm text-neutral-500">{toTitleCase(d.specialty)}</div>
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
                isDateDisabled={(d) => toLocalDateString(d) < todayStr || d.getDay() === 0}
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
                          type="button"
                          aria-pressed={selectedSlot === slot.id}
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
                        {isPastDate
                          ? 'That date has passed. Please pick today or a later date.'
                          : selectedDate?.getDay() === 0
                            ? 'The clinic is closed on Sundays. Please pick another date.'
                            : 'No available slots left for this date. Please select another date.'}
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
                {confirmed && (
                  <div role="status" className="flex items-start gap-3 p-4 rounded-md border border-success-200 bg-success-50 text-success-800">
                    <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" />
                    <div className="text-sm">
                      <div className="font-medium">Booking confirmed</div>
                      <div>
                        {confirmed.doctor}, {confirmed.date}, {confirmed.time}.{' '}
                        <Link href="/my-bookings" className="underline font-medium">View my bookings</Link>
                      </div>
                    </div>
                  </div>
                )}
                {doctor && selectedDate && chosenSlot && (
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
                          {chosenSlot.startTime} - {chosenSlot.endTime}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <div>
                  <label htmlFor="booking-notes" className="block text-sm font-medium text-neutral-700 mb-1.5">Additional Notes (Optional)</label>
                  <textarea
                    id="booking-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special concerns or requests..."
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows={3}
                  />
                </div>
                <Button
                  onClick={handleBook}
                  disabled={!doctor || !selectedDate || !chosenSlot}
                  className="w-full md:w-auto"
                >
                  Confirm Booking
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}