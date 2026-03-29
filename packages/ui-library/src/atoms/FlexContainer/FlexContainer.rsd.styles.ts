/**
 * FlexContainer Consolidated RSD Styles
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
 * Create consolidated RSD styles for FlexContainer component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base flex container styles (consolidated from native + RSD)
  flexContainerBase: {
    display: 'flex',
    boxSizing: 'border-box',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    padding: '0',
    margin: '0',
    width: '100%',
    transition: 'all 0.2s ease-in-out',
  },

  // Inline flex container (consolidated from native + RSD)
  flexContainerInline: {
    display: 'inline-flex',
  },

  // Flex direction styles (consolidated from native + RSD)
  flexDirectionRow: {
    flexDirection: 'row',
  },

  flexDirectionRowReverse: {
    flexDirection: 'row-reverse',
  },

  flexDirectionColumn: {
    flexDirection: 'column',
  },

  flexDirectionColumnReverse: {
    flexDirection: 'column-reverse',
  },

  // Flex wrap styles (consolidated from native + RSD)
  flexWrapNoWrap: {
    flexWrap: 'nowrap',
  },

  flexWrapWrap: {
    flexWrap: 'wrap',
  },

  flexWrapWrapReverse: {
    flexWrap: 'wrap-reverse',
  },

  // Flex justify styles (consolidated from native + RSD)
  flexJustifyFlexStart: {
    justifyContent: 'flex-start',
  },

  flexJustifyFlexEnd: {
    justifyContent: 'flex-end',
  },

  flexJustifyCenter: {
    justifyContent: 'center',
  },

  flexJustifySpaceBetween: {
    justifyContent: 'space-between',
  },

  flexJustifySpaceAround: {
    justifyContent: 'space-around',
  },

  flexJustifySpaceEvenly: {
    justifyContent: 'space-evenly',
  },

  // Flex align styles (consolidated from native + RSD)
  flexAlignFlexStart: {
    alignItems: 'flex-start',
  },

  flexAlignFlexEnd: {
    alignItems: 'flex-end',
  },

  flexAlignCenter: {
    alignItems: 'center',
  },

  flexAlignStretch: {
    alignItems: 'stretch',
  },

  flexAlignBaseline: {
    alignItems: 'baseline',
  },

  // Align self styles (from RSD)
  alignSelfAuto: {
    alignSelf: 'auto',
  },

  alignSelfFlexStart: {
    alignSelf: 'flex-start',
  },

  alignSelfFlexEnd: {
    alignSelf: 'flex-end',
  },

  alignSelfCenter: {
    alignSelf: 'center',
  },

  alignSelfBaseline: {
    alignSelf: 'baseline',
  },

  alignSelfStretch: {
    alignSelf: 'stretch',
  },

  // Gap styles (consolidated from native + RSD)
  flexGapXs: {
    gap: theme.spacing.xs + "px",
  },

  flexGapSm: {
    gap: theme.spacing.sm + "px",
  },

  flexGapMd: {
    gap: theme.spacing.md + "px",
  },

  flexGapLg: {
    gap: theme.spacing.lg + "px",
  },

  flexGapXl: {
    gap: theme.spacing.xl + "px",
  },

  flexGapNone: {
    gap: '0',
  },

  // Padding styles (consolidated from native + RSD)
  flexPaddingXs: {
    padding: theme.spacing.xs + "px",
  },

  flexPaddingSm: {
    padding: theme.spacing.sm + "px",
  },

  flexPaddingMd: {
    padding: theme.spacing.md + "px",
  },

  flexPaddingLg: {
    padding: theme.spacing.lg + "px",
  },

  flexPaddingXl: {
    padding: theme.spacing.xl + "px",
  },

  flexPaddingNone: {
    padding: '0',
  },

  // Margin styles (consolidated from native + RSD)
  flexMarginXs: {
    margin: theme.spacing.xs + "px",
  },

  flexMarginSm: {
    margin: theme.spacing.sm + "px",
  },

  flexMarginMd: {
    margin: theme.spacing.md + "px",
  },

  flexMarginLg: {
    margin: theme.spacing.lg + "px",
  },

  flexMarginXl: {
    margin: theme.spacing.xl + "px",
  },

  flexMarginNone: {
    margin: '0',
  },

  flexMarginAuto: {
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  // Flex grow styles (from RSD)
  flexGrow0: {
    flexGrow: 0,
  },

  flexGrow1: {
    flexGrow: 1,
  },

  flexGrowAuto: {
    flexGrow: 'auto',
  },

  // Flex shrink styles (from RSD)
  flexShrink0: {
    flexShrink: 0,
  },

  flexShrink1: {
    flexShrink: 1,
  },

  flexShrinkAuto: {
    flexShrink: 'auto',
  },

  // Flex basis styles (from RSD)
  flexBasisAuto: {
    flexBasis: 'auto',
  },

  flexBasis0: {
    flexBasis: 0,
  },

  flexBasis100: {
    flexBasis: '100%',
  },

  flexBasis50: {
    flexBasis: '50%',
  },

  flexBasis33: {
    flexBasis: '33.333%',
  },

  flexBasis25: {
    flexBasis: '25%',
  },

  // Height constraints (from RSD)
  minHeightAuto: {
    minHeight: 'auto',
  },

  minHeightFull: {
    minHeight: '100vh',
  },

  minHeight0: {
    minHeight: 0,
  },

  maxHeightNone: {
    maxHeight: 'none',
  },

  maxHeightFull: {
    maxHeight: '100vh',
  },

  maxHeightScreen: {
    maxHeight: '100vh',
  },

  maxHeight50: {
    maxHeight: '50vh',
  },

  // Interactive states (from RSD)
  flexInteractive: {
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  flexHover: {
    opacity: '0.8',
  },

  flexFocus: {
    outline: `2px solid ${theme.colors.primary}`,
    outlineOffset: '2px',
    borderRadius: theme.radius.sm,
  },

  // Error state (from RSD)
  flexError: {
    backgroundColor: theme.colors.error + '15',
    border: `1px solid ${theme.colors.error}80`,
    borderRadius: theme.radius.sm,
    padding: theme.spacing.md + "px",
  },

  // Responsive styles (from RSD)
  flexResponsive: {
    '@media (max-width: 640px)': {
      flexDirection: 'column',
      gap: theme.spacing.sm + "px",
      padding: theme.spacing.sm + "px",
    },
  },

  // Layout utilities (consolidated from native + RSD)
  flexWrap: {
    flexWrap: 'wrap',
  },

  flexNoWrap: {
    flexWrap: 'nowrap',
  },

  flexReverse: {
    flexDirection: 'row-reverse',
  },

  flexColumn: {
    flexDirection: 'column',
  },

  flexColumnReverse: {
    flexDirection: 'column-reverse',
  },

  // Alignment utilities (from RSD)
  flexStart: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },

  flexCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  flexEnd: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },

  flexBetween: {
    justifyContent: 'space-between',
  },

  flexAround: {
    justifyContent: 'space-around',
  },

  flexEvenly: {
    justifyContent: 'space-evenly',
  },

  // Spacing utilities (from RSD)
  flexGap1: {
    gap: theme.spacing.xs + "px",
  },

  flexGap2: {
    gap: theme.spacing.sm + "px",
  },

  flexGap3: {
    gap: theme.spacing.sm + "px",
  },

  flexGap4: {
    gap: theme.spacing.md + "px",
  },

  flexGap5: {
    gap: theme.spacing.md + "px",
  },

  flexGap6: {
    gap: theme.spacing.lg + "px",
  },

  flexGap8: {
    gap: theme.spacing.lg + "px",
  },

  flexGap10: {
    gap: theme.spacing.xl + "px",
  },

  flexGap12: {
    gap: theme.spacing.xl + "px",
  },

  flexGap16: {
    gap: theme.spacing.xl + "px",
  },

  flexGap20: {
    gap: theme.spacing.xl + "px",
  },

  // Position utilities (from RSD)
  flexRelative: {
    position: 'relative',
  },

  flexAbsolute: {
    position: 'absolute',
  },

  flexFixed: {
    position: 'fixed',
  },

  flexSticky: {
    position: 'sticky',
  },

  flexStatic: {
    position: 'static',
  },

  // Display utilities (from RSD)
  flexBlock: {
    display: 'block',
  },

  flexInlineBlock: {
    display: 'inline-block',
  },

  flexHidden: {
    display: 'none',
  },

  // Overflow utilities (from RSD)
  flexOverflowVisible: {
    overflow: 'visible',
  },

  flexOverflowHidden: {
    overflow: 'hidden',
  },

  flexOverflowScroll: {
    overflow: 'scroll',
  },

  flexOverflowAuto: {
    overflow: 'auto',
  },

  // Border utilities (from RSD)
  flexBorder: {
    border: `1px solid ${theme.colors.border}`,
  },

  flexBorderNone: {
    border: 'none',
  },

  flexBorderRadius: {
    borderRadius: theme.radius.md,
  },

  flexBorderRadiusSm: {
    borderRadius: theme.radius.sm,
  },

  flexBorderRadiusLg: {
    borderRadius: theme.radius.lg,
  },

  flexBorderRadiusXl: {
    borderRadius: theme.radius.xl,
  },

  flexBorderRadiusFull: {
    borderRadius: theme.radius.full,
  },

  // Shadow utilities (from RSD)
  flexShadowNone: {
    boxShadow: 'none',
  },

  flexShadowSm: {
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  },

  flexShadowMd: {
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },

  flexShadowLg: {
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },

  flexShadowXl: {
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },

  // Background utilities (from RSD)
  flexBackgroundTransparent: {
    backgroundColor: 'transparent',
  },

  flexBackgroundWhite: {
    backgroundColor: theme.colors.background,
  },

  flexBackgroundGray: {
    backgroundColor: theme.colors.surface,
  },

  flexBackgroundPrimary: {
    backgroundColor: theme.colors.primary,
  },

  flexBackgroundSecondary: {
    backgroundColor: theme.colors.secondary,
  },

  // Text utilities (from RSD)
  flexTextLeft: {
    textAlign: 'left',
  },

  flexTextCenter: {
    textAlign: 'center',
  },

  flexTextRight: {
    textAlign: 'right',
  },

  flexTextJustify: {
    textAlign: 'justify',
  },

  // Width utilities (from RSD)
  flexWidthAuto: {
    width: 'auto',
  },

  flexWidthFull: {
    width: '100%',
  },

  flexWidthScreen: {
    width: '100vw',
  },

  flexWidthMin: {
    width: 'min-content',
  },

  flexWidthMax: {
    width: 'max-content',
  },

  // Height utilities (from RSD)
  flexHeightAuto: {
    height: 'auto',
  },

  flexHeightFull: {
    height: '100%',
  },

  flexHeightScreen: {
    height: '100vh',
  },

  flexHeightMin: {
    height: 'min-content',
  },

  flexHeightMax: {
    height: 'max-content',
  },

  // Dark mode support (from RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
  },
});

/**
 * Create dynamic styles for FlexContainer component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Dynamic styles based on props
  dynamic: {
    // Will be used for dynamic style calculations
  },
});
