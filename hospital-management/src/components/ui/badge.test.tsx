/**
 * Hospital Management System - Badge Component Tests (TDD)
 * Following mattpocock-skills: strict types, proper error handling
 */

import { render, screen } from '@testing-library/react';
import { Badge, badgeVariants } from './badge';

describe('Badge', () => {
  it('renders with default variant', () => {
    render(<Badge>Default</Badge>);
    const badge = screen.getByText('Default');
    expect(badge).toHaveClass('bg-neutral-100');
    expect(badge).toHaveClass('text-neutral-800');
  });

  it('renders with different variants', () => {
    const variants = ['default', 'secondary', 'destructive', 'outline'];

    variants.forEach((variant) => {
      const { unmount } = render(<Badge variant={variant as any}>{variant}</Badge>);
      const badge = screen.getByText(variant);
      expect(badge).toBeInTheDocument();
      unmount();
    });
  });

  it('renders with success and warning variants', () => {
    render(<Badge variant="success">Confirmed</Badge>);
    expect(screen.getByText('Confirmed')).toHaveClass('bg-success-100');

    render(<Badge variant="warning">Pending</Badge>);
    expect(screen.getByText('Pending')).toHaveClass('bg-warning-100');
  });

  it('renders with different sizes', () => {
    const { rerender } = render(<Badge size="sm">Small</Badge>);
    expect(screen.getByText('Small')).toHaveClass('text-xs');
    expect(screen.getByText('Small')).toHaveClass('px-2');

    rerender(<Badge size="md">Medium</Badge>);
    expect(screen.getByText('Medium')).toHaveClass('text-xs');
    expect(screen.getByText('Medium')).toHaveClass('px-2.5');

    rerender(<Badge size="lg">Large</Badge>);
    expect(screen.getByText('Large')).toHaveClass('text-sm');
    expect(screen.getByText('Large')).toHaveClass('px-3');
  });

  it('applies custom className', () => {
    render(<Badge className="custom-badge">Content</Badge>);
    expect(screen.getByText('Content')).toHaveClass('custom-badge');
  });

  it('renders as inline-flex item', () => {
    render(<Badge>Test Badge</Badge>);
    const badge = screen.getByText('Test Badge');
    expect(badge.tagName.toLowerCase()).toBe('div');
    expect(badge).toHaveClass('inline-flex');
  });

  it('applies rounded-full styling', () => {
    render(<Badge>Test Badge</Badge>);
    const badge = screen.getByText('Test Badge');
    expect(badge).toHaveClass('rounded-full');
  });

  it('renders with font-semibold', () => {
    render(<Badge>Test Badge</Badge>);
    const badge = screen.getByText('Test Badge');
    expect(badge).toHaveClass('font-semibold');
  });
});