import { MonthSummary as MonthSummaryType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils/currency-utils';
import { Card } from '@/components/ui';

interface MonthSummaryProps {
  summary: MonthSummaryType;
}

export function MonthSummary({ summary }: MonthSummaryProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {summary.monthLabel}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Monthly Overview</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm font-medium text-blue-600 mb-1">
              Total Spent
            </p>
            <p className="text-3xl font-bold text-blue-900">
              {formatCurrency(summary.totalAmount)}
            </p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm font-medium text-green-600 mb-1">
              Transactions
            </p>
            <p className="text-3xl font-bold text-green-900">
              {summary.totalCount}
            </p>
          </div>
        </div>
        
        {summary.totalCount > 0 && (
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Average per transaction:{' '}
              <span className="font-semibold text-gray-900">
                {formatCurrency(summary.totalAmount / summary.totalCount)}
              </span>
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
