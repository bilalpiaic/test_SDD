import { describe, it, expect, beforeEach } from 'vitest';
import { calculateMonthSummary, calculateCategoryBreakdown } from './calculation-utils';
import type { Expense } from '@/lib/types/expense';

describe('calculateMonthSummary', () => {
  let mockExpenses: Expense[];
  
  beforeEach(() => {
    const currentDate = new Date().toISOString().split('T')[0];
    mockExpenses = [
      {
        id: '1',
        amount: 100,
        date: currentDate,
        category: 'Groceries',
        description: '',
        createdAt: '2025-01-01T00:00:00Z'
      },
      {
        id: '2',
        amount: 50,
        date: currentDate,
        category: 'Dining Out',
        description: '',
        createdAt: '2025-01-02T00:00:00Z'
      },
      {
        id: '3',
        amount: 150,
        date: currentDate,
        category: 'Groceries',
        description: '',
        createdAt: '2025-01-03T00:00:00Z'
      }
    ];
  });
  
  it('should calculate total amount and count', () => {
    const summary = calculateMonthSummary(mockExpenses);
    expect(summary.totalAmount).toBe(300);
    expect(summary.totalCount).toBe(3);
  });
  
  it('should handle empty expenses', () => {
    const summary = calculateMonthSummary([]);
    expect(summary.totalAmount).toBe(0);
    expect(summary.totalCount).toBe(0);
  });
});

describe('calculateCategoryBreakdown', () => {
  it('should calculate percentages correctly', () => {
    const mockExpenses = [
      {
        id: '1',
        amount: 250,
        date: '2025-01-01',
        category: 'Groceries' as const,
        description: '',
        createdAt: '2025-01-01T00:00:00Z'
      }
    ];
    
    const breakdown = calculateCategoryBreakdown(mockExpenses, 300);
    const groceries = breakdown.find(b => b.category === 'Groceries');
    expect(groceries?.percentage).toBe(83);
  });
  
  it('should only include categories with expenses', () => {
    const breakdown = calculateCategoryBreakdown([], 0);
    expect(breakdown).toHaveLength(0);
  });
});
