/**
 * Switch RSD Styles
 *
 * React Strict DOM styles for Switch component using css.create.
 * Provides comprehensive styling for all switch variants and states.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming'

/**
 * Switch RSD Styles
 * 
 * Comprehensive styling system for switch components
 * using React Strict DOM css.create for universal compatibility.
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS) => ({
  /**
   * Base switch container styles
   */
  switchContainer: css.create({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  }),

  /**
   * Switch label styles
   */
  switchLabel: css.create({
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    color: theme.colors.textPrimary,
    userSelect: 'none',
  }),

  /**
   * Switch input wrapper styles
   */
  switchInput: css.create({
    position: 'relative',
    display: 'inline-block',
    width: '40px',
    height: '20px',
  }),

  /**
   * Hidden checkbox input styles
   */
  switchCheckbox: css.create({
    opacity: 0,
    width: 0,
    height: 0,
  }),

  /**
   * Switch slider (track) styles - default state
   */
  switchSlider: css.create({
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background,
    transition: 'all 0.2s ease',
    borderRadius: theme.radius.sm,
  }),

  /**
   * Switch slider thumb (handle) styles
   */
  switchSliderBefore: css.create({
    position: 'absolute',
    content: '""',
    height: '16px',
    width: '16px',
    left: '2px',
    bottom: '2px',
    backgroundColor: theme.colors.background,
    transition: 'all 0.2s ease',
    borderRadius: '50%',
  }),

  /**
   * Switch slider styles - checked state
   */
  switchSliderChecked: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Switch slider thumb styles - checked state
   */
  switchSliderBeforeChecked: css.create({
    transform: 'translateX(20px)',
  }),

  /**
   * Switch slider styles - focus state
   */
  switchSliderFocus: css.create({
    boxShadow: '0 0 0 3px rgba(40, 167, 69, 0.2)',
  }),

  /**
   * Switch slider styles - disabled state
   */
  switchSliderDisabled: css.create({
    backgroundColor: theme.colors.background,
    opacity: 0.6,
    cursor: 'not-allowed',
  }),

  /**
   * Small size variants
   */
  switchInputSm: css.create({
    width: '32px',
    height: '16px',
  }),

  switchSliderSm: css.create({
    borderRadius: theme.radius.sm,
  }),

  switchSliderBeforeSm: css.create({
    height: '12px',
    width: '12px',
    left: '2px',
    bottom: '2px',
  }),

  switchSliderBeforeCheckedSm: css.create({
    transform: 'translateX(16px)',
  }),

  /**
   * Large size variants
   */
  switchInputLg: css.create({
    width: '48px',
    height: '24px',
  }),

  switchSliderLg: css.create({
    borderRadius: theme.radius.sm,
  }),

  switchSliderBeforeLg: css.create({
    height: '18px',
    width: '18px',
    left: '3px',
    bottom: '3px',
  }),

  switchSliderBeforeCheckedLg: css.create({
    transform: 'translateX(24px)',
  }),

  /**
   * Label size variants
   */
  switchLabelSm: css.create({
    fontSize: '12px',
  }),

  switchLabelLg: css.create({
    fontSize: '16px',
  }),

  /**
   * Mobile responsive styles
   */
  switchMobile: css.create({
    minWidth: '44px',
    minHeight: '44px',
  }),

  switchSliderMobile: css.create({
    minHeight: '24px',
  }),

  switchSliderBeforeMobile: css.create({
    minHeight: '20px',
    minWidth: '20px',
  }),

  /**
   * Animation keyframes
   */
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

  /**
   * Switch hover state
   */
  switchHover: css.create({
    transform: 'scale(1.02)',
    transition: 'transform 0.2s ease-out',
  }),

  /**
   * Switch active state
   */
  switchActive: css.create({
    transform: 'scale(0.98)',
    transition: 'transform 0.1s ease-out',
  }),
};
