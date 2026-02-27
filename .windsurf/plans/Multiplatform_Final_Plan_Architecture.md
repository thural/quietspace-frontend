# Multiplatform Architecture Migration Plan - Final

This plan enhances the comprehensive architecture migration strategy for QuietSpace Frontend, with top priority on optimizing React Native (RN) support for iOS and Android, achieving maximum platform-agnostic reusable code (85-90% overall) while maintaining strict class-based component architecture and enterprise patterns.

## Executive Summary

QuietSpace Frontend's architecture will be enhanced for superior RN iOS/Android support, targeting 85-90% code sharing across web, mobile, and desktop. Current limitations in UI sharing and runtime checks are addressed via build-time resolutions, class-based variants, and unified tooling. With Expo integration, iOS/Android handling becomes seamless (e.g., EAS builds, OTA updates), ensuring native performance, edge-to-edge rendering (Android 15+), and safe areas (iOS). Class-based components remain exclusive for maintainability, with 95% tree shaking effectiveness. Phased rollout minimizes disruption, starting with mobile priorities.

## Current State Analysis

### Strengths Identified
- **Enterprise Architecture**: 95%+ SOLID compliance with BlackBox patterns, A- grade architecture
- **Class-Based Components**: Exclusive use of React.PureComponent with explicit lifecycle management; compatible with RN for iOS/Android
- **Monorepo Organization**: Yarn workspaces with @quiet-space core packages, ui-library, main-app structure
- **Domain-Driven Design**: Four-tier structure (domain/data/application/presentation) with 100% domain sharing
- **Theme System**: Tree-shakable @emotion/css with enterprise-grade token management; adaptable for RN styles
- **Quality Standards**: 95% TypeScript coverage, 90% documentation coverage, comprehensive testing
- **Build Tools**: Bundle analyzer exists, Vite configuration, ESLint/Husky integration
- **Core Infrastructure**: 16/16 core packages building successfully; extendable for RN native modules
- **RN Foundations**: Existing .mobile.tsx variants provide a base for iOS/Android enhancements

### Critical Gaps Requiring Immediate Attention
- **Single Entry Point**: No platform-specific entry files limiting tree shaking potential
- **Component Sharing**: UI sharing capped at ~80% due to platform-specific class component implementations; lacks iOS/Android granularity
- **Build Fragmentation**: Vite for web, Metro standard for RN, inconsistent tree shaking; no Expo for simplified iOS/Android builds
- **Runtime Platform Checks**: Decisions at runtime instead of build-time elimination
- **Component Variants**: No systematic platform-specific class component architecture; missing .ios/.android for RN differences (e.g., permissions, UI tweaks)
- **Desktop Integration**: Electron could better share RN code without web-specific adaptations
- **Mobile Prioritization**: Insufficient focus on RN New Architecture, Expo, and iOS/Android specifics like safe areas, edge-to-edge rendering, and native debugging

### Current Architecture Score
- **Overall Architecture**: 95% (Enterprise Grade)
- **Code Sharing**: 80% (Room for improvement to 85-90%)
- **Tree Shaking**: 70% (Can be improved to 95% with RN optimizations)
- **Platform Optimization**: 65% (Needs enhancement, especially for iOS/Android at 60%)

## Implementation Phases

### Phase 1: Build-Time Platform Infrastructure with RN Focus (2-3 weeks)
Prioritize RN setup for iOS/Android, integrating Expo for easy management.

#### 1.1 Platform-Specific Entry Points
Create dedicated entry points, with mobile using RN's AppRegistry for iOS/Android compatibility:

```typescript
// src/index.web.tsx
import { createRoot } from 'react-dom/client';
import RouteSwitch from "./app/RouteSwitch";
import { createWebContainer } from "./core/di/WebContainer";

const container = createWebContainer();
createRoot(document.getElementById('root')!).render(<RouteSwitch />);

// src/index.mobile.tsx (for RN iOS/Android)
import { AppRegistry } from 'react-native';
import RouteSwitch from "./app/RouteSwitch";
import { createMobileContainer } from "./core/di/MobileContainer";

const container = createMobileContainer();
AppRegistry.registerComponent('QuietSpace', () => RouteSwitch);

// src/index.desktop.tsx
import { createRoot } from 'react-dom/client';
import RouteSwitch from "./app/RouteSwitch";
import { createDesktopContainer } from "./core/di/DesktopContainer";

const container = createDesktopContainer();
createRoot(document.getElementById('root')!).render(<RouteSwitch />);
```

