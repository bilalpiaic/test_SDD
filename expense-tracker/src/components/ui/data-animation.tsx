'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from './theme-provider';
import { DataAnimationProps, CounterData, ChartData } from '@/lib/types/animations';
import {
  createCounterConfig,
  getOptimizedConfig,
  getBatteryOptimizedConfig
} from '@/lib/animations/anime-configs';

// Counter component
const CounterAnimation: React.FC<{
  data: CounterData;
  duration: number;
  delay: number;
  easing: string;
  reducedMotion: boolean;
  onComplete?: () => void;
  testId?: string;
}> = ({ data, duration, delay, easing, reducedMotion, onComplete, testId }) => {
  const [currentValue, setCurrentValue] = useState(data.from);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setCurrentValue(data.to);
      onComplete?.();
      return;
    }

    setIsAnimating(true);
    
    // Simulate counter animation
    const startTime = Date.now() + delay;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 0) {
        requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progress);
      const value = data.from + (data.to - data.from) * easedProgress;
      
      setCurrentValue(value);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        onComplete?.();
      }
    };

    const timeoutId = setTimeout(() => {
      requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      setIsAnimating(false);
    };
  }, [data.from, data.to, duration, delay, easing, reducedMotion, onComplete]);

  const formatValue = (value: number): string => {
    if (data.format) {
      return data.format(value);
    }
    return Math.round(value).toString();
  };

  return (
    <span
      data-testid={testId}
      data-current-value={currentValue}
      data-target-value={data.to}
      data-is-animating={isAnimating}
      data-reduced-motion={reducedMotion}
    >
      {formatValue(currentValue)}
    </span>
  );
};

