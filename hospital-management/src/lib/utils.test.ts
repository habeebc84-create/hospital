/**
 * Hospital Management System - Utility Functions Tests (TDD)
 * Following mattpocock-skills: strict types, proper error handling
 */

import {
  cn,
  formatDate,
  formatTime,
  formatTimeSlot,
  getRelativeTime,
  truncate,
  calculateAge,
  getInitials,
  isToday,
  isPast,
  isFuture,
  capitalize,
  toTitleCase,
} from './utils';

describe('cn (class-name utility)', () => {
  it('merges class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('deduplicates Tailwind classes', () => {
    expect(cn('text-sm text-sm text-lg')).toBe('text-lg');
  });

  it('handles falsy values', () => {
    expect(cn('a', null, 'b', undefined, 'c')).toBe('a b c');
  });

  it('handles empty input', () => {
    expect(cn()).toBe('');
  });
});

describe('formatDate', () => {
  it('formats date with default options', () => {
    const date = new Date('2024-01-15');
    const result = formatDate(date);
    expect(result).toContain('Jan');
    expect(result).toContain('15');
  });

  it('formats ISO date string', () => {
    const result = formatDate('2024-06-20');
    expect(result).toContain('Jun');
    expect(result).toContain('20');
  });

  it('applies custom options', () => {
    const date = new Date('2024-01-15');
    const result = formatDate(date, { weekday: 'long' });
    expect(result).toContain('Monday');
  });
});

describe('formatTime', () => {
  it('formats time in 12-hour format', () => {
    const date = new Date();
    date.setHours(14, 30);
    const result = formatTime(date);
    expect(result).toMatch(/\d+:\d+/);
  });

  it('formats ISO date string', () => {
    const result = formatTime('2024-01-15T09:30:00');
    expect(result).toMatch(/9:\d{2}/) || expect(result).toMatch(/09:\d{2}/);
  });
});

describe('formatTimeSlot', () => {
  it('formats time slot string to display format', () => {
    const result = formatTimeSlot('09:30');
    expect(result).toMatch(/9:30|09:30/);
  });

  it('formats PM times', () => {
    const result = formatTimeSlot('14:00');
    expect(result).toMatch(/2:00|02:00|2 PM|02 PM/);
  });
});

describe('getRelativeTime', () => {
  it('returns "just now" for recent dates', () => {
    const now = new Date();
    const result = getRelativeTime(now);
    expect(result).toBe('just now');
  });

  it('returns time ago for past dates', () => {
    const past = new Date();
    past.setHours(past.getHours() - 2);
    const result = getRelativeTime(past);
    expect(result).toContain('hours ago');
  });

  it('returns "in X time" for future dates', () => {
    const future = new Date();
    future.setHours(future.getHours() + 3);
    const result = getRelativeTime(future);
    expect(result).toContain('in 3 hours');
  });
});

describe('truncate', () => {
  it('truncates long strings', () => {
    const long = 'a'.repeat(100);
    const result = truncate(long, 10);
    expect(result.length).toBe(10); // 9 chars + ellipsis, never longer than maxLength
    expect(result).toContain('…');
  });

  it('does not truncate short strings', () => {
    const short = 'hello';
    const result = truncate(short, 10);
    expect(result).toBe('hello');
  });

  it('handles exact length', () => {
    const exact = 'hello';
    const result = truncate(exact, 5);
    expect(result).toBe('hello');
  });
});

describe('calculateAge', () => {
  it('calculates age from date of birth', () => {
    const dob = new Date('1990-06-15');
    const age = calculateAge(dob);
    expect(age).toBeGreaterThanOrEqual(30);
    expect(age).toBeLessThanOrEqual(40);
  });

  it('handles string input', () => {
    const age = calculateAge('1985-03-20');
    expect(age).toBeGreaterThanOrEqual(35);
    expect(age).toBeLessThanOrEqual(45);
  });
});

describe('getInitials', () => {
  it('returns initials from name', () => {
    expect(getInitials('John Doe')).toBe('JD');
    expect(getInitials('Dr. Sarah Smith')).toBe('DS');
  });

  it('handles single name', () => {
    expect(getInitials('Madonna')).toBe('M');
  });

  it('handles empty string', () => {
    expect(getInitials('')).toBe('');
  });
});

describe('isToday', () => {
  it('returns true for today', () => {
    expect(isToday(new Date())).toBe(true);
  });

  it('returns false for other dates', () => {
    expect(isToday('2020-01-01')).toBe(false);
  });
});

describe('isPast', () => {
  it('returns true for past dates', () => {
    expect(isPast(new Date('2020-01-01'))).toBe(true);
  });

  it('returns false for future dates', () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    expect(isPast(future)).toBe(false);
  });
});

describe('isFuture', () => {
  it('returns true for future dates', () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    expect(isFuture(future)).toBe(true);
  });

  it('returns false for past dates', () => {
    expect(isFuture(new Date('2020-01-01'))).toBe(false);
  });
});

describe('capitalize', () => {
  it('capitalizes first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('HELLO')).toBe('Hello');
    expect(capitalize('hElLo')).toBe('Hello');
  });
});

describe('toTitleCase', () => {
  it('converts camelCase to Title Case', () => {
    expect(toTitleCase('helloWorld')).toBe('Hello World');
    expect(toTitleCase('cardiology')).toBe('Cardiology');
  });

  it('converts snake_case to Title Case', () => {
    expect(toTitleCase('cardiology_specialist')).toBe('Cardiology Specialist');
  });

  it('handles mixed case', () => {
    expect(toTitleCase('cardiology-vs-neurology')).toBe('Cardiology vs Neurology');
  });
});