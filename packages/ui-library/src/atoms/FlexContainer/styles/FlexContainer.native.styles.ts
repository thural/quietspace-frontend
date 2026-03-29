/**
 * FlexContainer Native Styles
 *
 * React Native + Unistyles styles for FlexContainer component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * FlexContainer Native Styles
 *
 * Comprehensive styling system for flex container components
 * using React Native + Unistyles for native performance.
 */
export const flexContainerNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base flex container styles
   */
  flexContainerBase: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    flexWrap: 'nowrap' as any,
    justifyContent: 'flex-start' as any,
    alignItems: 'stretch' as any,
    padding: 0,
    margin: 0,
  },

  /**
   * Inline flex container styles
   */
  flexContainerInline: {
    display: 'inline-flex' as any,
  },

  /**
   * Flex direction styles - row
   */
  flexDirectionRow: {
    flexDirection: 'row' as any,
  },

  /**
   * Flex direction styles - row-reverse
   */
  flexDirectionRowReverse: {
    flexDirection: 'row-reverse' as any,
  },

  /**
   * Flex direction styles - column
   */
  flexDirectionColumn: {
    flexDirection: 'column' as any,
  },

  /**
   * Flex direction styles - column-reverse
   */
  flexDirectionColumnReverse: {
    flexDirection: 'column-reverse' as any,
  },

  /**
   * Flex wrap styles - nowrap
   */
  flexWrapNoWrap: {
    flexWrap: 'nowrap' as any,
  },

  /**
   * Flex wrap styles - wrap
   */
  flexWrapWrap: {
    flexWrap: 'wrap' as any,
  },

  /**
   * Flex wrap styles - wrap-reverse
   */
  flexWrapWrapReverse: {
    flexWrap: 'wrap-reverse' as any,
  },

  /**
   * Flex justify styles - flex-start
   */
  flexJustifyFlexStart: {
    justifyContent: 'flex-start' as any,
  },

  /**
   * Flex justify styles - flex-end
   */
  flexJustifyFlexEnd: {
    justifyContent: 'flex-end' as any,
  },

  /**
   * Flex justify styles - center
   */
  flexJustifyCenter: {
    justifyContent: 'center' as any,
  },

  /**
   * Flex justify styles - space-between
   */
  flexJustifySpaceBetween: {
    justifyContent: 'space-between' as any,
  },

  /**
   * Flex justify styles - space-around
   */
  flexJustifySpaceAround: {
    justifyContent: 'space-around' as any,
  },

  /**
   * Flex justify styles - space-evenly
   */
  flexJustifySpaceEvenly: {
    justifyContent: 'space-evenly' as any,
  },

  /**
   * Flex align styles - flex-start
   */
  flexAlignFlexStart: {
    alignItems: 'flex-start' as any,
  },

  /**
   * Flex align styles - flex-end
   */
  flexAlignFlexEnd: {
    alignItems: 'flex-end' as any,
  },

  /**
   * Flex align styles - center
   */
  flexAlignCenter: {
    alignItems: 'center' as any,
  },

  /**
   * Flex align styles - stretch
   */
  flexAlignStretch: {
    alignItems: 'stretch' as any,
  },

  /**
   * Flex align styles - baseline
   */
  flexAlignBaseline: {
    alignItems: 'baseline' as any,
  },

  /**
   * Gap styles - extra small
   */
  flexGapXs: {
    gap: theme.spacing.xs,
  },

  /**
   * Gap styles - small
   */
  flexGapSm: {
    gap: theme.spacing.sm,
  },

  /**
   * Gap styles - medium
   */
  flexGapMd: {
    gap: theme.spacing.md,
  },

  /**
   * Gap styles - large
   */
  flexGapLg: {
    gap: theme.spacing.lg,
  },

  /**
   * Gap styles - extra large
   */
  flexGapXl: {
    gap: theme.spacing.xl,
  },

  /**
   * Padding styles - extra small
   */
  flexPaddingXs: {
    padding: theme.spacing.xs,
  },

  /**
   * Padding styles - small
   */
  flexPaddingSm: {
    padding: theme.spacing.sm,
  },

  /**
   * Padding styles - medium
   */
  flexPaddingMd: {
    padding: theme.spacing.md,
  },

  /**
   * Padding styles - large
   */
  flexPaddingLg: {
    padding: theme.spacing.lg,
  },

  /**
   * Padding styles - extra large
   */
  flexPaddingXl: {
    padding: theme.spacing.xl,
  },

  /**
   * Margin styles - extra small
   */
  flexMarginXs: {
    margin: theme.spacing.xs,
  },

  /**
   * Margin styles - small
   */
  flexMarginSm: {
    margin: theme.spacing.sm,
  },

  /**
   * Margin styles - medium
   */
  flexMarginMd: {
    margin: theme.spacing.md,
  },

  /**
   * Margin styles - large
   */
  flexMarginLg: {
    margin: theme.spacing.lg,
  },

  /**
   * Margin styles - extra large
   */
  flexMarginXl: {
    margin: theme.spacing.xl,
  },

  /**
   * Interactive flex container styles
   */
  flexContainerInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hover state styles
   */
  flexContainerHovered: {
    opacity: 0.8,
  },

  /**
   * Focused state styles
   */
  flexContainerFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },

  /**
   * Disabled state styles
   */
  flexContainerDisabled: {
    opacity: 0.5,
  },

  /**
   * Error state styles
   */
  flexContainerError: {
    backgroundColor: theme.colors.errorBackground,
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },

  /**
   * Responsive flex container styles
   */
  flexContainerResponsive: {
    maxWidth: '100%',
  },
});

