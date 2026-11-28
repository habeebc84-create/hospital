# Hospital Management System

A patient + admin hospital management system with slot booking, built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm run test:run
```

## Architecture

### Frontend (Patient Portal & Admin)
- `/src/app/(patient)/` — Patient portal routes (landing, search, booking, my bookings)
- `/src/app/(admin)/` — Admin dashboard (schedule, patients, analytics)
- `/src/components/ui/` — Shadcn-style UI primitives (Button, Card, etc.)

### Data Layer
- `/src/lib/types.ts` — TypeScript interfaces (Doctor, Patient, Slot, Booking)
- `/src/lib/mock-data.ts` — In-memory mock database with search/book/cancel operations
- `/src/app/api/` — REST API routes (/api/doctors, /api/slots, /api/bookings)

### Design System
- `/src/styles/design-tokens.css` — Color, typography, spacing tokens
- Follows healthcare UX patterns (trust blues, clean neutrals)
- Four modes from Impeccable skill: Persuade, Operate, Read, Experience

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router, Server Components) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS + design tokens |
| State | React Query (server), Zustand (client) |
| Forms | React Hook Form + Zod validation |
| Testing | Vitest + React Testing Library + Playwright |

## Design System (Healthcare Focus)

### Colors
- **Primary**: Trust blue (#2563EB) — medical trust, reliability
- **Secondary**: Calm teal (#0D9488) — healing, wellness  
- **Success**: Medical green (#059669) — confirmed, healthy
- **Warning**: Amber (#D97706) — pending, attention
- **Error**: Clinical red (#DC2626) — cancelled, errors

### Typography
- **Font**: Inter — clean, modern, accessible
- **Scale**: 12/14/16/18/20/24/30/36/48px

### Spacing
- **Base**: 4px grid
- **Scale**: 4/8/12/16/24/32/48/64px

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Patient landing page |
| `/doctors` | Doctor directory with search/filter |
| `/book` | Calendar-based booking flow |
| `/my-bookings` | Patient's appointments |
| `/login` | Authentication |
| `/admin` *(future)* | Staff dashboard |

## Project Structure

```
hospital-management/
├── src/
│   ├── app/
│   │   ├── (patient)/          # Patient-portal routes
│   │   ├── (admin)/            # Admin-dashboard routes
│   │   ├── api/                # REST API routes
│   │   └── globals.css         # Global styles + design tokens
│   ├── components/
│   │   ├── ui/                 # UI primitives (Button, Card, etc.)
│   │   ├── patient/            # Patient-specific components
│   │   └── admin/              # Admin-specific components
│   ├── lib/
│   │   ├── types.ts            # TypeScript interfaces
│   │   ├── mock-data.ts        # Mock database
│   │   └── utils.ts            # Utility helpers
│   ├── hooks/                  # Custom React hooks
│   └── store/                  # Zustand stores
├── tests/                      # Integration/E2E tests
├── PLAN.md                     # Project planning
├── DESIGN_SYSTEM.md            # Complete design spec
└── package.json
```

## Development

```bash
# Create next app (TypeScript + Tailwind)
npx create-next-app@latest hospital-management \
  --typescript \
  --tailwind \
  --eslint \
  --src-dir \
  --app

# Add testing
npm install -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom @testing-library/user-event happy-dom

# Add utilities
npm install zod react-hook-form @hookform/resolvers
```

## Tests

```bash
npm run test:run          # Run all Vitest tests
npm run test:ui           # Open Vitest UI
npm run test:e2e          # Run Playwright tests
npm run test:unit         # Run just unit tests
```

## Deployment

```bash
npm run build
npm run start
```

Or deploy to Vercel:
```
vercel
```

## Skills Applied

- **Superpowers** — TDD workflow, systematic debugging
- **Matt Pocock skills** — Strict typing, clean code
- **UI/UX Pro Max** — Design system generation
- **Taste Skill** — Art direction, reference images
- **Impeccable** — Quality gate, 4 modes
- **Karpathy guidelines** — Think before coding, push back on scope
- **Anthropic skills** — Doc/PDF processing, frontend design, MCP builder

## License

MIT — Built with Claude + AI skills stack