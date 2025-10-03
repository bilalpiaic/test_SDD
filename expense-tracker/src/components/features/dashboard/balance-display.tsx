'use client';

import { MonthSummary as MonthSummaryType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils/currency-utils';
import { Card } from '@/components/ui';
import { Text } from '@/components/ui/text';
import { DataAnimation } from '@/components/ui/data-animation';
import { TrendingDown, TrendingUp, Receipt } from 'lucide-react';

interface BalanceDisplayProps {
  summary: MonthSummaryType;
  previousMonthAmount?: number;
}

export function BalanceDisplay({ summary, previousMonthAmount }: BalanceDisplayProps) {
  const trend = previousMonthAmount 
    ? summary.totalAmount - previousMonthAmount 
    : null;
  
  const trendPercentage = previousMonthAmount && previousMonthAmount > 0
    ? ((summary.totalAmount - previousMonthAmount) / previousMonthAmount) * 100
    : null;

  const isIncrease = trend && trend > 0;
  const TrendIcon = isIncrease ? TrendingUp : TrendingDown;

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100 shadow-lg">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 opacity-5">
        <Receipt className="w-full h-full" />
      </div>
      
      <div className="relative z-10 p-8">
        {/* Header */}
        <div className="mb-6">
          <Text variant="caption" className="text-gray-600 font-medium uppercase tracking-wide">
            {summary.monthLabel}
          </Text>
          <Text variant="heading" className="text-gray-900 mt-1">
            Monthly Overview
          </Text>
        </div>

        {/* Main Balance Display */}
        <div className="mb-8">
          <Text variant="caption" className="text-gray-600 font-medium mb-2">
            Total Spent
          </Text>
          <div className="flex items-baseline gap-3">
            <Text 
              variant="financial-primary" 
              contextualColor 
              className="text-6xl font-bold tracking-tight"
              data-testid="total-amount"
            >
              <DataAnimation
                type="counter"
                data={{
                  from: 0,
                  to: summary.totalAmount,
                  format: (value: number) => formatCurrency(value)
                }}
                duration={1500}
                delay={300}
              />
            </Text>
            
            {/* Trend indicator */}
            {trend !== null && trendPercentage !== null && (
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                isIncrease 
                  ? 'bg-red-100 text-red-700' 
                  : 'bg-green-100 text-green-700'
              }`}>
                <TrendIcon className="w-4 h-4" />
                <span>{Math.abs(trendPercentage).toFixed(1)}%</span>
              </div>
            )}
          </div>
          
          {/* Trend description */}
          {trend !== null && (
            <Text variant="caption" className="text-gray-600 mt-2">
              {formatCurrency(Math.abs(trend))} {isIncrease ? 'more' : 'less'} than last month
            </Text>
          )}
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Transaction Count */}
          <div className="text-center p-4 bg-white/60 rounded-xl border border-gray-100">
            <Text variant="caption" className="text-gray-600 font-medium mb-1">
              Transactions
            </Text>
            <Text variant="financial-secondary" contextualColor className="text-3xl font-bold">
              <DataAnimation
                type="counter"
                data={{
                  from: 0,
                  to: summary.totalCount,
                  format: (value: number) => Math.round(value).toString()
                }}
                duration={1200}
                delay={500}
              />
            </Text>
          </div>
          
          {/* Average per Transaction */}
          <div className="text-center p-4 bg-white/60 rounded-xl border border-gray-100">
            <Text variant="caption" className="text-gray-600 font-medium mb-1">
              Average
            </Text>
            <Text variant="financial-secondary" contextualColor className="text-3xl font-bold">
              {summary.totalCount > 0 ? (
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: summary.totalAmount / summary.totalCount,
                    format: (value: number) => formatCurrency(value)
                  }}
                  duration={1200}
                  delay={700}
                />
              ) : (
                formatCurrency(0)
              )}
            </Text>
          </div>
        </div>

        {/* Additional insights */}
        {summary.totalCount > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center text-sm">
              <Text variant="caption" className="text-gray-600">
                Daily average spending
              </Text>
              <Text variant="body" contextualColor className="font-semibold">
                {formatCurrency(summary.totalAmount / 30)} {/* Approximate daily average */}
              </Text>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}