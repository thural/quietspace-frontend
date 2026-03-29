/**
 * Select RSD Styles
 *
 * React Strict DOM styles for Select component using css.create.
 * Provides comprehensive styling for all select variants and states.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming';

/**
 * Select RSD Styles
 * 
 * Comprehensive styling system for select components
 * using React Strict DOM css.create for universal compatibility.
 */
export const createSelectStyles = (theme: ThemeTokens = THEME_DEFAULTS) => ({
  /**
   * Base select container styles
   */
  selectContainer: css.create({
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  }),

  /**
   * Select wrapper styles
   */
  selectWrapper: css.create({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    width: '100%',
  }),

  /**
   * Select input styles
   */
  selectInput: css.create({
    width: '100%',
    height: '40px',
    padding: '8px 32px 8px 12px',
    border: '1px solid ' + theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    fontSize: '14px',
    lineHeight: '1.4',
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    appearance: 'none',
    transition: 'all 0.2s ease',
    outline: 'none',
  }),

  /**
   * Select input styles - focused state
   */
  selectInputFocused: css.create({
    borderColor: theme.colors.primary,
    boxShadow: '0 0 0 3px rgba(0, 122, 204, 0.2)',
  }),

  /**
   * Select input styles - disabled state
   */
  selectInputDisabled: css.create({
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
    color: '#6c757d',
    cursor: 'not-allowed',
    opacity: 0.6,
  }),

  /**
   * Select input styles - error state
   */
  selectInputError: css.create({
    borderColor: '#dc3545',
    backgroundColor: '#f8d7da',
  }),

  /**
   * Select arrow styles
   */
  selectArrow: css.create({
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '0',
    height: '0',
    borderLeft: '4px solid transparent',
    borderRight: '4px solid transparent',
    borderTop: '4px solid #333333',
    pointerEvents: 'none',
    transition: 'transform 0.2s ease',
  }),

  /**
   * Select arrow styles - disabled state
   */
  selectArrowDisabled: css.create({
    borderTopColor: '#6c757d',
  }),

  /**
   * Select arrow styles - open state
   */
  selectArrowOpen: css.create({
    transform: 'translateY(-50%) rotate(180deg)',
  }),

  /**
   * Small size variants
   */
  selectInputSm: css.create({
    height: '32px',
    padding: '6px 28px 6px 10px',
    fontSize: '12px',
  }),

  selectArrowSm: css.create({
    right: '10px',
    borderLeftWidth: '3px',
    borderRightWidth: '3px',
    borderTopWidth: '3px',
  }),

  /**
   * Large size variants
   */
  selectInputLg: css.create({
    height: '48px',
    padding: '10px 36px 10px 14px',
    fontSize: '16px',
  }),

  selectArrowLg: css.create({
    right: '14px',
    borderLeftWidth: '5px',
    borderRightWidth: '5px',
    borderTopWidth: '5px',
  }),

  /**
   * Extra small size variants
   */
  selectInputXs: css.create({
    height: '28px',
    padding: '4px 24px 4px 8px',
    fontSize: '11px',
  }),

  selectArrowXs: css.create({
    right: '8px',
    borderLeftWidth: '2px',
    borderRightWidth: '2px',
    borderTopWidth: '2px',
  }),

  /**
   * Extra large size variants
   */
  selectInputXl: css.create({
    height: '56px',
    padding: '12px 40px 12px 16px',
    fontSize: '18px',
  }),

  selectArrowXl: css.create({
    right: '16px',
    borderLeftWidth: '6px',
    borderRightWidth: '6px',
    borderTopWidth: '6px',
  }),

  /**
   * Dropdown container styles
   */
  selectDropdown: css.create({
    position: 'absolute',
    top: '100%',
    left: '0',
    right: '0',
    zIndex: 1000,
    backgroundColor: theme.colors.background,
    border: '1px solid ' + theme.colors.border,
    borderRadius: theme.radius.md,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxHeight: '200px',
    overflowY: 'auto',
    marginTop: '4px',
    display: 'none',
  }),

  /**
   * Dropdown container styles - open state
   */
  selectDropdownOpen: css.create({
    display: 'block',
  }),

  /**
   * Dropdown option styles
   */
  selectOption: css.create({
    padding: '8px 12px',
    fontSize: '14px',
    lineHeight: '1.4',
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    border: 'none',
    backgroundColor: 'transparent',
    width: '100%',
    textAlign: 'left',
    transition: 'background-color 0.2s ease',
  }),

  /**
   * Dropdown option styles - hover state
   */
  selectOptionHover: css.create({
    backgroundColor: '#f8f9fa',
  }),

  /**
   * Dropdown option styles - selected state
   */
  selectOptionSelected: css.create({
    backgroundColor: '#007acc',
    color: '#ffffff',
  }),

  /**
   * Dropdown option styles - disabled state
   */
  selectOptionDisabled: css.create({
    color: '#6c757d',
    cursor: 'not-allowed',
    opacity: 0.6,
  }),

  /**
   * Helper text styles
   */
  selectHelperText: css.create({
    fontSize: '12px',
    lineHeight: '1.4',
    color: '#6c757d',
    marginTop: '4px',
  }),

  /**
   * Helper text styles - error state
   */
  selectHelperTextError: css.create({
    color: '#dc3545',
  }),

  /**
   * Label styles
   */
  selectLabel: css.create({
    fontSize: '14px',
    lineHeight: '1.4',
    color: theme.colors.textPrimary,
    fontWeight: '500',
    marginBottom: '4px',
    display: 'block',
  }),

  /**
   * Label styles - required indicator
   */
  selectLabelRequired: css.create({
    color: '#dc3545',
    marginLeft: '4px',
  }),

  /**
   * Loading state styles
   */
  selectLoading: css.create({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
  }),

  selectLoadingPlaceholder: css.create({
    width: '100%',
    height: '40px',
    border: '1px solid #e9ecef',
    borderRadius: theme.radius.md,
    backgroundColor: '#f8f9fa',
    position: 'relative',
    overflow: 'hidden',
  }),

  /**
   * Animation keyframes
   */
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

  /**
   * Animation styles
   */
  selectAnimated: css.create({
    animation: 'selectAnimation 0.2s ease-out',
  }),

  /**
   * Hover state styles
   */
  selectHover: css.create({
    borderColor: theme.colors.primary,
  }),

  /**
   * Active state styles
   */
  selectActive: css.create({
    borderColor: '#0056b3',
    boxShadow: '0 0 0 3px rgba(0, 122, 204, 0.3)',
  }),

  /**
   * Mobile responsive styles
   */
  selectMobile: css.create({
    minHeight: '44px',
  }),

  selectInputMobile: css.create({
    minHeight: '44px',
    fontSize: '16px',
  }),

  /**
   * Screen reader only styles
   */
  selectSrOnly: css.create({
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
  }),

  /**
   * Focus indicator styles
   */
  selectFocusIndicator: css.create({
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: '2px solid #007acc',
    borderRadius: '8px',
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  }),

  /**
   * Focus indicator styles - visible state
   */
  selectFocusIndicatorVisible: css.create({
    opacity: 1,
  }),
};
