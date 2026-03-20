/**
 * Loader Native Styles
 *
 * React Native + Unistyles styles for Loader component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Loader Native Styles
 *
 * Comprehensive styling system for loader components
 * using React Native + Unistyles for native performance.
 */
export const loaderNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base loader container styles
   */
  loaderContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
  },

  /**
   * Loader centered styles
   */
  loaderCentered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Loader fullscreen styles
   */
  loaderFullscreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },

  /**
   * Loader inline styles
   */
  loaderInline: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
  },

  /**
   * Loader background styles
   */
  loaderWithBackground: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  /**
   * Loader size styles - extra small
   */
  loaderXs: {
    width: 16,
    height: 16,
  },

  /**
   * Loader size styles - small
   */
  loaderSm: {
    width: 20,
    height: 20,
  },

  /**
   * Loader size styles - medium
   */
  loaderMd: {
    width: 24,
    height: 24,
  },

  /**
   * Loader size styles - large
   */
  loaderLg: {
    width: 32,
    height: 32,
  },

  /**
   * Loader size styles - extra large
   */
  loaderXl: {
    width: 48,
    height: 48,
  },

  /**
   * Loader size styles - 2xl
   */
  loader2xl: {
    width: 64,
    height: 64,
  },

  /**
   * Spinner container styles
   */
  spinnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Spinner styles
   */
  spinner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
  },

  /**
   * Dots container styles
   */
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },

  /**
   * Dot styles
   */
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },

  /**
   * Dot animation styles
   */
  dot1: {
    // Animation would be handled by Animated API
  },

  dot2: {
    // Animation would be handled by Animated API
  },

  dot3: {
    // Animation would be handled by Animated API
  },

  /**
   * Bars container styles
   */
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs / 2,
  },

  /**
   * Bar styles
   */
  bar: {
    width: 3,
    height: 20,
    backgroundColor: theme.colors.primary,
    borderRadius: 1.5,
  },

  /**
   * Bar animation styles
   */
  bar1: {
    // Animation would be handled by Animated API
  },

  bar2: {
    // Animation would be handled by Animated API
  },

  bar3: {
    // Animation would be handled by Animated API
  },

  bar4: {
    // Animation would be handled by Animated API
  },

  bar5: {
    // Animation would be handled by Animated API
  },

  /**
   * Pulse styles
   */
  pulse: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
  },

  /**
   * Wave container styles
   */
  waveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs / 2,
  },

  /**
   * Wave styles
   */
  wave: {
    width: 4,
    height: 20,
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },

  /**
   * Wave animation styles
   */
  wave1: {
    // Animation would be handled by Animated API
  },

  wave2: {
    // Animation would be handled by Animated API
  },

  wave3: {
    // Animation would be handled by Animated API
  },

  wave4: {
    // Animation would be handled by Animated API
  },

  wave5: {
    // Animation would be handled by Animated API
  },

  /**
   * Progress container styles
   */
  progressContainer: {
    width: 200,
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },

  /**
   * Progress bar styles
   */
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },

  /**
   * Loader text styles
   */
  loaderText: {
    marginTop: theme.spacing.sm,
    fontSize: theme.typography.fontSizeSm,
    fontWeight: '500',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  /**
   * Loader text styles - inline
   */
  loaderTextInline: {
    marginTop: 0,
    marginLeft: theme.spacing.sm,
  },

  /**
   * Color variants - primary
   */
  loaderPrimary: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
  },

  /**
   * Color variants - secondary
   */
  loaderSecondary: {
    borderColor: theme.colors.secondary,
    backgroundColor: theme.colors.secondary,
  },

  /**
   * Color variants - success
   */
  loaderSuccess: {
    borderColor: theme.colors.success,
    backgroundColor: theme.colors.success,
  },

  /**
   * Color variants - warning
   */
  loaderWarning: {
    borderColor: theme.colors.warning,
    backgroundColor: theme.colors.warning,
  },

  /**
   * Color variants - error
   */
  loaderError: {
    borderColor: theme.colors.danger,
    backgroundColor: theme.colors.danger,
  },

  /**
   * Speed variants - slow
   */
  loaderSlow: {
    // Animation duration would be handled by Animated API
  },

  /**
   * Speed variants - normal
   */
  loaderNormal: {
    // Animation duration would be handled by Animated API
  },

  /**
   * Speed variants - fast
   */
  loaderFast: {
    // Animation duration would be handled by Animated API
  },

  /**
   * Interactive loader styles
   */
  loaderInteractive: {
    cursor: 'pointer',
  },

  /**
   * Hover state styles
   */
  loaderHovered: {
    opacity: 0.8,
  },

  /**
   * Focused state styles
   */
  loaderFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
});

/**
 * Dynamic style generators for responsive loader styling
 */

/**
 * Get loader size styles
 */
export const getLoaderSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        width: 16,
        height: 16,
      };
    case 'sm':
      return {
        width: 20,
        height: 20,
      };
    case 'md':
      return {
        width: 24,
        height: 24,
      };
    case 'lg':
      return {
        width: 32,
        height: 32,
      };
    case 'xl':
      return {
        width: 48,
        height: 48,
      };
    case '2xl':
      return {
        width: 64,
        height: 64,
      };
    default:
      return {};
  }
};

/**
 * Get loader color styles
 */
export const getLoaderColorStyles = (theme: ThemeTokens, color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' = 'primary') => {
  const colorMap = {
    primary: theme.colors.primary,
    secondary: theme.colors.secondary,
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.danger,
  };

  return {
    borderColor: colorMap[color],
    backgroundColor: colorMap[color],
  };
};

/**
 * Get loader speed styles
 */
export const getLoaderSpeedStyles = (speed: 'slow' | 'normal' | 'fast' = 'normal') => {
  // Return animation duration values for Animated API
  const speedMap = {
    slow: 2000, // 2 seconds
    normal: 1000, // 1 second
    fast: 500, // 0.5 seconds
  };

  return {
    animationDuration: speedMap[speed],
  };
};

/**
 * Get loader positioning styles
 */
export const getLoaderPositioningStyles = (centered?: boolean, fullscreen?: boolean, inline?: boolean) => {
  if (fullscreen) {
    return {
      position: 'absolute' as any,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
    };
  }

  if (centered) {
    return {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    };
  }

  if (inline) {
    return {
      flexDirection: 'row',
      alignItems: 'center',
      padding: theme.spacing.sm,
    };
  }

  return {};
};

/**
 * Get loader background styles
 */
export const getLoaderBackgroundStyles = (theme: ThemeTokens, background?: boolean) => {
  if (!background) return {};

  return {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  };
};

/**
 * Get loader variant styles
 */
export const getLoaderVariantStyles = (variant: 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave' | 'progress' = 'spinner', size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
  const baseSize = getLoaderSizeStyles(size);

  switch (variant) {
    case 'spinner':
      return {
        ...baseSize,
        borderRadius: baseSize.width ? baseSize.width / 2 : 12,
        borderWidth: 2,
        borderTopColor: 'transparent',
        borderRightColor: 'transparent',
      };
    case 'dots':
      return {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.xs,
      };
    case 'bars':
      return {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.xs / 2,
      };
    case 'pulse':
      return {
        width: 40,
        height: 40,
        borderRadius: 20,
      };
    case 'wave':
      return {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.xs / 2,
      };
    case 'progress':
      return {
        width: 200,
        height: 4,
        backgroundColor: theme.colors.border,
        borderRadius: 2,
        overflow: 'hidden',
      };
    default:
      return {};
  }
};

/**
 * Get loader text styles
 */
export const getLoaderTextStyles = (theme: ThemeTokens, inline?: boolean) => {
  return {
    marginTop: inline ? 0 : theme.spacing.sm,
    marginLeft: inline ? theme.spacing.sm : 0,
    fontSize: theme.typography.fontSizeSm,
    fontWeight: '500',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  };
};

/**
 * Get custom color styles
 */
export const getCustomColorStyles = (color?: string) => {
  if (!color) return {};

  return {
    borderColor: color,
    backgroundColor: color,
  };
};

/**
 * Get progress bar styles
 */
export const getProgressBarStyles = (theme: ThemeTokens, percent?: number) => {
  return {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
    width: percent ? `${percent}%` : '0%',
  };
};
