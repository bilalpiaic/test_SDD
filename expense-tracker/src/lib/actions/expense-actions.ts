'use server';

import { v4 as uuidv4 } from 'uuid';
import { expenseFormSchema } from '@/lib/utils/validation-utils';
import { storageService } from '@/lib/services/storage-service';
import type { Expense } from '@/lib/types/expense';
import { z } from 'zod';

/**
 * Action result type
 */
type ActionResult<T> = 
  | { success: true; data: T; message?: string }
  | { success: false; error: string };

/**
 * Server Action: Add a new expense
 * Validates form data and saves to storage
 * 
 * @param formData - FormData from expense form
 * @returns ActionResult with expense data or error
 */
export async function addExpenseAction(
  formData: FormData
): Promise<ActionResult<Expense>> {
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
      const firstError = validationResult.error.issues[0];
      const errorMessage = firstError?.message || 'Validation failed';
      return {
        success: false,
        error: errorMessage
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

    // Save to storage
    storageService.addExpense(expense);

    return {
      success: true,
      data: expense,
      message: 'Expense added successfully'
    };
  } catch (error) {
    console.error('Error adding expense:', error);
    return {
      success: false,
      error: 'Failed to add expense. Please try again.'
    };
  }
}

/**
 * Server Action: Delete an expense by ID
 * Validates ID format and removes from storage
 * 
 * @param id - UUID of expense to delete
 * @returns ActionResult with success/failure
 */
export async function deleteExpenseAction(
  id: string
): Promise<ActionResult<null>> {
  try {
    // Validate UUID format
    const uuidSchema = z.string().uuid('Invalid expense ID format');
    const validationResult = uuidSchema.safeParse(id);
    
    if (!validationResult.success) {
      return {
        success: false,
        error: 'Invalid expense ID format'
      };
    }

    // Delete from storage
    const deleted = storageService.deleteExpense(id);
    
    if (!deleted) {
      return {
        success: false,
        error: 'Expense not found'
      };
    }

    return {
      success: true,
      data: null,
      message: 'Expense deleted successfully'
    };
  } catch (error) {
    console.error('Error deleting expense:', error);
    return {
      success: false,
      error: 'Failed to delete expense. Please try again.'
    };
  }
}
