/**
 * Hospital Management System - My Bookings Page
 * Patient Portal / Operate mode (Impeccable)
 */

import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getInitials } from '@/lib/utils';
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';

interface Booking {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar?: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
}

const MY_BOOKINGS: Booking[] = [
  {
    id: 'booking-001',
    doctorId: 'dr-smith',
    doctorName: 'Dr. Sarah Smith',
    doctorSpecialty: 'cardiology',
    doctorAvatar: '/doctors/dr-smith.jpg',
    date: '2024-01-15',
    startTime: '09:30',
    endTime: '10:00',
    status: 'confirmed',
    notes: 'Routine checkup',
  },
  {
    id: 'booking-002',
    doctorId: 'dr-johnson',
    doctorName: 'Dr. Michael Johnson',
    doctorSpecialty: 'dermatology',
    doctorAvatar: '/doctors/dr-johnson.jpg',
    date: '2024-01-20',
    startTime: '14:00',
    endTime: '14:30',
    status: 'pending',
    notes: 'Skin consultation for acne',
  },
];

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
  const upcoming = MY_BOOKINGS.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const past = MY_BOOKINGS.filter(b => b.status === 'completed' || b.status === 'cancelled');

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
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">My Bookings</h1>
          <p className="text-lg text-neutral-600">
            View and manage your upcoming and past appointments.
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
                          {booking.doctorAvatar ? (
                            <Image
                              src={booking.doctorAvatar}
                              alt={booking.doctorName}
                              width={48}
                              height={48}
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                              {getInitials(booking.doctorName)}
                            </div>
                          )}
                        </div>
                        <div>
                          <CardTitle>{booking.doctorName}</CardTitle>
                          <CardDescription>{booking.doctorSpecialty}</CardDescription>
                          <div className="flex items-center gap-4 mt-1 text-sm text-neutral-500">
                            <span>{new Date(booking.date).toLocaleDateString()}</span>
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
                    {booking.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Reschedule
                        </Button>
                        <Button size="sm" variant="destructive">
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No upcoming appointments.</p>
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
                        {booking.doctorAvatar ? (
                          <Image
                            src={booking.doctorAvatar}
                            alt={booking.doctorName}
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                            {getInitials(booking.doctorName)}
                          </div>
                        )}
                      </div>
                      <div>
                        <CardTitle>{booking.doctorName}</CardTitle>
                        <CardDescription>{booking.doctorSpecialty}</CardDescription>
                        <div className="text-sm text-neutral-500">
                          {new Date(booking.date).toLocaleDateString()} • {booking.startTime} - {booking.endTime}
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