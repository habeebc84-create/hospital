'use client';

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
import { calculateAge, getInitials } from '@/lib/utils';
import { useState } from 'react';
import { ADMIN_PATIENTS as PATIENTS } from '@/lib/admin-data';

export default function PatientsAdminPage() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [insurance, setInsurance] = useState('all');
  const q = query.trim().toLowerCase();
  const visible = PATIENTS.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.phone.replace(/\D/g, '').includes(q.replace(/\D/g, '') || '§')) &&
      (status === 'all' || p.status === status) &&
      (insurance === 'all' || p.insurance === insurance)
  );
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Patients</h1>
          <p className="text-neutral-600">Manage patient records and medical history</p>
        </div>
        <Button asChild>
          <Link href="/admin/patients/new">
            <UserPlus className="h-4 w-4 mr-2" />
            Add Patient
          </Link>
        </Button>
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
              {PATIENTS.filter((p) => calculateAge(p.dob) < 18).length}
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
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input aria-label="Search patients" placeholder="Search patients by name, email, or phone..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <select aria-label="Filter by status" className="h-10 border border-neutral-300 rounded-md bg-white px-3 text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <select aria-label="Filter by insurance" className="h-10 border border-neutral-300 rounded-md bg-white px-3 text-sm" value={insurance} onChange={(e) => setInsurance(e.target.value)}>
              <option value="all">All Insurances</option>
              {Array.from(new Set(PATIENTS.map((p) => p.insurance))).map((ins) => (
                <option key={ins} value={ins}>{ins}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Patients List */}
      <div className="space-y-4">
        {visible.length === 0 && <p className="text-neutral-500">No patients match these filters.</p>}
        {visible.map((patient) => (
          <Card key={patient.id}>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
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
                    <div className="text-sm text-neutral-500 break-all">{patient.phone} • {patient.email}</div>
                    <div className="text-xs text-neutral-400">
                      DOB: {patient.dob} •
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
                    {patient.status === 'active' ? 'Active' : 'Inactive'}
                  </Badge>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/patients/${patient.id}`} aria-label={`View ${patient.name}'s record`}>
                      <FileText className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/patients/${patient.id}/medical-history`} aria-label={`${patient.name}'s medical history`}>
                      <Shield className="h-4 w-4" />
                    </Link>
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