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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Avatar Native Styles
 *
 * Comprehensive styling system for avatar components
 * using React Native + Unistyles for native performance.
 */
export const avatarNativeStyles = StyleSheet.create({
  /**
   * Base avatar container styles
   */
  avatarContainer: {
    backgroundColor: ColorTokens.surface,
    borderRadius: RadiusTokens.full,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },

  /**
   * Avatar container styles - circle variant
   */
  avatarCircle: {
    borderRadius: RadiusTokens.full,
  },

  /**
   * Avatar container styles - square variant
   */
  avatarSquare: {
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Avatar container styles - rounded variant
   */
  avatarRounded: {
    borderRadius: RadiusTokens.lg,
  },

  /**
   * Avatar container styles - hexagon variant
   */
  avatarHexagon: {
    borderRadius: RadiusTokens.md,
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
    fontSize: TypographyTokens.fontSizeSm,
    fontWeight: '600',
    color: ColorTokens.textPrimary,
    textAlign: 'center',
  },

  /**
   * Avatar fallback text styles - extra small
   */
  avatarFallbackTextXs: {
    fontSize: TypographyTokens.fontSizeXs,
  },

  /**
   * Avatar fallback text styles - small
   */
  avatarFallbackTextSm: {
    fontSize: TypographyTokens.fontSizeSm,
  },

  /**
   * Avatar fallback text styles - medium
   */
  avatarFallbackTextMd: {
    fontSize: TypographyTokens.fontSizeMd,
  },

  /**
   * Avatar fallback text styles - large
   */
  avatarFallbackTextLg: {
    fontSize: TypographyTokens.fontSizeLg,
  },

  /**
   * Avatar fallback text styles - extra large
   */
  avatarFallbackTextXl: {
    fontSize: TypographyTokens.fontSizeXl,
  },

  /**
   * Avatar fallback text styles - 2x extra large
   */
  avatarFallbackText2Xl: {
    fontSize: TypographyTokens.fontSizeXl,
  },

  /**
   * Status indicator styles
   */
  statusIndicator: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: RadiusTokens.full,
    borderWidth: 2,
    borderColor: ColorTokens.background,
  },

  /**
   * Status indicator styles - online
   */
  statusOnline: {
    backgroundColor: ColorTokens.success,
  },

  /**
   * Status indicator styles - offline
   */
  statusOffline: {
    backgroundColor: ColorTokens.textSecondary,
  },

  /**
   * Status indicator styles - away
   */
  statusAway: {
    backgroundColor: ColorTokens.warning,
  },

  /**
   * Status indicator styles - busy
   */
  statusBusy: {
    backgroundColor: ColorTokens.danger,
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
    backgroundColor: ColorTokens.danger,
    borderRadius: RadiusTokens.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: ColorTokens.background,
  },

  /**
   * Badge text styles
   */
  badgeText: {
    fontSize: TypographyTokens.fontSizeXs,
    fontWeight: '600',
    color: ColorTokens.background,
    textAlign: 'center',
    lineHeight: 16,
  },

  /**
   * Border styles
   */
  avatarBordered: {
    borderWidth: 2,
    borderColor: ColorTokens.border,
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
    backgroundColor: ColorTokens.primary,
  },

  /**
   * Placeholder styles
   */
  avatarPlaceholder: {
    backgroundColor: ColorTokens.surface,
    borderWidth: 1,
    borderColor: ColorTokens.border,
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
    borderRadius: RadiusTokens.full,
  },

  /**
   * Loading indicator styles
   */
  loadingIndicator: {
    marginBottom: SpacingTokens.xs,
  },

  /**
   * Loading text styles
   */
  loadingText: {
    fontSize: TypographyTokens.fontSizeXs,
    color: ColorTokens.textSecondary,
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
    shadowColor: ColorTokens.primary,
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
    borderColor: ColorTokens.primary,
  },

  /**
   * Selected styles
   */
  avatarSelected: {
    borderWidth: 2,
    borderColor: ColorTokens.primary,
    shadowColor: ColorTokens.primary,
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
export const getAvatarVariantStyles = (variant: 'circle' | 'square' | 'rounded' | 'hexagon' = 'circle') => {
  switch (variant) {
    case 'circle':
      return {
        borderRadius: 9999,
      };
    case 'square':
      return {
        borderRadius: RadiusTokens.sm,
      };
    case 'rounded':
      return {
        borderRadius: RadiusTokens.lg,
      };
    case 'hexagon':
      return {
        borderRadius: RadiusTokens.md,
        transform: [{ rotate: '45deg' }],
      };
    default:
      return {};
  }
};

/**
 * Get avatar state styles
 */
export const getAvatarStateStyles = (state: 'default' | 'loading' | 'disabled' | 'hovered' | 'pressed' | 'focused' | 'selected' = 'default') => {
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
        shadowColor: ColorTokens.primary,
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
        borderColor: ColorTokens.primary,
      };
    case 'selected':
      return {
        borderWidth: 2,
        borderColor: ColorTokens.primary,
        shadowColor: ColorTokens.primary,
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
export const getStatusIndicatorStyles = (status: 'online' | 'offline' | 'away' | 'busy' | undefined, position: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left' = 'top-right') => {
  if (!status) return {};

  const statusColors = {
    online: ColorTokens.success,
    offline: ColorTokens.textSecondary,
    away: ColorTokens.warning,
    busy: ColorTokens.danger,
  };

  const positionStyles = {
    'top-right': { top: -2, right: -2 },
    'bottom-right': { bottom: -2, right: -2 },
    'top-left': { top: -2, left: -2 },
    'bottom-left': { bottom: -2, left: -2 },
  };

  return {
    position: 'absolute' as any,
    width: 12,
    height: 12,
    borderRadius: 9999,
    backgroundColor: statusColors[status],
    borderWidth: 2,
    borderColor: ColorTokens.background,
    ...positionStyles[position],
  };
};

/**
 * Get badge styles
 */
export const getBadgeStyles = (count?: number) => {
  if (!count) return {};

  return {
    position: 'absolute' as any,
    top: -4,
    right: -4,
    backgroundColor: ColorTokens.danger,
    borderRadius: 9999,
    minWidth: 20,
    height: 20,
    justifyContent: 'center' as any,
    alignItems: 'center' as any,
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: ColorTokens.background,
  };
};

/**
 * Get fallback text styles
 */
export const getFallbackTextStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' = 'md') => {
  const fontSizes = {
    xs: TypographyTokens.fontSizeXs,
    sm: TypographyTokens.fontSizeSm,
    md: TypographyTokens.fontSizeMd,
    lg: TypographyTokens.fontSizeLg,
    xl: TypographyTokens.fontSizeXl,
    '2xl': TypographyTokens.fontSizeXl,
  };

  return {
    fontSize: fontSizes[size],
    fontWeight: '600',
    color: ColorTokens.textPrimary,
    textAlign: 'center',
  };
};

/**
 * Get border styles
 */
export const getBorderStyles = (bordered?: boolean, borderWidth?: 'thin' | 'medium' | 'thick') => {
  if (!bordered) return {};

  const borderValues = {
    thin: 1,
    medium: 2,
    thick: 3,
  };

  return {
    borderWidth: borderValues[borderWidth || 'medium'],
    borderColor: ColorTokens.border,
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
