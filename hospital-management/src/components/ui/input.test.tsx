import { vi } from 'vitest';
/**
 * Hospital Management System - Input Component Tests (TDD)
 * Following mattpocock-skills: strict types, proper error handling
 */

import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './input';

describe('Input', () => {
  it('renders with default props', () => {
    render(<Input placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toBeInTheDocument();
    expect(input).toHaveClass('h-10'); // md size default
  });

  it('renders with different sizes', () => {
    const { rerender } = render(<Input size="sm" />);
    expect(screen.getByRole('textbox')).toHaveClass('h-9');

    rerender(<Input size="lg" />);
    expect(screen.getByRole('textbox')).toHaveClass('h-11');
  });

  it('applies error variant styling', () => {
    render(<Input error placeholder="Invalid" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-error-500');
    expect(input).toHaveClass('focus-visible:ring-error-500');
  });

  it('displays error message', () => {
    render(<Input error placeholder="Invalid" errorMessage="Field is required" />);
    expect(screen.getByText('Field is required')).toBeInTheDocument();
    expect(screen.getByText('Field is required')).toHaveClass('text-error-600');
  });

  it('displays helper text', () => {
    render(<Input placeholder="Email" helperText="We'll never share your email" />);
    expect(screen.getByText("We'll never share your email")).toBeInTheDocument();
    expect(screen.getByText("We'll never share your email")).toHaveClass('text-neutral-400');
  });

  it('shows loading state', () => {
    render(<Input loading placeholder="Searching..." />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });

  it('handles type password with toggle', () => {
    render(<Input type="password" placeholder="Password" showPasswordToggle />);
    const passwordInput = screen.getByPlaceholderText('Password') as HTMLInputElement;
    const toggleButton = screen.getByRole('button');

    expect(passwordInput.type).toBe('password');

    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe('text');

    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe('password');
  });

  it('forwards ref correctly', () => {
    const ref = vi.fn();
    render(<Input ref={ref} placeholder="Ref test" />);
    expect(ref).toHaveBeenCalled();
  });

  it('applies custom className', () => {
    render(<Input className="custom-class" placeholder="Custom" />);
    expect(screen.getByRole('textbox')).toHaveClass('custom-class');
  });

  it('handles disabled state', () => {
    render(<Input disabled placeholder="Disabled" />);
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByRole('textbox')).toHaveClass('disabled:cursor-not-allowed');
  });

  it('forwards aria-label', () => {
    render(<Input aria-label="Search field" placeholder="Search..." />);
    expect(screen.getByLabelText('Search field')).toBeInTheDocument();
  });
});