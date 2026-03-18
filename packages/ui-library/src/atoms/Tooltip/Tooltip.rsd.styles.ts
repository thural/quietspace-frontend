/**
 * Tooltip RSD Styles
 *
 * React Strict DOM styles for Tooltip component using css.create.
 * Provides comprehensive styling for all tooltip variants and states.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import type { 
  ColorTokens, 
  TypographyTokens, 
  SpacingTokens, 
  RadiusTokens,
  ShadowTokens 
} from '../../shared/themes/tokens';
import type { TooltipVariant, TooltipSize, TooltipPlacement } from './interfaces/ITooltip.base';

/**
 * Tooltip RSD Styles
 * 
 * Comprehensive styling system for tooltip components
 * using React Strict DOM css.create for universal compatibility.
 */
export const tooltipStyles = {
  /**
   * Base tooltip container styles
   */
  tooltipContainer: css.create({
    position: 'relative',
    display: 'inline-block',
    cursor: 'pointer',
  }),

  /**
   * Tooltip popup container styles
   */
  tooltipPopup: css.create({
    position: 'absolute',
    zIndex: 1000,
    opacity: 0,
    visibility: 'hidden',
    transition: 'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
    pointerEvents: 'none',
  }),

  /**
   * Tooltip content styles - default variant
   */
  tooltipContentDefault: css.create({
    backgroundColor: '#333333',
    color: '#ffffff',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - primary variant
   */
  tooltipContentPrimary: css.create({
    backgroundColor: '#007acc',
    color: '#ffffff',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - secondary variant
   */
  tooltipContentSecondary: css.create({
    backgroundColor: '#6c757d',
    color: '#ffffff',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - success variant
   */
  tooltipContentSuccess: css.create({
    backgroundColor: '#28a745',
    color: '#ffffff',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - warning variant
   */
  tooltipContentWarning: css.create({
    backgroundColor: '#ffc107',
    color: '#333333',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - error variant
   */
  tooltipContentError: css.create({
    backgroundColor: '#dc3545',
    color: '#ffffff',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - info variant
   */
  tooltipContentInfo: css.create({
    backgroundColor: '#17a2b8',
    color: '#ffffff',
    padding: '8px 16px',
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: '400',
    borderRadius: '6px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '250px',
    wordWrap: 'break-word',
    textAlign: 'left',
    position: 'relative',
  }),

  /**
   * Tooltip content styles - size variants
   */
  tooltipContentXs: css.create({
    padding: '4px 8px',
    fontSize: '11px',
    maxWidth: '150px',
  }),

  tooltipContentSm: css.create({
    padding: '6px 12px',
    fontSize: '12px',
    maxWidth: '200px',
  }),

  tooltipContentMd: css.create({
    padding: '8px 16px',
    fontSize: '14px',
    maxWidth: '250px',
  }),

  tooltipContentLg: css.create({
    padding: '12px 20px',
    fontSize: '16px',
    maxWidth: '300px',
  }),

  tooltipContentXl: css.create({
    padding: '16px 24px',
    fontSize: '18px',
    maxWidth: '350px',
  }),

  /**
   * Tooltip arrow styles - default variant
   */
  tooltipArrowDefault: css.create({
    position: 'absolute',
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderWidth: '6px',
    borderColor: 'transparent',
  }),

  /**
   * Tooltip arrow styles - top placement
   */
  tooltipArrowTop: css.create({
    bottom: '-6px',
    left: '50%',
    transform: 'translateX(-50%)',
    borderTopColor: '#333333',
  }),

  /**
   * Tooltip arrow styles - bottom placement
   */
  tooltipArrowBottom: css.create({
    top: '-6px',
    left: '50%',
    transform: 'translateX(-50%)',
    borderBottomColor: '#333333',
  }),

  /**
   * Tooltip arrow styles - left placement
   */
  tooltipArrowLeft: css.create({
    right: '-6px',
    top: '50%',
    transform: 'translateY(-50%)',
    borderLeftColor: '#333333',
  }),

  /**
   * Tooltip arrow styles - right placement
   */
  tooltipArrowRight: css.create({
    left: '-6px',
    top: '50%',
    transform: 'translateY(-50%)',
    borderRightColor: '#333333',
  }),

  /**
   * Tooltip arrow styles - primary variant
   */
  tooltipArrowPrimary: css.create({
    borderTopColor: '#007acc',
    borderBottomColor: '#007acc',
    borderLeftColor: '#007acc',
    borderRightColor: '#007acc',
  }),

  /**
   * Tooltip arrow styles - secondary variant
   */
  tooltipArrowSecondary: css.create({
    borderTopColor: '#6c757d',
    borderBottomColor: '#6c757d',
    borderLeftColor: '#6c757d',
    borderRightColor: '#6c757d',
  }),

  /**
   * Tooltip arrow styles - success variant
   */
  tooltipArrowSuccess: css.create({
    borderTopColor: '#28a745',
    borderBottomColor: '#28a745',
    borderLeftColor: '#28a745',
    borderRightColor: '#28a745',
  }),

  /**
   * Tooltip arrow styles - warning variant
   */
  tooltipArrowWarning: css.create({
    borderTopColor: '#ffc107',
    borderBottomColor: '#ffc107',
    borderLeftColor: '#ffc107',
    borderRightColor: '#ffc107',
  }),

  /**
   * Tooltip arrow styles - error variant
   */
  tooltipArrowError: css.create({
    borderTopColor: '#dc3545',
    borderBottomColor: '#dc3545',
    borderLeftColor: '#dc3545',
    borderRightColor: '#dc3545',
  }),

  /**
   * Tooltip arrow styles - info variant
   */
  tooltipArrowInfo: css.create({
    borderTopColor: '#17a2b8',
    borderBottomColor: '#17a2b8',
    borderLeftColor: '#17a2b8',
    borderRightColor: '#17a2b8',
  }),

  /**
   * Tooltip visible state
   */
  tooltipVisible: css.create({
    opacity: 1,
    visibility: 'visible',
    pointerEvents: 'auto',
  }),

  /**
   * Tooltip disabled state
   */
  tooltipDisabled: css.create({
    opacity: 0.5,
    pointerEvents: 'none',
    cursor: 'not-allowed',
  }),

  /**
   * Tooltip hover state
   */
  tooltipHover: css.create({
    transform: 'scale(1.02)',
    transition: 'transform 0.2s ease-out',
  }),

  /**
   * Tooltip focus state
   */
  tooltipFocus: css.create({
    outline: '2px solid #007acc',
    outlineOffset: '2px',
  }),

  /**
   * Tooltip mobile styles
   */
  tooltipMobile: css.create({
    fontSize: '16px',
    padding: '12px 20px',
    maxWidth: '280px',
  }),
};
