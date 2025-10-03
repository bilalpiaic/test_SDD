import { PerformanceProfile, DeviceCapabilities, PerformanceMetrics } from '../types/design-system';
import { AnimationIntensity } from '../types/design-system';

// Performance monitoring
class PerformanceMonitor {
  private frameCount = 0;
  private lastTime = 0;
  private fps = 60;
  private frameDrops = 0;
  private targetFPS = 60;
  private isMonitoring = false;
  private rafId?: number;
  private listeners: ((metrics: PerformanceMetrics) => void)[] = [];
  
  start(targetFPS: number = 60): void {
    this.targetFPS = targetFPS;
    this.isMonitoring = true;
    this.lastTime = performance.now();
    this.frameCount = 0;
    this.frameDrops = 0;
    this.monitor();
  }
  
  stop(): void {
    this.isMonitoring = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }
  
  private monitor = (): void => {
    if (!this.isMonitoring) return;
    
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    
    if (deltaTime >= 1000) { // Calculate FPS every second
      this.fps = Math.round((this.frameCount * 1000) / deltaTime);
      
      if (this.fps < this.targetFPS * 0.8) {
        this.frameDrops++;
      }
      
      const metrics: PerformanceMetrics = {
        fps: this.fps,
        frameDrops: this.frameDrops,
        memoryUsage: this.getMemoryUsage(),
        cpuUsage: this.getCPUUsage(),
        batteryImpact: this.getBatteryImpact(),
        timestamp: currentTime
      };
      
      this.notifyListeners(metrics);
      
      this.frameCount = 0;
      this.lastTime = currentTime;
    }
    
    this.frameCount++;
    this.rafId = requestAnimationFrame(this.monitor);
  };
  
  private getMemoryUsage(): number {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return memory.usedJSHeapSize / (1024 * 1024); // MB
    }
    return 0;
  }
  
  private getCPUUsage(): number {
    // Simplified CPU usage estimation based on frame timing
    return Math.max(0, Math.min(100, (this.targetFPS - this.fps) * 2));
  }
  
  private getBatteryImpact(): 'low' | 'medium' | 'high' {
    if (this.frameDrops > 10) return 'high';
    if (this.frameDrops > 5) return 'medium';
    return 'low';
  }
  
  addListener(callback: (metrics: PerformanceMetrics) => void): void {
    this.listeners.push(callback);
  }
  
  removeListener(callback: (metrics: PerformanceMetrics) => void): void {
    this.listeners = this.listeners.filter(listener => listener !== callback);
  }
  
  private notifyListeners(metrics: PerformanceMetrics): void {
    this.listeners.forEach(listener => listener(metrics));
  }
  
  getCurrentFPS(): number {
    return this.fps;
  }
  
  getFrameDrops(): number {
    return this.frameDrops;
  }
}

// Device capability detection
export const detectDeviceCapabilities = (): DeviceCapabilities => {
  const capabilities: DeviceCapabilities = {
    hardwareConcurrency: navigator.hardwareConcurrency || 4,
    memoryGB: 4, // Default assumption
    gpuTier: 'medium',
    supportsWebGL: false,
    batteryStatus: undefined
  };
  
  // Memory detection
  if ('memory' in performance) {
    const memory = (performance as any).memory;
    capabilities.memoryGB = memory.jsHeapSizeLimit / (1024 * 1024 * 1024);
  }
  
  // GPU tier detection
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null;
    
    if (gl) {
      capabilities.supportsWebGL = true;
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        capabilities.gpuTier = classifyGPU(renderer);
      }
    }
  } catch (e) {
    capabilities.supportsWebGL = false;
  }
  
  // Battery status detection
  if ('getBattery' in navigator) {
    (navigator as any).getBattery().then((battery: any) => {
      if (battery.charging) {
        capabilities.batteryStatus = 'charging';
      } else if (battery.level < 0.2) {
        capabilities.batteryStatus = 'low';
      } else if (battery.level > 0.9) {
        capabilities.batteryStatus = 'full';
      } else {
        capabilities.batteryStatus = 'discharging';
      }
    });
  }
  
  return capabilities;
};

const classifyGPU = (renderer: string): 'low' | 'medium' | 'high' => {
  const lowEndGPUs = ['intel', 'integrated', 'software'];
  const highEndGPUs = ['nvidia', 'amd', 'radeon', 'geforce'];
  
  const rendererLower = renderer.toLowerCase();
  
  if (lowEndGPUs.some(gpu => rendererLower.includes(gpu))) {
    return 'low';
  }
  
  if (highEndGPUs.some(gpu => rendererLower.includes(gpu))) {
    return 'high';
  }
  
  return 'medium';
};

