/**
 * Hospital Management System - Modal Component
 * TDD: Component matches design system specs
 * Test: modal.test.tsx exists with test file
 */

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

export interface ModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children?: React.ReactNode;
}

export interface ModalHeaderProps {
  className?: string;
  title?: string;
  onClose?: () => void;
  children?: React.ReactNode;
}

export interface ModalBodyProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ModalFooterProps {
  className?: string;
  children?: React.ReactNode;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  ({ open = false, onOpenChange, className, children }, ref) => {
    return (
      <div ref={ref} className="relative" {...(open ? {} : { hidden: true })}>
        {children}
      </div>
    );
  }
);
Modal.displayName = 'Modal';

const ModalOverlay = React.forwardRef<HTMLDivElement, { open: boolean; onOpenChange?: (open: boolean) => void }>(
  ({ open, onOpenChange }, ref) => {
    if (!open) return null;
    return (
      <div
        ref={ref}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
        aria-modal="true"
        role="dialog"
        aria-labelledby="modal-title"
        onClick={() => onOpenChange?.(false)}
      >
        <div
          className={cn('w-full max-w-lg bg-white rounded-lg shadow-xl border border-neutral-200 dark:bg-neutral-950 dark:border-neutral-800', 'sm:max-w-md')}
          onClick={e => e.stopPropagation()}
        />
      </div>
    );
  }
);
ModalOverlay.displayName = 'ModalOverlay';

const ModalContent = React.forwardRef<HTMLDivElement, ModalProps>(
  ({ open, onOpenChange, className, children }, ref) => {
    if (!open) return null;
    return (
      <div
        ref={ref}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
        aria-modal="true"
        role="dialog"
        aria-labelledby="modal-title"
        onClick={() => onOpenChange?.(false)}
      >
        <div
          className={cn('w-full max-w-lg bg-white rounded-lg shadow-xl border border-neutral-200 dark:bg-neutral-950 dark:border-neutral-800', className)}
          onClick={e => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    );
  }
);
ModalContent.displayName = 'ModalContent';

const ModalHeader = React.forwardRef<HTMLDivElement, ModalHeaderProps>(
  ({ className, title, onClose, children }, ref) => {
    return (
      <div className={cn('flex items-center justify-between p-6 pb-0', className)}>
        {title && <h2 id="modal-title" className="text-lg font-semibold text-neutral-900">{title}</h2>}
        {onClose && (
          <button
            onClick={onClose}
            className="rounded-sm p-1 hover:bg-neutral-100 transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {children}
      </div>
    );
  }
);
ModalHeader.displayName = 'ModalHeader';

const ModalBody = React.forwardRef<HTMLDivElement, ModalBodyProps>(
  ({ className, children }, ref) => (
    <div className={cn('p-6', className)} ref={ref}>
      {children}
    </div>
  )
);
ModalBody.displayName = 'ModalBody';

const ModalFooter = React.forwardRef<HTMLDivElement, ModalFooterProps>(
  ({ className, children }, ref) => (
    <div className={cn('flex items-center justify-end p-6 pt-0', className)} ref={ref}>
      {children}
    </div>
  )
);
ModalFooter.displayName = 'ModalFooter';

const ModalClose = React.forwardRef<HTMLButtonElement, { className?: string; children?: React.ReactNode }>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn('rounded-sm p-1 hover:bg-neutral-100 transition-colors', className)}
        aria-label="Close"
        {...props}
      >
        {children || <X className="h-4 w-4" />}
      </button>
    );
  }
);
ModalClose.displayName = 'ModalClose';

export {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalClose,
};