#### 1.2 Enhanced Build Configuration
Update configs for RN priority: Use Metro for mobile with iOS/Android resolvers; integrate Expo for builds. Enable RN New Architecture for better multithreading and performance on iOS/Android.

```typescript
// metro.config.js (for RN iOS/Android)
module.exports = {
  transformer: {
    enableBabelRct: true, // For New Architecture
  },
  resolver: {
    platforms: ['ios', 'android', 'native'],
    resolveRequest: (context, moduleName, platform) => {
      // Resolve .ios.tsx or .android.tsx first
      if (platform === 'ios' || platform === 'android') {
        return context.resolveRequest(context, `${moduleName}.${platform}`, platform) ||
               context.resolveRequest(context, `${moduleName}.native`, platform) ||
               context.resolveRequest(context, moduleName, platform);
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  },
};

// vite.config.web.ts (unchanged from original, but add RNW alias)
export default defineConfig({
  define: {
    'process.env.PLATFORM': JSON.stringify('web'),
    'process.env.BUILD_TARGET': JSON.stringify('web'),
    'process.env.BUILD_FEATURES': JSON.stringify(getPlatformFeatures('web'))
  },
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    }
  },
  build: {
    rollupOptions: {
      external: ['react-native-web'],
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-components': ['@quiet-space/ui-library'],
        }
      },
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false
      }
    }
  }
});

// expo.config.js (new for iOS/Android)
{
  "expo": {
    "platforms": ["ios", "android"],
    "ios": { "bundleIdentifier": "com.quitespace.app" },
    "android": { "package": "com.quitespace.app" },
    "plugins": ["expo-notifications", "expo-secure-store"] // For push notifs, storage
  }
}
```

#### 1.3 Platform File Extensions and Resolution
Implement extensions with RN iOS/Android focus: Add .ios.tsx, .android.tsx for specifics (e.g., iOS SafeAreaView, Android StatusBar).

```typescript
// Component structure (enhanced for RN):
src/components/Button/
├── Button.base.tsx      # Shared abstract class
├── Button.web.tsx       # Web
├── Button.native.tsx    # Shared RN (iOS/Android base)
├── Button.ios.tsx       # iOS-specific subclass (e.g., haptic feedback)
├── Button.android.tsx   # Android-specific (e.g., ripple effect)
├── Button.desktop.tsx   # Desktop
└── index.ts             # Platform-aware export

// index.ts - Build-time resolution
export { default } from `./Button.${process.env.PLATFORM}`;

// For RN: Use Platform.OS in base for minor diffs
import { Platform } from 'react-native';

// In Button.base.tsx
protected getPlatformStyles(): string {
  return Platform.OS === 'ios' ? 'ios-styles' : 'android-styles';
}

// Build-time conditional import
const ButtonClass = PLATFORM === 'web' ?
  (await import('./Button.web')).ButtonWeb :
  (await import(`./Button.${Platform.OS}`)).default || (await import('./Button.native')).ButtonNative;
```

#### 1.4 Expo Integration for iOS/Android
Initialize Expo in monorepo: `npx create-expo-app --template bare-minimum` (integrate into main-app).
Use Expo prebuild for native code; configure EAS for cloud builds (no local Xcode/Android Studio needed).
Add Expo modules: Notifications for push, SecureStore for storage, Device for platform detection.

### Phase 2: Class-Based Component Architecture Enhancement (3-4 weeks)
Focus on RN variants for iOS/Android native feel.

#### 2.1 Platform Component Variants with Inheritance
Enhance bases with RN Platform module; add iOS/Android overrides (e.g., touch targets 44px+ for iOS, material design for Android).

