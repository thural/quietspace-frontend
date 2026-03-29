/**
 * Space Consolidated RSD Styles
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
 * Create consolidated RSD styles for Space component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base space container styles (consolidated from native + RSD)
  spaceContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    transition: 'all 0.2s ease',
  },

  // Direction variants (consolidated from native + RSD)
  spaceHorizontal: {
    flexDirection: 'row',
  },

  spaceVertical: {
    flexDirection: 'column',
  },

  spaceBoth: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  // Align variants (consolidated from native + RSD)
  spaceAlignStart: {
    alignItems: 'flex-start',
  },

  spaceAlignCenter: {
    alignItems: 'center',
  },

  spaceAlignEnd: {
    alignItems: 'flex-end',
  },

  spaceAlignStretch: {
    alignItems: 'stretch',
  },

  spaceAlignBaseline: {
    alignItems: 'baseline',
  },

  // Justify variants (consolidated from native + RSD)
  spaceJustifyStart: {
    justifyContent: 'flex-start',
  },

  spaceJustifyCenter: {
    justifyContent: 'center',
  },

  spaceJustifyEnd: {
    justifyContent: 'flex-end',
  },

  spaceJustifyBetween: {
    justifyContent: 'space-between',
  },

  spaceJustifyAround: {
    justifyContent: 'space-around',
  },

  spaceJustifyEvenly: {
    justifyContent: 'space-evenly',
  },

  // Space item wrapper styles (consolidated from native + RSD)
  spaceItem: {
    display: 'flex',
    alignItems: 'center',
  },

  // Wrap variants (consolidated from native + RSD)
  spaceWrap: {
    flexWrap: 'wrap',
  },

  spaceNowrap: {
    flexWrap: 'nowrap',
  },

  // Interactive states (consolidated from native + RSD)
  spaceInteractive: {
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  spaceHovered: {
    opacity: '0.8',
  },

  spaceFocused: {
    borderWidth: '2px',
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.sm + "px",
  },

  spaceError: {
    borderColor: theme.colors.error,
    borderWidth: '1px',
  },

  spaceDisabled: {
    opacity: '0.5',
  },

  // Responsive styles (consolidated from native + RSD)
  spaceResponsive: {
    maxWidth: '100%',
  },

  // Split item styles (consolidated from native + RSD)
  spaceSplitItem: {
    display: 'flex',
    alignItems: 'center',
  },

  // Split text styles (consolidated from native + RSD)
  spaceSplitText: {
    fontSize: theme.typography.fontSizeSm + "px",
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  // Spacing sizes (consolidated from native + RSD)
  spaceSizeXs: {
    gap: theme.spacing.xs + "px",
  },

  spaceSizeSm: {
    gap: theme.spacing.sm + "px",
  },

  spaceSizeMd: {
    gap: theme.spacing.md + "px",
  },

  spaceSizeLg: {
    gap: theme.spacing.lg + "px",
  },

  spaceSizeXl: {
    gap: theme.spacing.xl + "px",
  },

  spaceSize2xl: {
    gap: theme.spacing.xxl + "px",
  },

  spaceSize3xl: {
    gap: theme.spacing.xxl + "px",
  },

  spaceSize4xl: {
    gap: '80px',
  },

  // Item spacing styles (consolidated from native + RSD)
  spaceItemHorizontal: {
    marginLeft: theme.spacing.md + "px",
  },

  spaceItemVertical: {
    marginTop: theme.spacing.md + "px",
  },

  spaceItemBoth: {
    marginLeft: theme.spacing.md + "px",
    marginRight: theme.spacing.md + "px",
  },

  // Split item styles (consolidated from native + RSD)
  spaceSplitHorizontal: {
    marginLeft: theme.spacing.md + "px",
  },

  spaceSplitVertical: {
    marginTop: theme.spacing.md + "px",
  },

  // Layout utilities (consolidated from native + RSD)
  spaceBlock: {
    display: 'block',
  },

  spaceInline: {
    display: 'inline',
  },

  spaceInlineBlock: {
    display: 'inline-block',
  },

  spaceFlex: {
    display: 'flex',
  },

  spaceInlineFlex: {
    display: 'inline-flex',
  },

  spaceHidden: {
    display: 'none',
  },

  // Position utilities (consolidated from native + RSD)
  spaceRelative: {
    position: 'relative',
  },

  spaceAbsolute: {
    position: 'absolute',
  },

  spaceFixed: {
    position: 'fixed',
  },

  spaceSticky: {
    position: 'sticky',
  },

  spaceStatic: {
    position: 'static',
  },

  // Overflow utilities (consolidated from native + RSD)
  spaceOverflowVisible: {
    overflow: 'visible',
  },

  spaceOverflowHidden: {
    overflow: 'hidden',
  },

  spaceOverflowScroll: {
    overflow: 'scroll',
  },

  spaceOverflowAuto: {
    overflow: 'auto',
  },

  // Opacity utilities (consolidated from native + RSD)
  spaceOpacity0: {
    opacity: '0',
  },

  spaceOpacity25: {
    opacity: '0.25',
  },

  spaceOpacity50: {
    opacity: '0.5',
  },

  spaceOpacity75: {
    opacity: '0.75',
  },

  spaceOpacity100: {
    opacity: '1',
  },

  // Z-index utilities (consolidated from native + RSD)
  spaceZIndexAuto: {
    zIndex: 'auto',
  },

  spaceZIndex1: {
    zIndex: '1',
  },

  spaceZIndex10: {
    zIndex: '10',
  },

  spaceZIndex100: {
    zIndex: '100',
  },

  spaceZIndex1000: {
    zIndex: '1000',
  },

  // Dark mode support (consolidated from native + RSD)
  spaceDarkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      color: theme.colors.textPrimary,
    },
  },
});

/**
 * Create dynamic styles for Space component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Custom direction
  withDirection: (direction: 'horizontal' | 'vertical' | 'both' = 'horizontal') => ({
    ...(direction === 'horizontal' ? {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
    } : direction === 'vertical' ? {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
    } : {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'flex-start',
    }),
  }),

  // Custom align
  withAlign: (align: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'center') => ({
    ...(align === 'start' ? { alignItems: 'flex-start' } : {}),
    ...(align === 'center' ? { alignItems: 'center' } : {}),
    ...(align === 'end' ? { alignItems: 'flex-end' } : {}),
    ...(align === 'stretch' ? { alignItems: 'stretch' } : {}),
    ...(align === 'baseline' ? { alignItems: 'baseline' } : {}),
  }),

  // Custom justify
  withJustify: (justify: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' = 'start') => ({
    ...(justify === 'start' ? { justifyContent: 'flex-start' } : {}),
    ...(justify === 'center' ? { justifyContent: 'center' } : {}),
    ...(justify === 'end' ? { justifyContent: 'flex-end' } : {}),
    ...(justify === 'between' ? { justifyContent: 'space-between' } : {}),
    ...(justify === 'around' ? { justifyContent: 'space-around' } : {}),
    ...(justify === 'evenly' ? { justifyContent: 'space-evenly' } : {}),
  }),

  // Custom size
  withSize: (size: number | string) => ({
    gap: typeof size === 'number' ? `${size}px` : size,
  }),

  // Custom wrap
  withWrap: (wrap: boolean) => ({
    flexWrap: wrap ? 'wrap' : 'nowrap',
  }),

  // Custom item spacing
  withItemSpacing: (index: number = 0, total: number = 1, direction: 'horizontal' | 'vertical' = 'horizontal', size: number | string = theme.spacing.md) => {
    const spacingValue = typeof size === 'number' ? `${size}px` : size;
    const isFirst = index === 0;
    const isLast = index === total - 1;

    if (direction === 'horizontal') {
      return {
        marginLeft: isFirst ? '0' : spacingValue,
        marginRight: isLast ? '0' : spacingValue,
      };
    } else {
      return {
        marginTop: isFirst ? '0' : spacingValue,
        marginBottom: isLast ? '0' : spacingValue,
      };
    }
  },

  // Custom split spacing
  withSplitSpacing: (direction: 'horizontal' | 'vertical' = 'horizontal', size: number | string = theme.spacing.md) => {
    const spacingValue = typeof size === 'number' ? `${size}px` : size;

    return {
      display: 'flex',
      alignItems: 'center',
      ...(direction === 'horizontal' ? {
        marginLeft: spacingValue,
      } : {
        marginTop: spacingValue,
      }),
    };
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
          borderRadius: theme.radius.sm + "px",
        };
      case 'error':
        return {
          borderColor: theme.colors.error,
          borderWidth: '1px',
        };
      case 'disabled':
        return {
          opacity: '0.5',
        };
      default:
        return {};
    }
  },

  // Custom display
  withDisplay: (display: 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'none') => ({
    display,
  }),

  // Custom position
  withPosition: (position: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky') => ({
    position,
  }),

  // Custom overflow
  withOverflow: (overflow: 'visible' | 'hidden' | 'scroll' | 'auto') => ({
    overflow,
  }),

  // Custom opacity
  withOpacity: (opacity: number) => ({
    opacity: opacity.toString(),
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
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
        gap: theme.spacing.sm + "px",
      };
    }

    if (breakpoints.sm !== undefined) {
      responsiveStyles['@media (max-width: 768px)'] = {
        gap: theme.spacing.sm + "px",
      };
    }

    if (breakpoints.md !== undefined) {
      responsiveStyles['@media (max-width: 1024px)'] = {
        gap: theme.spacing.md + "px",
      };
    }

    if (breakpoints.lg !== undefined) {
      responsiveStyles['@media (max-width: 1280px)'] = {
        gap: theme.spacing.lg + "px",
      };
    }

    return responsiveStyles;
  },
});
