# Hospital Management System - Design System

## Design Philosophy
**Healthcare context demands**: Trust, clarity, calm, efficiency. No decorative noise. Every visual choice serves patient/staff workflow.

### Mode Strategy (Impeccable)
- **Patient Portal → Persuade/Operate hybrid**: Welcoming but functional
- **Admin Dashboard → Operate**: Dense, scannable, keyboard-first

### Reference Inspiration (Taste-skill)
- Mayo Clinic: Clean hierarchy, trust blues, generous whitespace
- One Medical: Modern, approachable, teal accents
- Cleveland Clinic: Information density done right
- Epic/MyChart: Functional patterns staff already know

---

## Color Tokens

### Primaries
```css
/* Trust Blue - primary brand, primary actions */
--color-primary-50:  #EFF6FF;
--color-primary-100: #DBEAFE;
--color-primary-200: #BFDBFE;
--color-primary-300: #93C5FD;
--color-primary-400: #60A5FA;
--color-primary-500: #3B82F6;
--color-primary-600: #2563EB;  /* MAIN */
--color-primary-700: #1D4ED8;
--color-primary-800: #1E40AF;
--color-primary-900: #1E3A8A;
--color-primary-950: #172554;

/* Calm Teal - secondary, success states, healthcare calm */
--color-teal-50:  #F0FDFA;
--color-teal-100: #CCFBF1;
--color-teal-200: #99F6E4;
--color-teal-300: #5EEAD4;
--color-teal-400: #2DD4BF;
--color-teal-500: #14B8A6;
--color-teal-600: #0D9488;  /* MAIN */
--color-teal-700: #0F766E;
--color-teal-800: #115E59;
--color-teal-900: #134E4A;
--color-teal-950: #042F2E;
```

### Semantic Colors
```css
/* Success - confirmed, completed, healthy */
--color-success-50:  #ECFDF5;
--color-success-100: #D1FAE5;
--color-success-500: #10B981;
--color-success-600: #059669;
--color-success-700: #047857;

/* Warning - pending, attention needed */
--color-warning-50:  #FFFAEB;
--color-warning-100: #FEF3C7;
--color-warning-500: #F59E0B;
--color-warning-600: #D97706;
--color-warning-700: #B45309;

/* Error - cancelled, failed, urgent */
--color-error-50:  #FEF2F2;
--color-error-100: #FEE2E2;
--color-error-500: #EF4444;
--color-error-600: #DC2626;
--color-error-700: #B91C1C;

/* Info - informational */
--color-info-50:  #EFF6FF;
--color-info-100: #DBEAFE;
--color-info-500: #3B82F6;
--color-info-600: #2563EB;
```

### Neutrals (Cool Gray - clinical, clean)
```css
--color-neutral-0:   #FFFFFF;
--color-neutral-25:  #FCFCFD;
--color-neutral-50:  #F8FAFC;
--color-neutral-100: #F1F5F9;
--color-neutral-200: #E2E8F0;
--color-neutral-300: #CBD5E1;
--color-neutral-400: #94A3B8;
--color-neutral-500: #64748B;
--color-neutral-600: #475569;
--color-neutral-700: #334155;
--color-neutral-800: #1E293B;
--color-neutral-900: #0F172A;
--color-neutral-950: #020617;
```

### Surface & Background
```css
/* Light mode (default) */
--color-bg-primary:   var(--color-neutral-0);      /* Page background */
--color-bg-secondary: var(--color-neutral-50);     /* Card, panel */
--color-bg-tertiary:  var(--color-neutral-100);    /* Hover, selected */
--color-bg-inverse:   var(--color-neutral-900);    /* Dark surfaces */

--color-surface-primary:   var(--color-neutral-0);
--color-surface-secondary: var(--color-neutral-50);
--color-surface-hover:     var(--color-neutral-100);
--color-surface-active:    var(--color-neutral-200);

/* Borders */
--color-border-light:  var(--color-neutral-200);
--color-border-medium: var(--color-neutral-300);
--color-border-strong: var(--color-neutral-400);

/* Text */
--color-text-primary:   var(--color-neutral-900);
--color-text-secondary: var(--color-neutral-600);
--color-text-tertiary:  var(--color-neutral-400);
--color-text-inverse:   var(--color-neutral-0);
--color-text-link:      var(--color-primary-600);
--color-text-link-hover: var(--color-primary-700);
```

---

## Typography

### Font Family
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
```

### Type Scale (Mobile-first, fluid)
```css
/* Display */
--text-display-lg:     clamp(2.25rem, 5vw, 3rem);      /* 36-48px */
--text-display-md:     clamp(1.875rem, 4vw, 2.25rem);  /* 30-36px */
--text-display-sm:     clamp(1.5rem, 3vw, 1.875rem);   /* 24-30px */

