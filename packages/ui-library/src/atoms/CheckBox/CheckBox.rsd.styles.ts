/**
 * CheckBox RSD Styles
 *
 * React Strict DOM styles for CheckBox component using css.create.
 * Provides comprehensive styling for all checkbox variants and states.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';

/**
 * CheckBox RSD Styles
 * 
 * Comprehensive styling system for checkbox components
 * using React Strict DOM css.create for universal compatibility.
 */
export const checkBoxStyles = {
  /**
   * Base checkbox container styles
   */
  checkBoxContainer: css.create({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    position: 'relative',
  }),

  /**
   * Checkbox wrapper styles
   */
  checkBoxWrapper: css.create({
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    cursor: 'pointer',
  }),

  /**
   * Checkbox input styles
   */
  checkBoxInput: css.create({
    position: 'absolute',
    opacity: 0,
    cursor: 'pointer',
    height: 0,
    width: 0,
  }),

  /**
   * Custom checkbox visual styles
   */
  checkBoxVisual: css.create({
    position: 'relative',
    display: 'inline-block',
    width: '20px',
    height: '20px',
    border: '2px solid #cccccc',
    borderRadius: '4px',
    backgroundColor: '#ffffff',
    transition: 'all 0.2s ease',
    flexShrink: 0,
  }),

  /**
   * Checkbox visual styles - checked state
   */
  checkBoxVisualChecked: css.create({
    backgroundColor: '#007acc',
    borderColor: '#007acc',
  }),

  /**
   * Checkbox checkmark styles
   */
  checkBoxCheckmark: css.create({
    position: 'absolute',
    display: 'none',
    left: '6px',
    top: '2px',
    width: '6px',
    height: '10px',
    border: 'solid #ffffff',
    borderWidth: '0 2px 2px 0',
    transform: 'rotate(45deg)',
  }),

  /**
   * Checkbox checkmark styles - visible state
   */
  checkBoxCheckmarkVisible: css.create({
    display: 'block',
  }),

  /**
   * Checkbox label styles
   */
  checkBoxLabel: css.create({
    fontSize: '14px',
    lineHeight: '1.4',
    color: '#333333',
    cursor: 'pointer',
    userSelect: 'none',
  }),

  /**
   * Checkbox wrapper styles - disabled state
   */
  checkBoxWrapperDisabled: css.create({
    cursor: 'not-allowed',
    opacity: 0.6,
  }),

  /**
   * Checkbox visual styles - disabled state
   */
  checkBoxVisualDisabled: css.create({
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
    cursor: 'not-allowed',
  }),

  /**
   * Checkbox visual styles - error state
   */
  checkBoxVisualError: css.create({
    borderColor: '#dc3545',
    backgroundColor: '#f8d7da',
  }),

  /**
   * Checkbox visual styles - focused state
   */
  checkBoxVisualFocused: css.create({
    outline: '2px solid #007acc',
    outlineOffset: '2px',
    boxShadow: '0 0 0 3px rgba(0, 122, 204, 0.2)',
  }),

  /**
   * Small size variants
   */
  checkBoxVisualSm: css.create({
    width: '16px',
    height: '16px',
    borderRadius: '3px',
  }),

  checkBoxCheckmarkSm: css.create({
    left: '4px',
    top: '1px',
    width: '4px',
    height: '8px',
  }),

  checkBoxLabelSm: css.create({
    fontSize: '12px',
  }),

  /**
   * Large size variants
   */
  checkBoxVisualLg: css.create({
    width: '24px',
    height: '24px',
    borderRadius: '5px',
  }),

  checkBoxCheckmarkLg: css.create({
    left: '8px',
    top: '3px',
    width: '8px',
    height: '12px',
  }),

  checkBoxLabelLg: css.create({
    fontSize: '16px',
  }),

  /**
   * Extra small size variants
   */
  checkBoxVisualXs: css.create({
    width: '14px',
    height: '14px',
    borderRadius: '2px',
  }),

  checkBoxCheckmarkXs: css.create({
    left: '3px',
    top: '1px',
    width: '3px',
    height: '6px',
  }),

  checkBoxLabelXs: css.create({
    fontSize: '11px',
  }),

  /**
   * Extra large size variants
   */
  checkBoxVisualXl: css.create({
    width: '28px',
    height: '28px',
    borderRadius: '6px',
  }),

  checkBoxCheckmarkXl: css.create({
    left: '10px',
    top: '4px',
    width: '10px',
    height: '14px',
  }),

  checkBoxLabelXl: css.create({
    fontSize: '18px',
  }),

  /**
   * Error message styles
   */
  checkBoxError: css.create({
    marginTop: '4px',
    padding: '4px 8px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    fontSize: '12px',
    borderRadius: '4px',
    border: '1px solid #f5c6cb',
  }),

  /**
   * Focus indicator styles
   */
  checkBoxFocusIndicator: css.create({
    position: 'absolute',
    top: '-4px',
    left: '-4px',
    right: '-4px',
    bottom: '-4px',
    border: '2px solid #007acc',
    borderRadius: '6px',
    pointerEvents: 'none',
    opacity: 0,
    transition: 'opacity 0.2s ease',
  }),

  /**
   * Focus indicator styles - visible state
   */
  checkBoxFocusIndicatorVisible: css.create({
    opacity: 1,
  }),

  /**
   * Loading state styles
   */
  checkBoxLoading: css.create({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '20px',
  }),

  checkBoxLoadingPlaceholder: css.create({
    width: '20px',
    height: '20px',
    border: '2px solid #e9ecef',
    borderRadius: '4px',
    backgroundColor: '#f8f9fa',
    position: 'relative',
    overflow: 'hidden',
  }),

  /**
   * Animation keyframes
   */
  checkBoxAnimation: css.keyframes({
    '0%': {
      transform: 'rotate(0deg)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  }),

  /**
   * Animation styles
   */
  checkBoxAnimated: css.create({
    animation: 'checkBoxAnimation 1s linear infinite',
  }),

  /**
   * Hover state styles
   */
  checkBoxHover: css.create({
    transform: 'scale(1.05)',
    transition: 'transform 0.2s ease-out',
  }),

  /**
   * Active state styles
   */
  checkBoxActive: css.create({
    transform: 'scale(0.95)',
    transition: 'transform 0.1s ease-out',
  }),

  /**
   * Mobile responsive styles
   */
  checkBoxMobile: css.create({
    minHeight: '44px',
    minWidth: '44px',
  }),

  checkBoxVisualMobile: css.create({
    minHeight: '24px',
    minWidth: '24px',
  }),

  /**
   * Screen reader only styles
   */
  checkBoxSrOnly: css.create({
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
};
