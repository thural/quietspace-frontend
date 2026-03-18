/**
 * Container Native Styles
 *
 * React Native + Unistyles styles for Container component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Container Native Styles
 *
 * Comprehensive styling system for container components
 * using React Native + Unistyles for native performance.
 */
export const containerNativeStyles = StyleSheet.create({
  /**
   * Base container styles
   */
  containerBase: {
    flexDirection: 'column' as any,
    alignItems: 'stretch' as any,
    justifyContent: 'flex-start' as any,
    padding: 0,
    margin: 0 as any,
    backgroundColor: 'transparent',
  },

  /**
   * Container variant styles - default
   */
  containerDefault: {
    width: '100%',
  },

  /**
   * Container variant styles - centered
   */
  containerCentered: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
  },

  /**
   * Container variant styles - fluid
   */
  containerFluid: {
    width: '100%',
    maxWidth: 'none',
  },

  /**
   * Container variant styles - constrained
   */
  containerConstrained: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
  },

  /**
   * Container size styles - extra small
   */
  containerXs: {
    maxWidth: 480,
  },

  /**
   * Container size styles - small
   */
  containerSm: {
    maxWidth: 640,
  },

  /**
   * Container size styles - medium
   */
  containerMd: {
    maxWidth: 768,
  },

  /**
   * Container size styles - large
   */
  containerLg: {
    maxWidth: 1024,
  },

  /**
   * Container size styles - extra large
   */
  containerXl: {
    maxWidth: 1280,
  },

  /**
   * Container padding styles - extra small
   */
  containerPaddingXs: {
    padding: SpacingTokens.xs,
  },

  /**
   * Container padding styles - small
   */
  containerPaddingSm: {
    padding: SpacingTokens.sm,
  },

  /**
   * Container padding styles - medium
   */
  containerPaddingMd: {
    padding: SpacingTokens.md,
  },

  /**
   * Container padding styles - large
   */
  containerPaddingLg: {
    padding: SpacingTokens.lg,
  },

  /**
   * Container padding styles - extra large
   */
  containerPaddingXl: {
    padding: SpacingTokens.xl,
  },

  /**
   * Container margin styles - extra small
   */
  containerMarginXs: {
    margin: SpacingTokens.xs,
  },

  /**
   * Container margin styles - small
   */
  containerMarginSm: {
    margin: SpacingTokens.sm,
  },

  /**
   * Container margin styles - medium
   */
  containerMarginMd: {
    margin: SpacingTokens.md,
  },

  /**
   * Container margin styles - large
   */
  containerMarginLg: {
    margin: SpacingTokens.lg,
  },

  /**
   * Container margin styles - extra large
   */
  containerMarginXl: {
    margin: SpacingTokens.xl,
  },

  /**
   * Container margin styles - none
   */
  containerMarginNone: {
    margin: 0 as any,
  },

  /**
   * Full height styles
   */
  containerFullHeight: {
    height: '100%',
    minHeight: '100%',
  },

  /**
   * Vertical alignment styles - top
   */
  containerVerticalAlignTop: {
    justifyContent: 'flex-start',
  },

  /**
   * Vertical alignment styles - center
   */
  containerVerticalAlignCenter: {
    justifyContent: 'center',
  },

  /**
   * Vertical alignment styles - bottom
   */
  containerVerticalAlignBottom: {
    justifyContent: 'flex-end',
  },

  /**
   * Vertical alignment styles - stretch
   */
  containerVerticalAlignStretch: {
    justifyContent: 'stretch',
  },

  /**
   * Horizontal alignment styles - left
   */
  containerHorizontalAlignLeft: {
    alignItems: 'flex-start',
  },

  /**
   * Horizontal alignment styles - center
   */
  containerHorizontalAlignCenter: {
    alignItems: 'center',
  },

  /**
   * Horizontal alignment styles - right
   */
  containerHorizontalAlignRight: {
    alignItems: 'flex-end',
  },

  /**
   * Horizontal alignment styles - stretch
   */
  containerHorizontalAlignStretch: {
    alignItems: 'stretch',
  },

  /**
   * Overflow styles - visible
   */
  containerOverflowVisible: {
    overflow: 'visible' as any,
  },

  /**
   * Overflow styles - hidden
   */
  containerOverflowHidden: {
    overflow: 'hidden' as any,
  },

  /**
   * Overflow styles - scroll
   */
  containerOverflowScroll: {
    overflow: 'scroll' as any,
  },

  /**
   * Overflow styles - auto
   */
  containerOverflowAuto: {
    overflow: 'auto' as any,
  },

  /**
   * Interactive container styles
   */
  containerInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hover state styles
   */
  containerHovered: {
    opacity: 0.8,
  },

  /**
   * Focused state styles
   */
  containerFocused: {
    borderWidth: 2,
    borderColor: ColorTokens.primary,
  },

  /**
   * Disabled state styles
   */
  containerDisabled: {
    opacity: 0.5,
  },

  /**
   * Loading state styles
   */
  containerLoading: {
    opacity: 0.7,
  },

  /**
   * Error state styles
   */
  containerError: {
    backgroundColor: ColorTokens.errorBackground,
    borderWidth: 1,
    borderColor: ColorTokens.error,
    borderRadius: RadiusTokens.md,
    padding: SpacingTokens.md,
  },

  /**
   * Draggable container styles
   */
  containerDraggable: {
    cursor: 'grab' as any,
  },

  /**
   * Dragging state styles
   */
  containerDragging: {
    opacity: 0.6,
    cursor: 'grabbing' as any,
  },

  /**
   * Responsive container styles
   */
  containerResponsive: {
    maxWidth: '100%',
  },

  /**
   * Background color variants
   */
  containerBackgroundPrimary: {
    backgroundColor: ColorTokens.primary,
  },

  containerBackgroundSecondary: {
    backgroundColor: ColorTokens.secondary,
  },

  containerBackgroundSurface: {
    backgroundColor: ColorTokens.surface,
  },

  containerBackgroundMuted: {
    backgroundColor: ColorTokens.backgroundMuted,
  },

  /**
   * Border radius variants
   */
  containerBorderRadiusNone: {
    borderRadius: 0,
  },

  containerBorderRadiusSm: {
    borderRadius: RadiusTokens.sm,
  },

  containerBorderRadiusMd: {
    borderRadius: RadiusTokens.md,
  },

  containerBorderRadiusLg: {
    borderRadius: RadiusTokens.lg,
  },

  containerBorderRadiusXl: {
    borderRadius: RadiusTokens.xl,
  },

  containerBorderRadiusFull: {
    borderRadius: 9999,
  },

  /**
   * Shadow variants
   */
  containerShadowNone: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  containerShadowSm: {
    shadowColor: ColorTokens.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  containerShadowMd: {
    shadowColor: ColorTokens.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },

  containerShadowLg: {
    shadowColor: ColorTokens.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },

  containerShadowXl: {
    shadowColor: ColorTokens.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
  },
});