/* Headings */
--text-h1:             clamp(1.875rem, 3.5vw, 2.25rem); /* 30-36px */
--text-h2:             clamp(1.5rem, 2.5vw, 1.875rem);   /* 24-30px */
--text-h3:             clamp(1.25rem, 2vw, 1.5rem);      /* 20-24px */
--text-h4:             clamp(1.125rem, 1.5vw, 1.25rem);  /* 18-20px */

/* Body */
--text-lg:             1.125rem;  /* 18px */
--text-base:           1rem;       /* 16px */
--text-sm:             0.875rem;   /* 14px */
--text-xs:             0.75rem;    /* 12px */
--text-2xs:            0.625rem;   /* 10px */

/* Line Heights */
--leading-tight:       1.1;
--leading-snug:        1.375;
--leading-normal:      1.5;
--leading-relaxed:     1.625;

/* Font Weights */
--font-normal:         400;
--font-medium:         500;
--font-semibold:       600;
--font-bold:           700;
```

### Usage Guidelines
| Element | Size | Weight | Line Height | Color |
|---------|------|--------|-------------|-------|
| Page Title | display-md | 600 | tight | text-primary |
| Section Title | h2 | 600 | snug | text-primary |
| Card Title | h4 | 600 | snug | text-primary |
| Body Text | base | 400 | relaxed | text-primary |
| Secondary Text | sm | 400 | normal | text-secondary |
| Caption/Label | xs | 500 | normal | text-tertiary |
| Button Text | sm | 500 | normal | per variant |
| Data/Code | sm | 400 | normal | mono, text-secondary |

---

## Spacing System

### Base Unit: 4px
```css
--space-0:   0;
--space-1:   0.25rem;  /* 4px */
--space-2:   0.5rem;   /* 8px */
--space-3:   0.75rem;  /* 12px */
--space-4:   1rem;     /* 16px */
--space-5:   1.25rem;  /* 20px */
--space-6:   1.5rem;   /* 24px */
--space-8:   2rem;     /* 32px */
--space-10:  2.5rem;   /* 40px */
--space-12:  3rem;     /* 48px */
--space-16:  4rem;     /* 64px */
--space-20:  5rem;     /* 80px */
--space-24:  6rem;     /* 96px */
```

### Layout Spacing
| Context | Value |
|---------|-------|
| Page padding (mobile) | space-4 (16px) |
| Page padding (desktop) | space-8 (32px) |
| Section gap | space-10 (40px) |
| Card padding | space-6 (24px) |
| Component gap | space-4 (16px) |
| Inline gap | space-2 (8px) |
| Form field gap | space-3 (12px) |

---

## Border Radius
```css
--radius-none:     0;
--radius-sm:       0.25rem;   /* 4px - inputs, badges */
--radius-md:       0.5rem;    /* 8px - cards, buttons */
--radius-lg:       0.75rem;   /* 12px - modals, drawers */
--radius-xl:       1rem;      /* 16px - large containers */
--radius-2xl:      1.5rem;    /* 24px */
--radius-full:     9999px;    /* pills, avatars */
```

---

## Shadows (Elevation)
```css
--shadow-xs:   0 1px 2px 0 rgb(0 0 0 / 0.03);
--shadow-sm:   0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08);
--shadow-md:   0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08);
--shadow-lg:   0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.08);
--shadow-xl:   0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.08);
--shadow-2xl:  0 25px 50px -12px rgb(0 0 0 / 0.15);

/* Focus ring */
--focus-ring: 0 0 0 3px var(--color-primary-200);
```

---

## Component Specifications

### Button
```typescript
// Variants
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

