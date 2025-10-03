import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { StorageService } from './storage-service';
import type { Expense } from '@/lib/types/expense';

describe('StorageService', () => {
  let storageService: StorageService;
  let mockLocalStorage: { [key: string]: string };

  beforeEach(() => {
    mockLocalStorage = {};
    
    global.localStorage = {
      getItem: vi.fn((key: string) => mockLocalStorage[key] || null),
      setItem: vi.fn((key: string, value: string) => {
        mockLocalStorage[key] = value;
      }),
      removeItem: vi.fn((key: string) => {
        delete mockLocalStorage[key];
      }),
      clear: vi.fn(() => {
        mockLocalStorage = {};
      }),
      get length() {
        return Object.keys(mockLocalStorage).length;
      },
      key: vi.fn((index: number) => Object.keys(mockLocalStorage)[index] || null)
    } as Storage;

    storageService = new StorageService();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('getAllExpenses', () => {
    it('should return empty array when no data exists', () => {
      const expenses = storageService.getAllExpenses();
      expect(expenses).toEqual([]);
    });

    it('should return all expenses from storage', () => {
      const mockExpenses: Expense[] = [
        {
          id: '1',
          amount: 100,
          date: '2025-01-01',
          category: 'Groceries',
          description: 'Test',
          createdAt: '2025-01-01T00:00:00Z'
        }
      ];

      mockLocalStorage['expense-tracker-data'] = JSON.stringify({
        version: 'v1',
        expenses: mockExpenses
      });

      const expenses = storageService.getAllExpenses();
      expect(expenses).toHaveLength(1);
    });

    it('should return expenses sorted by date descending', () => {
      const mockExpenses: Expense[] = [
        {
          id: '1',
          amount: 100,
          date: '2025-01-01',
          category: 'Groceries',
          description: '',
          createdAt: '2025-01-01T00:00:00Z'
        },
        {
          id: '2',
          amount: 50,
          date: '2025-01-05',
          category: 'Dining Out',
          description: '',
          createdAt: '2025-01-05T00:00:00Z'
        }
      ];

      mockLocalStorage['expense-tracker-data'] = JSON.stringify({
        version: 'v1',
        expenses: mockExpenses
      });

      const expenses = storageService.getAllExpenses();
      expect(expenses[0].date).toBe('2025-01-05');
    });
  });

  describe('addExpense', () => {
    it('should add expense to storage', () => {
      const newExpense: Expense = {
        id: '1',
        amount: 100,
        date: '2025-01-01',
        category: 'Groceries',
        description: 'Test',
        createdAt: '2025-01-01T00:00:00Z'
      };

      storageService.addExpense(newExpense);

      expect(localStorage.setItem).toHaveBeenCalled();
      const stored = JSON.parse(mockLocalStorage['expense-tracker-data']);
      expect(stored.expenses).toHaveLength(1);
    });
  });

  describe('deleteExpense', () => {
    it('should remove expense by id', () => {
      const mockExpenses: Expense[] = [
        {
          id: '1',
          amount: 100,
          date: '2025-01-01',
          category: 'Groceries',
          description: '',
          createdAt: '2025-01-01T00:00:00Z'
        }
      ];

      mockLocalStorage['expense-tracker-data'] = JSON.stringify({
        version: 'v1',
        expenses: mockExpenses
      });

      const result = storageService.deleteExpense('1');
      expect(result).toBe(true);
    });

    it('should return false for non-existent id', () => {
      const result = storageService.deleteExpense('non-existent');
      expect(result).toBe(false);
    });
  });
});