```typescript
// Button.base.tsx - Abstract base (RN-compatible)
import { PureComponent } from 'react';
import { Platform } from 'react-native';

export abstract class ButtonBase extends PureComponent<IButtonProps> {
  protected abstract getPlatformStyles(): string;
  protected abstract handlePlatformInteraction(): void;
 
  render() {
    const styles = this.getPlatformStyles();
    return (
      <TouchableOpacity style={styles} {...this.props}> // Use RN Touchable for mobile
        {this.props.children}
      </TouchableOpacity>
    );
  }
}

// Button.ios.tsx - iOS subclass
export class Button extends ButtonBase {
  protected getPlatformStyles(): string {
    return { // RN StyleSheet
      padding: this.props.theme.spacing.md,
      borderRadius: this.props.theme.radius.sm,
      minHeight: 44, // iOS touch target
    };
  }
 
  protected handlePlatformInteraction(): void {
    // iOS haptics via expo-haptics
  }
}

// Button.android.tsx - Android subclass
export class Button extends ButtonBase {
  protected getPlatformStyles(): string {
    return {
      padding: this.props.theme.spacing.lg,
      elevation: 2, // Android shadow
      ripple: true, // Material ripple
    };
  }
 
  protected handlePlatformInteraction(): void {
    // Android-specific vibrations
  }
}
```

#### 2.2 Feature Flag System with Build-Time Elimination
Extend flags for iOS/Android (e.g., background tasks iOS vs. Android).

```typescript
// PlatformFeatures.ts (enhanced)
export const getPlatformFeatures = (platform: string): PlatformFeatures => ({
  mobile: {
    ...baseMobile,
    enableHaptics: Platform.OS === 'ios' ? true : false, // iOS priority
    enableEdgeToEdge: Platform.OS === 'android' && Platform.Version >= 35, // Android 15+
  },
  // ...
});

// Usage: Build-time or Platform.select for runtime minor diffs
const Component = Platform.select({
  ios: () => require('./Component.ios').default,
  android: () => require('./Component.android').default,
})();
```

#### 2.3 UI Library Class-Based Platform Variants
Update library with RN core components (View, Text); add .ios/.android.

```typescript
// ui-library/src/atoms/Button/
├── ButtonBase.tsx       // Abstract
├── Button.web.tsx
├── Button.native.tsx    // RN shared
├── Button.ios.tsx
├── Button.android.tsx
├── Button.desktop.tsx
├── Button.styles.ts
└── index.ts             // Resolvers

// index.ts
import { Platform } from 'react-native';
export const Button = Platform.OS === 'ios' ? require('./Button.ios').Button :
                     Platform.OS === 'android' ? require('./Button.android').Button :
                     require(`./Button.${process.env.PLATFORM}`).Button;
```

### Phase 3: Build Optimization & Monitoring (2-3 weeks)

#### 3.1 Bundle Analysis Integration with Tree Shaking Metrics
Enhance for RN: Analyze APK/IPA sizes; use Metro bundle analyzer.

```bash
# platform-analysis.sh (enhanced)
bun run expo export:ios --dev false  # For IPA analysis
bun run expo export:android --dev false  # For APK
npx metro-bundle-analyzer dist/mobile/bundle.js --output reports/mobile-bundle.html
```

#### 3.2 TurboRepo Integration for Parallel Builds
Add mobile sub-tasks for iOS/Android.

```json
// turbo.json (enhanced)
{
  "pipeline": {
    "build:mobile:ios": { "env": ["PLATFORM=mobile", "SUBPLATFORM=ios"] },
    "build:mobile:android": { "env": ["PLATFORM=mobile", "SUBPLATFORM=android"] },
    // ...
  }
}
```

#### 3.3 Performance Monitoring and Tree Shaking Validation
Add RN metrics: Startup time, memory usage.

```typescript
// PlatformMetrics.ts (enhanced)
static getSizeLimits(platform: string): number {
  return {
    mobile: Platform.OS === 'ios' ? 50 * 1024 * 1024 : 30 * 1024 * 1024, // IPA/APK limits
    // ...
  };
}
```

### Phase 4: Desktop Integration (2 weeks)
(Unchanged, but ensure RN code sharing via RNW.)

### Phase 5: Mobile Validation for iOS/Android (1-2 weeks)
Test on emulators/devices: Use Flipper for debugging, Detox for E2E.
Validate New Architecture: Enable fabricEnabled, turboModuleEnabled.
OTA updates via Expo: Test push notifs, background sync.
Audit libraries for RN compatibility; upgrade RN to latest (0.83+ in 2026).

