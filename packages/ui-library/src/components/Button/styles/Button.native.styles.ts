/**
 * Button Native Styles
 *
 * Decoupled styling using StyleSheet.create() from react-native-unistyles.
 * Follows styling boundary rule: only StyleSheet.create() in .native.tsx files.
 * Uses library-agnostic token system with numeric values for optimal native performance.
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Native button styles using StyleSheet.create()
 * 
 * Note: Uses numeric values from our token system for spacing and sizes.
 * No pseudo-classes - these are handled by TouchableOpacity activeOpacity.
 * Token values are injected as numeric equivalents for RN performance.
 */
export const nativeStyles = StyleSheet.create((theme) => ({
  // Base button styles
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RadiusTokens.smNumeric,           // ← numeric from token system
    flexDirection: 'row',
    minHeight: 36,
  },

  // Variant styles using ColorTokens
  primary: {
    backgroundColor: ColorTokens.primary,
  },

  secondary: {
    backgroundColor: ColorTokens.secondary,
  },

  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: ColorTokens.primary,
  },

  ghost: {
    backgroundColor: 'transparent',
  },

  // Size styles using numeric token values
  sm: {
    paddingHorizontal: SpacingTokens.smNumeric,   // ← numeric from token system
    paddingVertical: SpacingTokens.xsNumeric,
    minHeight: 28,
  },

  md: {
    paddingHorizontal: SpacingTokens.mdNumeric,
    paddingVertical: SpacingTokens.smNumeric,
    minHeight: 36,
  },

  lg: {
    paddingHorizontal: SpacingTokens.lgNumeric,
    paddingVertical: SpacingTokens.mdNumeric,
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
    fontSize: TypographyTokens.fontSizeMdNumeric,  // ← numeric from token system
    fontWeight: TypographyTokens.fontWeightMedium,
    textAlign: 'center',
  },

  primaryText: {
    color: '#ffffff',
  },

  secondaryText: {
    color: '#ffffff',
  },

  outlineText: {
    color: ColorTokens.primary,
  },

  ghostText: {
    color: ColorTokens.textSecondary,
  },
}));

/**
 * Dynamic styles for runtime customization
 * Still uses StyleSheet.create() - no other styling methods
 */
export const dynamicNativeStyles = StyleSheet.create((theme) => ({
  customBackgroundColor: (color: string) => ({ backgroundColor: color }),
  customTextColor: (color: string) => ({ color: color }),
  customPadding: (padding: number) => ({
    paddingHorizontal: padding,
    paddingVertical: Math.floor(padding / 2)
  }),
  customBorderRadius: (radius: number) => ({ borderRadius: radius }),
  withOpacity: (opacity: number) => ({ opacity: opacity }),
}));
