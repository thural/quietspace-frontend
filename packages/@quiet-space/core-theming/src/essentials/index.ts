/**
 * Core Theming Essentials
 *
 * Essential theme system functionality for basic theming needs.
 * Optimized bundle with minimal footprint.
 */

// Core theme system
export {
  themeSystem,
  ThemeSystem
} from '../ThemeSystem';

// Essential theme defaults
export { THEME_DEFAULTS } from '../constants/themeDefaults';
export type { OptionalTheme } from '../constants/themeDefaults';

// Essential theme helpers
export type {
  ThemePath,
  DeepPartial
} from '../types/themeHelpers';
export {
  getThemeProperty,
  getNestedThemeProperty,
  getThemePropertySafe,
  hasValidTheme,
  mergeWithDefaults
} from '../types/themeHelpers';

// Essential theme tokens
export type {
  ThemeTokens,
  ColorTokens,
  TypographyTokens,
  SpacingTokens
} from '../tokens';

// Essential interfaces
export type {
  Spacing,
  Shadow,
  Breakpoint,
  Radius
} from '../interfaces/index';

// Essential factory functions
export {
  createTheme,
  createDefaultTheme
} from '../factory';
