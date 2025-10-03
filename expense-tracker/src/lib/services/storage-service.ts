import type { Expense, StorageData } from '@/lib/types/expense';

/**
 * Storage key for localStorage
 */
const STORAGE_KEY = 'expense-tracker-data';

/**
 * Current storage schema version
 */
const STORAGE_VERSION = 'v1';

/**
 * Service for managing expense data in localStorage
 * Provides CRUD operations and data persistence
 */
export class StorageService {
  /**
   * Get all expenses from storage
   * Returns expenses sorted by date descending (most recent first)
   */
  getAllExpenses(): Expense[] {
    try {
      const data = this.loadData();
      
      // Sort by date descending, then by createdAt for same-day expenses
      return data.expenses.sort((a, b) => {
        const dateCompare = b.date.localeCompare(a.date);
        if (dateCompare !== 0) return dateCompare;
        return b.createdAt.localeCompare(a.createdAt);
      });
    } catch (error) {
      console.error('Error loading expenses:', error);
      return [];
    }
  }

  /**
   * Get a single expense by ID
   */
  getExpenseById(id: string): Expense | undefined {
    try {
      const data = this.loadData();
      return data.expenses.find(exp => exp.id === id);
    } catch (error) {
      console.error('Error finding expense:', error);
      return undefined;
    }
  }

  /**
   * Add a new expense to storage
   */
  addExpense(expense: Expense): void {
    try {
      const data = this.loadData();
      data.expenses.push(expense);
      data.lastModified = new Date().toISOString();
      this.saveData(data);
    } catch (error) {
      console.error('Error adding expense:', error);
      throw new Error('Failed to add expense');
    }
  }

  /**
   * Delete an expense by ID
   * Returns true if deleted, false if not found
   */
  deleteExpense(id: string): boolean {
    try {
      const data = this.loadData();
      const initialLength = data.expenses.length;
      
      data.expenses = data.expenses.filter(exp => exp.id !== id);
      
      if (data.expenses.length === initialLength) {
        return false; // No expense was deleted
      }
      
      data.lastModified = new Date().toISOString();
      this.saveData(data);
      return true;
    } catch (error) {
      console.error('Error deleting expense:', error);
      return false;
    }
  }

  /**
   * Clear all expenses from storage
   */
  clearAllExpenses(): void {
    try {
      const data: StorageData = {
        version: STORAGE_VERSION,
        expenses: [],
        lastModified: new Date().toISOString()
      };
      this.saveData(data);
    } catch (error) {
      console.error('Error clearing expenses:', error);
      throw new Error('Failed to clear expenses');
    }
  }

  /**
   * Get storage statistics
   */
  getStorageStats(): {
    totalExpenses: number;
    storageVersion: string;
    lastModified?: string;
    sizeInBytes: number;
  } {
    try {
      const data = this.loadData();
      const dataStr = localStorage.getItem(STORAGE_KEY) || '';
      
      return {
        totalExpenses: data.expenses.length,
        storageVersion: data.version,
        lastModified: data.lastModified,
        sizeInBytes: new Blob([dataStr]).size
      };
    } catch (error) {
      return {
        totalExpenses: 0,
        storageVersion: STORAGE_VERSION,
        sizeInBytes: 0
      };
    }
  }

  /**
   * Load data from localStorage
   * Returns initialized data structure if nothing exists or data is corrupted
   */
  private loadData(): StorageData {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      
      if (!item) {
        return this.getEmptyData();
      }

      const data = JSON.parse(item) as StorageData;
      
      // Validate structure
      if (!data.version || !Array.isArray(data.expenses)) {
        console.warn('Invalid storage data structure, resetting');
        return this.getEmptyData();
      }

      return data;
    } catch (error) {
      console.error('Error parsing storage data:', error);
      return this.getEmptyData();
    }
  }

  /**
   * Save data to localStorage
   */
  private saveData(data: StorageData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      throw new Error('Failed to save data');
    }
  }

  /**
   * Get empty data structure
   */
  private getEmptyData(): StorageData {
    return {
      version: STORAGE_VERSION,
      expenses: []
    };
  }
}

/**
 * Singleton instance for the application
 */
export const storageService = new StorageService();
