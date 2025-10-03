import { describe, it, expect } from 'vitest';
import {
  formatExpenseDate,
  getCurrentMonthBounds,
  isInCurrentMonth,
  formatMonthLabel
} from './date-utils';
import { format } from 'date-fns';

describe('formatExpenseDate', () => {
  it('should format today as \"Today\"', () => {
    // Use local date, not UTC
    const today = format(new Date(), 'yyyy-MM-dd');
    expect(formatExpenseDate(today)).toBe('Today');
  });

  it('should format yesterday as \"Yesterday\"', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const dateStr = format(yesterday, 'yyyy-MM-dd');
    const formatted = formatExpenseDate(dateStr);
    expect(formatted).toBe('Yesterday');
  });

  it('should format old date as MM/DD/YYYY', () => {
    const oldDate = '2024-12-15';
    const formatted = formatExpenseDate(oldDate);
    expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4}/);
  });
});

describe('getCurrentMonthBounds', () => {
  it('should return start and end of current month', () => {
    const { start, end } = getCurrentMonthBounds();
    expect(start.getDate()).toBe(1);
    expect(end.getMonth()).toBe(start.getMonth());
    expect(end.getDate()).toBeGreaterThanOrEqual(28);
  });
});

describe('isInCurrentMonth', () => {
  it('should return true for current month date', () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    expect(isInCurrentMonth(today)).toBe(true);
  });

  it('should return false for last month date', () => {
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const dateStr = format(lastMonth, 'yyyy-MM-dd');
    expect(isInCurrentMonth(dateStr)).toBe(false);
  });
});

describe('formatMonthLabel', () => {
  it('should format current month label', () => {
    const label = formatMonthLabel();
    expect(label).toMatch(/[A-Z][a-z]+ \d{4}/);
  });
});
