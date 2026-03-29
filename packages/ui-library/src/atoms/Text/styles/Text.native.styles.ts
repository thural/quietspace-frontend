/**
 * Text Native Styles
 *
 * React Native + Unistyles styles for Text component with comprehensive
 * theming and responsive design for mobile platforms.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import { StyleSheet } from 'react-native-unistyles';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Text Native Styles
 *
 * Comprehensive styling system for text components
 * using React Native + Unistyles for native performance.
 */
export const textNativeStyles = (theme: ThemeTokens) => StyleSheet.create({
  /**
   * Base text styles
   */
  textBase: {
    color: theme.colors.textPrimary,
    fontFamily: theme.typography.fontFamilyPrimary,
    fontSize: theme.typography.fontSizeMd,
    fontWeight: '400',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0,
    margin: 0,
    padding: 0,
  },

  /**
   * Typography variant styles - h1
   */
  textH1: {
    fontSize: theme.typography.fontSize3xl,
    fontWeight: '700',
    lineHeight: theme.typography.lineHeightTight,
    letterSpacing: -0.5,
  },

  /**
   * Typography variant styles - h2
   */
  textH2: {
    fontSize: theme.typography.fontSize2xl,
    fontWeight: '600',
    lineHeight: theme.typography.lineHeightTight,
    letterSpacing: -0.25,
  },

  /**
   * Typography variant styles - h3
   */
  textH3: {
    fontSize: theme.typography.fontSizeXl,
    fontWeight: '600',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: -0.25,
  },

  /**
   * Typography variant styles - h4
   */
  textH4: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: '500',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0,
  },

  /**
   * Typography variant styles - h5
   */
  textH5: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: '500',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0,
  },

  /**
   * Typography variant styles - h6
   */
  textH6: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: '700',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0,
  },

  /**
   * Typography variant styles - body1
   */
  textBody1: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: '400',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0,
  },

  /**
   * Typography variant styles - body2
   */
  textBody2: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: '400',
    lineHeight: theme.typography.lineHeightRelaxed,
    letterSpacing: 0,
  },

  /**
   * Typography variant styles - caption
   */
  textCaption: {
    fontSize: theme.typography.fontSizeXs,
    fontWeight: '400',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0.25,
    color: theme.colors.textSecondary,
  },

  /**
   * Typography variant styles - overline
   */
  textOverline: {
    fontSize: theme.typography.fontSizeXs,
    fontWeight: '500',
    lineHeight: theme.typography.lineHeightMd,
    letterSpacing: 0.1,
    textTransform: 'uppercase',
    color: theme.colors.textSecondary,
  },

  /**
   * Font weight styles - thin
   */
  textThin: {
    fontWeight: '100',
  },

  /**
   * Font weight styles - light
   */
  textLight: {
    fontWeight: '300',
  },

  /**
   * Font weight styles - normal
   */
  textNormal: {
    fontWeight: '400',
  },

  /**
   * Font weight styles - medium
   */
  textMedium: {
    fontWeight: '500',
  },

  /**
   * Font weight styles - semibold
   */
  textSemibold: {
    fontWeight: '600',
  },

  /**
   * Font weight styles - bold
   */
  textBold: {
    fontWeight: '700',
  },

  /**
   * Font weight styles - extrabold
   */
  textExtrabold: {
    fontWeight: '800',
  },

  /**
   * Font weight styles - black
   */
  textBlack: {
    fontWeight: '900',
  },

  /**
   * Text alignment styles - left
   */
  textAlignLeft: {
    textAlign: 'left',
  },

  /**
   * Text alignment styles - center
   */
  textAlignCenter: {
    textAlign: 'center',
  },

  /**
   * Text alignment styles - right
   */
  textAlignRight: {
    textAlign: 'right',
  },

  /**
   * Text alignment styles - justify
   */
  textAlignJustify: {
    textAlign: 'justify',
  },

  /**
   * Text transform styles - none
   */
  textTransformNone: {
    textTransform: 'none',
  },

  /**
   * Text transform styles - capitalize
   */
  textTransformCapitalize: {
    textTransform: 'capitalize',
  },

  /**
   * Text transform styles - uppercase
   */
  textTransformUppercase: {
    textTransform: 'uppercase',
  },

  /**
   * Text transform styles - lowercase
   */
  textTransformLowercase: {
    textTransform: 'lowercase',
  },

  /**
   * Text decoration styles - none
   */
  textDecorationNone: {
    textDecorationLine: 'none',
  },

  /**
   * Text decoration styles - underline
   */
  textDecorationUnderline: {
    textDecorationLine: 'underline',
  },

  /**
   * Text decoration styles - overline
   */
  textDecorationOverline: {
    textDecorationLine: 'underline',
  },

  /**
   * Text decoration styles - line-through
   */
  textDecorationLineThrough: {
    textDecorationLine: 'line-through',
  },

  /**
   * Truncated text styles
   */
  textTruncated: {
    overflow: 'hidden',
  },

  /**
   * Interactive text styles
   */
  textInteractive: {
    cursor: 'pointer',
  },

  /**
   * Hover state styles
   */
  textHovered: {
    opacity: 0.8,
  },

  /**
   * Focused state styles
   */
  textFocused: {
    textDecorationLine: 'underline',
    textDecorationColor: theme.colors.primary,
  },

  /**
   * Disabled text styles
   */
  textDisabled: {
    opacity: 0.5,
  },

  /**
   * Loading text styles
   */
  textLoading: {
    opacity: 0.7,
  },

  /**
   * Color variant styles - primary
   */
  textPrimary: {
    color: theme.colors.primary,
  },

  /**
   * Color variant styles - secondary
   */
  textSecondary: {
    color: theme.colors.secondary,
  },

  /**
   * Color variant styles - success
   */
  textSuccess: {
    color: theme.colors.success,
  },

  /**
   * Color variant styles - warning
   */
  textWarning: {
    color: theme.colors.warning,
  },

  /**
   * Color variant styles - error
   */
  textError: {
    color: theme.colors.danger,
  },

  /**
   * Color variant styles - info
   */
  textInfo: {
    color: theme.colors.info,
  },

  /**
   * Color variant styles - muted
   */
  textMuted: {
    color: theme.colors.textMuted,
  },

  /**
   * Responsive text styles
   */
  textResponsive: {
    maxWidth: '100%',
  },
});

