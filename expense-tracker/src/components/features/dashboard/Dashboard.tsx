'use client';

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
    <div className="min-h-screen bg-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Track your monthly expenses</p>
          </div>
          <div className="flex gap-3">
            <Link href="/add">
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            </Link>
            <Link href="/expenses">
              <Button variant="secondary" className="flex items-center gap-2">
                <List className="w-4 h-4 mr-2" />
                View All
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MonthSummary summary={monthSummary} />
            <CategoryBreakdown breakdown={monthSummary.categoryBreakdown} />
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Expenses
                </h2>
                {hasMore && (
                  <Link href="/expenses">
                    <Button variant="secondary" size="sm">
                      View All
                    </Button>
                  </Link>
                )}
              </div>
              <div className="mt-4">
                <ExpenseList 
                  expenses={recentExpenses} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}