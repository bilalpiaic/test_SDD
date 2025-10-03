/**
 * Predefined expense categories
 * 
 * These categories are fixed in the MVP. Future versions may allow
 * user-defined categories.
 * 
 * Using 'as const' to enable TypeScript literal type inference
 */
export const EXPENSE_CATEGORIES = [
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
] as const;

/**
 * Derive ExpenseCategory type from the categories array
 * Results in: 'Groceries' | 'Dining Out' | 'Transportation' | ...
 */
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];

/**
 * Helper for UI dropdowns - array of objects with value and label
 */
export const CATEGORY_OPTIONS = EXPENSE_CATEGORIES.map(cat => ({
  value: cat,
  label: cat
}));

/**
 * Icon mappings for each category (optional enhancement for UI)
 * Can be used to display emoji icons next to category names
 */
export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  'Groceries': '🛒',
  'Dining Out': '🍽️',
  'Transportation': '🚗',
  'Utilities': '💡',
  'Entertainment': '🎬',
  'Healthcare': '🏥',
  'Shopping': '🛍️',
  'Personal Care': '💅',
  'Bills': '📄',
  'Other': '📌'
};

/**
 * Helper function to check if a string is a valid category
 * Useful for runtime validation
 */
export function isValidCategory(value: string): value is ExpenseCategory {
  return EXPENSE_CATEGORIES.includes(value as ExpenseCategory);
}

/**
 * Get icon for a category
 */
export function getCategoryIcon(category: ExpenseCategory): string {
  return CATEGORY_ICONS[category];
}
