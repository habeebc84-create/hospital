'use client';

/**
 * Hospital Management System - My Bookings Page
 * Patient Portal / Operate mode (Impeccable)
 */

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getInitials, toTitleCase } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { cancelBooking, loadBookings, toLocalDateString, type StoredBooking } from '@/lib/booking-store';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';

type Booking = StoredBooking;

/** Parse YYYY-MM-DD as a local date (new Date('YYYY-MM-DD') is UTC and can show the wrong day). */
const showDate = (d: string) => {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(y, m - 1, day).toLocaleDateString();
};

const getStatusBadge = (status: Booking['status']) => {
  const variants = {
    pending: 'warning' as const,
    confirmed: 'success' as const,
    completed: 'default' as const,
    cancelled: 'destructive' as const,
  };
  return variants[status];
};

const getStatusIcon = (status: Booking['status']) => {
  switch (status) {
    case 'confirmed':
      return <CheckCircle className="h-4 w-4" />;
    case 'pending':
      return <Clock className="h-4 w-4" />;
    case 'cancelled':
      return <XCircle className="h-4 w-4" />;
    case 'completed':
      return <Calendar className="h-4 w-4" />;
    default:
      return <Calendar className="h-4 w-4" />;
  }
};

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setBookings(loadBookings());
    setLoaded(true);
  }, []);

  const today = toLocalDateString(new Date());
  const sorted = [...bookings].sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
  const upcoming = sorted.filter((b) => (b.status === 'confirmed' || b.status === 'pending') && b.date >= today);
  const past = sorted
    .filter((b) => b.status === 'cancelled' || b.status === 'completed' || b.date < today)
    .reverse();

  const handleCancel = (id: string) => {
    if (window.confirm('Cancel this appointment?')) setBookings(cancelBooking(id));
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:px-6 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">My Bookings</h1>
          <p className="text-lg text-neutral-600">
            View and manage your appointments. Demo: these are the bookings made in this browser.
          </p>
        </div>

        {/* Upcoming Appointments */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">Upcoming Appointments</h2>
          {upcoming.length > 0 ? (
            <div className="space-y-4">
              {upcoming.map((booking) => (
                <Card key={booking.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-neutral-200">
                          <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                              {getInitials(booking.doctorName)}
                            </div>
                        </div>
                        <div>
                          <CardTitle>{booking.doctorName}</CardTitle>
                          <CardDescription>{toTitleCase(booking.doctorSpecialty)}</CardDescription>
                          <div className="flex items-center gap-4 mt-1 text-sm text-neutral-500">
                            <span>{showDate(booking.date)}</span>
                            <span>{booking.startTime} - {booking.endTime}</span>
                            {booking.notes && <span>Notes: {booking.notes}</span>}
                          </div>
                        </div>
                      </div>
                      <Badge variant={getStatusBadge(booking.status)}>
                        {getStatusIcon(booking.status)}
                        <span className="ml-1">{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Link
                        href={`/book?doctor=${booking.doctorId}`}
                        className="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-100"
                      >
                        Book another time
                      </Link>
                      <Button size="sm" variant="destructive" onClick={() => handleCancel(booking.id)}>
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">
              {loaded ? (
                <>
                  No upcoming appointments.{' '}
                  <Link href="/book" className="text-primary-600 underline">Book one now</Link>
                </>
              ) : (
                'Loading…'
              )}
            </p>
          )}
        </section>

        {/* Past Appointments */}
        <section>
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">Past Appointments</h2>
          {past.length > 0 ? (
            <div className="space-y-4">
              {past.map((booking) => (
                <Card key={booking.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-neutral-200">
                        <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                            {getInitials(booking.doctorName)}
                          </div>
                      </div>
                      <div>
                        <CardTitle>{booking.doctorName}</CardTitle>
                        <CardDescription>{toTitleCase(booking.doctorSpecialty)}</CardDescription>
                        <div className="text-sm text-neutral-500">
                          {showDate(booking.date)} • {booking.startTime} - {booking.endTime}
                        </div>
                      </div>
                    </div>
                    <Badge variant={getStatusBadge(booking.status)}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1">{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                    </Badge>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No past appointments.</p>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}