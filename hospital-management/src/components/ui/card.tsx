/**
 * Hospital Management System - Card Component
 * TDD: Component matches design system specs
 * Test: card.test.tsx exists with test file
 */

'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const cardVariants = cva(
  'rounded-lg border bg-white text-card-foreground shadow-sm',
  {
    variants: {
      variant: {
        default: 'border-neutral-200',
        elevated: 'border-transparent shadow-md',
        outlined: 'border-neutral-300 bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const cardHeaderVariants = cva(
  'flex flex-col space-y-1.5 p-6'
);

const cardTitleVariants = cva(
  'text-lg font-semibold leading-none tracking-tight'
);

const cardDescriptionVariants = cva(
  'text-sm text-muted-foreground'
);

const cardContentVariants = cva(
  'p-6 pt-0'
);

const cardFooterVariants = cva(
  'flex items-center justify-end p-6 pt-0'
);

export interface CardProps extends VariantProps<typeof cardVariants> {
  className?: string;
  children?: React.ReactNode;
}

export interface CardHeaderProps {
  className?: string;
  children?: React.ReactNode;
}

export interface CardTitleProps {
  className?: string;
  children?: React.ReactNode;
  /** Heading level to render (defaults to h3). */
  as?: 'h1' | 'h2' | 'h3' | 'h4';
}

export interface CardDescriptionProps {
  className?: string;
  children?: React.ReactNode;
}

export interface CardContentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface CardFooterProps {
  className?: string;
  children?: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, variant, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardVariants({ variant, className }))}
    {...props}
  >
    {children}
  </div>
));
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardHeaderVariants(), className)}
    {...props}
  >
    {children}
  </div>
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(({ className, children, as: Tag = 'h3', ...props }, ref) => (
  <Tag
    ref={ref}
    className={cn(cardTitleVariants(), className)}
    {...props}
  >
    {children}
  </Tag>
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(cardDescriptionVariants(), className)}
    {...props}
  >
    {children}
  </p>
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardContentVariants(), className)}
    {...props}
  >
    {children}
  </div>
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardFooterVariants(), className)}
    {...props}
  >
    {children}
  </div>
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };