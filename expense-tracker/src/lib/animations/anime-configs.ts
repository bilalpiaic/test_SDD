// Counter Animation Configurations
export const counterAnimationConfig = {
  duration: 2000,
  easing: 'easeOutExpo' as const,
  round: 1, // Round to nearest integer
  autoplay: false
};

export const fastCounterConfig = {
  ...counterAnimationConfig,
  duration: 1000,
  easing: 'easeOutQuart'
};

export const slowCounterConfig = {
  ...counterAnimationConfig,
  duration: 3000,
  easing: 'easeOutCubic'
};

// Chart Animation Configurations
export const lineChartConfig = {
  duration: 2500,
  easing: 'easeInOutCubic',
  strokeDasharray: '1000',
  strokeDashoffset: '1000',
  autoplay: false,
  complete: undefined as (() => void) | undefined
};

export const barChartConfig = {
  duration: 2000,
  easing: 'easeOutBounce',
  scaleY: [0, 1],
  autoplay: false,
  delay: (el: Element, i: number) => i * 100
};

export const pieChartConfig = {
  duration: 2500,
  easing: 'easeInOutSine',
  rotate: '1turn',
  autoplay: false,
  transformOrigin: 'center'
};

// Performance-based configurations
export const lowPerformanceConfig = {
  duration: 1000,
  easing: 'linear',
  autoplay: false
};

export const highPerformanceConfig = {
  duration: 3000,
  easing: 'easeInOutElastic(1, .6)',
  autoplay: false
};

// Accessibility configurations
export const reducedMotionConfig = {
  duration: 0, // Instant completion
  easing: 'linear',
  autoplay: false
};

export const accessibleConfig = {
  duration: 800,
  easing: 'easeOutCubic',
  autoplay: false
};

// Easing options
export const EASING_OPTIONS = {
  // Basic
  linear: 'linear',
  easeIn: 'easeInQuad',
  easeOut: 'easeOutQuad',
  easeInOut: 'easeInOutQuad',
  
  // Cubic
  easeInCubic: 'easeInCubic',
  easeOutCubic: 'easeOutCubic',
  easeInOutCubic: 'easeInOutCubic',
  
  // Quart
  easeInQuart: 'easeInQuart',
  easeOutQuart: 'easeOutQuart',
  easeInOutQuart: 'easeInOutQuart',
  
  // Expo
  easeInExpo: 'easeInExpo',
  easeOutExpo: 'easeOutExpo',
  easeInOutExpo: 'easeInOutExpo',
  
  // Bounce
  easeInBounce: 'easeInBounce',
  easeOutBounce: 'easeOutBounce',
  easeInOutBounce: 'easeInOutBounce',
  
  // Elastic
  easeInElastic: 'easeInElastic(1, .6)',
  easeOutElastic: 'easeOutElastic(1, .6)',
  easeInOutElastic: 'easeInOutElastic(1, .6)'
} as const;

// Duration presets
export const DURATION_PRESETS = {
  instant: 0,
  fast: 500,
  normal: 1000,
  slow: 2000,
  verySlow: 3000
} as const;

// Configuration generator functions
export const createCounterConfig = ({
  duration = 2000,
  easing = 'easeOutExpo',
  reducedMotion = false,
  onComplete
}: {
  duration?: number;
  easing?: string;
  reducedMotion?: boolean;
  onComplete?: () => void;
} = {}) => {
  if (reducedMotion) {
    return {
      ...reducedMotionConfig,
      complete: onComplete
    };
  }
  
  return {
    duration,
    easing,
    round: 1,
    autoplay: false,
    complete: onComplete
  };
};

export const createChartConfig = ({
  type,
  duration = 2000,
  easing = 'easeInOutCubic',
  reducedMotion = false,
  onComplete
}: {
  type: 'line' | 'bar' | 'pie';
  duration?: number;
  easing?: string;
  reducedMotion?: boolean;
  onComplete?: () => void;
}) => {
  if (reducedMotion) {
    return {
      ...reducedMotionConfig,
      complete: onComplete
    };
  }
  
  switch (type) {
    case 'line':
      return {
        ...lineChartConfig,
        duration,
        easing,
        complete: onComplete
      };
    
    case 'bar':
      return {
        ...barChartConfig,
        duration,
        easing,
        complete: onComplete
      };
    
    case 'pie':
      return {
        ...pieChartConfig,
        duration,
        easing,
        complete: onComplete
      };
    
    default:
      return {
        duration,
        easing,
        autoplay: false,
        complete: onComplete
      };
  }
};

// Performance optimization configs
export const getOptimizedConfig = (baseConfig: Record<string, unknown>, performanceLevel: 'low' | 'medium' | 'high') => {
  switch (performanceLevel) {
    case 'low':
      return {
        ...baseConfig,
        duration: Math.max((baseConfig.duration as number) * 0.5, 300),
        easing: 'linear'
      };
    
    case 'medium':
      return {
        ...baseConfig,
        duration: (baseConfig.duration as number) * 0.8,
        easing: baseConfig.easing || 'easeOutQuad'
      };
    
    case 'high':
      return {
        ...baseConfig,
        duration: (baseConfig.duration as number) * 1.2,
        easing: baseConfig.easing || 'easeInOutElastic(1, .6)'
      };
    
    default:
      return baseConfig;
  }
};

// Animation sequence configurations
export const createSequenceConfig = (animations: any[], stagger: number = 100) => {
  return animations.map((config, index) => ({
    ...config,
    delay: index * stagger
  }));
};

// Responsive animation configurations
export const responsiveConfigs = {
  mobile: {
    duration: 1000,
    easing: 'easeOutCubic'
  },
  tablet: {
    duration: 1500,
    easing: 'easeOutQuart'
  },
  desktop: {
    duration: 2000,
    easing: 'easeOutExpo'
  }
};

export const getResponsiveConfig = (baseConfig: any, screenSize: 'mobile' | 'tablet' | 'desktop') => {
  const responsive = responsiveConfigs[screenSize];
  return {
    ...baseConfig,
    ...responsive
  };
};

// Battery-optimized configurations
export const batteryOptimizedConfigs = {
  critical: { // < 20% battery
    duration: 0,
    easing: 'linear'
  },
  low: { // 20-50% battery
    duration: 500,
    easing: 'easeOutCubic'
  },
  normal: { // > 50% battery
    duration: 1000,
    easing: 'easeOutQuart'
  }
};

export const getBatteryOptimizedConfig = (
  baseConfig: Record<string, unknown>,
  batteryLevel: 'critical' | 'low' | 'normal'
) => {
  const batteryConfig = batteryOptimizedConfigs[batteryLevel];
  return {
    ...baseConfig,
    ...batteryConfig
  };
};