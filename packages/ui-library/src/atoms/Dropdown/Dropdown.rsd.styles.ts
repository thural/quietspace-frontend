/**
 * Dropdown RSD Styles
 *
 * React Strict DOM styles for Dropdown component using css.create.
 * Provides comprehensive styling for all dropdown variants and states.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { THEME_DEFAULTS } from '@quiet-space/core-theming'

/**
 * Dropdown RSD Styles
 * 
 * Comprehensive styling system for dropdown components
 * using React Strict DOM css.create for universal compatibility.
 */
export const createStyles = (theme: ThemeTokens = THEME_DEFAULTS) => ({
  /**
   * Base dropdown container styles
   */
  dropdownContainer: css.create({
    position: 'relative',
    display: 'inline-block',
    width: '100%',
  }),

  /**
   * Dropdown trigger styles
   */
  dropdownTrigger: css.create({
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: '40px',
    padding: '8px 12px',
    border: '1px solid ' + theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    fontSize: '14px',
    lineHeight: '1.4',
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
  }),

  /**
   * Dropdown trigger styles - focused state
   */
  dropdownTriggerFocused: css.create({
    borderColor: '#007acc',
    boxShadow: '0 0 0 3px rgba(0, 122, 204, 0.2)',
  }),

  /**
   * Dropdown trigger styles - disabled state
   */
  dropdownTriggerDisabled: css.create({
    backgroundColor: theme.colors.background,
    borderColor: '#e9ecef',
    color: theme.colors.textPrimary,
    cursor: 'not-allowed',
    opacity: 0.6,
  }),

  /**
   * Dropdown trigger styles - error state
   */
  dropdownTriggerError: css.create({
    borderColor: '#dc3545',
    backgroundColor: theme.colors.background,
  }),

  /**
   * Dropdown trigger styles - outlined variant
   */
  dropdownTriggerOutlined: css.create({
    backgroundColor: 'transparent',
    borderWidth: '2px',
  }),

  /**
   * Dropdown trigger styles - filled variant
   */
  dropdownTriggerFilled: css.create({
    backgroundColor: theme.colors.background,
    borderColor: 'transparent',
  }),

  /**
   * Dropdown trigger styles - minimal variant
   */
  dropdownTriggerMinimal: css.create({
    border: 'none',
    backgroundColor: 'transparent',
    padding: '0',
    height: 'auto',
  }),

  /**
   * Dropdown trigger text styles
   */
  dropdownTriggerText: css.create({
    flex: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  }),

  /**
   * Dropdown trigger placeholder text
   */
  dropdownTriggerPlaceholder: css.create({
    color: theme.colors.textPrimary,
  }),

  /**
   * Dropdown arrow styles
   */
  dropdownArrow: css.create({
    width: '0',
    height: '0',
    borderLeft: '4px solid transparent',
    borderRight: '4px solid transparent',
    borderTop: '4px solid #333333',
    marginLeft: '8px',
    transition: 'transform 0.2s ease',
    flexShrink: 0,
  }),

  /**
   * Dropdown arrow styles - open state
   */
  dropdownArrowOpen: css.create({
    transform: 'rotate(180deg)',
  }),

  /**
   * Dropdown arrow styles - disabled state
   */
  dropdownArrowDisabled: css.create({
    borderTopColor: '#6c757d',
  }),

  /**
   * Small size variants
   */
  dropdownTriggerSm: css.create({
    height: '32px',
    padding: '6px 10px',
    fontSize: '12px',
  }),

  dropdownArrowSm: css.create({
    borderLeftWidth: '3px',
    borderRightWidth: '3px',
    borderTopWidth: '3px',
  }),

  /**
   * Large size variants
   */
  dropdownTriggerLg: css.create({
    height: '48px',
    padding: '10px 14px',
    fontSize: '16px',
  }),

  dropdownArrowLg: css.create({
    borderLeftWidth: '5px',
    borderRightWidth: '5px',
    borderTopWidth: '5px',
  }),

  /**
   * Extra small size variants
   */
  dropdownTriggerXs: css.create({
    height: '28px',
    padding: '4px 8px',
    fontSize: '11px',
  }),

  dropdownArrowXs: css.create({
    borderLeftWidth: '2px',
    borderRightWidth: '2px',
    borderTopWidth: '2px',
  }),

  /**
   * Extra large size variants
   */
  dropdownTriggerXl: css.create({
    height: '56px',
    padding: '12px 16px',
    fontSize: '18px',
  }),

  dropdownArrowXl: css.create({
    borderLeftWidth: '6px',
    borderRightWidth: '6px',
    borderTopWidth: '6px',
  }),

  /**
   * Dropdown menu styles
   */
  dropdownMenu: css.create({
    position: 'absolute',
    zIndex: 1000,
    backgroundColor: theme.colors.background,
    border: '1px solid ' + theme.colors.border,
    borderRadius: theme.radius.sm,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    minWidth: '100%',
    maxHeight: '200px',
    overflowY: 'auto',
    display: 'none',
  }),

  /**
   * Dropdown menu styles - open state
   */
  dropdownMenuOpen: css.create({
    display: 'block',
  }),

  /**
   * Dropdown menu styles - positioned variants
   */
  dropdownMenuBottomLeft: css.create({
    top: '100%',
    left: '0',
    marginTop: '4px',
  }),

  dropdownMenuBottomRight: css.create({
    top: '100%',
    right: '0',
    marginTop: '4px',
  }),

  dropdownMenuTopLeft: css.create({
    bottom: '100%',
    left: '0',
    marginBottom: '4px',
  }),

  dropdownMenuTopRight: css.create({
    bottom: '100%',
    right: '0',
    marginBottom: '4px',
  }),

  dropdownMenuCenter: css.create({
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  }),

  /**
   * Dropdown option styles
   */
  dropdownOption: css.create({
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
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }),

  /**
   * Dropdown option styles - hover state
   */
  dropdownOptionHover: css.create({
    backgroundColor: theme.colors.background,
  }),

  /**
   * Dropdown option styles - selected state
   */
  dropdownOptionSelected: css.create({
    backgroundColor: theme.colors.background,
    color: theme.colors.textPrimary,
  }),

  /**
   * Dropdown option styles - disabled state
   */
  dropdownOptionDisabled: css.create({
    color: theme.colors.textPrimary,
    cursor: 'not-allowed',
    opacity: 0.6,
  }),

  /**
   * Dropdown option text styles
   */
  dropdownOptionText: css.create({
    flex: 1,
  }),

  /**
   * Dropdown option description styles
   */
  dropdownOptionDescription: css.create({
    fontSize: '12px',
    color: theme.colors.textPrimary,
    marginTop: '2px',
  }),

  /**
   * Dropdown option description styles - selected state
   */
  dropdownOptionDescriptionSelected: css.create({
    color: 'rgba(255, 255, 255, 0.8)',
  }),

  /**
   * Dropdown option icon styles
   */
  dropdownOptionIcon: css.create({
    width: '16px',
    height: '16px',
    flexShrink: 0,
  }),

  /**
   * Dropdown option checkbox styles (for multiple selection)
   */
  dropdownOptionCheckbox: css.create({
    width: '16px',
    height: '16px',
    border: '1px solid ' + theme.colors.border,
    borderRadius: theme.radius.sm,
    marginRight: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }),

  /**
   * Dropdown option checkbox styles - checked state
   */
  dropdownOptionCheckboxChecked: css.create({
    backgroundColor: theme.colors.background,
    borderColor: '#007acc',
  }),

  /**
   * Dropdown option checkbox checkmark
   */
  dropdownOptionCheckboxCheckmark: css.create({
    width: '8px',
    height: '8px',
    border: 'solid #ffffff',
    borderWidth: '0 2px 2px 0',
    transform: 'rotate(45deg)',
  }),

  /**
   * Dropdown group styles
   */
  dropdownGroup: css.create({
    padding: '8px 12px 4px 12px',
    fontSize: '12px',
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    borderBottom: '1px solid #e9ecef',
    marginBottom: '4px',
  }),

  /**
   * Dropdown search input styles
   */
  dropdownSearch: css.create({
    width: '100%',
    padding: '8px 12px',
    border: 'none',
    borderBottom: '1px solid #e9ecef',
    fontSize: '14px',
    outline: 'none',
  }),

  /**
   * Dropdown clear button styles
   */
  dropdownClearButton: css.create({
    background: 'none',
    border: 'none',
    color: theme.colors.textPrimary,
    cursor: 'pointer',
    padding: '4px',
    borderRadius: theme.radius.sm,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '4px',
    transition: 'color 0.2s ease',
  }),

  /**
   * Dropdown clear button styles - hover state
   */
  dropdownClearButtonHover: css.create({
    color: theme.colors.textPrimary,
  }),

  /**
   * Loading state styles
   */
  dropdownLoading: css.create({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
  }),

  dropdownLoadingPlaceholder: css.create({
    width: '100%',
    height: '40px',
    border: '1px solid ' + theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    position: 'relative',
    overflow: 'hidden',
  }),

  /**
   * Animation keyframes
   */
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

  /**
   * Animation styles
   */
  dropdownAnimated: css.create({
    animation: 'dropdownAnimation 0.2s ease-out',
  }),

  /**
   * Hover state styles
   */
  dropdownHover: css.create({
    borderColor: '#007acc',
  }),

  /**
   * Active state styles
   */
  dropdownActive: css.create({
    borderColor: '#0056b3',
    boxShadow: '0 0 0 3px rgba(0, 122, 204, 0.3)',
  }),

  /**
   * Mobile responsive styles
   */
  dropdownMobile: css.create({
    minHeight: '44px',
  }),

  dropdownTriggerMobile: css.create({
    minHeight: '44px',
    fontSize: '16px',
  }),

  /**
   * Screen reader only styles
   */
  dropdownSrOnly: css.create({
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
  dropdownFocusIndicator: css.create({
    position: 'absolute',
    top: '-2px',
    left: '-2px',
    right: '-2px',
    bottom: '-2px',
    border: '2px solid #007acc',
    borderRadius: theme.radius.sm,
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  }),

  /**
   * Focus indicator styles - visible state
   */
  dropdownFocusIndicatorVisible: css.create({
    opacity: 1,
  }),
};
