/**
 * Hospital Management System - Select Component
 * TDD: Component matches design system specs
 * Test: select.test.tsx exists with test file
 */

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  children: React.ReactNode;
}

export interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface FormGroupProps {
  label?: string;
  description?: string;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  children: React.ReactNode;
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  ({ value, onValueChange, disabled = false, placeholder = 'Select...', children }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [currentValue, setCurrentValue] = React.useState(value || '');

    // Find the label for the selected value
    let selectedLabel = placeholder;
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child) && child.props.value === currentValue) {
        selectedLabel = String(child.props.children);
      }
    });

    return (
      <div ref={ref} className="relative flex flex-col gap-1.5 min-w-[12rem]">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={cn(
            'flex h-10 w-full items-center justify-between rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-950 dark:border-neutral-800',
            disabled && 'cursor-not-allowed opacity-50'
          )}
          aria-expanded={isOpen}
        >
          <span className={cn(!currentValue && 'text-neutral-500')}>{selectedLabel}</span>
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 opacity-50 transition-transform',
              isOpen && 'rotate-180 opacity-100'
            )}
          />
        </button>
        {isOpen && (
          <div className="absolute z-50 mt-1 w-full max-w-60 overflow-hidden rounded-md border bg-white p-1 text-base shadow-lg animate-in fade-in-0 zoom-in-95 dark:bg-neutral-950">
            {React.Children.map(children, (child) => {
              if (React.isValidElement(child)) {
                return React.cloneElement(child, {
                  onSelect: () => {
                    setCurrentValue(child.props.value);
                    onValueChange?.(child.props.value);
                    setIsOpen(false);
                  },
                  isOpen,
                  isSelected: child.props.value === currentValue,
                } as Record<string, unknown>);
              }
            })}
          </div>
        )}
      </div>
    );
  }
);
Select.displayName = 'Select';

const SelectItem = React.forwardRef<HTMLButtonElement, SelectItemProps & { onSelect?: () => void; isOpen?: boolean; isSelected?: boolean }>(
  ({ value, disabled, children, onSelect, isOpen, isSelected = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={isSelected}
        onClick={onSelect}
        disabled={disabled}
        className={cn(
          'relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors',
          'hover:bg-neutral-100 focus:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-primary-500',
          disabled && 'pointer-events-none opacity-50',
          isOpen && 'bg-neutral-50'
        )}
        {...props}
      >
        <Check
          className={cn(
            'h-4 w-4',
            isSelected ? 'opacity-100' : 'opacity-0'
          )}
        />
        {children}
      </button>
    );
  }
);
SelectItem.displayName = 'SelectItem';

const FormGroup = React.forwardRef<HTMLDivElement, FormGroupProps>(
  ({ label, description, error, errorMessage, children, className, ...props }, ref) => {
    const child = React.Children.only(children);
    const childAsChild = React.isValidElement(child);

    return (
      <div ref={ref} className={cn('flex flex-col gap-1.5', className)} {...props}>
        {label && childAsChild && (
          <label htmlFor={(child as any).props?.id} className="text-sm font-medium text-neutral-700">
            {label}
          </label>
        )}
        {children}
        {error && errorMessage && (
          <p className="text-xs text-error-600" role="alert">
            {errorMessage}
          </p>
        )}
        {!error && description && (
          <p className="text-xs text-neutral-400">{description}</p>
        )}
      </div>
    );
  }
);
FormGroup.displayName = 'FormGroup';

export { Select, SelectItem, FormGroup };