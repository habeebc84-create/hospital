/**
 * Hospital Management System - Admin Layout
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import Link from 'next/link';
import type { Metadata } from 'next';
import Image from 'next/image';
import { ADMIN_DOCTORS, ADMIN_PATIENTS } from '@/lib/admin-data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  Calendar,
  FileText,
  Home,
  LogOut,
  Settings,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { ReactNode } from 'react';

const navigation = [
  { name: 'Overview', href: '/admin', icon: Home, badge: null },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3, badge: null },
  { name: 'Doctors', href: '/admin/doctors', icon: Stethoscope, badge: String(ADMIN_DOCTORS.length) },
  { name: 'Schedule', href: '/admin/schedule', icon: Calendar, badge: null },
  { name: 'Patients', href: '/admin/patients', icon: UserCheck, badge: String(ADMIN_PATIENTS.length) },
  { name: 'Bookings', href: '/admin/bookings', icon: FileText, badge: null },
  { name: 'Settings', href: '/admin/settings', icon: Settings, badge: null },
];

export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s | MediSys Admin' },
  robots: { index: false, follow: false },
};

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Sidebar */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-neutral-200 bg-white dark:bg-neutral-950">
        {/* Logo */}
        <div className="flex items-center gap-2 p-4 border-b border-neutral-200">
          <Image
            src="/logo.svg"
            alt=""
            width={32}
            height={32}
          />
          <span className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
            MediSys
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                'hover:bg-neutral-100 dark:hover:bg-neutral-900',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
              )}
            >
              <item.icon className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              <span className="flex-1">{item.name}</span>
              {item.badge && (
                <Badge variant="default" size="sm">
                  {item.badge}
                </Badge>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-neutral-200 p-4">
          <Link href="/" className="flex items-center gap-3 w-full rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-900">
            <LogOut className="h-5 w-5" />
            <span>Exit admin</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="md:ml-64 min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-neutral-200 bg-white px-4 dark:bg-neutral-950">
          <nav aria-label="Admin" className="flex-1 min-w-0 overflow-x-auto md:hidden">
            <div className="flex gap-1 whitespace-nowrap">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href} className="rounded-md px-2 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
          <div className="hidden md:block flex-1" />
          <div className="flex items-center gap-4">
            <div className="relative">
              <div aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                AU
              </div>
            </div>
            <div className="hidden sm:block text-sm">
              <div className="font-medium text-neutral-900 dark:text-neutral-100">Admin User</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Hospital Admin</div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 min-w-0">{children}</main>
      </div>
    </div>
  );
}