import { DashboardData } from '@/lib/types';
import { MonthSummary } from './MonthSummary';
import { CategoryBreakdown } from './CategoryBreakdown';
import { ExpenseList } from '../expense-list/ExpenseList';
import { Button } from '@/components/ui';
import Link from 'next/link';
import { Plus, List } from 'lucide-react';

interface DashboardProps {
  data: DashboardData;
  onRefresh?: () => void;
}

export function Dashboard({ data, onRefresh }: DashboardProps) {
  const { recentExpenses, monthSummary, hasMore } = data;

  return (
    <div className="space-y-6">
      {/* Header with Action Buttons */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your monthly expenses</p>
        </div>
        <div className="flex gap-3">
          <Link href="/add">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Expense
            </Button>
          </Link>
          <Link href="/expenses">
            <Button variant="secondary">
              <List className="w-4 h-4 mr-2" />
              View All
            </Button>
          </Link>
        </div>
      </div>

      {/* Month Summary */}
      <MonthSummary summary={monthSummary} />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Expenses - Takes 2 columns on large screens */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Expenses
            </h2>
            {hasMore && (
              <Link href="/expenses">
                <span className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                  View all →
                </span>
              </Link>
            )}
          </div>
          <ExpenseList expenses={recentExpenses} onExpenseDeleted={onRefresh} />
        </div>

        {/* Category Breakdown - Takes 1 column on large screens */}
        <div className="lg:col-span-1">
          <CategoryBreakdown breakdown={monthSummary.categoryBreakdown} />
        </div>
      </div>
    </div>
  );
}
