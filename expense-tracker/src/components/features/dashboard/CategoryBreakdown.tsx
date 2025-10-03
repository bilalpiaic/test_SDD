import { CategoryBreakdown as CategoryBreakdownType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils/currency-utils';
import { Card } from '@/components/ui';

interface CategoryBreakdownProps {
  breakdown: CategoryBreakdownType[];
}

export function CategoryBreakdown({ breakdown }: CategoryBreakdownProps) {
  // Sort by amount descending
  const sortedBreakdown = [...breakdown].sort((a, b) => b.amount - a.amount);
  
  if (sortedBreakdown.length === 0) {
    return null;
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Spending by Category
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Breakdown of expenses
          </p>
        </div>
        
        <div className="space-y-3">
          {sortedBreakdown.map((item) => (
            <div key={item.category} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-12 text-right">
                      {item.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 pl-0">
                {item.count} {item.count === 1 ? 'transaction' : 'transactions'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
