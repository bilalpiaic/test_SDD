import { z } from 'zod';
import { EXPENSE_CATEGORIES } from '@/lib/constants/categories';

/**
 * Zod schema for validating expense data
 * Used for runtime validation and type inference
 */
export const expenseSchema = z.object({
  id: z.string().uuid('Invalid expense ID format'),
  
  amount: z
    .number()
    .positive('Amount must be greater than $0')
    .max(999999.99, 'Amount cannot exceed $999,999.99')
    .refine(
      (val) => {
        // Check that amount has at most 2 decimal places
        const decimalStr = val.toString().split('.')[1];
        if (!decimalStr) return true; // No decimals is fine
        return decimalStr.length <= 2;
      },
      'Amount must have at most 2 decimal places'
    ),
  
  date: z
    .string()
    .refine(
      (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date();
        today.setHours(23, 59, 59, 999); // End of today
        return !isNaN(date.getTime()) && date <= today;
      },
      'Date must be valid and not in the future'
    ),
  
  category: z.enum(EXPENSE_CATEGORIES, {
    message: 'Please select a valid category'
  }),
  
  description: z
    .string()
    .max(500, 'Description must be 500 characters or less')
    .default(''),
  
  createdAt: z.string().datetime('Invalid creation timestamp')
});

/**
 * Infer TypeScript type from expense schema
 */
export type ExpenseInput = z.infer<typeof expenseSchema>;

/**
 * Form data schema for handling string inputs from HTML forms
 * Transforms string amount to number before validation
 */
export const expenseFormSchema = z.object({
  amount: z.string()
    .refine((val) => !isNaN(parseFloat(val)), 'Amount must be a valid number')
    .transform((val) => parseFloat(val))
    .pipe(
      z.number()
        .positive('Amount must be greater than $0')
        .max(999999.99, 'Amount cannot exceed $999,999.99')
    ),
  
  date: z.string()
    .refine(
      (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        return !isNaN(date.getTime()) && date <= today;
      },
      'Date must be valid and not in the future'
    ),
  
  category: z.enum(EXPENSE_CATEGORIES),
  
  description: z.string()
    .max(500, 'Description must be 500 characters or less')
    .default('')
});

/**
 * Infer TypeScript type from form schema
 */
export type ExpenseFormInput = z.infer<typeof expenseFormSchema>;
