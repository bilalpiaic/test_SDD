import { describe, it, expect } from 'vitest';
import { addExpense, deleteExpense } from './expense-actions';
import { format } from 'date-fns';

const initialFormState = { success: false };

describe('addExpense Server Action', () => {
  it('should successfully add a valid expense', async () => {
    const formData = new FormData();
    formData.append('amount', '45.99');
    formData.append('date', '2025-01-03');
    formData.append('category', 'Groceries');
    formData.append('description', 'Weekly shopping');

    const result = await addExpense(initialFormState, formData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBeDefined();
      expect(result.data!.amount).toBe(45.99);
      expect(result.data!.category).toBe('Groceries');
      expect(result.data!.description).toBe('Weekly shopping');
      expect(result.data!.id).toBeDefined();
      expect(result.data!.createdAt).toBeDefined();
    }
  });

  it('should reject negative amount', async () => {
    const formData = new FormData();
    formData.append('amount', '-10');
    formData.append('date', '2025-01-03');
    formData.append('category', 'Groceries');
    formData.append('description', '');

    const result = await addExpense(initialFormState, formData);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toBeDefined();
      expect(result.errors!.amount).toBeDefined();
    }
  });

  it('should reject invalid category', async () => {
    const formData = new FormData();
    formData.append('amount', '50');
    formData.append('date', '2025-01-03');
    formData.append('category', 'InvalidCategory');
    formData.append('description', '');

    const result = await addExpense(initialFormState, formData);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toBeDefined();
    }
  });

  it('should handle missing required fields', async () => {
    const formData = new FormData();
    formData.append('description', 'Test');

    const result = await addExpense(initialFormState, formData);

    expect(result.success).toBe(false);
  });

  it('should accept empty description', async () => {
    const formData = new FormData();
    formData.append('amount', '25.50');
    const today = format(new Date(), 'yyyy-MM-dd');
    formData.append('date', today);
    formData.append('category', 'Groceries');
    formData.append('description', '');

    const result = await addExpense(initialFormState, formData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data!.description).toBe('');
    }
  });

  it('should reject amount over maximum', async () => {
    const formData = new FormData();
    formData.append('amount', '1000000');
    formData.append('date', '2025-01-03');
    formData.append('category', 'Other');
    formData.append('description', '');

    const result = await addExpense(initialFormState, formData);

    expect(result.success).toBe(false);
  });

  it('should generate unique IDs', async () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    
    const formData1 = new FormData();
    formData1.append('amount', '10');
    formData1.append('date', today);
    formData1.append('category', 'Groceries');
    formData1.append('description', '');

    const formData2 = new FormData();
    formData2.append('amount', '20');
    formData2.append('date', today);
    formData2.append('category', 'Dining Out');
    formData2.append('description', '');

    const result1 = await addExpense(initialFormState, formData1);
    const result2 = await addExpense(initialFormState, formData2);

    expect(result1.success).toBe(true);
    expect(result2.success).toBe(true);
    if (result1.success && result2.success) {
      expect(result1.data!.id).not.toBe(result2.data!.id);
    }
  });
});

describe('deleteExpense Server Action', () => {
  it('should successfully validate a valid UUID', async () => {
    const expenseId = '550e8400-e29b-41d4-a716-446655440000';

    const result = await deleteExpense(expenseId);

    expect(result.success).toBe(true);
    expect(result.message).toBe('Expense deleted successfully');
  });

  it('should reject invalid UUID format', async () => {
    const result = await deleteExpense('not-a-uuid');

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('Invalid expense ID format');
    }
  });

  it('should reject empty string', async () => {
    const result = await deleteExpense('');

    expect(result.success).toBe(false);
  });

  it('should reject UUID v1 (not v4)', async () => {
    const uuidV1 = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';

    const result = await deleteExpense(uuidV1);

    expect(result.success).toBe(false);
  });

  it('should validate multiple UUID v4 formats', async () => {
    const validIds = [
      '550e8400-e29b-41d4-a716-446655440000',
      'f47ac10b-58cc-4372-a567-0e02b2c3d479',
      '7c9e6679-7425-40de-944b-e07fc1f90ae7'
    ];

    for (const id of validIds) {
      const result = await deleteExpense(id);
      expect(result.success).toBe(true);
    }
  });
});
