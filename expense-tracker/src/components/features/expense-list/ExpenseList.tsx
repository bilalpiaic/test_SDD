'use client';

import { Expense } from '@/lib/types';
import { ExpenseCard } from './ExpenseCard';
import { EmptyState } from '@/components/ui';

interface ExpenseListProps {
  expenses: Expense[];
  onExpenseDeleted?: () => void;
}

export function ExpenseList({ expenses, onExpenseDeleted }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        title="No expenses yet"
        description="Start tracking your expenses by adding your first one."
      />
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onDelete={onExpenseDeleted}
        />
      ))}
    </div>
  );
}
