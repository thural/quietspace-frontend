/**
 * FlexContainer RSD Styles
 *
 * React Strict DOM styles using css.create with library-agnostic tokens.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ColorTokens, TypographyTokens, SpacingTokens, RadiusTokens from core theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create RSD styles for FlexContainer component
 */
export function createRsdStyles(theme: ThemeTokens = THEME_DEFAULTS) {
  return css.create({
    // Base flex container styles
    base: {
      display: 'flex',
      boxSizing: 'border-box',
      width: '100%',
      transition: 'all 0.2s ease',
    },

    // Inline flex container
    inline: {
      display: 'inline-flex',
    },

    // Flex direction variants
    directionRow: {
      flexDirection: 'row',
    },

    directionRowReverse: {
      flexDirection: 'row-reverse',
    },

    directionColumn: {
      flexDirection: 'column',
    },

    directionColumnReverse: {
      flexDirection: 'column-reverse',
    },

    // Flex wrap variants
    wrapNowrap: {
      flexWrap: 'nowrap',
    },

    wrapWrap: {
      flexWrap: 'wrap',
    },

    wrapWrapReverse: {
      flexWrap: 'wrap-reverse',
    },

    // Justify content variants
    justifyFlexStart: {
      justifyContent: 'flex-start',
    },

    justifyFlexEnd: {
      justifyContent: 'flex-end',
    },

    justifyCenter: {
      justifyContent: 'center',
    },

    justifySpaceBetween: {
      justifyContent: 'space-between',
    },

    justifySpaceAround: {
      justifyContent: 'space-around',
    },

    justifySpaceEvenly: {
      justifyContent: 'space-evenly',
    },

    // Align items variants
    alignFlexStart: {
      alignItems: 'flex-start',
    },

    alignFlexEnd: {
      alignItems: 'flex-end',
    },

    alignCenter: {
      alignItems: 'center',
    },

    alignStretch: {
      alignItems: 'stretch',
    },

    alignBaseline: {
      alignItems: 'baseline',
    },

    // Align self variants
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

    // Gap variants
    gapXs: {
      gap: theme.spacing.xs,
    },

    gapSm: {
      gap: theme.spacing.sm,
    },

    gapMd: {
      gap: theme.spacing.md,
    },

    gapLg: {
      gap: theme.spacing.lg,
    },

    gapXl: {
      gap: theme.spacing.xl,
    },

    gapNone: {
      gap: '0',
    },

    // Padding variants
    paddingXs: {
      padding: theme.spacing.xs,
    },

    paddingSm: {
      padding: theme.spacing.sm,
    },

    paddingMd: {
      padding: theme.spacing.md,
    },

    paddingLg: {
      padding: theme.spacing.lg,
    },

    paddingXl: {
      padding: theme.spacing.xl,
    },

    paddingNone: {
      padding: '0',
    },

    // Margin variants
    marginXs: {
      margin: theme.spacing.xs,
    },

    marginSm: {
      margin: theme.spacing.sm,
    },

    marginMd: {
      margin: theme.spacing.md,
    },

    marginLg: {
      margin: theme.spacing.lg,
    },

    marginXl: {
      margin: theme.spacing.xl,
    },

    marginNone: {
      margin: '0',
    },

    marginAuto: {
      marginLeft: 'auto',
      marginRight: 'auto',
    },

    // Flex grow variants
    flexGrow0: {
      flexGrow: 0,
    },

    flexGrow1: {
      flexGrow: 1,
    },

    flexGrowAuto: {
      flexGrow: 'auto',
    },

    // Flex shrink variants
    flexShrink0: {
      flexShrink: 0,
    },

    flexShrink1: {
      flexShrink: 1,
    },

    flexShrinkAuto: {
      flexShrink: 'auto',
    },

    // Flex basis variants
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

    // Height constraints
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

    // Interactive states
    interactive: {
      cursor: 'pointer',
      transition: 'opacity 0.2s ease',
    },

    hover: {
      opacity: 0.8,
    },

    focus: {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
      borderRadius: theme.radius.sm,
    },

    // Error state
    error: {
      backgroundColor: '#fee',
      border: `1px solid #fcc`,
      borderRadius: theme.radius.sm,
      padding: theme.spacing.md,
    },

    // Responsive styles
    responsive: {
      '@media (max-width: 640px)': {
        flexDirection: 'column',
        gap: theme.spacing.sm,
        padding: theme.spacing.sm,
      },
    },

    // Layout utilities
    wrap: {
      flexWrap: 'wrap',
    },

    noWrap: {
      flexWrap: 'nowrap',
    },

    reverse: {
      flexDirection: 'row-reverse',
    },

    column: {
      flexDirection: 'column',
    },

    columnReverse: {
      flexDirection: 'column-reverse',
    },

    // Alignment utilities
    start: {
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },

    center: {
      justifyContent: 'center',
      alignItems: 'center',
    },

    end: {
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
    },

    between: {
      justifyContent: 'space-between',
    },

    around: {
      justifyContent: 'space-around',
    },

    evenly: {
      justifyContent: 'space-evenly',
    },

    // Spacing utilities
    gap1: {
      gap: '0.25rem',
    },

    gap2: {
      gap: '0.5rem',
    },

    gap3: {
      gap: '0.75rem',
    },

    gap4: {
      gap: '1rem',
    },

    gap5: {
      gap: '1.25rem',
    },

    gap6: {
      gap: '1.5rem',
    },

    gap8: {
      gap: '2rem',
    },

    gap10: {
      gap: '2.5rem',
    },

    gap12: {
      gap: '3rem',
    },

    gap16: {
      gap: '4rem',
    },

    gap20: {
      gap: '5rem',
    },

    // Position utilities
    relative: {
      position: 'relative',
    },

    absolute: {
      position: 'absolute',
    },

    fixed: {
      position: 'fixed',
    },

    sticky: {
      position: 'sticky',
    },

    static: {
      position: 'static',
    },

    // Display utilities
    block: {
      display: 'block',
    },

    inlineBlock: {
      display: 'inline-block',
    },

    hidden: {
      display: 'none',
    },

    // Overflow utilities
    overflowVisible: {
      overflow: 'visible',
    },

    overflowHidden: {
      overflow: 'hidden',
    },

    overflowScroll: {
      overflow: 'scroll',
    },

    overflowAuto: {
      overflow: 'auto',
    },

    // Border utilities
    border: {
      border: `1px solid ${theme.colors.border}`,
    },

    borderNone: {
      border: 'none',
    },

    borderRadius: {
      borderRadius: theme.radius.md,
    },

    borderRadiusSm: {
      borderRadius: theme.radius.sm,
    },

    borderRadiusLg: {
      borderRadius: theme.radius.lg,
    },

    borderRadiusXl: {
      borderRadius: theme.radius.xl,
    },

    borderRadiusFull: {
      borderRadius: theme.radius.full,
    },

    // Shadow utilities
    shadowNone: {
      boxShadow: 'none',
    },

    shadowSm: {
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    },

    shadowMd: {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },

    shadowLg: {
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },

    shadowXl: {
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    },

    // Background utilities
    backgroundTransparent: {
      backgroundColor: 'transparent',
    },

    backgroundWhite: {
      backgroundColor: theme.colors.background,
    },

    backgroundGray: {
      backgroundColor: theme.colors.surface,
    },

    backgroundPrimary: {
      backgroundColor: theme.colors.primary,
    },

    backgroundSecondary: {
      backgroundColor: theme.colors.secondary,
    },

    // Text utilities
    textLeft: {
      textAlign: 'left',
    },

    textCenter: {
      textAlign: 'center',
    },

    textRight: {
      textAlign: 'right',
    },

    textJustify: {
      textAlign: 'justify',
    },

    // Width utilities
    widthAuto: {
      width: 'auto',
    },

    widthFull: {
      width: '100%',
    },

    widthScreen: {
      width: '100vw',
    },

    widthMin: {
      width: 'min-content',
    },

    widthMax: {
      width: 'max-content',
    },

    // Height utilities
    heightAuto: {
      height: 'auto',
    },

    heightFull: {
      height: '100%',
    },

    heightScreen: {
      height: '100vh',
    },

    heightMin: {
      height: 'min-content',
    },

    heightMax: {
      height: 'max-content',
    },
  });
}

/**
 * Create dynamic styles for FlexContainer component
 */
export function createRsdDynamicStyles() {
  return css.create({
    // Dynamic styles based on props
    dynamic: {
      // Will be used for dynamic style calculations
    },
  });
}
