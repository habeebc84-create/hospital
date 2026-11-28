/**
 * Hospital Management System - Patients Admin Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, UserPlus, Shield, FileText } from 'lucide-react';
import { getInitials } from '@/lib/utils';

const PATIENTS: Array<{ id: string; name: string; email: string; phone: string; dob: string; medicalHistory: string[]; insurance: string; status: 'active' | 'inactive'; avatar?: string }> = [
  { id: 'patient-001', name: 'John Doe', email: 'john@example.com', phone: '+1 (555) 123-4567', dob: '1985-06-15', medicalHistory: ['Hypertension', 'High Cholesterol'], insurance: 'Blue Cross', status: 'active' as const },
  { id: 'patient-002', name: 'Jane Smith', email: 'jane@example.com', phone: '+1 (555) 987-6543', dob: '1990-03-22', medicalHistory: ['Migraine', 'Nutritional deficiency'], insurance: 'Aetna', status: 'active' as const },
  { id: 'patient-003', name: 'Bob Wilson', email: 'bob@example.com', phone: '+1 (555) 456-7890', dob: '1978-11-10', medicalHistory: ['Diabetes', 'Arthritis'], insurance: 'United', status: 'active' as const },
  { id: 'patient-004', name: 'Alice Brown', email: 'alice@example.com', phone: '+1 (555) 234-5678', dob: '1992-07-25', medicalHistory: ['Asthma'], insurance: 'Cigna', status: 'inactive' as const },
];

export default function PatientsAdminPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Patients</h1>
          <p className="text-neutral-600">Manage patient records and medical history</p>
        </div>
        <Link href="/admin/patients/new">
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Patient
          </Button>
        </Link>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">{PATIENTS.filter(p => p.status === 'active').length}</div>
            <p className="text-sm text-neutral-500">Active Patients</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">
              {PATIENTS.filter(p => new Date(p.dob) > new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000)).length}
            </div>
            <p className="text-sm text-neutral-500">Under 18</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600">
              {PATIENTS.reduce((sum, p) => sum + (p.medicalHistory?.length || 0), 0)}
            </div>
            <p className="text-sm text-neutral-500">Total Conditions</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input placeholder="Search patients by name, email, or phone..." className="pl-10" />
            </div>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
            <select className="border border-neutral-300 rounded-md px-3 py-2 text-sm">
              <option>All Insurances</option>
              <option>Blue Cross</option>
              <option>Aetna</option>
              <option>United</option>
              <option>Cigna</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Patients List */}
      <div className="space-y-4">
        {PATIENTS.map((patient) => (
          <Card key={patient.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-neutral-200">
                    {patient.avatar ? (
                      <Image src={patient.avatar} alt={patient.name} width={48} height={48} className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-sm font-bold text-neutral-600">
                        {getInitials(patient.name)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-neutral-900">{patient.name}</div>
                    <div className="text-sm text-neutral-500">{patient.phone} • {patient.email}</div>
                    <div className="text-xs text-neutral-400">
                      DOB: {new Date(patient.dob).toLocaleDateString()} •
                      Insurance: {patient.insurance}
                    </div>
                    {patient.medicalHistory.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {patient.medicalHistory.slice(0, 3).map((condition) => (
                          <span key={condition} className="text-xs bg-neutral-100 px-2 py-0.5 rounded">
                            {condition}
                          </span>
                        ))}
                        {patient.medicalHistory.length > 3 && (
                          <span className="text-xs text-neutral-500">
                            +{patient.medicalHistory.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={patient.status === 'active' ? 'success' : 'warning'}>
                    {patient.status}
                  </Badge>
                  <Link href={`/admin/patients/${patient.id}`}>
                    <Button variant="ghost" size="sm">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/admin/patients/${patient.id}/medical-history`}>
                    <Button variant="ghost" size="sm">
                      <Shield className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}