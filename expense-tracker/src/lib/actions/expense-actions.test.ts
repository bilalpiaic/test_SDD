import { describe, it, expect, beforeEach, vi } from 'vitest';
import { addExpenseAction, deleteExpenseAction } from './expense-actions';
import { storageService } from '@/lib/services/storage-service';

vi.mock('@/lib/services/storage-service', () => ({
  storageService: {
    addExpense: vi.fn(),
    deleteExpense: vi.fn()
  }
}));

describe('addExpenseAction', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should successfully add a valid expense', async () => {
    const formData = new FormData();
    formData.append('amount', '45.99');
    formData.append('date', '2025-01-03');
    formData.append('category', 'Groceries');
    formData.append('description', 'Weekly shopping');

    vi.mocked(storageService.addExpense).mockImplementation(() => {});

    const result = await addExpenseAction(formData);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBeDefined();
      expect(result.data.amount).toBe(45.99);
    }
    expect(storageService.addExpense).toHaveBeenCalledTimes(1);
  });

  it('should reject negative amount', async () => {
    const formData = new FormData();
    formData.append('amount', '-10');
    formData.append('date', '2025-01-03');
    formData.append('category', 'Groceries');
    formData.append('description', '');

    const result = await addExpenseAction(formData);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toBeDefined();
    }
    expect(storageService.addExpense).not.toHaveBeenCalled();
  });

  it('should reject invalid category', async () => {
    const formData = new FormData();
    formData.append('amount', '50');
    formData.append('date', '2025-01-03');
    formData.append('category', 'InvalidCategory');
    formData.append('description', '');

    const result = await addExpenseAction(formData);

    expect(result.success).toBe(false);
    expect(storageService.addExpense).not.toHaveBeenCalled();
  });

  it('should handle storage errors gracefully', async () => {
    const formData = new FormData();
    formData.append('amount', '50');
    formData.append('date', '2025-01-03');
    formData.append('category', 'Groceries');
    formData.append('description', '');

    vi.mocked(storageService.addExpense).mockImplementation(() => {
      throw new Error('Storage error');
    });

    const result = await addExpenseAction(formData);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('Failed to add expense');
    }
  });
});

describe('deleteExpenseAction', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should successfully delete an existing expense', async () => {
    const expenseId = '550e8400-e29b-41d4-a716-446655440000';
    vi.mocked(storageService.deleteExpense).mockReturnValue(true);

    const result = await deleteExpenseAction(expenseId);

    expect(result.success).toBe(true);
    expect(storageService.deleteExpense).toHaveBeenCalledWith(expenseId);
  });

  it('should return error for non-existent expense', async () => {
    const validId = '550e8400-e29b-41d4-a716-446655440000';
    vi.mocked(storageService.deleteExpense).mockReturnValue(false);

    const result = await deleteExpenseAction(validId);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('not found');
    }
  });

  it('should reject invalid UUID format', async () => {
    const result = await deleteExpenseAction('not-a-uuid');

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('Invalid');
    }
    expect(storageService.deleteExpense).not.toHaveBeenCalled();
  });
});
