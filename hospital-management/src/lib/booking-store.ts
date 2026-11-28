/**
 * Browser-only booking storage for the demo.
 * There is no database yet, so bookings live in this browser's localStorage.
 */
export interface StoredBooking {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string; // YYYY-MM-DD (local date)
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
}

const KEY = 'medisys-bookings-v1';

export function loadBookings(): StoredBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: StoredBooking[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, JSON.stringify(bookings));
}

export function addBooking(booking: Omit<StoredBooking, 'id' | 'createdAt' | 'status'>): StoredBooking {
  const created: StoredBooking = {
    ...booking,
    id: `booking-${Date.now().toString(36)}`,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };
  saveBookings([...loadBookings(), created]);
  return created;
}

export function cancelBooking(id: string): StoredBooking[] {
  const next = loadBookings().map((b) => (b.id === id ? { ...b, status: 'cancelled' as const } : b));
  saveBookings(next);
  return next;
}

/** Slot keys already taken in this browser, e.g. "dr-smith|2026-12-01|09:30" */
export function takenSlotKeys(): Set<string> {
  return new Set(
    loadBookings()
      .filter((b) => b.status !== 'cancelled')
      .map((b) => `${b.doctorId}|${b.date}|${b.startTime}`)
  );
}

/** Local YYYY-MM-DD (toISOString would shift the day in timezones ahead of UTC, like IST). */
export function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
