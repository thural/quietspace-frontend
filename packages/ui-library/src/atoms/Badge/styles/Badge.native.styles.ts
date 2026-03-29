/**
 * Badge Native Styles
 *
 * React Native + Unistyles styles for Badge component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Badge Native Styles
 *
 * Comprehensive styling system for badge components
 * using React Native + Unistyles for native performance.
 */
export const badgeNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base badge container styles
   */
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs / 2,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    minWidth: 20,
    height: 20,
  },

  /**
   * Badge variant styles - default
   */
  badgeDefault: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  },

  /**
   * Badge variant styles - primary
   */
  badgePrimary: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  /**
   * Badge variant styles - secondary
   */
  badgeSecondary: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },

  /**
   * Badge variant styles - success
   */
  badgeSuccess: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
  },

  /**
   * Badge variant styles - warning
   */
  badgeWarning: {
    backgroundColor: theme.colors.warning,
    borderColor: theme.colors.warning,
  },

  /**
   * Badge variant styles - error
   */
  badgeError: {
    backgroundColor: theme.colors.danger,
    borderColor: theme.colors.danger,
  },

  /**
   * Badge variant styles - info
   */
  badgeInfo: {
    backgroundColor: theme.colors.info,
    borderColor: theme.colors.info,
  },

  /**
   * Badge size styles - extra small
   */
  badgeXs: {
    paddingHorizontal: theme.spacing.xs / 2,
    paddingVertical: theme.spacing.xs / 4,
    minWidth: 16,
    height: 16,
  },

  /**
   * Badge size styles - small
   */
  badgeSm: {
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs / 2,
    minWidth: 20,
    height: 20,
  },

  /**
   * Badge size styles - medium
   */
  badgeMd: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    minWidth: 24,
    height: 24,
  },

  /**
   * Badge size styles - large
   */
  badgeLg: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    minWidth: 28,
    height: 28,
  },

  /**
   * Badge shape styles - pill
   */
  badgePill: {
    borderRadius: theme.radius.full,
  },

  /**
   * Badge shape styles - square
   */
  badgeSquare: {
    borderRadius: theme.radius.xs,
  },

  /**
   * Badge shape styles - rounded
   */
  badgeRounded: {
    borderRadius: theme.radius.md,
  },

  /**
   * Badge text styles
   */
  badgeText: {
    fontSize: theme.typography.fontSizeXs,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textAlign: 'center',
    lineHeight: theme.typography.lineHeightSm,
  },

  /**
   * Badge text styles - extra small
   */
  badgeTextXs: {
    fontSize: theme.typography.fontSizeXs - 2,
  },

  /**
   * Badge text styles - small
   */
  badgeTextSm: {
    fontSize: theme.typography.fontSizeXs - 1,
  },

  /**
   * Badge text styles - medium
   */
  badgeTextMd: {
    fontSize: theme.typography.fontSizeXs,
  },

  /**
   * Badge text styles - large
   */
  badgeTextLg: {
    fontSize: theme.typography.fontSizeSm,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextPrimary: {
    color: theme.colors.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextSecondary: {
    color: theme.colors.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextSuccess: {
    color: theme.colors.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextWarning: {
    color: theme.colors.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextError: {
    color: theme.colors.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextInfo: {
    color: theme.colors.background,
  },

  /**
   * Badge dot styles
   */
  badgeDot: {
    width: 8,
    height: 8,
    minWidth: 8,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },

  /**
   * Badge count styles
   */
  badgeCount: {
    minWidth: 24,
  },

  /**
   * Badge positioned styles (absolute positioning)
   */
  badgePositioned: {
    position: 'absolute',
    top: -4,
    right: -4,
    zIndex: 10,
  },

  /**
   * Badge clickable styles
   */
  badgeClickable: {
    cursor: 'pointer',
  },

  /**
   * Badge outline styles
   */
  badgeOutline: {
    backgroundColor: 'transparent',
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlinePrimary: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.primary,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineSecondary: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.secondary,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineSuccess: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.success,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineWarning: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.warning,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineError: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.danger,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineInfo: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.info,
  },

  /**
   * Badge ghost styles
   */
  badgeGhost: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge ghost styles for variants
   */
  badgeGhostPrimary: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge ghost styles for variants
   */
  badgeGhostSecondary: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge ghost styles for variants
   */
  badgeGhostSuccess: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge ghost styles for variants
   */
  badgeGhostWarning: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge ghost styles for variants
   */
  badgeGhostError: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge ghost styles for variants
   */
  badgeGhostInfo: {
    backgroundColor: 'transparent',
    opacity: 0.8,
  },

  /**
   * Badge loading overlay styles
   */
  badgeLoading: {
    opacity: 0.7,
  },

  /**
   * Badge loading pulse animation
   */
  badgeLoadingPulse: {
    // Note: Pulse animation would need to be implemented with Animated API
  },

  /**
   * Badge disabled styles
   */
  badgeDisabled: {
    opacity: 0.5,
  },

  /**
   * Badge hover styles
   */
  badgeHovered: {
    opacity: 0.8,
    transform: [{ scale: 1.05 }],
  },

  /**
   * Badge pressed styles
   */
  badgePressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },

  /**
   * Badge focused styles
   */
  badgeFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },

  /**
   * Badge selected styles
   */
  badgeSelected: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },

  /**
   * Badge responsive styles
   */
  badgeResponsive: {
    maxWidth: '100%',
  },

  /**
   * Badge bordered styles
   */
  badgeBordered: {
    borderWidth: 2,
  },
});

/**
 * Dynamic style generators for responsive badge styling
 */

/**
 * Get badge size styles
 */
export const getBadgeSizeStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        paddingHorizontal: theme.spacing.xs / 2,
        paddingVertical: theme.spacing.xs / 4,
        minWidth: 16,
        height: 16,
      };
    case 'sm':
      return {
        paddingHorizontal: theme.spacing.xs,
        paddingVertical: theme.spacing.xs / 2,
        minWidth: 20,
        height: 20,
      };
    case 'md':
      return {
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        minWidth: 24,
        height: 24,
      };
    case 'lg':
      return {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        minWidth: 28,
        height: 28,
      };
    default:
      return {};
  }
};

