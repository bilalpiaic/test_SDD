import { Variants } from 'framer-motion';
import { AnimationIntensity } from '../types/design-system';

// Particle Animation Variants
export const particleVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0,
    x: 0,
    y: 0
  },
  animate: {
    opacity: [0, 1, 1, 0],
    scale: [0, 1, 1, 0],
    x: [-20, 20, -10, 30],
    y: [-30, 10, -20, 40],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'linear'
    }
  },
  exit: {
    opacity: 0,
    scale: 0,
    transition: {
      duration: 0.3
    }
  }
};

// Glow Animation Variants
export const glowVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.8
  },
  animate: {
    opacity: [0.1, 0.3, 0.2, 0.4, 0.1],
    scale: [0.8, 1.2, 1, 1.1, 0.9],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

// Wave Animation Variants
export const waveVariants: Variants = {
  initial: {
    pathLength: 0,
    opacity: 0
  },
  animate: {
    pathLength: 1,
    opacity: [0, 0.6, 0.4, 0.8, 0.3],
    transition: {
      pathLength: {
        duration: 4,
        ease: 'easeInOut'
      },
      opacity: {
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }
};

// Container Animation Variants
export const containerVariants: Variants = {
  initial: {
    opacity: 0
  },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  }
};

// Intensity-based variants
export const getParticleVariantsByIntensity = (intensity: AnimationIntensity): Variants => {
  const baseVariant = particleVariants;
  
  switch (intensity) {
    case 'low':
      return {
        ...baseVariant,
        animate: {
          ...baseVariant.animate,
          opacity: [0, 0.3, 0.3, 0],
          x: [-10, 10, -5, 15],
          y: [-15, 5, -10, 20],
          transition: {
            duration: 12,
            repeat: Infinity,
            ease: 'linear'
          }
        }
      };
    
    case 'medium':
      return baseVariant;
    
    case 'high':
      return {
        ...baseVariant,
        animate: {
          ...baseVariant.animate,
          opacity: [0, 0.8, 0.8, 0],
          x: [-30, 30, -15, 45],
          y: [-45, 15, -30, 60],
          transition: {
            duration: 6,
            repeat: Infinity,
            ease: 'linear'
          }
        }
      };
    
    default:
      return baseVariant;
  }
};

export const getGlowVariantsByIntensity = (intensity: AnimationIntensity): Variants => {
  const baseVariant = glowVariants;
  
  switch (intensity) {
    case 'low':
      return {
        ...baseVariant,
        animate: {
          ...baseVariant.animate,
          opacity: [0.05, 0.15, 0.1, 0.2, 0.05],
          scale: [0.9, 1.05, 1, 1.02, 0.95],
          transition: {
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }
        }
      };
    
    case 'medium':
      return baseVariant;
    
    case 'high':
      return {
        ...baseVariant,
        animate: {
          ...baseVariant.animate,
          opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
          scale: [0.7, 1.4, 1.1, 1.3, 0.8],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }
        }
      };
    
    default:
      return baseVariant;
  }
};

// Reduced motion variants
export const reducedMotionVariants: Variants = {
  initial: {
    opacity: 0
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut'
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2
    }
  }
};

// Accessibility-aware variant generator
export const getAccessibleVariants = (
  variants: Variants,
  reducedMotion: boolean
): Variants => {
  if (reducedMotion) {
    return reducedMotionVariants;
  }
  
  return variants;
};

// Performance-optimized variants
export const performanceOptimizedVariants: Record<string, Variants> = {
  particle: {
    initial: { opacity: 0 },
    animate: {
      opacity: [0, 0.4, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'linear'
      }
    }
  },
  glow: {
    initial: { opacity: 0 },
    animate: {
      opacity: [0.1, 0.2, 0.1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }
};

// Animation presets for different scenarios
export const ANIMATION_PRESETS = {
  DEFAULT: {
    particles: particleVariants,
    glow: glowVariants,
    wave: waveVariants,
    container: containerVariants
  },
  REDUCED_MOTION: {
    particles: reducedMotionVariants,
    glow: reducedMotionVariants,
    wave: reducedMotionVariants,
    container: reducedMotionVariants
  },
  PERFORMANCE: {
    particles: performanceOptimizedVariants.particle,
    glow: performanceOptimizedVariants.glow,
    wave: performanceOptimizedVariants.glow,
    container: containerVariants
  }
} as const;