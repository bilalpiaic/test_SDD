'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ColorTheme, AccessibilityPreferences, PerformanceMetrics } from '@/lib/types/design-system';
import {
  getDefaultTheme,
  getThemeById,
  validateThemeAccessibility,
  saveThemePreference,
  loadThemePreference,
  getThemeForAccessibility,
  detectSystemTheme
} from '@/lib/styles/themes';
import { generateCSSVariables, applyCSSVariables } from '@/lib/styles/colors';
import { shouldReduceMotion } from '@/lib/animations/performance-adapter';

// Context interfaces
interface ThemeProviderContext {
  theme: ColorTheme;
  setTheme: (theme: ColorTheme | string) => Promise<void>;
  accessibility: AccessibilityPreferences;
  updateAccessibility: (prefs: Partial<AccessibilityPreferences>) => void;
  performance: PerformanceMetrics;
  isLoading: boolean;
  error: Error | null;
}

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: ColorTheme;
  enablePersistence?: boolean;
  forcedTheme?: 'light' | 'dark';
  onThemeChange?: (theme: ColorTheme) => void;
}

// Create context
const ThemeContext = createContext<ThemeProviderContext | undefined>(undefined);

// Default accessibility preferences
const defaultAccessibilityPreferences: AccessibilityPreferences = {
  reducedMotion: false,
  highContrast: false,
  colorBlindnessSupport: 'none',
  fontSize: 'medium'
};

// Default performance metrics
const defaultPerformanceMetrics: PerformanceMetrics = {
  fps: 60,
  frameDrops: 0,
  memoryUsage: 0,
  cpuUsage: 0,
  batteryImpact: 'low',
  timestamp: Date.now()
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme,
  enablePersistence = true,
  forcedTheme,
  onThemeChange
}) => {
  const [theme, setThemeState] = useState<ColorTheme>(() => {
    if (initialTheme) return initialTheme;
    
    // Load from localStorage if persistence is enabled
    if (enablePersistence && typeof window !== 'undefined') {
      const savedThemeId = loadThemePreference();
      if (savedThemeId) {
        const savedTheme = getThemeById(savedThemeId);
        if (savedTheme) return savedTheme;
      }
    }
    
    return getDefaultTheme();
  });
  
  const [accessibility, setAccessibility] = useState<AccessibilityPreferences>(() => {
    const prefs = { ...defaultAccessibilityPreferences };
    
    // Detect system preferences
    if (typeof window !== 'undefined') {
      prefs.reducedMotion = shouldReduceMotion();
      
      // Check for high contrast preference
      if (window.matchMedia) {
        prefs.highContrast = window.matchMedia('(prefers-contrast: high)').matches;
      }
    }
    
    return prefs;
  });
  
  const [performance, setPerformance] = useState<PerformanceMetrics>(defaultPerformanceMetrics);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Apply CSS variables when theme changes
  useEffect(() => {
    try {
      const cssVariables = generateCSSVariables(theme);
      applyCSSVariables(cssVariables);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to apply theme'));
    }
  }, [theme]);

  // Handle forced theme changes
  useEffect(() => {
    if (forcedTheme) {
      const newTheme = getThemeForAccessibility({ 
        darkMode: forcedTheme === 'dark',
        highContrast: accessibility.highContrast 
      });
      setThemeState(newTheme);
    }
  }, [forcedTheme, accessibility.highContrast]);

  // Listen for system preference changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQueries = {
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)'),
      highContrast: window.matchMedia('(prefers-contrast: high)'),
      darkMode: window.matchMedia('(prefers-color-scheme: dark)')
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setAccessibility(prev => ({ ...prev, reducedMotion: e.matches }));
    };

    const handleHighContrastChange = (e: MediaQueryListEvent) => {
      setAccessibility(prev => ({ ...prev, highContrast: e.matches }));
    };

    const handleDarkModeChange = (e: MediaQueryListEvent) => {
      if (!forcedTheme) {
        const newTheme = getThemeForAccessibility({ 
          darkMode: e.matches,
          highContrast: accessibility.highContrast 
        });
        setThemeState(newTheme);
      }
    };

    mediaQueries.reducedMotion.addEventListener('change', handleReducedMotionChange);
    mediaQueries.highContrast.addEventListener('change', handleHighContrastChange);
    mediaQueries.darkMode.addEventListener('change', handleDarkModeChange);

    return () => {
      mediaQueries.reducedMotion.removeEventListener('change', handleReducedMotionChange);
      mediaQueries.highContrast.removeEventListener('change', handleHighContrastChange);
      mediaQueries.darkMode.removeEventListener('change', handleDarkModeChange);
    };
  }, [forcedTheme, accessibility.highContrast]);

  // Theme setter function
  const setTheme = async (newTheme: ColorTheme | string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const themeToApply = typeof newTheme === 'string' ? getThemeById(newTheme) : newTheme;
      
      if (!themeToApply) {
        throw new Error(`Theme not found: ${newTheme}`);
      }
      
      // Validate accessibility
      const validation = validateThemeAccessibility(themeToApply);
      if (!validation.valid && accessibility.highContrast) {
        console.warn('Theme accessibility issues detected:', validation.issues);
      }
      
      setThemeState(themeToApply);
      
      // Persist if enabled
      if (enablePersistence) {
        saveThemePreference(themeToApply.id);
      }
      
      // Notify parent
      onThemeChange?.(themeToApply);
      
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to set theme'));
    } finally {
      setIsLoading(false);
    }
  };

  // Accessibility preferences updater
  const updateAccessibility = (prefs: Partial<AccessibilityPreferences>): void => {
    setAccessibility(prev => {
      const newPrefs = { ...prev, ...prefs };
      
      // Auto-adjust theme based on accessibility preferences
      if (prefs.highContrast !== undefined || prefs.reducedMotion !== undefined) {
        const newTheme = getThemeForAccessibility({
          highContrast: newPrefs.highContrast,
          reducedMotion: newPrefs.reducedMotion,
          darkMode: forcedTheme === 'dark' || detectSystemTheme() === 'dark'
        });
        
        if (newTheme.id !== theme.id) {
          setThemeState(newTheme);
        }
      }
      
      return newPrefs;
    });
  };

  const contextValue: ThemeProviderContext = {
    theme,
    setTheme,
    accessibility,
    updateAccessibility,
    performance,
    isLoading,
    error
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <div 
        data-theme={theme.id}
        data-reduced-motion={accessibility.reducedMotion}
        data-high-contrast={accessibility.highContrast}
        data-testid="theme-provider"
        className="theme-provider"
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// Hook to use theme context
export const useTheme = (): ThemeProviderContext => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Convenience hooks
export const useAccessibility = () => {
  const { accessibility, updateAccessibility } = useTheme();
  return { accessibility, updateAccessibility };
};

export const usePerformance = () => {
  const { performance } = useTheme();
  return performance;
};

// Export types
export type { ThemeProviderProps, ThemeProviderContext };