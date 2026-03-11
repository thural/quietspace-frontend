/**
 * Theme System Black Box Index
 *
 * Provides clean public API for the theme system following Black Box pattern.
 * Only interfaces, factory functions, and essential utilities are exported.
 * Implementation details and internal modules are properly hidden.
 */

// Public API - Clean interface for consumers
export {
  themeSystem,
  ThemeSystem
} from './ThemeSystem';

// Provider components - REMOVED (moved to main-app)
// ThemeProvider and EnhancedThemeProvider are now in packages/main-app/src/core/providers/theme/

// Essential utilities - Clean API (removed utility functions for direct access)
// The following utility functions have been removed in favor of direct theme access:
// getColor, getSpacing, getTypography, getRadius, getBorderWidth
// Use THEME_DEFAULTS and direct theme property access instead

// Hooks for React integration
// export {
//     useEnhancedTheme,
// } from './public';

// Type exports for public API - REMOVED (moved to main-app)
// ThemeProviderProps, ThemeContextValue are now in packages/main-app/src/core/providers/theme/

// Component style utilities - MOVED to main-app
// Component style utilities are now in packages/main-app/src/core/utils/componentStyles.ts
// getColor, getSpacing, getTypography, getRadius, getBorderWidth
// Use THEME_DEFAULTS and direct theme property access instead

// Legacy theme utilities - Backward compatibility wrapper functions
export {
  getSpacingValue,
  getColorValue,
  getTypographyValue,
  getRadiusValue,
  getShadowValue,
  getTransitionValue,
  getBorderWidthValue,
  getZIndexValue,
  validateTheme,
  getThemeMetadata,
  createThemeHelper
} from './utils/ThemeUtilities';

// SoC-compliant computation utilities
export {
  SpacingComputer,
  TypographyComputer,
  ColorComputer,
  ShadowComputer,
  AnimationComputer
} from './computation/ThemeComputers';

// SoC-compliant validation utilities
export {
  ColorValidator,
  SpacingValidator,
  TypographyValidator,
  TokenValidator,
  type ValidationResult
} from './validation/ThemeValidators';

// SoC-compliant validation utilities (new SRP-focused)
export {
  ThemeValidator as SRPThemeValidator,
  type IThemeValidator
} from './validation/ThemeValidator';

// SoC-compliant error factory
export {
  ThemeError,
  ValidationError,
  ThemeCreationError,
  ThemeCompositionError,
  TokenError,
  ThemeErrorFactory,
  ThemeErrorCode
} from './errors/ThemeErrorFactory';

// SRP-compliant focused modules
export {
  ThemeRegistry,
  IThemeRegistry,
  themeRegistry
} from './registry/ThemeRegistry';

export {
  ThemeMerger,
  IThemeMerger,
  themeMerger
} from './merger/ThemeMerger';

export {
  ThemeAccessibilityComputer,
  IThemeAccessibilityComputer,
  themeAccessibilityComputer,
  type AccessibilityReport
} from './accessibility/ThemeAccessibilityComputer';

// DIP-compliant dependency injection modules
export {
  ThemeComposer,
  IThemeComposer,
  themeComposer
} from './composition/ThemeComposer';

export {
  IColorUtilsFactory,
  ColorUtilsFactory,
  InjectableColorUtils,
  colorUtilsFactory
} from './shared/services/ColorUtilsFactory';

export {
  ITokenProvider,
  DefaultTokenProvider,
  ConfigurableTokenProvider,
  ITokenProviderFactory,
  TokenProviderFactory,
  tokenProviderFactory
} from './providers/TokenProvider';

// SoC Improvement Services
export {
  IInternalTokenProvider,
  IInternalEnhancementProvider,
  IInternalErrorProvider
} from './internal/interfaces/IInternalTokenProvider';

export {
  InternalTokenProvider,
  InternalEnhancementProvider,
  InternalErrorProvider,
  InternalProviderFactory
} from './internal/providers/InternalTokenProvider';

export {
  withPerformance,
  withErrorHandling,
  withCaching,
  PerformanceOptions,
  ErrorHandlingOptions,
  CachingOptions,
  ServiceDecorators,
  DecoratorUtils
} from './shared/decorators/ServiceDecorators';

