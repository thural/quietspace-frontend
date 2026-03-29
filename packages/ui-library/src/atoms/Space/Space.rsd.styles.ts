/**
 * Space RSD Styles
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
 * Create RSD styles for Space component
 */
export function createRsdStyles(theme: ThemeTokens = THEME_DEFAULTS) {
  return css.create({
    // Base space styles
    base: {
      display: 'flex',
      transition: 'all 0.2s ease',
    },

    // Direction variants
    horizontal: {
      flexDirection: 'row',
    },

    vertical: {
      flexDirection: 'column',
    },

    both: {
      flexDirection: 'row',
    },

    // Align variants
    alignStart: {
      alignItems: 'flex-start',
    },

    alignCenter: {
      alignItems: 'center',
    },

    alignEnd: {
      alignItems: 'flex-end',
    },

    alignStretch: {
      alignItems: 'stretch',
    },

    alignBaseline: {
      alignItems: 'baseline',
    },

    // Justify variants
    justifyStart: {
      justifyContent: 'flex-start',
    },

    justifyCenter: {
      justifyContent: 'center',
    },

    justifyEnd: {
      justifyContent: 'flex-end',
    },

    justifyBetween: {
      justifyContent: 'space-between',
    },

    justifyAround: {
      justifyContent: 'space-around',
    },

    justifyEvenly: {
      justifyContent: 'space-evenly',
    },

    // Wrap variant
    wrap: {
      flexWrap: 'wrap',
    },

    nowrap: {
      flexWrap: 'nowrap',
    },

    // Spacing sizes
    sizeXs: {
      gap: theme.spacing.xs + "px",
    },

    sizeSm: {
      gap: theme.spacing.sm + "px",
    },

    sizeMd: {
      gap: theme.spacing.md + "px",
    },

    sizeLg: {
      gap: theme.spacing.lg + "px",
    },

    sizeXl: {
      gap: theme.spacing.xl + "px",
    },

    size2xl: {
      gap: theme.spacing.xxl + "px",
    },

    size3xl: {
      gap: theme.spacing.xxl + "px",
    },

    size4xl: {
      gap: '80px',
    },

    // Item styles
    item: {
      flexShrink: 0,
    },

    itemHorizontal: {
      marginLeft: theme.spacing.md + "px",
    },

    itemVertical: {
      marginTop: theme.spacing.md + "px",
    },

    itemBoth: {
      marginLeft: theme.spacing.md + "px",
      marginRight: theme.spacing.md + "px",
    },

    // Split styles
    split: {
      flexShrink: 0,
    },

    splitHorizontal: {
      marginLeft: theme.spacing.md + "px",
    },

    splitVertical: {
      marginTop: theme.spacing.md + "px",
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
      border: `1px solid ${theme.colors.danger}`,
      borderRadius: theme.radius.sm,
      padding: theme.spacing.md + "px",
    },

    // Responsive styles
    responsive: {
      '@media (max-width: 640px)': {
        gap: theme.spacing.sm + "px",
      },
    },

    // Layout utilities
    block: {
      display: 'block',
    },

    inline: {
      display: 'inline',
    },

    inlineBlock: {
      display: 'inline-block',
    },

    flex: {
      display: 'flex',
    },

    inlineFlex: {
      display: 'inline-flex',
    },

    hidden: {
      display: 'none',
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

    // Opacity utilities
    opacity0: {
      opacity: 0,
    },

    opacity25: {
      opacity: 0.25,
    },

    opacity50: {
      opacity: 0.5,
    },

    opacity75: {
      opacity: 0.75,
    },

    opacity100: {
      opacity: 1,
    },

    // Z-index utilities
    zIndexAuto: {
      zIndex: 'auto',
    },

    zIndex1: {
      zIndex: 1,
    },

    zIndex10: {
      zIndex: 10,
    },

    zIndex100: {
      zIndex: 100,
    },

    zIndex1000: {
      zIndex: 1000,
    },
  });
}

/**
 * Create dynamic styles for Space component
 */
export function createRsdDynamicStyles() {
  return css.create({
    // Dynamic styles based on props
    dynamic: {
      // Will be used for dynamic style calculations
    },
  });
}
