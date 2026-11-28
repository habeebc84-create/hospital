import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ADMIN_PATIENTS } from '@/lib/admin-data';
import { calculateAge, getInitials } from '@/lib/utils';

export function generateStaticParams() {
  return ADMIN_PATIENTS.map((p) => ({ id: p.id }));
}

export default function AdminPatientDetailPage({ params }: { params: { id: string } }) {
  const patient = ADMIN_PATIENTS.find((p) => p.id === params.id);
  if (!patient) notFound();

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href="/admin/patients" className="text-sm text-primary-600 underline">&larr; Patients</Link>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-neutral-200 bg-neutral-100 text-xl font-bold text-neutral-600">
              {getInitials(patient.name)}
            </div>
            <div>
              <CardTitle as="h1" className="text-2xl">{patient.name}</CardTitle>
              <Badge className="mt-2" variant={patient.status === 'active' ? 'success' : 'warning'}>
                {patient.status === 'active' ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div><dt className="text-neutral-500">Email</dt><dd className="font-medium">{patient.email}</dd></div>
            <div><dt className="text-neutral-500">Phone</dt><dd className="font-medium">{patient.phone}</dd></div>
            <div><dt className="text-neutral-500">Date of birth</dt><dd className="font-medium">{patient.dob} ({calculateAge(patient.dob)} yrs)</dd></div>
            <div><dt className="text-neutral-500">Insurance</dt><dd className="font-medium">{patient.insurance}</dd></div>
          </dl>
          <div className="mt-6">
            <Link href={`/admin/patients/${patient.id}/medical-history`} className="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-100">
              Medical history
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
