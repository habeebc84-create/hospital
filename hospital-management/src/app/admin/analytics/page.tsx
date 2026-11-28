/**
 * Hospital Management System - Admin Analytics Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, Calendar, Users, Stethoscope, BarChart3 } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const stats = [
    { label: 'Total Appointments', value: '124', change: '+15%', changeType: 'increase' },
    { label: 'No-show Rate', value: '5%', change: '-2%', changeType: 'decrease' },
    { label: 'Avg Wait Time', value: '8 min', change: '-3 min', changeType: 'decrease' },
    { label: 'Patient Satisfaction', value: '4.8/5', change: '+0.2', changeType: 'increase' },
  ];

  const topDoctors = [
    { name: 'Dr. Sarah Smith', specialty: 'Cardiology', bookings: 32, satisfaction: 4.9 },
    { name: 'Dr. Michael Johnson', specialty: 'Dermatology', bookings: 28, satisfaction: 4.9 },
    { name: 'Dr. Anil Patel', specialty: 'Orthopedics', bookings: 25, satisfaction: 4.7 },
  ];

  const monthlyData = [
    { month: 'Jan', appointments: 85, revenue: 28500 },
    { month: 'Feb', appointments: 92, revenue: 31000 },
    { month: 'Mar', appointments: 78, revenue: 26500 },
    { month: 'Apr', appointments: 105, revenue: 35000 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Analytics</h1>
        <p className="text-neutral-600">Booking trends and performance metrics (sample numbers until a database is connected)</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.label}
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-neutral-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={cn('text-xs', stat.changeType === 'increase' ? 'text-success-600' : 'text-error-600')}>
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>January - April 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-neutral-50 rounded-md flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-neutral-400 mx-auto mb-2" />
                <p className="text-sm text-neutral-500">Chart visualization would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Appointments Trend</CardTitle>
            <CardDescription>Weekly booking volume</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-neutral-50 rounded-md flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-2" />
                <p className="text-sm text-neutral-500">Chart visualization would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Doctors */}
      <Card>
        <CardHeader>
          <CardTitle>Top Doctors by Bookings</CardTitle>
          <CardDescription>This quarter performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topDoctors.map((doctor, i) => (
              <div key={doctor.name} className="flex items-center justify-between p-4 border rounded-md">
                <div>
                  <p className="font-medium">{doctor.name}</p>
                  <p className="text-sm text-neutral-500">{doctor.specialty}</p>
                </div>
                <div className="text-right">
                  <div className="font-medium">{doctor.bookings} bookings</div>
                  <div className="text-sm text-neutral-500">
                    Satisfaction: {doctor.satisfaction}★
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Metrics Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Doctor Utilization</CardTitle>
            <CardDescription>Average slots booked per doctor</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">78%</div>
              <p className="text-sm text-neutral-500">Above industry average</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Patient Retention</CardTitle>
            <CardDescription>Repeat bookings rate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">85%</div>
              <p className="text-sm text-neutral-500">Healthy retention</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Average Lead Time</CardTitle>
            <CardDescription>Days from booking to appointment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">4.2</div>
              <p className="text-sm text-neutral-500">days average</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}