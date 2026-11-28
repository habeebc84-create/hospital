/**
 * Hospital Management System - Doctors Admin Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, UserPlus, Edit, Shield } from 'lucide-react';
import { getInitials } from '@/lib/utils';

const DOCTORS: Array<{ id: string; name: string; specialty: string; email: string; phone: string; isAvailable: boolean; avatar?: string }> = [
  { id: 'dr-smith', name: 'Dr. Sarah Smith', specialty: 'cardiology', email: 'sarah@hospital.com', phone: '+1 (555) 111-1111', isAvailable: true },
  { id: 'dr-johnson', name: 'Dr. Michael Johnson', specialty: 'dermatology', email: 'm.johnson@hospital.com', phone: '+1 (555) 222-2222', isAvailable: true },
  { id: 'dr-patel', name: 'Dr. Anil Patel', specialty: 'orthopedics', email: 'a.patel@hospital.com', phone: '+1 (555) 333-3333', isAvailable: false },
];

export default function DoctorsAdminPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Doctors</h1>
          <p className="text-neutral-600">Manage your medical staff</p>
        </div>
        <Link href="/admin/doctors/new">
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Doctor
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input placeholder="Search doctors..." className="pl-10" />
            </div>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Specialties</option>
              <option>Cardiology</option>
              <option>Dermatology</option>
              <option>Orthopedics</option>
            </select>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Status</option>
              <option>Available</option>
              <option>Unavailable</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Doctors List */}
      <div className="space-y-4">
        {DOCTORS.map((doctor) => (
          <Card key={doctor.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-neutral-200">
                    {doctor.avatar ? (
                      <Image src={doctor.avatar} alt={doctor.name} width={48} height={48} className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                        {getInitials(doctor.name)}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-neutral-900">{doctor.name}</div>
                    <div className="text-sm text-neutral-500">{doctor.specialty}</div>
                    <div className="text-xs text-neutral-400">{doctor.email} • {doctor.phone}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={doctor.isAvailable ? 'success' : 'warning'}>
                    {doctor.isAvailable ? 'Available' : 'Unavailable'}
                  </Badge>
                  <Link href={`/admin/doctors/${doctor.id}`}>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm">
                    <Shield className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}