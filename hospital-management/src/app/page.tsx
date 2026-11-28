/**
 * Hospital Management System - Landing Page
 * Design: Patient Portal / Persuade mode (Impeccable)
 * TDD: Visual test should match design specs
 */

import Link from 'next/link';
import { SiteHeader } from '@/components/site/site-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <SiteHeader />

      <section className="bg-gradient-to-r from-primary-600 to-teal-600 text-white py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-display-md">
              Your Health, Our Priority
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/90">
              Book appointments, view your medical history, and manage your healthcare online with ease.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto bg-white text-primary-600 hover:bg-neutral-100">
                <Link href="/book">
                  Book an Appointment
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/doctors">
                  Find a Doctor
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">500+</div>
              <p className="text-sm text-neutral-600 mt-2">Experienced Doctors</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">10,000+</div>
              <p className="text-sm text-neutral-600 mt-2">Happy Patients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">24/7</div>
              <p className="text-sm text-neutral-600 mt-2">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Featured Specialists</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Meet our team of highly qualified specialists ready to provide you with the best care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Doctors will be dynamically rendered here */}
            <Card>
              <CardHeader>
                <CardTitle>Dr. Sarah Smith</CardTitle>
                <CardDescription>Cardiology Specialist</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">4.8 Rating</Badge>
                  <Button asChild variant="link" size="sm" className="p-0">
                    <Link href="/doctors/dr-smith">
                      View Profile →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dr. Michael Johnson</CardTitle>
                <CardDescription>Dermatology Specialist</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">4.9 Rating</Badge>
                  <Button asChild variant="link" size="sm" className="p-0">
                    <Link href="/doctors/dr-johnson">
                      View Profile →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dr. Anil Patel</CardTitle>
                <CardDescription>Orthopedics Specialist</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">4.7 Rating</Badge>
                  <Button asChild variant="link" size="sm" className="p-0">
                    <Link href="/doctors/dr-patel">
                      View Profile →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/doctors">
                View All Doctors
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Booking */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Quick Appointment Booking</h2>
              <p className="text-lg text-neutral-600">
                Find available slots for your preferred date and time.
              </p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <form action="/doctors" method="get" className="grid gap-4 md:grid-cols-[1fr_auto]">
                  <div>
                    <label htmlFor="home-search" className="sr-only">Search doctors by name or specialty</label>
                    <Input id="home-search" name="q" placeholder="Search doctors by name or specialty..." />
                  </div>
                  <Button type="submit" className="w-full md:w-auto">
                    Find Available Appointments
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Schedule Your Appointment?
          </h2>
          <p className="mb-8 max-w-2xl mx-auto">
            Book your appointment online 24/7. No waiting, no phone calls.
          </p>
          <Button asChild size="lg" className="bg-white text-primary-600 hover:bg-neutral-100">
            <Link href="/book">
              Book Now
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-white mb-4">MediSys</h3>
              <p className="text-sm">
                Providing quality healthcare services to our community since 1985.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/doctors" className="hover:text-white">Find a Doctor</Link></li>
                <li><Link href="/book" className="hover:text-white">Book Appointment</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>123 Medical Center Drive</li>
                <li>Cityville, ST 12345</li>
                <li>Phone: (555) 123-4567</li>
                <li>Email: info@medisys.example.com</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Hours</h4>
              <ul className="space-y-2 text-sm">
                <li>Mon-Fri: 8am - 6pm</li>
                <li>Sat: 9am - 1pm</li>
                <li>Sun: Closed</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-neutral-800 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} MediSys. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}