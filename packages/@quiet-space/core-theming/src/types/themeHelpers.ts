/**
 * Theme Helper Types and Utilities
 *
 * Enhanced developer experience utilities for direct theme access.
 * Provides type-safe helpers and common patterns for theme usage.
 */

import type { ThemeTokens } from '../tokens';
import type { AnimationTokens } from './animationTokens';
import { THEME_DEFAULTS, OptionalTheme } from '../constants/themeDefaults';

// Helper type for deep optional theme access
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Helper type for theme path extraction
export type ThemePath =
  | `colors.${keyof ThemeTokens['colors']}`
  | `spacing.${keyof ThemeTokens['spacing']}`
  | `typography.${keyof ThemeTokens['typography']}`
  | `radius.${keyof ThemeTokens['radius']}`
  | `border.${keyof ThemeTokens['border']}`
  | `shadows.${keyof ThemeTokens['shadows']}`
  | `breakpoints.${keyof ThemeTokens['breakpoints']}`;

// Type-safe theme property accessor
export const getThemeProperty = <T extends keyof ThemeTokens>(
  theme: OptionalTheme,
  category: T,
  property: keyof ThemeTokens[T]
): ThemeTokens[T][keyof ThemeTokens[T]] | undefined => {
  return theme?.[category]?.[property] as ThemeTokens[T][keyof ThemeTokens[T]];
};

// Type-safe nested property accessor for deep paths
export const getNestedThemeProperty = (theme: OptionalTheme, path: string): any => {
  if (!theme) return undefined;

  const keys = path.split('.');
  let value: any = theme;

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return undefined;
    }
  }

  return value;
};

// Safe theme property getter with fallback
export const getThemePropertySafe = <T extends keyof ThemeTokens>(
  theme: OptionalTheme,
  category: T,
  property: keyof ThemeTokens[T],
  fallback: ThemeTokens[T][keyof ThemeTokens[T]]
): ThemeTokens[T][keyof ThemeTokens[T]] => {
  return theme?.[category]?.[property] ?? fallback;
};

// Theme validation helpers
export const hasValidTheme = (theme: unknown): theme is ThemeTokens => {
  return theme !== null &&
    typeof theme === 'object' &&
    'colors' in theme &&
    'typography' in theme &&
    'spacing' in theme;
};

// Theme completeness checker
export const isThemeComplete = (theme: OptionalTheme): boolean => {
  if (!theme) return false;

  const requiredCategories: (keyof ThemeTokens)[] = [
    'colors', 'typography', 'spacing', 'shadows', 'breakpoints',
    'radius', 'border', 'size', 'animation'
  ];

  return requiredCategories.every(category =>
    theme[category] && typeof theme[category] === 'object'
  );
};

// Theme property existence checker
export const hasThemeProperty = <T extends keyof ThemeTokens>(
  theme: OptionalTheme,
  category: T,
  property: keyof ThemeTokens[T]
): boolean => {
  return !!(theme?.[category]?.[property]);
};

// Theme property type checker
export const getThemePropertyType = <T extends keyof ThemeTokens>(
  theme: OptionalTheme,
  category: T,
  property: keyof ThemeTokens[T]
): string | null => {
  const value = theme?.[category]?.[property];
  return value !== undefined ? typeof value : null;
};

// Common theme access patterns
export const createThemeAccessor = (theme: OptionalTheme) => ({
  // Spacing helpers
  spacing: (key: keyof ThemeTokens['spacing']) =>
    theme?.spacing?.[key] ?? THEME_DEFAULTS.spacing[key],

  // Color helpers  
  color: (path: keyof ThemeTokens['colors']) =>
    theme?.colors?.[path] ?? THEME_DEFAULTS.colors[path],

  // Typography helpers
  typography: (path: keyof ThemeTokens['typography']) =>
    theme?.typography?.[path] ?? THEME_DEFAULTS.typography[path],

  // Radius helpers
  radius: (key: keyof ThemeTokens['radius']) =>
    theme?.radius?.[key] ?? THEME_DEFAULTS.radius[key],

  // Border helpers
  border: (key: keyof ThemeTokens['border']) =>
    theme?.border?.[key] ?? THEME_DEFAULTS.border[key],

  // Shadow helpers
  shadow: (key: keyof ThemeTokens['shadows']) =>
    theme?.shadows?.[key] ?? THEME_DEFAULTS.shadows[key],

  // Breakpoint helpers
  breakpoint: (key: keyof ThemeTokens['breakpoints']) =>
    theme?.breakpoints?.[key] ?? THEME_DEFAULTS.breakpoints[key],

  // Size helpers
  size: <T extends keyof ThemeTokens['size']>(category: T, property: keyof ThemeTokens['size'][T]) =>
    theme?.size?.[category]?.[property] ?? THEME_DEFAULTS.size[category][property],

  // Animation helpers
  animation: {
    duration: (property: keyof AnimationTokens['duration']) =>
      (theme: ThemeTokens) => theme?.animation?.duration?.[property] ?? THEME_DEFAULTS.animation.duration[property],
    easing: (property: keyof AnimationTokens['easing']) =>
      (theme: ThemeTokens) => theme?.animation?.easing?.[property] ?? THEME_DEFAULTS.animation.easing[property]
  },
});

// Theme merge helper for partial overrides
export const mergeWithDefaults = (theme?: DeepPartial<ThemeTokens>): ThemeTokens => {
  return {
    colors: { ...THEME_DEFAULTS.colors, ...theme?.colors },
    typography: { ...THEME_DEFAULTS.typography, ...theme?.typography },
    spacing: { ...THEME_DEFAULTS.spacing, ...theme?.spacing },
    shadows: { ...THEME_DEFAULTS.shadows, ...theme?.shadows },
    breakpoints: { ...THEME_DEFAULTS.breakpoints, ...theme?.breakpoints },
    radius: { ...THEME_DEFAULTS.radius, ...theme?.radius },
    border: { ...THEME_DEFAULTS.border, ...theme?.border },
    size: { ...THEME_DEFAULTS.size, ...theme?.size },
    animation: { ...THEME_DEFAULTS.animation, ...theme?.animation }
  } as ThemeTokens;
};
