/**
 * Switch Consolidated RSD Styles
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
 * Create consolidated RSD styles for Switch component
 * Merges universal patterns from native and RSD implementations
 */
export const createRsdStyles = (theme: ThemeTokens = THEME_DEFAULTS) => css.create({
  // Base switch container styles (consolidated from native + RSD)
  switchContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: theme.spacing.md + "px",
  },

  // Switch label styles (consolidated from native + RSD)
  switchLabel: {
    fontFamily: theme.typography.fontFamilyPrimary,
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightNormal,
    color: theme.colors.textPrimary,
    textAlign: 'left',
    userSelect: 'none',
  },

  switchLabelSm: {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightTight,
  },

  switchLabelLg: {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightMedium,
    lineHeight: theme.typography.lineHeightRelaxed,
  },

  // Switch input wrapper styles (consolidated from native + RSD)
  switchInput: {
    position: 'relative',
    display: 'inline-block',
    width: '50px',
    height: '24px',
  },

  switchInputSm: {
    width: '40px',
    height: '20px',
  },

  switchInputLg: {
    width: '60px',
    height: '28px',
  },

  // Hidden checkbox input styles (from native + RSD)
  switchCheckbox: {
    opacity: 0,
    width: 0,
    height: 0,
    position: 'absolute',
  },

  // Switch slider (track) styles (consolidated from native + RSD)
  switchSlider: {
    position: 'absolute',
    cursor: 'pointer',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: theme.colors.border,
    transition: 'all 0.2s ease-in-out',
    borderRadius: '24px',
  },

  switchSliderSm: {
    borderRadius: '20px',
  },

  switchSliderLg: {
    borderRadius: '28px',
  },

  // Switch slider states (consolidated from native + RSD)
  switchSliderChecked: {
    backgroundColor: theme.colors.primary,
  },

  switchSliderDisabled: {
    backgroundColor: theme.colors.border,
    cursor: 'not-allowed',
    opacity: 0.6,
  },

  switchSliderFocus: {
    boxShadow: `0 0 0 3px ${theme.colors.primary}30`,
  },

  // Switch slider thumb (handle) styles (consolidated from native + RSD)
  switchSliderThumb: {
    position: 'absolute',
    content: '""',
    height: '18px',
    width: '18px',
    left: '3px',
    bottom: '3px',
    backgroundColor: '#ffffff',
    transition: 'all 0.2s ease-in-out',
    borderRadius: '50%',
  },

  switchSliderThumbSm: {
    height: '14px',
    width: '14px',
    left: '3px',
    bottom: '3px',
  },

  switchSliderThumbLg: {
    height: '22px',
    width: '22px',
    left: '3px',
    bottom: '3px',
  },

  // Switch slider thumb states (consolidated from native + RSD)
  switchSliderThumbChecked: {
    transform: 'translateX(26px)',
  },

  switchSliderThumbCheckedSm: {
    transform: 'translateX(20px)',
  },

  switchSliderThumbCheckedLg: {
    transform: 'translateX(32px)',
  },

  // Interactive states (from RSD)
  switchHover: {
    transform: 'scale(1.02)',
    transition: 'transform 0.2s ease-out',
  },

  switchActive: {
    transform: 'scale(0.98)',
    transition: 'transform 0.1s ease-out',
  },

  // Mobile responsive styles (from RSD)
  switchMobile: {
    minWidth: '44px',
    minHeight: '44px',
  },

  switchSliderMobile: {
    minHeight: '24px',
  },

  switchSliderThumbMobile: {
    minHeight: '20px',
    minWidth: '20px',
  },

  // Animation keyframes (from RSD)
  switchAnimation: css.keyframes({
    '0%': {
      transform: 'scale(1)',
    },
    '50%': {
      transform: 'scale(1.1)',
    },
    '100%': {
      transform: 'scale(1)',
    },
  }),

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
