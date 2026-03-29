/**
 * Divider Native Styles
 *
 * React Native + Unistyles styles for Divider component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Divider Native Styles
 *
 * Comprehensive styling system for divider components
 * using React Native + Unistyles for native performance.
 */
export const dividerNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base divider styles
   */
  dividerBase: {
    backgroundColor: 'transparent',
    flexShrink: 0,
  },

  /**
   * Horizontal divider styles
   */
  dividerHorizontal: {
    width: '100%',
    height: 0,
    borderTopWidth: 1,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },

  /**
   * Vertical divider styles
   */
  dividerVertical: {
    width: 0,
    height: '100%',
    borderLeftWidth: 1,
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },

  /**
   * Divider variant styles - solid
   */
  dividerVariantSolid: {
    borderStyle: 'solid' as any,
  },

  /**
   * Divider variant styles - dashed
   */
  dividerVariantDashed: {
    borderStyle: 'dashed' as any,
  },

  /**
   * Divider variant styles - dotted
   */
  dividerVariantDotted: {
    borderStyle: 'dotted' as any,
  },

  /**
   * Divider variant styles - double
   */
  dividerVariantDouble: {
    borderStyle: 'double' as any,
  },

  /**
   * Divider size styles - small
   */
  dividerSizeSm: {
    marginHorizontal: 0,
    marginVertical: theme.spacing.sm,
  },

  /**
   * Divider size styles - medium
   */
  dividerSizeMd: {
    marginHorizontal: 0,
    marginVertical: theme.spacing.md,
  },

  /**
   * Divider size styles - large
   */
  dividerSizeLg: {
    marginHorizontal: 0,
    marginVertical: theme.spacing.lg,
  },

  /**
   * Container styles for labeled dividers
   */
  dividerContainer: {
    display: 'flex' as any,
    alignItems: 'center',
  },

  /**
   * Horizontal container styles
   */
  dividerContainerHorizontal: {
    width: '100%',
  },

  /**
   * Vertical container styles
   */
  dividerContainerVertical: {
    height: '100%',
  },

  /**
   * Label container styles
   */
  dividerLabelContainer: {
    display: 'flex' as any,
    alignItems: 'center',
    width: '100%',
  },

  /**
   * Label container horizontal styles
   */
  dividerLabelContainerHorizontal: {
    flexDirection: 'row' as any,
  },

  /**
   * Label container vertical styles
   */
  dividerLabelContainerVertical: {
    flexDirection: 'column' as any,
  },

  /**
   * Label position styles - left
   */
  dividerLabelPositionLeft: {
    justifyContent: 'flex-start' as any,
  },

  /**
   * Label position styles - center
   */
  dividerLabelPositionCenter: {
    justifyContent: 'center' as any,
  },

  /**
   * Label position styles - right
   */
  dividerLabelPositionRight: {
    justifyContent: 'flex-end' as any,
  },

  /**
   * Label position styles - top
   */
  dividerLabelPositionTop: {
    justifyContent: 'flex-start' as any,
  },

  /**
   * Label position styles - bottom
   */
  dividerLabelPositionBottom: {
    justifyContent: 'flex-end' as any,
  },

  /**
   * Label styles
   */
  dividerLabel: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    zIndex: 1,
  },

  /**
   * Label text styles
   */
  dividerLabelText: {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },

  /**
   * Label text vertical styles
   */
  dividerLabelTextVertical: {
    writingMode: 'vertical-rl' as any,
  },

  /**
   * Line styles
   */
  dividerLine: {
    flex: 1,
  },

  /**
   * Interactive divider styles
   */
  dividerInteractive: {
    cursor: 'pointer' as any,
  },

  /**
   * Hover state styles
   */
  dividerHovered: {
    opacity: 0.8,
  },

  /**
   * Focused state styles
   */
  dividerFocused: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },

  /**
   * Error state styles
   */
  dividerError: {
    borderColor: theme.colors.error,
  },

  /**
   * Disabled state styles
   */
  dividerDisabled: {
    opacity: 0.5,
  },

  /**
   * Responsive divider styles
   */
  dividerResponsive: {
    maxWidth: '100%',
  },
});

/**
 * Dynamic style generators for responsive divider styling
 */

/**
 * Get orientation styles
 */
export const getDividerOrientationStyles = (orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  switch (orientation) {
    case 'horizontal':
      return {
        width: '100%',
        height: 0,
        borderTopWidth: 1,
        borderLeftWidth: 0,
        borderRightWidth: 0,
        borderBottomWidth: 0,
      };
    case 'vertical':
      return {
        width: 0,
        height: '100%',
        borderLeftWidth: 1,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderBottomWidth: 0,
      };
    default:
      return {};
  }
};

/**
 * Get variant styles
 */
export const getDividerVariantStyles = (variant: 'solid' | 'dashed' | 'dotted' | 'double' = 'solid') => {
  switch (variant) {
    case 'solid':
      return {
        borderStyle: 'solid' as any,
      };
    case 'dashed':
      return {
        borderStyle: 'dashed' as any,
      };
    case 'dotted':
      return {
        borderStyle: 'dotted' as any,
      };
    case 'double':
      return {
        borderStyle: 'double' as any,
      };
    default:
      return {};
  }
};

/**
 * Get size styles
 */