/**
 * Get badge variant styles
 */
export const getBadgeVariantStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  const variantColors = {
    default: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      color: theme.colors.textPrimary,
    },
    primary: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
      color: theme.colors.background,
    },
    secondary: {
      backgroundColor: theme.colors.secondary,
      borderColor: theme.colors.secondary,
      color: theme.colors.background,
    },
    success: {
      backgroundColor: theme.colors.success,
      borderColor: theme.colors.success,
      color: theme.colors.background,
    },
    warning: {
      backgroundColor: theme.colors.warning,
      borderColor: theme.colors.warning,
      color: theme.colors.background,
    },
    error: {
      backgroundColor: theme.colors.danger,
      borderColor: theme.colors.danger,
      color: theme.colors.background,
    },
    info: {
      backgroundColor: theme.colors.info,
      borderColor: theme.colors.info,
      color: theme.colors.background,
    },
  };

  return variantColors[variant];
};

/**
 * Get badge shape styles
 */
export const getBadgeShapeStyles = (theme: ThemeTokens, shape: 'pill' | 'square' | 'rounded' = 'pill') => {
  switch (shape) {
    case 'pill':
      return {
        borderRadius: 9999,
      };
    case 'square':
      return {
        borderRadius: theme.radius.xs,
      };
    case 'rounded':
      return {
        borderRadius: theme.radius.md,
      };
    default:
      return {};
  }
};

/**
 * Get badge state styles
 */
export const getBadgeStateStyles = (theme: ThemeTokens, state: 'default' | 'loading' | 'disabled' | 'hovered' | 'pressed' | 'focused' | 'selected' = 'default') => {
  switch (state) {
    case 'loading':
      return {
        opacity: 0.7,
      };
    case 'disabled':
      return {
        opacity: 0.5,
      };
    case 'hovered':
      return {
        opacity: 0.8,
        transform: [{ scale: 1.05 }],
      };
    case 'pressed':
      return {
        opacity: 0.7,
        transform: [{ scale: 0.95 }],
      };
    case 'focused':
      return {
        borderWidth: 2,
        borderColor: theme.colors.primary,
      };
    case 'selected':
      return {
        borderWidth: 2,
        borderColor: theme.colors.primary,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
      };
    default:
      return {};
  }
};

/**
 * Get badge text styles
 */
export const getBadgeTextStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' = 'md', variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  const fontSizes = {
    xs: theme.typography.fontSizeXs - 2,
    sm: theme.typography.fontSizeXs - 1,
    md: theme.typography.fontSizeXs,
    lg: theme.typography.fontSizeSm,
  };

  const textColors = {
    default: theme.colors.textPrimary,
    primary: theme.colors.background,
    secondary: theme.colors.background,
    success: theme.colors.background,
    warning: theme.colors.background,
    error: theme.colors.background,
    info: theme.colors.background,
  };

  return {
    fontSize: fontSizes[size],
    fontWeight: '600',
    color: textColors[variant],
    textAlign: 'center',
    lineHeight: theme.typography.lineHeightSm,
  };
};

/**
 * Get badge dot styles
 */
export const getBadgeDotStyles = (dot?: boolean) => {
  if (!dot) return {};

  return {
    width: 8,
    height: 8,
    minWidth: 8,
    paddingHorizontal: 0,
    paddingVertical: 0,
  };
};

/**
 * Get badge positioned styles
 */
export const getBadgePositionedStyles = (positioned?: boolean, position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' = 'top-right') => {
  if (!positioned) return {};

  const positionStyles = {
    'top-right': { top: -4, right: -4 },
    'top-left': { top: -4, left: -4 },
    'bottom-right': { bottom: -4, right: -4 },
    'bottom-left': { bottom: -4, left: -4 },
  };

  return {
    position: 'absolute' as any,
    zIndex: 10,
    ...positionStyles[position],
  };
};

/**
 * Get badge outline styles
 */
export const getBadgeOutlineStyles = (theme: ThemeTokens, outline?: boolean, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  if (!outline) return {};

  const outlineColors = {
    default: theme.colors.border,
    primary: theme.colors.primary,
    secondary: theme.colors.secondary,
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.danger,
    info: theme.colors.info,
  };

  return {
    backgroundColor: 'transparent',
    borderColor: outlineColors[variant],
  };
};

/**
 * Get badge ghost styles
 */
export const getBadgeGhostStyles = (ghost?: boolean, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  if (!ghost) return {};

  return {
    backgroundColor: 'transparent',
    opacity: 0.8,
  };
};

/**
 * Get custom color styles
 */
export const getCustomColorStyles = (color?: string, backgroundColor?: string, borderColor?: string) => {
  const styles: any = {};

  if (backgroundColor) {
    styles.backgroundColor = backgroundColor;
  }

  if (color) {
    styles.color = color;
  }

  if (borderColor) {
    styles.borderColor = borderColor;
  }

  return styles;
};
