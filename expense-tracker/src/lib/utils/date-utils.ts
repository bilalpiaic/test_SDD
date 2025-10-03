import {
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  format,
  differenceInCalendarDays,
  parseISO,
  startOfDay
} from 'date-fns';

/**
 * Format expense date for display
 * - "Today" for today's date
 * - "Yesterday" for yesterday
 * - MM/DD/YYYY for older dates
 */
export function formatExpenseDate(dateStr: string): string {
  const date = parseISO(dateStr);
  const today = startOfDay(new Date());
  const expenseDate = startOfDay(date);
  
  const daysDiff = differenceInCalendarDays(today, expenseDate);

  if (daysDiff === 0) return 'Today';
  if (daysDiff === 1) return 'Yesterday';

  // For older dates, use MM/DD/YYYY format
  return format(date, 'MM/dd/yyyy');
}

/**
 * Get start and end dates of current month
 * Returns Date objects for the first and last day of current month
 */
export function getCurrentMonthBounds() {
  const now = new Date();
  return {
    start: startOfMonth(now),
    end: endOfMonth(now)
  };
}

/**
 * Check if a date string is within the current month
 */
export function isInCurrentMonth(dateStr: string): boolean {
  const date = parseISO(dateStr);
  const { start, end } = getCurrentMonthBounds();

  return isWithinInterval(date, { start, end });
}

/**
 * Format month label for display (e.g., "January 2025")
 */
export function formatMonthLabel(date: Date = new Date()): string {
  return format(date, 'MMMM yyyy');
}
