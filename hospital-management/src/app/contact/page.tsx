import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'How to reach the hospital and book an appointment.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <main className="container mx-auto max-w-3xl px-4 py-8 md:px-6">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">Contact</h1>
        <p className="text-lg text-neutral-600 mb-8">The fastest way to see a doctor is to book a slot online.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Book online</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-neutral-600">
              <p>Pick a doctor, date and time in under a minute.</p>
              <Link href="/book" className="font-medium text-primary-600 underline">Book an appointment</Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Hospital details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-neutral-600">
              <p>Opening hours for bookings: Monday to Saturday, 9:00 AM to 5:00 PM.</p>
              <p className="rounded-md bg-neutral-100 p-2 text-neutral-500">
                Demo: the hospital&apos;s real address, phone number and email still need to be added here.
              </p>
            </CardContent>
          </Card>
        </div>
        <p className="mt-8 text-sm text-error-700">In a medical emergency, call your local emergency number (112 in India) instead of booking online.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