export const getDividerSizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md', orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  switch (size) {
    case 'sm':
      return orientation === 'horizontal'
        ? { marginVertical: theme.spacing.sm, marginHorizontal: 0 }
        : { marginHorizontal: theme.spacing.sm, marginVertical: 0 };
    case 'md':
      return orientation === 'horizontal'
        ? { marginVertical: theme.spacing.md, marginHorizontal: 0 }
        : { marginHorizontal: theme.spacing.md, marginVertical: 0 };
    case 'lg':
      return orientation === 'horizontal'
        ? { marginVertical: theme.spacing.lg, marginHorizontal: 0 }
        : { marginHorizontal: theme.spacing.lg, marginVertical: 0 };
    default:
      return {};
  }
};

/**
 * Get thickness styles
 */
export const getDividerThicknessStyles = (thickness?: number, orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  if (!thickness) return {};

  if (orientation === 'horizontal') {
    return {
      borderTopWidth: thickness,
    };
  } else {
    return {
      borderLeftWidth: thickness,
    };
  }
};

/**
 * Get color styles
 */
export const getDividerColorStyles = (color?: string) => {
  if (!color) return {};

  return {
    borderColor: color,
  };
};

/**
 * Get length styles
 */
export const getDividerLengthStyles = (length?: string | number, orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  if (!length) return {};

  if (typeof length === 'number') {
    if (orientation === 'horizontal') {
      return {
        width: length,
      };
    } else {
      return {
        height: length,
      };
    }
  } else {
    if (orientation === 'horizontal') {
      return {
        width: length,
      };
    } else {
      return {
        height: length,
      };
    }
  }
};

/**
 * Get container styles
 */
export const getDividerContainerStyles = (orientation: 'horizontal' | 'vertical' = 'horizontal', length?: string | number) => {
  const styles: any = {
    display: 'flex' as any,
    alignItems: 'center',
  };

  if (orientation === 'horizontal') {
    styles.width = '100%';
    styles.height = 'auto';
  } else {
    styles.width = 'auto';
    styles.height = '100%';
  }

  // Apply length if specified
  const lengthStyles = getDividerLengthStyles(length, orientation);
  Object.assign(styles, lengthStyles);

  return styles;
};

/**
 * Get label container styles
 */
export const getDividerLabelContainerStyles = (orientation: 'horizontal' | 'vertical' = 'horizontal', labelPosition: 'center' | 'left' | 'right' | 'top' | 'bottom' = 'center') => {
  const styles: any = {
    display: 'flex' as any,
    alignItems: 'center',
    width: '100%',
  };

  if (orientation === 'horizontal') {
    styles.flexDirection = 'row' as any;

    switch (labelPosition) {
      case 'left':
        styles.justifyContent = 'flex-start' as any;
        break;
      case 'center':
        styles.justifyContent = 'center' as any;
        break;
      case 'right':
        styles.justifyContent = 'flex-end' as any;
        break;
    }
  } else {
    styles.flexDirection = 'column' as any;
    styles.height = '100%';

    switch (labelPosition) {
      case 'top':
        styles.justifyContent = 'flex-start' as any;
        break;
      case 'center':
        styles.justifyContent = 'center' as any;
        break;
      case 'bottom':
        styles.justifyContent = 'flex-end' as any;
        break;
    }
  }

  return styles;
};

/**
 * Get label styles
 */
export const getDividerLabelStyles = (theme: ThemeTokens, orientation: 'horizontal' | 'vertical' = 'horizontal', labelSpacing?: string | number) => {
  const spacing = labelSpacing || theme.spacing.md;

  const styles: any = {
    padding: orientation === 'horizontal'
      ? `0 ${spacing}`
      : `${spacing} 0`,
    backgroundColor: theme.colors.background,
    zIndex: 1,
  };

  return styles;
};

/**
 * Get label text styles
 */
export const getDividerLabelTextStyles = (theme: ThemeTokens, orientation: 'horizontal' | 'vertical' = 'horizontal') => {
  const styles: any = {
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  };

  if (orientation === 'vertical') {
    styles.writingMode = 'vertical-rl' as any;
  }

  return styles;
};

/**
 * Get line styles
 */
export const getDividerLineStyles = (hasLabel: boolean = false, orientation: 'horizontal' | 'vertical' = 'horizontal', labelPosition: 'center' | 'left' | 'right' | 'top' | 'bottom' = 'center') => {
  const styles: any = {
    flex: hasLabel ? 1 : 'none',
  };

  // Adjust margins for label positioning
  if (hasLabel && orientation === 'horizontal') {
    if (labelPosition === 'left') {
      styles.marginLeft = 0;
    } else if (labelPosition === 'right') {
      styles.marginRight = 0;
    }
  }

  return styles;
};

/**
 * Get state styles
 */
export const getDividerStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, hasError?: boolean) => {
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
    styles.borderColor = theme.colors.error;
  }

  return styles;
};

/**
 * Get responsive divider styles
 */
export const getResponsiveDividerStyles = (theme: ThemeTokens, screenWidth: number) => {
  // Adjust divider styles based on screen width
  if (screenWidth < 768) {
    return {
      marginVertical: theme.spacing.sm,
      marginHorizontal: 0,
    };
  }

  return {};
};