// Specs
const buttonSpecs = {
  primary: {
    bg: 'primary-600',
    hover: 'primary-700',
    active: 'primary-800',
    text: 'text-inverse',
    border: 'none',
  },
  secondary: {
    bg: 'neutral-100',
    hover: 'neutral-200',
    active: 'neutral-300',
    text: 'text-primary',
    border: 'border-medium',
  },
  ghost: {
    bg: 'transparent',
    hover: 'neutral-100',
    active: 'neutral-200',
    text: 'text-primary',
    border: 'none',
  },
  destructive: {
    bg: 'error-600',
    hover: 'error-700',
    active: 'error-800',
    text: 'text-inverse',
    border: 'none',
  },
  outline: {
    bg: 'transparent',
    hover: 'neutral-50',
    active: 'neutral-100',
    text: 'primary-600',
    border: 'border-medium',
  },
  sizes: {
    sm: { px: 'space-3', py: 'space-1.5', text: 'text-xs', gap: 'space-1.5' },
    md: { px: 'space-4', py: 'space-2', text: 'text-sm', gap: 'space-2' },
    lg: { px: 'space-6', py: 'space-3', text: 'text-base', gap: 'space-2' },
    icon: { px: 'space-2', py: 'space-2', text: 'none', gap: '0' },
  },
  radius: 'radius-md',
  transition: '150ms ease',
  focus: 'focus-ring',
  disabled: { opacity: 0.5, cursor: 'not-allowed' },
};
```

### Input / Select / Textarea
```typescript
const inputSpecs = {
  base: {
    bg: 'surface-primary',
    border: 'border-medium',
    hover: 'border-strong',
    focus: 'border-primary-500 + focus-ring',
    error: 'border-error-500 + focus-ring-error',
    disabled: { bg: 'neutral-50', text: 'text-tertiary', cursor: 'not-allowed' },
    radius: 'radius-sm',
    px: 'space-3',
    py: 'space-2',
    text: 'text-base',
    placeholder: 'text-tertiary',
  },
  label: {
    text: 'text-xs',
    weight: 'font-medium',
    color: 'text-secondary',
    mb: 'space-1.5',
  },
  errorMessage: {
    text: 'text-xs',
    color: 'error-600',
    mt: 'space-1.5',
  },
  helperText: {
    text: 'text-xs',
    color: 'text-tertiary',
    mt: 'space-1.5',
  },
};
```

### Card
```typescript
const cardSpecs = {
  default: {
    bg: 'surface-primary',
    border: 'border-light',
    radius: 'radius-lg',
    padding: 'space-6',
    shadow: 'shadow-sm',
  },
  elevated: {
    bg: 'surface-primary',
    border: 'none',
    radius: 'radius-lg',
    padding: 'space-6',
    shadow: 'shadow-md',
  },
  outlined: {
    bg: 'transparent',
    border: 'border-medium',
    radius: 'radius-lg',
    padding: 'space-6',
    shadow: 'none',
  },
  interactive: {
    hover: { shadow: 'shadow-md', border: 'border-medium' },
    transition: '150ms ease',
  },
};
```

### Badge / Status Pill
```typescript
const badgeSpecs = {
  base: {
    px: 'space-2',
    py: 'space-0.5',
    radius: 'radius-full',
    text: 'text-2xs',
    weight: 'font-medium',
  },
  variants: {
    pending:    { bg: 'warning-100', text: 'warning-700' },
    confirmed:  { bg: 'success-100', text: 'success-700' },
    cancelled:  { bg: 'error-100', text: 'error-700' },
    completed:  { bg: 'teal-100', text: 'teal-700' },
    available:  { bg: 'success-100', text: 'success-700' },
    booked:     { bg: 'neutral-100', text: 'text-secondary' },
    blocked:    { bg: 'error-100', text: 'error-700' },
  },
};
```

### Table
```typescript
const tableSpecs = {
  container: { overflow: 'auto', border: 'border-light', radius: 'radius-lg' },
  header: {
    bg: 'neutral-50',
    border: 'border-light',
    px: 'space-4',
    py: 'space-3',
    text: 'text-xs',
    weight: 'font-semibold',
    color: 'text-secondary',
    uppercase: true,
    tracking: '0.05em',
  },
  row: {
    border: 'border-light',
    hover: 'bg-neutral-50',
    transition: '100ms ease',
  },
  cell: {
    px: 'space-4',
    py: 'space-3',
    text: 'text-sm',
    color: 'text-primary',
  },
  pagination: {
    gap: 'space-2',
    btn: 'ghost sm',
  },
};
```

### Modal / Dialog / Drawer
```typescript
const modalSpecs = {
  overlay: {
    bg: 'rgb(0 0 0 / 0.4)',
    backdrop: 'blur(2px)',
    zIndex: 50,
  },
  panel: {
    bg: 'surface-primary',
    radius: 'radius-xl',
    shadow: 'shadow-xl',
    maxWidth: '32rem',  /* 512px */
    maxHeight: '90vh',
    overflow: 'auto',
  },
  header: {
    px: 'space-6',
    py: 'space-4',
    borderBottom: 'border-light',
    flex: 'between center',
  },
  body: {
    px: 'space-6',
    py: 'space-6',
  },
  footer: {
    px: 'space-6',
    py: 'space-4',
    borderTop: 'border-light',
    flex: 'end center',
    gap: 'space-3',
  },
};
```

### Calendar / Slot Picker
```typescript
const calendarSpecs = {
  header: {
    py: 'space-4',
    flex: 'between center',
  },
  dayName: {
    text: 'text-2xs',
    weight: 'font-semibold',
    color: 'text-tertiary',
    uppercase: true,
    py: 'space-2',
    textAlign: 'center',
  },
  day: {
    aspectRatio: '1/1',
    radius: 'radius-md',
    text: 'text-sm',
    weight: 'font-medium',
    transition: '100ms ease',
  },
  dayStates: {
    currentMonth: { color: 'text-primary' },
    otherMonth: { color: 'text-tertiary' },
    today: { bg: 'primary-100', color: 'primary-700', weight: 'font-bold' },
    selected: { bg: 'primary-600', color: 'text-inverse' },
    hasSlots: { /* subtle indicator */ },
    noSlots: { color: 'text-tertiary', cursor: 'not-allowed' },
    booked: { bg: 'neutral-100', color: 'text-tertiary' },
  },
  slotGrid: {
    gap: 'space-2',
    slotBtn: {
      px: 'space-3',
      py: 'space-2',
      radius: 'radius-sm',
      text: 'text-sm',
      variants: {
        available: { bg: 'success-50', text: 'success-700', hover: 'success-100' },
        selected:  { bg: 'primary-600', text: 'text-inverse' },
        booked:    { bg: 'neutral-100', text: 'text-tertiary', cursor: 'not-allowed' },
      },
    },
  },
};
```

---

## Responsive Breakpoints
```css
--bp-sm:   640px;   /* Mobile landscape / small tablet */
--bp-md:   768px;   /* Tablet */
--bp-lg:   1024px;  /* Desktop */
--bp-xl:   1280px;  /* Large desktop */
--bp-2xl:  1536px;  /* Extra large */
```

### Layout Patterns
| Page Type | Mobile (<md) | Tablet (md-lg) | Desktop (>lg) |
|-----------|--------------|----------------|---------------|
| Landing | Stack | 2-col | 3-col hero + features |
| Doctor List | Single card stack | 2-col grid | 3-col grid + sidebar |
| Booking Flow | Full-screen steps | Side-by-side | 2-col (calendar + details) |
| Admin Dashboard | Stack cards | Sidebar collapse | Full sidebar + grid |
| Tables | Horizontal scroll | Condensed | Full |

---

## Accessibility Checklist
- [ ] Semantic HTML (header, main, nav, section, article, aside, footer)
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Color contrast: 4.5:1 (text), 3:1 (UI elements)
- [ ] Focus visible: 3px ring, offset 2px
- [ ] Keyboard: Tab order, Escape closes modals, Arrow keys in calendars
- [ ] ARIA: Labels, roles, live regions for status changes
- [ ] Reduced motion: Respect `prefers-reduced-motion`
- [ ] Screen reader: Alt text, descriptive links, form labels

---

## Dark Mode (Future)
```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary:   var(--color-neutral-950);
    --color-bg-secondary: var(--color-neutral-900);
    --color-bg-tertiary:  var(--color-neutral-800);
    --color-bg-inverse:   var(--color-neutral-0);

    --color-surface-primary:   var(--color-neutral-900);
    --color-surface-secondary: var(--color-neutral-800);
    --color-surface-hover:     var(--color-neutral-700);
    --color-surface-active:    var(--color-neutral-600);

    --color-border-light:  var(--color-neutral-700);
    --color-border-medium: var(--color-neutral-600);
    --color-border-strong: var(--color-neutral-500);

    --color-text-primary:   var(--color-neutral-50);
    --color-text-secondary: var(--color-neutral-400);
    --color-text-tertiary:  var(--color-neutral-500);
    --color-text-inverse:   var(--color-neutral-900);
  }
}
```

---

## Tailwind Config Mapping
```javascript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: { /* 50-950 */ },
        teal: { /* 50-950 */ },
        success: { /* 50-700 */ },
        warning: { /* 50-700 */ },
        error: { /* 50-700 */ },
        neutral: { /* 0-950 */ },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-lg': ['clamp(2.25rem, 5vw, 3rem)', { lineHeight: '1.1', fontWeight: '600' }],
        'display-md': ['clamp(1.875rem, 4vw, 2.25rem)', { lineHeight: '1.1', fontWeight: '600' }],
        'display-sm': ['clamp(1.5rem, 3vw, 1.875rem)', { lineHeight: '1.2', fontWeight: '600' }],
        h1: ['clamp(1.875rem, 3.5vw, 2.25rem)', { lineHeight: '1.2', fontWeight: '600' }],
        h2: ['clamp(1.5rem, 2.5vw, 1.875rem)', { lineHeight: '1.3', fontWeight: '600' }],
        h3: ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', fontWeight: '600' }],
        h4: ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.4', fontWeight: '600' }],
        lg: ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        base: ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        sm: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        xs: ['0.75rem', { lineHeight: '1.5', fontWeight: '400' }],
        '2xs': ['0.625rem', { lineHeight: '1.5', fontWeight: '500' }],
      },
      spacing: {
        /* 0-24 mapped to space-0 through space-24 */
      },
      borderRadius: {
        none: '0',
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
        full: '9999px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.03)',
        sm: '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)',
        DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.08)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.08)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.15)',
      },
      transitionDuration: {
        fast: '100ms',
        DEFAULT: '150ms',
        slow: '200ms',
      },
    },
  },
};
```