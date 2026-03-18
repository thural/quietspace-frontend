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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Badge Native Styles
 *
 * Comprehensive styling system for badge components
 * using React Native + Unistyles for native performance.
 */
export const badgeNativeStyles = StyleSheet.create({
  /**
   * Base badge container styles
   */
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SpacingTokens.xs,
    paddingVertical: SpacingTokens.xs / 2,
    borderRadius: RadiusTokens.full,
    backgroundColor: ColorTokens.surface,
    borderWidth: 1,
    borderColor: ColorTokens.border,
    minWidth: 20,
    height: 20,
  },

  /**
   * Badge variant styles - default
   */
  badgeDefault: {
    backgroundColor: ColorTokens.surface,
    borderColor: ColorTokens.border,
  },

  /**
   * Badge variant styles - primary
   */
  badgePrimary: {
    backgroundColor: ColorTokens.primary,
    borderColor: ColorTokens.primary,
  },

  /**
   * Badge variant styles - secondary
   */
  badgeSecondary: {
    backgroundColor: ColorTokens.secondary,
    borderColor: ColorTokens.secondary,
  },

  /**
   * Badge variant styles - success
   */
  badgeSuccess: {
    backgroundColor: ColorTokens.success,
    borderColor: ColorTokens.success,
  },

  /**
   * Badge variant styles - warning
   */
  badgeWarning: {
    backgroundColor: ColorTokens.warning,
    borderColor: ColorTokens.warning,
  },

  /**
   * Badge variant styles - error
   */
  badgeError: {
    backgroundColor: ColorTokens.danger,
    borderColor: ColorTokens.danger,
  },

  /**
   * Badge variant styles - info
   */
  badgeInfo: {
    backgroundColor: ColorTokens.info,
    borderColor: ColorTokens.info,
  },

  /**
   * Badge size styles - extra small
   */
  badgeXs: {
    paddingHorizontal: SpacingTokens.xs / 2,
    paddingVertical: SpacingTokens.xs / 4,
    minWidth: 16,
    height: 16,
  },

  /**
   * Badge size styles - small
   */
  badgeSm: {
    paddingHorizontal: SpacingTokens.xs,
    paddingVertical: SpacingTokens.xs / 2,
    minWidth: 20,
    height: 20,
  },

  /**
   * Badge size styles - medium
   */
  badgeMd: {
    paddingHorizontal: SpacingTokens.sm,
    paddingVertical: SpacingTokens.xs,
    minWidth: 24,
    height: 24,
  },

  /**
   * Badge size styles - large
   */
  badgeLg: {
    paddingHorizontal: SpacingTokens.md,
    paddingVertical: SpacingTokens.sm,
    minWidth: 28,
    height: 28,
  },

  /**
   * Badge shape styles - pill
   */
  badgePill: {
    borderRadius: RadiusTokens.full,
  },

  /**
   * Badge shape styles - square
   */
  badgeSquare: {
    borderRadius: RadiusTokens.xs,
  },

  /**
   * Badge shape styles - rounded
   */
  badgeRounded: {
    borderRadius: RadiusTokens.md,
  },

  /**
   * Badge text styles
   */
  badgeText: {
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: '600',
    color: ColorTokens.textPrimary,
    textAlign: 'center',
    lineHeight: TypographyTokens.lineHeightSm,
  },

  /**
   * Badge text styles - extra small
   */
  badgeTextXs: {
    fontSize: TypographyTokens.fontSizeXs - 2,
  },

  /**
   * Badge text styles - small
   */
  badgeTextSm: {
    fontSize: TypographyTokens.fontSizeXs - 1,
  },

  /**
   * Badge text styles - medium
   */
  badgeTextMd: {
    fontSize: TypographyTokens.fontSizeXs,
  },

  /**
   * Badge text styles - large
   */
  badgeTextLg: {
    fontSize: TypographyTokens.fontSizeSm,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextPrimary: {
    color: ColorTokens.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextSecondary: {
    color: ColorTokens.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextSuccess: {
    color: ColorTokens.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextWarning: {
    color: ColorTokens.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextError: {
    color: ColorTokens.background,
  },

  /**
   * Badge text styles for variants
   */
  badgeTextInfo: {
    color: ColorTokens.background,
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
    borderColor: ColorTokens.primary,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineSecondary: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.secondary,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineSuccess: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.success,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineWarning: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.warning,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineError: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.danger,
  },

  /**
   * Badge outline styles for variants
   */
  badgeOutlineInfo: {
    backgroundColor: 'transparent',
    borderColor: ColorTokens.info,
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
    borderColor: ColorTokens.primary,
  },

  /**
   * Badge selected styles
   */
  badgeSelected: {
    borderWidth: 2,
    borderColor: ColorTokens.primary,
    shadowColor: ColorTokens.primary,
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
export const getBadgeSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        paddingHorizontal: SpacingTokens.xs / 2,
        paddingVertical: SpacingTokens.xs / 4,
        minWidth: 16,
        height: 16,
      };
    case 'sm':
      return {
        paddingHorizontal: SpacingTokens.xs,
        paddingVertical: SpacingTokens.xs / 2,
        minWidth: 20,
        height: 20,
      };
    case 'md':
      return {
        paddingHorizontal: SpacingTokens.sm,
        paddingVertical: SpacingTokens.xs,
        minWidth: 24,
        height: 24,
      };
    case 'lg':
      return {
        paddingHorizontal: SpacingTokens.md,
        paddingVertical: SpacingTokens.sm,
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
export const getBadgeVariantStyles = (variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  const variantColors = {
    default: {
      backgroundColor: ColorTokens.surface,
      borderColor: ColorTokens.border,
      color: ColorTokens.textPrimary,
    },
    primary: {
      backgroundColor: ColorTokens.primary,
      borderColor: ColorTokens.primary,
      color: ColorTokens.background,
    },
    secondary: {
      backgroundColor: ColorTokens.secondary,
      borderColor: ColorTokens.secondary,
      color: ColorTokens.background,
    },
    success: {
      backgroundColor: ColorTokens.success,
      borderColor: ColorTokens.success,
      color: ColorTokens.background,
    },
    warning: {
      backgroundColor: ColorTokens.warning,
      borderColor: ColorTokens.warning,
      color: ColorTokens.background,
    },
    error: {
      backgroundColor: ColorTokens.danger,
      borderColor: ColorTokens.danger,
      color: ColorTokens.background,
    },
    info: {
      backgroundColor: ColorTokens.info,
      borderColor: ColorTokens.info,
      color: ColorTokens.background,
    },
  };

  return variantColors[variant];
};

/**
 * Get badge shape styles
 */
export const getBadgeShapeStyles = (shape: 'pill' | 'square' | 'rounded' = 'pill') => {
  switch (shape) {
    case 'pill':
      return {
        borderRadius: 9999,
      };
    case 'square':
      return {
        borderRadius: RadiusTokens.xs,
      };
    case 'rounded':
      return {
        borderRadius: RadiusTokens.md,
      };
    default:
      return {};
  }
};

/**
 * Get badge state styles
 */
export const getBadgeStateStyles = (state: 'default' | 'loading' | 'disabled' | 'hovered' | 'pressed' | 'focused' | 'selected' = 'default') => {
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
        borderColor: ColorTokens.primary,
      };
    case 'selected':
      return {
        borderWidth: 2,
        borderColor: ColorTokens.primary,
        shadowColor: ColorTokens.primary,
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
export const getBadgeTextStyles = (size: 'xs' | 'sm' | 'md' | 'lg' = 'md', variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  const fontSizes = {
    xs: TypographyTokens.fontSizeXs - 2,
    sm: TypographyTokens.fontSizeXs - 1,
    md: TypographyTokens.fontSizeXs,
    lg: TypographyTokens.fontSizeSm,
  };

  const textColors = {
    default: ColorTokens.textPrimary,
    primary: ColorTokens.background,
    secondary: ColorTokens.background,
    success: ColorTokens.background,
    warning: ColorTokens.background,
    error: ColorTokens.background,
    info: ColorTokens.background,
  };

  return {
    fontSize: fontSizes[size],
    fontWeight: '600',
    color: textColors[variant],
    textAlign: 'center',
    lineHeight: TypographyTokens.lineHeightSm,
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
export const getBadgeOutlineStyles = (outline?: boolean, variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' = 'default') => {
  if (!outline) return {};

  const outlineColors = {
    default: ColorTokens.border,
    primary: ColorTokens.primary,
    secondary: ColorTokens.secondary,
    success: ColorTokens.success,
    warning: ColorTokens.warning,
    error: ColorTokens.danger,
    info: ColorTokens.info,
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
