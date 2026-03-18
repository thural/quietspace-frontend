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
} from '../../shared/themes/tokens';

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
      padding: SpacingTokens.xs,
    },

    paddingSm: {
      padding: SpacingTokens.sm,
    },

    paddingMd: {
      padding: SpacingTokens.md,
    },

    paddingLg: {
      padding: SpacingTokens.lg,
    },

    paddingXl: {
      padding: SpacingTokens.xl,
    },

    paddingNone: {
      padding: '0',
    },

    // Margin sizes
    marginXs: {
      margin: SpacingTokens.xs,
    },

    marginSm: {
      margin: SpacingTokens.sm,
    },

    marginMd: {
      margin: SpacingTokens.md,
    },

    marginLg: {
      margin: SpacingTokens.lg,
    },

    marginXl: {
      margin: SpacingTokens.xl,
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
      outline: `2px solid ${ColorTokens.primary}`,
      outlineOffset: '2px',
      borderRadius: RadiusTokens.sm,
    },

    // Error state
    error: {
      backgroundColor: '#fee',
      border: `1px solid #fcc`,
      borderRadius: RadiusTokens.sm,
      padding: SpacingTokens.md,
    },

    // Background colors
    backgroundPrimary: {
      backgroundColor: ColorTokens.background,
    },

    backgroundSurface: {
      backgroundColor: ColorTokens.surface,
    },

    backgroundTransparent: {
      backgroundColor: 'transparent',
    },

    // Border radius variants
    radiusNone: {
      borderRadius: RadiusTokens.none,
    },

    radiusSm: {
      borderRadius: RadiusTokens.sm,
    },

    radiusMd: {
      borderRadius: RadiusTokens.md,
    },

    radiusLg: {
      borderRadius: RadiusTokens.lg,
    },

    radiusXl: {
      borderRadius: RadiusTokens.xl,
    },

    radiusFull: {
      borderRadius: RadiusTokens.full,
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
        padding: SpacingTokens.sm,
        margin: SpacingTokens.xs,
      },
    },

    // Semantic container styles
    article: {
      display: 'block',
      maxWidth: '65ch',
      margin: '0 auto',
      padding: SpacingTokens.lg,
    },

    section: {
      display: 'block',
      padding: SpacingTokens.xl,
    },

    header: {
      display: 'block',
      padding: SpacingTokens.lg,
      borderBottom: `1px solid ${ColorTokens.border}`,
    },

    footer: {
      display: 'block',
      padding: SpacingTokens.lg,
      borderTop: `1px solid ${ColorTokens.border}`,
    },

    main: {
      display: 'block',
      flex: 1,
    },

    aside: {
      display: 'block',
      width: '300px',
      padding: SpacingTokens.md,
    },

    nav: {
      display: 'block',
      padding: SpacingTokens.md,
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
