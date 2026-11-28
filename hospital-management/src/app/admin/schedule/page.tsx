/**
 * Hospital Management System - Doctor Schedule Admin Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import { Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const SCHEDULE_DATA = {
  doctors: [
    { id: 'dr-smith', name: 'Dr. Sarah Smith', specialty: 'cardiology' },
    { id: 'dr-johnson', name: 'Dr. Michael Johnson', specialty: 'dermatology' },
    { id: 'dr-patel', name: 'Dr. Anil Patel', specialty: 'orthopedics' },
  ],
  weeks: Array.from({ length: 4 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i * 7);
    return {
      start: date.toISOString().split('T')[0],
      slots: [
        { day: 'Mon', time: '08:00-17:00', available: true },
        { day: 'Tue', time: '08:00-17:00', available: true },
        { day: 'Wed', time: '08:00-17:00', available: true },
        { day: 'Thu', time: '08:00-17:00', available: true },
        { day: 'Fri', time: '08:00-17:00', available: true },
        { day: 'Sat', time: '09:00-13:00', available: false },
      ],
    };
  }),
};

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Doctor Schedule</h1>
          <p className="text-neutral-600">Manage availability and time off</p>
        </div>
        <Button>
          <Calendar className="h-4 w-4 mr-2" />
          Switch to Calendar View
        </Button>
      </div>

      {/* Doctors Tabs */}
      <div className="space-y-4">
        {SCHEDULE_DATA.doctors.map((doctor) => (
          <Card key={doctor.id}>
            <CardHeader>
              <CardTitle className="text-base">{doctor.name}</CardTitle>
              <CardDescription>{doctor.specialty}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Weekly Schedule Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-neutral-200">
                        <th className="text-left px-4 py-2 font-medium text-neutral-600">Day</th>
                        <th className="text-left px-4 py-2 font-medium text-neutral-600">Time</th>
                        <th className="text-left px-4 py-2 font-medium text-neutral-600">Status</th>
                        <th className="text-left px-4 py-2 font-medium text-neutral-600">Slots</th>
                        <th className="text-center px-4 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SCHEDULE_DATA.weeks[0].slots.map((slot, i) => (
                        <tr key={i} className="border-b border-neutral-100 last:border-0">
                          <td className="px-4 py-2">{slot.day}</td>
                          <td className="px-4 py-2">{slot.time}</td>
                          <td className="px-4 py-2">
                            <Badge variant={slot.available ? 'success' : 'warning'}>
                              {slot.available ? 'Available' : 'Unavailable'}
                            </Badge>
                          </td>
                          <td className="px-4 py-2">
                            <span className="text-neutral-500">30-min slots</span>
                          </td>
                          <td className="px-4 py-2 text-center">
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm">
                    Block Day Off
                  </Button>
                  <Button variant="outline" size="sm">
                    Import Schedule
                  </Button>
                  <Button variant="outline" size="sm">
                    Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Schedule Analytics</CardTitle>
          <CardDescription>Doctor utilization and coverage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-neutral-50 rounded-md">
              <div className="text-2xl font-bold text-primary-600">85%</div>
              <p className="text-sm text-neutral-500">Week Coverage</p>
            </div>
            <div className="text-center p-4 bg-neutral-50 rounded-md">
              <div className="text-2xl font-bold text-primary-600">320</div>
              <p className="text-sm text-neutral-500">Slots This Week</p>
            </div>
            <div className="text-center p-4 bg-neutral-50 rounded-md">
              <div className="text-2xl font-bold text-primary-600">92%</div>
              <p className="text-sm text-neutral-500">Show Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}