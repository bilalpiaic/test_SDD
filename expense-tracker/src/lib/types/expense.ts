// Core types for the expense tracker application

/**
 * Represents a single expense transaction
 */
export interface Expense {
  id: string;              // UUID v4 unique identifier
  amount: number;          // Monetary value (positive, 2 decimals)
  date: string;            // ISO 8601 date string (YYYY-MM-DD)
  category: ExpenseCategory; // One of predefined categories
  description: string;     // Optional context (max 500 chars)
  createdAt: string;       // ISO 8601 timestamp of creation
}

/**
 * Union type of all valid expense categories
 */
export type ExpenseCategory =
  | 'Groceries'
  | 'Dining Out'
  | 'Transportation'
  | 'Utilities'
  | 'Entertainment'
  | 'Healthcare'
  | 'Shopping'
  | 'Personal Care'
  | 'Bills'
  | 'Other';

/**
 * Raw form data from expense form (before parsing)
 */
export interface ExpenseFormData {
  amount: string;           // Input as string from form
  date: string;             // Input as string (YYYY-MM-DD)
  category: ExpenseCategory;
  description: string;
}

/**
 * State returned from Server Actions for form handling
 */
export interface FormState {
  success: boolean;
  data?: Expense;           // Returned on success
  errors?: {                // Returned on validation error
    amount?: string[];
    date?: string[];
    category?: string[];
    description?: string[];
  };
  message?: string;         // User-facing message
}

/**
 * Generic action result for non-form actions (e.g., delete)
 */
export type ActionResult =
  | { success: true; message: string }
  | { success: false; error: string };

/**
 * Aggregated monthly summary data
 */
export interface MonthSummary {
  totalAmount: number;          // Sum of all expenses in current month
  totalCount: number;           // Count of expenses in current month
  categoryBreakdown: CategoryBreakdown[];  // Breakdown by category
  monthLabel: string;           // e.g., "January 2025"
}

/**
 * Per-category spending breakdown
 */
export interface CategoryBreakdown {
  category: ExpenseCategory;    // Category name
  amount: number;               // Total spent in this category
  percentage: number;           // Percentage of total spending (0-100)
  count: number;                // Number of expenses in this category
}

/**
 * Complete dashboard data structure
 */
export interface DashboardData {
  recentExpenses: Expense[];    // Most recent expenses (limited)
  monthSummary: MonthSummary;   // Current month summary
  hasMore: boolean;             // Whether more expenses exist beyond recent list
}

/**
 * Storage structure for localStorage persistence
 */
export interface StorageData {
  version: string;      // Schema version for future migrations (e.g., 'v1')
  expenses: Expense[];  // Array of all expenses
  lastModified?: string; // ISO timestamp of last modification
}
