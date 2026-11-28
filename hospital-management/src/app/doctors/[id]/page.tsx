import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DOCTORS } from '@/lib/mock-data';
import { getInitials, toTitleCase } from '@/lib/utils';

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ id: d.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const doctor = DOCTORS.find((d) => d.id === params.id);
  return doctor
    ? { title: doctor.name, description: `${doctor.name}, ${doctor.department}. ${doctor.bio}` }
    : { title: 'Doctor not found' };
}

export default function DoctorProfilePage({ params }: { params: { id: string } }) {
  const doctor = DOCTORS.find((d) => d.id === params.id);
  if (!doctor) notFound();

  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <main className="container mx-auto max-w-3xl px-4 py-8 md:px-6">
        <Link href="/doctors" className="text-sm text-primary-600 underline">&larr; All doctors</Link>
        <Card className="mt-4">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-neutral-200 bg-neutral-100 text-2xl font-bold text-neutral-600">
                {getInitials(doctor.name)}
              </div>
              <div>
                <CardTitle as="h1" className="text-2xl">{doctor.name}</CardTitle>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">{toTitleCase(doctor.specialty)}</Badge>
                  <Badge variant="success">★ {doctor.rating}</Badge>
                  <Badge variant={doctor.isAvailable ? 'success' : 'warning'}>
                    {doctor.isAvailable ? 'Taking appointments' : 'Currently unavailable'}
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-neutral-700">{doctor.bio}</p>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-neutral-500">Department</dt>
                <dd className="font-medium">{doctor.department}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Experience</dt>
                <dd className="font-medium">{doctor.experience}+ years</dd>
              </div>
            </dl>
            {doctor.isAvailable && (
              <Link
                href={`/book?doctor=${doctor.id}`}
                className="inline-flex h-10 items-center rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-700"
              >
                Book with {doctor.name.replace('Dr. ', 'Dr ')}
              </Link>
            )}
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
