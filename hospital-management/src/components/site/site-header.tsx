import Link from 'next/link';
import Image from 'next/image';

const NAV = [
  { href: '/doctors', label: 'Find a Doctor' },
  { href: '/book', label: 'Book' },
  { href: '/my-bookings', label: 'My Bookings' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo.svg" alt="" width={32} height={32} priority />
          <span className="font-semibold text-lg text-neutral-900">MediSys</span>
        </Link>
        <nav aria-label="Main" className="hidden md:flex items-center gap-6">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-neutral-600 hover:text-primary-600">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/login"
          className="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
        >
          Login
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-8 mt-16">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} MediSys. Demo hospital management system.</p>
      </div>
    </footer>
  );
}
