'use client';

/**
 * Hospital Management System - Admin Bookings Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 *
 * Shows the sample bookings plus any bookings made in this browser on /book.
 * Confirm / cancel work; changes to browser bookings are saved, changes to
 * sample rows last until the page reloads (no database connected yet).
 */

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CheckCircle, Clock, XCircle, Calendar, Search } from 'lucide-react';
import { loadBookings, saveBookings, toLocalDateString } from '@/lib/booking-store';
import { toTitleCase } from '@/lib/utils';

type Status = 'confirmed' | 'pending' | 'cancelled' | 'completed';

interface Row {
  id: string;
  patient: string;
  doctor: string;
  date: string;
  time: string;
  status: Status;
  specialty: string;
  source: 'sample' | 'browser';
}

const SAMPLE_BOOKINGS: Row[] = [
  { id: 'b001', patient: 'John Doe', doctor: 'Dr. Smith', date: '2024-01-15', time: '09:30', status: 'completed', specialty: 'Cardiology', source: 'sample' },
  { id: 'b002', patient: 'Jane Smith', doctor: 'Dr. Johnson', date: '2024-01-15', time: '10:00', status: 'completed', specialty: 'Dermatology', source: 'sample' },
  { id: 'b003', patient: 'Bob Wilson', doctor: 'Dr. Patel', date: '2024-01-15', time: '14:00', status: 'cancelled', specialty: 'Orthopedics', source: 'sample' },
  { id: 'b004', patient: 'Alice Brown', doctor: 'Dr. Smith', date: '2024-01-16', time: '11:00', status: 'pending', specialty: 'Cardiology', source: 'sample' },
  { id: 'b005', patient: 'Charlie Davis', doctor: 'Dr. Johnson', date: '2024-01-16', time: '09:00', status: 'confirmed', specialty: 'Dermatology', source: 'sample' },
];

const STATUS_BADGE: Record<Status, { variant: 'success' | 'warning' | 'destructive' | 'default'; icon: JSX.Element; label: string }> = {
  confirmed: { variant: 'success', icon: <CheckCircle className="h-3 w-3" />, label: 'Confirmed' },
  pending: { variant: 'warning', icon: <Clock className="h-3 w-3" />, label: 'Pending' },
  cancelled: { variant: 'destructive', icon: <XCircle className="h-3 w-3" />, label: 'Cancelled' },
  completed: { variant: 'default', icon: <Calendar className="h-3 w-3" />, label: 'Completed' },
};

const showDate = (d: string) => {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(y, m - 1, day).toLocaleDateString();
};

export default function AdminBookingsPage() {
  const [rows, setRows] = useState<Row[]>(SAMPLE_BOOKINGS);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | Status>('all');
  const [specialty, setSpecialty] = useState('all');

  useEffect(() => {
    const browserRows: Row[] = loadBookings().map((b) => ({
      id: b.id,
      patient: 'You (this browser)',
      doctor: b.doctorName,
      date: b.date,
      time: b.startTime,
      status: b.status,
      specialty: toTitleCase(b.doctorSpecialty),
      source: 'browser',
    }));
    setRows([...browserRows, ...SAMPLE_BOOKINGS]);
  }, []);

  const setRowStatus = (id: string, next: Status) => {
    setRows((current) => current.map((r) => (r.id === id ? { ...r, status: next } : r)));
    const stored = loadBookings();
    if (stored.some((b) => b.id === id)) {
      saveBookings(stored.map((b) => (b.id === id ? { ...b, status: next } : b)));
    }
  };

  const specialties = useMemo(() => Array.from(new Set(rows.map((r) => r.specialty))).sort(), [rows]);

  const q = query.trim().toLowerCase();
  const visible = rows.filter(
    (r) =>
      (status === 'all' || r.status === status) &&
      (specialty === 'all' || r.specialty === specialty) &&
      (!q || r.patient.toLowerCase().includes(q) || r.doctor.toLowerCase().includes(q) || r.status.includes(q))
  );

  const today = toLocalDateString(new Date());
  const stats = [
    { label: 'Today', value: rows.filter((r) => r.date === today && r.status !== 'cancelled').length },
    { label: 'Upcoming', value: rows.filter((r) => r.date >= today && (r.status === 'confirmed' || r.status === 'pending')).length },
    { label: 'Cancelled', value: rows.filter((r) => r.status === 'cancelled').length },
    { label: 'Completed', value: rows.filter((r) => r.status === 'completed').length },
  ];

  const selectClass = 'h-10 border border-neutral-300 rounded-md bg-white px-3 text-sm';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Bookings</h1>
          <p className="text-neutral-600">Sample bookings plus bookings made in this browser</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/book">View Patient Booking →</Link>
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary-600">{stat.value}</div>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input
                aria-label="Search bookings"
                placeholder="Search by patient, doctor, or status..."
                className="pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select aria-label="Filter by status" className={selectClass} value={status} onChange={(e) => setStatus(e.target.value as 'all' | Status)}>
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
            <select aria-label="Filter by specialty" className={selectClass} value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
              <option value="all">All Specialties</option>
              {specialties.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle as="h2">All Bookings</CardTitle>
          <CardDescription>
            Showing {visible.length} of {rows.length} bookings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th scope="col" className="text-left px-4 py-2 font-medium text-neutral-600">Patient</th>
                  <th scope="col" className="text-left px-4 py-2 font-medium text-neutral-600">Doctor</th>
                  <th scope="col" className="text-left px-4 py-2 font-medium text-neutral-600">Specialty</th>
                  <th scope="col" className="text-left px-4 py-2 font-medium text-neutral-600">Date</th>
                  <th scope="col" className="text-left px-4 py-2 font-medium text-neutral-600">Time</th>
                  <th scope="col" className="text-left px-4 py-2 font-medium text-neutral-600">Status</th>
                  <th scope="col" className="text-center px-4 py-2 font-medium text-neutral-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-neutral-500">No bookings match these filters.</td>
                  </tr>
                )}
                {visible.map((booking) => {
                  const badge = STATUS_BADGE[booking.status];
                  return (
                    <tr key={booking.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                      <td className="px-4 py-2 font-medium">{booking.patient}</td>
                      <td className="px-4 py-2">{booking.doctor}</td>
                      <td className="px-4 py-2">
                        <Badge variant="outline" size="sm">{booking.specialty}</Badge>
                      </td>
                      <td className="px-4 py-2">{showDate(booking.date)}</td>
                      <td className="px-4 py-2">{booking.time}</td>
                      <td className="px-4 py-2">
                        <Badge variant={badge.variant}>
                          {badge.icon}
                          <span className="ml-1">{badge.label}</span>
                        </Badge>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {booking.status === 'pending' && (
                            <Button size="sm" className="text-xs" onClick={() => setRowStatus(booking.id, 'confirmed')}>
                              Confirm
                            </Button>
                          )}
                          {(booking.status === 'pending' || booking.status === 'confirmed') && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-error-600 hover:text-error-700"
                              onClick={() => setRowStatus(booking.id, 'cancelled')}
                            >
                              Cancel
                            </Button>
                          )}
                          {(booking.status === 'cancelled' || booking.status === 'completed') && (
                            <span className="text-xs text-neutral-400">—</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
