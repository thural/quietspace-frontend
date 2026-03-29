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
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Space Native Styles
 *
 * Comprehensive styling system for space components
 * using React Native + Unistyles for native performance.
 */
export const spaceNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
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
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
  },

  /**
   * Error state styles
   */
  spaceError: {
    borderColor: theme.colors.error,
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
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.colors.textSecondary,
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
export const getSpaceSpacingValue = (theme: ThemeTokens, size?: number | string): string => {
  if (typeof size === 'number') {
    return `${size}px`;
  }

  // Handle theme spacing tokens
  switch (size) {
    case 'xs':
      return `${theme.spacing.xs}px`;
    case 'sm':
      return `${theme.spacing.sm}px`;
    case 'md':
      return `${theme.spacing.md}px`;
    case 'lg':
      return `${theme.spacing.lg}px`;
    case 'xl':
      return `${theme.spacing.xl}px`;
    case '2xl':
      return `${theme.spacing.xxl}px`;
    case '3xl':
      return `${theme.spacing.xxxl}px`;
    case '4xl':
      return `${theme.spacing.xxxxl}px`;
    default:
      return `${size || theme.spacing.md}px`;
  }
};

/**
 * Get item spacing styles
 */
export const getSpaceItemStyles = (
  theme: ThemeTokens,
  index: number,
  totalItems: number,
  direction: 'horizontal' | 'vertical' | 'both' = 'horizontal',
  size?: number | string,
  split?: boolean
): any => {
  const styles: any = {};

  if (split && index > 0 && index < totalItems - 1) {
    styles.marginLeft = getSpaceSpacingValue(theme, size);
    if (direction === 'vertical') {
      styles.marginTop = getSpaceSpacingValue(theme, size);
    }
  } else if (split && index === 0) {
    if (direction === 'vertical') {
      styles.marginTop = getSpaceSpacingValue(theme, size);
    }
  } else if (split && index === totalItems - 1) {
    styles.marginLeft = getSpaceSpacingValue(theme, size);
    if (direction === 'vertical') {
      styles.marginTop = getSpaceSpacingValue(theme, size);
    }
  } else if (!split && index > 0) {
    if (direction === 'horizontal') {
      styles.marginLeft = getSpaceSpacingValue(theme, size);
    } else if (direction === 'vertical') {
      styles.marginTop = getSpaceSpacingValue(theme, size);
    } else {
      styles.marginLeft = getSpaceSpacingValue(theme, size);
      styles.marginTop = getSpaceSpacingValue(theme, size);
    }
  }

  return styles;
};

/**
 * Get split item styles
 */
export const getSpaceSplitItemStyles = (theme: ThemeTokens, direction: 'horizontal' | 'vertical' | 'both' = 'horizontal', size?: number | string) => {
  const spacingValue = getSpaceSpacingValue(theme, size);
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
  theme: ThemeTokens,
  direction: 'horizontal' | 'vertical' | 'both' = 'horizontal',
  wrap: boolean = false,
  align: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'center',
  justify: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' = 'start'
) => {
  const directionStyles = getSpaceDirectionStyles(theme, direction);
  const alignStyles = getSpaceAlignStyles(theme, align);
  const justifyStyles = getSpaceJustifyStyles(theme, justify);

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
export const getSpaceStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.borderWidth = 2;
    styles.borderColor = theme.colors.primary;
    styles.borderRadius = theme.radius.sm;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (hasError) {
    styles.borderColor = theme.colors.error;
    styles.borderWidth = 1;
  }

  return styles;
};

/**
 * Get responsive space styles
 */
export const getResponsiveSpaceStyles = (theme: ThemeTokens, screenWidth: number) => {
  // Adjust space styles based on screen width
  if (screenWidth < 768) {
    return {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.sm,
    };
  } else if (screenWidth < 1024) {
    return {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.md,
    };
  }

  return {};
};

/**
 * Get split text styles
 */
export const getSpaceSplitTextStyles = (theme: ThemeTokens) => {
  return {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.colors.textSecondary,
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
