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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Loader Native Styles
 *
 * Comprehensive styling system for loader components
 * using React Native + Unistyles for native performance.
 */
export const loaderNativeStyles = StyleSheet.create({
  /**
   * Base loader container styles
   */
  loaderContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SpacingTokens.md,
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
    padding: SpacingTokens.sm,
  },

  /**
   * Loader background styles
   */
  loaderWithBackground: {
    backgroundColor: ColorTokens.surface,
    borderRadius: RadiusTokens.md,
    padding: SpacingTokens.lg,
    shadowColor: ColorTokens.shadow,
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
    borderColor: ColorTokens.primary,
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
    gap: SpacingTokens.xs,
  },

  /**
   * Dot styles
   */
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ColorTokens.primary,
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
    gap: SpacingTokens.xs / 2,
  },

  /**
   * Bar styles
   */
  bar: {
    width: 3,
    height: 20,
    backgroundColor: ColorTokens.primary,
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
    backgroundColor: ColorTokens.primary,
  },

  /**
   * Wave container styles
   */
  waveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SpacingTokens.xs / 2,
  },

  /**
   * Wave styles
   */
  wave: {
    width: 4,
    height: 20,
    backgroundColor: ColorTokens.primary,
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
    backgroundColor: ColorTokens.border,
    borderRadius: 2,
    overflow: 'hidden',
  },

  /**
   * Progress bar styles
   */
  progressBar: {
    height: '100%',
    backgroundColor: ColorTokens.primary,
    borderRadius: 2,
  },

  /**
   * Loader text styles
   */
  loaderText: {
    marginTop: SpacingTokens.sm,
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: '500',
    color: ColorTokens.textSecondary,
    textAlign: 'center',
  },

  /**
   * Loader text styles - inline
   */
  loaderTextInline: {
    marginTop: 0,
    marginLeft: SpacingTokens.sm,
  },

  /**
   * Color variants - primary
   */
  loaderPrimary: {
    borderColor: ColorTokens.primary,
    backgroundColor: ColorTokens.primary,
  },

  /**
   * Color variants - secondary
   */
  loaderSecondary: {
    borderColor: ColorTokens.secondary,
    backgroundColor: ColorTokens.secondary,
  },

  /**
   * Color variants - success
   */
  loaderSuccess: {
    borderColor: ColorTokens.success,
    backgroundColor: ColorTokens.success,
  },

  /**
   * Color variants - warning
   */
  loaderWarning: {
    borderColor: ColorTokens.warning,
    backgroundColor: ColorTokens.warning,
  },

  /**
   * Color variants - error
   */
  loaderError: {
    borderColor: ColorTokens.danger,
    backgroundColor: ColorTokens.danger,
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
    borderColor: ColorTokens.primary,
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
export const getLoaderColorStyles = (color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' = 'primary') => {
  const colorMap = {
    primary: ColorTokens.primary,
    secondary: ColorTokens.secondary,
    success: ColorTokens.success,
    warning: ColorTokens.warning,
    error: ColorTokens.danger,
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
      padding: SpacingTokens.sm,
    };
  }

  return {};
};

/**
 * Get loader background styles
 */
export const getLoaderBackgroundStyles = (background?: boolean) => {
  if (!background) return {};

  return {
    backgroundColor: ColorTokens.surface,
    borderRadius: RadiusTokens.md,
    padding: SpacingTokens.lg,
    shadowColor: ColorTokens.shadow,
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
        gap: SpacingTokens.xs,
      };
    case 'bars':
      return {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SpacingTokens.xs / 2,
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
        gap: SpacingTokens.xs / 2,
      };
    case 'progress':
      return {
        width: 200,
        height: 4,
        backgroundColor: ColorTokens.border,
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
export const getLoaderTextStyles = (inline?: boolean) => {
  return {
    marginTop: inline ? 0 : SpacingTokens.sm,
    marginLeft: inline ? SpacingTokens.sm : 0,
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: '500',
    color: ColorTokens.textSecondary,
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
export const getProgressBarStyles = (percent?: number) => {
  return {
    height: '100%',
    backgroundColor: ColorTokens.primary,
    borderRadius: 2,
    width: percent ? `${percent}%` : '0%',
  };
};
