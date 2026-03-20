/**
 * Avatar Native Styles
 *
 * React Native + Unistyles styles for Avatar component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Avatar Native Styles
 *
 * Comprehensive styling system for avatar components
 * using React Native + Unistyles for native performance.
 */
export const avatarNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base avatar container styles
   */
  avatarContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },

  /**
   * Avatar container styles - circle variant
   */
  avatarCircle: {
    borderRadius: theme.radius.full,
  },

  /**
   * Avatar container styles - square variant
   */
  avatarSquare: {
    borderRadius: theme.radius.sm,
  },

  /**
   * Avatar container styles - rounded variant
   */
  avatarRounded: {
    borderRadius: theme.radius.lg,
  },

  /**
   * Avatar container styles - hexagon variant
   */
  avatarHexagon: {
    borderRadius: theme.radius.md,
    transform: [{ rotate: '45deg' }],
  },

  /**
   * Avatar size styles - extra small
   */
  avatarXs: {
    width: 24,
    height: 24,
  },

  /**
   * Avatar size styles - small
   */
  avatarSm: {
    width: 32,
    height: 32,
  },

  /**
   * Avatar size styles - medium
   */
  avatarMd: {
    width: 48,
    height: 48,
  },

  /**
   * Avatar size styles - large
   */
  avatarLg: {
    width: 64,
    height: 64,
  },

  /**
   * Avatar size styles - extra large
   */
  avatarXl: {
    width: 80,
    height: 80,
  },

  /**
   * Avatar size styles - 2x extra large
   */
  avatar2Xl: {
    width: 96,
    height: 96,
  },

  /**
   * Avatar image styles
   */
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  /**
   * Avatar fallback styles
   */
  avatarFallback: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },

  /**
   * Avatar fallback text styles
   */
  avatarFallbackText: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },

  /**
   * Avatar fallback text styles - extra small
   */
  avatarFallbackTextXs: {
    fontSize: theme.typography.fontSizeXs,
  },

  /**
   * Avatar fallback text styles - small
   */
  avatarFallbackTextSm: {
    fontSize: theme.typography.fontSizeSm,
  },

  /**
   * Avatar fallback text styles - medium
   */
  avatarFallbackTextMd: {
    fontSize: theme.typography.fontSizeMd,
  },

  /**
   * Avatar fallback text styles - large
   */
  avatarFallbackTextLg: {
    fontSize: theme.typography.fontSizeLg,
  },

  /**
   * Avatar fallback text styles - extra large
   */
  avatarFallbackTextXl: {
    fontSize: theme.typography.fontSizeXl,
  },

  /**
   * Avatar fallback text styles - 2x extra large
   */
  avatarFallbackText2Xl: {
    fontSize: theme.typography.fontSizeXl,
  },

  /**
   * Status indicator styles
   */
  statusIndicator: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: theme.radius.full,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },

  /**
   * Status indicator styles - online
   */
  statusOnline: {
    backgroundColor: theme.colors.success,
  },

  /**
   * Status indicator styles - offline
   */
  statusOffline: {
    backgroundColor: theme.colors.textSecondary,
  },

  /**
   * Status indicator styles - away
   */
  statusAway: {
    backgroundColor: theme.colors.warning,
  },

  /**
   * Status indicator styles - busy
   */
  statusBusy: {
    backgroundColor: theme.colors.danger,
  },

  /**
   * Status indicator position styles - top right
   */
  statusTopRight: {
    top: -2,
    right: -2,
  },

  /**
   * Status indicator position styles - bottom right
   */
  statusBottomRight: {
    bottom: -2,
    right: -2,
  },

  /**
   * Status indicator position styles - top left
   */
  statusTopLeft: {
    top: -2,
    left: -2,
  },

  /**
   * Status indicator position styles - bottom left
   */
  statusBottomLeft: {
    bottom: -2,
    left: -2,
  },

  /**
   * Badge styles
   */
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radius.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },

  /**
   * Badge text styles
   */
  badgeText: {
    fontSize: theme.typography.fontSizeXs,
    fontWeight: '600',
    color: theme.colors.background,
    textAlign: 'center',
    lineHeight: 16,
  },

  /**
   * Border styles
   */
  avatarBordered: {
    borderWidth: 2,
    borderColor: theme.colors.border,
  },

  /**
   * Border styles - thin
   */
  borderThin: {
    borderWidth: 1,
  },

  /**
   * Border styles - medium
   */
  borderMedium: {
    borderWidth: 2,
  },

  /**
   * Border styles - thick
   */
  borderThick: {
    borderWidth: 3,
  },

  /**
   * Shadow styles
   */
  avatarShadowed: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  /**
   * Gradient styles
   */
  avatarGradient: {
    backgroundColor: theme.colors.primary,
  },

  /**
   * Placeholder styles
   */
  avatarPlaceholder: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },

  /**
   * Loading overlay styles
   */
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.radius.full,
  },

  /**
   * Loading indicator styles
   */
  loadingIndicator: {
    marginBottom: theme.spacing.xs,
  },

  /**
   * Loading text styles
   */
  loadingText: {
    fontSize: theme.typography.fontSizeXs,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  /**
   * Disabled overlay styles
   */
  disabledOverlay: {
    opacity: 0.5,
  },

  /**
   * Clickable styles
   */
  avatarClickable: {
    cursor: 'pointer',
  },

  /**
   * Hover styles
   */
  avatarHovered: {
    opacity: 0.8,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  /**
   * Pressed styles
   */
  avatarPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },

  /**
   * Focused styles
   */
  avatarFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },

  /**
   * Selected styles
   */
  avatarSelected: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  /**
   * Responsive styles
   */
  avatarResponsive: {
    maxWidth: '100%',
    maxHeight: '100%',
  },
});