## Success Metrics

### Tree Shaking Effectiveness
- **Target**: 95% dead code elimination; validate Metro treeshake for RN

### Code Sharing Targets
- **Overall**: 87-90%; with 95% in RN layers for iOS/Android

### Platform Bundle Sizes
- **Mobile iOS**: < 50MB IPA
- **Mobile Android**: < 30MB APK
- **Web**: < 400KB gzipped (maintained)
- **Desktop**: < 45MB including Electron runtime

### Build Performance
- **Mobile builds**: < 30s with Expo caching
- **Platform-specific builds**: < 20 seconds each (with TurboRepo caching)
- **All platforms**: < 90 seconds total

### Development Experience
- **RN-Specific**: Expo Doctor 100% pass; Flipper integration; 90% test coverage for iOS/Android
- **Startup Time**: < 2s on iOS/Android
- **Hot Reload**: Working across all platforms
- **Type Safety**: 100% TypeScript coverage
- **Debugging**: Platform-specific debugging tools

## Technical Implementation Details

### Build-Time Platform Detection Pattern
```typescript
// vite.config.ts - Build-time platform injection
define: {
  'process.env.PLATFORM': JSON.stringify(platform),
  'process.env.BUILD_FEATURES': JSON.stringify(getPlatformFeatures(platform))
}

// metro.config.js - Mobile platform configuration (enhanced)
resolver: {
  platforms: ['ios', 'android', 'native'],
  resolveRequest: (context, moduleName, platform) => {
    if (platform === 'ios' || platform === 'android') {
      return context.resolveRequest(context, `${moduleName}.${platform}`, platform) ||
             context.resolveRequest(context, `${moduleName}.native`, platform) ||
             context.resolveRequest(context, moduleName, platform);
    }
    return context.resolveRequest(context, moduleName, platform);
  }
}
```

### Class Component Variant Architecture
```
packages/ui-library/src/
├── atoms/
│   ├── Button/
│   │   ├── ButtonBase.tsx      // Abstract base class
│   │   ├── Button.web.tsx      // Web subclass
│   │   ├── Button.native.tsx   // RN shared base
│   │   ├── Button.ios.tsx      // iOS subclass
│   │   ├── Button.android.tsx   // Android subclass
│   │   ├── Button.desktop.tsx   // Desktop subclass
│   │   └── index.ts            // Platform-aware exports
│   └── Input/
│       ├── InputBase.tsx       // Abstract base class
│       ├── Input.web.tsx       // Web subclass
│       ├── Input.native.tsx    // RN shared base
│       ├── Input.ios.tsx       // iOS subclass
│       ├── Input.android.tsx    // Android subclass
│       └── index.ts
```

### Platform-Aware Export Pattern
```typescript
// packages/ui-library/src/atoms/Button/index.ts
import { Platform } from 'react-native';
import { ButtonWeb } from './Button.web';
import { ButtonMobile } from './Button.native';
import { ButtonIOS } from './Button.ios';
import { ButtonAndroid } from './Button.android';
import { ButtonDesktop } from './Button.desktop';

export const Button = Platform.OS === 'ios' ? ButtonIOS :
                     Platform.OS === 'android' ? ButtonAndroid :
                     process.env.PLATFORM === 'web' ? ButtonWeb :
                     process.env.PLATFORM === 'desktop' ? ButtonDesktop :
                     ButtonMobile;

export type IButtonProps = typeof ButtonWeb.propTypes;
```

### Conditional Class Import Pattern
```typescript
// Build-time resolved class imports
const ButtonClass = PLATFORM === 'web' ? 
  (await import('./Button.web')).ButtonWeb :
  (await import(`./Button.${Platform.OS}`)).default || (await import('./Button.native')).ButtonMobile;

// Usage in class components
class FormContainer extends PureComponent {
  private ButtonComponent = ButtonClass;
  
  render() {
    return <this.ButtonComponent {...this.props} />;
  }
}
```

