export interface RGBValue {
  r: number;
  g: number;
  b: number;
}

export interface HSLValue {
  h: number;
  s: number;
  l: number;
}

export interface ColorDefinition {
  hex: string;
  rgb: RGBValue;
  hsl: HSLValue;
  cssVariable: string;
}

export interface ContextualColorDefinition {
  onLight: ColorDefinition;  // Darker blue for white backgrounds
  onDark: ColorDefinition;   // Neon blue for black backgrounds
  prominent: ColorDefinition; // Enhanced version for financial amounts
}

export interface AccessibilityRules {
  minContrastRatio: number;
  wcagLevel: 'AA' | 'AAA';
  colorBlindnessSupport: boolean;
  highContrastMode: boolean;
}

export interface ColorTheme {
  id: string;
  name: string;
  primary: ColorDefinition;
  secondary: ColorDefinition;
  text: ContextualColorDefinition;
  accessibility: AccessibilityRules;
}

export interface DeviceCapabilities {
  hardwareConcurrency: number;
  memoryGB: number;
  gpuTier: 'low' | 'medium' | 'high';
  supportsWebGL: boolean;
  batteryStatus?: 'charging' | 'discharging' | 'full' | 'low';
}

export interface PerformanceProfile {
  targetFPS: number;
  adaptiveEnabled: boolean;
  deviceCapabilities: DeviceCapabilities;
  batteryOptimization: boolean;
  complexityLevel: 'low' | 'medium' | 'high';
}

export interface PerformanceMetrics {
  fps: number;
  frameDrops: number;
  memoryUsage: number;
  cpuUsage: number;
  batteryImpact: 'low' | 'medium' | 'high';
  timestamp: number;
}

export interface ComplianceReport {
  passed: boolean;
  violations: Array<{
    rule: string;
    severity: 'error' | 'warning';
    description: string;
    element?: HTMLElement;
  }>;
  contrastRatio?: number;
  wcagLevel: 'AA' | 'AAA' | 'fail';
}

export interface ContrastResult {
  ratio: number;
  level: 'AA' | 'AAA' | 'fail';
  passed: boolean;
}

export type AccessibilityColorBlindness = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
export type FontSize = 'small' | 'medium' | 'large' | 'xl';
export type PerformanceMode = 'full' | 'reduced' | 'disabled';
export type ThemeMode = 'light' | 'dark' | 'auto';
export type AnimationIntensity = 'low' | 'medium' | 'high';

export interface AccessibilityPreferences {
  reducedMotion: boolean;
  highContrast: boolean;
  colorBlindnessSupport: AccessibilityColorBlindness;
  fontSize: FontSize;
}

export interface DesignSystemContext {
  theme: ColorTheme;
  accessibility: AccessibilityPreferences;
  performance: PerformanceMetrics;
  isLoading: boolean;
  error: Error | null;
}