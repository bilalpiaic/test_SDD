'use client';

import { CategoryBreakdown as CategoryBreakdownType } from '@/lib/types';
import { formatCurrency } from '@/lib/utils/currency-utils';
import { Card } from '@/components/ui';
import { Text } from '@/components/ui/text';
import { DataAnimation } from '@/components/ui/data-animation';
import { useState, useEffect } from 'react';
import { PieChart, BarChart3, TrendingUp } from 'lucide-react';

interface ExpenseChartProps {
  breakdown: CategoryBreakdownType[];
  chartType?: 'pie' | 'bar' | 'line';
  showToggle?: boolean;
}

export function ExpenseChart({ 
  breakdown, 
  chartType = 'pie', 
  showToggle = true 
}: ExpenseChartProps) {
  const [currentChartType, setCurrentChartType] = useState<'pie' | 'bar' | 'line'>(chartType);
  const [animationKey, setAnimationKey] = useState(0);

  // Sort by amount descending
  const sortedBreakdown = [...breakdown].sort((a, b) => b.amount - a.amount);
  
  // Trigger animation when chart type changes
  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [currentChartType]);

  if (sortedBreakdown.length === 0) {
    return null;
  }

  // Prepare data for animations
  const chartData = sortedBreakdown.map((item, index) => ({
    x: index,
    y: item.amount
  }));

  const chartColors = [
    '#00ffff', // Neon blue (primary)
    '#66b3ff', // Light blue
    '#0099cc', // Medium blue
    '#003366', // Dark blue
    '#4da6d9', // Sky blue
    '#1a8ccc', // Steel blue
    '#0073e6', // Royal blue
    '#005bb5'  // Navy blue
  ];

  const getProgressBarColor = (index: number): string => {
    return chartColors[index % chartColors.length];
  };

  const handleChartTypeChange = (type: 'pie' | 'bar' | 'line') => {
    setCurrentChartType(type);
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Header with Chart Type Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <Text variant="heading" className="text-gray-900">
              Spending by Category
            </Text>
            <Text variant="caption" className="text-gray-500 mt-1">
              Interactive expense breakdown
            </Text>
          </div>
          
          {showToggle && (
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => handleChartTypeChange('pie')}
                className={`p-2 rounded-md transition-colors ${
                  currentChartType === 'pie'
                    ? 'bg-white shadow-sm text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Pie Chart"
              >
                <PieChart className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleChartTypeChange('bar')}
                className={`p-2 rounded-md transition-colors ${
                  currentChartType === 'bar'
                    ? 'bg-white shadow-sm text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Bar Chart"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleChartTypeChange('line')}
                className={`p-2 rounded-md transition-colors ${
                  currentChartType === 'line'
                    ? 'bg-white shadow-sm text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Line Chart"
              >
                <TrendingUp className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Chart Visualization */}
        <div className="space-y-4">
          {/* Animated Chart */}
          <div className="bg-white/50 rounded-xl p-6 border border-gray-100">
            <div className="h-48 flex items-center justify-center">
              <DataAnimation
                key={`${currentChartType}-${animationKey}`}
                type="chart"
                data={{
                  points: chartData,
                  type: currentChartType,
                  colors: chartColors
                }}
                duration={2000}
                delay={200}
                data-testid={`expense-chart-${currentChartType}`}
              />
            </div>
          </div>

          {/* Category List with Animated Progress Bars */}
          <div className="space-y-3">
            {sortedBreakdown.map((item, index) => (
              <div 
                key={`${item.category}-${animationKey}`} 
                className="space-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {/* Color indicator */}
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getProgressBarColor(index) }}
                        />
                        <Text variant="body" className="font-medium text-gray-700">
                          {item.category}
                        </Text>
                      </div>
                      <div className="text-right">
                        <Text variant="financial-secondary" contextualColor className="font-semibold">
                          <DataAnimation
                            type="counter"
                            data={{
                              from: 0,
                              to: item.amount,
                              format: (value: number) => formatCurrency(value)
                            }}
                            duration={1500}
                            delay={300 + (index * 200)}
                          />
                        </Text>
                      </div>
                    </div>
                    
                    {/* Animated Progress Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            backgroundColor: getProgressBarColor(index),
                            width: `${item.percentage}%`,
                            animationDelay: `${400 + (index * 200)}ms`
                          }}
                        />
                      </div>
                      <Text variant="caption" className="text-gray-500 w-12 text-right font-medium">
                        <DataAnimation
                          type="counter"
                          data={{
                            from: 0,
                            to: item.percentage,
                            format: (value: number) => `${value.toFixed(1)}%`
                          }}
                          duration={1200}
                          delay={500 + (index * 200)}
                        />
                      </Text>
                    </div>
                  </div>
                </div>
                
                {/* Transaction count */}
                <div className="flex items-center justify-between pl-6">
                  <Text variant="caption" className="text-gray-500">
                    <DataAnimation
                      type="counter"
                      data={{
                        from: 0,
                        to: item.count,
                        format: (value: number) => {
                          const count = Math.round(value);
                          return `${count} ${count === 1 ? 'transaction' : 'transactions'}`;
                        }
                      }}
                      duration={1000}
                      delay={600 + (index * 200)}
                    />
                  </Text>
                  
                  {/* Trend indicator (if we had previous period data) */}
                  <div className="opacity-60">
                    <TrendingUp className="w-3 h-3 text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <Text variant="caption" className="text-gray-500 block mb-1">
                Categories
              </Text>
              <Text variant="financial-secondary" contextualColor className="font-bold">
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: sortedBreakdown.length,
                    format: (value: number) => Math.round(value).toString()
                  }}
                  duration={800}
                  delay={1000}
                />
              </Text>
            </div>
            
            <div>
              <Text variant="caption" className="text-gray-500 block mb-1">
                Largest
              </Text>
              <Text variant="financial-secondary" contextualColor className="font-bold">
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: sortedBreakdown[0]?.percentage || 0,
                    format: (value: number) => `${value.toFixed(1)}%`
                  }}
                  duration={800}
                  delay={1200}
                />
              </Text>
            </div>
            
            <div>
              <Text variant="caption" className="text-gray-500 block mb-1">
                Total
              </Text>
              <Text variant="financial-secondary" contextualColor className="font-bold">
                <DataAnimation
                  type="counter"
                  data={{
                    from: 0,
                    to: sortedBreakdown.reduce((sum, item) => sum + item.amount, 0),
                    format: (value: number) => formatCurrency(value)
                  }}
                  duration={1000}
                  delay={1400}
                />
              </Text>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}