### Enhanced Base Class for Platform Variants
```typescript
// Enhanced base class for platform variants with RN support
export abstract class PlatformComponent<P = {}> extends PureComponent<P> {
  protected abstract getPlatformStyles(): string;
  protected abstract getPlatformBehavior(): Partial<P>;
  
  render() {
    const platformProps = this.getPlatformBehavior();
    const styles = this.getPlatformStyles();
    
    // Use RN components for mobile
    if (process.env.PLATFORM === 'mobile') {
      return (
        <View style={styles} {...this.props} {...platformProps}>
          {this.props.children}
        </View>
      );
    }
    
    // Use web components for web/desktop
    return (
      <div className={styles} {...this.props} {...platformProps}>
        {this.props.children}
      </div>
    );
  }
}
```

## Risk Mitigation

### Backward Compatibility
- Maintain API compatibility through inheritance-based variants
- Gradual migration: Pilot one feature (e.g., auth) with class variants
- Feature flags for incremental rollout
- Comprehensive testing of class hierarchies
- Add RN version checks for compatibility

### Build Complexity
- Automated multiplatform tests (Jest for unit, Playwright for E2E)
- Clear documentation for class variant patterns
- Error handling in platform resolvers
- TurboRepo simplifies parallel build management
- Native experts for iOS/Android issues
- Expo simplifies certs/provisioning

### Performance Regression
- Continuous monitoring with bundle analyzer alerts
- Platform-specific benchmarks for class component performance
- Automated regression detection
- Focus on class optimization (avoid deep prop drilling, efficient state management)
- Monitor RN-specific (e.g., overdraw, JS thread)

### Class Component Maintainability
- Strict inheritance hierarchy to prevent complexity
- Abstract base classes for shared logic
- Platform-specific overrides only when necessary
- Comprehensive JSDoc documentation for class hierarchies
- Ensure RN compatibility; avoid deprecated lifecycle methods

## Implementation Timeline

### Week 1-2: Foundation
- Expo setup; mobile entries/extensions
- Platform-specific entry points and file extensions
- Enhanced build configurations with resolvers
- Basic conditional imports for class components
- TurboRepo integration for parallel builds

### Week 3-5: Component Architecture
- RN variants for iOS/Android
- Class-based variant implementation in ui-library
- Platform-specific subclasses for major components
- Feature flag injection system
- Build-time optimizations for class hierarchies

### Week 6-7: Optimization & Monitoring
- RN bundle analysis
- Bundle analyzer integration with class component metrics
- Dependency optimization and audits
- Performance monitoring and alerting
- Tree shaking effectiveness validation

### Week 8: Desktop Polish
- Electron configuration
- Desktop-specific features
- Cross-platform testing

### Week 9-10: Mobile Validation
- iOS/Android testing; New Arch enablement
- End-to-end testing across all platforms
- Performance benchmark validation
- Documentation updates for class variant patterns
- Production readiness validation

## Success Criteria

- ✅ **Superior RN iOS/Android support with Expo/EAS**
- ✅ **95% tree shaking effectiveness** across all platforms
- ✅ **Platform-specific bundle sizes** within target limits
- ✅ **Zero runtime platform decisions** in production bundles
- ✅ **85-90% code sharing** maintained with class-based architecture
- ✅ **Build performance** under 90 seconds total with TurboRepo
- ✅ **Automated monitoring** of bundle sizes and class component performance
- ✅ **Class component integrity** maintained throughout migration
- ✅ **Expo Doctor 100% pass** for iOS/Android readiness
- ✅ **RN New Architecture enabled** for performance

## Next Steps

1. **Install Expo and run Doctor** for iOS/Android readiness
2. **Implement platform-specific entry points** (immediate priority)
3. **Create class component variant architecture** for major UI components
4. **Add TurboRepo and platform resolvers** for unified builds
5. **Set up Expo EAS builds** for cloud iOS/Android deployment
6. **Migrate one component family to variants** as proof-of-concept
7. **Run baseline bundle analysis** to measure tree shaking improvement potential
8. **Validate build-time platform decisions** eliminate runtime checks
9. **Enable RN New Architecture** for performance optimization

This final plan provides a comprehensive path to achieving 85-90% code sharing and 95% tree shaking effectiveness while maintaining enterprise-grade architecture and class-based component patterns, with top priority on superior React Native iOS/Android support through Expo integration and fine-grained platform variants.
