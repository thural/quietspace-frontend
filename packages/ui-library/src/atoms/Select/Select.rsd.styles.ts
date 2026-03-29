/**
 * Select Consolidated RSD Styles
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
 * Create consolidated RSD styles for Select component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base select container styles (consolidated from native + RSD)
  selectContainer: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs + "px",
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },

  // Select wrapper styles (consolidated from native + RSD)
  selectWrapper: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
  },

  // Select input styles (consolidated from native + RSD)
  selectInput: {
    width: '100%',
    height: '44px',
    padding: theme.spacing.sm + "px " + theme.spacing.lg + "px " + theme.spacing.sm + "px " + theme.spacing.md + "px",
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    appearance: 'none',
    transition: 'all 0.2s ease-in-out',
    outline: 'none',
    textAlign: 'left',
    minHeight: '44px',
  },

  // Select input size variants (consolidated from native + RSD)
  selectInputXs: {
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightTight,
    padding: theme.spacing.xs + "px " + theme.spacing.lg + "px " + theme.spacing.xs + "px " + theme.spacing.sm + "px",
    minHeight: '32px',
  },

  selectInputSm: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightTight,
    padding: theme.spacing.sm + "px " + theme.spacing.lg + "px " + theme.spacing.sm + "px " + theme.spacing.sm + "px",
    minHeight: '36px',
  },

  selectInputLg: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightRelaxed,
    padding: theme.spacing.md + "px " + theme.spacing.xl + "px " + theme.spacing.md + "px " + theme.spacing.lg + "px",
    minHeight: '52px',
  },

  selectInputXl: {
    fontSize: theme.typography.fontSizeXl,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightRelaxed,
    padding: theme.spacing.lg + "px " + theme.spacing.xl + "px " + theme.spacing.lg + "px " + theme.spacing.xl + "px",
    minHeight: '60px',
  },

  // Select input states (consolidated from native + RSD)
  selectInputFocused: {
    borderColor: theme.colors.primary,
    borderWidth: '2px',
    boxShadow: `0 0 0 3px ${theme.colors.primary}30`,
  },

  selectInputDisabled: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    color: theme.colors.textSecondary,
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  selectInputError: {
    borderColor: theme.colors.error,
    borderWidth: '2px',
  },

  // Select arrow styles (consolidated from native + RSD)
  selectArrow: {
    position: 'absolute',
    right: theme.spacing.md + "px",
    top: '50%',
    transform: 'translateY(-50%)',
    width: '0',
    height: '0',
    borderStyle: 'solid',
    borderLeftWidth: '6px',
    borderRightWidth: '6px',
    borderTopWidth: '6px',
    borderBottomWidth: '0',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: theme.colors.textSecondary,
    pointerEvents: 'none',
    transition: 'transform 0.2s ease-in-out',
  },

  // Select arrow size variants (from native + RSD)
  selectArrowXs: {
    borderLeftWidth: '4px',
    borderRightWidth: '4px',
    borderTopWidth: '4px',
  },

  selectArrowSm: {
    borderLeftWidth: '5px',
    borderRightWidth: '5px',
    borderTopWidth: '5px',
  },

  selectArrowLg: {
    borderLeftWidth: '7px',
    borderRightWidth: '7px',
    borderTopWidth: '7px',
  },

  selectArrowXl: {
    borderLeftWidth: '8px',
    borderRightWidth: '8px',
    borderTopWidth: '8px',
  },

  // Select arrow states (consolidated from native + RSD)
  selectArrowDisabled: {
    borderTopColor: theme.colors.textSecondary,
    opacity: 0.6,
  },

  selectArrowOpen: {
    transform: 'translateY(-50%) rotate(180deg)',
  },

  // Dropdown container styles (from RSD)
  selectDropdown: {
    position: 'absolute',
    top: '100%',
    left: '0',
    right: '0',
    zIndex: '1000',
    backgroundColor: theme.colors.background,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxHeight: '200px',
    overflowY: 'auto',
    marginTop: theme.spacing.xs + "px",
    display: 'none',
  },

  selectDropdownOpen: {
    display: 'block',
  },

  // Dropdown option styles (from RSD)
  selectOption: {
    padding: theme.spacing.sm + "px " + theme.spacing.md + "px",
    fontSize: theme.typography.fontSizeMd,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    border: 'none',
    backgroundColor: 'transparent',
    width: '100%',
    textAlign: 'left',
    transition: 'background-color 0.2s ease',
  },

  selectOptionHover: {
    backgroundColor: theme.colors.surface,
  },

  selectOptionSelected: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  selectOptionDisabled: {
    color: theme.colors.textSecondary,
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  // Helper text styles (from RSD)
  selectHelperText: {
    fontSize: theme.typography.fontSizeSm,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs + "px",
  },

  selectHelperTextError: {
    color: theme.colors.error,
  },

  // Label styles (from RSD)
  selectLabel: {
    fontSize: theme.typography.fontSizeMd,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeightMedium,
    marginBottom: theme.spacing.xs + "px",
    display: 'block',
  },

  selectLabelRequired: {
    color: theme.colors.error,
    marginLeft: theme.spacing.xs + "px",
  },

  // Loading state styles (from RSD)
  selectLoading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
  },

  selectLoadingPlaceholder: {
    width: '100%',
    height: '40px',
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    position: 'relative',
    overflow: 'hidden',
  },

  // Animation keyframes (from RSD)
  selectAnimation: css.keyframes({
    '0%': {
      opacity: 0,
      transform: 'translateY(-10px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  }),

  // Animation styles (from RSD)
  selectAnimated: {
    animation: 'selectAnimation 0.2s ease-out',
  },

  // Interactive states (from RSD)
  selectHover: {
    borderColor: theme.colors.primary,
  },

  selectActive: {
    borderColor: theme.colors.primary,
    boxShadow: `0 0 0 3px ${theme.colors.primary}40`,
  },

  // Mobile responsive styles (from RSD)
  selectMobile: {
    minHeight: '44px',
  },

  selectInputMobile: {
    minHeight: '44px',
    fontSize: theme.typography.fontSizeMd,
  },

  // Accessibility styles (from RSD)
  selectSrOnly: {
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

  selectFocusIndicator: {
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: `2px solid ${theme.colors.primary}`,
    borderRadius: theme.radius.md,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  },

  selectFocusIndicatorVisible: {
    opacity: 1,
  },

  // Dark mode support (from RSD)
  darkMode: {
    '@media (prefers-color-scheme: dark)': {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
  },
});
