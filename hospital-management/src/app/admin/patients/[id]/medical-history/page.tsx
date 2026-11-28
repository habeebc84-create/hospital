import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ADMIN_PATIENTS } from '@/lib/admin-data';

export function generateStaticParams() {
  return ADMIN_PATIENTS.map((p) => ({ id: p.id }));
}

export default function MedicalHistoryPage({ params }: { params: { id: string } }) {
  const patient = ADMIN_PATIENTS.find((p) => p.id === params.id);
  if (!patient) notFound();

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href={`/admin/patients/${patient.id}`} className="text-sm text-primary-600 underline">&larr; {patient.name}</Link>
      <Card>
        <CardHeader>
          <CardTitle as="h1" className="text-2xl">Medical history</CardTitle>
          <CardDescription>{patient.name} · sample record</CardDescription>
        </CardHeader>
        <CardContent>
          {patient.medicalHistory.length > 0 ? (
            <ul className="divide-y divide-neutral-200 rounded-md border border-neutral-200">
              {patient.medicalHistory.map((condition) => (
                <li key={condition} className="px-4 py-3 text-sm">{condition}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neutral-500">No conditions recorded.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
