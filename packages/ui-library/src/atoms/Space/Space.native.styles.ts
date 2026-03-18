/**
 * Space Native Styles
 *
 * React Native + Unistyles styles for Space component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../../shared/themes/tokens';

/**
 * Space Native Styles
 *
 * Comprehensive styling system for space components
 * using React Native + Unistyles for native performance.
 */
export const spaceNativeStyles = StyleSheet.create({
  /**
   * Base space container styles
   */
  spaceContainer: {
    display: 'flex' as any,
    flexDirection: 'row' as any,
    alignItems: 'center',
    justifyContent: 'flex-start' as any,
  },

  /**
   * Horizontal space container styles
   */
  spaceHorizontal: {
    flexDirection: 'row' as any,
  },

  /**
   * Vertical space container styles
   */
  spaceVertical: {
    flexDirection: 'column' as any,
  },

  /**
   * Both directions space container styles
   */
  spaceBoth: {
    flexDirection: 'row' as any,
    flexWrap: 'wrap' as any,
  },

  /**
   * Space item wrapper styles
   */
  spaceItem: {
    display: 'flex' as any,
    alignItems: 'center',
  },

  /**
   * Align start styles
   */
  spaceAlignStart: {
    alignItems: 'flex-start' as any,
  },

  /**
   * Align center styles
   */
  spaceAlignCenter: {
    alignItems: 'center' as any,
  },

  /**
   * Align end styles
   */
  spaceAlignEnd: {
    alignItems: 'flex-end' as any,
  },

  /**
   * Align stretch styles
   */
  spaceAlignStretch: {
    alignItems: 'stretch' as any,
  },

  /**
   * Align baseline styles
   */
  spaceAlignBaseline: {
    alignItems: 'baseline' as any,
  },

  /**
   * Justify start styles
   */
  spaceJustifyStart: {
    justifyContent: 'flex-start' as any,
  },

  /**
   * Justify center styles
   */
  spaceJustifyCenter: {
    justifyContent: 'center' as any,
  },

  /**
   * Justify end styles
   */
  spaceJustifyEnd: {
    justifyContent: 'flex-end' as any,
  },

  /**
   * Justify between styles
   */
  spaceJustifyBetween: {
    justifyContent: 'space-between' as any,
  },

  /**
   * Justify around styles
   */
  spaceJustifyAround: {
    justifyContent: 'space-around' as any,
  },

  /**
   * Justify evenly styles
   */
  spaceJustifyEvenly: {
    justifyContent: 'space-evenly' as any,
  },

  /**
   * Wrap enabled styles
   */
  spaceWrap: {
    flexWrap: 'wrap' as any,
  },

  /**
   * Interactive space styles
   */
  spaceInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hover state styles
   */
  spaceHovered: {
    opacity: 0.8,
  },

  /**
   * Focused state styles
   */
  spaceFocused: {
    borderWidth: 2,
    borderColor: ColorTokens.primary,
    borderRadius: RadiusTokens.sm,
  },

  /**
   * Error state styles
   */
  spaceError: {
    borderColor: ColorTokens.error,
    borderWidth: 1,
  },

  /**
   * Disabled state styles
   */
  spaceDisabled: {
    opacity: 0.5,
  },

  /**
   * Responsive space styles
   */
  spaceResponsive: {
    maxWidth: '100%',
  },

  /**
   * Split item styles
   */
  spaceSplitItem: {
    display: 'flex' as any,
    alignItems: 'center',
  },

  /**
   * Split text styles
   */
  spaceSplitText: {
    fontSize: TypographyTokens.bodySmall.fontSize,
    color: ColorTokens.textSecondary,
    textAlign: 'center',
  },
});

/**
 * Dynamic style generators for responsive space styling
 */

/**
 * Get direction styles
 */
export const getSpaceDirectionStyles = (direction: 'horizontal' | 'vertical' | 'both' = 'horizontal') => {
  switch (direction) {
    case 'horizontal':
      return {
        flexDirection: 'row' as any,
        alignItems: 'center',
        justifyContent: 'flex-start' as any,
      };
    case 'vertical':
      return {
        flexDirection: 'column' as any,
        alignItems: 'center',
        justifyContent: 'flex-start' as any,
      };
    case 'both':
      return {
        flexDirection: 'row' as any,
        flexWrap: 'wrap' as any,
        alignItems: 'center',
        justifyContent: 'flex-start' as any,
      };
    default:
      return {};
  }
};

/**
 * Get align styles
 */
