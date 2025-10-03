'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useTheme } from './theme-provider';
import { BackgroundAnimationProps } from '@/lib/types/animations';
import {
  particleVariants,
  glowVariants,
  waveVariants,
  getParticleVariantsByIntensity,
  getGlowVariantsByIntensity,
  getAccessibleVariants,
  ANIMATION_PRESETS
} from '@/lib/animations/framer-variants';
import {
  getPerformanceAdapter,
  isPageVisible,
  optimizeAnimationConfig
} from '@/lib/animations/performance-adapter';
import { cn } from '@/lib/utils';

// Particle component
const Particle: React.FC<{
  id: string;
  intensity: 'low' | 'medium' | 'high';
  reducedMotion: boolean;
  onComplete?: () => void;
}> = ({ id, intensity, reducedMotion, onComplete }) => {
  const variants = getAccessibleVariants(
    getParticleVariantsByIntensity(intensity),
    reducedMotion
  );

  return (
    <motion.div
      key={id}
      className="absolute w-1 h-1 bg-blue-neon rounded-full opacity-60"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationComplete={onComplete}
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
    />
  );
};

// Glow component
const GlowEffect: React.FC<{
  intensity: 'low' | 'medium' | 'high';
  reducedMotion: boolean;
}> = ({ intensity, reducedMotion }) => {
  const variants = getAccessibleVariants(
    getGlowVariantsByIntensity(intensity),
    reducedMotion
  );

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      variants={variants}
      initial="initial"
      animate="animate"
    >
      <div className="absolute inset-0 bg-gradient-radial from-blue-neon/20 via-blue-neon/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-blue-neon/30 via-blue-neon/15 to-transparent rounded-full" />
    </motion.div>
  );
};

// Wave component
const WaveEffect: React.FC<{
  reducedMotion: boolean;
}> = ({ reducedMotion }) => {
  const variants = getAccessibleVariants(waveVariants, reducedMotion);

  return (
    <div className="absolute bottom-0 left-0 w-full h-48 overflow-hidden">
      <svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,100 Q300,50 600,100 T1200,100 L1200,300 L0,300 Z"
          fill="rgba(0, 255, 255, 0.1)"
          variants={variants}
          initial="initial"
          animate="animate"
        />
        <motion.path
          d="M0,150 Q300,100 600,150 T1200,150 L1200,300 L0,300 Z"
          fill="rgba(0, 255, 255, 0.08)"
          variants={variants}
          initial="initial"
          animate="animate"
        />
        <motion.path
          d="M0,200 Q300,150 600,200 T1200,200 L1200,300 L0,300 Z"
          fill="rgba(0, 255, 255, 0.06)"
          variants={variants}
          initial="initial"
          animate="animate"
        />
      </svg>
    </div>
  );
};

