/**
 * Hospital Management System - Admin Bookings Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CheckCircle, Clock, XCircle, Calendar, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const BOOKINGS = [
  { id: 'b001', patient: 'John Doe', doctor: 'Dr. Smith', date: '2024-01-15', time: '09:30', status: 'confirmed' as const, specialty: 'Cardiology' },
  { id: 'b002', patient: 'Jane Smith', doctor: 'Dr. Johnson', date: '2024-01-15', time: '10:00', status: 'pending' as const, specialty: 'Dermatology' },
  { id: 'b003', patient: 'Bob Wilson', doctor: 'Dr. Patel', date: '2024-01-15', time: '14:00', status: 'cancelled' as const, specialty: 'Orthopedics' },
  { id: 'b004', patient: 'Alice Brown', doctor: 'Dr. Smith', date: '2024-01-16', time: '11:00', status: 'pending' as const, specialty: 'Cardiology' },
  { id: 'b005', patient: 'Charlie Davis', doctor: 'Dr. Johnson', date: '2024-01-16', time: '09:00', status: 'confirmed' as const, specialty: 'Dermatology' },
];

const getStatusBadge = (status: string) => {
  return {
    confirmed: { variant: 'success' as const, icon: <CheckCircle className="h-3 w-3" />, label: 'Confirmed' },
    pending: { variant: 'warning' as const, icon: <Clock className="h-3 w-3" />, label: 'Pending' },
    cancelled: { variant: 'destructive' as const, icon: <XCircle className="h-3 w-3" />, label: 'Cancelled' },
    completed: { variant: 'default' as const, icon: <Calendar className="h-3 w-3" />, label: 'Completed' },
  }[status] || { variant: 'default' as const, icon: <Calendar className="h-3 w-3" />, label: status };
};

export default function AdminBookingsPage() {
  const stats = [
    { label: 'Today', value: '6', status: 'pending' },
    { label: 'This Week', value: '28', status: 'any' },
    { label: 'Cancelled', value: '3', status: 'cancelled' },
    { label: 'Completed', value: '19', status: 'completed' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Bookings</h1>
          <p className="text-neutral-600">Manage all appointments and patient bookings</p>
        </div>
        <Link href="/book">
          <Button variant="outline">
            View Patient Booking →
          </Button>
        </Link>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary-600">{stat.value}</div>
              <p className="text-sm text-neutral-500">{stat.label} Appointments</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input placeholder="Search by patient name, doctor, or status..." className="pl-10" />
            </div>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Status</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Cancelled</option>
              <option>Completed</option>
            </select>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Specialties</option>
              <option>Cardiology</option>
              <option>Dermatology</option>
              <option>Orthopedics</option>
            </select>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Dates</option>
              <option>Today</option>
              <option>This Week</option>
              <option>January 2024</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Bookings</CardTitle>
          <CardDescription>{BOOKINGS.length} total bookings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left px-4 py-2 font-medium text-neutral-600">Patient</th>
                  <th className="text-left px-4 py-2 font-medium text-neutral-600">Doctor</th>
                  <th className="text-left px-4 py-2 font-medium text-neutral-600">Specialty</th>
                  <th className="text-left px-4 py-2 font-medium text-neutral-600">Date</th>
                  <th className="text-left px-4 py-2 font-medium text-neutral-600">Time</th>
                  <th className="text-left px-4 py-2 font-medium text-neutral-600">Status</th>
                  <th className="text-center px-4 py-2 font-medium text-neutral-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {BOOKINGS.map((booking) => (
                  <tr key={booking.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                    <td className="px-4 py-2 font-medium">{booking.patient}</td>
                    <td className="px-4 py-2">{booking.doctor}</td>
                    <td className="px-4 py-2">
                      <Badge variant="outline" size="sm">{booking.specialty}</Badge>
                    </td>
                    <td className="px-4 py-2">{new Date(booking.date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{booking.time}</td>
                    <td className="px-4 py-2">
                      <Badge variant={getStatusBadge(booking.status).variant}>
                        {getStatusBadge(booking.status).icon}
                        <span className="ml-1">{getStatusBadge(booking.status).label}</span>
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="ghost" size="sm">View</Button>
                        {booking.status === 'pending' && (
                          <Button variant="ghost" size="sm" className="text-error-600 hover:text-error-700">
                            Cancel
                          </Button>
                        )}
                        {booking.status === 'pending' && (
                          <Button size="sm" className="text-xs">
                            Confirm
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-neutral-500">
              Showing 1-5 of {BOOKINGS.length} bookings
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Previous</Button>
              <Button size="sm">1</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}