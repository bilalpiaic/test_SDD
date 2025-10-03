import { describe, it, expect } from 'vitest';
import { EXPENSE_CATEGORIES, isValidCategory, getCategoryIcon } from '@/lib/constants/categories';
import type { Expense, ExpenseCategory } from '@/lib/types/expense';

describe('Type and Constant Validation', () => {
  describe('EXPENSE_CATEGORIES', () => {
    it('should contain 10 categories', () => {
      expect(EXPENSE_CATEGORIES).toHaveLength(10);
    });

    it('should include all required categories', () => {
      const expectedCategories = [
        'Groceries',
        'Dining Out',
        'Transportation',
        'Utilities',
        'Entertainment',
        'Healthcare',
        'Shopping',
        'Personal Care',
        'Bills',
        'Other'
      ];
      
      expectedCategories.forEach(cat => {
        expect(EXPENSE_CATEGORIES).toContain(cat);
      });
    });
  });

  describe('isValidCategory', () => {
    it('should return true for valid categories', () => {
      expect(isValidCategory('Groceries')).toBe(true);
      expect(isValidCategory('Dining Out')).toBe(true);
      expect(isValidCategory('Other')).toBe(true);
    });

    it('should return false for invalid categories', () => {
      expect(isValidCategory('Invalid')).toBe(false);
      expect(isValidCategory('Food')).toBe(false);
      expect(isValidCategory('')).toBe(false);
    });
  });

  describe('getCategoryIcon', () => {
    it('should return correct icon for each category', () => {
      expect(getCategoryIcon('Groceries')).toBe('🛒');
      expect(getCategoryIcon('Dining Out')).toBe('🍽️');
      expect(getCategoryIcon('Transportation')).toBe('🚗');
    });
  });

  describe('Expense type structure', () => {
    it('should allow creating a valid expense object', () => {
      const expense: Expense = {
        id: '550e8400-e29b-41d4-a716-446655440000',
        amount: 45.99,
        date: '2025-01-03',
        category: 'Groceries',
        description: 'Weekly shopping',
        createdAt: '2025-01-03T14:30:00.000Z'
      };

      expect(expense.id).toBeDefined();
      expect(expense.amount).toBeGreaterThan(0);
      expect(expense.category).toBe('Groceries');
    });

    it('should enforce category type safety', () => {
      // This test verifies TypeScript compile-time type checking
      const validCategory: ExpenseCategory = 'Groceries';
      expect(validCategory).toBe('Groceries');
      
      // The following would cause TypeScript compile error (commented out):
      // const invalidCategory: ExpenseCategory = 'Invalid';
    });
  });
});
