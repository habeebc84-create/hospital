/**
 * Hospital Management System - Badge Component
 * TDD: Component matches design system specs
 * Test: badge.test.tsx exists with test file
 */

'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-neutral-100 text-neutral-800',
        secondary: 'border-transparent bg-neutral-100 text-neutral-800',
        destructive: 'border-transparent bg-error-100 text-error-700',
        outline: 'border-neutral-300 bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100',
        success: 'border-transparent bg-success-100 text-success-700',
        warning: 'border-transparent bg-warning-100 text-warning-700',
      },
      size: {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-xs px-2.5 py-0.5',
        lg: 'text-sm px-3 py-0.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(({ className, variant, size, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(badgeVariants({ variant, size, className }))}
    {...props}
  />
));
Badge.displayName = 'Badge';

export { Badge, badgeVariants };