/**
 * Dynamic style generators for responsive flex container styling
 */

/**
 * Get flex direction styles
 */
export const getFlexDirectionStyles = (direction: 'row' | 'row-reverse' | 'column' | 'column-reverse' = 'row') => {
  switch (direction) {
    case 'row':
      return {
        flexDirection: 'row' as any,
      };
    case 'row-reverse':
      return {
        flexDirection: 'row-reverse' as any,
      };
    case 'column':
      return {
        flexDirection: 'column' as any,
      };
    case 'column-reverse':
      return {
        flexDirection: 'column-reverse' as any,
      };
    default:
      return {};
  }
};

/**
 * Get flex wrap styles
 */
export const getFlexWrapStyles = (flexWrap: 'nowrap' | 'wrap' | 'wrap-reverse' = 'nowrap') => {
  switch (flexWrap) {
    case 'nowrap':
      return {
        flexWrap: 'nowrap' as any,
      };
    case 'wrap':
      return {
        flexWrap: 'wrap' as any,
      };
    case 'wrap-reverse':
      return {
        flexWrap: 'wrap-reverse' as any,
      };
    default:
      return {};
  }
};

/**
 * Get flex justify styles
 */
export const getFlexJustifyStyles = (flexJustify: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly' = 'flex-start') => {
  switch (flexJustify) {
    case 'flex-start':
      return {
        justifyContent: 'flex-start' as any,
      };
    case 'flex-end':
      return {
        justifyContent: 'flex-end' as any,
      };
    case 'center':
      return {
        justifyContent: 'center' as any,
      };
    case 'space-between':
      return {
        justifyContent: 'space-between' as any,
      };
    case 'space-around':
      return {
        justifyContent: 'space-around' as any,
      };
    case 'space-evenly':
      return {
        justifyContent: 'space-evenly' as any,
      };
    default:
      return {};
  }
};

/**
 * Get flex align styles
 */
export const getFlexAlignStyles = (flexAlign: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline' = 'stretch') => {
  switch (flexAlign) {
    case 'flex-start':
      return {
        alignItems: 'flex-start' as any,
      };
    case 'flex-end':
      return {
        alignItems: 'flex-end' as any,
      };
    case 'center':
      return {
        alignItems: 'center' as any,
      };
    case 'stretch':
      return {
        alignItems: 'stretch' as any,
      };
    case 'baseline':
      return {
        alignItems: 'baseline' as any,
      };
    default:
      return {};
  }
};

/**
 * Get flex display styles
 */
export const getFlexDisplayStyles = (inline?: boolean) => {
  if (inline) {
    return {
      display: 'inline-flex' as any,
    };
  }

  return {
    display: 'flex' as any,
  };
};

/**
 * Get flex properties styles
 */