/**
 * Dynamic style generators for responsive container styling
 */

/**
 * Get container variant styles
 */
export const getContainerVariantStyles = (variant: 'default' | 'centered' | 'fluid' | 'constrained' = 'default') => {
  switch (variant) {
    case 'centered':
      return {
        width: '100%',
        maxWidth: 1200,
        alignSelf: 'center',
      };
    case 'fluid':
      return {
        width: '100%',
        maxWidth: 'none',
      };
    case 'constrained':
      return {
        width: '100%',
        maxWidth: 1200,
        alignSelf: 'center',
      };
    case 'default':
    default:
      return {
        width: '100%',
      };
  }
};

/**
 * Get container size styles
 */
export const getContainerSizeStyles = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md') => {
  switch (size) {
    case 'xs':
      return {
        maxWidth: 480,
      };
    case 'sm':
      return {
        maxWidth: 640,
      };
    case 'md':
      return {
        maxWidth: 768,
      };
    case 'lg':
      return {
        maxWidth: 1024,
      };
    case 'xl':
      return {
        maxWidth: 1280,
      };
    default:
      return {};
  }
};

/**
 * Get container padding styles
 */
export const getContainerPaddingStyles = (padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
  if (!padding) return {};

  if (typeof padding === 'string') {
    // Handle predefined padding strings
    switch (padding) {
      case 'xs':
        return {
          padding: SpacingTokens.xs,
        };
      case 'sm':
        return {
          padding: SpacingTokens.sm,
        };
      case 'md':
        return {
          padding: SpacingTokens.md,
        };
      case 'lg':
        return {
          padding: SpacingTokens.lg,
        };
      case 'xl':
        return {
          padding: SpacingTokens.xl,
        };
      default:
        return {
          padding: padding,
        };
    }
  }

  return {};
};

/**
 * Get container margin styles
 */
export const getContainerMarginStyles = (margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
  if (!margin) return {};

  if (typeof margin === 'string') {
    // Handle predefined margin strings
    switch (margin) {
      case 'xs':
        return {
          margin: SpacingTokens.xs,
        };
      case 'sm':
        return {
          margin: SpacingTokens.sm,
        };
      case 'md':
        return {
          margin: SpacingTokens.md,
        };
      case 'lg':
        return {
          margin: SpacingTokens.lg,
        };
      case 'xl':
        return {
          margin: SpacingTokens.xl,
        };
      case 'none':
        return {
          margin: 0,
        };
      default:
        return {
          margin: margin,
        };
    }
  }

  return {};
};

