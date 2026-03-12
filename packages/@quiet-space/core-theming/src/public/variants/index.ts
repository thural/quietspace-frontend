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
} from '../public/variants';

// Theme composer
export {
  ThemeComposer,
  themeComposer
} from '../public/composer';

// Theme configuration types
export type {
  ThemeConfig,
  ComposedTheme
} from '../public/composer';

// Factory functions for variants
export {
  createThemeWithVariant,
  createCustomTheme
} from '../public/factory';

// Enhancer functions
export {
  enhanceTheme
} from '../public/enhancers/themeEnhancers';

// Advanced theme tokens
export type {
  ShadowTokens,
  BreakpointTokens,
  RadiusTokens,
  AnimationTokens
} from '../public/tokens';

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
} from '../public/interfaces/index';

// Advanced theme helpers
export {
  isThemeComplete,
  hasThemeProperty,
  getThemePropertyType,
  createThemeAccessor
} from '../public/types/themeHelpers';
