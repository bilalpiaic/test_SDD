'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { addExpense } from '@/lib/actions/expense-actions';
import { Button, Input, Select, Card } from '@/components/ui';
import { EXPENSE_CATEGORIES } from '@/lib/constants';
import { StorageService } from '@/lib/services/storage-service';
import { useEffect, useRef } from 'react';

const initialState = {
  success: false,
  errors: {},
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Adding...' : 'Add Expense'}
    </Button>
  );
}

interface ExpenseFormProps {
  onSuccess?: () => void;
}

export function ExpenseForm({ onSuccess }: ExpenseFormProps) {
  const [state, formAction] = useFormState(addExpense, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Save to localStorage and call onSuccess callback when submission succeeds
  useEffect(() => {
    if (state.success && state.data) {
      try {
        // Save to localStorage
        const storage = new StorageService();
        storage.addExpense(state.data);
        
        // Reset form and trigger success callback
        formRef.current?.reset();
        onSuccess?.();
      } catch (error) {
        console.error('Failed to save expense to storage:', error);
        alert('Expense validated but failed to save. Please try again.');
      }
    }
  }, [state.success, state.data, onSuccess]);

  return (
    <Card className="p-6">
      <form ref={formRef} action={formAction} className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Add New Expense
          </h2>
          <p className="text-sm text-gray-600">
            Track your spending by adding expense details below.
          </p>
        </div>

        {state.success && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
            <p className="text-sm font-medium">{state.message}</p>
          </div>
        )}

        {state.message && !state.success && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
            <p className="text-sm font-medium">{state.message}</p>
          </div>
        )}

        <Input
          label="Amount"
          name="amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          required
          error={state.errors?.amount?.[0]}
        />

        <Input
          label="Date"
          name="date"
          type="date"
          required
          error={state.errors?.date?.[0]}
          defaultValue={new Date().toISOString().split('T')[0]}
        />

        <Select
          label="Category"
          name="category"
          required
          error={state.errors?.category?.[0]}
          options={EXPENSE_CATEGORIES.map((category) => ({
            value: category,
            label: category,
          }))}
        />

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Description (Optional)
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            maxLength={500}
            placeholder="Add notes about this expense..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {state.errors?.description && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.description[0]}
            </p>
          )}
        </div>

        <SubmitButton />
      </form>
    </Card>
  );
}