/**
 * Dynamic style generators for responsive text styling
 */

/**
 * Get text variant styles
 */
export const getTextVariantStyles = (theme: ThemeTokens, variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'overline' = 'body1') => {
  switch (variant) {
    case 'h1':
      return {
        fontSize: theme.typography.fontSize3xl,
        fontWeight: '700',
        lineHeight: theme.typography.lineHeightTight,
        letterSpacing: -0.5,
      };
    case 'h2':
      return {
        fontSize: theme.typography.fontSize2xl,
        fontWeight: '600',
        lineHeight: theme.typography.lineHeightTight,
        letterSpacing: -0.25,
      };
    case 'h3':
      return {
        fontSize: theme.typography.fontSizeXl,
        fontWeight: '600',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: -0.25,
      };
    case 'h4':
      return {
        fontSize: theme.typography.fontSizeLg,
        fontWeight: '500',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: 0,
      };
    case 'h5':
      return {
        fontSize: theme.typography.fontSizeMd,
        fontWeight: '500',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: 0,
      };
    case 'h6':
      return {
        fontSize: theme.typography.fontSizeMd,
        fontWeight: '700',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: 0,
      };
    case 'body2':
      return {
        fontSize: theme.typography.fontSizeSm,
        fontWeight: '400',
        lineHeight: theme.typography.lineHeightRelaxed,
        letterSpacing: 0,
      };
    case 'caption':
      return {
        fontSize: theme.typography.fontSizeXs,
        fontWeight: '400',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: 0.25,
        color: theme.colors.textSecondary,
      };
    case 'overline':
      return {
        fontSize: theme.typography.fontSizeXs,
        fontWeight: '500',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: 0.1,
        textTransform: 'uppercase',
        color: theme.colors.textSecondary,
      };
    case 'body1':
    default:
      return {
        fontSize: theme.typography.fontSizeMd,
        fontWeight: '400',
        lineHeight: theme.typography.lineHeightMd,
        letterSpacing: 0,
      };
  }
};

/**
 * Get font weight styles
 */
export const getFontWeightStyles = (theme: ThemeTokens, weight: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black' = 'normal') => {
  switch (weight) {
    case 'thin':
      return { fontWeight: '100' };
    case 'light':
      return { fontWeight: '300' };
    case 'normal':
      return { fontWeight: '400' };
    case 'medium':
      return { fontWeight: '500' };
    case 'semibold':
      return { fontWeight: '600' };
    case 'bold':
      return { fontWeight: '700' };
    case 'extrabold':
      return { fontWeight: '800' };
    case 'black':
      return { fontWeight: '900' };
    default:
      return {};
  }
};

/**
 * Get text alignment styles
 */
export const getTextAlignmentStyles = (textAlign: 'left' | 'center' | 'right' | 'justify' = 'left') => {
  return {
    textAlign: textAlign as any,
  };
};

/**
 * Get text transform styles
 */
export const getTextTransformStyles = (textTransform: 'none' | 'capitalize' | 'uppercase' | 'lowercase' = 'none') => {
  return {
    textTransform: textTransform as any,
  };
};

/**
 * Get text decoration styles
 */
export const getTextDecorationStyles = (textDecoration: 'none' | 'underline' | 'overline' | 'line-through' = 'none') => {
  return {
    textDecorationLine: textDecoration === 'none' ? 'none' : textDecoration as any,
  };
};

