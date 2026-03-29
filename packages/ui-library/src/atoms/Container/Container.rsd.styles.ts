/**
 * Container RSD Styles
 *
 * React Strict DOM styles using css.create with library-agnostic tokens.
 * Follows RSD boundary rules: no CSS variables, compiled to static CSS.
 * Uses ColorTokens, TypographyTokens, SpacingTokens, RadiusTokens from core theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import { 
  ColorTokens, 
  TypographyTokens, 
  SpacingTokens, 
  RadiusTokens 
} import type { ThemeTokens } from '@quiet-space/core-theming'
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Create RSD styles for Container component
 */
export function createRsdStyles() {
  return css.create({
    // Base container styles
    base: {
      display: 'block',
      boxSizing: 'border-box',
      width: '100%',
      transition: 'all 0.2s ease',
    },

    // Container variants
    default: {
      width: '100%',
    },

    centered: {
      marginLeft: 'auto',
      marginRight: 'auto',
      maxWidth: '1200px',
    },

    fluid: {
      width: '100%',
      maxWidth: 'none',
    },

    constrained: {
      marginLeft: 'auto',
      marginRight: 'auto',
      maxWidth: '1200px',
    },

    // Container sizes
    xs: {
      maxWidth: '480px',
    },

    sm: {
      maxWidth: '640px',
    },

    md: {
      maxWidth: '768px',
    },

    lg: {
      maxWidth: '1024px',
    },

    xl: {
      maxWidth: '1280px',
    },

    // Padding sizes
    paddingXs: {
      padding: theme.spacing.xs + "px",
    },

    paddingSm: {
      padding: theme.spacing.sm + "px",
    },

    paddingMd: {
      padding: theme.spacing.md + "px",
    },

    paddingLg: {
      padding: theme.spacing.lg + "px",
    },

    paddingXl: {
      padding: theme.spacing.xl + "px",
    },

    paddingNone: {
      padding: '0',
    },

    // Margin sizes
    marginXs: {
      margin: theme.spacing.xs + "px",
    },

    marginSm: {
      margin: theme.spacing.sm + "px",
    },

    marginMd: {
      margin: theme.spacing.md + "px",
    },

    marginLg: {
      margin: theme.spacing.lg + "px",
    },

    marginXl: {
      margin: theme.spacing.xl + "px",
    },

    marginNone: {
      margin: '0',
    },

    marginAuto: {
      marginLeft: 'auto',
      marginRight: 'auto',
    },

    // Vertical alignment
    alignTop: {
      display: 'flex',
      alignItems: 'flex-start',
    },

    alignCenter: {
      display: 'flex',
      alignItems: 'center',
    },

    alignBottom: {
      display: 'flex',
      alignItems: 'flex-end',
    },

    alignStretch: {
      display: 'flex',
      alignItems: 'stretch',
    },

    // Horizontal alignment
    justifyLeft: {
      display: 'flex',
      justifyContent: 'flex-start',
    },

    justifyCenter: {
      display: 'flex',
      justifyContent: 'center',
    },

    justifyRight: {
      display: 'flex',
      justifyContent: 'flex-end',
    },

    justifyStretch: {
      display: 'flex',
      justifyContent: 'stretch',
    },

    // Overflow handling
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

    // Height variants
    fullHeight: {
      height: '100vh',
      minHeight: '100vh',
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
      padding: theme.spacing.md + "px",
    },

    // Background colors
    backgroundPrimary: {
      backgroundColor: theme.colors.background,
    },

    backgroundSurface: {
      backgroundColor: theme.colors.surface,
    },

    backgroundTransparent: {
      backgroundColor: 'transparent',
    },

    // Border radius variants
    radiusNone: {
      borderRadius: theme.radius.none,
    },

    radiusSm: {
      borderRadius: theme.radius.sm,
    },

    radiusMd: {
      borderRadius: theme.radius.md,
    },

    radiusLg: {
      borderRadius: theme.radius.lg,
    },

    radiusXl: {
      borderRadius: theme.radius.xl,
    },

    radiusFull: {
      borderRadius: theme.radius.full,
    },

    // Shadow variants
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

    // Draggable state
    draggable: {
      cursor: 'grab',
    },

    dragging: {
      cursor: 'grabbing',
      opacity: 0.8,
    },

    // Responsive styles
    responsive: {
      '@media (max-width: 640px)': {
        padding: theme.spacing.sm + "px",
        margin: theme.spacing.xs + "px",
      },
    },

    // Semantic container styles
    article: {
      display: 'block',
      maxWidth: '65ch',
      margin: '0 auto',
      padding: theme.spacing.lg + "px",
    },

    section: {
      display: 'block',
      padding: theme.spacing.xl + "px",
    },

    header: {
      display: 'block',
      padding: theme.spacing.lg + "px",
      borderBottom: `1px solid ${theme.colors.border}`,
    },

    footer: {
      display: 'block',
      padding: theme.spacing.lg + "px",
      borderTop: `1px solid ${theme.colors.border}`,
    },

    main: {
      display: 'block',
      flex: 1,
    },

    aside: {
      display: 'block',
      width: '300px',
      padding: theme.spacing.md + "px",
    },

    nav: {
      display: 'block',
      padding: theme.spacing.md + "px",
    },

    // Layout utilities
    flex: {
      display: 'flex',
    },

    flexColumn: {
      display: 'flex',
      flexDirection: 'column',
    },

    flexRow: {
      display: 'flex',
      flexDirection: 'row',
    },

    grid: {
      display: 'grid',
    },

    block: {
      display: 'block',
    },

    inline: {
      display: 'inline',
    },

    inlineBlock: {
      display: 'inline-block',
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
  });
}

/**
 * Create dynamic styles for Container component
 */
export function createRsdDynamicStyles() {
  return css.create({
    // Dynamic styles based on props
    dynamic: {
      // Will be used for dynamic style calculations
    },
  });
}
