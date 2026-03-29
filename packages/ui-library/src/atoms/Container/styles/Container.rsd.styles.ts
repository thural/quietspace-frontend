/**
 * Container Consolidated RSD Styles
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
 * Create consolidated RSD styles for Container component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base container styles (consolidated from native + RSD)
  containerBase: {
    display: 'block',
    boxSizing: 'border-box',
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    padding: '0',
    margin: '0',
    backgroundColor: 'transparent',
    width: '100%',
    transition: 'all 0.2s ease-in-out',
  },

  // Container variant styles (consolidated from native + RSD)
  containerDefault: {
    width: '100%',
  },

  containerCentered: {
    width: '100%',
    maxWidth: '1200px',
    alignSelf: 'center',
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  containerFluid: {
    width: '100%',
    maxWidth: 'none',
  },

  containerConstrained: {
    width: '100%',
    maxWidth: '1200px',
    alignSelf: 'center',
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  // Container size styles (consolidated from native + RSD)
  containerXs: {
    maxWidth: '480px',
  },

  containerSm: {
    maxWidth: '640px',
  },

  containerMd: {
    maxWidth: '768px',
  },

  containerLg: {
    maxWidth: '1024px',
  },

  containerXl: {
    maxWidth: '1280px',
  },

  // Container padding styles (consolidated from native + RSD)
  containerPaddingXs: {
    padding: theme.spacing.xs + "px",
  },

  containerPaddingSm: {
    padding: theme.spacing.sm + "px",
  },

  containerPaddingMd: {
    padding: theme.spacing.md + "px",
  },

  containerPaddingLg: {
    padding: theme.spacing.lg + "px",
  },

  containerPaddingXl: {
    padding: theme.spacing.xl + "px",
  },

  containerPaddingNone: {
    padding: '0',
  },

  // Container margin styles (consolidated from native + RSD)
  containerMarginXs: {
    margin: theme.spacing.xs + "px",
  },

  containerMarginSm: {
    margin: theme.spacing.sm + "px",
  },

  containerMarginMd: {
    margin: theme.spacing.md + "px",
  },

  containerMarginLg: {
    margin: theme.spacing.lg + "px",
  },

  containerMarginXl: {
    margin: theme.spacing.xl + "px",
  },

  containerMarginNone: {
    margin: '0',
  },

  containerMarginAuto: {
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  // Height styles (from native + RSD)
  containerFullHeight: {
    height: '100%',
    minHeight: '100%',
  },

  containerFullViewportHeight: {
    height: '100vh',
    minHeight: '100vh',
  },

  // Vertical alignment styles (consolidated from native + RSD)
  containerVerticalAlignTop: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },

  containerVerticalAlignCenter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  containerVerticalAlignBottom: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },

  containerVerticalAlignStretch: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
  },

  // Horizontal alignment styles (from RSD)
  containerHorizontalAlignLeft: {
    display: 'flex',
    justifyContent: 'flex-start',
  },

  containerHorizontalAlignCenter: {
    display: 'flex',
    justifyContent: 'center',
  },

  containerHorizontalAlignRight: {
    display: 'flex',
    justifyContent: 'flex-end',
  },

  containerHorizontalAlignStretch: {
    display: 'flex',
    justifyContent: 'stretch',
  },

  // Overflow handling (from RSD)
  containerOverflowVisible: {
    overflow: 'visible',
  },

  containerOverflowHidden: {
    overflow: 'hidden',
  },

  containerOverflowScroll: {
    overflow: 'scroll',
  },

  containerOverflowAuto: {
    overflow: 'auto',
  },

  // Interactive states (from RSD)
  containerInteractive: {
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },

  containerHover: {
    opacity: '0.8',
  },

  containerFocus: {
    outline: `2px solid ${theme.colors.primary}`,
    outlineOffset: '2px',
    borderRadius: theme.radius.sm,
  },

  // Error state (from RSD)
  containerError: {
    backgroundColor: theme.colors.error + '15',
    border: `1px solid ${theme.colors.error}80`,
    borderRadius: theme.radius.sm,
    padding: theme.spacing.md + "px",
  },

  // Background colors (from RSD)
  containerBackgroundPrimary: {
    backgroundColor: theme.colors.background,
  },

  containerBackgroundSurface: {
    backgroundColor: theme.colors.surface,
  },

  containerBackgroundTransparent: {
    backgroundColor: 'transparent',
  },

  // Border radius variants (from RSD)
  containerRadiusNone: {
    borderRadius: theme.radius.none,
  },

  containerRadiusSm: {
    borderRadius: theme.radius.sm,
  },

  containerRadiusMd: {
    borderRadius: theme.radius.md,
  },

  containerRadiusLg: {
    borderRadius: theme.radius.lg,
  },

  containerRadiusXl: {
    borderRadius: theme.radius.xl,
  },

  containerRadiusFull: {
    borderRadius: theme.radius.full,
  },

  // Shadow variants (from RSD)
  containerShadowNone: {
    boxShadow: 'none',
  },

  containerShadowSm: {
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  },

  containerShadowMd: {
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },

  containerShadowLg: {
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },

  containerShadowXl: {
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },

  // Draggable state (from RSD)
  containerDraggable: {
    cursor: 'grab',
  },

  containerDragging: {
    cursor: 'grabbing',
    opacity: '0.8',
  },

  // Responsive styles (from RSD)
  containerResponsive: {
    '@media (max-width: 640px)': {
      padding: theme.spacing.sm + "px",
      margin: theme.spacing.xs + "px",
    },
  },

  // Semantic container styles (from RSD)
  containerArticle: {
    display: 'block',
    maxWidth: '65ch',
    margin: '0 auto',
    padding: theme.spacing.lg + "px",
  },

  containerSection: {
    display: 'block',
    padding: theme.spacing.xl + "px",
  },

  containerHeader: {
    display: 'block',
    padding: theme.spacing.lg + "px",
    borderBottom: `1px solid ${theme.colors.border}`,
  },

  containerFooter: {
    display: 'block',
    padding: theme.spacing.lg + "px",
    borderTop: `1px solid ${theme.colors.border}`,
  },

  containerMain: {
    display: 'block',
    flex: '1',
  },

  containerAside: {
    display: 'block',
    width: '300px',
    padding: theme.spacing.md + "px",
  },

  containerNav: {
    display: 'block',
    padding: theme.spacing.md + "px",
  },

  // Layout utilities (from RSD)
  containerFlex: {
    display: 'flex',
  },

  containerFlexColumn: {
    display: 'flex',
    flexDirection: 'column',
  },

  containerFlexRow: {
    display: 'flex',
    flexDirection: 'row',
  },

  containerGrid: {
    display: 'grid',
  },

  containerBlock: {
    display: 'block',
  },

  containerInline: {
    display: 'inline',
  },

  containerInlineBlock: {
    display: 'inline-block',
  },

  containerHidden: {
    display: 'none',
  },

  // Position utilities (from RSD)
  containerRelative: {
    position: 'relative',
  },

  containerAbsolute: {
    position: 'absolute',
  },

  containerFixed: {
    position: 'fixed',
  },

  containerSticky: {
    position: 'sticky',
  },

  containerStatic: {
    position: 'static',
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
 * Create dynamic styles for Container component
 */
export const createRsdDynamicStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Dynamic styles based on props
  dynamic: {
    // Will be used for dynamic style calculations
  },
});
