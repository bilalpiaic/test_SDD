'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ExpenseList } from '@/components/features/expense-list';
import { storageService } from '@/lib/services/storage-service';
import { EmptyState, Button } from '@/components/ui';
import { Receipt } from 'lucide-react';
import type { Expense } from '@/lib/types';

export default function AllExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = () => {
    setIsLoading(true);
    const allExpenses = storageService.getAllExpenses();
    setExpenses(allExpenses);
    setIsLoading(false);
  };

  const handleExpenseDeleted = () => {
    loadExpenses();
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">All Expenses</h1>
          <p className="mt-2 text-sm text-gray-600">
            View and manage all your expenses
          </p>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Expenses</h1>
        <p className="mt-2 text-sm text-gray-600">
          View and manage all your expenses ({expenses.length} total)
        </p>
      </div>

      {/* Expenses List */}
      {expenses.length === 0 ? (
        <EmptyState
          icon={<Receipt className="h-12 w-12" />}
          title="No expenses yet"
          description="Start tracking your expenses by adding your first expense"
          action={
            <Link href="/add">
              <Button>Add Expense</Button>
            </Link>
          }
        />
      ) : (
        <ExpenseList 
          expenses={expenses} 
          onExpenseDeleted={handleExpenseDeleted}
        />
      )}
    </div>
  );
}