/**
 * Get text size styles
 */
export const getFontSizeStyles = (theme: ThemeTokens, size?: number | string) => {
  if (!size) return {};

  if (typeof size === 'number') {
    return {
      fontSize: size,
    };
  }

  // Handle predefined size strings
  switch (size) {
    case 'xs':
      return {
        fontSize: theme.typography.fontSizeXs,
      };
    case 'sm':
      return {
        fontSize: theme.typography.fontSizeSm,
      };
    case 'md':
      return {
        fontSize: theme.typography.fontSizeMd,
      };
    case 'lg':
      return {
        fontSize: theme.typography.fontSizeLg,
      };
    case 'xl':
      return {
        fontSize: theme.typography.fontSizeXl,
      };
    case '2xl':
      return {
        fontSize: theme.typography.fontSize2xl,
      };
    case '3xl':
      return {
        fontSize: theme.typography.fontSize3xl,
      };
    default:
      return {
        fontSize: size,
      };
  }
};

/**
 * Get line height styles
 */
export const getLineHeightStyles = (theme: ThemeTokens, lineHeight?: number | string) => {
  if (!lineHeight) return {};

  if (typeof lineHeight === 'number') {
    return {
      lineHeight: lineHeight,
    };
  }

  // Handle predefined line height strings
  switch (lineHeight) {
    case 'tight':
      return {
        lineHeight: theme.typography.lineHeightTight,
      };
    case 'normal':
      return {
        lineHeight: theme.typography.lineHeightMd,
      };
    case 'relaxed':
      return {
        lineHeight: theme.typography.lineHeightRelaxed,
      };
    default:
      return {
        lineHeight: lineHeight,
      };
  }
};

/**
 * Get letter spacing styles
 */
export const getLetterSpacingStyles = (theme: ThemeTokens, letterSpacing?: number | string) => {
  if (!letterSpacing) return {};

  if (typeof letterSpacing === 'number') {
    return {
      letterSpacing: letterSpacing,
    };
  }

  return {
    letterSpacing: letterSpacing,
  };
};

/**
 * Get text truncation styles
 */
export const getTextTruncationStyles = (truncate?: 'end' | 'start' | boolean, lineClamp?: number) => {
  const styles: any = {};

  if (truncate) {
    styles.overflow = 'hidden';

    if (typeof truncate === 'string') {
      // React Native doesn't support text-overflow directly
      // We'll handle truncation at the component level
    } else {
      styles.overflow = 'hidden';
    }
  }

  if (lineClamp) {
    // React Native doesn't support line-clamp directly
    // We'll handle this at the component level with numberOfLines
    styles.numberOfLines = lineClamp;
  }

  return styles;
};

/**
 * Get text state styles
 */
export const getTextStateStyles = (theme: ThemeTokens, hovered?: boolean, focused?: boolean, disabled?: boolean, loading?: boolean) => {
  const styles: any = {};

  if (hovered) {
    styles.opacity = 0.8;
  }

  if (focused) {
    styles.textDecorationLine = 'underline';
    styles.textDecorationColor = theme.colors.primary;
  }

  if (disabled) {
    styles.opacity = 0.5;
  }

  if (loading) {
    styles.opacity = 0.7;
  }

  return styles;
};

/**
 * Get color styles
 */
export const getColorStyles = (theme: ThemeTokens, color?: string) => {
  if (!color) return {};

  // Handle predefined color strings
  switch (color) {
    case 'primary':
      return {
        color: theme.colors.primary,
      };
    case 'secondary':
      return {
        color: theme.colors.secondary,
      };
    case 'success':
      return {
        color: theme.colors.success,
      };
    case 'warning':
      return {
        color: theme.colors.warning,
      };
    case 'error':
      return {
        color: theme.colors.danger,
      };
    case 'info':
      return {
        color: theme.colors.info,
      };
    case 'muted':
      return {
        color: theme.colors.textMuted,
      };
    case 'text':
    default:
      return {
        color: theme.colors.textPrimary,
      };
  }
};

/**
 * Get responsive text styles
 */
export const getResponsiveTextStyles = (theme: ThemeTokens, screenWidth: number) => {
  // Adjust font sizes based on screen width
  if (screenWidth < 768) {
    return {
      fontSize: theme.typography.fontSizeSm,
    };
  }

  return {};
};

/**
 * Get font family styles
 */
export const getFontFamilyStyles = (theme: ThemeTokens, fontFamily?: string) => {
  if (!fontFamily) return {};

  // Handle predefined font family strings
  switch (fontFamily) {
    case 'primary':
      return {
        fontFamily: theme.typography.fontFamilyPrimary,
      };
    case 'secondary':
      return {
        fontFamily: theme.typography.fontFamilySecondary,
      };
    case 'mono':
      return {
        fontFamily: theme.typography.fontFamilyMono,
      };
    default:
      return {
        fontFamily: fontFamily,
      };
  }
};