// Chart component
const ChartAnimation: React.FC<{
  data: ChartData;
  duration: number;
  delay: number;
  easing: string;
  reducedMotion: boolean;
  onComplete?: () => void;
  testId?: string;
}> = ({ data, duration, delay, easing, reducedMotion, onComplete, testId }) => {
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      onComplete?.();
      return;
    }

    setIsAnimating(true);
    
    const startTime = Date.now() + delay;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 0) {
        requestAnimationFrame(animate);
        return;
      }

      const animationProgress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(animationProgress);
      
      setProgress(easedProgress);

      if (animationProgress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        onComplete?.();
      }
    };

    const timeoutId = setTimeout(() => {
      requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      setIsAnimating(false);
    };
  }, [duration, delay, easing, reducedMotion, onComplete]);

  const renderChart = () => {
    const { points, type, colors } = data;
    const primaryColor = colors[0] || '#00ffff';
    
    switch (type) {
      case 'line':
        return (
          <svg width="100%" height="100%" viewBox="0 0 400 200">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={primaryColor} stopOpacity={0.8} />
                <stop offset="100%" stopColor={primaryColor} stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <path
              d={generateLinePath(points, progress)}
              stroke={primaryColor}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={reducedMotion ? "none" : "1000"}
              strokeDashoffset={reducedMotion ? "0" : `${1000 * (1 - progress)}`}
            />
            {points.map((point, index) => {
              const x = (point.x / Math.max(...points.map(p => p.x))) * 380 + 10;
              const y = 190 - (point.y / Math.max(...points.map(p => p.y))) * 180;
              const shouldShow = index / points.length <= progress;
              
              return shouldShow ? (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="4"
                  fill={primaryColor}
                  opacity={0.8}
                />
              ) : null;
            })}
          </svg>
        );

      case 'bar':
        return (
          <svg width="100%" height="100%" viewBox="0 0 400 200">
            {points.map((point, index) => {
              const barWidth = 360 / points.length - 10;
              const x = (index * (360 / points.length)) + 20;
              const maxHeight = 180;
              const height = (point.y / Math.max(...points.map(p => p.y))) * maxHeight * progress;
              const y = 190 - height;
              
              return (
                <rect
                  key={index}
                  x={x}
                  y={y}
                  width={barWidth}
                  height={height}
                  fill={primaryColor}
                  opacity={0.8}
                  rx="2"
                />
              );
            })}
          </svg>
        );

      case 'pie':
        return (
          <svg width="100%" height="100%" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke={primaryColor}
              strokeWidth="20"
              strokeDasharray={`${502 * progress} 502`}
              transform="rotate(-90 100 100)"
              opacity={0.8}
            />
          </svg>
        );

      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return (
    <div
      data-testid={testId}
      data-chart-type={data.type}
      data-progress={progress}
      data-is-animating={isAnimating}
      data-reduced-motion={reducedMotion}
      className="w-full h-full"
    >
      {renderChart()}
    </div>
  );
};

// Utility functions
const easeOutExpo = (t: number): number => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const generateLinePath = (points: Array<{ x: number; y: number }>, progress: number): string => {
  if (points.length === 0) return '';
  
  const visiblePoints = points.slice(0, Math.ceil(points.length * progress));
  if (visiblePoints.length === 0) return '';
  
  const maxX = Math.max(...points.map(p => p.x));
  const maxY = Math.max(...points.map(p => p.y));
  
  const scaledPoints = visiblePoints.map(point => ({
    x: (point.x / maxX) * 380 + 10,
    y: 190 - (point.y / maxY) * 180
  }));
  
  let path = `M ${scaledPoints[0].x} ${scaledPoints[0].y}`;
  
  for (let i = 1; i < scaledPoints.length; i++) {
    path += ` L ${scaledPoints[i].x} ${scaledPoints[i].y}`;
  }
  
  return path;
};

export const DataAnimation: React.FC<DataAnimationProps> = ({
  type,
  data,
  duration = 2000,
  delay = 0,
  easing = 'easeOutExpo',
  progressiveLoading = false,
  onComplete,
  'data-testid': testId
}) => {
  const { accessibility } = useTheme();
  const [optimizedDuration, setOptimizedDuration] = useState(duration);
  const [performanceLevel, setPerformanceLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [batteryLevel, setBatteryLevel] = useState<'critical' | 'low' | 'normal'>('normal');

  // Performance optimization
  useEffect(() => {
    // Detect device performance level
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (performance as unknown as { memory?: { jsHeapSizeLimit: number } }).memory?.jsHeapSizeLimit || 0;
    
    if (cores <= 2 || memory < 1024 * 1024 * 1024) {
      setPerformanceLevel('low');
    } else if (cores >= 8 && memory >= 4 * 1024 * 1024 * 1024) {
      setPerformanceLevel('high');
    } else {
      setPerformanceLevel('medium');
    }
  }, []);

  // Battery optimization
  useEffect(() => {
    const detectBatteryLevel = async () => {
      try {
        if ('getBattery' in navigator) {
          const battery = await (navigator as unknown as { getBattery(): Promise<{ charging: boolean; level: number }> }).getBattery();
          
          if (!battery.charging && battery.level < 0.2) {
            setBatteryLevel('critical');
          } else if (!battery.charging && battery.level < 0.5) {
            setBatteryLevel('low');
          } else {
            setBatteryLevel('normal');
          }
        }
      } catch (error) {
        // Battery API not supported
      }
    };

    detectBatteryLevel();
  }, []);

  // Optimize duration based on performance and battery
  useEffect(() => {
    let optimized = duration;
    
    // Performance optimization
    const performanceConfig = getOptimizedConfig({ duration }, performanceLevel);
    optimized = (performanceConfig.duration as number) || duration;
    
    // Battery optimization
    const batteryConfig = getBatteryOptimizedConfig({ duration: optimized }, batteryLevel);
    optimized = (batteryConfig.duration as number) || optimized;
    
    setOptimizedDuration(optimized);
  }, [duration, performanceLevel, batteryLevel]);

  // Progressive loading for large datasets
  const getOptimizedData = (): CounterData | ChartData => {
    if (!progressiveLoading) return data;
    
    if (type === 'chart' && 'points' in data) {
      const chartData = data as ChartData;
      if (chartData.points.length > 100) {
        // Sample points for better performance
        const step = Math.ceil(chartData.points.length / 50);
        return {
          ...chartData,
          points: chartData.points.filter((_, index) => index % step === 0)
        };
      }
    }
    
    return data;
  };

  const optimizedData = getOptimizedData();

  return (
    <div
      data-testid={testId}
      data-animation-type={type}
      data-performance-level={performanceLevel}
      data-battery-level={batteryLevel}
      data-optimized-duration={optimizedDuration}
      data-progressive-loading={progressiveLoading}
      data-reduced-motion={accessibility.reducedMotion}
      className="data-animation"
    >
      {type === 'counter' ? (
        <CounterAnimation
          data={optimizedData as CounterData}
          duration={optimizedDuration}
          delay={delay}
          easing={easing}
          reducedMotion={accessibility.reducedMotion}
          onComplete={onComplete}
          testId={testId}
        />
      ) : (
        <ChartAnimation
          data={optimizedData as ChartData}
          duration={optimizedDuration}
          delay={delay}
          easing={easing}
          reducedMotion={accessibility.reducedMotion}
          onComplete={onComplete}
          testId={testId}
        />
      )}
    </div>
  );
};

export default DataAnimation;