/**
 * Dynamic style generators for responsive avatar styling
 */

/**
 * Get avatar size styles
 */
export const getAvatarSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        width: 24,
        height: 24,
      };
    case 'sm':
      return {
        width: 32,
        height: 32,
      };
    case 'md':
      return {
        width: 48,
        height: 48,
      };
    case 'lg':
      return {
        width: 64,
        height: 64,
      };
    case 'xl':
      return {
        width: 80,
        height: 80,
      };
    case '2xl':
      return {
        width: 96,
        height: 96,
      };
    default:
      return {};
  }
};

/**
 * Get avatar variant styles
 */
export const getAvatarVariantStyles = (theme: ThemeTokens, variant: 'circle' | 'square' | 'rounded' | 'hexagon' = 'circle') => {
  switch (variant) {
    case 'circle':
      return {
        borderRadius: 9999,
      };
    case 'square':
      return {
        borderRadius: theme.radius.sm,
      };
    case 'rounded':
      return {
        borderRadius: theme.radius.lg,
      };
    case 'hexagon':
      return {
        borderRadius: theme.radius.md,
        transform: [{ rotate: '45deg' }],
      };
    default:
      return {};
  }
};

/**
 * Get avatar state styles
 */
export const getAvatarStateStyles = (theme: ThemeTokens, state: 'default' | 'loading' | 'disabled' | 'hovered' | 'pressed' | 'focused' | 'selected' = 'default') => {
  switch (state) {
    case 'loading':
      return {
        opacity: 0.8,
      };
    case 'disabled':
      return {
        opacity: 0.5,
      };
    case 'hovered':
      return {
        opacity: 0.8,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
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
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
      };
    default:
      return {};
  }
};

/**
 * Get status indicator styles
 */
export const getStatusIndicatorStyles = (theme: ThemeTokens, status: 'online' | 'offline' | 'away' | 'busy' | undefined, position: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left' = 'top-right') => {
  if (!status) return {};

  const statusColors = {
    online: theme.colors.success,
    offline: theme.colors.textSecondary,
    away: theme.colors.warning,
    busy: theme.colors.danger,
  };

  const positionStyles = {
    'top-right': { top: -2, right: -2 },
    'bottom-right': { bottom: -2, right: -2 },
    'top-left': { top: -2, left: -2 },
    'bottom-left': { bottom: -2, left: -2 },
  };

  return {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 9999,
    backgroundColor: statusColors[status],
    borderWidth: 2,
    borderColor: theme.colors.background,
    ...positionStyles[position],
  };
};

/**
 * Get badge styles
 */
export const getBadgeStyles = (theme: ThemeTokens, count?: number) => {
  if (!count) return {};

  return {
    position: 'absolute' as any,
    top: -4,
    right: -4,
    backgroundColor: theme.colors.danger,
    borderRadius: 9999,
    minWidth: 20,
    height: 20,
    justifyContent: 'center' as any,
    alignItems: 'center' as any,
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: theme.colors.background,
  };
};

/**
 * Get fallback text styles
 */
export const getFallbackTextStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
  const fontSizes = {
    xs: theme.typography.fontSizeXs,
    sm: theme.typography.fontSizeSm,
    md: theme.typography.fontSizeMd,
    lg: theme.typography.fontSizeLg,
    xl: theme.typography.fontSizeXl,
    '2xl': theme.typography.fontSizeXl,
  };

  return {
    fontSize: fontSizes[size],
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  };
};

/**
 * Get border styles
 */
export const getBorderStyles = (theme: ThemeTokens, bordered?: boolean, borderWidth?: 'thin' | 'medium' | 'thick') => {
  if (!bordered) return {};

  const borderValues = {
    thin: 1,
    medium: 2,
    thick: 3,
  };

  return {
    borderWidth: borderValues[borderWidth || 'medium'],
    borderColor: theme.colors.border,
  };
};

/**
 * Get shadow styles
 */
export const getShadowStyles = (shadowed?: boolean) => {
  if (!shadowed) return {};

  return {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  };
};

/**
 * Get custom color styles
 */
export const getCustomColorStyles = (backgroundColor?: string, textColor?: string, borderColor?: string) => {
  const styles: any = {};

  if (backgroundColor) {
    styles.backgroundColor = backgroundColor;
  }

  if (textColor) {
    styles.color = textColor;
  }

  if (borderColor) {
    styles.borderColor = borderColor;
  }

  return styles;
};
