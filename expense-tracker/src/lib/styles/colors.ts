import { ColorDefinition, ContextualColorDefinition, ColorTheme } from '../types/design-system';

// Core Color Definitions
export const WHITE_PRIMARY: ColorDefinition = {
  hex: '#ffffff',
  rgb: { r: 255, g: 255, b: 255 },
  hsl: { h: 0, s: 0, l: 100 },
  cssVariable: '--color-white-primary'
};

export const BLACK_SECONDARY: ColorDefinition = {
  hex: '#000000',
  rgb: { r: 0, g: 0, b: 0 },
  hsl: { h: 0, s: 0, l: 0 },
  cssVariable: '--color-black-secondary'
};

export const BLUE_NEON: ColorDefinition = {
  hex: '#00ffff',
  rgb: { r: 0, g: 255, b: 255 },
  hsl: { h: 180, s: 100, l: 50 },
  cssVariable: '--color-blue-neon'
};

export const BLUE_DARKER: ColorDefinition = {
  hex: '#003366',
  rgb: { r: 0, g: 51, b: 102 },
  hsl: { h: 210, s: 100, l: 20 },
  cssVariable: '--color-blue-darker'
};

export const BLUE_PROMINENT_LIGHT: ColorDefinition = {
  hex: '#002244',
  rgb: { r: 0, g: 34, b: 68 },
  hsl: { h: 210, s: 100, l: 13 },
  cssVariable: '--color-blue-prominent-light'
};

export const BLUE_PROMINENT_DARK: ColorDefinition = {
  hex: '#00eeee',
  rgb: { r: 0, g: 238, b: 238 },
  hsl: { h: 180, s: 100, l: 47 },
  cssVariable: '--color-blue-prominent-dark'
};

// Contextual Color System
export const CONTEXTUAL_BLUE: ContextualColorDefinition = {
  onLight: BLUE_DARKER,     // Darker blue for white backgrounds
  onDark: BLUE_NEON,        // Neon blue for black backgrounds
  prominent: {
    ...BLUE_PROMINENT_LIGHT,
    cssVariable: '--color-blue-prominent'
  }
};

// Context Detection Utilities
export const detectBackgroundContext = (element?: HTMLElement): 'light' | 'dark' => {
  if (!element || typeof window === 'undefined') {
    return 'light'; // Default fallback
  }

  const computedStyle = window.getComputedStyle(element);
  const backgroundColor = computedStyle.backgroundColor;
  
  // Parse RGB values from background color
  const rgbMatch = backgroundColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  const rgbaMatch = backgroundColor.match(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);
  
  if (rgbMatch || rgbaMatch) {
    const values = rgbMatch || rgbaMatch;
    if (values) {
      const r = parseInt(values[1]);
      const g = parseInt(values[2]);
      const b = parseInt(values[3]);
      
      // Calculate luminance (simplified)
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      
      return luminance > 0.5 ? 'light' : 'dark';
    }
  }
  
  // Check parent elements if current element has transparent background
  if (backgroundColor === 'transparent' || backgroundColor === 'rgba(0, 0, 0, 0)') {
    const parent = element.parentElement;
    if (parent) {
      return detectBackgroundContext(parent);
    }
  }
  
  return 'light'; // Default fallback
};

export const getContextualColor = (
  context: 'light' | 'dark',
  variant: 'normal' | 'prominent' = 'normal'
): ColorDefinition => {
  if (variant === 'prominent') {
    return context === 'light' ? BLUE_PROMINENT_LIGHT : BLUE_PROMINENT_DARK;
  }
  
  return context === 'light' ? CONTEXTUAL_BLUE.onLight : CONTEXTUAL_BLUE.onDark;
};

// Color Validation Utilities
export const calculateContrastRatio = (foreground: string, background: string): number => {
  const getLuminance = (hex: string): number => {
    const rgb = hexToRgb(hex);
    if (!rgb) return 0;
    
    const { r, g, b } = rgb;
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };
  
  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);
  
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  
  return (lighter + 0.05) / (darker + 0.05);
};

export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return `#${[r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('')}`;
};

export const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h: number, s: number;
  const l = (max + min) / 2;
  
  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    
    h /= 6;
  }
  
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

// CSS Custom Properties Generation
export const generateCSSVariables = (theme: ColorTheme): Record<string, string> => {
  return {
    [theme.primary.cssVariable]: theme.primary.hex,
    [theme.secondary.cssVariable]: theme.secondary.hex,
    [theme.text.onLight.cssVariable]: theme.text.onLight.hex,
    [theme.text.onDark.cssVariable]: theme.text.onDark.hex,
    [theme.text.prominent.cssVariable]: theme.text.prominent.hex,
    
    // Additional utility variables
    '--color-primary-rgb': `${theme.primary.rgb.r}, ${theme.primary.rgb.g}, ${theme.primary.rgb.b}`,
    '--color-secondary-rgb': `${theme.secondary.rgb.r}, ${theme.secondary.rgb.g}, ${theme.secondary.rgb.b}`,
    
    // Animation-friendly variables
    '--color-particle': BLUE_NEON.hex,
    '--color-particle-opacity': '0.6',
    '--color-glow': `${BLUE_NEON.hex}40`, // 25% opacity
  };
};

export const applyCSSVariables = (variables: Record<string, string>): void => {
  if (typeof document !== 'undefined') {
    Object.entries(variables).forEach(([property, value]) => {
      document.documentElement.style.setProperty(property, value);
    });
  }
};