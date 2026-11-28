import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/site/site-header';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <main className="container mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">Page not found</h1>
        <p className="text-neutral-600 mb-8">That page doesn&apos;t exist or has moved.</p>
        <Link href="/" className="inline-flex h-10 items-center rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-700">
          Go to home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
