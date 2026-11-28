import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ADMIN_DOCTORS } from '@/lib/admin-data';
import { getInitials, toTitleCase } from '@/lib/utils';

export function generateStaticParams() {
  return ADMIN_DOCTORS.map((d) => ({ id: d.id }));
}

export default function AdminDoctorDetailPage({ params }: { params: { id: string } }) {
  const doctor = ADMIN_DOCTORS.find((d) => d.id === params.id);
  if (!doctor) notFound();

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href="/admin/doctors" className="text-sm text-primary-600 underline">&larr; Doctors</Link>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-neutral-200 bg-neutral-100 text-xl font-bold text-neutral-600">
              {getInitials(doctor.name)}
            </div>
            <div>
              <CardTitle as="h1" className="text-2xl">{doctor.name}</CardTitle>
              <div className="mt-2 flex gap-2">
                <Badge variant="outline">{toTitleCase(doctor.specialty)}</Badge>
                <Badge variant={doctor.isAvailable ? 'success' : 'warning'}>
                  {doctor.isAvailable ? 'Available' : 'Unavailable'}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div><dt className="text-neutral-500">Email</dt><dd className="font-medium">{doctor.email}</dd></div>
            <div><dt className="text-neutral-500">Phone</dt><dd className="font-medium">{doctor.phone}</dd></div>
          </dl>
          <div className="mt-6 flex gap-2">
            <Link href="/admin/schedule" className="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-100">View schedule</Link>
            <Link href="/admin/bookings" className="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-100">View bookings</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