export const getFlexPropertiesStyles = (flexGrow?: number, flexShrink?: number, flexBasis?: string | number) => {
  const styles: any = {};

  if (flexGrow !== undefined) {
    styles.flexGrow = flexGrow;
  }

  if (flexShrink !== undefined) {
    styles.flexShrink = flexShrink;
  }

  if (flexBasis !== undefined) {
    styles.flexBasis = flexBasis;
  }

  return styles;
};

/**
 * Get flex align self styles
 */
export const getFlexAlignSelfStyles = (alignSelf: 'auto' | 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch' = 'auto') => {
  switch (alignSelf) {
    case 'auto':
      return {
        alignSelf: 'auto' as any,
      };
    case 'flex-start':
      return {
        alignSelf: 'flex-start' as any,
      };
    case 'flex-end':
      return {
        alignSelf: 'flex-end' as any,
      };
    case 'center':
      return {
        alignSelf: 'center' as any,
      };
    case 'baseline':
      return {
        alignSelf: 'baseline' as any,
      };
    case 'stretch':
      return {
        alignSelf: 'stretch' as any,
      };
    default:
      return {};
  }
};

/**
 * Get flex order styles
 */
export const getFlexOrderStyles = (order?: number) => {
  if (order !== undefined) {
    return {
      order: order,
    };
  }

  return {};
};

/**
 * Get gap styles
 */
export const getFlexGapStyles = (theme: ThemeTokens, gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
  if (!gap) return {};

  if (typeof gap === 'string') {
    // Handle predefined gap strings
    switch (gap) {
      case 'xs':
        return {
          gap: theme.spacing.xs,
        };
      case 'sm':
        return {
          gap: theme.spacing.sm,
        };
      case 'md':
        return {
          gap: theme.spacing.md,
        };
      case 'lg':
        return {
          gap: theme.spacing.lg,
        };
      case 'xl':
        return {
          gap: theme.spacing.xl,
        };
      default:
        return {
          gap: gap,
        };
    }
  }

  return {};
};

/**
 * Get padding styles
 */
export const getFlexPaddingStyles = (theme: ThemeTokens, padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
  if (!padding) return {};

  if (typeof padding === 'string') {
    // Handle predefined padding strings
    switch (padding) {
      case 'xs':
        return {
          padding: theme.spacing.xs,
        };
      case 'sm':
        return {
          padding: theme.spacing.sm,
        };
      case 'md':
        return {
          padding: theme.spacing.md,
        };
      case 'lg':
        return {
          padding: theme.spacing.lg,
        };
      case 'xl':
        return {
          padding: theme.spacing.xl,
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
 * Get margin styles
 */
export const getFlexMarginStyles = (theme: ThemeTokens, margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
  if (!margin) return {};

  if (typeof margin === 'string') {
    // Handle predefined margin strings
    switch (margin) {
      case 'xs':
        return {
          margin: theme.spacing.xs,
        };
      case 'sm':
        return {
          margin: theme.spacing.sm,
        };
      case 'md':
        return {
          margin: theme.spacing.md,
        };
      case 'lg':
        return {
          margin: theme.spacing.lg,
        };
      case 'xl':
        return {
          margin: theme.spacing.xl,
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
 * Get height constraint styles
 */
export const getFlexHeightStyles = (minHeight?: string | number, maxHeight?: string | number) => {
  const styles: any = {};

  if (minHeight !== undefined) {
    styles.minHeight = minHeight;
  }

  if (maxHeight !== undefined) {
    styles.maxHeight = maxHeight;
  }

  return styles;
};

/**
 * Get flex state styles
 */
export const getFlexStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = theme.colors.primary;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.backgroundColor = theme.colors.errorBackground;
    styles.borderWidth = 1;
    styles.borderColor = theme.colors.error;
    styles.borderRadius = theme.radius.md;
    styles.padding = theme.spacing.md;
  }

  return styles;
};

/**
 * Get responsive flex container styles
 */
export const getResponsiveFlexContainerStyles = (theme: ThemeTokens, screenWidth: number) => {
  // Adjust flex container styles based on screen width
  if (screenWidth < 768) {
    return {
      padding: theme.spacing.sm,
      margin: theme.spacing.xs,
      gap: theme.spacing.sm,
    };
  }

  return {};
};