export const getSpaceAlignStyles = (align: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'center') => {
  switch (align) {
    case 'start':
      return {
        alignItems: 'flex-start' as any,
      };
    case 'center':
      return {
        alignItems: 'center' as any,
      };
    case 'end':
      return {
        alignItems: 'flex-end' as any,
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
 * Get justify styles
 */
export const getSpaceJustifyStyles = (justify: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' = 'start') => {
  switch (justify) {
    case 'start':
      return {
        justifyContent: 'flex-start' as any,
      };
    case 'center':
      return {
        justifyContent: 'center' as any,
      };
    case 'end':
      return {
        justifyContent: 'flex-end' as any,
      };
    case 'between':
      return {
        justifyContent: 'space-between' as any,
      };
    case 'around':
      return {
        justifyContent: 'space-around' as any,
      };
    case 'evenly':
      return {
        justifyContent: 'space-evenly' as any,
      };
    default:
      return {};
  }
};

/**
 * Get spacing value
 */
export const getSpaceSpacingValue = (size?: number | string): string => {
  if (typeof size === 'number') {
    return `${size}px`;
  }

  // Handle theme spacing tokens
  switch (size) {
    case 'xs':
      return `${SpacingTokens.xs}px`;
    case 'sm':
      return `${SpacingTokens.sm}px`;
    case 'md':
      return `${SpacingTokens.md}px`;
    case 'lg':
      return `${SpacingTokens.lg}px`;
    case 'xl':
      return `${SpacingTokens.xl}px`;
    case '2xl':
      return `${SpacingTokens.xxl}px`;
    case '3xl':
      return `${SpacingTokens.xxxl}px`;
    case '4xl':
      return `${SpacingTokens.xxxxl}px`;
    default:
      return `${size || SpacingTokens.md}px`;
  }
};

/**
 * Get item spacing styles
 */
export const getSpaceItemStyles = (
  index: number,
  totalItems: number,
  direction: 'horizontal' | 'vertical' | 'both' = 'horizontal',
  size?: number | string
) => {
  const spacingValue = getSpaceSpacingValue(size);
  const styles: any = {};

  // Direction-based margin handling
  if (direction === 'horizontal') {
    if (index > 0) {
      styles.marginLeft = spacingValue;
    }
  } else if (direction === 'vertical') {
    if (index > 0) {
      styles.marginTop = spacingValue;
    }
  } else {
    // both - add margin on both sides except first and last
    if (index > 0) {
      styles.marginLeft = spacingValue;
    }
    if (index < totalItems - 1) {
      styles.marginRight = spacingValue;
    }
  }

  return styles;
};

/**
 * Get split item styles
 */
export const getSpaceSplitItemStyles = (direction: 'horizontal' | 'vertical' | 'both' = 'horizontal', size?: number | string) => {
  const spacingValue = getSpaceSpacingValue(size);
  const styles: any = {
    display: 'flex' as any,
    alignItems: 'center',
  };

  if (direction === 'horizontal') {
    styles.marginLeft = spacingValue;
  } else {
    styles.marginTop = spacingValue;
  }

  return styles;
};

/**
 * Get container styles
 */
export const getSpaceContainerStyles = (
  direction: 'horizontal' | 'vertical' | 'both' = 'horizontal',
  wrap: boolean = false,
  align: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'center',
  justify: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' = 'start'
) => {
  const directionStyles = getSpaceDirectionStyles(direction);
  const alignStyles = getSpaceAlignStyles(align);
  const justifyStyles = getSpaceJustifyStyles(justify);

  const styles: any = {
    display: 'flex' as any,
    ...directionStyles,
    ...alignStyles,
    ...justifyStyles,
  };

  // Add wrap if enabled
  if (wrap || direction === 'both') {
    styles.flexWrap = 'wrap' as any;
  }

  return styles;
};

/**
 * Get state styles
 */
export const getSpaceStateStyles = (hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = ColorTokens.primary;
    styles.borderRadius = RadiusTokens.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = ColorTokens.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get responsive space styles
 */
export const getResponsiveSpaceStyles = (screenWidth: number) => {
  // Adjust space styles based on screen width
  if (screenWidth < 768) {
    return {
      paddingHorizontal: SpacingTokens.sm,
      paddingVertical: SpacingTokens.sm,
    };
  } else if (screenWidth < 1024) {
    return {
      paddingHorizontal: SpacingTokens.md,
      paddingVertical: SpacingTokens.md,
    };
  }

  return {};
};

/**
 * Get split text styles
 */
export const getSpaceSplitTextStyles = () => {
  return {
    fontSize: TypographyTokens.bodySmall.fontSize,
    color: ColorTokens.textSecondary,
    textAlign: 'center' as any,
  };
};

/**
 * Get wrap styles
 */
export const getSpaceWrapStyles = (wrap: boolean = false) => {
  if (wrap) {
    return {
      flexWrap: 'wrap' as any,
    };
  }

  return {};
};

/**
 * Get both direction styles (special case for both directions)
 */
export const getSpaceBothDirectionStyles = (size?: number | string) => {
  const spacingValue = getSpaceSpacingValue(size);
  
  return {
    flexDirection: 'row' as any,
    flexWrap: 'wrap' as any,
    alignItems: 'center' as any,
    justifyContent: 'flex-start' as any,
    // Add some spacing between wrapped items
    marginHorizontal: spacingValue,
    marginVertical: spacingValue,
  };
};
