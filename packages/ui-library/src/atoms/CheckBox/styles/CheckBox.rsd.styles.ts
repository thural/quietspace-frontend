/**
 * CheckBox Consolidated RSD Styles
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
 * Create consolidated RSD styles for CheckBox component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base checkbox container styles (consolidated from native + RSD)
  checkBoxContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.sm + "px",
    position: 'relative',
    justifyContent: 'flex-start',
  },

  // Checkbox wrapper styles (consolidated from native + RSD)
  checkBoxWrapper: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    cursor: 'pointer',
    justifyContent: 'flex-start',
  },

  // Hidden checkbox input styles (consolidated from native + RSD)
  checkBoxInput: {
    position: 'absolute',
    opacity: 0,
    cursor: 'pointer',
    height: 0,
    width: 0,
  },

  // Custom checkbox visual styles (consolidated from native + RSD)
  checkBoxVisual: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    border: `2px solid ${theme.colors.border}`,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    transition: 'all 0.2s ease-in-out',
    flexShrink: 0,
  },

  // Checkbox visual size variants (consolidated from native + RSD)
  checkBoxVisualXs: {
    width: '16px',
    height: '16px',
  },

  checkBoxVisualSm: {
    width: '20px',
    height: '20px',
  },

  checkBoxVisualMd: {
    width: '24px',
    height: '24px',
  },

  checkBoxVisualLg: {
    width: '28px',
    height: '28px',
  },

  checkBoxVisualXl: {
    width: '32px',
    height: '32px',
  },

  // Checkbox visual states (consolidated from native + RSD)
  checkBoxVisualChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  checkBoxVisualDisabled: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  checkBoxVisualError: {
    borderColor: theme.colors.error,
    borderWidth: '2px',
  },

  checkBoxVisualFocused: {
    borderColor: theme.colors.primary,
    borderWidth: '3px',
    outline: `2px solid ${theme.colors.primary}`,
    outlineOffset: '2px',
    boxShadow: `0 0 0 3px ${theme.colors.primary}30`,
  },

  // Checkbox wrapper states (from native + RSD)
  checkBoxWrapperDisabled: {
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  // Checkbox checkmark styles (consolidated from native + RSD)
  checkBoxCheckmark: {
    position: 'absolute',
    display: 'none',
    left: '6px',
    top: '2px',
    width: '6px',
    height: '10px',
    border: 'solid #ffffff',
    borderWidth: '0 2px 2px 0',
    transform: 'rotate(45deg) scale(0)',
    opacity: 0,
    transition: 'all 0.2s ease-in-out',
  },

  // Checkbox checkmark size variants (consolidated from native + RSD)
  checkBoxCheckmarkXs: {
    width: '8px',
    height: '8px',
    left: '3px',
    top: '1px',
  },

  checkBoxCheckmarkSm: {
    width: '10px',
    height: '10px',
    left: '4px',
    top: '1px',
  },

  checkBoxCheckmarkMd: {
    width: '12px',
    height: '12px',
    left: '6px',
    top: '2px',
  },

  checkBoxCheckmarkLg: {
    width: '14px',
    height: '14px',
    left: '8px',
    top: '3px',
  },

  checkBoxCheckmarkXl: {
    width: '16px',
    height: '16px',
    left: '10px',
    top: '4px',
  },

  // Checkbox checkmark visible state (from RSD)
  checkBoxCheckmarkVisible: {
    display: 'block',
    opacity: 1,
    transform: 'scale(1)',
  },

  // Checkbox label styles (from RSD)
  checkBoxLabel: {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    userSelect: 'none',
  },

  // Checkbox label size variants (from RSD)
  checkBoxLabelXs: {
    fontSize: theme.typography.fontSizeXs,
  },

  checkBoxLabelSm: {
    fontSize: theme.typography.fontSizeSm,
  },

  checkBoxLabelLg: {
    fontSize: theme.typography.fontSizeLg,
  },

  checkBoxLabelXl: {
    fontSize: theme.typography.fontSizeXl,
  },

  // Error message styles (from RSD)
  checkBoxError: {
    marginTop: theme.spacing.xs + "px",
    padding: theme.spacing.xs + "px " + theme.spacing.sm + "px",
    backgroundColor: theme.colors.surface,
    color: theme.colors.error,
    fontSize: theme.typography.fontSizeSm,
    borderRadius: theme.radius.sm,
    border: `1px solid ${theme.colors.border}`,
  },

  // Focus indicator styles (from RSD)
  checkBoxFocusIndicator: {
    position: 'absolute',
    top: '-4px',
    left: '-4px',
    right: '-4px',
    bottom: '-4px',
    border: `2px solid ${theme.colors.primary}`,
    borderRadius: theme.radius.sm,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  },

  checkBoxFocusIndicatorVisible: {
    opacity: 1,
  },

  // Loading state styles (from RSD)
  checkBoxLoading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '20px',
  },

  checkBoxLoadingPlaceholder: {
    width: '20px',
    height: '20px',
    border: `2px solid ${theme.colors.border}`,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    position: 'relative',
    overflow: 'hidden',
  },

  // Animation keyframes (from RSD)
  checkBoxAnimation: css.keyframes({
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  }),

  // Animation styles (from RSD)
  checkBoxAnimated: {
    animation: 'checkBoxAnimation 1s linear infinite',
  },

  // Interactive states (from RSD)
  checkBoxHover: {
    transform: 'scale(1.05)',
    transition: 'transform 0.2s ease-out',
  },

  checkBoxActive: {
    transform: 'scale(0.95)',
    transition: 'transform 0.1s ease-out',
  },

  // Mobile responsive styles (from RSD)
  checkBoxMobile: {
    minHeight: '44px',
    minWidth: '44px',
  },

  checkBoxVisualMobile: {
    minHeight: '24px',
    minWidth: '24px',
  },

  // Accessibility styles (from RSD)
  checkBoxSrOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  },

  // Dark mode support (from RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
  },
});
