/**
 * Button Native Styles
 *
 * Decoupled styling using StyleSheet.create() from react-native-unistyles.
 * Follows styling boundary rule: only StyleSheet.create() in .native.tsx files.
 * Uses library-agnostic token system with numeric values for optimal native performance.
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Native button styles using StyleSheet.create()
 * 
 * Note: Uses numeric values from our token system for spacing and sizes.
 * No pseudo-classes - these are handled by TouchableOpacity activeOpacity.
 * Token values are injected as numeric equivalents for RN performance.
 */
export const nativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  // Base button styles
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.smNumeric,           // ← numeric from token system
    flexDirection: 'row',
    minHeight: 36,
  },

  // Variant styles using ColorTokens
  primary: {
    backgroundColor: theme.colors.primary,
  },

  secondary: {
    backgroundColor: theme.colors.secondary,
  },

  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },

  ghost: {
    backgroundColor: 'transparent',
  },

  // Size styles using numeric token values
  sm: {
    paddingHorizontal: theme.spacing.smNumeric,   // ← numeric from token system
    paddingVertical: theme.spacing.xsNumeric,
    minHeight: 28,
  },

  md: {
    paddingHorizontal: theme.spacing.mdNumeric,
    paddingVertical: theme.spacing.smNumeric,
    minHeight: 36,
  },

  lg: {
    paddingHorizontal: theme.spacing.lgNumeric,
    paddingVertical: theme.spacing.mdNumeric,
    minHeight: 44,
  },

  // State styles
  disabled: {
    opacity: 0.5,
  },

  pressed: {
    opacity: 0.8,
  },

  // Text styles using TypographyTokens
  text: {
    fontSize: theme.typography.fontSizeMdNumeric,  // ← numeric from token system
    fontWeight: theme.typography.fontWeightMedium,
    textAlign: 'center',
  },

  primaryText: {
    color: '#ffffff',
  },

  secondaryText: {
    color: '#ffffff',
  },

  outlineText: {
    color: theme.colors.primary,
  },

  ghostText: {
    color: theme.colors.textSecondary,
  },
}));

/**
 * Dynamic styles for runtime customization
 * Still uses StyleSheet.create() - no other styling methods
 */
export const dynamicNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  customBackgroundColor: (color: string) => ({ backgroundColor: color }),
  customTextColor: (color: string) => ({ color: color }),
  customPadding: (padding: number) => ({
    paddingHorizontal: padding,
    paddingVertical: Math.floor(padding / 2)
  }),
  customBorderRadius: (radius: number) => ({ borderRadius: radius }),
  withOpacity: (opacity: number) => ({ opacity: opacity }),
}));
