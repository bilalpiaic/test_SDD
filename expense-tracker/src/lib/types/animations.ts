import { DeviceCapabilities, PerformanceMetrics, AccessibilityPreferences } from './design-system';

export interface PerformanceProfile {
  targetFPS: number;
  adaptiveEnabled: boolean;
  deviceCapabilities: DeviceCapabilities;
  batteryOptimization: boolean;
  complexityLevel: 'low' | 'medium' | 'high';
}

export interface AnimationConfig {
  id: string;
  type: 'background' | 'data' | 'interaction';
  library: 'framer-motion' | 'anime-js';
  performance: PerformanceProfile;
  accessibility: AccessibilitySettings;
}

export interface AccessibilitySettings {
  respectReducedMotion: boolean;
  fallbackToStatic: boolean;
  alternativeText?: string;
  skipAnimation?: boolean;
}

export interface ParticleDefinition {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  lifetime: number;
}

export interface BackgroundAnimationState {
  particles: ParticleDefinition[];
  active: boolean;
  performanceMode: 'full' | 'reduced' | 'disabled';
  viewportVisible: boolean;
}

export interface CounterAnimation {
  id: string;
  from: number;
  to: number;
  current: number;
  duration: number;
  easing: string;
  format?: (value: number) => string;
  onComplete?: () => void;
}

export interface ChartAnimation {
  id: string;
  type: 'line' | 'bar' | 'pie';
  data: Array<{ x: number; y: number; label?: string }>;
  colors: string[];
  duration: number;
  delay: number;
  progress: number;
  onComplete?: () => void;
}

export interface AnimationTask {
  id: string;
  type: 'counter' | 'chart' | 'background';
  priority: 'low' | 'medium' | 'high';
  config: AnimationConfig;
  startTime: number;
  estimatedDuration: number;
}

export interface DataAnimationState {
  counters: CounterAnimation[];
  charts: ChartAnimation[];
  queue: AnimationTask[];
  isAnimating: boolean;
}

// Component Props Interfaces
export interface BackgroundAnimationProps {
  type?: 'particles' | 'subtle-glow' | 'wave';
  config?: {
    count?: number;
    speed?: number;
    intensity?: number;
  };
  intensity?: 'low' | 'medium' | 'high';
  particleCount?: number;
  enableIntersectionObserver?: boolean;
  adaptiveQuality?: boolean;
  batteryOptimized?: boolean;
  longRunning?: boolean;
  memoryOptimized?: boolean;
  targetFps?: number;
  trackPerformance?: boolean;
  performanceWarnings?: boolean;
  onComplete?: () => void;
  className?: string;
  'data-testid'?: string;
}

export interface CounterData {
  from: number;
  to: number;
  format?: (value: number) => string;
}

export interface ChartData {
  points: Array<{ x: number; y: number; label?: string }>;
  type: 'line' | 'bar' | 'pie';
  colors: string[];
}

export interface DataAnimationProps {
  type: 'counter' | 'chart';
  data: CounterData | ChartData;
  duration?: number;
  delay?: number;
  easing?: string;
  progressiveLoading?: boolean;
  onComplete?: () => void;
  'data-testid'?: string;
}

// Hook Return Types
export interface UseAnimationReturn {
  animate: (config: AnimationConfig) => Promise<void>;
  stop: (animationId: string) => void;
  isAnimating: boolean;
  performance: PerformanceMetrics;
  canAnimate: (type: string) => boolean;
}

export interface AnimationProviderContext {
  configs: AnimationConfig[];
  performance: PerformanceProfile;
  updateConfig: (type: string, config: Partial<AnimationConfig>) => void;
  enableAnimation: (type: string) => void;
  disableAnimation: (type: string) => void;
  isReducedMotion: boolean;
}