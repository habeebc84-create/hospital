# Hospital Management System - Project Plan

## Overview
A **patient + admin hospital management system** with slot booking, built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Target Users
- **Patients**: Book appointments, view available slots, manage bookings, view history
- **Doctors/Staff**: Manage schedules, view patient list, approve/modify bookings, analytics

---

## Core Features

### Patient Portal
1. **Landing Page** — Hospital info, featured doctors, CTA to book
2. **Authentication** — Email/password + magic link (mock)
3. **Doctor Directory** — Search/filter by specialty, availability, rating
4. **Slot Booking** — Calendar view, real-time availability, confirmation
5. **My Bookings** — Upcoming, past, cancel/reschedule
6. **Profile** — Personal info, medical history (mock)

### Admin Dashboard
1. **Overview** — Today's appointments, stats, quick actions
2. **Doctor Schedule** — Weekly calendar, block slots, manage availability
3. **Patient Management** — List, search, view details, medical notes
4. **Booking Management** — All bookings, status filters, bulk actions
5. **Analytics** — Booking trends, no-show rates, revenue (mock)
6. **Settings** — Hospital info, departments, notification prefs

---

## Technical Architecture

### Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + CSS Variables for theming
- **State**: React Query (server) + Zustand (client UI)
- **Forms**: React Hook Form + Zod validation
- **Auth**: NextAuth.js (mock provider)
- **Testing**: Vitest + React Testing Library + Playwright

### Project Structure
```
src/
├── app/
│   ├── (patient)/          # Patient portal routes
│   │   ├── page.tsx        # Landing
│   │   ├── login/
│   │   ├── doctors/
│   │   ├── booking/
│   │   ├── bookings/
│   │   └── profile/
│   ├── (admin)/            # Admin dashboard routes
│   │   ├── dashboard/
│   │   ├── schedule/
│   │   ├── patients/
│   │   ├── bookings/
│   │   ├── analytics/
│   │   └── settings/
│   ├── api/                # API routes
│   │   ├── doctors/
│   │   ├── slots/
│   │   ├── bookings/
│   │   └── auth/
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/                 # Base components (Button, Input, etc.)
│   ├── patient/            # Patient-specific components
│   ├── admin/              # Admin-specific components
│   └── shared/             # Shared components
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── mock-data.ts        # Mock database
│   ├── api.ts              # API client
│   ├── auth.ts             # Auth config
│   └── utils.ts
├── hooks/                  # Custom React hooks
├── store/                  # Zustand stores
└── styles/                 # Design tokens, theme
```

---

## Design System (Healthcare Focus)

### Color Palette
- **Primary**: Trust blue `#0066CC` — medical trust, reliability
- **Secondary**: Calm teal `#009688` — healing, calm
- **Accent**: Warm amber `#F59E0B` — alerts, CTAs
- **Success**: Medical green `#10B981` — confirmed, healthy
- **Error**: Clinical red `#EF4444` — urgent, errors
- **Neutral**: Clean grays `#F8FAFC` → `#0F172A`

### Typography
- **Display**: Inter (variable) — clean, modern, legible
- **Body**: Inter — consistent, accessible
- **Scale**: 12/14/16/18/20/24/30/36/48px

### Spacing
- **Base**: 4px grid
- **Scale**: 4/8/12/16/24/32/48/64px

### Components
- **Button**: Primary, Secondary, Ghost, Destructive, sizes
- **Input**: Text, Select, Date, Time, Search
- **Card**: Default, Elevated, Outlined
- **Modal**: Dialog, Drawer, Alert
- **Table**: Sortable, Paginated, Row actions
- **Badge**: Status (pending/confirmed/cancelled/completed)
- **Avatar**: Doctor, Patient
- **Calendar**: Slot selection, availability heatmap

---

## Data Models

```typescript
// Core types
interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  avatar: string;
  rating: number;
  experience: number;
  availability: Slot[];
}

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  medicalHistory: string[];
}

interface Slot {
  id: string;
  doctorId: string;
  date: string;      // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  isBooked: boolean;
  bookingId?: string;
}

interface Booking {
  id: string;
  patientId: string;
  doctorId: string;
  slotId: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
}
```

---

## Task Breakdown

### Phase 1: Foundation (Tasks 2-3)
- [ ] Design system tokens & Tailwind config
- [ ] Next.js project init with all tooling

### Phase 2: Core Components (Task 4)
- [ ] Button, Input, Select, Card, Modal, Table, Badge, Avatar
- [ ] Calendar/SlotPicker component
- [ ] Component tests (Vitest)

### Phase 3: Data Layer (Task 7)
- [ ] TypeScript types
- [ ] Mock data (10 doctors, 20 patients, 2 weeks of slots)
- [ ] API routes (RESTful)
- [ ] React Query hooks

### Phase 4: Patient Portal (Task 5)
- [ ] Landing page
- [ ] Auth flow
- [ ] Doctor search/filter
- [ ] Slot booking flow (calendar → confirm)
- [ ] My bookings page

### Phase 5: Admin Dashboard (Task 6)
- [ ] Dashboard overview
- [ ] Doctor schedule management
- [ ] Patient management
- [ ] Booking management
- [ ] Analytics

### Phase 6: Polish & Verify
- [ ] E2E tests (Playwright)
- [ ] Accessibility audit
- [ ] Responsive check
- [ ] Performance check

---

## Quality Gates (TDD)
- Every component has tests before implementation
- API routes tested with integration tests
- E2E covers critical paths: book → confirm → cancel
- Accessibility: WCAG AA, keyboard nav, screen readers
- Performance: LCP < 2.5s, CLS < 0.1

---

## Design Principles (from skills)
- **Taste-skill**: Reference healthcare sites (Mayo Clinic, Cleveland Clinic, One Medical)
- **Impeccable**: Operate mode (dense, functional) for admin; Persuade mode for patient landing
- **ui-ux-pro-max**: Generated design system, not ad-hoc
- **frontend-design**: Deliberate choices, no generic defaults
- **karpathy-guidelines**: Think before code, simplicity first, push back on scope creep
- **mattpocock-skills**: Strict types, no any, proper error handling
- **superpowers**: TDD, verification, systematic debugging