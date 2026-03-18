/**
 * Modal RSD Styles
 *
 * RSD styling using css.create() from react-strict-dom.
 * Uses library-agnostic token system for consistent theming.
 * Follows styling boundary rule: only css.create() in .rsd.tsx files.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import { ColorTokens, SpacingTokens, RadiusTokens, TypographyTokens } from '../../shared/themes/tokens';

/**
 * RSD modal styles using css.create()
 * 
 * Note: Token values are plain strings/numbers injected from our token system.
 * No css.defineVars, no CSS variables - compiled to static CSS.
 * Pseudo-states (:hover, :focus, :active) are native to css.create.
 */
export const createRsdStyles = () => css.create({
  // Modal overlay (backdrop)
  overlay: {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '1000',
    padding: SpacingTokens.md,
  },

  // Base modal container
  base: {
    backgroundColor: ColorTokens.background,
    border: '1px solid ' + ColorTokens.border,
    borderRadius: RadiusTokens.lg,
    boxShadow: `0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.15)`,
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
    transition: 'all 0.3s ease',
  },

  // Modal variants
  default: {
    width: '100%',
    maxWidth: '500px',
    margin: '0 auto',
  },

  fullscreen: {
    width: '100vw',
    height: '100vh',
    maxWidth: 'none',
    maxHeight: 'none',
    margin: '0',
    borderRadius: '0',
  },

  drawer: {
    width: '100%',
    maxWidth: '400px',
    height: '100vh',
    maxHeight: 'none',
    margin: '0',
    borderRadius: '0',
  },

  popover: {
    width: 'auto',
    minWidth: '200px',
    maxWidth: '300px',
    padding: SpacingTokens.sm,
  },

  tooltip: {
    width: 'auto',
    minWidth: '100px',
    maxWidth: '250px',
    padding: SpacingTokens.xs + ' ' + SpacingTokens.sm,
    fontSize: TypographyTokens.fontSizeSm,
  },

  // Modal sizes
  sm: {
    maxWidth: '300px',
  },

  md: {
    maxWidth: '500px',
  },

  lg: {
    maxWidth: '800px',
  },

  xl: {
    maxWidth: '1200px',
  },

  // Modal states
  open: {
    opacity: '1',
    transform: 'scale(1)',
  },

  closing: {
    opacity: '0',
    transform: 'scale(0.95)',
  },

  // Modal sections
  header: {
    padding: SpacingTokens.lg,
    borderBottom: '1px solid ' + ColorTokens.border,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: TypographyTokens.fontSizeXl,
    fontWeight: TypographyTokens.fontWeightSemibold,
    color: ColorTokens.textPrimary,
    margin: '0',
    flex: '1',
  },

  subtitle: {
    fontSize: TypographyTokens.fontSizeSm,
    color: ColorTokens.textSecondary,
    margin: SpacingTokens.xs + ' 0 0 0',
  },

  content: {
    padding: SpacingTokens.lg,
    maxHeight: '60vh',
    overflow: 'auto',
  },

  footer: {
    padding: SpacingTokens.lg,
    borderTop: '1px solid ' + ColorTokens.border,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SpacingTokens.sm,
  },

  // Close button
  closeButton: {
    background: 'none',
    border: 'none',
    color: ColorTokens.textSecondary,
    cursor: 'pointer',
    padding: SpacingTokens.sm,
    borderRadius: RadiusTokens.sm,
    fontSize: TypographyTokens.fontSizeLg,
    lineHeight: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '32px',
    minHeight: '32px',
    '&:hover': {
      backgroundColor: ColorTokens.primaryHover,
      color: ColorTokens.textPrimary,
    },
    '&:focus': {
      outline: '2px solid ' + ColorTokens.primary,
      outlineOffset: '2px',
    },
  },

  // Actions
  actions: {
    display: 'flex',
    gap: SpacingTokens.sm,
    justifyContent: 'flex-end',
  },

  // Animation states
  slideUp: {
    transform: 'translateY(0)',
    opacity: '1',
  },

  slideDown: {
    transform: 'translateY(100%)',
    opacity: '0',
  },

  slideLeft: {
    transform: 'translateX(0)',
    opacity: '1',
  },

  slideRight: {
    transform: 'translateX(100%)',
    opacity: '0',
  },

  fadeIn: {
    opacity: '1',
  },

  fadeOut: {
    opacity: '0',
  },

  // Drawer specific styles
  drawerLeft: {
    transform: 'translateX(0)',
  },

  drawerRight: {
    transform: 'translateX(0)',
  },

  // Centered modal
  centered: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Scrollable content
  scrollable: {
    overflow: 'auto',
    maxHeight: '70vh',
  },

  // Custom radius options
  radiusNone: {
    borderRadius: '0',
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

  // Shadow options
  shadowNone: {
    boxShadow: 'none',
  },

  shadowSm: {
    boxShadow: `0 1px 3px rgba(0, 0, 0, 0.1)`,
  },

  shadowMd: {
    boxShadow: `0 4px 6px rgba(0, 0, 0, 0.1)`,
  },

  shadowLg: {
    boxShadow: `0 10px 15px rgba(0, 0, 0, 0.1)`,
  },

  shadowXl: {
    boxShadow: `0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.15)`,
  },

  // Positioning
  top: {
    alignItems: 'flex-start',
    paddingTop: SpacingTokens.xl,
  },

  bottom: {
    alignItems: 'flex-end',
    paddingBottom: SpacingTokens.xl,
  },

  left: {
    justifyContent: 'flex-start',
    paddingLeft: SpacingTokens.xl,
  },

  right: {
    justifyContent: 'flex-end',
    paddingRight: SpacingTokens.xl,
  },

  // Responsive adjustments
  responsive: {
    '@media (max-width: 768px)': {
      width: '100vw',
      height: '100vh',
      maxWidth: 'none',
      maxHeight: 'none',
      margin: '0',
      borderRadius: '0',
    },
  },

  // Loading state
  loading: {
    opacity: '0.7',
    pointerEvents: 'none',
  },

  // Disabled state
  disabled: {
    opacity: '0.5',
    pointerEvents: 'none',
  },
});

/**
 * Dynamic styles for RSD Modal component
 */
export const createRsdDynamicStyles = () => css.create({
  // Custom background color
  withBackgroundColor: (color: string) => ({
    backgroundColor: color,
  }),

  // Custom border color
  withBorderColor: (color: string) => ({
    borderColor: color,
  }),

  // Custom text color
  withTextColor: (color: string) => ({
    color: color,
  }),

  // Custom width
  withWidth: (width: string | number) => ({
    width: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom height
  withHeight: (height: string | number) => ({
    height: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom max-width
  withMaxWidth: (width: string | number) => ({
    maxWidth: typeof width === 'number' ? `${width}px` : width,
  }),

  // Custom max-height
  withMaxHeight: (height: string | number) => ({
    maxHeight: typeof height === 'number' ? `${height}px` : height,
  }),

  // Custom z-index
  withZIndex: (zIndex: number) => ({
    zIndex: zIndex.toString(),
  }),

  // Custom padding
  withPadding: (padding: string | number) => ({
    padding: typeof padding === 'number' ? `${padding}px` : padding,
  }),

  // Custom margin
  withMargin: (margin: string | number) => ({
    margin: typeof margin === 'number' ? `${margin}px` : margin,
  }),

  // Custom border radius
  withBorderRadius: (radius: string | number) => ({
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
  }),

  // Custom shadow
  withShadow: (shadow: string) => ({
    boxShadow: shadow,
  }),

  // Custom overlay background
  withOverlayBackground: (color: string) => ({
    backgroundColor: color,
  }),
});