// DRY Enhancement Services
export {
  IErrorHandler,
  ErrorHandler,
  errorHandler
} from './shared/services/ErrorHandler';

export {
  IValidationService,
  ValidationService,
  createValidationService
} from './shared/services/ValidationService';

export {
  withPerformanceMonitoring,
  MonitorPerformance,
  PerformanceUtils,
  wrapWithPerformance
} from './shared/services/PerformanceDecorator';

export {
  ITokenAccessor,
  TokenAccessor,
  tokenAccessor,
  createTokenAccessor
} from './shared/services/TokenAccessor';

export {
  ISingletonFactory,
  SingletonFactory,
  Singleton,
  singletonMethod,
  memoize,
  lazy,
  singletonFactory,
  SingletonUtils
} from './shared/patterns/SingletonFactory';

// Focused Services (SOLID Enhancement)
export {
  IThemeCreationService,
  IThemeRegistrationService,
  IPluginManagementService,
  IThemeValidationService,
  IPerformanceMonitoringService,
  IErrorRecoveryService,
  ICachingService,
  IHealthCheckService,
  PerformanceMetrics,
  OperationMetrics,
  ErrorMetrics,
  ErrorContext,
  RecoveryResult,
  RecoveryStrategy,
  CacheMetrics,
  HealthCheckResult,
  HealthCheck
} from './services/ThemeServiceInterfaces';

export {
  ThemeCreationService
} from './services/ThemeCreationService';

export {
  PerformanceMonitoringService
} from './services/PerformanceMonitoringService';

export {
  ErrorRecoveryService
} from './services/ErrorRecoveryService';

export {
  EnhancedValidationService,
  ValidationConfiguration
} from './services/EnhancedValidationService';

export {
  RefactoredThemeSystem
} from './RefactoredThemeSystem';

// Direct theme access exports
export { THEME_DEFAULTS } from './constants/themeDefaults';
export type { OptionalTheme } from './constants/themeDefaults';
export type {
  ThemePath,
  DeepPartial
} from './types/themeHelpers';
export {
  getThemeProperty,
  getNestedThemeProperty,
  getThemePropertySafe,
  hasValidTheme,
  isThemeComplete,
  hasThemeProperty,
  getThemePropertyType,
  createThemeAccessor,
  mergeWithDefaults
} from './types/themeHelpers';

// Component style utilities - MOVED to main-app
// Component style utilities are now in packages/main-app/src/core/utils/componentStyles.ts

// Layout utilities - Clean API  
export type {
  Spacing,
  Shadow,
  Breakpoint,
  Radius
} from './interfaces/index';

// Core theme tokens - Clean API
export type {
  ThemeTokens,
  ColorTokens,
  TypographyTokens,
  SpacingTokens,
  ShadowTokens,
  BreakpointTokens,
  RadiusTokens,
  AnimationTokens
} from './tokens';

// Theme system interfaces - Clean API
export type {
  ColorPalette,
  SemanticColors,
  BackgroundColors,
  TextColors,
  BorderColors,
  ColorSystem,
  ColorUtilities,
  FontSize,
  FontWeight,
  LineHeight,
  FontFamily,
  TypographySystem,
  TypographyUtilities,
  LayoutSystem,
  LayoutUtilities
} from './interfaces/index';

// Factory functions - Clean service creation
export {
  createTheme,
  createThemeWithVariant,
  createDefaultTheme,
  createCustomTheme
} from './factory';

// Variant functions - Clean API
export {
  getTheme,
  getThemeVariants,
  defaultTheme
} from './variants';

// Enhancer functions - Clean API
export {
  enhanceTheme
} from './enhancers/themeEnhancers';

// Configuration types - Clean API
export type {
  ThemeConfig,
  ComposedTheme
} from './composer';

// Legacy exports for backward compatibility - REMOVED (moved to ui-library)
// Note: UI components moved to ui-library/src/utils/styledUtils.ts

// Module information
export const THEME_MODULE_VERSION = '1.0.0';
export const THEME_MODULE_INFO = {
  name: 'Enterprise Theme Module',
  version: THEME_MODULE_VERSION,
  description: 'Centralized theme management with enterprise patterns',
  note: 'React providers and components moved to main-app and ui-library',
  migrationGuide: 'Use packages/main-app/src/core/providers/theme/ for providers and packages/ui-library for components'
};
