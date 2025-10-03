'use client';

import { useEffect, useState, useCallback } from 'react';
import { DashboardData } from '@/lib/types';
import { StorageService } from '@/lib/services/storage-service';
import { calculateMonthSummary } from '@/lib/utils/calculation-utils';
import { getCurrentMonthBounds, formatMonthLabel } from '@/lib/utils/date-utils';
import { Dashboard } from './Dashboard';

const RECENT_LIMIT = 20;

export function DashboardClient() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadDashboardData = useCallback(() => {
    try {
      const storage = new StorageService();
      const allExpenses = storage.getAllExpenses();
      
      // Calculate month summary (includes current month filtering internally)
      const monthSummary = calculateMonthSummary(allExpenses);

      // Get current month expenses for recent list
      const { start, end } = getCurrentMonthBounds();
      const currentMonthExpenses = allExpenses.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= start && expenseDate <= end;
      });

      // Get recent expenses (already sorted by date, most recent first from storage)
      const recentExpenses = currentMonthExpenses.slice(0, RECENT_LIMIT);
      const hasMore = currentMonthExpenses.length > RECENT_LIMIT;

      setData({
        recentExpenses,
        monthSummary,
        hasMore,
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      // Set empty state on error
      setData({
        recentExpenses: [],
        monthSummary: {
          totalAmount: 0,
          totalCount: 0,
          categoryBreakdown: [],
          monthLabel: formatMonthLabel(new Date()),
        },
        hasMore: false,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-red-600 font-medium">Failed to load dashboard</p>
          <button
            onClick={loadDashboardData}
            className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return <Dashboard data={data} onRefresh={loadDashboardData} />;
}
