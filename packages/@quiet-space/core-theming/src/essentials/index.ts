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
} from '../public/ThemeSystem';

// Essential theme defaults
export { THEME_DEFAULTS } from '../public/constants/themeDefaults';
export type { OptionalTheme } from '../public/constants/themeDefaults';

// Essential theme helpers
export type {
  ThemePath,
  DeepPartial
} from '../public/types/themeHelpers';
export {
  getThemeProperty,
  getNestedThemeProperty,
  getThemePropertySafe,
  hasValidTheme,
  mergeWithDefaults
} from '../public/types/themeHelpers';

// Essential theme tokens
export type {
  ThemeTokens,
  ColorTokens,
  TypographyTokens,
  SpacingTokens
} from '../public/tokens';

// Essential interfaces
export type {
  Spacing,
  Shadow,
  Breakpoint,
  Radius
} from '../public/interfaces/index';

// Essential factory functions
export {
  createTheme,
  createDefaultTheme
} from '../public/factory';
