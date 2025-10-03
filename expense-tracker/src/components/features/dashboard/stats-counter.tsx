'use client';

import { MonthSummary as MonthSummaryType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils/currency-utils';
import { Card } from '@/components/ui';
import { Text } from '@/components/ui/text';
import { DataAnimation } from '@/components/ui/data-animation';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Receipt, 
  Target, 
  Calendar,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface StatsCounterProps {
  summary: MonthSummaryType;
  previousMonthData?: {
    totalAmount: number;
    totalCount: number;
    averageAmount: number;
  };
  showComparison?: boolean;
}

interface StatCardProps {
  title: string;
  value: number;
  previousValue?: number;
  icon: React.ReactNode;
  formatter?: (value: number) => string;
  delay?: number;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'blue' | 'green' | 'orange' | 'purple';
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  previousValue, 
  icon, 
  formatter = (v) => v.toString(),
  delay = 0,
  trend = 'neutral',
  color = 'blue'
}) => {
  const difference = previousValue !== undefined ? value - previousValue : null;
  const percentageChange = previousValue && previousValue > 0 
    ? ((value - previousValue) / previousValue) * 100 
    : null;

  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      icon: 'text-blue-500',
      accent: 'border-blue-200'
    },
    green: {
      bg: 'bg-green-50',
      text: 'text-green-600', 
      icon: 'text-green-500',
      accent: 'border-green-200'
    },
    orange: {
      bg: 'bg-orange-50',
      text: 'text-orange-600',
      icon: 'text-orange-500',
      accent: 'border-orange-200'
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      icon: 'text-purple-500', 
      accent: 'border-purple-200'
    }
  };

  const currentColors = colorClasses[color];

  return (
    <Card className={`relative overflow-hidden ${currentColors.bg} ${currentColors.accent} border-2 hover:shadow-md transition-shadow`}>
      <div className="p-6">
        {/* Header with Icon */}
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg bg-white/60 ${currentColors.icon}`}>
            {icon}
          </div>
          
          {/* Trend indicator */}
          {difference !== null && percentageChange !== null && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              trend === 'up' 
                ? 'bg-green-100 text-green-700' 
                : trend === 'down'
                ? 'bg-red-100 text-red-700'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {trend === 'up' ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : trend === 'down' ? (
                <ArrowDownRight className="w-3 h-3" />
              ) : null}
              <span>{Math.abs(percentageChange).toFixed(1)}%</span>
            </div>
          )}
        </div>

        {/* Title */}
        <Text variant="caption" className="text-gray-600 font-medium mb-2 uppercase tracking-wide">
          {title}
        </Text>

        {/* Main Value */}
        <div className="mb-3">
          <Text 
            variant="financial-primary" 
            contextualColor 
            className={`text-4xl font-bold ${currentColors.text}`}
          >
            <DataAnimation
              type="counter"
              data={{
                from: 0,
                to: value,
                format: formatter
              }}
              duration={2000}
              delay={delay}
            />
          </Text>
        </div>

        {/* Change from previous */}
        {difference !== null && (
          <div className="flex items-center gap-2">
            <Text variant="caption" className="text-gray-500">
              {difference > 0 ? '+' : ''}{formatter(difference)} from last month
            </Text>
          </div>
        )}
      </div>
    </Card>
  );
};

export function StatsCounter({ 
  summary, 
  previousMonthData, 
  showComparison = true 
}: StatsCounterProps) {
  // Calculate derived statistics
  const averagePerTransaction = summary.totalCount > 0 
    ? summary.totalAmount / summary.totalCount 
    : 0;
  
  const averagePerDay = summary.totalAmount / 30; // Approximate monthly days
  
  const dailyTransactionRate = summary.totalCount / 30;

  // Calculate trends
  const getTrend = (current: number, previous?: number): 'up' | 'down' | 'neutral' => {
    if (!previous) return 'neutral';
    if (current > previous) return 'up';
    if (current < previous) return 'down';
    return 'neutral';
  };

  const totalAmountTrend = getTrend(summary.totalAmount, previousMonthData?.totalAmount);
  const totalCountTrend = getTrend(summary.totalCount, previousMonthData?.totalCount);
  const averageTrend = getTrend(averagePerTransaction, previousMonthData?.averageAmount);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <Text variant="heading" className="text-gray-900">
          Monthly Statistics
        </Text>
        <Text variant="caption" className="text-gray-600 mt-1">
          {summary.monthLabel} Performance Overview
        </Text>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Spent */}
        <StatCard
          title="Total Spent"
          value={summary.totalAmount}
          previousValue={previousMonthData?.totalAmount}
          icon={<DollarSign className="w-6 h-6" />}
          formatter={(value: number) => formatCurrency(value)}
          delay={200}
          trend={totalAmountTrend}
          color="blue"
        />

        {/* Transaction Count */}
        <StatCard
          title="Transactions"
          value={summary.totalCount}
          previousValue={previousMonthData?.totalCount}
          icon={<Receipt className="w-6 h-6" />}
          formatter={(value: number) => Math.round(value).toString()}
          delay={400}
          trend={totalCountTrend}
          color="green"
        />

        {/* Average per Transaction */}
        <StatCard
          title="Average"
          value={averagePerTransaction}
          previousValue={previousMonthData?.averageAmount}
          icon={<Target className="w-6 h-6" />}
          formatter={(value: number) => formatCurrency(value)}
          delay={600}
          trend={averageTrend}
          color="orange"
        />

        {/* Daily Average */}
        <StatCard
          title="Daily Avg"
          value={averagePerDay}
          icon={<Calendar className="w-6 h-6" />}
          formatter={(value: number) => formatCurrency(value)}
          delay={800}
          color="purple"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Highest Category */}
        {summary.categoryBreakdown.length > 0 && (
          <Card className="p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <Text variant="caption" className="text-gray-600 font-medium">
                  Highest Category
                </Text>
                <Text variant="body" className="font-semibold text-gray-900">
                  {summary.categoryBreakdown.sort((a, b) => b.amount - a.amount)[0]?.category || 'N/A'}
                </Text>
                <Text variant="financial-secondary" contextualColor className="font-bold">
                  <DataAnimation
                    type="counter"
                    data={{
                      from: 0,
                      to: summary.categoryBreakdown.sort((a, b) => b.amount - a.amount)[0]?.amount || 0,
                      format: (value: number) => formatCurrency(value)
                    }}
                    duration={1500}
                    delay={1000}
                  />
                </Text>
              </div>
            </div>
          </Card>
        )}

        {/* Transaction Frequency */}
        <Card className="p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <Text variant="caption" className="text-gray-600 font-medium">
                Daily Transactions
              </Text>
              <Text variant="financial-secondary" contextualColor className="font-bold">
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: dailyTransactionRate,
                    format: (value: number) => `${value.toFixed(1)}/day`
                  }}
                  duration={1500}
                  delay={1200}
                />
              </Text>
            </div>
          </div>
        </Card>

        {/* Categories Count */}
        <Card className="p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <Text variant="caption" className="text-gray-600 font-medium">
                Categories Used
              </Text>
              <Text variant="financial-secondary" contextualColor className="font-bold">
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: summary.categoryBreakdown.length,
                    format: (value: number) => Math.round(value).toString()
                  }}
                  duration={1000}
                  delay={1400}
                />
              </Text>
            </div>
          </div>
        </Card>
      </div>

      {/* Progress Indicators */}
      {showComparison && previousMonthData && (
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
          <Text variant="heading" className="text-gray-900 mb-4">
            Month-over-Month Comparison
          </Text>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Spending Change */}
            <div className="text-center">
              <Text variant="caption" className="text-gray-600 mb-2">
                Spending Change
              </Text>
              <div className={`text-2xl font-bold ${
                totalAmountTrend === 'up' ? 'text-red-600' : 
                totalAmountTrend === 'down' ? 'text-green-600' : 'text-gray-600'
              }`}>
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: ((summary.totalAmount - (previousMonthData.totalAmount || 0)) / (previousMonthData.totalAmount || 1)) * 100,
                    format: (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
                  }}
                  duration={2000}
                  delay={1600}
                />
              </div>
            </div>

            {/* Transaction Change */}
            <div className="text-center">
              <Text variant="caption" className="text-gray-600 mb-2">
                Transaction Change
              </Text>
              <div className={`text-2xl font-bold ${
                totalCountTrend === 'up' ? 'text-blue-600' : 
                totalCountTrend === 'down' ? 'text-orange-600' : 'text-gray-600'
              }`}>
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: ((summary.totalCount - (previousMonthData.totalCount || 0)) / (previousMonthData.totalCount || 1)) * 100,
                    format: (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
                  }}
                  duration={2000}
                  delay={1800}
                />
              </div>
            </div>

            {/* Average Change */}
            <div className="text-center">
              <Text variant="caption" className="text-gray-600 mb-2">
                Average Change
              </Text>
              <div className={`text-2xl font-bold ${
                averageTrend === 'up' ? 'text-purple-600' : 
                averageTrend === 'down' ? 'text-green-600' : 'text-gray-600'
              }`}>
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: ((averagePerTransaction - (previousMonthData.averageAmount || 0)) / (previousMonthData.averageAmount || 1)) * 100,
                    format: (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
                  }}
                  duration={2000}
                  delay={2000}
                />
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}