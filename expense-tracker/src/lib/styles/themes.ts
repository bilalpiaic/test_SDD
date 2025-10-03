import { ColorTheme, AccessibilityRules } from '../types/design-system';
import {
  WHITE_PRIMARY,
  BLACK_SECONDARY,
  CONTEXTUAL_BLUE,
  BLUE_PROMINENT_LIGHT,
  BLUE_PROMINENT_DARK,
  calculateContrastRatio
} from './colors';

// Accessibility Rules
const DEFAULT_ACCESSIBILITY_RULES: AccessibilityRules = {
  minContrastRatio: 4.5, // WCAG AA standard
  wcagLevel: 'AA',
  colorBlindnessSupport: true,
  highContrastMode: false
};

const HIGH_CONTRAST_ACCESSIBILITY_RULES: AccessibilityRules = {
  minContrastRatio: 7, // WCAG AAA standard
  wcagLevel: 'AAA',
  colorBlindnessSupport: true,
  highContrastMode: true
};

// Primary Theme: White Primary, Black Secondary, Blue Text
export const WHITE_PRIMARY_THEME: ColorTheme = {
  id: 'white-primary-black-secondary',
  name: 'White Primary with Black Secondary',
  primary: WHITE_PRIMARY,
  secondary: BLACK_SECONDARY,
  text: {
    onLight: CONTEXTUAL_BLUE.onLight,
    onDark: CONTEXTUAL_BLUE.onDark,
    prominent: BLUE_PROMINENT_LIGHT
  },
  accessibility: DEFAULT_ACCESSIBILITY_RULES
};

// High Contrast Variant
export const HIGH_CONTRAST_THEME: ColorTheme = {
  id: 'high-contrast-white-black',
  name: 'High Contrast White and Black',
  primary: WHITE_PRIMARY,
  secondary: BLACK_SECONDARY,
  text: {
    onLight: {
      hex: '#000000',
      rgb: { r: 0, g: 0, b: 0 },
      hsl: { h: 0, s: 0, l: 0 },
      cssVariable: '--color-text-high-contrast-light'
    },
    onDark: {
      hex: '#ffffff',
      rgb: { r: 255, g: 255, b: 255 },
      hsl: { h: 0, s: 0, l: 100 },
      cssVariable: '--color-text-high-contrast-dark'
    },
    prominent: {
      hex: '#000000',
      rgb: { r: 0, g: 0, b: 0 },
      hsl: { h: 0, s: 0, l: 0 },
      cssVariable: '--color-text-prominent-high-contrast'
    }
  },
  accessibility: HIGH_CONTRAST_ACCESSIBILITY_RULES
};

// Dark Mode Variant (inverted)
export const DARK_MODE_THEME: ColorTheme = {
  id: 'dark-mode-black-primary',
  name: 'Dark Mode Black Primary',
  primary: BLACK_SECONDARY,
  secondary: WHITE_PRIMARY,
  text: {
    onLight: CONTEXTUAL_BLUE.onLight,
    onDark: CONTEXTUAL_BLUE.onDark,
    prominent: BLUE_PROMINENT_DARK
  },
  accessibility: DEFAULT_ACCESSIBILITY_RULES
};

// Available Themes Collection
export const AVAILABLE_THEMES: ColorTheme[] = [
  WHITE_PRIMARY_THEME,
  HIGH_CONTRAST_THEME,
  DARK_MODE_THEME
];

// Theme Selection Utilities
export const getThemeById = (id: string): ColorTheme | undefined => {
  return AVAILABLE_THEMES.find(theme => theme.id === id);
};

export const getDefaultTheme = (): ColorTheme => {
  return WHITE_PRIMARY_THEME;
};

export const getThemeForAccessibility = (preferences: {
  highContrast?: boolean;
  reducedMotion?: boolean;
  darkMode?: boolean;
}): ColorTheme => {
  if (preferences.highContrast) {
    return HIGH_CONTRAST_THEME;
  }
  
  if (preferences.darkMode) {
    return DARK_MODE_THEME;
  }
  
  return WHITE_PRIMARY_THEME;
};

// Theme Validation
export const validateThemeAccessibility = (theme: ColorTheme): {
  valid: boolean;
  issues: string[];
} => {
  const issues: string[] = [];
  
  // Check contrast ratios
  const lightBgContrast = calculateContrastRatio(
    theme.text.onLight.hex,
    theme.primary.hex
  );
  
  const darkBgContrast = calculateContrastRatio(
    theme.text.onDark.hex,
    theme.secondary.hex
  );
  
  if (lightBgContrast < theme.accessibility.minContrastRatio) {
    issues.push(
      `Text on light background contrast ratio (${lightBgContrast.toFixed(2)}) ` +
      `is below minimum (${theme.accessibility.minContrastRatio})`
    );
  }
  
  if (darkBgContrast < theme.accessibility.minContrastRatio) {
    issues.push(
      `Text on dark background contrast ratio (${darkBgContrast.toFixed(2)}) ` +
      `is below minimum (${theme.accessibility.minContrastRatio})`
    );
  }
  
  // Check prominent text contrast
  const prominentLightContrast = calculateContrastRatio(
    theme.text.prominent.hex,
    theme.primary.hex
  );
  
  if (prominentLightContrast < theme.accessibility.minContrastRatio) {
    issues.push(
      `Prominent text contrast ratio (${prominentLightContrast.toFixed(2)}) ` +
      `is below minimum (${theme.accessibility.minContrastRatio})`
    );
  }
  
  return {
    valid: issues.length === 0,
    issues
  };
};

// Theme Persistence
export const saveThemePreference = (themeId: string): void => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('design-system-theme', themeId);
  }
};

export const loadThemePreference = (): string | null => {
  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem('design-system-theme');
  }
  return null;
};

// System Theme Detection
export const detectSystemTheme = (): 'light' | 'dark' => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
};

// Theme Transition Utilities
export const createThemeTransition = (duration: number = 300): string => {
  return `color ${duration}ms ease-in-out, background-color ${duration}ms ease-in-out, border-color ${duration}ms ease-in-out`;
};

export const applyThemeTransition = (element: HTMLElement, duration: number = 300): void => {
  if (element) {
    element.style.transition = createThemeTransition(duration);
    
    // Remove transition after completion to avoid interfering with other animations
    setTimeout(() => {
      element.style.transition = '';
    }, duration + 50);
  }
};