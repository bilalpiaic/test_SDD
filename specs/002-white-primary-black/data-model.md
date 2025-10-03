# Data Model: Design System Entities

## Color System Entities

### ColorTheme
```typescript
interface ColorTheme {
  id: string;
  name: string;
  primary: ColorDefinition;
  secondary: ColorDefinition;
  text: ContextualColorDefinition;
  accessibility: AccessibilityRules;
}
```

**Fields**:
- `id`: Unique identifier for theme
- `name`: Human-readable theme name
- `primary`: White background color definitions
- `secondary`: Black element color definitions  
- `text`: Context-aware blue text colors
- `accessibility`: WCAG compliance rules

**Validation Rules**:
- ID must be unique across themes
- Colors must meet WCAG AA contrast ratios
- Context-aware text colors required for each background

### ColorDefinition
```typescript
interface ColorDefinition {
  hex: string;
  rgb: RGBValue;
  hsl: HSLValue;
  cssVariable: string;
}
```

**Fields**:
- `hex`: Hexadecimal color value
- `rgb`: RGB color components
- `hsl`: HSL color components
- `cssVariable`: CSS custom property name

### ContextualColorDefinition
```typescript
interface ContextualColorDefinition {
  onLight: ColorDefinition;  // Darker blue for white backgrounds
  onDark: ColorDefinition;   // Neon blue for black backgrounds
  prominent: ColorDefinition; // Enhanced version for financial amounts
}
```

**State Transitions**:
- Theme switching: Update CSS custom properties
- Context switching: Automatic based on background detection

## Animation System Entities

### AnimationConfig
```typescript
interface AnimationConfig {
  id: string;
  type: 'background' | 'data' | 'interaction';
  library: 'framer-motion' | 'anime-js';
  performance: PerformanceProfile;
  accessibility: AccessibilitySettings;
}
```

**Fields**:
- `id`: Unique configuration identifier
- `type`: Animation category
- `library`: Animation library to use
- `performance`: Performance optimization settings
- `accessibility`: Reduced motion and sensitivity settings

### PerformanceProfile
```typescript
interface PerformanceProfile {
  targetFPS: number;
  adaptiveEnabled: boolean;
  deviceCapabilities: DeviceCapabilities;
  batteryOptimization: boolean;
  complexityLevel: 'low' | 'medium' | 'high';
}
```

**Lifecycle**:
1. Detect device capabilities on initialization
2. Monitor performance metrics during animations
3. Adjust complexity based on performance feedback
4. Respect battery status changes

### BackgroundAnimationState
```typescript
interface BackgroundAnimationState {
  particles: ParticleDefinition[];
  active: boolean;
  performanceMode: 'full' | 'reduced' | 'disabled';
  viewportVisible: boolean;
}
```

**State Transitions**:
- Active ↔ Inactive: Based on viewport visibility
- Performance mode changes: Based on device performance
- Particle lifecycle: Creation, movement, destruction

### DataAnimationState
```typescript
interface DataAnimationState {
  counters: CounterAnimation[];
  charts: ChartAnimation[];
  queue: AnimationTask[];
  isAnimating: boolean;
}
```

## Component State Entities

### DesignSystemContext
```typescript
interface DesignSystemContext {
  theme: ColorTheme;
  animations: AnimationConfig[];
  accessibility: AccessibilityPreferences;
  performance: PerformanceMetrics;
}
```

**Relationships**:
- One active ColorTheme
- Multiple AnimationConfigs by type
- Single AccessibilityPreferences instance
- Real-time PerformanceMetrics

### AccessibilityPreferences
```typescript
interface AccessibilityPreferences {
  reducedMotion: boolean;
  highContrast: boolean;
  colorBlindnessSupport: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
  fontSize: 'small' | 'medium' | 'large' | 'xl';
}
```

**Persistence**:
- Stored in localStorage
- Synced with system preferences where available
- Graceful fallbacks for unsupported features

## Validation Rules

### Color Validation
- All colors must pass WCAG AA contrast requirements (4.5:1 for normal text, 3:1 for large text)
- Neon blue (#00FFFF) only on black backgrounds
- Darker blue (#003366) only on white backgrounds
- Prominent colors must enhance visibility without sacrificing accessibility

### Animation Validation
- Frame rate must not drop below 30 FPS on supported devices
- Animation duration must respect reduced motion preferences
- Background animations must not interfere with text readability
- Data animations must complete within reasonable time bounds (< 2 seconds)

### Performance Validation
- Animation complexity must adapt to device capabilities
- Memory usage must remain within acceptable bounds
- Battery-intensive animations must be optional or adaptive

## Entity Relationships

```
ColorTheme (1) ←→ (1) DesignSystemContext
AnimationConfig (n) ←→ (1) DesignSystemContext  
AccessibilityPreferences (1) ←→ (1) DesignSystemContext
PerformanceProfile (1) ←→ (1) AnimationConfig
BackgroundAnimationState (1) ←→ (1) AnimationConfig [type=background]
DataAnimationState (1) ←→ (1) AnimationConfig [type=data]
```

## State Management Strategy

- **Global State**: Theme, accessibility preferences, performance metrics
- **Local State**: Individual animation states, component-specific configurations
- **Derived State**: Context-aware colors, adaptive performance settings
- **Persistence**: User preferences in localStorage, temporary state in memory