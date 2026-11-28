import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DEPARTMENTS } from '@/lib/mock-data';

export const metadata: Metadata = {
  title: 'About',
  description: 'About MediSys, a demo hospital slot booking and management system.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <main className="container mx-auto max-w-4xl px-4 py-8 md:px-6">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">About MediSys</h1>
        <p className="text-lg text-neutral-600 mb-8">
          MediSys lets patients find a specialist, pick a free time slot and manage their appointments, while staff
          manage doctors, schedules and patient records from one admin dashboard.
        </p>
        <p className="mb-8 rounded-md border border-warning-200 bg-warning-50 p-4 text-sm text-warning-800">
          This is a demo. Doctors and patients are sample data, and bookings are stored only in your browser.
        </p>
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Departments</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {DEPARTMENTS.map((dep) => (
            <Card key={dep.id}>
              <CardHeader>
                <CardTitle className="text-base">{dep.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">{dep.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Link href="/doctors" className="inline-flex h-10 items-center rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-700">
          Find a doctor
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
