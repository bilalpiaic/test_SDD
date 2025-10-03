'use server';

import { v4 as uuidv4 } from 'uuid';
import { expenseFormSchema } from '@/lib/utils/validation-utils';
import type { Expense, FormState, ActionResult } from '@/lib/types/expense';

/**
 * Server Action: Add a new expense
 * Validates form data and returns validated expense for client to store
 * 
 * @param prevState - Previous form state (for progressive enhancement)
 * @param formData - FormData from expense form
 * @returns FormState with expense data or validation errors
 */
export async function addExpense(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    // Extract form data
    const rawData = {
      amount: formData.get('amount') as string,
      date: formData.get('date') as string,
      category: formData.get('category') as string,
      description: (formData.get('description') as string) || ''
    };

    // Validate with Zod schema
    const validationResult = expenseFormSchema.safeParse(rawData);
    
    if (!validationResult.success) {
      return {
        success: false,
        errors: validationResult.error.flatten().fieldErrors,
        message: 'Please correct the errors below'
      };
    }

    // Create expense object
    const expense: Expense = {
      id: uuidv4(),
      amount: validationResult.data.amount,
      date: validationResult.data.date,
      category: validationResult.data.category,
      description: validationResult.data.description,
      createdAt: new Date().toISOString()
    };

    return {
      success: true,
      data: expense,
      message: 'Expense added successfully'
    };
  } catch (error) {
    console.error('Error adding expense:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.'
    };
  }
}

/**
 * Server Action: Delete an expense by ID
 * Validates ID format and returns result for client to proceed with deletion
 * 
 * @param expenseId - UUID of expense to delete
 * @returns ActionResult with success/failure
 */
export async function deleteExpense(
  expenseId: string
): Promise<ActionResult> {
  try {
    // Validate UUID v4 format
    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    
    if (!UUID_REGEX.test(expenseId)) {
      return {
        success: false,
        error: 'Invalid expense ID format'
      };
    }

    return {
      success: true,
      message: 'Expense deleted successfully'
    };
  } catch (error) {
    console.error('Error deleting expense:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again.'
    };
  }
}
