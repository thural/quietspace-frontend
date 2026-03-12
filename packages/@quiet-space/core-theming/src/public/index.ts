/**
 * Theme System Public API
 *
 * Clean public interface for theme system following Black Box pattern.
 * Only interfaces, factory functions, and essential utilities are exported.
 * Implementation details and internal modules are properly hidden.
 */

// Public API - Clean interface for consumers
export {
  ThemeSystem as themeSystem
} from './ThemeSystem';

// Core interfaces - Dedicated interface exports
export type { IThemeSystem } from './IThemeSystem';
export type { IThemeRegistry } from './registry/IThemeRegistry';
export type { IThemeValidator } from './validation/IThemeValidator';
export type { IThemeFactory } from '../public/di/IThemeFactory';

// Service interfaces - Dedicated service interface exports
export type { IThemeCreationService } from './services/IThemeCreationService';
export type { IPluginManagementService } from './services/IPluginManagementService';
export type { IThemeValidationService } from './services/IThemeValidationService';
export type { IPerformanceMonitoringService } from './services/IPerformanceMonitoringService';
export type { IErrorRecoveryService } from './services/IErrorRecoveryService';
export type { ICachingService } from './services/ICachingService';
export type { IHealthCheckService } from './services/IHealthCheckService';

// Enhancement interfaces - Dedicated enhancement interface exports
export type { IEnhancementComputer, EnhancementContext, IEnhancementComputerRegistry } from './enhancement/IEnhancementInterfaces';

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

// Component style utilities - Clean API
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
  ThemeValidator as SRPThemeValidator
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

// Module information
export const THEME_MODULE_VERSION = '1.0.0';
export const THEME_MODULE_INFO = {
  name: 'Enterprise Theme Module',
  version: THEME_MODULE_VERSION,
  description: 'Centralized theme management with enterprise patterns',
  note: 'React providers and components moved to main-app and ui-library',
  migrationGuide: 'Use packages/main-app/src/core/providers/theme/ for providers and packages/ui-library for components'
};
