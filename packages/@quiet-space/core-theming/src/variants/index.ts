/**
 * Theme Variants Bundle
 *
 * Theme variant management and composition functionality.
 * Optimized for advanced theming scenarios.
 */

// Variant management
export {
  getTheme,
  getThemeVariants,
  defaultTheme
} from '../variants';

// Theme composer
export {
  ThemeComposer,
  themeComposer
} from '../composer';

// Theme configuration types
export type {
  ThemeConfig,
  ComposedTheme
} from '../composer';

// Factory functions for variants
export {
  createThemeWithVariant,
  createCustomTheme
} from '../factory';

// Enhancer functions
export {
  enhanceTheme
} from '../enhancers/themeEnhancers';

// Advanced theme tokens
export type {
  ShadowTokens,
  BreakpointTokens,
  RadiusTokens,
  AnimationTokens
} from '../tokens';

// Advanced theme interfaces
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
} from '../interfaces/index';

// Advanced theme helpers
export {
  isThemeComplete,
  hasThemeProperty,
  getThemePropertyType,
  createThemeAccessor
} from '../types/themeHelpers';
