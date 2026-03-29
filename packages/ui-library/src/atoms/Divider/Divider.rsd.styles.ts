/**
 * Divider Consolidated RSD Styles
 *
 * Consolidated React Strict DOM styles using css.create with library-agnostic tokens.
 * Merges universal styles from both native and RSD implementations.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ThemeTokens from core theming for universal styling.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create consolidated RSD styles for Divider component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base divider styles (consolidated from native + RSD)
  dividerBase: {
    backgroundColor: 'transparent',
    outline: 'none',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },

  // Orientation variants (consolidated from native + RSD)
  dividerHorizontal: {
    width: '100%',
    height: 0,
    borderTopWidth: '1px',
    borderBottomWidth: '0',
    borderLeftWidth: '0',
    borderRightWidth: '0',
  },

  dividerVertical: {
    width: 0,
    height: '100%',
    borderTopWidth: '0',
    borderBottomWidth: '0',
    borderLeftWidth: '1px',
    borderRightWidth: '0',
  },

  // Variant styles (consolidated from native + RSD)
  dividerVariantSolid: {
    borderStyle: 'solid',
  },

  dividerVariantDashed: {
    borderStyle: 'dashed',
  },

  dividerVariantDotted: {
    borderStyle: 'dotted',
  },

  dividerVariantDouble: {
    borderStyle: 'double',
  },

  // Size variants (consolidated from native + RSD)
  dividerSizeSm: {
    marginHorizontal: '0',
    marginVertical: theme.spacing.sm + "px",
  },

  dividerSizeMd: {
    marginHorizontal: '0',
    marginVertical: theme.spacing.md + "px",
  },

  dividerSizeLg: {
    marginHorizontal: '0',
    marginVertical: theme.spacing.lg + "px",
  },

  // Container styles for labeled dividers (consolidated from native + RSD)
  dividerContainer: {
    display: 'flex',
    alignItems: 'center',
  },

  dividerContainerHorizontal: {
    width: '100%',
    height: 'auto',
  },

  dividerContainerVertical: {
    width: 'auto',
    height: '100%',
  },

  // Label container styles (consolidated from native + RSD)
  dividerLabelContainer: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },

  dividerLabelContainerHorizontal: {
    flexDirection: 'row',
  },

  dividerLabelContainerVertical: {
    flexDirection: 'column',
    height: '100%',
  },

  // Label position styles (consolidated from native + RSD)
  dividerLabelPositionLeft: {
    justifyContent: 'flex-start',
  },

  dividerLabelPositionCenter: {
    justifyContent: 'center',
  },

  dividerLabelPositionRight: {
    justifyContent: 'flex-end',
  },

  dividerLabelPositionTop: {
    justifyContent: 'flex-start',
  },

  dividerLabelPositionBottom: {
    justifyContent: 'flex-end',
  },

  // Label styles (consolidated from native + RSD)
  dividerLabel: {
    padding: theme.spacing.md + "px",
    backgroundColor: theme.colors.background,
    zIndex: '1',
    fontSize: theme.typography.fontSizeSm + "px",
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.fontWeightMedium,
    whiteSpace: 'nowrap',
  },

  dividerLabelTextVertical: {
    writingMode: 'vertical-rl',
  },

  // Line styles (consolidated from native + RSD)
  dividerLine: {
    flex: '1',
  },

  // Interactive states (consolidated from native + RSD)
  dividerInteractive: {
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  dividerHovered: {
    opacity: '0.8',
  },

  dividerFocused: {
    borderWidth: '2px',
    borderColor: theme.colors.primary,
  },

  dividerError: {
    borderColor: theme.colors.error,
  },

  dividerDisabled: {
    opacity: '0.5',
  },

  // Thickness variants (consolidated from native + RSD)
  dividerThickness1: {
    borderWidth: '1px',
  },

  dividerThickness2: {
    borderWidth: '2px',
  },

  dividerThickness3: {
    borderWidth: '3px',
  },

  dividerThickness4: {
    borderWidth: '4px',
  },

  // Color variants (consolidated from native + RSD)
  dividerPrimary: {
    borderColor: theme.colors.primary,
  },

  dividerSecondary: {
    borderColor: theme.colors.secondary,
  },

  dividerSuccess: {
    borderColor: theme.colors.success,
  },

  dividerWarning: {
    borderColor: theme.colors.warning,
  },

  dividerInfo: {
    borderColor: theme.colors.info,
  },

  dividerLight: {
    borderColor: theme.colors.border,
  },

  dividerMedium: {
    borderColor: theme.colors.border,
  },

  dividerDark: {
    borderColor: theme.colors.border,
  },

  // Responsive styles (consolidated from native + RSD)
  dividerResponsive: {
    maxWidth: '100%',
    '@media (max-width: 640px)': {
      marginVertical: theme.spacing.sm + "px",
      marginHorizontal: '0',
      borderWidth: '1px',
    },
  },

  // Text utilities (consolidated from native + RSD)
  dividerTextLeft: {
    textAlign: 'left',
  },

  dividerTextCenter: {
    textAlign: 'center',
  },

  dividerTextRight: {
    textAlign: 'right',
  },

  dividerTextJustify: {
    textAlign: 'justify',
  },

  // Display utilities (consolidated from native + RSD)
  dividerBlock: {
    display: 'block',
  },

  dividerInline: {
    display: 'inline',
  },

  dividerInlineBlock: {
    display: 'inline-block',
  },

  dividerFlex: {
    display: 'flex',
  },

  dividerInlineFlex: {
    display: 'inline-flex',
  },

  dividerHidden: {
    display: 'none',
  },

  // Position utilities (consolidated from native + RSD)
  dividerRelative: {
    position: 'relative',
  },

  dividerAbsolute: {
    position: 'absolute',
  },

  dividerFixed: {
    position: 'fixed',
  },

  dividerSticky: {
    position: 'sticky',
  },

  dividerStatic: {
    position: 'static',
  },

  // Overflow utilities (consolidated from native + RSD)
  dividerOverflowVisible: {
    overflow: 'visible',
  },

  dividerOverflowHidden: {
    overflow: 'hidden',
  },

  dividerOverflowScroll: {
    overflow: 'scroll',
  },

  dividerOverflowAuto: {
    overflow: 'auto',
  },

  // Opacity utilities (consolidated from native + RSD)
  dividerOpacity0: {
    opacity: '0',
  },

  dividerOpacity25: {
    opacity: '0.25',
  },

  dividerOpacity50: {
    opacity: '0.5',
  },

  dividerOpacity75: {
    opacity: '0.75',
  },

  dividerOpacity100: {
    opacity: '1',
  },

  // Z-index utilities (consolidated from native + RSD)
  dividerZIndexAuto: {
    zIndex: 'auto',
  },

  dividerZIndex1: {
    zIndex: '1',
  },

  dividerZIndex10: {
    zIndex: '10',
  },

  dividerZIndex100: {
    zIndex: '100',
  },

  dividerZIndex1000: {
    zIndex: '1000',
  },

  // Length utilities (consolidated from native + RSD)
  dividerLengthAuto: {
    width: 'auto',
    height: 'auto',
  },

  dividerLengthFull: {
    width: '100%',
    height: '100%',
  },

  dividerLengthScreen: {
    width: '100vw',
    height: '100vh',
  },

  dividerLength50: {
    width: '50%',
    height: '50%',
  },

  dividerLength33: {
    width: '33.333%',
    height: '33.333%',
  },

  dividerLength25: {
    width: '25%',
    height: '25%',
  },

  // Spacing utilities (consolidated from native + RSD)
  dividerSpacingNone: {
    margin: '0',
    padding: '0',
  },

  dividerSpacingXs: {
    margin: theme.spacing.xs + "px",
    padding: theme.spacing.xs + "px",
  },

  dividerSpacingSm: {
    margin: theme.spacing.sm + "px",
    padding: theme.spacing.sm + "px",
  },

  dividerSpacingMd: {
    margin: theme.spacing.md + "px",
    padding: theme.spacing.md + "px",
  },

  dividerSpacingLg: {
    margin: theme.spacing.lg + "px",
    padding: theme.spacing.lg + "px",
  },

  dividerSpacingXl: {
    margin: theme.spacing.xl + "px",
    padding: theme.spacing.xl + "px",
  },

  // Border utilities (consolidated from native + RSD)
  dividerBorderNone: {
    border: 'none',
  },

  dividerBorderLight: {
    borderWidth: '1px',
    borderColor: theme.colors.border,
  },

  dividerBorderMedium: {
    borderWidth: '1px',
    borderColor: theme.colors.border,
  },

  dividerBorderDark: {
    borderWidth: '1px',
    borderColor: theme.colors.border,
  },

  // Background utilities (consolidated from native + RSD)
  dividerBackgroundTransparent: {
    backgroundColor: 'transparent',
  },

  dividerBackgroundWhite: {
    backgroundColor: theme.colors.background,
  },

  dividerBackgroundPrimary: {
    backgroundColor: theme.colors.primary,
  },

  dividerBackgroundSecondary: {
    backgroundColor: theme.colors.secondary,
  },

  dividerBackgroundLight: {
    backgroundColor: theme.colors.surface,
  },

  dividerBackgroundDark: {
    backgroundColor: theme.colors.surface,
  },

  // Dark mode support (consolidated from native + RSD)
  dividerDarkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      color: theme.colors.textPrimary,
    },
  },
});

/**
 * Create dynamic styles for Divider component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Custom orientation
  withOrientation: (orientation: 'horizontal' | 'vertical' = 'horizontal') => ({
    ...(orientation === 'horizontal' ? {
      width: '100%',
      height: 0,
      borderTopWidth: '1px',
      borderBottomWidth: '0',
      borderLeftWidth: '0',
      borderRightWidth: '0',
    } : {
      width: 0,
      height: '100%',
      borderTopWidth: '0',
      borderBottomWidth: '0',
      borderLeftWidth: '1px',
      borderRightWidth: '0',
    }),
  }),

  // Custom variant
  withVariant: (variant: 'solid' | 'dashed' | 'dotted' | 'double' = 'solid') => ({
    borderStyle: variant,
  }),

  // Custom size
  withSize: (size: 'sm' | 'md' | 'lg' = 'md', orientation: 'horizontal' | 'vertical' = 'horizontal') => ({
    ...(orientation === 'horizontal' ? {
      marginVertical: theme.spacing[size] + "px",
      marginHorizontal: '0',
    } : {
      marginHorizontal: theme.spacing[size] + "px",
      marginVertical: '0',
    }),
  }),

  // Custom thickness
  withThickness: (thickness: number, orientation: 'horizontal' | 'vertical' = 'horizontal') => ({
    ...(orientation === 'horizontal' ? {
      borderTopWidth: `${thickness}px`,
    } : {
      borderLeftWidth: `${thickness}px`,
    }),
  }),

  // Custom color
  withColor: (color: string) => ({
    borderColor: color,
  }),

  // Custom length
  withLength: (length: string | number, orientation: 'horizontal' | 'vertical' = 'horizontal') => ({
    ...(typeof length === 'number' ? {
      ...(orientation === 'horizontal' ? {
        width: `${length}px`,
      } : {
        height: `${length}px`,
      }),
    } : {
      ...(orientation === 'horizontal' ? {
        width: length,
      } : {
        height: length,
      }),
    }),
  }),

  // Custom container styles
  withContainer: (orientation: 'horizontal' | 'vertical' = 'horizontal', length?: string | number) => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
    };

    if (orientation === 'horizontal') {
      return {
        ...baseStyles,
        width: '100%',
        height: 'auto',
        ...(length && typeof length === 'number' ? { width: `${length}px` } : {}),
        ...(length && typeof length === 'string' ? { width: length } : {}),
      };
    } else {
      return {
        ...baseStyles,
        width: 'auto',
        height: '100%',
        ...(length && typeof length === 'number' ? { height: `${length}px` } : {}),
        ...(length && typeof length === 'string' ? { height: length } : {}),
      };
    }
  },

  // Custom label container
  withLabelContainer: (orientation: 'horizontal' | 'vertical' = 'horizontal', labelPosition: 'center' | 'left' | 'right' | 'top' | 'bottom' = 'center') => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    };

    if (orientation === 'horizontal') {
      return {
        ...baseStyles,
        flexDirection: 'row',
        ...(labelPosition === 'left' && { justifyContent: 'flex-start' }),
        ...(labelPosition === 'center' && { justifyContent: 'center' }),
        ...(labelPosition === 'right' && { justifyContent: 'flex-end' }),
      };
    } else {
      return {
        ...baseStyles,
        flexDirection: 'column',
        height: '100%',
        ...(labelPosition === 'top' && { justifyContent: 'flex-start' }),
        ...(labelPosition === 'center' && { justifyContent: 'center' }),
        ...(labelPosition === 'bottom' && { justifyContent: 'flex-end' }),
      };
    }
  },

  // Custom label styles
  withLabel: (orientation: 'horizontal' | 'vertical' = 'horizontal', labelSpacing?: string | number) => {
    const spacing = labelSpacing || theme.spacing.md;

    return {
      padding: orientation === 'horizontal' ? `0 ${spacing}px` : `${spacing}px 0`,
      backgroundColor: theme.colors.background,
      zIndex: '1',
      fontSize: theme.typography.fontSizeSm + "px",
      color: theme.colors.textSecondary,
      fontWeight: theme.typography.fontWeightMedium,
      whiteSpace: 'nowrap',
      ...(orientation === 'vertical' && { writingMode: 'vertical-rl' }),
    };
  },

  // Custom line styles
  withLine: (hasLabel: boolean = false, orientation: 'horizontal' | 'vertical' = 'horizontal', labelPosition: 'center' | 'left' | 'right' | 'top' | 'bottom' = 'center') => {
    const baseStyles = {
      flex: hasLabel ? '1' : 'none',
    };

    // Adjust margins for label positioning
    if (hasLabel && orientation === 'horizontal') {
      if (labelPosition === 'left') {
        return { ...baseStyles, marginLeft: '0' };
      } else if (labelPosition === 'right') {
        return { ...baseStyles, marginRight: '0' };
      }
    }

    return baseStyles;
  },

  // Custom state styles
  withState: (state: 'hover' | 'focus' | 'error' | 'disabled') => {
    switch (state) {
      case 'hover':
        return {
          opacity: '0.8',
        };
      case 'focus':
        return {
          borderWidth: '2px',
          borderColor: theme.colors.primary,
        };
      case 'error':
        return {
          borderColor: theme.colors.error,
        };
      case 'disabled':
        return {
          opacity: '0.5',
        };
      default:
        return {};
    }
  },

  // Custom spacing
  withSpacing: (spacing: string | number) => ({
    margin: typeof spacing === 'number' ? `${spacing}px` : spacing,
    padding: typeof spacing === 'number' ? `${spacing}px` : spacing,
  }),

  // Custom border
  withBorder: (borderWidth: number, borderColor?: string) => ({
    borderWidth: `${borderWidth}px`,
    ...(borderColor && { borderColor }),
  }),

  // Custom background
  withBackground: (backgroundColor: string) => ({
    backgroundColor,
  }),

  // Custom opacity
  withOpacity: (opacity: number) => ({
    opacity: opacity.toString(),
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom position
  withPosition: (position: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky') => ({
    position,
  }),

  // Custom overflow
  withOverflow: (overflow: 'visible' | 'hidden' | 'scroll' | 'auto') => ({
    overflow,
  }),

  // Custom display
  withDisplay: (display: 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'none') => ({
    display,
  }),

  // Responsive breakpoint styles
  withResponsiveBreakpoints: (breakpoints: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
  }) => {
    const responsiveStyles: any = {};

    if (breakpoints.xs !== undefined) {
      responsiveStyles['@media (max-width: 480px)'] = {
        marginVertical: theme.spacing.sm + "px",
        marginHorizontal: '0',
        borderWidth: '1px',
      };
    }

    if (breakpoints.sm !== undefined) {
      responsiveStyles['@media (max-width: 768px)'] = {
        marginVertical: theme.spacing.sm + "px",
        marginHorizontal: '0',
        borderWidth: '1px',
      };
    }

    if (breakpoints.md !== undefined) {
      responsiveStyles['@media (max-width: 1024px)'] = {
        marginVertical: theme.spacing.md + "px",
        marginHorizontal: '0',
        borderWidth: '1px',
      };
    }

    if (breakpoints.lg !== undefined) {
      responsiveStyles['@media (max-width: 1280px)'] = {
        marginVertical: theme.spacing.lg + "px",
        marginHorizontal: '0',
        borderWidth: '1px',
      };
    }

    return responsiveStyles;
  },
});
