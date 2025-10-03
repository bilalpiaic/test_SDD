import type { Expense, MonthSummary, CategoryBreakdown, ExpenseCategory } from '@/lib/types/expense';
import { EXPENSE_CATEGORIES } from '@/lib/constants/categories';
import { roundToCents } from './currency-utils';
import { formatMonthLabel, isInCurrentMonth } from './date-utils';

/**
 * Calculate monthly summary from expenses
 * Only includes expenses from the current month
 * 
 * @param expenses - All expenses to calculate from
 * @returns Monthly summary with totals and category breakdown
 */
export function calculateMonthSummary(expenses: Expense[]): MonthSummary {
  // Filter to current month only
  const currentMonthExpenses = expenses.filter(exp => isInCurrentMonth(exp.date));
  
  // Calculate totals
  const totalAmount = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalCount = currentMonthExpenses.length;
  
  // Generate category breakdown
  const categoryBreakdown = calculateCategoryBreakdown(currentMonthExpenses, totalAmount);
  
  return {
    totalAmount: roundToCents(totalAmount),
    totalCount,
    categoryBreakdown,
    monthLabel: formatMonthLabel()
  };
}

/**
 * Calculate spending breakdown by category
 * 
 * @param expenses - Expenses to break down by category
 * @param totalAmount - Total amount spent (for percentage calculation)
 * @returns Array of category breakdowns sorted by amount (descending)
 */
export function calculateCategoryBreakdown(
  expenses: Expense[],
  totalAmount: number
): CategoryBreakdown[] {
  // Group expenses by category
  const grouped = expenses.reduce((acc, exp) => {
    if (!acc[exp.category]) {
      acc[exp.category] = { amount: 0, count: 0 };
    }
    acc[exp.category].amount += exp.amount;
    acc[exp.category].count += 1;
    return acc;
  }, {} as Record<ExpenseCategory, { amount: number; count: number }>);
  
  // Create breakdown entries for each category with expenses
  const breakdown = EXPENSE_CATEGORIES
    .map(category => ({
      category,
      amount: roundToCents(grouped[category]?.amount || 0),
      percentage: totalAmount > 0
        ? Math.round((grouped[category]?.amount || 0) / totalAmount * 100)
        : 0,
      count: grouped[category]?.count || 0
    }))
    .filter(item => item.count > 0)  // Only include categories with expenses
    .sort((a, b) => b.amount - a.amount);  // Sort by amount descending
  
  return breakdown;
}
