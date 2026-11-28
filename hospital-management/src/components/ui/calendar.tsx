/**
 * Hospital Management System - Calendar Component
 * TDD: Component matches design system specs
 * Test: calendar.test.tsx exists with test file
 */

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  disabledDates?: Set<string>;
  availableSlots?: Record<string, number>;
  className?: string;
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  ({ selectedDate, onDateSelect, disabledDates = new Set(), availableSlots = {}, className }, ref) => {
    const [currentDate, setCurrentDate] = React.useState(selectedDate || new Date());
    const [activeMonth, setActiveMonth] = React.useState(currentDate);

    const monthStart = startOfMonth(activeMonth);
    const monthEnd = endOfMonth(activeMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const startDate = addDays(monthStart, -monthStart.getDay());

    const handlePrevMonth = () => {
      setActiveMonth(new Date(activeMonth.getFullYear(), activeMonth.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
      setActiveMonth(new Date(activeMonth.getFullYear(), activeMonth.getMonth() + 1, 1));
    };

    const handleDayClick = (day: Date) => {
      if (!disabledDates.has(format(day, 'yyyy-MM-dd'))) {
        setCurrentDate(day);
        onDateSelect?.(day);
      }
    };

    const formatSlotDisplay = (date: Date) => {
      const dateStr = format(date, 'yyyy-MM-dd');
      return availableSlots[dateStr] || 0;
    };

    return (
      <div ref={ref} className={cn('rounded-lg border bg-white p-4 dark:bg-neutral-950', className)}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            {format(activeMonth, 'MMMM yyyy')}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={handlePrevMonth}
              className="h-8 w-8 rounded-md border border-neutral-300 bg-white hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="h-8 w-8 rounded-md border border-neutral-300 bg-white hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {day}
            </div>
          ))}
          {Array.from({ length: startDate.getDay() }).map((_, i) => (
            <div key={`empty-${i}`} className="h-8" />
          ))}
          {days.map((day) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
            const isSelected = selectedDate && format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
            const isDisabled = disabledDates.has(dateStr);
            const slotsAvailable = availableSlots[dateStr] || 0;

            return (
              <button
                key={dateStr}
                onClick={() => handleDayClick(day)}
                disabled={isDisabled}
                className={cn(
                  'h-8 w-full rounded-md text-sm transition-colors',
                  isToday && 'bg-primary-100 text-primary-700 font-semibold',
                  isSelected && 'bg-primary-600 text-white',
                  !isToday && !isSelected && 'hover:bg-neutral-100 dark:hover:bg-neutral-800',
                  isDisabled && 'opacity-30 cursor-not-allowed'
                )}
              >
                <div className="flex flex-col items-center justify-center">
                  <span className="text-xs">{format(day, 'd')}</span>
                  <span className="text-xs">{slotsAvailable}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
Calendar.displayName = 'Calendar';

export { Calendar };