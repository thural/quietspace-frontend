/**
 * Button Native Styles
 *
 * Decoupled styling using StyleSheet.create() from react-native-unistyles.
 * Follows the styling boundary rule: only StyleSheet.create() in .native.tsx files.
 * Uses numeric values for optimal native performance.
 */

import { StyleSheet } from 'react-native-unistyles';

/**
 * Native button styles using StyleSheet.create()
 * 
 * Note: Uses numeric values for spacing and sizes for optimal RN performance.
 * No pseudo-classes - these are handled by TouchableOpacity activeOpacity.
 * Theme integration happens through Unistyles theme context.
 */
export const nativeStyles = StyleSheet.create((theme) => ({
  // Base button styles
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    flexDirection: 'row',
    minHeight: 36,
  },

  // Variant styles
  primary: {
    backgroundColor: '#007bff',
  },

  secondary: {
    backgroundColor: '#6c757d',
  },

  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007bff',
  },

  ghost: {
    backgroundColor: 'transparent',
  },

  // Size styles (using numeric values for RN performance)
  sm: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    minHeight: 28,
  },

  md: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 36,
  },

  lg: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    minHeight: 44,
  },

  // State styles
  disabled: {
    opacity: 0.5,
  },

  pressed: {
    opacity: 0.8,
  },

  // Text styles
  text: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },

  primaryText: {
    color: '#ffffff',
  },

  secondaryText: {
    color: '#ffffff',
  },

  outlineText: {
    color: '#007bff',
  },

  ghostText: {
    color: '#6c757d',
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