export const BackgroundAnimation: React.FC<BackgroundAnimationProps> = ({
  type = 'particles',
  config = {},
  intensity = 'medium',
  particleCount,
  enableIntersectionObserver = true,
  adaptiveQuality = true,
  batteryOptimized = true,
  longRunning = false,
  memoryOptimized = true,
  targetFps = 60,
  trackPerformance = false,
  performanceWarnings = false,
  onComplete,
  className,
  'data-testid': testId,
  ...props
}) => {
  const { accessibility } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [currentIntensity, setCurrentIntensity] = useState(intensity);
  const [particles, setParticles] = useState<string[]>([]);
  const [performanceMode, setPerformanceMode] = useState<'full' | 'reduced' | 'disabled'>('full');
  const containerRef = useRef<HTMLDivElement>(null);
  const performanceAdapter = useRef(getPerformanceAdapter());
  const animationControls = useAnimation();

  // Configuration with defaults
  const finalConfig = {
    count: particleCount || config.count || 50,
    speed: config.speed || 1,
    intensity: config.intensity || 0.5,
    ...config
  };

  // Optimize configuration based on performance and accessibility
  const optimizedConfig = optimizeAnimationConfig(
    finalConfig,
    currentIntensity,
    accessibility.reducedMotion
  );

  // Initialize particles
  useEffect(() => {
    if (type === 'particles' && !accessibility.reducedMotion) {
      const particleIds = Array.from(
        { length: optimizedConfig.count },
        (_, i) => `particle-${i}`
      );
      setParticles(particleIds);
    } else {
      setParticles([]);
    }
  }, [type, optimizedConfig.count, accessibility.reducedMotion]);

  // Performance monitoring
  useEffect(() => {
    if (!trackPerformance) return;

    const adapter = performanceAdapter.current;
    
    const handlePerformanceChange = (newIntensity: 'low' | 'medium' | 'high') => {
      setCurrentIntensity(newIntensity);
      
      if (performanceWarnings) {
        console.warn(`Background animation performance adjusted to: ${newIntensity}`);
      }
    };

    adapter.addCallback(handlePerformanceChange);
    adapter.start();

    return () => {
      adapter.removeCallback(handlePerformanceChange);
      adapter.stop();
    };
  }, [trackPerformance, performanceWarnings]);

  // Intersection Observer for visibility optimization
  useEffect(() => {
    if (!enableIntersectionObserver || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [enableIntersectionObserver]);

  // Page visibility handling
  useEffect(() => {
    const handleVisibilityChange = () => {
      const visible = isPageVisible();
      setIsVisible(visible);
      
      if (visible) {
        animationControls.start('animate');
      } else {
        animationControls.stop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [animationControls]);

  // Battery optimization
  useEffect(() => {
    if (!batteryOptimized || typeof navigator === 'undefined') return;

    const handleBatteryChange = async () => {
      try {
        if ('getBattery' in navigator) {
          const battery = await (navigator as Navigator & { getBattery(): Promise<{ charging: boolean; level: number }> }).getBattery();
          
          if (!battery.charging && battery.level < 0.2) {
            setPerformanceMode('disabled');
          } else if (!battery.charging && battery.level < 0.5) {
            setPerformanceMode('reduced');
          } else {
            setPerformanceMode('full');
          }
        }
      } catch (error) {
        // Battery API not supported
      }
    };

    handleBatteryChange();
  }, [batteryOptimized]);

  // Memory optimization for long-running animations
  useEffect(() => {
    if (!longRunning || !memoryOptimized) return;

    const interval = setInterval(() => {
      // Periodic cleanup - reduce particle count if memory usage is high
      if (particles.length > 20) {
        setParticles(prev => prev.slice(0, Math.floor(prev.length * 0.8)));
      }
    }, 60000); // Every minute

    return () => clearInterval(interval);
  }, [longRunning, memoryOptimized, particles.length]);

  // Handle particle completion
  const handleParticleComplete = useCallback(() => {
    // Optional: Add logic for particle lifecycle management
    onComplete?.();
  }, [onComplete]);

  // Don't render if performance mode is disabled or not visible
  if (performanceMode === 'disabled' || !isVisible || accessibility.reducedMotion) {
    return (
      <div
        ref={containerRef}
        className={cn('absolute inset-0 pointer-events-none', className)}
        data-testid={testId}
        data-performance-mode="disabled"
        data-reduced-motion={accessibility.reducedMotion}
        {...props}
      />
    );
  }

  const getAnimationContent = () => {
    switch (type) {
      case 'particles':
        return (
          <AnimatePresence>
            {particles.map((id) => (
              <Particle
                key={id}
                id={id}
                intensity={currentIntensity}
                reducedMotion={accessibility.reducedMotion}
                onComplete={handleParticleComplete}
              />
            ))}
          </AnimatePresence>
        );

      case 'subtle-glow':
        return (
          <GlowEffect
            intensity={currentIntensity}
            reducedMotion={accessibility.reducedMotion}
          />
        );

      case 'wave':
        return (
          <WaveEffect
            reducedMotion={accessibility.reducedMotion}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        'absolute inset-0 pointer-events-none overflow-hidden',
        className
      )}
      data-testid={testId}
      data-animation-type={type}
      data-intensity={currentIntensity}
      data-performance-mode={performanceMode}
      data-optimized={adaptiveQuality}
      data-reduced-motion={accessibility.reducedMotion}
      data-fps-target={targetFps}
      data-particle-count={particles.length}
      {...props}
    >
      {getAnimationContent()}
    </div>
  );
};

// Export types
export type { BackgroundAnimationProps };