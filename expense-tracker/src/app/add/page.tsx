import { ExpenseForm } from '@/components/features/expense-form';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Add Expense | Expense Tracker',
  description: 'Add a new expense to track your spending',
};

export default function AddExpensePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add New Expense</h1>
        <p className="mt-2 text-sm text-gray-600">
          Enter the details of your expense below
        </p>
      </div>

      {/* Expense Form */}
      <ExpenseForm />
    </div>
  );
}
