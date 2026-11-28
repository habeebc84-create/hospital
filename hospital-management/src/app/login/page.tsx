import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Patient and staff sign-in.',
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <main className="container mx-auto max-w-md px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle as="h1">Sign in</CardTitle>
            <CardDescription>Accounts aren&apos;t switched on yet in this demo.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-neutral-600">
            <p>
              You don&apos;t need an account to book. Your bookings are saved in this browser and shown on My Bookings.
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/book" className="inline-flex h-10 items-center justify-center rounded-md bg-primary-600 px-4 font-medium text-white hover:bg-primary-700">
                Book an appointment
              </Link>
              <Link href="/my-bookings" className="inline-flex h-10 items-center justify-center rounded-md border border-neutral-300 px-4 font-medium text-neutral-800 hover:bg-neutral-100">
                My bookings
              </Link>
              <Link href="/admin" className="inline-flex h-10 items-center justify-center rounded-md px-4 font-medium text-neutral-600 hover:bg-neutral-100">
                Staff dashboard (demo, no login)
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
