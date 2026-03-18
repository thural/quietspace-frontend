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
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * FlexContainer Native Styles
 *
 * Comprehensive styling system for flex container components
 * using React Native + Unistyles for native performance.
 */
export const flexContainerNativeStyles = StyleSheet.create({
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
    gap: SpacingTokens.xs,
  },

  /**
   * Gap styles - small
   */
  flexGapSm: {
    gap: SpacingTokens.sm,
  },

  /**
   * Gap styles - medium
   */
  flexGapMd: {
    gap: SpacingTokens.md,
  },

  /**
   * Gap styles - large
   */
  flexGapLg: {
    gap: SpacingTokens.lg,
  },

  /**
   * Gap styles - extra large
   */
  flexGapXl: {
    gap: SpacingTokens.xl,
  },

  /**
   * Padding styles - extra small
   */
  flexPaddingXs: {
    padding: SpacingTokens.xs,
  },

  /**
   * Padding styles - small
   */
  flexPaddingSm: {
    padding: SpacingTokens.sm,
  },

  /**
   * Padding styles - medium
   */
  flexPaddingMd: {
    padding: SpacingTokens.md,
  },

  /**
   * Padding styles - large
   */
  flexPaddingLg: {
    padding: SpacingTokens.lg,
  },

  /**
   * Padding styles - extra large
   */
  flexPaddingXl: {
    padding: SpacingTokens.xl,
  },

  /**
   * Margin styles - extra small
   */
  flexMarginXs: {
    margin: SpacingTokens.xs,
  },

  /**
   * Margin styles - small
   */
  flexMarginSm: {
    margin: SpacingTokens.sm,
  },

  /**
   * Margin styles - medium
   */
  flexMarginMd: {
    margin: SpacingTokens.md,
  },

  /**
   * Margin styles - large
   */
  flexMarginLg: {
    margin: SpacingTokens.lg,
  },

  /**
   * Margin styles - extra large
   */
  flexMarginXl: {
    margin: SpacingTokens.xl,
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
    borderColor: ColorTokens.primary,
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
    backgroundColor: ColorTokens.errorBackground,
    borderWidth: 1,
    borderColor: ColorTokens.error,
    borderRadius: RadiusTokens.md,
    padding: SpacingTokens.md,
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
export const getFlexGapStyles = (gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
  if (!gap) return {};

  if (typeof gap === 'string') {
    // Handle predefined gap strings
    switch (gap) {
      case 'xs':
        return {
          gap: SpacingTokens.xs,
        };
      case 'sm':
        return {
          gap: SpacingTokens.sm,
        };
      case 'md':
        return {
          gap: SpacingTokens.md,
        };
      case 'lg':
        return {
          gap: SpacingTokens.lg,
        };
      case 'xl':
        return {
          gap: SpacingTokens.xl,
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
export const getFlexPaddingStyles = (padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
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
 * Get margin styles
 */
export const getFlexMarginStyles = (margin?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string) => {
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
export const getFlexStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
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
 * Get responsive flex container styles
 */
export const getResponsiveFlexContainerStyles = (screenWidth: number) => {
  // Adjust flex container styles based on screen width
  if (screenWidth < 768) {
    return {
      padding: SpacingTokens.sm,
      margin: SpacingTokens.xs,
      gap: SpacingTokens.sm,
    };
  }

  return {};
};