// Performance profile creation
export const createPerformanceProfile = (
  capabilities: DeviceCapabilities,
  targetFPS: number = 60
): PerformanceProfile => {
  let complexityLevel: 'low' | 'medium' | 'high' = 'medium';
  
  // Determine complexity based on device capabilities
  if (capabilities.hardwareConcurrency <= 2 || 
      capabilities.memoryGB < 2 || 
      capabilities.gpuTier === 'low') {
    complexityLevel = 'low';
  } else if (capabilities.hardwareConcurrency >= 8 && 
             capabilities.memoryGB >= 8 && 
             capabilities.gpuTier === 'high') {
    complexityLevel = 'high';
  }
  
  // Adjust for battery status
  const batteryOptimization = capabilities.batteryStatus === 'low' || 
                               capabilities.batteryStatus === 'discharging';
  
  if (batteryOptimization && complexityLevel === 'high') {
    complexityLevel = 'medium';
  }
  
  return {
    targetFPS,
    adaptiveEnabled: true,
    deviceCapabilities: capabilities,
    batteryOptimization,
    complexityLevel
  };
};

// Adaptive performance manager
export class AdaptivePerformanceManager {
  private monitor: PerformanceMonitor;
  private profile: PerformanceProfile;
  private currentIntensity: AnimationIntensity = 'medium';
  private adaptationThreshold = 5; // Number of frame drops before adaptation
  private callbacks: ((intensity: AnimationIntensity) => void)[] = [];
  
  constructor(profile: PerformanceProfile) {
    this.monitor = new PerformanceMonitor();
    this.profile = profile;
    this.monitor.addListener(this.handlePerformanceChange);
  }
  
  start(): void {
    this.monitor.start(this.profile.targetFPS);
  }
  
  stop(): void {
    this.monitor.stop();
  }
  
  private handlePerformanceChange = (metrics: PerformanceMetrics): void => {
    if (!this.profile.adaptiveEnabled) return;
    
    const frameDrops = metrics.frameDrops;
    const fps = metrics.fps;
    const targetFPS = this.profile.targetFPS;
    
    let newIntensity = this.currentIntensity;
    
    // Reduce intensity if performance is poor
    if (frameDrops > this.adaptationThreshold || fps < targetFPS * 0.7) {
      if (this.currentIntensity === 'high') {
        newIntensity = 'medium';
      } else if (this.currentIntensity === 'medium') {
        newIntensity = 'low';
      }
    }
    // Increase intensity if performance is good
    else if (frameDrops === 0 && fps >= targetFPS * 0.95) {
      if (this.currentIntensity === 'low' && this.profile.complexityLevel !== 'low') {
        newIntensity = 'medium';
      } else if (this.currentIntensity === 'medium' && this.profile.complexityLevel === 'high') {
        newIntensity = 'high';
      }
    }
    
    if (newIntensity !== this.currentIntensity) {
      this.currentIntensity = newIntensity;
      this.notifyCallbacks(newIntensity);
    }
  };
  
  getCurrentIntensity(): AnimationIntensity {
    return this.currentIntensity;
  }
  
  setIntensity(intensity: AnimationIntensity): void {
    this.currentIntensity = intensity;
    this.notifyCallbacks(intensity);
  }
  
  addCallback(callback: (intensity: AnimationIntensity) => void): void {
    this.callbacks.push(callback);
  }
  
  removeCallback(callback: (intensity: AnimationIntensity) => void): void {
    this.callbacks = this.callbacks.filter(cb => cb !== callback);
  }
  
  private notifyCallbacks(intensity: AnimationIntensity): void {
    this.callbacks.forEach(callback => callback(intensity));
  }
  
  getPerformanceMetrics(): PerformanceMetrics {
    return {
      fps: this.monitor.getCurrentFPS(),
      frameDrops: this.monitor.getFrameDrops(),
      memoryUsage: 0, // Will be populated by monitor
      cpuUsage: 0, // Will be populated by monitor
      batteryImpact: 'low', // Will be populated by monitor
      timestamp: performance.now()
    };
  }
  
  updateProfile(profile: PerformanceProfile): void {
    this.profile = profile;
  }
}

// Global performance adapter instance
let globalAdapter: AdaptivePerformanceManager | null = null;

export const getPerformanceAdapter = (): AdaptivePerformanceManager => {
  if (!globalAdapter) {
    const capabilities = detectDeviceCapabilities();
    const profile = createPerformanceProfile(capabilities);
    globalAdapter = new AdaptivePerformanceManager(profile);
  }
  return globalAdapter;
};

// Utility functions
export const shouldReduceMotion = (): boolean => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
};

export const isPageVisible = (): boolean => {
  if (typeof document !== 'undefined') {
    return document.visibilityState === 'visible';
  }
  return true;
};

export const optimizeAnimationConfig = (
  baseConfig: any,
  intensity: AnimationIntensity,
  reducedMotion: boolean = false
): any => {
  if (reducedMotion) {
    return {
      ...baseConfig,
      duration: 0,
      iterations: 1
    };
  }
  
  switch (intensity) {
    case 'low':
      return {
        ...baseConfig,
        duration: baseConfig.duration * 0.7,
        particleCount: Math.floor((baseConfig.particleCount || 50) * 0.5)
      };
    
    case 'high':
      return {
        ...baseConfig,
        duration: baseConfig.duration * 1.3,
        particleCount: Math.floor((baseConfig.particleCount || 50) * 1.5)
      };
    
    default:
      return baseConfig;
  }
};