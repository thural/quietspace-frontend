/**
 * Dropdown Consolidated RSD Styles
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
 * Create consolidated RSD styles for Dropdown component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base dropdown container styles (consolidated from native + RSD)
  dropdownContainer: {
    position: 'relative',
    display: 'inline-block',
    width: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },

  // Dropdown trigger styles (consolidated from native + RSD)
  dropdownTrigger: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: '44px',
    padding: theme.spacing.sm + "px " + theme.spacing.md + "px",
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    outline: 'none',
    textAlign: 'left',
  },

  // Dropdown trigger size variants (consolidated from native + RSD)
  dropdownTriggerXs: {
    padding: theme.spacing.xs + "px " + theme.spacing.sm + "px",
    minHeight: '32px',
    fontSize: theme.typography.fontSizeXs,
    fontWeight: theme.typography.fontWeightMedium,
  },

  dropdownTriggerSm: {
    padding: theme.spacing.sm + "px " + theme.spacing.sm + "px",
    minHeight: '36px',
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
  },

  dropdownTriggerLg: {
    padding: theme.spacing.md + "px " + theme.spacing.lg + "px",
    minHeight: '52px',
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightMedium,
  },

  dropdownTriggerXl: {
    padding: theme.spacing.lg + "px " + theme.spacing.xl + "px",
    minHeight: '60px',
    fontSize: theme.typography.fontSizeXl,
    fontWeight: theme.typography.fontWeightMedium,
  },

  // Dropdown trigger variants (consolidated from native + RSD)
  dropdownTriggerOutlined: {
    backgroundColor: 'transparent',
    borderWidth: '2px',
  },

  dropdownTriggerFilled: {
    backgroundColor: theme.colors.surface,
    borderColor: 'transparent',
  },

  dropdownTriggerMinimal: {
    border: 'none',
    backgroundColor: 'transparent',
    padding: '0',
    height: 'auto',
  },

  // Dropdown trigger states (consolidated from native + RSD)
  dropdownTriggerFocused: {
    borderColor: theme.colors.primary,
    borderWidth: '2px',
    boxShadow: `0 0 0 3px ${theme.colors.primary}30`,
  },

  dropdownTriggerDisabled: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    color: theme.colors.textSecondary,
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  dropdownTriggerError: {
    borderColor: theme.colors.error,
    borderWidth: '2px',
  },

  // Dropdown trigger text styles (consolidated from native + RSD)
  dropdownTriggerText: {
    flex: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    textAlign: 'left',
  },

  dropdownTriggerPlaceholder: {
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },

  // Dropdown arrow styles (consolidated from native + RSD)
  dropdownArrow: {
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
    marginLeft: theme.spacing.sm + "px",
    transition: 'transform 0.2s ease-in-out',
    flexShrink: 0,
  },

  // Dropdown arrow size variants (from RSD)
  dropdownArrowXs: {
    borderLeftWidth: '2px',
    borderRightWidth: '2px',
    borderTopWidth: '2px',
  },

  dropdownArrowSm: {
    borderLeftWidth: '3px',
    borderRightWidth: '3px',
    borderTopWidth: '3px',
  },

  dropdownArrowLg: {
    borderLeftWidth: '5px',
    borderRightWidth: '5px',
    borderTopWidth: '5px',
  },

  dropdownArrowXl: {
    borderLeftWidth: '6px',
    borderRightWidth: '6px',
    borderTopWidth: '6px',
  },

  // Dropdown arrow states (consolidated from native + RSD)
  dropdownArrowOpen: {
    transform: 'rotate(180deg)',
  },

  dropdownArrowDisabled: {
    borderTopColor: theme.colors.textSecondary,
  },

  // Dropdown clear button styles (consolidated from native + RSD)
  dropdownClearButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    borderRadius: '10px',
    backgroundColor: theme.colors.surface,
    color: theme.colors.textSecondary,
    fontSize: '16px',
    fontWeight: 'bold',
    marginLeft: theme.spacing.sm + "px",
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: '4px',
    transition: 'color 0.2s ease',
  },

  dropdownClearButtonHover: {
    color: theme.colors.textPrimary,
  },

  // Dropdown menu styles (from RSD)
  dropdownMenu: {
    position: 'absolute',
    zIndex: '1000',
    backgroundColor: theme.colors.background,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    minWidth: '100%',
    maxHeight: '200px',
    overflowY: 'auto',
    display: 'none',
  },

  dropdownMenuOpen: {
    display: 'block',
  },

  // Dropdown menu positioning variants (from RSD)
  dropdownMenuBottomLeft: {
    top: '100%',
    left: '0',
    marginTop: theme.spacing.xs + "px",
  },

  dropdownMenuBottomRight: {
    top: '100%',
    right: '0',
    marginTop: theme.spacing.xs + "px",
  },

  dropdownMenuTopLeft: {
    bottom: '100%',
    left: '0',
    marginBottom: theme.spacing.xs + "px",
  },

  dropdownMenuTopRight: {
    bottom: '100%',
    right: '0',
    marginBottom: theme.spacing.xs + "px",
  },

  dropdownMenuCenter: {
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  },

  // Dropdown option styles (from RSD)
  dropdownOption: {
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
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm + "px",
  },

  dropdownOptionHover: {
    backgroundColor: theme.colors.surface,
  },

  dropdownOptionSelected: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
  },

  dropdownOptionDisabled: {
    color: theme.colors.textSecondary,
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  // Dropdown option content styles (from RSD)
  dropdownOptionText: {
    flex: 1,
  },

  dropdownOptionDescription: {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginTop: '2px',
  },

  dropdownOptionDescriptionSelected: {
    color: 'rgba(255, 255, 255, 0.8)',
  },

  dropdownOptionIcon: {
    width: '16px',
    height: '16px',
    flexShrink: 0,
  },

  // Dropdown option checkbox styles (from RSD)
  dropdownOptionCheckbox: {
    width: '16px',
    height: '16px',
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.sm,
    marginRight: theme.spacing.sm + "px",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  dropdownOptionCheckboxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  dropdownOptionCheckboxCheckmark: {
    width: '8px',
    height: '8px',
    border: 'solid #ffffff',
    borderWidth: '0 2px 2px 0',
    transform: 'rotate(45deg)',
  },

  // Dropdown group styles (from RSD)
  dropdownGroup: {
    padding: theme.spacing.sm + "px " + theme.spacing.md + "px 4px " + theme.spacing.md + "px",
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightSemibold,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    borderBottom: `1px solid ${theme.colors.border}`,
    marginBottom: '4px',
  },

  // Dropdown search input styles (from RSD)
  dropdownSearch: {
    width: '100%',
    padding: theme.spacing.sm + "px " + theme.spacing.md + "px",
    border: 'none',
    borderBottom: `1px solid ${theme.colors.border}`,
    fontSize: theme.typography.fontSizeMd,
    outline: 'none',
  },

  // Loading state styles (from RSD)
  dropdownLoading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
  },

  dropdownLoadingPlaceholder: {
    width: '100%',
    height: '40px',
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    position: 'relative',
    overflow: 'hidden',
  },

  // Animation keyframes (from RSD)
  dropdownAnimation: css.keyframes({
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
  dropdownAnimated: {
    animation: 'dropdownAnimation 0.2s ease-out',
  },

  // Interactive states (from RSD)
  dropdownHover: {
    borderColor: theme.colors.primary,
  },

  dropdownActive: {
    borderColor: theme.colors.primary,
    boxShadow: `0 0 0 3px ${theme.colors.primary}40`,
  },

  // Mobile responsive styles (from RSD)
  dropdownMobile: {
    minHeight: '44px',
  },

  dropdownTriggerMobile: {
    minHeight: '44px',
    fontSize: theme.typography.fontSizeMd,
  },

  // Accessibility styles (from RSD)
  dropdownSrOnly: {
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

  dropdownFocusIndicator: {
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: `2px solid ${theme.colors.primary}`,
    borderRadius: theme.radius.sm,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  },

  dropdownFocusIndicatorVisible: {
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