/**
 * Get container alignment styles
 */
export const getContainerAlignmentStyles = (verticalAlign?: 'top' | 'center' | 'bottom' | 'stretch', horizontalAlign?: 'left' | 'center' | 'right' | 'stretch') => {
  const styles: any = {};

  // Apply vertical alignment
  switch (verticalAlign) {
    case 'top':
      styles.justifyContent = 'flex-start';
      break;
    case 'center':
      styles.justifyContent = 'center';
      break;
    case 'bottom':
      styles.justifyContent = 'flex-end';
      break;
    case 'stretch':
      styles.justifyContent = 'stretch';
      break;
  }

  // Apply horizontal alignment
  switch (horizontalAlign) {
    case 'left':
      styles.alignItems = 'flex-start';
      break;
    case 'center':
      styles.alignItems = 'center';
      break;
    case 'right':
      styles.alignItems = 'flex-end';
      break;
    case 'stretch':
      styles.alignItems = 'stretch';
      break;
  }

  return styles;
};

/**
 * Get container overflow styles
 */
export const getContainerOverflowStyles = (overflow?: 'visible' | 'hidden' | 'scroll' | 'auto') => {
  if (!overflow) return {};

  return {
    overflow: overflow as any,
  };
};

/**
 * Get container dimension styles
 */
export const getContainerDimensionStyles = (maxWidth?: string, minWidth?: string, fullHeight?: boolean) => {
  const styles: any = {};

  if (maxWidth) {
    styles.maxWidth = maxWidth;
  }

  if (minWidth) {
    styles.minWidth = minWidth;
  }

  if (fullHeight) {
    styles.height = '100%';
    styles.minHeight = '100%';
  }

  return styles;
};

/**
 * Get container state styles
 */
export const getContainerStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, loading?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = ColorTokens.primary;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (loading) {
    styles.opacity = 0.7;
  }

  if (hasError) {
    styles.backgroundColor = ColorTokens.errorBackground;
    styles.borderWidth = 1;
    styles.borderColor = ColorTokens.error;
    styles.borderRadius = RadiusTokens.md;
    styles.padding = SpacingTokens.md;
  }

  return styles;
};

/**
 * Get container background styles
 */
export const getContainerBackgroundStyles = (backgroundColor?: string) => {
  if (!backgroundColor) return {};

  // Handle predefined color strings
  switch (backgroundColor) {
    case 'primary':
      return {
        backgroundColor: ColorTokens.primary,
      };
    case 'secondary':
      return {
        backgroundColor: ColorTokens.secondary,
      };
    case 'surface':
      return {
        backgroundColor: ColorTokens.surface,
      };
    case 'muted':
      return {
        backgroundColor: ColorTokens.backgroundMuted,
      };
    default:
      return {
        backgroundColor: backgroundColor,
      };
  }
};

/**
 * Get container border styles
 */
export const getContainerBorderStyles = (borderRadius?: string) => {
  if (!borderRadius) return {};

  // Handle predefined radius strings
  switch (borderRadius) {
    case 'none':
      return {
        borderRadius: 0,
      };
    case 'sm':
      return {
        borderRadius: RadiusTokens.sm,
      };
    case 'md':
      return {
        borderRadius: RadiusTokens.md,
      };
    case 'lg':
      return {
        borderRadius: RadiusTokens.lg,
      };
    case 'xl':
      return {
        borderRadius: RadiusTokens.xl,
      };
    case 'full':
      return {
        borderRadius: 9999,
      };
    default:
      return {
        borderRadius: borderRadius,
      };
  }
};

/**
 * Get container shadow styles
 */
export const getContainerShadowStyles = (boxShadow?: string) => {
  if (!boxShadow) return {};

  // Handle predefined shadow strings
  switch (boxShadow) {
    case 'none':
      return {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
      };
    case 'sm':
      return {
        shadowColor: ColorTokens.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      };
    case 'md':
      return {
        shadowColor: ColorTokens.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
      };
    case 'lg':
      return {
        shadowColor: ColorTokens.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
      };
    case 'xl':
      return {
        shadowColor: ColorTokens.shadow,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 16,
      };
    default:
      return {};
  }
};

/**
 * Get container interactive styles
 */
export const getContainerInteractiveStyles = (interactive?: boolean, draggable?: boolean) => {
  const styles: any = {};

  if (interactive) {
    styles.cursor = 'pointer';
  }

  if (draggable) {
    styles.cursor = 'grab';
  }

  return styles;
};

/**
 * Get responsive container styles
 */
export const getResponsiveContainerStyles = (screenWidth: number) => {
  // Adjust container styles based on screen width
  if (screenWidth < 768) {
    return {
      padding: SpacingTokens.sm,
      margin: SpacingTokens.xs,
    };
  }

  return {};
};
