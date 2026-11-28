/**
 * Hospital Management System - Admin Dashboard
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, CheckCircle, Clock, XCircle, TrendingUp, UserPlus, FileText } from 'lucide-react';

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Today Appointments', value: '12', change: '+2 from yesterday', Icon: Calendar },
    { label: 'Pending Bookings', value: '3', change: '-1 from yesterday', Icon: Clock },
    { label: 'Completed Today', value: '9', change: '+15%', Icon: CheckCircle },
    { label: 'No-show Rate', value: '5%', change: '-2%', Icon: XCircle },
  ];

  const recentBookings = [
    { id: 'b001', patient: 'John Doe', doctor: 'Dr. Smith', time: 'Jan 15, 09:30', status: 'confirmed' as const },
    { id: 'b002', patient: 'Jane Smith', doctor: 'Dr. Johnson', time: 'Jan 15, 10:00', status: 'pending' as const },
    { id: 'b003', patient: 'Bob Wilson', doctor: 'Dr. Patel', time: 'Jan 15, 14:00', status: 'cancelled' as const },
  ];

  const getBookingsIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Admin Dashboard</h1>
        <p className="text-neutral-600">Manage doctors, patients, and appointments (sample data)</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.label}
              </CardTitle>
              <stat.Icon className="h-4 w-4 text-neutral-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-neutral-500">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/admin/schedule">
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <Calendar className="h-8 w-8 text-primary-600 mb-2" />
              <h3 className="font-medium mb-1">Manage Schedule</h3>
              <p className="text-xs text-neutral-500">Update doctor availability</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/patients">
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <UserPlus className="h-8 w-8 text-primary-600 mb-2" />
              <h3 className="font-medium mb-1">Add Patient</h3>
              <p className="text-xs text-neutral-500">Register new patient</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/bookings">
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <TrendingUp className="h-8 w-8 text-primary-600 mb-2" />
              <h3 className="font-medium mb-1">Booking Analytics</h3>
              <p className="text-xs text-neutral-500">View trends and reports</p>
            </CardContent>
          </Card>
        </Link>

        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <FileText className="h-8 w-8 text-primary-600 mb-2" />
            <h3 className="font-medium mb-1">Export Data</h3>
            <p className="text-xs text-neutral-500">Download reports</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>Latest appointments from all doctors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-4 border rounded-md"
              >
                <div>
                  <p className="font-medium">{booking.patient}</p>
                  <p className="text-sm text-neutral-500">
                    {booking.doctor} • {booking.time}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={booking.status === 'confirmed' ? 'success' : booking.status === 'pending' ? 'warning' : 'destructive'}>
                    {getBookingsIcon(booking.status)}
                    <span className="ml-1">{booking.status}</span>
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button asChild variant="outline" size="sm">
              <Link href="/admin/bookings">
                View All Bookings →
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}