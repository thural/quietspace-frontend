/**
 * Modal Consolidated RSD Styles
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
 * Create consolidated RSD styles for Modal component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Modal overlay styles (consolidated from native + RSD)
  modalOverlay: {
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
    padding: theme.spacing.md + "px",
  },

  modalOverlayFullscreen: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },

  // Modal container styles (consolidated from native + RSD)
  modalContainer: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg + "px",
    maxWidth: '90%',
    maxHeight: '90%',
    minWidth: '280px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.15)',
    overflow: 'auto',
    position: 'relative',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  },

  // Modal size variants (consolidated from native + RSD)
  modalContainerSm: {
    maxWidth: '320px',
    minWidth: '280px',
  },

  modalContainerMd: {
    maxWidth: '480px',
    minWidth: '320px',
  },

  modalContainerLg: {
    maxWidth: '640px',
    minWidth: '480px',
  },

  modalContainerXl: {
    maxWidth: '800px',
    minWidth: '640px',
  },

  modalContainerFullscreen: {
    width: '100%',
    height: '100%',
    maxWidth: '100%',
    maxHeight: '100%',
    borderRadius: '0',
    padding: '0',
  },

  // Modal variant styles (consolidated from native + RSD)
  modalContainerDrawer: {
    position: 'fixed',
    bottom: '0',
    left: '0',
    right: '0',
    borderRadius: theme.radius.lg,
    borderBottomLeftRadius: '0',
    borderBottomRightRadius: '0',
    padding: theme.spacing.lg + "px",
    maxHeight: '80%',
  },

  modalContainerPopover: {
    borderRadius: theme.radius.md,
    padding: theme.spacing.md + "px",
    maxWidth: '300px',
    minWidth: '200px',
  },

  modalContainerTooltip: {
    borderRadius: theme.radius.sm,
    padding: theme.spacing.sm + "px",
    maxWidth: '250px',
    minWidth: '150px',
  },

  // Modal section styles (consolidated from native + RSD)
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md + "px",
    paddingBottom: theme.spacing.md + "px",
    borderBottom: `1px solid ${theme.colors.border}`,
  },

  modalHeaderContent: {
    flex: '1',
  },

  modalTitle: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textPrimary,
    margin: '0 0 ' + theme.spacing.xs + "px" + ' 0',
    flex: '1',
  },

  modalSubtitle: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    margin: theme.spacing.xs + "px" + ' 0 0 0',
    lineHeight: '20px',
  },

  modalContent: {
    flex: '1',
    marginBottom: theme.spacing.md + "px",
    maxHeight: '60vh',
    overflow: 'auto',
  },

  modalContentScrollable: {
    maxHeight: '400px',
  },

  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
    marginTop: theme.spacing.md + "px",
    paddingTop: theme.spacing.md + "px",
    borderTop: `1px solid ${theme.colors.border}`,
  },

  // Close button styles (from RSD)
  closeButton: {
    background: 'none',
    border: 'none',
    color: theme.colors.textSecondary,
    cursor: 'pointer',
    padding: theme.spacing.sm + "px",
    borderRadius: theme.radius.sm,
    fontSize: theme.typography.fontSizeLg,
    lineHeight: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '32px',
    minHeight: '32px',
    '&:hover': {
      backgroundColor: theme.colors.primary + '10',
      color: theme.colors.textPrimary,
    },
    '&:focus': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: '2px',
    },
  },

  // Actions (from RSD)
  actions: {
    display: 'flex',
    gap: theme.spacing.sm + "px",
    justifyContent: 'flex-end',
  },

  // Modal states (consolidated from native + RSD)
  modalOpen: {
    opacity: '1',
    transform: 'scale(1)',
  },

  modalClosing: {
    opacity: '0',
    transform: 'scale(0.95)',
  },

  modalLoading: {
    opacity: '0.7',
    pointerEvents: 'none',
  },

  modalDisabled: {
    opacity: '0.5',
    pointerEvents: 'none',
  },

  // Animation states (from RSD)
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

  // Drawer specific styles (from native + RSD)
  drawerLeft: {
    transform: 'translateX(0)',
  },

  drawerRight: {
    transform: 'translateX(0)',
  },

  // Centered modal (from RSD)
  centered: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Scrollable content (from RSD)
  scrollable: {
    overflow: 'auto',
    maxHeight: '70vh',
  },

  // Radius variants (from RSD)
  radiusNone: {
    borderRadius: '0',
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

  // Shadow variants (from RSD)
  shadowNone: {
    boxShadow: 'none',
  },

  shadowSm: {
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },

  shadowMd: {
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },

  shadowLg: {
    boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)',
  },

  shadowXl: {
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.15)',
  },

  // Positioning (from RSD)
  top: {
    alignItems: 'flex-start',
    paddingTop: theme.spacing.xl + "px",
  },

  bottom: {
    alignItems: 'flex-end',
    paddingBottom: theme.spacing.xl + "px",
  },

  left: {
    justifyContent: 'flex-start',
    paddingLeft: theme.spacing.xl + "px",
  },

  right: {
    justifyContent: 'flex-end',
    paddingRight: theme.spacing.xl + "px",
  },

  // Responsive adjustments (from RSD)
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

  // Accessibility styles (from native)
  highContrast: {
    borderWidth: '2px',
    borderColor: theme.colors.textPrimary,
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
